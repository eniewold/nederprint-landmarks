// Sint-Martinuskerk in Born (gemeente Sittard-Geleen, Limburg): neogotische kruiskerk van
// baksteen, 1906 naar een ontwerp van Caspar Franssen (schip met smalle lagere zijbeuken,
// toren midden voor de kerk met ingesnoerde naaldspits, zeszijdige traptoren, doopkapel en
// dagkapel naast de toren). In 1959 (Jos Franssen) kwamen er een even hoog transept, een
// nieuwe apsis met twee zijapsissen, kapellen in de oksels en een sacristie bij.
// Rijksmonument 521968 (zonder de uitbreiding van 1959).
//
// Gebouwstelsel: x langs de nok van toren (noordwest) naar apsis (zuidoost), y naar het
// noordoosten, z omhoog vanaf NAP +36,9 m. De maten staan in de meetcoördinaten (u, v) uit de
// BAG en het AHN; aan het eind schuift het model naar de oorsprong in het hart van de viering
// (u 10,3, v 4,45). Bronnen: BAG-pand 1883100000029056, 3D BAG (LoD2.2), AHN dsm/dtm 0,5 m,
// foto's van Commons (RCE 20038334, 2015) en Reliwiki (2008); zie README.md.
import { union, hull, prism, rect, circle, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'sint-martinuskerk-born';
const B = -0.6; // vlakke onderkant; het terrein loopt van NAP +36,7 (noordoost) tot +37,6 (zuidwest)
const U0 = 10.3, V0 = 4.45; // hart van de viering in de meetcoördinaten
const O = [184542.035, 337943.138];
const axis = [0.725374, -0.688355]; // -43,5 graden: BAG-langsgevels en 3D BAG-nok van het schip

// Prisma op een veelhoek van B tot z, afgesneden door dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 60) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak met de nok langs u op v = vc, of langs v op u = uc.
const gableU = (vc, ridge, s) => [[0, -s, ridge + s * vc], [0, s, ridge - s * vc]];
const gableV = (uc, ridge, s) => [[-s, 0, ridge + s * uc], [s, 0, ridge - s * uc]];
// Blinde nis met een spitse bovenkant van 45 graden; diepte langs +y vóór de draaiing.
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.5) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
// Nissen per gevelrichting (-v, +v, -u, +u); de nis begint 0,1 m buiten de muur.
const swN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0);
const neN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180);
const nwN = (wx, y, w, z0, z1) => niche(wx - 0.1, y, w, z0, z1, -90);
const seN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90);
// Nis in een schuine muur van p naar q (buitenkant rechts van p→q), midden op fractie t.
const wallN = ([px, py], [qx, qy], t, w, z0, z1) => {
  const L = Math.hypot(qx - px, qy - py), nx = (qy - py) / L, ny = -(qx - px) / L;
  const deg = (Math.atan2(nx, -ny) * 180) / Math.PI;
  return niche(px + t * (qx - px) + 0.1 * nx, py + t * (qy - py) + 0.1 * ny, w, z0, z1, deg);
};
// Dakkapel met een puntkap: voorkant op (x, y) met de dakhoogte zf, naar buiten gericht volgens
// deg (0 = -v, 180 = +v, -90 = -u, 90 = +u); de achterkant verdwijnt in het dakvlak met helling s.
const dormer = (x, y, deg, zf, s, w = 1.4, h = 1.3) => {
  const d = h / s + 0.4;
  return hull([[-w / 2, 0, zf], [w / 2, 0, zf], [0, 0, zf + h], [-w / 2, d, zf - 0.2], [w / 2, d, zf - 0.2], [0, d, zf + h]])
    .rotate([0, 0, deg]).translate([x, y, 0]);
};
const block = (x0, y0, x1, y1, z1, z0 = B) => prism(rect(x0, y0, x1, y1), z0, z1);

// ---------- hoofdmaten (z boven NAP +36,9) ----------
const NAVE = { v0: 0, v1: 8.9, u0: -23.8, u1: 15.05, ridge: 19.36, s: 1.48 }; // nok +56,26, goot +49,67
const AISLE = { u0: -23.5, u1: 0.6, sw: -3.75, ne: 12.65, s: 0.615, top: 9.2 }; // lessenaar +46,1 → +43,7
const BAYS = [-23.5, -18.7, -13.85, -9.0, -4.2, 0.6]; // vijf traveeën van 4,8 m
const TR = { u0: 5.5, u1: 15.05, uc: 10.3, ridge: 19.4, s: 1.38, v0: -8.0, v1: 17.1 }; // transept, nok +56,3
const LOW = { ridge: 13.6, s: 1.4, v0: -18.9 }; // lagere zuidwestarm, nok +50,5
const TW = { uc: -27.05, vc: 4.45, h: 3.375, top: 26.1, neck: 28.4, neckR: 2.45, apex: 44.6 }; // toren
const tw = { u0: TW.uc - TW.h, u1: TW.uc + TW.h, v0: TW.vc - TW.h, v1: TW.vc + TW.h };

const parts = [];
// Schip met koor onder één doorgaande nok, van de toren tot de apsis.
parts.push(roofed(rect(NAVE.u0, NAVE.v0, NAVE.u1, NAVE.v1), gableU(V0, NAVE.ridge, NAVE.s)));
// Smalle zijbeuken onder lessenaarsdaken; de middelste travee springt 1,05 m uit.
parts.push(roofed([...rect(AISLE.u0, AISLE.sw, AISLE.u1, NAVE.v0 + 0.1)], [[0, AISLE.s, AISLE.top - 0.2 * AISLE.s]]));
parts.push(roofed(rect(BAYS[2], AISLE.sw - 1.05, BAYS[3], AISLE.sw + 0.1), [[0, AISLE.s, AISLE.top - 0.2 * AISLE.s]]));
parts.push(roofed(rect(AISLE.u0, NAVE.v1 - 0.1, AISLE.u1, AISLE.ne), [[0, -AISLE.s, AISLE.top + AISLE.s * 8.7]]));
parts.push(roofed(rect(BAYS[2], AISLE.ne - 0.1, BAYS[3], AISLE.ne + 1.1), [[0, -AISLE.s, AISLE.top + AISLE.s * 8.7]]));
// Doopkapel (zuidwest) en dagkapel (noordoost) naast de toren: schilddaken, top +47,2.
const CB = { u0: -27.2, u1: -23.45, uc: -25.35, top: 10.3, s: 2.0 };
const cbU = gableV(CB.uc, CB.top, CB.s);
parts.push(roofed(rect(CB.u0, -4.2, CB.u1, tw.v0 + 0.1), [...cbU, [0, CB.s, CB.top + CB.s * 2.3]]));
parts.push(roofed(rect(CB.u0, tw.v1 - 0.1, CB.u1, 13.1), [...cbU, [0, -CB.s, CB.top + CB.s * 11.2]]));
// Kapellen in de oksels van schip en transept (1959): schilddaken met de nok dwars op het schip.
const chU = gableV(3.4, 11.8, 1.55);
parts.push(roofed(rect(0.5, -8.1, TR.u0 + 0.1, NAVE.v0 + 0.1), [...chU, [0, 1.75, 11.8 + 1.75 * 5.6], [0, -1.75, 11.8 - 1.75 * 2.4]]));
parts.push(roofed(rect(0.55, NAVE.v1 - 0.1, TR.u0 + 0.1, 17.0), [...chU, [0, -1.75, 11.8 + 1.75 * 14.5], [0, 1.75, 11.8 - 1.75 * 11.3]]));
// Transept (1959), even hoog als het schip; noordoostarm met topgevel op v 17,1.
parts.push(roofed(rect(TR.u0, TR.v0, TR.u1, TR.v1), gableV(TR.uc, TR.ridge, TR.s)));
// Lagere zuidwestarm met eigen topgevel (drie lancetvensters), nok +50,5.
parts.push(roofed([[4.75, TR.v0 + 0.1], [14.6, TR.v0 + 0.1], [14.6, LOW.v0], [6.0, LOW.v0], [6.0, -13.5], [4.75, -13.5]], gableV(TR.uc, LOW.ridge, LOW.s)));
// Driezijdige apsis met schilddak tegen de nok van schip en koor.
{
  const poly = [[14.9, 0.3], [15.76, 0.4], [19.14, 2.6], [19.14, 6.3], [15.77, 8.5], [14.9, 8.6]];
  parts.push(prism(poly, B, 11.8));
  parts.push(hull([...poly.map(([x, y]) => [x, y, 11.79]), [14.9, NAVE.v0, 12.77], [14.9, NAVE.v1, 12.77], [14.8, V0, NAVE.ridge]]));
  // Hoeksteunberen van de apsis, diagonaal geplaatst.
  for (const [x, y] of [[19.14, 2.6], [19.14, 6.3]]) {
    parts.push(prism(circle([x + 0.2, y + (y < V0 ? -0.2 : 0.2)], 0.65, 4, Math.PI / 4), B, 8.0));
    parts.push(hull([...circle([x + 0.2, y + (y < V0 ? -0.2 : 0.2)], 0.65, 4, Math.PI / 4).map(([a, b]) => [a, b, 7.99]), [x, y, 9.4]]));
  }
}
// Zijapsissen van de zijkoren: halve zeshoek met schilddak tegen de oostmuur van het transept.
for (const [poly, vc] of [
  [[[15.0, -6.0], [16.97, -4.94], [17.24, -4.44], [17.24, -2.52], [16.95, -2.01], [15.75, -0.06], [15.0, -0.06]], -3.0],
  [[[15.0, 9.83], [16.98, 10.92], [17.28, 11.43], [17.28, 13.33], [17.04, 13.88], [15.06, 14.92], [15.0, 14.92]], 12.4],
]) {
  parts.push(prism(poly, B, 5.1));
  parts.push(hull([...poly.map(([x, y]) => [x, y, 5.09]), [14.95, vc - 0.6, 9.1], [14.95, vc + 0.6, 9.1]]));
}
// Sacristie (1959) ten zuiden van het koor: zadeldak langs de as, topgevel naar het zuidoosten.
parts.push(roofed(rect(14.55, -14.6, 25.8, -7.7), gableU(-11.15, 8.3, 1.22)));
parts.push(block(24.75, -11.6, 25.65, -10.7, 9.7, 5.0)); // schoorsteen op de oostgevel
// Lage aanbouwen: portaal aan de noordoostkant en een uitbouw aan de zuidwestkant.
parts.push(roofed(rect(-2.3, AISLE.ne - 0.1, 0.6, 16.45), gableU(15.25, 4.6, 1.1)));
parts.push(roofed(rect(-1.52, -7.42, 0.6, AISLE.sw + 0.1), gableU(-6.3, 5.2, 1.15)));

// Toren: vier geledingen, ingesnoerd leien dak (vierkante voet, achtkante naald).
parts.push(prism(rect(tw.u0, tw.v0, tw.u1, tw.v1), B, TW.top));
{
  const sq = rect(tw.u0, tw.v0, tw.u1, tw.v1).map(([x, y]) => [x, y, TW.top - 0.01]);
  const oct = circle([TW.uc, TW.vc], TW.neckR, 8, Math.PI / 8).map(([x, y]) => [x, y, TW.neck]);
  parts.push(hull([...sq, ...oct]));
  parts.push(hull([...oct.map(([x, y]) => [x, y, TW.neck - 0.01]), [TW.uc, TW.vc, TW.apex]]));
}
// Steunberen op de twee voorhoeken van de toren, met een schuine afdekking.
for (const [vy, sv] of [[tw.v0, -1], [tw.v1, 1]]) {
  const y0 = Math.min(vy - sv * 0.5, vy + sv * 0.45), y1 = Math.max(vy - sv * 0.5, vy + sv * 0.45);
  const foot = rect(tw.u0 - 0.45, y0, tw.u0 + 0.5, y1);
  parts.push(prism(foot, B, 12.5));
  parts.push(hull([...foot.map(([x, y]) => [x, y, 12.49]), [tw.u0 + 0.5, y0, 13.4], [tw.u0 + 0.5, y1, 13.4]]));
}
// Hoofdportaal in de voorgevel van de toren, met een wimperg.
parts.push(roofed(rect(tw.u0 - 0.6, TW.vc - 1.7, tw.u0 + 0.1, TW.vc + 1.7), gableU(TW.vc, 7.3, 1.2)));
// Zeszijdige traptoren tegen de zuidwestgevel van de toren, met leien tentdak.
{
  const c = [-25.6, 0.1], hex = circle(c, 1.15, 6, Math.PI / 6);
  parts.push(prism(hex, B, 14.3));
  parts.push(hull([...hex.map(([x, y]) => [x, y, 14.29]), [c[0], c[1], 17.6]]));
}
// Pilasters op de lichtbeuk tussen de traveeën, steunberen op de zijbeuken.
for (const x of BAYS.slice(1, -1)) {
  parts.push(block(x - 0.45, NAVE.v0 - 0.35, x + 0.45, NAVE.v0 + 0.1, 12.2));
  parts.push(block(x - 0.45, NAVE.v1 - 0.1, x + 0.45, NAVE.v1 + 0.35, 12.2));
}
for (const x of [BAYS[0] + 0.45, BAYS[1], BAYS[4]]) {
  parts.push(roofed(rect(x - 0.45, AISLE.sw - 0.8, x + 0.45, AISLE.sw + 0.1), [[0, 1.0, 5.6 - AISLE.sw]]));
  parts.push(roofed(rect(x - 0.45, AISLE.ne - 0.1, x + 0.45, AISLE.ne + 0.8), [[0, -1.0, 5.6 + AISLE.ne]]));
}
// Dakkapellen: drie per zijde op het schip, twee per zijde op het transept, drie op de
// sacristie en één op elke kapel naast de toren (bulten van 1,1 tot 1,7 m in het AHN).
const naveZ = (v) => NAVE.ridge - NAVE.s * Math.abs(v - V0);
for (const x of [-21.0, -11.5, -2.0]) {
  parts.push(dormer(x, 0.9, 0, naveZ(0.9), NAVE.s), dormer(x, 8.0, 180, naveZ(8.0), NAVE.s));
}
const trZ = (u) => TR.ridge - TR.s * Math.abs(u - TR.uc);
for (const y of [-3.4, 12.3]) parts.push(dormer(6.3, y, -90, trZ(6.3), TR.s), dormer(14.3, y, 90, trZ(14.3), TR.s));
const saZ = (v) => 8.3 - 1.22 * Math.abs(v + 11.15);
for (const x of [16.4, 22.5]) parts.push(dormer(x, -14.0, 0, saZ(-14.0), 1.22, 1.2, 1.1));
parts.push(dormer(19.4, -8.3, 180, saZ(-8.3), 1.22, 1.2, 1.1));
parts.push(dormer(CB.uc, -3.6, 0, CB.top - CB.s * 1.3, CB.s, 1.2, 1.1), dormer(CB.uc, 12.5, 180, CB.top - CB.s * 1.3, CB.s, 1.2, 1.1));
let solid = union(parts);

// ---------- vensters, portalen en galmgaten als blinde nissen ----------
const cuts = [];
for (const [i, x0] of BAYS.slice(0, -1).entries()) {
  const xc = (x0 + BAYS[i + 1]) / 2, out = i === 2 ? 1.05 : 0;
  cuts.push(swN(xc, AISLE.sw - out, 1.3, 1.8, i === 2 ? 5.0 : 5.6), neN(xc, AISLE.ne + out, 1.3, 1.8, i === 2 ? 5.0 : 5.6));
  for (const dx of [-1.0, 1.0]) cuts.push(swN(xc + dx, NAVE.v0, 0.9, 9.7, 12.1), neN(xc + dx, NAVE.v1, 0.9, 9.7, 12.1));
}
// Toren: portaal, drielichtvenster, blinde lancetten en twee galmgaten per zijde.
cuts.push(nwN(tw.u0 - 0.6, TW.vc, 2.0, B, 4.2));
for (const [dy, top] of [[-0.95, 13.4], [0, 14.2], [0.95, 13.4]]) cuts.push(nwN(tw.u0, TW.vc + dy, 0.8, 8.4, top));
for (const d of [-1.15, 0, 1.15]) {
  cuts.push(nwN(tw.u0, TW.vc + d, 0.8, 15.6, 18.9));
  cuts.push(swN(TW.uc + d, tw.v0, 0.8, 15.6, 18.9), neN(TW.uc + d, tw.v1, 0.8, 15.6, 18.9));
}
for (const d of [-0.85, 0.85]) {
  cuts.push(nwN(tw.u0, TW.vc + d, 1.0, 20.6, 25.1), seN(tw.u1, TW.vc + d, 1.0, 20.6, 25.1));
  cuts.push(swN(TW.uc + d, tw.v0, 1.0, 20.6, 25.1), neN(TW.uc + d, tw.v1, 1.0, 20.6, 25.1));
}
// Doopkapel en dagkapel: een groot venster in de zijgevel en een in de voorgevel.
cuts.push(swN(CB.uc, -4.2, 1.4, 1.8, 5.6), neN(CB.uc, 13.1, 1.4, 1.8, 5.6));
cuts.push(nwN(CB.u0, -1.9, 1.3, 1.8, 5.4), nwN(CB.u0, 10.8, 1.3, 1.8, 5.4));
// Okselkapellen: een breed venster in de buitengevel.
cuts.push(swN(3.0, -8.1, 1.6, 1.8, 6.4), neN(3.0, 17.0, 1.6, 1.8, 6.4));
// Transept: drie lancetten in de topgevel van de zuidwestarm en de noordoostarm, een klein
// venster hoog in de zuidwestgevel boven de lagere arm, twee vensters in de oostmuur.
for (const [dx, top] of [[-1.15, 7.9], [0, 8.7], [1.15, 7.9]]) {
  cuts.push(swN(TR.uc + dx, LOW.v0, 1.0, 3.0, top), neN(TR.uc + dx, TR.v1, 1.0, 3.0, top + 1.4));
}
cuts.push(neN(TR.uc, TR.v1, 0.9, 13.6, 16.0), swN(TR.uc, TR.v0, 0.9, 15.2, 17.0));
cuts.push(seN(14.6, -16.7, 1.0, 2.8, 6.8));
for (const y of [-4.5, -2.0, 11.4, 13.9]) cuts.push(seN(TR.u1, y, 0.9, 9.9, 12.2));
// Apsis: drie hoge vensters; zijapsissen: een klein venster.
cuts.push(seN(19.14, V0, 1.0, 3.2, 9.8));
cuts.push(wallN([15.76, 0.4], [19.14, 2.6], 0.5, 1.0, 3.2, 9.8), wallN([19.14, 6.3], [15.77, 8.5], 0.5, 1.0, 3.2, 9.8));
cuts.push(seN(17.24, -3.48, 0.9, 1.6, 4.2), seN(17.28, 12.38, 0.9, 1.6, 4.2));
// Sacristie: vijf vensters in de zuidwestgevel, twee en een zoldervenster in de oostgevel.
for (const x of [16.4, 18.0, 19.6, 21.2, 22.8, 24.4]) cuts.push(swN(x, -14.6, 0.9, 0.9, 3.2));
cuts.push(seN(25.8, -12.9, 0.9, 0.9, 3.2), seN(25.8, -9.4, 0.9, 0.9, 3.2), seN(25.8, -11.15, 0.9, 4.6, 6.4));
// Deuren van het noordoostportaal en de zuidwestelijke uitbouw.
cuts.push(neN(-0.85, 16.45, 1.6, B, 2.7), nwN(-1.52, -5.6, 1.2, B, 2.6));
solid = solid.subtract(union(cuts)).translate([-U0, -V0, 0]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Martinuskerk Born',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.4,
    groundSamplePoints: [[-30.3, -9.05], [-16.3, -9.05], [-7.8, -13.45], [0, -24.15], [-30.3, 9.05], [-16.3, 9.05], [-41.6, -3.95], [-41.6, 3.95], [9.7, 0], [16.3, -15.6], [-38.3, -9.45], [-38.3, 9.45]],
    replacesBuildings: ['NL.IMBAG.Pand.1883100000029056'],
    description:
      'Neogotische kruiskerk (1906, transept en apsis 1959); oorsprong in het hart van de viering op NAP +36,9 m, x langs de nok van de toren (noordwest) naar de apsis (zuidoost), y naar het noordoosten; toren met ingesnoerde naaldspits, zeszijdige traptoren, doop- en dagkapel, zijbeuken met lessenaarsdaken, transept met lagere zuidwestarm, okselkapellen, apsis met zijapsissen en sacristie.',
    realWorld: {
      groundNapM: 36.9,
      naveRidgeNapM: 56.26,
      naveGutterNapM: 49.67,
      aisleRoofNapM: [43.7, 46.1],
      transeptRidgeNapM: 56.3,
      southWestArmRidgeNapM: 50.5,
      towerEavesNapM: 63.0,
      towerPeakNapM: 81.5,
      apseGutterNapM: 48.7,
      sacristyRidgeNapM: 45.2,
      lengthM: 56.3,
      transeptWidthM: 36.0,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Born)',
      'https://reliwiki.nl/index.php/Born,_Bronstraat_2_-_Martinus',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/521968',
      'https://commons.wikimedia.org/wiki/Category:R.K._Kerk_St._Martinus_(Born)',
      'https://www.openstreetmap.org/way/285097427',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000029056',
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
