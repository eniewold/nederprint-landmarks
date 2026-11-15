// Sint-Martinuskerk in Beek (Limburg): neoromaanse kruisbasiliek, koor en transept 1889-1890
// (Lambert von Fisenne), schip 1892-1893, westbouw met westtransept en toren 1909-1910
// (Joseph Cuypers en Jan Stuyt), vieringsdakruiter 1998 (J. Wehrung). Rijksmonument 8752.
//
// Gebouwstelsel: x langs de nok naar het oosten (koor), y naar het noorden, z omhoog vanaf
// NAP +78,9 m (maaiveld aan de west-, zuid- en noordkant). Oorsprong in het hart van de
// viering. Maten uit de BAG-contour (pand 0888100000012615), de 3D BAG (LoD2.2-dakvlakken)
// en het AHN (dsm_05m, dtm_05m); zie models/sint-martinuskerk-beek/README.md.
import { union, hull, prism, rect, circle, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'sint-martinuskerk-beek';
// Vlakke onderkant 2 m onder het modelmaaiveld: ten noordoosten van de apsis ligt de straat
// Achter de Kerk 1,7 m lager (NAP +77,2), daar moet de voet ook in het terrein staan.
const B = -2.0;
const O = [183843.81, 327737.86];
const axis = [0.974644, 0.22376]; // 12,93 graden vanaf oost (BAG-langsgevels en 3D BAG-nokken)
const S = 0.966; // helling 44 graden van schip, koor en transepten (3D BAG 43,0-44,2)

// Prisma op een veelhoek van B tot z, afgesneden door dakvlakken z = a x + b y + c.
const roofed = (poly, planes, z = 60) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak met de nok langs x op y = yc, of langs y op x = xc.
const gableX = (yc, ridge, s) => [[0, -s, ridge + s * yc], [0, s, ridge - s * yc]];
const gableY = (xc, ridge, s) => [[-s, 0, ridge + s * xc], [s, 0, ridge - s * xc]];
// Ronde muur met kegeldak (apsis, traptoren, zijapsis).
const roundTower = (c, r, wall, apex, n = 32) =>
  union([prism(circle(c, r, n), B, wall), hull([...circle(c, r, n).map(([x, y]) => [x, y, wall]), [c[0], c[1], apex]])]);
// Blinde nis met een spitse bovenkant van 45 graden: breedte w, van z0 tot z1, diepte langs
// +y vóór de draaiing (angle in graden om z), geplaatst op (x, y).
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.5) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
// Nissen per gevelrichting; de nis begint 0,1 m buiten de muur en gaat 0,4 m erin.
const southN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0);
const northN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180);
const westN = (wx, y, w, z0, z1) => niche(wx - 0.1, y, w, z0, z1, -90);
const eastN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90);
// Lisene of pilaster: blok van 0,9-1,0 m dat 0,3 m uit de muur steekt.
const block = (x0, y0, x1, y1, z1) => prism(rect(x0, y0, x1, y1), B, z1);

// ---------- hoofdmaten (z boven NAP +78,9) ----------
const NAVE_W = 4.9, NAVE_RIDGE = 19.3; // schip en koor: nok NAP +98,2, goot +93,5
const AISLE_W = 9.66, AISLE_IN = 9.7, AISLE_SLOPE = 0.483; // zijbeuken: lessenaar van +88,6 naar +86,3
const WEST_FRONT = -45.3, CHOIR_END = 11.3;
const TR_X = 4.88, TR_S = -15.1, TR_N = 15.5, TR_RIDGE = 18.2; // oosttransept, nok +97,1
const WT_X0 = -36.95, WT_X1 = -27.5, WT_XC = -32.2, WT_S = -12.11, WT_N = 12.19, WT_RIDGE = 14.55; // westtransept, nok +93,45
const TW = { x0: -45.3, x1: -36.8, y0: 4.15, y1: 12.65, top: 35.9, apex: 43.27 }; // toren: tentdak +114,8 tot +122,17
const TWC = [(TW.x0 + TW.x1) / 2, (TW.y0 + TW.y1) / 2];

// ---------- bouwdelen ----------
const parts = [];
// Schip met koor onder één doorgaande nok.
parts.push(roofed(rect(WEST_FRONT, -NAVE_W, CHOIR_END, NAVE_W), gableX(0, NAVE_RIDGE, S)));
// Zijbeuken onder lessenaarsdaken tussen westtransept en oosttransept.
parts.push(roofed(rect(WT_X1 - 0.1, -AISLE_W, -TR_X + 0.1, -NAVE_W + 0.1), [[0, AISLE_SLOPE, AISLE_IN + AISLE_SLOPE * NAVE_W]]));
parts.push(roofed(rect(WT_X1 - 0.1, NAVE_W - 0.1, -TR_X + 0.1, AISLE_W), [[0, -AISLE_SLOPE, AISLE_IN + AISLE_SLOPE * NAVE_W]]));
// Oosttransept (1889-1890), nok dwars op het schip.
parts.push(roofed(rect(-TR_X, TR_S, TR_X, TR_N), gableY(0, TR_RIDGE, S)));
// Westtransept (1909-1910), lager: de nok ligt op de goothoogte van het schip.
parts.push(roofed(rect(WT_X0, WT_S, WT_X1, WT_N), gableY(WT_XC, WT_RIDGE, S)));
// Halfronde apsis met kegeldak (goot +89,84, top +93,9).
parts.push(roundTower([CHOIR_END, 0.1], 4.45, 10.94, 15.0, 40));
// Zijkoren: lessenaars tegen het koor, met elk een kleine ronde apsis.
parts.push(roofed(rect(TR_X - 0.1, -AISLE_W, 11.0, -NAVE_W + 0.1), [[0, 0.607, 10.35 + 0.607 * NAVE_W]]));
parts.push(roofed(rect(TR_X - 0.1, NAVE_W - 0.1, 11.0, 9.5), [[0, -0.6, 10.3 + 0.6 * NAVE_W]]));
parts.push(roundTower([10.9, -6.6], 2.45, 5.7, 8.9, 28));
parts.push(roundTower([10.65, 6.75], 2.3, 6.2, 8.56, 28));
// Sacristie ten zuiden van het koor: zadeldak met de nok langs x, topgevel naar het oosten.
parts.push(roofed(rect(4.1, -17.46, 11.66, -9.5), gableX(-13.48, 9.3, 0.6)));
// Toren met lisenen, kroonlijst met een onderkant van 45 graden en vierzijdig tentdak.
parts.push(prism(rect(TW.x0, TW.y0, TW.x1, TW.y1), B, TW.top));
for (const [cx, cy, sx, sy] of [[TW.x0, TW.y0, -1, -1], [TW.x1, TW.y0, 1, -1], [TW.x0, TW.y1, -1, 1], [TW.x1, TW.y1, 1, 1]]) {
  const xa = cx - sx * 0.7, xb = cx + sx * 0.3, ya = cy - sy * 0.7, yb = cy + sy * 0.3;
  parts.push(block(Math.min(xa, xb), Math.min(ya, yb), Math.max(xa, xb), Math.max(ya, yb), TW.top - 0.6));
}
const twRing = (d, z) => rect(TW.x0 - d, TW.y0 - d, TW.x1 + d, TW.y1 + d).map(([x, y]) => [x, y, z]);
parts.push(hull([...twRing(0, TW.top - 0.9), ...twRing(0.3, TW.top - 0.6), ...twRing(0.3, TW.top)]));
parts.push(hull([...twRing(0.3, TW.top - 0.01), [TWC[0], TWC[1], TW.apex]]));
// Portaal aan de noordkant van de toren (ingang), topgevel naar het noorden, nok +85,9.
parts.push(roofed(rect(-43.9, TW.y1 - 0.1, -36.8, 15.15), gableY(-40.35, 7.0, 1.09)));
// Lage aanbouw tegen de westkant van de toren (plat, +81,1).
parts.push(block(-47.65, 6.3, TW.x0 + 0.1, 12.0, 2.2));
// Zuidportaal voor het westtransept, topgevel naar het zuiden, nok +85,25.
parts.push(roofed(rect(-34.96, -17.25, -29.27, WT_S + 0.1), gableY(-32.12, 6.35, 1.07)));
// Ronde traptoren en halfronde doopkapel tegen de zuidmuur van de westelijke travee.
parts.push(roundTower([-42.4, -6.1], 1.6, 7.6, 10.7, 24));
{
  // Tot in de traptoren doorgetrokken, zodat er tussen beide geen spleet tegen de muur blijft.
  const plan = [[WT_X0 + 0.1, -NAVE_W + 0.1], [-42.0, -NAVE_W + 0.1],
    ...Array.from({ length: 13 }, (_, k) => { const t = Math.PI + (Math.PI * k) / 12; return [-39.5 + 2.5 * Math.cos(t), -6.4 + 2.5 * Math.sin(t)]; })];
  parts.push(union([prism(plan, B, 3.4), hull([...plan.map(([x, y]) => [x, y, 3.4]), [-39.5, -6.4, 6.5], [-39.5, -NAVE_W + 0.1, 6.5]])]));
}
// Vieringsdakruiter (1998): achtkante lantaarn en achtkante naaldspits.
{
  const c = [-0.1, 0.0];
  parts.push(prism(circle(c, 1.2, 8, Math.PI / 8), 15.5, 23.8));
  parts.push(hull([...circle(c, 1.2, 8, Math.PI / 8).map(([x, y]) => [x, y, 23.79]), [c[0], c[1], 32.5]]));
}
// Driehoekige dakkapellen op het schip (bulten van 1 tot 1,5 m in het AHN).
const roofZ = (y) => NAVE_RIDGE - S * Math.abs(y);
const dormer = (x, side) => {
  const y0 = side * 3.8, z0 = roofZ(y0), yb = side * 2.0;
  return hull([[x - 0.7, y0, z0], [x + 0.7, y0, z0], [x, y0, z0 + 1.3], [x - 0.7, yb, z0], [x + 0.7, yb, z0], [x, yb, z0 + 1.3]]);
};
for (const x of [-41.1, -32.6, -24.6, -16.1, -8.1]) parts.push(dormer(x, -1));
for (const x of [-24.6, -16.1, -8.1]) parts.push(dormer(x, 1));
// Pilasters tussen de vier traveeën van de zijbeuken.
const BAYS = [-27.5, -21.85, -16.2, -10.55, -4.9];
for (const x of BAYS.slice(1, -1)) {
  parts.push(block(x - 0.45, -AISLE_W - 0.3, x + 0.45, -AISLE_W + 0.1, 7.0));
  parts.push(block(x - 0.45, AISLE_W - 0.1, x + 0.45, AISLE_W + 0.3, 7.0));
}
// Hoeklisene op de zuidwesthoek van het schip.
parts.push(block(WEST_FRONT - 0.3, -NAVE_W - 0.3, WEST_FRONT + 0.6, -NAVE_W + 0.6, 14.0));
// Hoeklisenen aan de topgevels van het oosttransept.
for (const [x, y, sy] of [[-TR_X, TR_S, -1], [TR_X, TR_S, -1], [-TR_X, TR_N, 1], [TR_X, TR_N, 1]]) {
  const y0 = y - sy * 0.1, y1 = y + sy * 0.3;
  parts.push(block(x - 0.5, Math.min(y0, y1), x + 0.5, Math.max(y0, y1), 13.0));
}
let solid = union(parts);

// ---------- vensters, portalen en galmgaten als blinde nissen ----------
const cuts = [];
for (const [i, x0] of BAYS.slice(0, -1).entries()) {
  const xc = (x0 + BAYS[i + 1]) / 2;
  for (const dx of [-1.3, 1.3]) {
    cuts.push(southN(xc + dx, -AISLE_W, 1.0, 2.2, 5.6), northN(xc + dx, AISLE_W, 1.0, 2.2, 5.6));
    cuts.push(southN(xc + dx, -NAVE_W, 0.9, 10.6, 13.4), northN(xc + dx, NAVE_W, 0.9, 10.6, 13.4));
  }
}
// Westtransept: drie vensters in elke topgevel (zuid boven het portaal).
for (const [dx, extra] of [[-1.15, 0], [0, 0.5], [1.15, 0]]) {
  cuts.push(southN(WT_XC + dx, WT_S, 0.9, 6.0, 9.1 + extra), northN(WT_XC + dx, WT_N, 0.9, 5.0, 9.1 + extra));
}
// Oosttransept: roosvenster in de top en twee hoge vensters eronder.
for (const [wy, f] of [[TR_S, southN], [TR_N, northN]]) {
  cuts.push(f(0, wy, 2.2, 10.4, 13.4), f(-1.4, wy, 1.0, 3.0, 8.6), f(1.4, wy, 1.0, 3.0, 8.6));
}
// Apsis: vijf hoge vensters.
for (const deg of [-60, -30, 0, 30, 60]) {
  const t = (deg * Math.PI) / 180, r = 4.45 + 0.1;
  cuts.push(niche(CHOIR_END + r * Math.cos(t), 0.1 + r * Math.sin(t), 1.0, 3.5, 8.6, deg + 90));
}
// Oostgevel van het koor boven de apsis: rond venster.
cuts.push(eastN(CHOIR_END, 0, 1.4, 15.4, 17.6));
// Westgevel van het schip: roosvenster en twee ronde vensters.
cuts.push(westN(WEST_FRONT, -0.4, 2.4, 12.2, 15.4), westN(WEST_FRONT, -2.6, 1.4, 4.6, 7.2), westN(WEST_FRONT, 1.8, 1.4, 4.6, 7.2));
// Toren: vijf galmgaten per zijde (arcade met zuiltjes), roosvenster boven het portaal en in de westgevel.
for (const d of [-2.7, -1.35, 0, 1.35, 2.7]) {
  cuts.push(northN(TWC[0] + d, TW.y1, 0.9, 31.0, 33.9), southN(TWC[0] + d, TW.y0, 0.9, 31.0, 33.9));
  cuts.push(westN(TW.x0, TWC[1] + d, 0.9, 31.0, 33.9), eastN(TW.x1, TWC[1] + d, 0.9, 31.0, 33.9));
}
cuts.push(northN(TWC[0], TW.y1, 1.8, 13.6, 16.6), westN(TW.x0, TWC[1], 1.8, 13.6, 16.6));
// Portalen: dubbele deur in het torenportaal, rondboogportaal in het zuidportaal.
cuts.push(northN(-40.35, 15.15, 3.4, -0.3, 3.9), southN(-32.12, -17.25, 2.0, -0.3, 3.6));
// Sacristie: twee rijen vensters in de zuidgevel en twee in de oostelijke topgevel.
for (const x of [5.4, 7.0, 8.6, 10.2]) cuts.push(southN(x, -17.46, 0.9, 3.6, 5.9), southN(x, -17.46, 0.9, 1.0, 2.8));
for (const y of [-14.6, -12.4]) cuts.push(eastN(11.66, y, 0.9, 3.6, 6.4));
// Doopkapel en traptoren: kleine vensters.
cuts.push(southN(-39.5, -8.9, 0.8, 0.9, 2.6));
// Roosvenster in de zuidmuur van de westelijke travee, boven de doopkapel.
cuts.push(southN(-40.5, -NAVE_W, 2.4, 9.2, 12.1));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Martinuskerk Beek',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-20, -10.5], [-10, -10.5], [-20, 10.5], [-10, 10.5], [-46.3, -2], [-36, -13], [-30, 13], [-32, -18.1], [-40.4, 16], [-46.3, 3]],
    replacesBuildings: ['NL.IMBAG.Pand.0888100000012615'],
    description:
      'Neoromaanse kruisbasiliek; oorsprong in het hart van de viering op NAP +78,9 m, x langs de nok naar het koor (oost-noordoost), y naar het noorden; toren in de noordwesthoek met tentdak, westtransept, oosttransept met vieringsdakruiter, apsis met twee zijapsissen.',
    realWorld: {
      groundNapM: 78.9,
      naveRidgeNapM: 98.2,
      naveGutterNapM: 93.5,
      transeptRidgeNapM: 97.1,
      westTranseptRidgeNapM: 93.45,
      towerEavesNapM: 114.8,
      towerPeakNapM: 122.17,
      roofTurretPeakNapM: 111.4,
      apseGutterNapM: 89.84,
      lengthM: 61.0,
      transeptWidthM: 30.6,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Beek,_Nederlands_Limburg)',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/8752',
      'https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Beek,_Limburg)',
      'https://www.openstreetmap.org/way/275339051',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000012615',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});

// STL's op de andere schalen door de schaal-STL te herschalen.
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii');
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
