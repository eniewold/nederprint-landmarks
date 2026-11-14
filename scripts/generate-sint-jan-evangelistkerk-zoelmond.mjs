// Sint-Jan Evangelistkerk Zoelmond (Plein 1, rijksmonument 11455): laatgotische
// westtoren van drie bakstenen geledingen met een ingesnoerde naaldspits (vierkante
// voet met hoekschilden, daarboven een achtkante naald), een traptorentje in de hoek
// tussen toren en schip, het gepleisterde pseudobasilicale schip onder één breed
// zadeldak met opgemetselde topgevels, het lagere, vijfachtste gesloten koor met
// steunberen, en de sacristie aan de noordkant van het koor onder het doorgetrokken
// noordelijke koordakvlak.
//
// Gebouwstelsel: +X (u) langs de nok van het schip naar het koor (6,9 graden ten zuiden
// van oost, gemeten langs beide langsgevels en de nok), +Y (v) naar het noorden; z = 0
// op het maaiveld NAP +5,70 m. Contour uit BAG-pand 0214100000002313, dakvlakken uit de
// 3D BAG (LoD2.2) en vlakfits op AHN dsm_05m; geledingen, nissen, traptoren en
// steunberen uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale, Manifold, CrossSection, ccw } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-jan-evangelistkerk-zoelmond";
const B = -0.3;
const GROUND_NAP = 5.7;
const ORIGIN = [149748.0, 439335.0];
const AXIS_DEG = -6.9;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Dakvlak dat vanaf de gootlijn p0→p1 (veelhoek linksom, binnenkant links) met helling s oploopt.
const eavePlane = ([x0, y0], [x1, y1], zEave, s) => {
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  return [s * nx, s * ny, zEave - s * (x0 * nx + y0 * ny)];
};
const lift = ([a, b, c], dz) => [a, b, c + dz];

// ---------- schip: één breed zadeldak, nok uit het midden ----------
// Vlakfits op het AHN: zuiddakvlak 54,9 graden, noorddakvlak 52,4 graden, nok op
// v = -0,66 op NAP +19,69 m; goot zuid NAP +10,85 m, noord NAP +10,47 m.
const NAVE = { u0: -9.0, u1: 9.0, v0: -6.88, v1: 6.43 };
const RIDGE_V = -0.66;
const NAVE_RIDGE = 13.99;
const naveS = [0, 1.421, NAVE_RIDGE - 1.421 * RIDGE_V];
const naveN = [0, -1.3, NAVE_RIDGE + 1.3 * RIDGE_V];
const nave = roofed(rect(NAVE.u0, NAVE.v0, NAVE.u1, NAVE.v1), [naveS, naveN]);
// Opgemetselde topgevels aan beide kopse kanten van het schip, 0,6 m boven het dak.
const gableE = roofed(rect(8.1, NAVE.v0, 9.0, NAVE.v1), [lift(naveS, 0.6), lift(naveN, 0.6)]);
const gableW = roofed(rect(-9.0, NAVE.v0, -8.1, NAVE.v1), [lift(naveS, 0.5), lift(naveN, 0.5)]);

// ---------- koor: vijfachtste sluiting, schilddak met de nok in lijn met het schip ----------
// Nok NAP +18,26 m, zuiddakvlak 56 graden (goot NAP +12,8 m), noorddakvlak 53 graden
// dat over de sacristie doorloopt tot de goot op NAP +8,85 m; oostelijk schild 59 graden.
const CHOIR_RIDGE = 12.56;
const choirPoly = [[8.6, -4.3], [14.9, -4.3], [17.2, -1.99], [17.2, 1.28], [14.9, 3.6], [8.6, 3.6]];
const APEX = [13.9, RIDGE_V];
const FACET_EAVE = 7.0;
const choirS = [0, 1.5, CHOIR_RIDGE - 1.5 * RIDGE_V];
const choirN = [0, -1.33, CHOIR_RIDGE + 1.33 * RIDGE_V];
const facet = (p, q) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L;
  const dist = (APEX[0] - p[0]) * nx + (APEX[1] - p[1]) * ny;
  return eavePlane(p, q, FACET_EAVE, (CHOIR_RIDGE - FACET_EAVE) / dist);
};
const choir = roofed(choirPoly, [choirS, choirN, facet(choirPoly[1], choirPoly[2]), facet(choirPoly[2], choirPoly[3]), facet(choirPoly[3], choirPoly[4])]);
// Sacristie tegen de noordkant van het koor onder het doorgetrokken dakvlak.
const sacristy = roofed(rect(8.6, 3.2, 12.3, NAVE.v1), [choirN]);

// ---------- toren: drie geledingen, ingesnoerde naaldspits ----------
// Voet 6,5 bij 6,75 m (BAG); muren tot NAP +26,8 m (3D BAG-goot), spits tot NAP +36,9 m
// (AHN-top). De hoekschilden lopen tot NAP +29,4 m, daarboven is de naald achtkant.
const T = { u0: -15.5, u1: -9.0, v0: -3.9, v1: 2.85, z1: 9.6, z2: 15.4, eave: 21.1, oct: 23.7, tip: 31.2 };
const tc = [(T.u0 + T.u1) / 2, (T.v0 + T.v1) / 2];
const tierRect = (d) => rect(T.u0 + d, T.v0 + d, T.u1 - d, T.v1 - d);
const tier1 = prism(tierRect(0), B, T.z1);
const tier2 = prism(tierRect(0.15), T.z1 - 0.05, T.z2);
const tier3 = prism(tierRect(0.3), T.z2 - 0.05, T.eave);
const r3 = tierRect(0.3).map(([u, v]) => [u, v, T.eave - 0.05]);
const octR = 2.2 / Math.cos(Math.PI / 8);
const oct = Array.from({ length: 8 }, (_, k) => [tc[0] + octR * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), tc[1] + octR * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), T.oct]);
const spire = hull([...r3, ...oct, [tc[0], tc[1], T.tip]]);
// Overhoekse steunbeertjes op de hoeken van de bovenste geleding (0,9 m, tot onder de goot),
// gelijk met de gevel van de middengeleding zodat ze daar zonder overstek op staan.
const cornerPier = ([u, v], [du, dv]) => prism([[u, v], [u + du * 0.9, v], [u + du * 0.9, v + dv * 0.9], [u, v + dv * 0.9]].map(([a, b]) => [a - du * 0.15, b - dv * 0.15]), T.z2 - 0.05, T.eave - 0.6);
const piers = [[[T.u0 + 0.3, T.v0 + 0.3], [1, 1]], [[T.u1 - 0.3, T.v0 + 0.3], [-1, 1]], [[T.u0 + 0.3, T.v1 - 0.3], [1, -1]], [[T.u1 - 0.3, T.v1 - 0.3], [-1, -1]]].map(([p, d]) => cornerPier(p, d));
// Traptorentje in de hoek tussen de zuidgevel van de toren en de westgevel van het schip:
// achtkant met een achtkante kap.
const TT = { c: [-9.75, -4.6], r: 1.2, eave: 9.6, tip: 11.6 };
const turretRing = (r, z) => Array.from({ length: 8 }, (_, k) => [TT.c[0] + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), TT.c[1] + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
const turret = union([prism(turretRing(TT.r, 0).map(([a, b]) => [a, b]), B, TT.eave), hull([...turretRing(TT.r, TT.eave - 0.05), [TT.c[0], TT.c[1], TT.tip]])]);

// ---------- steunberen rond het koor: twee geledingen met schuine afdekkingen van 45 graden ----------
const buttress = ([x, y], [dx, dy], w, d, h1, h2) => {
  const prof = [[-0.3, B], [d, B], [d, h1], [0.5 * d, h1 + 0.5 * d], [0.5 * d, h2], [-0.3, h2 + 0.5 * d + 0.3]];
  const m = Manifold.extrude(new CrossSection([ccw(prof)]), w).translate([0, 0, -w / 2]).rotate([90, 0, 0]);
  return m.rotate([0, 0, (Math.atan2(dy, dx) * 180) / Math.PI]).translate([x, y, 0]);
};
const c8 = Math.cos(Math.PI / 8), s8 = Math.sin(Math.PI / 8);
const braces = [
  buttress([12.27, -4.3], [0, -1], 0.72, 1.1, 2.6, 5.8),
  buttress([14.9, -4.3], [s8, -c8], 0.75, 1.0, 2.6, 5.8),
  buttress([17.2, -1.99], [c8, -s8], 0.75, 1.0, 2.6, 5.8),
  buttress([17.2, 1.28], [c8, s8], 0.75, 1.0, 2.6, 5.8),
  buttress([14.9, 3.6], [s8, c8], 0.75, 1.0, 2.6, 5.8),
];

let solid = union([nave, gableE, gableW, choir, sacristy, tier1, tier2, tier3, spire, ...piers, turret, ...braces]);

// ---------- vensters, galmgaten en deuren als blinde nissen ----------
// Spitsboognis op een gevelpunt met de normaal naar buiten; 0,4 m diep, 0,1 m buiten de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.4) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Rechthoekige nis (onderste koorvensters, sacristiedeur).
const slot = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const pts = [];
  for (const [a, z] of [[-w / 2, z0], [w / 2, z0], [w / 2, z1], [-w / 2, z1]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const along = ([x0, y0], [x1, y1], t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
const unit = (a, b) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
const outward = ([x0, y0], [x1, y1]) => unit(y1 - y0, -(x1 - x0));
const cuts = [];
// Schip: vier rondboogvensters in de zuidgevel, vier smallere in de noordgevel.
for (const u of [-5.0, -1.0, 3.0, 6.6]) cuts.push(niche([u, NAVE.v0], [0, -1], 1.4, 1.3, 4.4), niche([u, NAVE.v1], [0, 1], 1.0, 1.4, 4.0));
// Koor: zuidgevel met deur en venster, de drie sluitingsvlakken met een spitsboogvenster
// boven een rechthoekig venster.
cuts.push(slot([10.3, -4.3], [0, -1], 1.1, 0, 2.3), niche([13.4, -4.3], [0, -1], 1.3, 3.3, 6.3), slot([13.4, -4.3], [0, -1], 1.1, 1.0, 2.7));
for (const [p, q] of [[choirPoly[1], choirPoly[2]], [choirPoly[2], choirPoly[3]], [choirPoly[3], choirPoly[4]]]) {
  const m = along(p, q, 0.5), o = outward(p, q);
  cuts.push(niche(m, o, 1.3, 3.4, 6.3), slot(m, o, 1.1, 1.0, 2.7));
}
// Sacristie: dubbele deur in de oostgevel.
cuts.push(slot([12.3, 5.0], [1, 0], 1.6, 0, 2.2));
// Toren: westportaal met venster erboven, blindnissen in de middengeleding,
// gekoppelde galmgaten in de bovengeleding.
cuts.push(niche([T.u0, tc[1]], [-1, 0], 1.3, 0, 2.7), niche([T.u0, tc[1]], [-1, 0], 1.0, 3.5, 7.8, 0.35));
const faces = [
  { p: [T.u0 + 0.15, tc[1]], o: [-1, 0], t: [0, 1] },
  { p: [tc[0], T.v1 - 0.15], o: [0, 1], t: [1, 0] },
  { p: [tc[0], T.v0 + 0.15], o: [0, -1], t: [1, 0] },
  { p: [T.u1 - 0.15, tc[1]], o: [1, 0], t: [0, 1] },
];
for (const { p, o, t } of faces) {
  const at = (s, d = 0) => [p[0] + t[0] * s + o[0] * -d, p[1] + t[1] * s + o[1] * -d];
  if (o[0] !== 1) for (const s of [-2.1, -0.7, 0.7, 2.1]) if (!(o[1] === -1 && s > 0)) cuts.push(niche(at(s), o, 1.0, 10.2, 14.8, 0.3));
  for (const s of [-1.3, 1.3]) cuts.push(niche(at(s, 0.15), o, 1.6, 15.9, 20.3, 0.4));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,5-1 m buiten de gevels (zuid, noord, west, oost).
const groundSamplePoints = [[-6, -7.6], [0, -7.6], [6, -7.6], [-6, 7.1], [0, 7.1], [6, 7.1], [11, 7.1], [-16.2, -2], [-16.2, 1.5], [-12.5, 3.6], [18.0, -0.35], [11, -5.0]];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Jan Evangelistkerk Zoelmond",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0214100000002313"],
    description:
      "Laatgotische westtoren met drie geledingen en ingesnoerde naaldspits, traptorentje, pseudobasilicaal schip onder één zadeldak met topgevels, lager vijfachtste gesloten koor met steunberen en sacristie onder het doorgetrokken noorddakvlak; oorsprong RD (149748, 439335), +X langs de schipnok naar het koor.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveSouthNapM: +(GROUND_NAP + naveS[2] + naveS[1] * NAVE.v0).toFixed(2),
      naveEaveNorthNapM: +(GROUND_NAP + naveN[2] + naveN[1] * NAVE.v1).toFixed(2),
      naveRidgeNapM: +(GROUND_NAP + NAVE_RIDGE).toFixed(2),
      choirRidgeNapM: +(GROUND_NAP + CHOIR_RIDGE).toFixed(2),
      towerEaveNapM: +(GROUND_NAP + T.eave).toFixed(2),
      spireTipNapM: +(GROUND_NAP + T.tip).toFixed(2),
      lengthM: 33.8,
      widthM: 13.3,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000002313",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11455",
      "https://nl.wikipedia.org/wiki/Nederlands_Hervormde_kerk_(Zoelmond)",
      "https://reliwiki.nl/index.php/Zoelmond,_Plein_1_-_Johannes_Evangelist",
      "https://commons.wikimedia.org/wiki/File:ZOELMOND_TOREN_HERVORMDE_KERK.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_Zoelmond.JPG",
      "https://commons.wikimedia.org/wiki/File:N-H_St.Jan-Evangelist-kerk_Zoelmond.jpg",
      "https://commons.wikimedia.org/wiki/File:ZOELMOND_HERVORMDE_KERK_1.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk_Zoelmond.jpg",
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
