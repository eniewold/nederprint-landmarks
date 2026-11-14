// Pepergasthuiskerk (Geertruidskapel), Peperstraat 22, Groningen. Rijksmonument 18661 (onderdeel
// van het Pepergasthuis). Kapel uit 1482 van het in 1405 gestichte Geertruids- of Pepergasthuis,
// met een bakstenen voorgevel van 1834 aan de Peperstraat. BAG-pand 0014100010956007.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 17,6 graden boven oost
// (BAG-gevels en de nok in het AHN), +Y (v) naar het noorden; de voorgevel aan de Peperstraat ligt
// op u = -12,6, de oostwand (binnenmuur, het dak loopt daar door over de gasthuisvleugel) op
// u = 12,65. z = 0 op het maaiveld, NAP +5,85 m (AHN dtm_05m 5,8 tot 5,9 in straat en hof).
//
// Opbouw (hoogtes AHN dsm_05m, zie de tabel onder elke constante):
// - zaal van 25,3 x 8,8 m onder een steil zadeldak (58 graden): goot NAP +11,95 m, nok +19,2 m;
// - voorgevel van 1834: tuitgevel die 0,35 m boven het dak uitsteekt met een ronde kroon, drie
//   spitsboogvensters, een deur met boog, twee oculi en een kleiner oculus in de top;
// - hofgevel (zuid, het eerste hof): zes hoge rondboogvensters onder een kroonlijst en een
//   dakkapel met puntdak; de westelijke 6 m van die wand en de noordwand staan tegen andere
//   panden van het gasthuis;
// - dakruiter vlak achter de voorgevel: vierkante romp van 2 m met galmgaten, vier frontjes en
//   een achtkante naaldspits tot NAP +28,0 m (de bol en de haan zijn te dun om te printen).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "pepergasthuiskerk-groningen";
const B = -0.3;
const GROUND_NAP = 5.85;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour.
const ORIGIN = [234094.4, 581860.4];
const AXIS_DEG = 17.6;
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

// Blinde nis, `depth` diep de muur in; [x, y] ligt op het geveloppervlak, [ox, oy] is de
// buitennormaal. Vorm: rechthoek met een spitse top (ten minste 50 graden, printbaar), of rond
// (`round`) als regelmatige twaalfhoek.
const niche = ([x, y], [ox, oy], w, z0, z1, { depth = 0.35, round = false, apex = 1.2 } = {}) => {
  const r = w / 2;
  let outline;
  if (round) {
    const c = (z0 + z1) / 2, R = (z1 - z0) / 2;
    outline = Array.from({ length: 12 }, (_, k) => [R * Math.cos((2 * Math.PI * k) / 12 + Math.PI / 2), c + R * Math.sin((2 * Math.PI * k) / 12 + Math.PI / 2)]);
  } else outline = [[-r, z0], [r, z0], [r, z1 - apex * r], [0, z1], [-r, z1 - apex * r]];
  const pts = [];
  for (const [a, z] of outline) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- zaal en dak ----------
const WEST = -12.6; // voorgevel aan de Peperstraat
const EAST = 12.65; // oostwand; het dak loopt daar door over de oostvleugel van het hof
const HALF = 4.4; // halve breedte (BAG 8,7 tot 8,9 m)
// Nok NAP +19,2 m op v = 0 (DSM 18,9 tot 19,2 langs de hele lengte); dakvlakken met helling
// 1,64 (58,6 graden): DSM v = -1 / -2 / -3 / -4: 17,6 / 16,0 / 14,2 / 12,7.
const RIDGE = nap(19.2);
const K = 1.64;
const GUTTER = +(RIDGE - K * HALF).toFixed(3); // NAP +11,98, DSM aan de hofzijde 12,0
const hall = roofed(rect(WEST, -HALF, EAST, HALF), [[0, K, RIDGE], [0, -K, RIDGE]]);

// Kroonlijst langs de hofgevel (u -6,7 tot de oostwand), 0,45 m uit de muur met een onderkant
// van 45 graden.
const COURT_W = -6.7; // hier begint het hof; westelijk daarvan staat de westvleugel ertegen
const corniceAt = (u0, u1) => {
  const pts = [];
  for (const u of [u0, u1]) for (const [v, z] of [[-HALF + 0.05, GUTTER - 0.8], [-HALF - 0.45, GUTTER - 0.3], [-HALF - 0.45, GUTTER + 0.02], [-HALF + 0.05, GUTTER + 0.02]]) pts.push([u, v, z]);
  return hull(pts);
};
const cornice = corniceAt(COURT_W, EAST);

// ---------- voorgevel van 1834 ----------
// Tuitgevel 0,45 m dik die 0,35 m boven het dakvlak uitsteekt, met een halfronde kroon.
const PARAPET = 0.35;
const gable = roofed(rect(WEST, -HALF, WEST + 0.45, HALF), [[0, K, RIDGE + PARAPET], [0, -K, RIDGE + PARAPET]]);
const crownR = 0.5, crownZ = RIDGE + PARAPET - 0.2;
const crown = hull(
  [WEST, WEST + 0.45].flatMap((u) =>
    Array.from({ length: 12 }, (_, k) => {
      const t = (Math.PI * k) / 11;
      return [u, crownR * Math.cos(t), crownZ + crownR * Math.sin(t)];
    }).concat([[u, 0, crownZ - 0.6]]),
  ),
);

// ---------- dakkapel aan de hofzijde ----------
// Tussen het derde en vierde venster; voorvlak net achter de goot, puntdak (foto's).
const DORMER_U = 2.975, DW = 0.7, DV = -HALF + 0.45;
const dormerSill = RIDGE - K * -DV; // dakvlak op het voorvlak
const dormer = union([
  prism(rect(DORMER_U - DW, DV, DORMER_U + DW, -1.0), dormerSill - 1.0, dormerSill + 1.3),
  hull([DV, -1.0].flatMap((v) => [[DORMER_U - DW, v, dormerSill + 1.3], [DORMER_U + DW, v, dormerSill + 1.3], [DORMER_U, v, dormerSill + 1.3 + DW + 0.1]])),
]);

// ---------- dakruiter ----------
// Romp 2 x 2 m op de nok, 2,6 m achter de voorgevel (piek in het DSM op u = -10); bovenkant
// romp NAP +20,4 m (DSM-cellen op 1 m van het hart 19,9 tot 21,1), vier frontjes van 1,1 m en een
// achtkante spits tot NAP +28,0 m (DSM 27,7; foto's: spits circa 3,5 x de rompbreedte).
const TU = -10.0, TR = 1.0;
const TBODY = nap(20.4), TTOP = nap(28.0);
const tBody = prism(rect(TU - TR, -TR, TU + TR, TR), RIDGE - 2.0, TBODY);
const gablets = union(
  [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([du, dv]) => {
    const c = [TU + du * TR, dv * TR], t = [-dv, du];
    return hull([
      [c[0] + t[0] * TR, c[1] + t[1] * TR, TBODY],
      [c[0] - t[0] * TR, c[1] - t[1] * TR, TBODY],
      [c[0], c[1], TBODY + 1.1],
      [TU, 0, TBODY + 1.1],
      [TU, 0, TBODY - 0.2],
    ]);
  }),
);
const oct = Array.from({ length: 8 }, (_, k) => {
  const a = (2 * Math.PI * k) / 8 + Math.PI / 8, R = TR / Math.cos(Math.PI / 8);
  return [TU + R * Math.cos(a) * 0.95, R * Math.sin(a) * 0.95, TBODY];
});
const spire = hull([...oct, [TU, 0, TTOP]]);

let solid = union([hall, cornice, gable, crown, dormer, tBody, gablets, spire]);

// ---------- nissen ----------
const cuts = [];
// Voorgevel (buitennormaal -u): drie spitsboogvensters, de deur, twee oculi en het topoculus.
const F = (v) => [WEST, v];
const fn = [-1, 0];
cuts.push(niche(F(-2.9), fn, 2.0, 2.05, 5.1));
cuts.push(niche(F(0), fn, 1.8, 3.1, 5.0));
cuts.push(niche(F(2.9), fn, 2.0, 2.05, 5.1));
cuts.push(niche(F(0), fn, 2.0, 0, 2.6, { apex: 0.9 }));
cuts.push(niche(F(-1.7), fn, 1.2, 5.55, 6.75, { round: true }));
cuts.push(niche(F(1.7), fn, 1.2, 5.55, 6.75, { round: true }));
cuts.push(niche(F(0), fn, 0.9, 10.55, 11.45, { round: true }));
// Hofgevel (buitennormaal -v): zes rondboogvensters (hier met een spitse top) op 3,15 m.
for (let k = 0; k < 6; k++) cuts.push(niche([-4.9 + 3.15 * k, -HALF], [0, -1], 1.6, 0.9, 5.3, { apex: 1.0 }));
// Dakkapel: venster.
cuts.push(niche([DORMER_U, DV], [0, -1], 0.9, dormerSill + 0.1, dormerSill + 1.15, { depth: 0.3, apex: 0 }));
// Dakruiter: een galmgat per zijde.
for (const [du, dv] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) cuts.push(niche([TU + du * TR, dv * TR], [du, dv], 0.6, TBODY - 1.1, TBODY - 0.2, { depth: 0.3 }));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,5 tot 1 m buiten de muren: straat voor de voorgevel, het hof langs de
// zuidgevel; aan de noordkant staan andere panden van het gasthuis tegen de kapel.
const groundSamplePoints = [
  [-13.4, -3.5], [-13.4, 0], [-13.4, 3.5],
  [-5.5, -5.2], [-2.5, -5.2], [0.5, -5.2], [3.5, -5.2], [6.5, -5.2], [9.5, -5.2], [12.0, -5.2],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Pepergasthuiskerk Groningen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0014100010956007"],
    description:
      "Gasthuiskapel uit 1482 met voorgevel van 1834; oorsprong midden van de BAG-contour, +X langs de nok naar het oosten (17,6 graden), steil zadeldak, dakruiter met achtkante spits; vensterbreedtes en de dakruiter geschat van foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      gutterNapM: 11.98,
      ridgeNapM: 19.2,
      roofPitchDeg: 58.6,
      lengthM: 25.25,
      widthM: 8.8,
      flecheBodyTopNapM: 20.4,
      flecheTopNapM: 28.0,
    },
    sources: [
      "https://reliwiki.nl/index.php/Groningen,_Peperstraat_22_-_Pepergasthuiskerk",
      "https://nl.wikipedia.org/wiki/Pepergasthuiskerk",
      "https://nl.wikipedia.org/wiki/Pepergasthuis",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18661",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010956007",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://commons.wikimedia.org/wiki/Category:Pepergasthuis",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de STL op de werkschaal.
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
