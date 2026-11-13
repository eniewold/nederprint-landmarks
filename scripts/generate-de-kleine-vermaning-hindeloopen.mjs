// De Kleine Vermaning in Hindeloopen (Schoolstraat 8): doopsgezinde zaalkerk
// uit 1830 met een topgevel en dakruiter naar de straat (noordwest), een
// schilddak aan de achterzijde en een lager achterhuis met een eigen schilddak.
// Gebouwstelsel: x langs de nok van de voorgevel (x = -9,33) naar achteren
// (zuidoost), y naar de noordoostgevel, z = 0 op het straatpeil voor de
// voorgevel (NAP +1,55 m). Het maaiveld zakt naar achteren tot ca. NAP +0,7 m;
// de voet loopt daarom door tot NAP +0,45 m.
// Dakvlakken uit de 3D BAG (LoD2.2, RMSE 0,12 m) en het AHN-DSM, gevels en
// dakruiter uit foto's (Wikimedia Commons, RCE-beeldbank).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "de-kleine-vermaning-hindeloopen";
const GROUND_NAP = 1.55;
const B = -1.1;
const O = [155945.55, 550628.61];
const AXIS = [0.6875, -0.7264];
const nap = (z) => +(z - GROUND_NAP).toFixed(3);

// Bouwdeel: plattegrond van de voet tot onder alle dakvlakken z = a x + b y + c.
const roofed = (poly, planes, top = 20) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};

// ---------- maten ----------
const FRONT = -9.33; // voorgevel
const HALL_END = 4.45; // achtergevel van de zaal, boven het achterhuis zichtbaar
const REAR = 9.25; // achtergevel van het achterhuis
const HALF = 3.46; // halve breedte
const RIDGE = nap(9.27); // nok van de zaal
const PITCH = 0.87; // 41 graden, eaves op NAP +6,26
const HIP = 1.115; // achterschild van de zaal, 48 graden
const HIP_C = nap(11.2);
const LOW_EAVE = nap(4.5); // achterhuis
const LOW_RIDGE = nap(6.55);
const LOW_RIDGE_X = (HALL_END + REAR) / 2;
const LOW_RIDGE_HALF = 1.93;

// ---------- zaal ----------
const hallPlanes = [
  [0, PITCH, RIDGE],
  [0, -PITCH, RIDGE],
  [-HIP, 0, HIP_C],
];
const hall = roofed(rect(FRONT, -HALF, HALL_END, HALF), hallPlanes);
// Windveer langs de topgevel: 0,15 m boven de dakvlakken, 0,3 m diep.
const verge = roofed(rect(FRONT, -HALF, FRONT + 0.3, HALF), [
  [0, PITCH, RIDGE + 0.15],
  [0, -PITCH, RIDGE + 0.15],
]).trimByPlane([0, 0, 1], RIDGE - 3.2);

// ---------- achterhuis ----------
const ux = (LOW_RIDGE - LOW_EAVE) / (LOW_RIDGE_X - HALL_END);
const vy = (LOW_RIDGE - LOW_EAVE) / (HALF - LOW_RIDGE_HALF);
const rear = roofed(rect(HALL_END - 0.15, -HALF, REAR, HALF), [
  [ux, 0, LOW_RIDGE - ux * LOW_RIDGE_X],
  [-ux, 0, LOW_RIDGE + ux * LOW_RIDGE_X],
  [0, vy, LOW_RIDGE + vy * LOW_RIDGE_HALF],
  [0, -vy, LOW_RIDGE + vy * LOW_RIDGE_HALF],
]);

// ---------- penanten (schoorsteenkanalen) aan de noordoostgevel, BAG-contour ----------
const piers = [
  prism(rect(0.52, HALF - 0.05, 1.18, HALF + 0.31), B, nap(6.11)),
  prism(rect(-2.99, HALF - 0.05, -2.34, HALF + 0.31), B, nap(6.11)),
];

// ---------- dakruiter op de topgevel ----------
const DR = { x0: FRONT, x1: FRONT + 0.92, y: 0.47, top: nap(10.4) };
const turretBox = prism(rect(DR.x0, -DR.y, DR.x1, DR.y), RIDGE - 1.2, DR.top);
// Kroonlijst als kraag van 45 graden met een rechte band erboven.
const flare = 0.15;
const cornice = union([
  hull([
    ...rect(DR.x0, -DR.y, DR.x1, DR.y).map(([x, y]) => [x, y, DR.top - flare]),
    ...rect(DR.x0 - flare, -DR.y - flare, DR.x1 + flare, DR.y + flare).map(([x, y]) => [x, y, DR.top]),
  ]),
  prism(rect(DR.x0 - flare, -DR.y - flare, DR.x1 + flare, DR.y + flare), DR.top, DR.top + 0.12),
]);
// Achtkante naald met een graat naar de straat, top NAP +12,15 (windvaan weggelaten).
const cx = (DR.x0 + DR.x1) / 2;
const spireBase = Array.from({ length: 8 }, (_, k) => {
  const a = Math.PI + (k * Math.PI) / 4;
  return [cx + 0.5 * Math.cos(a), 0.5 * Math.sin(a), DR.top + 0.1];
});
const needle = hull([...spireBase, [cx, 0, nap(12.15)]]);

let solid = union([hall, verge, rear, ...piers, turretBox, cornice, needle]);

// ---------- gevelreliëf: blinde nissen van 0,3 m ----------
const DEPTH = 0.3;
// Venster met rondboog, printbaar als spitse top van 45 graden; profiel in (s, z).
const archProfile = (w, z0, z1) => {
  const r = w / 2;
  return [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]];
};
// Oculus als druppel: cirkel met een top van 45 graden.
const ocProfile = (r, zc) => {
  const p = [];
  for (let k = 0; k <= 12; k++) {
    const a = (Math.PI * 3) / 4 + (k * (Math.PI * 3)) / 2 / 12;
    p.push([r * Math.cos(a), zc + r * Math.sin(a)]);
  }
  p.push([0, zc + r * Math.SQRT2]);
  return p;
};
// Nis in een gevel: 'x' = gevel loodrecht op x (voor- of achtergevel), 'y' = langsgevel.
const niche = (profile, face, at, offset, outward) => {
  const pts = [];
  for (const [s, z] of profile)
    for (const d of [-0.2, DEPTH])
      pts.push(face === "x" ? [at - outward * d, offset + s, z] : [offset + s, at - outward * d, z]);
  return hull(pts);
};
const cuts = [
  // Voorgevel: deur met bovenlicht, twee vensters, twee oculi en de grote oculus in de top.
  niche(archProfile(1.4, 0, 3.1), "x", FRONT, 0, -1),
  niche(archProfile(1.1, 1.7, 3.25), "x", FRONT, -2.08, -1),
  niche(archProfile(1.1, 1.7, 3.25), "x", FRONT, 2.08, -1),
  niche(ocProfile(0.5, 4.45), "x", FRONT, -1.45, -1),
  niche(ocProfile(0.5, 4.45), "x", FRONT, 1.45, -1),
  niche(ocProfile(0.62, 5.65), "x", FRONT, 0, -1),
  // Zuidwestgevel: één hoog rondboogvenster bij de preekstoel.
  niche(archProfile(2.0, 1.0, 4.2), "y", -HALF, 0, -1),
];
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "De Kleine Vermaning Hindeloopen",
    origin: O,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [
      [-10.6, -2.5],
      [-10.6, 0],
      [-10.6, 2.5],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0104100000127044"],
    description:
      "Doopsgezinde zaalkerk uit 1830 met topgevel en achtkante dakruiter naar de Schoolstraat, schilddak achter en een lager achterhuis; x langs de nok naar het zuidoosten, z = 0 op straatpeil NAP +1,55 m.",
    realWorld: {
      groundNapM: GROUND_NAP,
      rearGroundNapM: 0.75,
      hallRidgeNapM: 9.27,
      hallEavesNapM: 6.26,
      rearHouseEavesNapM: 4.5,
      rearHouseRidgeNapM: 6.55,
      turretSpireNapM: 12.15,
      lengthM: 18.58,
      widthM: 6.92,
    },
    sources: [
      "https://www.openstreetmap.org/way/293108969",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000127044",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://commons.wikimedia.org/wiki/Category:Kleine_Vermaning_(Hindeloopen)",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de STL van de gekozen schaal.
const i = process.argv.indexOf("--out");
const root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models");
const dir = path.join(root, slug);
const input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`));
const n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++)
    for (let k = 0; k < 9; k++) {
      const off = 84 + t * 50 + 12 + k * 4;
      result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
    }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`);
const j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
