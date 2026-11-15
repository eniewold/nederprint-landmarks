// Sint-Servaaskapel in Nunhem (Leudal): neogotische bedevaartskapel van
// Hubert van Groenendael (1891, ingewijd 1892) op de Servaasberg, met
// driezijdig gesloten koor, dakruiter met open klokkenstoel en leien spits,
// ingangsrisaliet onder een topgevel aan de oostzijde, lage sacristie aan de
// westzijde en de natuurstenen overkapping van de Sint-Servaasput (1917) tegen
// het koor. BAG-pand 1640100000033396.
// Gebouwstelsel: x langs de nok naar het koor (76,4° in RD, noordnoordoost),
// y 90° linksom (westnoordwest); z = 0 op NAP +28,1 m (maaiveld oostzijde).
// Dakvlakken als planvergelijkingen z = a x + b y + c uit de 3D BAG (LoD2.2)
// en het AHN4-DSM, gelijkgetrokken en symmetrisch.
import { union, prism, rect, box, hull, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-servaaskapel-nunhem";
const B = -0.3;
const O = [195470.33, 362491.93];
const axis = [0.23514, 0.97196];
const TOP = 16;

// z <= a x + b y + c voor elk vlak [a, b, c].
const roofed = (poly, planes, z1 = TOP) => {
  let s = prism(poly, B, z1);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Vlak dat op de lijn n·p = d op hoogte z0 ligt en met helling k naar binnen
// (tegen n in) stijgt; n is de uitwendige normaal (eenheidsvector).
const facePlane = ([nx, ny], d, z0, k) => [-k * nx, -k * ny, z0 + k * d];

// ---- maten ----
const HW = 2.99; // halve breedte schip (BAG 5,98 m)
const XS = -5.3; // zuidgevel
const XC = 3.7; // begin koorsluiting
const XA = 5.42; // kopse zijde van het koor
const YA = 1.08; // halve breedte kopse zijde
const EAVE = 4.15; // goot (NAP +32,25)
const RIDGE = 8.3; // nok (NAP +36,4; 3D BAG 36,39)
const PITCH = (RIDGE - EAVE) / HW; // 54°
const APEX_PITCH = 1.55; // kopse koorschild iets steiler (57°, AHN)

// ---- schip en koor onder één zadeldak met driezijdig schild ----
const diagLen = Math.hypot(XA - XC, HW - YA);
const nE = [(HW - YA) / diagLen, -(XA - XC) / diagLen]; // oostelijke schuine zijde
const nW = [nE[0], -nE[1]];
const dE = nE[0] * XC + nE[1] * -HW;
const plan = [[XS, -HW], [XC, -HW], [XA, -YA], [XA, YA], [XC, HW], [XS, HW]];
const body = roofed(plan, [
  [0, PITCH, RIDGE], // oostdakvlak (y < 0)
  [0, -PITCH, RIDGE], // westdakvlak
  facePlane([1, 0], XA, EAVE, APEX_PITCH),
  facePlane(nE, dE, EAVE, PITCH),
  facePlane(nW, dE, EAVE, PITCH),
]);

// ---- ingangsrisaliet met topgevel aan de oostzijde ----
const GX = -1.25, GW = 1.3, GAPEX = 6.9, GSLOPE = (GAPEX - EAVE) / GW;
const gable = roofed(rect(GX - GW, -HW - 0.16, GX + GW, -0.8), [
  [GSLOPE, 0, GAPEX - GSLOPE * GX],
  [-GSLOPE, 0, GAPEX + GSLOPE * GX],
]);

// ---- dakruiter: leien voet, klokkenstoel, vierzijdige spits ----
// De open klokkenstoel (vier stijlen van ca. 0,2 m) is op 1:1000 te dun; hij
// staat er als iets smaller blok tussen de voet en de uitkragende spitsvoet.
const R = 0.6, RB = 0.5, RS = 0.65;
const sq = (r, z) => [[GX - r, -r, z], [GX + r, -r, z], [GX + r, r, z], [GX - r, r, z]];
const turretBase = box(GX - R, -R, 6.5, GX + R, R, 9.0);
const belfry = box(GX - RB, -RB, 8.9, GX + RB, RB, 10.2);
const turretSpire = union([hull([...sq(RB, 10.2), ...sq(RS, 10.35)]), hull([...sq(RS, 10.35), [GX, 0, 14.0]])]);

// ---- pinakel op de top van de zuidgevel ----
const P = 0.45;
const pinnacle = union([
  box(XS, -P, 7.4, XS + 2 * P, P, 8.45),
  hull([[XS, -P, 8.45], [XS + 2 * P, -P, 8.45], [XS + 2 * P, P, 8.45], [XS, P, 8.45], [XS + P, 0, 9.1]]),
]);

// ---- sacristie (plat dak) tegen de westgevel bij het koor ----
const sacristy = box(0.75, HW - 0.2, B, XC, 4.82, 2.45);

// ---- overkapping van de Sint-Servaasput (1917) tegen het koor ----
const WX0 = XA - 0.1, WX1 = 7.1, WY = 0.82, WTOP = 2.6;
const well = union([
  box(WX0, -WY, B, WX1, WY, WTOP),
  hull([[WX0, -WY, WTOP], [WX1, -WY, WTOP], [WX1, WY, WTOP], [WX0, WY, WTOP], [(WX0 + WX1) / 2 + 0.2, 0, 3.3]]),
]);

let solid = union([body, gable, turretBase, belfry, turretSpire, pinnacle, sacristy, well]);

// ---- blinde nissen (0,35 m diep) ----
// Spitsboognis (top 50°): breedte w langs de gevel, van z0 tot de top z1, haaks op de
// gevel naar binnen gericht; (x, y) is het midden op de buitenkant.
const niche = (x, y, w, z0, z1, [nx, ny], depth = 0.35) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]])
    for (const d of [-0.2, depth]) p.push([x + a * -ny - d * nx, y + a * nx - d * ny, b]);
  return hull(p);
};
const S = [0, -1], N = [0, 1];
const midE = [(XC + XA) / 2, -(HW + YA) / 2], midW = [midE[0], -midE[1]];
const cuts = [
  // oostgevel: drie lancetvensters naast de ingang
  ...[-3.7, 0.87, 2.7].map((x) => niche(x, -HW, 0.6, 2.2, 3.65, S)),
  // ingangsportaal met deur, drielicht en timpaan in één spitsboog
  niche(GX, -HW - 0.16, 1.3, 0.05, 5.3, S),
  // westgevel: vier lancetvensters boven de sacristie
  ...[-3.7, -1.5, 0.7, 2.7].map((x) => niche(x, HW, 0.6, 2.6, 3.75, N)),
  // schuine koorzijden
  niche(midE[0], midE[1], 0.6, 2.2, 3.65, nE),
  niche(midW[0], midW[1], 0.6, 2.2, 3.65, nW),
  // zuidgevel: groot spitsboogvenster
  niche(XS, 0, 1.9, 1.6, 6.0, [-1, 0]),
  // sacristie: deur in de westgevel, venster aan de zuidkant
  box(2.3, 4.82 - 0.35, 0, 3.2, 5.0, 2.0),
  box(0.55, 3.6, 0.9, 1.1, 4.3, 1.8),
  // putoverkapping: open bogen tussen de zuilen als nissen
  box(WX1 - 0.35, -0.45, 1.0, WX1 + 0.2, 0.45, 2.1),
  box(WX0 + 0.35, WY - 0.35, 1.0, WX1 - 0.4, WY + 0.2, 2.1),
  box(WX0 + 0.35, -WY - 0.2, 1.0, WX1 - 0.4, -WY + 0.35, 2.1),
];
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
if (process.argv.includes("--dump")) {
  const at = process.argv[process.argv.indexOf("--dump") + 1];
  const mesh = solid.getMesh();
  await writeFile(at, JSON.stringify({ v: Array.from(mesh.vertProperties), n: mesh.numProp, t: Array.from(mesh.triVerts) }));
}

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kapel", solid]],
  catalog: {
    name: "Sint-Servaaskapel Nunhem",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-4, -3.8], [-1.25, -4.0], [1.5, -3.8], [3.2, -3.8], [5.3, -2.6], [7.9, 0], [5.3, 2.6], [2.2, 5.6], [-2, 3.8], [-4, 3.8], [-6, -2], [-6, 2]],
    replacesBuildings: ["NL.IMBAG.Pand.1640100000033396"],
    description:
      "Neogotische bedevaartskapel (1891) met driezijdig koor, dakruiter, ingangstopgevel, sacristie en putoverkapping; oorsprong midden in het schip, x langs de nok naar het koor (noordnoordoost), dakvlakken als planvergelijkingen.",
    realWorld: { groundNapM: 28.1, eaveNapM: 32.25, ridgeNapM: 36.4, spireTipNapM: 42.1, entranceGableNapM: 35.0, footprintM2: 59.7 },
    sources: [
      "https://nl.wikipedia.org/wiki/Sint-Servaaskapel_(Nunhem)",
      "https://www.wikidata.org/wiki/Q26233868",
      "https://www.openstreetmap.org/way/289591601",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000033396",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://commons.wikimedia.org/wiki/Category:Sint-Servaaskapel_(Nunhem)",
    ],
  },
});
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
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`),
  j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
