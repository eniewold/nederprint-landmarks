// Heilige Martinuskerk (oud-katholiek), Witte de Withstraat 2, Groningen (Zeeheldenbuurt).
// Gebouwd in 1917 voor de Katholiek Apostolische Gemeente: een zaalkerk zonder toren met de
// woning (pastorie) boven het voorste deel van de kerkzaal, in een gesloten straatwand. Sinds 2011
// van de Oud-Katholieke Kerk, in 2014 in gebruik genomen en op 4 september 2016 ingewijd. BAG-pand
// 0014100010935471 (kerk en woning) en 0014100010980947 (achterbouw van 1917, nu parochiezaal,
// bereikbaar via het zijpad aan de oostkant).
//
// Gebouwstelsel = modelstelsel: +X (u) langs de straatgevel naar het oosten, 4,0 graden onder
// oost (BAG-gevels en 3D BAG-dakvlakken), +Y (v) naar de straat (noorden); de straatgevel ligt op
// v = 11,4, de achtergevel van de parochiezaal op v = -16. z = 0 op het maaiveld van de straat en
// het zijpad, NAP +0,40 m (AHN dtm_05m 0,35 tot 0,55).
//
// Opbouw van voor naar achter (hoogtes AHN dsm_05m en 3D BAG LoD2.2):
// - voorhuis met de woning boven de ingang: muren tot de goot, dan steile dakschilden van 47 graden
//   naar de straat en naar het zijpad tot een plat dak op NAP +12,15 m; de westmuur is een
//   brandmuur tegen de buren;
// - straatgevel: twee lisenen met puntige kopjes, een erker van twee verdiepingen boven de
//   kerkdeuren met een schuin afdak naar een dakkapel met een getoogd dak, rechts de deur van de
//   woning en een venster onder een kroonlijst (foto's Reliwiki);
// - achter het voorhuis een lagere uitbouw (NAP +8,9 m) en een trappenhuis met lessenaarsdak;
// - de kerkzaal met een plat dak (dakterras, NAP +5,3 m) en een hoge oostmuur met rondboogramen
//   boven een lage gang langs het zijpad;
// - een lage koorruimte (NAP +3,45 m) met vijf kleine rondboogvensters in de koorwand erboven;
// - de parochiezaal met een lessenaarsdak van NAP +5,45 naar +4,05 m.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "heilige-martinuskerk-groningen";
const B = -0.4;
const GROUND_NAP = 0.4;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour van de kerk.
const ORIGIN = [233016.5, 581352.8];
const AXIS_DEG = -4.0;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// Blinde nis, `depth` diep de muur in; [x, y] ligt op het geveloppervlak, [ox, oy] is de
// buitennormaal. Met `arch` een spitse top (50 graden, printbaar) voor de rondboogramen.
const niche = ([x, y], [ox, oy], w, z0, z1, { depth = 0.35, arch = false } = {}) => {
  const r = w / 2, pts = [];
  const outline = arch ? [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]] : [[-r, z0], [r, z0], [r, z1], [-r, z1]];
  for (const [a, z] of outline) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- contouren (BAG, in het gebouwstelsel) ----------
const FRONT = 11.4; // straatgevel
const WEST = -3.8; // brandmuur tegen Witte de Withstraat 4
const EAST = 3.8; // oostgevel aan het zijpad
const HALL_END = -7.25; // koorwand
const CHOIR_END = -9.9; // hoge wand van de parochiezaal
// Kerk met de lage gang langs het zijpad (u 3,8 tot 5,0) en de achterbouw van 1917.
const churchPoly = [[WEST, -11.27], [EAST, -11.27], [EAST, -8.53], [5.0, -8.53], [5.0, -1.28], [EAST, -1.28], [EAST, FRONT], [WEST, FRONT]];
const parishPoly = [[WEST, CHOIR_END], [EAST, CHOIR_END], [EAST, -10.7], [5.65, -10.7], [5.69, -13.97], [5.63, -15.31], [-3.42, -16.23], [-3.38, -13.83], [-3.34, -11.27], [WEST, -11.27]];
const backPoly = [[-3.34, -11.27], [EAST, -11.27], [EAST, -8.53], [5.65, -8.53], [5.69, -13.97], [5.63, -15.31], [-3.42, -16.23], [-3.38, -13.83]];

// ---------- lage delen: koorruimte en gang langs het zijpad ----------
// Plat dak NAP +3,3 tot 3,45 m (3D BAG en DSM).
const LOW = nap(3.4);
const low = union([prism(churchPoly, B, LOW), prism(backPoly, B, LOW)]);

// ---------- parochiezaal: lessenaarsdak ----------
// 3D BAG: 5,47 m langs de hoge wand op v = -9,9, helling 0,22 naar het zuiden (12 graden).
const PARISH_HIGH = nap(5.45);
const PARISH_K = 0.22;
const parish = roofed(parishPoly, [[0, PARISH_K, PARISH_HIGH - PARISH_K * CHOIR_END]]);

// ---------- kerkzaal: plat dak (dakterras) met hoge oostmuur ----------
// Dak NAP +5,3 m; de oostmuur loopt door tot NAP +6,7 m (DSM 6,2 tot 7,1 langs u = 3,5), de
// koorwand tot +5,9 m. Beide als borstwering van 0,9 m dik.
const HALL = nap(5.3);
const hall = prism(rect(WEST, HALL_END, EAST, 0.25), B, HALL);
const hallEast = prism(rect(EAST - 0.9, HALL_END, EAST, 0.25), B, nap(6.7));
const hallEnd = prism(rect(WEST, HALL_END, EAST, HALL_END + 0.9), B, nap(5.9));

// ---------- trappenhuis met lessenaarsdak (3D BAG: 7,0 tot 8,1 m, oplopend naar de straat) ----------
const stair = roofed(rect(WEST, -5.2, -0.6, -1.25), [[0, 0.25, nap(8.0) + 0.25 * 1.25]]);

// ---------- uitbouw achter het voorhuis (NAP +8,9 m) ----------
const annex = prism(rect(-0.6, -1.25, EAST, 0.25), B, nap(8.9));

// ---------- voorhuis ----------
// Plat dak NAP +12,15 m. Dakschild naar de straat: 1,08 per m (47 graden) vanaf v = 8,5, goot op
// NAP +9,0 m; dakschild naar het zijpad: 1,09 per m vanaf u = 1,45, goot op NAP +9,6 m (3D BAG).
const TOP = nap(12.15);
const KF = 1.08;
const KE = 1.09;
const frontPlane = [0, -KF, TOP + KF * 8.5];
const eastPlane = [-KE, 0, TOP + KE * 1.45];
const houseFoot = [[WEST, -1.25], [-0.6, -1.25], [-0.6, 0.25], [EAST, 0.25], [EAST, FRONT], [WEST, FRONT]];
const house = roofed(houseFoot, [frontPlane, eastPlane], B, TOP);
const roofAt = (v) => frontPlane[1] * v + frontPlane[2];

// Schoorstenen: op de brandmuur (DSM 12,5 bij u -3,5, v 8) en achter de rechtertravee op het
// dakschild (DSM 12,1 bij u 1,5, v 9); hoogte uit de foto geschat.
const chimneys = [prism(rect(WEST, 7.55, WEST + 0.9, 8.45), B, nap(13.3)), prism(rect(1.05, 8.6, 1.95, 9.5), B, nap(12.9))];

// ---------- straatgevel ----------
// Indeling uit de Reliwiki-foto (2013): lisene op de westhoek (1,05 m), erkertravee (2,4 m),
// lisene (0,9 m), rechtertravee met de woningdeur (3,25 m). De lisenen staan 0,3 m voor de gevel
// en eindigen boven de goot in een puntig kopje.
const PIL_TOP = nap(9.8);
const PIL_PEAK = nap(10.9);
const pilaster = (u0, u1) => {
  const uc = (u0 + u1) / 2;
  const shaft = prism(rect(u0, FRONT - 0.5, u1, FRONT + 0.3), B, PIL_TOP);
  const cap = hull([...ring(rect(u0, FRONT - 0.5, u1, FRONT + 0.3), PIL_TOP), [uc, FRONT - 0.5, PIL_PEAK], [uc, FRONT + 0.3, PIL_PEAK]]);
  return union([shaft, cap]);
};
const OR0 = -2.75, OR1 = -0.35, OR_C = (OR0 + OR1) / 2;
const pilasters = [pilaster(WEST, OR0), pilaster(OR1, OR1 + 0.9)];

// Erker van de eerste en tweede verdieping, 0,7 m uitgebouwd, op een schuine kraag (45 graden),
// met een schuin afdak naar de dakkapel met een getoogd dak.
const OR_D = 0.7;
const OR_BOT = nap(5.0);
const OR_TOP = nap(9.0);
const oriel = prism(rect(OR0, FRONT - 0.1, OR1, FRONT + OR_D), OR_BOT - 0.05, OR_TOP + 0.05);
const orielKraag = hull([...ring(rect(OR0, FRONT - 0.1, OR1, FRONT), OR_BOT - OR_D), ...ring(rect(OR0, FRONT - 0.1, OR1, FRONT + OR_D), OR_BOT)]);
const DORMER_FRONT = FRONT - 0.4;
const hood = hull([...ring(rect(OR0, FRONT - 0.1, OR1, FRONT + OR_D), OR_TOP), ...ring(rect(OR0, DORMER_FRONT - 0.05, OR1, DORMER_FRONT), roofAt(DORMER_FRONT) - 0.1), ...ring(rect(OR0, DORMER_FRONT - 0.05, OR1, DORMER_FRONT), nap(10.0))]);
const DW = 0.7; // halve breedte van de dakkapel
const D_EAVE = nap(10.7);
const dormerArc = [[-DW, D_EAVE], [-0.5, D_EAVE + 0.3], [0, D_EAVE + 0.45], [0.5, D_EAVE + 0.3], [DW, D_EAVE]];
const dormer = union([
  prism(rect(OR_C - DW, 9.0, OR_C + DW, DORMER_FRONT), nap(9.0), D_EAVE),
  hull(dormerArc.flatMap(([a, z]) => [[OR_C + a, 9.0, z], [OR_C + a, DORMER_FRONT, z], [OR_C + a, 9.0, D_EAVE - 0.01], [OR_C + a, DORMER_FRONT, D_EAVE - 0.01]])),
]);

// Kroonlijst boven de rechtertravee, 0,3 m op een schuine kraag.
const cornice = hull([...ring(rect(OR1 + 0.9, FRONT - 0.05, EAST, FRONT), nap(8.4)), ...ring(rect(OR1 + 0.9, FRONT, EAST, FRONT + 0.3), nap(8.7)), ...ring(rect(OR1 + 0.9, FRONT, EAST, FRONT + 0.3), roofAt(FRONT) - 0.05)]);

let church = union([low, parish, hall, hallEast, hallEnd, stair, annex, house, ...chimneys, ...pilasters, oriel, orielKraag, hood, dormer, cornice]);

// ---------- gevelopeningen (blinde nissen) ----------
const N = [0, 1], S = [0, -1], E = [1, 0], Wn = [-1, 0];
const cuts = [];
// Straatgevel: dubbele kerkdeur onder de erker, deur van de woning met bovenlicht, venster in de
// rechtertravee, glas van de erker en het venster van de dakkapel.
cuts.push(niche([OR_C, FRONT], N, 2.0, 0, 3.1, { depth: 0.4 }));
cuts.push(niche([2.2, FRONT], N, 1.1, 0, 3.3, { depth: 0.4 }));
cuts.push(niche([2.2, FRONT], N, 1.2, nap(6.2), nap(8.2)));
cuts.push(niche([OR_C, FRONT + OR_D], N, 2.0, nap(5.4), nap(8.6), { depth: 0.3 }));
cuts.push(niche([OR_C, DORMER_FRONT], N, 1.0, nap(10.05), nap(10.65), { depth: 0.3 }));
// Westmuur boven de buren: venster in de witte zijgevel.
cuts.push(niche([WEST, 10.0], Wn, 0.9, nap(6.8), nap(8.6), { depth: 0.3 }));
// Oostgevel van het voorhuis aan het zijpad: twee hoge rondboogramen van de kerkzaal (bij de
// galerij) en drie vensters van de woning.
for (const v of [2.4, 4.4]) cuts.push(niche([EAST, v], E, 1.0, nap(1.6), nap(5.0), { arch: true }));
for (const v of [1.6, 6.0, 9.4]) cuts.push(niche([EAST, v], E, 0.9, nap(6.0), nap(7.9), { depth: 0.3 }));
// Hoge oostmuur van de kerkzaal boven de gang: drie rondboogramen.
for (const v of [-2.6, -4.4, -6.2]) cuts.push(niche([EAST, v], E, 0.9, nap(3.8), nap(6.4), { arch: true, depth: 0.3 }));
// Koorwand boven de koorruimte: vijf kleine rondboogvensters.
for (const u of [-2.8, -1.4, 0, 1.4, 2.8]) cuts.push(niche([u, HALL_END], S, 0.9, nap(3.8), nap(5.5), { arch: true, depth: 0.3 }));
// Achtergevels van de woning: deur en venster naar het dakterras, vensters in de bovenverdieping.
cuts.push(niche([0.6, -1.25], S, 1.0, HALL + 0.1, nap(7.6), { depth: 0.3 }));
cuts.push(niche([2.4, -1.25], S, 1.2, nap(6.2), nap(8.0), { depth: 0.3 }));
cuts.push(niche([0.4, 0.25], S, 0.9, nap(9.6), nap(11.1), { depth: 0.3 }));
cuts.push(niche([-2.2, -1.25], S, 0.9, nap(8.9), nap(10.8), { depth: 0.3 }));
// Parochiezaal: deur aan het zijpad, twee vensters en een brede deur in de achtergevel.
cuts.push(niche([5.66, -12.2], E, 1.0, 0, 2.4, { depth: 0.3 }));
{
  const [a, b] = [[-3.42, -16.23], [5.63, -15.31]];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const out = [d[1], -d[0]];
  const at = (u) => { const t = (u - a[0]) / d[0]; return [u, a[1] + t * d[1]]; };
  cuts.push(niche(at(-1.6), out, 1.6, nap(1.3), nap(3.3), { depth: 0.3 }));
  cuts.push(niche(at(1.2), out, 1.6, 0, nap(3.3), { depth: 0.3 }));
  cuts.push(niche(at(3.9), out, 1.2, nap(1.3), nap(3.3), { depth: 0.3 }));
}
church = church.subtract(union(cuts));

{
  const parts = church.decompose();
  if (parts.length !== 1) throw new Error(`kerk: ${parts.length} delen`);
  if (church.genus() !== 0) console.warn(`kerk: genus ${church.genus()}`);
}

// Maaiveldpunten 0,5 tot 1 m buiten de muren: drie op de stoep voor de straatgevel, vier op het
// zijpad (AHN 0,5 m), drie in de achtertuin. De westkant staat tegen de buren.
const groundSamplePoints = [
  [-3.0, 12.1], [0.0, 12.1], [3.0, 12.1],
  [4.7, 10.0], [4.7, 6.0], [5.45, -2.5], [5.45, -6.5],
  [6.3, -13.0], [0.0, -16.6], [-2.5, -16.9],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Heilige Martinuskerk Groningen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0014100010935471", "NL.IMBAG.Pand.0014100010980947"],
    description:
      "Oorsprong in het midden van de kerk op het maaiveld (NAP +0,40 m), +X langs de straatgevel naar het oosten (4 graden onder oost), +Y naar de Witte de Withstraat; zaalkerk van 1917 zonder toren met de woning boven de ingang: voorhuis met steile dakschilden en plat dak, straatgevel met lisenen, erker en dakkapel, kerkzaal met dakterras en rondboogramen, lage koorruimte en parochiezaal met lessenaarsdak; hoogtes en dakvlakken uit AHN en 3D BAG, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      baseM: [7.6, 22.7],
      houseFlatRoofNapM: 12.15,
      houseRoofPitchDeg: +((Math.atan(KF) * 180) / Math.PI).toFixed(1),
      frontEaveNapM: +(roofAt(FRONT) + GROUND_NAP).toFixed(2),
      eastEaveNapM: 9.6,
      hallRoofNapM: 5.3,
      choirRoofNapM: 3.4,
      parishHallRoofNapM: [5.45, 4.05],
      chimneyTopNapM: 13.3,
    },
    sources: [
      "https://www.reliwiki.nl/index.php/Groningen,_Witte_de_Withstraat_2_-_Sint_Martinuskerk",
      "https://groningen.oudkatholiek.nl/wie-zijn-wij/gebouw/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010935471",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010980947",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.openstreetmap.org/way/269642924",
    ],
  },
});

// STL op 1:1000 en 1:100 uit dezelfde mesh.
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
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE((input.readFloatLE(off) * scale) / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
