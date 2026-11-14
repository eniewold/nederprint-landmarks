// Nederlands Hervormde kerk (Johanneskerk) Poederoijen: rechtgesloten zaalkerk
// van 1897 (opvolger van een afgebrande kerk) met een westtoren van drie
// geledingen uit de tweede helft van de 15e eeuw onder een ingesnoerd tentdak.
// Het schip heeft een zadeldak met een schild boven de oostgevel, een
// gootlijst, lisenen tussen vijf spitsboogvensters per zijde, twee
// dakkapellen per dakvlak en een portaaltje voor de zuidingang. Tegen de
// zuidoosthoek staat een moderne aanbouw met platte daken. Alles is één
// BAG-pand (0297100000005671).
//
// Gebouwstelsel: u loopt langs de as van toren naar koor (21,8 graden linksom
// van RD-oost, uit de BAG-gevels en de nok in de 3D BAG), v naar het noorden.
// Hoogtes in meters boven NAP +4,25 (AHN dtm_05m rondom de kerk 4,1-4,4).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "nederlands-hervormde-kerk-poederoijen";
const B = -0.3;
const GROUND_NAP = 4.25;
const O = [133853, 421924];
const DEG = 21.8;
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);

// ---------- schip (1897) ----------
// Muren BAG: west u = -7,84 (tegen de toren), oost u = 12,24, zuid v = -3,33,
// noord v = 4,65. Nok op v = 0,5 op 11,32 (3D BAG NAP +15,57, AHN 15,5),
// dakvlakken helling 1,32 (53 graden, 3D BAG 52,6-52,9). Schild boven de
// oostgevel vanaf u = 8,33 met helling 1,30 (3D BAG 52,5 graden). Westgevel
// recht tegen de toren.
const NW = -8.1, NE = 12.24, NS = -3.33, NN = 4.65, RIDGE_V = 0.5, RIDGE = 11.32, SLOPE = 1.32, HIP_U = 8.33, HIP_SLOPE = 1.3;
const southPlane = [0, SLOPE, RIDGE - SLOPE * RIDGE_V];
const northPlane = [0, -SLOPE, RIDGE + SLOPE * RIDGE_V];
const hipPlane = [-HIP_SLOPE, 0, RIDGE + HIP_SLOPE * HIP_U];
const roofAt = ([a, b, c], u, v) => a * u + b * v + c;
const nave = roofed(rect(NW, NS, NE, NN), [southPlane, northPlane, hipPlane]);
// Gootlijst: het dak steekt 0,2 m over, met een fascia van 0,3 m en daaronder
// een kraag die steiler dan 45 graden naar de muur terugloopt.
const OVER = 0.2;
const edgeN = roofAt(northPlane, 0, NN + OVER), edgeS = roofAt(southPlane, 0, NS - OVER), edgeE = roofAt(hipPlane, NE + OVER, 0);
const zN0 = edgeN - OVER * 1.2 - 0.3, zS0 = edgeS - OVER * 1.2 - 0.3, zE0 = edgeE - OVER * 1.2 - 0.3;
const tilt = (n, off) => { const l = Math.hypot(...n); return [n.map((c) => c / l), off / l]; };
let eaves = roofed(rect(NW, NS - OVER, NE + OVER, NN + OVER), [southPlane, northPlane, hipPlane]);
for (const [n, off] of [
  tilt([0, -1.2, 1], zN0 - 1.2 * NN), // noord: z ≥ zN0 + 1,2 (v - NN)
  tilt([0, 1.2, 1], zS0 + 1.2 * NS), // zuid: z ≥ zS0 + 1,2 (NS - v)
  tilt([-1.2, 0, 1], zE0 - 1.2 * NE), // oost: z ≥ zE0 + 1,2 (u - NE)
]) eaves = eaves.trimByPlane(n, off);
// Gepleisterde plint (wit op de foto's) tot 1,0 m, 0,15 m uitspringend, met een schuine bovenkant.
const plinth = hull([
  ...[[NW, NS - 0.15], [NE + 0.15, NS - 0.15], [NE + 0.15, NN + 0.15], [NW, NN + 0.15]].map(([u, v]) => [u, v, B]),
  ...[[NW, NS - 0.15], [NE + 0.15, NS - 0.15], [NE + 0.15, NN + 0.15], [NW, NN + 0.15]].map(([u, v]) => [u, v, 0.9]),
  ...[[NW, NS], [NE, NS], [NE, NN], [NW, NN]].map(([u, v]) => [u, v, 1.05]),
]);
// Lisenen tussen de vijf traveeën (foto's noord en zuid) en op de hoeken, 0,3 m uitspringend.
const BAYS = [-7.84, -3.82, 0.2, 4.22, 8.24, NE];
const lisenen = [];
for (const u of BAYS) {
  const u0 = Math.max(NW, u - 0.35), u1 = Math.min(NE + 0.3, u + 0.35);
  lisenen.push(box(u0, NN - 0.1, B, u1, NN + 0.3, zN0 + 0.05));
  if (u < 7) lisenen.push(box(u0, NS - 0.3, B, u1, NS + 0.1, zS0 + 0.05));
}
// Dakkapellen: twee per dakvlak op u = -2,4 en 4,8 (luchtfoto, foto's noord en zuid),
// 1,1 m breed met een zadeldakje; de voorkant staat 3,0 m van de nok.
const dormer = (u, side) => {
  const vf = RIDGE_V + side * 3.0, vb = RIDGE_V + side * 1.2, w = 0.55;
  const body = box(u - w, Math.min(vf, vb), 7.0, u + w, Math.max(vf, vb), 8.6);
  const cap = hull([[u - w, vf, 8.6], [u + w, vf, 8.6], [u - w, vb, 8.6], [u + w, vb, 8.6], [u, vf, 9.15], [u, vb, 9.15]]);
  return union([body, cap]);
};
const dormers = [-2.4, 4.8].flatMap((u) => [dormer(u, 1), dormer(u, -1)]);
// Schoorsteen op het zuidelijke dakvlak tegen de westgevel (foto zuidwest, RCE).
const chimney = box(-7.6, -2.2, 7.5, -6.7, -1.3, 10.2);

// ---------- toren (2e helft 15e eeuw) ----------
// BAG: u = -13,68 tot -7,91, v = -2,41 tot 3,47; hart (-10,795, 0,53).
// Drie geledingen met waterlijsten op 5,3 en 9,7 (foto's) en telkens iets
// smaller, galmgeleding tot de gootlijst op 13,0-13,5. Ingesnoerd tentdak:
// een uitgebogen voet van de goot (13,7, 0,5 m overstek) naar een knik op 14,6
// en daarboven een piramide van 66 graden tot 19,85 (3D BAG NAP +24,1,
// vlakken 64-66 graden).
const TC = [-10.795, 0.53], HU = 2.885, HV = 2.94;
const sq = (hu, hv, z) => [[TC[0] - hu, TC[1] - hv, z], [TC[0] + hu, TC[1] - hv, z], [TC[0] + hu, TC[1] + hv, z], [TC[0] - hu, TC[1] + hv, z]];
const S2 = 0.12, S3 = 0.22, L1 = 5.3, L2 = 9.7, CORNICE = 13.0, EAVE = 13.5, EAVE_TOP = 13.7, KNICK = 14.6, APEX = 19.85;
const hu3 = HU - S3, hv3 = HV - S3;
const tower = union([
  hull([...sq(HU, HV, B), ...sq(HU, HV, L1)]),
  hull([...sq(HU, HV, L1 - 0.01), ...sq(HU - S2, HV - S2, L1 + 0.12)]),
  hull([...sq(HU - S2, HV - S2, L1), ...sq(HU - S2, HV - S2, L2)]),
  hull([...sq(HU - S2, HV - S2, L2 - 0.01), ...sq(hu3, hv3, L2 + 0.1)]),
  hull([...sq(hu3, hv3, L2), ...sq(hu3, hv3, CORNICE)]),
  // Gootlijst (rondboogfries op de foto's): 0,45 m overstek onder 48 graden.
  hull([...sq(hu3, hv3, CORNICE - 0.01), ...sq(hu3 + 0.45, hv3 + 0.45, EAVE), ...sq(hu3 + 0.45, hv3 + 0.45, EAVE_TOP)]),
  hull([...sq(hu3 + 0.45, hv3 + 0.45, EAVE_TOP - 0.01), ...sq(hu3 - 0.3, hv3 - 0.3, KNICK)]),
  hull([...sq(hu3 - 0.3, hv3 - 0.3, KNICK - 0.01), [TC[0], TC[1], APEX]]),
]);
// Wijzerplaten in een kastje met een puntdakje op de noord- en westzijde van
// het tentdak, een luik op de zuidzijde (foto's). Lokaal stelsel: a langs de
// gevel, d naar buiten vanaf het hart; daarna gedraaid naar de buitennormaal.
const roofBox = (outDeg, w, dFront, z0, z1, capH) => {
  const h = w / 2, dBack = dFront - 1.3;
  const body = hull([[-h, dBack, z0], [h, dBack, z0], [-h, dFront, z0], [h, dFront, z0], [-h, dBack, z1], [h, dBack, z1], [-h, dFront, z1], [h, dFront, z1]]);
  const cap = hull([[-h, dBack, z1], [h, dBack, z1], [-h, dFront, z1], [h, dFront, z1], [0, dBack, z1 + capH], [0, dFront, z1 + capH]]);
  return union([body, cap]).rotate([0, 0, outDeg - 90]).translate([TC[0], TC[1], 0]);
};
const towerBoxes = [
  roofBox(90, 1.3, hv3 + 0.2, EAVE_TOP - 0.1, 15.3, 0.55), // wijzerplaat noord
  roofBox(180, 1.3, hu3 + 0.2, EAVE_TOP - 0.1, 15.3, 0.55), // wijzerplaat west
  roofBox(-90, 0.95, 1.85, 15.6, 16.8, 0.45), // luik zuid
];

// ---------- portaal voor de zuidingang ----------
// BAG u = -3,2 tot -0,3, v = -5,8 tot de zuidmuur; wanden tot 2,6, schilddakje
// tot 3,7 (AHN 3,6-3,7).
const P0 = -3.2, P1 = -0.3, PF = -5.8, PE = 2.6, PS = 0.8;
const porch = roofed(rect(P0, PF, P1, NS + 0.1), [[PS, 0, PE - PS * P0], [-PS, 0, PE + PS * P1], [0, PS, PE + PS * -PF]]);

// ---------- aanbouw (modern, platte daken) ----------
// Laag deel op 3,15 (AHN 3,4) ten zuiden van het schip en ten oosten van de
// koorgevel, hoog deel op 4,25 (AHN 4,5) in de zuidoosthoek. BAG oost u = 17,55,
// zuid v = -12,4.
const AE = 17.55, AS = -12.4, AW = 7.0, A_SPLIT_U = 9.8, A_SPLIT_V = -4.3, A_LOW = 3.15, A_HIGH = 4.25;
const annex = union([
  box(AW, AS, B, A_SPLIT_U + 0.1, NS + 0.1, A_LOW),
  box(A_SPLIT_U, A_SPLIT_V, B, AE, -0.64, A_LOW),
  box(A_SPLIT_U, AS, B, AE, A_SPLIT_V, A_HIGH),
]);

let solid = union([nave, eaves, plinth, ...lisenen, ...dormers, chimney, tower, ...towerBoxes]);

// ---------- vensters en deuren als blinde nissen ----------
// Nis met een spitse bovenkant zodat het plafond printbaar is. `out` is de
// richting van de buitennormaal in graden (zuid -90, oost 0, noord 90, west 180).
const niche = ([cu, cv], w, z0, z1, out, depth = 0.35) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.3, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
const S = -90, N = 90, E = 0, W = 180;
const WIN = [-5.83, -1.81, 2.21, 6.13, 10.25];
const cuts = [];
// Schip: vijf spitsboogvensters per zijde (in het zuiden het vijfde boven de aanbouw).
for (const u of WIN) cuts.push(niche([u, NN], 1.6, 1.3, 4.6, N));
for (const u of WIN.slice(0, 4)) cuts.push(niche([u, NS], 1.6, 1.3, 4.6, S));
// Oostgevel boven de aanbouw: venster in de as.
cuts.push(niche([NE, 2.0], 1.6, 1.3, 4.6, E));
// Toren: westdeur in een spitsboognis, galmgaten in twee spitsboognissen per zijde (noord, zuid, west).
cuts.push(niche([TC[0] - HU, TC[1]], 2.0, B, 4.3, W, 0.3), niche([TC[0] - HU, TC[1]], 1.0, B, 2.4, W, 0.6));
const faces = [[[TC[0], TC[1] + hv3], N, 1], [[TC[0], TC[1] - hv3], S, 1], [[TC[0] - hu3, TC[1]], W, 0]];
for (const [[cu, cv], dir, alongU] of faces) for (const o of [-1.15, 1.15]) {
  const p = alongU ? [cu + o, cv] : [cu, cv + o];
  cuts.push(niche(p, 1.3, 9.95, 12.9, dir, 0.2));
  cuts.push(niche(p, 0.85, 10.2, 11.4, dir, 0.45), niche(p, 0.85, 11.7, 12.7, dir, 0.45));
}
// Spleetvensters in de middelste geleding (noord en zuid), als smalle nissen.
cuts.push(niche([TC[0], TC[1] + HV - S2], 0.4, 7.2, 8.5, N, 0.3), niche([TC[0], TC[1] - HV + S2], 0.4, 7.2, 8.5, S, 0.3));
solid = solid.subtract(union(cuts));
// Portaal en aanbouw na de nissen, het vijfde zuidvenster alleen boven de aanbouw.
solid = union([solid, porch, annex]).subtract(union([
  niche([(P0 + P1) / 2, PF], 1.1, B, 2.2, S, 0.3),
  niche([WIN[4], NS], 1.6, A_LOW + 0.35, 4.6, S),
]));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nederlands Hervormde kerk Poederoijen",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-10, 5.4], [-4, 5.4], [2, 5.4], [8, 5.4], [-6, -4.1], [3, -4.1], [-14.4, -1.5], [-14.4, 2.5], [13, 2.5], [18.2, -7], [6.3, -8]],
    replacesBuildings: ["NL.IMBAG.Pand.0297100000005671"],
    description: "Johanneskerk: 15e-eeuwse westtoren van drie geledingen met ingesnoerd tentdak, wijzerplaten en galmgaten, zaalkerk van 1897 met oostschild, gootlijst, lisenen, spitsboogvensters, dakkapellen en zuidportaal, en een moderne aanbouw met platte daken; X langs de as van toren naar oostgevel (21,8 graden linksom van RD-oost), oorsprong midden in het schip.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      naveEaveNorthNapM: +(GROUND_NAP + roofAt(northPlane, 0, NN)).toFixed(2),
      naveEaveSouthNapM: +(GROUND_NAP + roofAt(southPlane, 0, NS)).toFixed(2),
      towerEaveNapM: +(GROUND_NAP + EAVE_TOP).toFixed(2),
      towerApexNapM: +(GROUND_NAP + APEX).toFixed(2),
      naveM: [+(NE - NW).toFixed(2), +(NN - NS).toFixed(2)],
      towerM: [2 * HU, 2 * HV],
      annexRoofNapM: [GROUND_NAP + A_LOW, GROUND_NAP + A_HIGH],
    },
    sources: [
      "https://www.openstreetmap.org/way/270731953",
      "https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0173.php",
      "https://commons.wikimedia.org/wiki/Category:Johanneskerk_(Poederoijen)",
      "https://commons.wikimedia.org/wiki/File:Poederoijen_-_Maasdijk_42_-_Nederlands_Hervormde_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Poederoijen_Hervormde_Kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:PKN-N-H_Johannes_Poederoijen.jpg",
      "https://commons.wikimedia.org/wiki/File:PKN-N-H_Johannes_Poederoijen_3.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_-_Poederoijen_-_20182601_-_RCE.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000005671",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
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
