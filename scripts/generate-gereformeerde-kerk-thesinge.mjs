// Gereformeerde Kerk Thesinge (Kerkstraat 7), rijksmonument 515513.
// Eclectische zaalkerk uit 1876 van timmerman H. Kluin: symmetrische
// voorgevel met hoek- en middenpilasters, roosvenster en ingangsportaal,
// zadeldak met schild aan de achterzijde, dakruiter op de topgevel
// (leien voet, open lantaarn, vierzijdige leien spits) en platte aanbouwen
// achter en aan de noordwestzijde.
//
// Gebouwstelsel (u, v): u langs de nok van de voorgevel (zuidwest) naar
// achter (noordoost), v naar links (noordwest). De voorgevel ligt op u = 0,
// de zijgevels op v = ±5,5 (BAG). Hoogtes in meters boven NAP −0,55.
// Pas aan het eind schuift het model naar de oorsprong midden in het schip.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "gereformeerde-kerk-thesinge";
const B = -0.3; // onderkant
const GROUND_NAP = -0.55;
// Hoofdas uit de BAG-gevels en de nok in het AHN: 35° in RD (u-as).
const AXIS = [0.81915, 0.57358];
const FRONT_RD = [239363.57, 587513.02]; // midden voorgevel op maaiveld (BAG)
const CENTER_U = 9.65; // oorsprong midden in het schip
const ORIGIN = [+(FRONT_RD[0] + CENTER_U * AXIS[0]).toFixed(2), +(FRONT_RD[1] + CENTER_U * AXIS[1]).toFixed(2)];

// ---- maten (AHN dsm_05m/dtm_05m, 3D BAG LoD2.2, foto's) ----
const HALF = 5.5; // halve breedte schip (BAG)
const REAR = 19.3; // achtergevel van het schip onder het schild
const RIDGE = 11.8; // nok, NAP 11,25 (AHN-vlakfit)
const SLOPE = 0.955; // dakhelling 43,7° (AHN-vlakfit, 3D BAG 43°)
const EAVES = RIDGE - SLOPE * HALF; // 6,55 (NAP 6,0)
const HIP = 1.31; // schild achter, 52,7° (3D BAG)
const OVER = 0.3; // dakoverstek met schuine onderkant

const roofed = (poly, planes, z1 = 30) => {
  let s = prism(poly, B, z1);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const sq = (cu, cv, w, z) => [[cu - w / 2, cv - w / 2, z], [cu + w / 2, cv - w / 2, z], [cu + w / 2, cv + w / 2, z], [cu - w / 2, cv + w / 2, z]];
// Afgeknotte piramide van een vierkant w0 op z0 naar w1 op z1.
const frustum = (cu, cv, w0, z0, w1, z1) => hull([...sq(cu, cv, w0, z0), ...sq(cu, cv, w1, z1)]);
// Pinakel: rechthoekige pijler met piramidekap.
const pier = (u0, v0, u1, v1, zTop, cap) =>
  union([
    box(u0, v0, B, u1, v1, zTop),
    hull([[u0, v0, zTop], [u1, v0, zTop], [u1, v1, zTop], [u0, v1, zTop], [(u0 + u1) / 2, (v0 + v1) / 2, zTop + cap]]),
  ]);

// ---- schip met zadeldak, schild achter en overstek ----
const roofPlanes = [
  [0, -SLOPE, RIDGE],
  [0, SLOPE, RIDGE],
  [-HIP, 0, EAVES + HIP * REAR],
];
const walls = box(0, -HALF, B, REAR, HALF, EAVES - 0.5);
// Dakvlak tot de overstekrand; de onderkant loopt onder 45° van de muur
// naar de rand, zodat het overstek zonder steun print.
const eaveZ = RIDGE - SLOPE * (HALF + OVER) - 0.2;
const roofCut = hull([
  ...rect(0, -HALF, REAR, HALF).map(([u, v]) => [u, v, eaveZ - OVER]),
  ...rect(0, -HALF - OVER, REAR + OVER, HALF + OVER).map(([u, v]) => [u, v, eaveZ]),
  ...rect(0, -HALF - OVER, REAR + OVER, HALF + OVER).map(([u, v]) => [u, v, 20]),
]);
const roof = roofed(rect(0, -HALF - OVER, REAR + OVER, HALF + OVER), roofPlanes).intersect(roofCut);
let body = union([walls, roof]);

// ---- voorgevel: topgevel 0,4 m boven het dak, pilasters, portaal ----
const gable = roofed(rect(0, -HALF, 0.6, HALF), [
  [0, -SLOPE, RIDGE + 0.4],
  [0, SLOPE, RIDGE + 0.4],
]);
// Ingangsportaal met witte omlijsting (risaliet van 0,25 m).
const portal = box(-0.25, -1.25, B, 0.05, 1.25, 4.4);
// Zijpilasters (5 per zijgevel, register): 0,6 m breed, 0,25 m uitspringend.
const sidePilasters = [];
for (const u of [4.8, 9.65, 14.5]) {
  sidePilasters.push(box(u - 0.3, -HALF - 0.25, B, u + 0.3, -HALF + 0.1, EAVES - 0.2));
  if (u < 13.8) sidePilasters.push(box(u - 0.3, HALF - 0.1, B, u + 0.3, HALF + 0.25, EAVES - 0.2));
}
for (const s of [-1, 1]) sidePilasters.push(box(REAR - 0.6, s > 0 ? HALF - 0.1 : -HALF - 0.25, B, REAR + 0.25, s > 0 ? HALF + 0.25 : -HALF + 0.1, EAVES - 0.2));
// Blinde achtergevel met pilasters boven de platte aanbouw.
for (const v of [-2.2, 2.2]) sidePilasters.push(box(REAR - 0.1, v - 0.3, B, REAR + 0.25, v + 0.3, EAVES - 0.2));

// ---- aanbouwen (BAG-contour, AHN) ----
// Achteraanbouw met plat dak (NAP 2,6).
const rearAnnex = prism([[REAR - 0.3, -5.6], [24.0, -5.6], [25.1, 5.45], [REAR - 0.3, 5.45]], B, 3.15);
// Noordwestelijke aanbouw: plat deel (NAP 2,6) en het schildeind van het
// dwarse zadeldak van het buurpand (nok NAP 7,6 op u = 21,2; schild 41,7°
// naar het schip toe, 3D BAG).
const nwPoly = [[13.8, 5.3], [14.4, 8.6], [14.4, 9.0], [16.8, 8.7], [24.5, 6.6], [24.45, 5.3]];
const nwFlat = prism(nwPoly, B, 3.15);
const nwHip = roofed(nwPoly, [
  [0.75, 0, 8.15 - 0.75 * 21.2],
  [-0.75, 0, 8.15 + 0.75 * 21.2],
  [0, 0.89, 4.45 - 0.89 * 5.5],
]);

body = union([body, gable, portal, ...sidePilasters, rearAnnex, nwFlat, nwHip]);

// ---- vensters en deuren als blinde nissen (0,4 m diep) ----
// Nis met spitse top (45°) in het vlak (a, z), diepte d langs +y; draaien
// en plaatsen in het gebouwstelsel.
const nicheShape = (w, z0, z1, depth) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p);
};
// Rond venster met spitse bovenkant (onderste helft cirkel, raaklijnen 45°).
const roundShape = (r, zc, depth) => {
  const p = [];
  for (let k = 0; k <= 8; k++) {
    const t = Math.PI + (Math.PI * k) / 8;
    for (const d of [0, depth]) p.push([r * Math.cos(t), d, zc + r * Math.sin(t)]);
  }
  for (const [a, b] of [[-r * Math.SQRT1_2, r * Math.SQRT1_2], [r * Math.SQRT1_2, r * Math.SQRT1_2], [0, r * Math.SQRT2]]) for (const d of [0, depth]) p.push([a, d, zc + b]);
  return hull(p);
};
// Gevel: 'front' (u = 0, naar +u), 'nw' (v = +5,5, naar −v), 'se' (v = −5,5, naar +v).
const onWall = (shape, wall, pos) => {
  if (wall === "front") return shape.rotate([0, 0, -90]).translate([-0.3, pos, 0]);
  if (wall === "nw") return shape.rotate([0, 0, 180]).translate([pos, HALF + 0.3, 0]);
  return shape.translate([pos, -HALF - 0.3, 0]);
};
const D = 0.7; // 0,3 m vóór de gevel tot 0,4 m erin
const cuts = [
  // voorgevel: deur met bovenlicht, twee rondboogvensters, roosvenster
  onWall(nicheShape(1.3, 0, 3.3, D + 0.25), "front", 0),
  onWall(nicheShape(1.1, 1.6, 5.3, D), "front", -3.7),
  onWall(nicheShape(1.1, 1.6, 5.3, D), "front", 3.7),
  onWall(roundShape(0.8, 8.2, D), "front", 0),
  // noordwestgevel: oculus in de voorste travee, dan twee hoge vensters
  onWall(roundShape(0.65, 4.6, D), "nw", 2.4),
  onWall(nicheShape(1.2, 1.4, 5.7, D), "nw", 7.2),
  onWall(nicheShape(1.2, 1.4, 5.7, D), "nw", 12.05),
  // zuidoostgevel: twee vensters boven het koetshuis, twee hoge vensters
  onWall(roundShape(0.5, 5.6, D), "se", 2.4),
  onWall(roundShape(0.5, 5.6, D), "se", 7.2),
  onWall(nicheShape(1.2, 3.4, 6.0, D), "se", 12.05),
  onWall(nicheShape(1.2, 3.4, 6.0, D), "se", 16.9),
];
body = body.subtract(union(cuts));

// ---- pinakels en dakruiter (na de nissen, zodat ze heel blijven) ----
const piers = [
  pier(-0.3, -HALF - 0.25, 0.8, -HALF + 0.75, 7.1, 0.65), // hoekpilasters
  pier(-0.3, HALF - 0.75, 0.8, HALF + 0.25, 7.1, 0.65),
  pier(-0.25, -2.55, 0.6, -1.85, 10.6, 0.55), // middenpilasters
  pier(-0.25, 1.85, 0.6, 2.55, 10.6, 0.55),
];
// Dakruiter op de topgevel, hart op u = 1,0 (piek in het AHN).
const DU = 1.0;
const turret = union([
  box(0, -0.95, EAVES, 1.9, 0.95, 11.9), // bakstenen voet in de top van de gevel
  frustum(0.95, 0, 1.9, 11.85, 2.1, 12.05), // witte lijst
  box(-0.1, -1.05, 12.0, 2.0, 1.05, 12.2),
  frustum(DU, 0, 1.7, 12.15, 1.7, 13.4), // leien voet
  frustum(DU, 0, 1.7, 13.35, 2.0, 13.6), // lijst
  frustum(DU, 0, 2.0, 13.6, 1.2, 13.85), // afdak
  frustum(DU, 0, 1.2, 13.8, 1.2, 14.9), // lantaarn
  frustum(DU, 0, 1.2, 14.85, 1.5, 15.05), // lijst lantaarn
  frustum(DU, 0, 1.5, 15.05, 1.0, 15.35), // voet van de spits
  hull([...sq(DU, 0, 1.0, 15.3), [DU, 0, 17.2]]), // vierzijdige leien spits
]);
let solid = union([body, ...piers, turret]);

// Naar het modelstelsel: oorsprong midden in het schip.
solid = solid.translate([-CENTER_U, 0, 0]);
if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,5–1 m buiten de gevels (voor, noordwest, achter, zuidoost
// voorbij het koetshuis), in modelcoördinaten.
const groundSamplePoints = [
  [-10.5, -4], [-10.5, 0], [-10.5, 4],
  [-7.65, 6.3], [-3.65, 6.3], [0.35, 6.3], [3.35, 6.3],
  [15.9, -4], [16.1, 0], [16.3, 4],
  [11.35, -6.3],
].map(([x, y]) => [x, y]);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Gereformeerde Kerk Thesinge",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0009100007677381"],
    description:
      "Oorsprong midden in het schip op maaiveld, X langs de nok van de voorgevel (zuidwest) naar achter; zaalkerk uit 1876 met topgevel, pinakels, dakruiter met lantaarn en spits, schild achter en platte aanbouwen.",
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: 11.25,
      eavesNapM: 6.0,
      roofPitchDeg: 43.7,
      hipPitchDeg: 52.7,
      spirePeakNapM: 16.65,
      naveLengthM: REAR,
      naveWidthM: 2 * HALF,
      built: 1876,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/515513",
      "https://www.reliwiki.nl/index.php/Thesinge,_Kerkstraat_7_-_Gereformeerde_Kerk",
      "https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk_(Thesinge)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0009100007677381",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
const i = process.argv.indexOf("--out"),
  root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"),
  dir = path.join(root, slug),
  input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)),
  n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE(input.readFloatLE(off) * scale / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
