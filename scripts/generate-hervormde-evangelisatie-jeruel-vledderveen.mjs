// Hervormde Evangelisatie Jeruël, Waterschapsweg 32 in Vledderveen (gemeente Stadskanaal), rijksmonument 516269.
// Evangelisatiekerk van de hervormde gemeente, in 1914 ontworpen door F. Boiten en op 5 april 1915 in gebruik
// genomen, ter vervanging van een houten lokaal uit 1907; in 2007–2008 gerestaureerd. Sobere zaalkerk van rood-
// bruine baksteen onder een zadeldak tussen twee topgevels met uitkragende schouders, met een bakgoot langs de
// zijgevels. Op de nok aan de voorzijde (zuidwest) een houten dakruiter met een uitstekende kroonlijst en een
// vierzijdige spits. De gevels worden geleed door spitsboogvensters in blinde spitsboognissen: zes in de
// noordwestgevel, vijf plus een deur met hoog bovenlicht in de zuidoostgevel. De voorgevel heeft drie hoge blinde
// spitsboognissen: in het midden de entree met daarboven een roosvenster, ter weerszijden een groot venster. De
// achtergevel heeft drie vensters zonder nissen en een roosvenster in de top.
//
// Modelstelsel: +X (u) langs de nok naar de achtergevel, 36,6 graden ten noorden van oost (BAG-langsgevels 36,06
// graden, nok uit de vlakfit van beide dakvlakken in AHN dsm_05m 37,2 graden); +Y (v) naar het noordwesten.
// z = 0 op NAP +6,75 m, het maaiveld rond de kerk (AHN dtm_05m 6,7 tot 6,9).
//
// Contour uit de BAG (rechthoek 15,17 bij 8,67 m), nok en dakhelling uit AHN dsm_05m (vlakfit per dakvlak, 3D BAG
// LoD2.2 ter controle), plaats en omvang van de dakruiter uit het DSM; spits, kroonlijst, schouders en de
// gevelindeling geschat uit foto's (Wikimedia Commons, Reliwiki).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-evangelisatie-jeruel-vledderveen";
const B = -0.3;
const GROUND_NAP = 6.75;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
const rad = (d) => (d * Math.PI) / 180;
// Midden van de BAG-contour.
const ORIGIN = [263868.58, 556021.62];
const AXIS_DEG = 36.6;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// ---------- maten (meters; NAP uit het AHN, omgerekend met nap()) ----------
const HL = 7.585, HW = 4.335; // halve lengte en breedte van de BAG-rechthoek
const RIDGE = nap(16.65); // nok, vlakfit 16,65 (snijlijn beide dakvlakken), 3D BAG 16,69
const SLOPE = 1.06; // dakvlakken 46,7 graden (vlakfit 1,06 en 1,05; 3D BAG 47 graden)
const EAVE = +(RIDGE - SLOPE * HW).toFixed(3); // dakvlak op de muur, NAP +12,06
const O = 0.3; // overstek van de bakgoot langs de zijgevels
const GABLE_T = 0.45, PARAPET = 0.3; // dikte van de topgevels in de top, hoogte boven het dak
const SHOULDER = 0.45; // schouders: uitkraging buiten de zijgevel

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 30) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const roof = (lift = 0) => [[0, SLOPE, RIDGE + lift], [0, -SLOPE, RIDGE + lift]];

const parts = [];
// ---------- kerkzaal ----------
parts.push(roofed(rect(-HL, -HW, HL, HW), roof()));
// Bakgoot met overstek langs beide zijgevels, op een kraag van 45 graden; tussen de topgevels.
{
  const zl = +(EAVE - SLOPE * O - 0.2).toFixed(3);
  for (const s of [1, -1]) {
    const [v0, v1] = s > 0 ? [HW - 0.05, HW + O] : [-HW - O, -HW + 0.05];
    parts.push(roofed(rect(-HL + 0.1, v0, HL - 0.1, v1), roof(), zl));
    const wall = s * HW, out = s * (HW + O);
    parts.push(hull([[-HL + 0.1, wall, zl - O], [HL - 0.1, wall, zl - O], [-HL + 0.1, wall, zl], [HL - 0.1, wall, zl],
      [-HL + 0.1, out, zl], [HL - 0.1, out, zl], [-HL + 0.1, wall - s * 0.05, zl], [HL - 0.1, wall - s * 0.05, zl]]));
  }
}
// Topgevels voor en achter: 0,3 m boven het dak, met uitkragende schouders op de gootlijn.
for (const [u0, u1] of [[-HL, -HL + GABLE_T], [HL - GABLE_T, HL]]) {
  parts.push(roofed(rect(u0, -HW, u1, HW), roof(PARAPET)));
  for (const s of [1, -1]) {
    const zTop = +(EAVE + 0.45).toFixed(3), zBot = +(EAVE - 0.45).toFixed(3);
    const wall = s * (HW - 0.05), out = s * (HW + SHOULDER);
    // Bovenkant schuin onder het dakvlak plus borstwering, onderkant met een kraag van 45 graden.
    parts.push(hull([
      [u0, wall, zBot - SHOULDER], [u1, wall, zBot - SHOULDER],
      [u0, out, zBot], [u1, out, zBot], [u0, out, zTop], [u1, out, zTop],
      [u0, wall, zTop + 0.05], [u1, wall, zTop + 0.05],
    ]));
  }
}

// ---------- dakruiter ----------
// Midden op de nok, 0,55 m achter de voorgevel (AHN-DSM: verhoging van u = -7,6 tot -6,3, bovenkant onderbouw
// circa NAP +18,5); onderbouw 1,2 m in het vierkant, kroonlijst 1,5 m, spits vierzijdig met een uitlopende voet.
const TU = -6.85;
const sq = (h, z) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [TU + a, b, z]);
const BOX_TOP = nap(18.5), CORNICE = nap(18.7), SKIRT_TOP = nap(19.05), APEX = nap(20.2);
parts.push(hull([...sq(0.6, RIDGE - 1.2), ...sq(0.6, BOX_TOP - 0.15)]));
parts.push(hull([...sq(0.6, BOX_TOP - 0.16), ...sq(0.75, BOX_TOP), ...sq(0.75, CORNICE)]));
parts.push(hull([...sq(0.75, CORNICE - 0.01), ...sq(0.5, SKIRT_TOP)]));
parts.push(hull([...sq(0.5, SKIRT_TOP - 0.01), [TU, 0, APEX]]));

let solid = union(parts);

// ---------- nissen ----------
// Nis met spitse top (55 graden) in een gevel. Gevel gegeven als punt p op het muurvlak (u, v), buitennormaal n;
// a = positie langs de gevel (naar links gezien van buitenaf), w breedte, z0..z1 hoogte, depth diepte in de muur.
const niche = (p, n, a, w, z0, z1, depth) => {
  const t = [-n[1], n[0]], r = w / 2, pts = [];
  for (const [x, z] of [[-r, z0], [r, z0], [r, z1 - 1.43 * r], [0, z1], [-r, z1 - 1.43 * r]])
    for (const d of [-depth, 0.1]) pts.push([p[0] + t[0] * (a + x) + n[0] * d, p[1] + t[1] * (a + x) + n[1] * d, z]);
  return hull(pts);
};
// Roosvenster: achthoek met een spitse top (printbaar), als nis.
const rose = (p, n, a, d, zc, depth) => {
  const t = [-n[1], n[0]], r = d / 2, pts = [];
  const prof = [];
  for (let k = 0; k < 8; k++) {
    const ang = -Math.PI / 2 + (k * Math.PI) / 4 + Math.PI / 8;
    const x = r * Math.cos(ang), z = r * Math.sin(ang);
    if (z <= 0.01) prof.push([x, z]);
  }
  prof.push([r * Math.cos(Math.PI / 8), 0.2 * r], [0, 1.15 * r], [-r * Math.cos(Math.PI / 8), 0.2 * r]);
  for (const [x, z] of prof) for (const dd of [-depth, 0.1]) pts.push([p[0] + t[0] * (a + x) + n[0] * dd, p[1] + t[1] * (a + x) + n[1] * dd, zc + z]);
  return hull(pts);
};
const cuts = [];
const FRONT = [[-HL, 0], [-1, 0]], BACK = [[HL, 0], [1, 0]], NW = [[0, HW], [0, 1]], SE = [[0, -HW], [0, -1]];
// Voorgevel (zuidwest): drie hoge blinde spitsboognissen; links en rechts een groot venster, midden de entree en het roosvenster.
// a positief is -v (zuidoost); de gevel is symmetrisch.
for (const a of [-2.5, 2.5]) {
  cuts.push(niche(...FRONT, a, 2.15, 0.9, 5.5, 0.2));
  cuts.push(niche(...FRONT, a, 1.4, 1.7, 5.0, 0.42));
}
cuts.push(niche(...FRONT, 0, 2.15, B + 0.3, 7.85, 0.2));
cuts.push(niche(...FRONT, 0, 1.35, B + 0.3, 3.8, 0.42));
cuts.push(rose(...FRONT, 0, 1.3, 6.3, 0.42));
// Achtergevel (noordoost): drie vensters zonder nis en een roosvenster in de top.
for (const a of [-2.6, 0, 2.6]) cuts.push(niche(...BACK, a, 1.1, 1.7, 4.6, 0.35));
cuts.push(rose(...BACK, 0, 1.0, 6.7, 0.35));
// Zijgevels: zes traveeën van 2,53 m met blinde spitsboognissen en vensters; zuidoost in de vijfde travee de deur.
for (let i = 0; i < 6; i++) {
  const u = -HL + (15.17 * (i + 0.5)) / 6;
  // NW: t = [-1, 0], dus a = -u. SE: t = [1, 0], dus a = u.
  cuts.push(niche(...NW, -u, 1.65, 1.2, 4.75, 0.2));
  cuts.push(niche(...SE, u, 1.65, 1.2, 4.75, 0.2));
  cuts.push(niche(...NW, -u, 1.0, 2.2, 4.45, 0.42));
  if (i === 4) cuts.push(niche(...SE, u, 1.05, B + 0.3, 4.45, 0.42));
  else cuts.push(niche(...SE, u, 1.0, 2.2, 4.45, 0.42));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,8 m buiten de muren: vier langs elke zijgevel, één voor elke kopgevel.
const groundSamplePoints = [
  ...[-5.7, -1.9, 1.9, 5.7].flatMap((u) => [[u, HW + 0.8], [u, -HW - 0.8]]),
  [-HL - 0.8, 1.5], [HL + 0.8, -1.5],
];

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Evangelisatie Jeruël Vledderveen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0037100000010174"],
    description: "Oorsprong in het midden van de BAG-contour, X langs de nok naar de achtergevel (36,6 graden ten noorden van oost); bakstenen evangelisatiekerk uit 1914 met zadeldak van 47 graden, bakgoot langs de zijgevels, topgevels met borstwering en uitkragende schouders, houten dakruiter met kroonlijst en vierzijdige spits op de nok aan de voorzijde, en spitsboogvensters, entree en roosvensters als blinde nissen in blinde spitsboognissen.",
    realWorld: {
      groundNapM: GROUND_NAP, ridgeNapM: 16.65, eaveNapM: +(EAVE + GROUND_NAP).toFixed(2), roofPitchDeg: 46.7,
      turretBaseTopNapM: 18.5, corniceNapM: 18.7, spireApexNapM: 20.2,
      lengthM: 15.17, widthM: 8.67, turretBaseM: 1.2,
    },
    sources: [
      "https://reliwiki.nl/index.php/Vledderveen,_Waterschapsweg_32_-_Jeru%C3%ABl",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/516269",
      "https://commons.wikimedia.org/wiki/File:Kerk_Waterschapsweg32_Vledderveen.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000010174",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de geschreven STL.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
