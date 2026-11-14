// Ursuskerk Termunten (Petrus Muntinghepad 11, rijksmonument 35003), op het verhoogde kerkhof van de wierde van
// Groot-Termunten. Wat staat is het koor en de vieringtravee van een romanogotische kruiskerk uit de tweede helft
// van de dertiende eeuw; de dwarsarmen zijn eind zestiende eeuw en het schip in de zeventiende eeuw gesloopt. Na de
// brand van april 1945 is de kerk van 1948 tot 1951 hersteld en kreeg ze een aangebouwde westtoren met tentdak.
// Eén hoog zadeldak van ruim 53 graden over viering en koor, met een rijk met nissen versierde oostgevel en
// koorgevels (pseudotriforium): een rij hoge rondboognissen met vensters en daaronder een rij oculi. Een brede
// muurpijler scheidt de vieringtravee van het koor; op de noordwesthoek een tweede pijler. Aan de noordzijde een
// klein portaal en naast de toren een houten schuurtje.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 4,5 graden ten zuiden van oost (vlakfit van
// beide dakvlakken in AHN dsm_05m: 4,3 en 5,1 graden; BAG-noordgevel 4,2), +Y (v) naar het noorden, de nok op v = 0.
// z = 0 op NAP +3,0 m, het maaiveld op het kerkhof rond de kerk (AHN dtm_05m 2,9 tot 3,1).
//
// Contour uit de BAG, dakvlakken, nok, de toren en zijn tentdak uit AHN dsm_05m en de 3D BAG (LoD2.2); de
// gevelindeling (nissen, vensters, oculi, pijlers) geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "ursuskerk-termunten";
const B = -0.3;
const GROUND_NAP = 3.0;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok, in het midden van de BAG-contour van viering en koor.
const ORIGIN = [265628.53, 591449.36];
const AXIS_DEG = -4.5;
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
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Ronde nis (oculus) als achthoek met middelpunt op hoogte zc.
const oculus = ([x, y], [ox, oy], d, zc, depth = 0.3) => {
  const pts = [];
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 8 + (k * Math.PI) / 4;
    for (const t of [-depth, 0.6]) pts.push([(d / 2) * Math.cos(a), t, zc + (d / 2) * Math.sin(a)]);
  }
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const sq = (cu, cv, h, z) => [[cu - h, cv - h, z], [cu + h, cv - h, z], [cu + h, cv + h, z], [cu - h, cv + h, z]];
const box3 = (u0, v0, u1, v1, z) => [[u0, v0, z], [u1, v0, z], [u1, v1, z], [u0, v1, z]];

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const U0 = -9.0, U1 = 12.2; // westgevel (achter de toren) en oostgevel (BAG 12,06 tot 12,46)
const V = 6.25; // halve breedte tussen de muren (BAG 12,4 tot 12,7 m)
const RIDGE = nap(22.26); // nok NAP +22,26 (snijlijn van de vlakfits; 3D BAG 22,29)
const SL = 1.35; // dakvlakken 53,5 graden (vlakfit zuid 1,36, noord 1,33; 3D BAG 52,7 en 53,2 graden)
const OVER = 0.35; // dakoverstek langs de goten (AHN: dakrand 0,2 tot 0,5 m buiten de muren)
const EAVE = +(RIDGE - SL * V).toFixed(3); // goot op de muurlijn, NAP +13,82
const EDGE = +(RIDGE - SL * (V + OVER)).toFixed(3); // onderrand van het overstek
// Westtoren (1948-1951): 6,0 bij 6,1 m, iets ten zuiden van de nok (AHN-DSM en BAG).
const T = { u: -11.0, v: -0.9, h: 3.04 };
const T_EAVE = nap(23.9); // muurkop van de toren (AHN: 23,8 tot 24,5 met de dakrand)
const T_APEX = nap(28.66); // top van het tentdak (3D BAG; AHN 28,3 en met de windvaan 29,3)
const T_OVER = 0.35;

const parts = [];
// ---------- viering en koor ----------
// Muren met beide topgevels: een prisma onder de twee dakvlakken.
parts.push(roofed(rect(U0, -V, U1, V), [[0, SL, RIDGE], [0, -SL, RIDGE]]));
// Dak met overstek langs de goten, gedragen door een kraag van 45 graden.
parts.push(roofed(rect(U0, -V - OVER, U1, V + OVER), [[0, SL, RIDGE], [0, -SL, RIDGE]], EDGE - 0.25));
for (const s of [-1, 1]) {
  parts.push(hull([
    [U0, s * V, EDGE - 0.25 - OVER], [U1, s * V, EDGE - 0.25 - OVER],
    [U0, s * V, EDGE - 0.25], [U1, s * V, EDGE - 0.25],
    [U0, s * (V + OVER), EDGE - 0.25], [U1, s * (V + OVER), EDGE - 0.25],
  ]));
}
// Gemetselde plint met een afgeschuinde bovenkant.
parts.push(hull([...box3(U0, -V - 0.25, U1 + 0.25, V + 0.25, B), ...box3(U0, -V - 0.25, U1 + 0.25, V + 0.25, 0.55), ...box3(U0, -V, U1, V, 0.8)]));
// Brede muurpijlers tussen viering en koor (zuid en noord) en op de noordwesthoek, met een schuine kop.
const pier = (u0, u1, side, out, top) => hull([
  [u0, side * V, B], [u1, side * V, B], [u0, side * (V + out), B], [u1, side * (V + out), B],
  [u0, side * (V + out), top - out], [u1, side * (V + out), top - out], [u0, side * V, top], [u1, side * V, top],
]);
parts.push(pier(-1.4, 0.2, -1, 0.5, EAVE - 0.4), pier(-1.4, 0.2, 1, 0.5, EAVE - 0.4), pier(-9.0, -7.75, 1, 0.45, EAVE - 0.4));
// Hoeklisenen aan de oostgevel, tot onder het dakoverstek.
for (const s of [-1, 1]) parts.push(prism(rect(11.2, s < 0 ? -V - 0.35 : V - 1.0, U1 + 0.35, s < 0 ? -V + 1.0 : V + 0.35), B, EDGE - 0.25));

// ---------- westtoren ----------
{
  const { u, v, h } = T;
  parts.push(prism(rect(u - h, v - h, u + h, v + h), B, T_EAVE));
  parts.push(hull([...sq(u, v, h + 0.25, B), ...sq(u, v, h + 0.25, 0.55), ...sq(u, v, h, 0.8)]));
  // Tentdak met overstek op een kraag van 45 graden.
  parts.push(hull([...sq(u, v, h, T_EAVE - 0.15 - T_OVER), ...sq(u, v, h + T_OVER, T_EAVE - 0.15)]));
  parts.push(hull([...sq(u, v, h + T_OVER, T_EAVE - 0.16), ...sq(u, v, h + T_OVER, T_EAVE), [u, v, T_APEX]]));
}

// ---------- aanbouwen aan de noordzijde ----------
// Portaal met een afgewolfd lessenaarsdak (3D BAG NAP 5,42 tot 6,12).
parts.push(roofed(rect(-7.05, V - 0.2, -4.55, 7.75), [
  [0, -0.4, nap(6.12) + 0.4 * V], // noordvlak, van NAP 6,12 aan de muur naar 5,52 aan de voorkant
  [0.6, 0, nap(5.42) + 0.6 * 7.05], // westschild
  [-0.6, 0, nap(5.42) - 0.6 * 4.55], // oostschild
]));
// Houten schuurtje tussen toren en noordgevel, lessenaarsdak (3D BAG NAP 5,63 tot 6,28).
parts.push(roofed(rect(-13.5, T.v + T.h - 0.2, U0 + 0.2, 4.1), [[0, -0.36, nap(6.28) + 0.36 * (T.v + T.h)]]));

let solid = union(parts);

// ---------- nissen, vensters en oculi ----------
const cuts = [];
const S = [0, -1], N = [0, 1], E = [1, 0], Wd = [-1, 0];
// Koor: vier hoge rondboognissen per zijgevel (pseudotriforium) met daaronder oculi.
const ARC = [1.575, 4.325, 7.075, 9.825];
for (const [face, side, windows] of [[S, -V, [0, 1, 2]], [N, V, [0, 1]]]) {
  ARC.forEach((u, k) => {
    cuts.push(niche([u, side], face, 2.1, 3.6, 9.6));
    if (windows.includes(k)) cuts.push(niche([u, side], face, 1.0, 4.7, 8.9, 0.6));
    cuts.push(oculus([u, side], face, 1.0, 2.4));
  });
}
// Vieringtravee: twee vensters in een omlijstende nis per zijgevel.
for (const u of [-6.2, -3.1]) {
  cuts.push(niche([u, -V], S, 1.6, 2.6, 8.2));
  cuts.push(niche([u, -V], S, 0.95, 3.0, 7.7, 0.6));
}
for (const u of [-5.8, -3.3]) {
  cuts.push(niche([u, V], N, 1.6, 3.6, 8.2));
  cuts.push(niche([u, V], N, 0.95, 3.9, 7.7, 0.6));
}
// Oostgevel: arcade van vijf nissen met drie vensters, oculi eronder, en in de topgevel vijf getrapte nissen.
for (const [v, w, top, win] of [[0, 2.5, 9.7, [1.1, 8.65]], [2.5, 1.9, 9.4, [0.9, 7.4]], [-2.5, 1.9, 9.4, [0.9, 7.4]], [4.67, 2.0, 9.4, null], [-4.67, 2.0, 9.4, null]]) {
  cuts.push(niche([U1, v], E, w, 3.6, top));
  if (win) cuts.push(niche([U1, v], E, win[0], 4.6, win[1], 0.6));
  cuts.push(oculus([U1, v], E, 1.0, 2.4));
}
for (const [v, w, top] of [[0, 1.6, 16.3], [1.8, 1.5, 14.7], [-1.8, 1.5, 14.7], [3.45, 1.3, 12.9], [-3.45, 1.3, 12.9]]) cuts.push(niche([U1, v], E, w, 11.0, top));
// Noordportaal: deur.
cuts.push(niche([-5.8, 7.75], N, 1.0, B + 0.3, 2.1));
// Toren: galmgaten (twee per zijde, niet aan de oostzijde onder het kerkdak), uurwerk, een venster en de deur.
{
  const { u, v, h } = T;
  const faces = [[[u, v - h], S, [1, 0]], [[u - h, v], Wd, [0, 1]], [[u, v + h], N, [1, 0]]];
  for (const [[x, y], face, along] of faces) {
    for (const s of [-0.6, 0.6]) cuts.push(niche([x + s * along[0], y + s * along[1]], face, 0.9, 15.2, 17.2, 0.35));
    cuts.push(oculus([x, y], face, 1.2, 19.6, 0.2));
  }
  cuts.push(oculus([u + h, v], E, 1.2, 19.6, 0.2));
  cuts.push(niche([u, v - h], S, 0.9, 7.0, 8.7));
  cuts.push(niche([u - h, v], Wd, 0.9, 7.0, 8.7));
  cuts.push(niche([u + h - 1.2, v - h], S, 1.0, B + 0.3, 2.4));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Ursuskerk Termunten",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-6, -7.3], [0.8, -7.3], [6, -7.3], [11, -7.3],
      [-2.5, 7.3], [3, 7.3], [9, 7.3],
      [13.3, -3], [13.3, 3],
      [-14.8, -2.5], [-14.8, 1],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0010100000008262"],
    description: "Oorsprong op de nok in het midden van viering en koor, X langs de nok naar het oosten (4,5 graden ten zuiden van oost); restant van een romanogotische kruiskerk onder een steil zadeldak, met nissen, vensters en oculi in de koor- en oostgevels, een brede pijler tussen viering en koor, een westtoren met tentdak uit 1948-1951, een noordportaal en een schuurtje naast de toren.",
    realWorld: {
      groundNapM: GROUND_NAP, eaveNapM: +(EAVE + GROUND_NAP).toFixed(2), ridgeNapM: 22.26, roofPitchDeg: 53.5,
      towerEaveNapM: 23.9, towerApexNapM: 28.66, lengthM: 21.2, widthM: 12.5, towerM: [6.08, 6.08],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Ursuskerk_(Termunten)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35003",
      "https://commons.wikimedia.org/wiki/Category:Ursuskerk,_Termunten",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000008262",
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
