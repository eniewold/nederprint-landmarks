// Heilige Catharinakerk in Buchten (gemeente Sittard-Geleen, Limburg): mergelstenen zaalkerk met
// noordelijke zijbeuk, halfrond koor en crypte (F.P.J. Peutz, 1961–1963) tegen de middeleeuwse
// klokkentoren, waarvan de bovenverdieping in 1961–1962 in mergel is herbouwd. Ingesnoerde
// naaldspits met leien, twee kapellen met absis in de hoeken van toren en schip (doopkapel zuid,
// Sint-Jozefkapel noord), portaal met rond betonnen dak tegen de zuidgevel, sacristie met plat dak
// in de hoek van koor en zijbeuk. Geen rijksmonument; BAG-pand 1883100000033747.
//
// Gebouwstelsel: u langs de nok van toren (west) naar koor (oost), -4,6 graden in RD (BAG-langsgevels
// en AHN-nok), v 90 graden linksom (noord), z omhoog vanaf maaiveld NAP +33,1 m. De maten staan in
// meetcoördinaten (u, v) met nulpunt RD (184552,0; 339565,2); aan het eind schuift het model naar de
// oorsprong op de nok boven het midden van het schip (u 0, v -0,58). Bronnen: BAG, 3D BAG (LoD2.2),
// AHN dsm/dtm 0,5 m, PDOK-luchtfoto, Reliwiki-beschrijving en foto's (Commons 2015/2021, Reliwiki
// 2016); zie README.md.
import { union, hull, prism, rect, circle, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'heilige-catharinakerk-buchten';
const B = -0.6; // vlakke onderkant; het maaiveld rond de kerk ligt vlak op NAP +32,8 à +33,2
const U0 = 0, V0 = -0.58; // oorsprong: nok boven het midden van het schip
const O = [184552.047, 339564.622];
const axis = [0.996779, -0.080199]; // -4,6 graden

// Prisma op een veelhoek van z0 tot z, afgesneden door dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z0 = B, z = 60) => {
  let s = prism(poly, z0, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const gableU = (vc, ridge, s) => [[0, -s, ridge + s * vc], [0, s, ridge - s * vc]]; // nok langs u op v = vc
const gableV = (uc, ridge, s) => [[-s, 0, ridge + s * uc], [s, 0, ridge - s * uc]]; // nok langs v op u = uc
const ring = (pts, z) => pts.map(([x, y]) => [x, y, z]);
const halfCircle = (c, r, a0, n = 16) => Array.from({ length: n + 1 }, (_, k) => {
  const a = a0 + (Math.PI * k) / n;
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
});
// Blinde rondboognis; diepte langs +y vóór de draaiing (0 = gevel naar -v, 180 = +v, -90 = -u, 90 = +u).
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.45) => {
  const r = w / 2, prof = [[-r, z0], [r, z0]];
  for (let k = 0; k <= 8; k++) prof.push([r * Math.cos((Math.PI * k) / 8), z1 - r + r * Math.sin((Math.PI * k) / 8)]);
  const p = [];
  for (const [a, b] of prof) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
const sN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0);
const nN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180);
const wN = (wx, y, w, z0, z1) => niche(wx - 0.1, y, w, z0, z1, -90);
const eN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90);
// Nis in een ronde muur (middelpunt c, straal r) op richting phi in graden (0 = +u, 90 = +v).
const arcN = (c, r, phi, w, z0, z1) => {
  const a = (phi * Math.PI) / 180;
  return niche(c[0] + (r + 0.1) * Math.cos(a), c[1] + (r + 0.1) * Math.sin(a), w, z0, z1, phi + 90);
};

// ---------- hoofdmaten (z boven NAP +33,1 m) ----------
const NAVE = { u0: -16.57, u1: 17.78, vc: -0.58, half: 7.72, ridge: 15.85, s: 0.685 }; // nok +48,95, goot +43,66
const vS = NAVE.vc - NAVE.half, vN = NAVE.vc + NAVE.half; // zuidgevel -8,30, noordgevel van het schip 7,14
const APSE = [NAVE.u1, NAVE.vc]; // halfrond koor met de breedte van het schip
const LIP = 0.3; // sierlijst onder de dakranden: 0,3 m uitkraging onder 45 graden
const eaveAt = (r) => NAVE.ridge - NAVE.s * r;
const ZE = eaveAt(NAVE.half + LIP); // dakrand op de lijst, +10,36
const AISLE = { u0: NAVE.u0, u1: 14.6, v0: 7.0, v1: 11.13, top: 9.45, s: 0.564 }; // lessenaar +42,55 → +40,3
const SAC = 4.55; // plat dak van de sacristie, NAP +37,65
const TW = { u0: -22.19, u1: -16.31, v0: 0.45, v1: 6.34, band: 10.3, top: 22.6 }; // toren, lijst +56,0
const TC = [(TW.u0 + TW.u1) / 2, (TW.v0 + TW.v1) / 2];
const SPIRE = { flare: 24.0, flareHalf: 1.75, broach: 25.4, R: 1.55, apex: 36.9 }; // naald tot NAP +70,0

const parts = [];
// Schip met halfrond koor: muren tot onder de sierlijst, lijst, zadeldak en halve kegel.
const naveRect = rect(NAVE.u0, vS, NAVE.u1, vN);
const apseRing = (r, n = 64) => circle(APSE, r, n);
parts.push(prism(naveRect, B, ZE - LIP), prism(apseRing(NAVE.half), B, ZE - LIP));
parts.push(hull([...ring(naveRect, ZE - LIP), ...ring(rect(NAVE.u0, vS - LIP, NAVE.u1, vN + LIP), ZE)]));
parts.push(hull([...ring(apseRing(NAVE.half), ZE - LIP), ...ring(apseRing(NAVE.half + LIP), ZE)]));
parts.push(roofed(rect(NAVE.u0, vS - LIP, NAVE.u1, vN + LIP), gableU(NAVE.vc, NAVE.ridge, NAVE.s), ZE - 0.01));
parts.push(hull([...ring(halfCircle(APSE, NAVE.half + LIP, -Math.PI / 2, 32), ZE), [APSE[0], APSE[1], NAVE.ridge]]));
// Schuine afdekking van de westelijke topgevel naast de toren.
parts.push(roofed(rect(NAVE.u0, vS, NAVE.u0 + 0.5, TW.v0 + 0.1), gableU(NAVE.vc, NAVE.ridge + 0.3, NAVE.s), ZE - 0.5));
// Noordelijke zijbeuk onder een lessenaarsdak, met sierlijst langs de goot.
{
  const r0 = rect(AISLE.u0, AISLE.v0, AISLE.u1, AISLE.v1);
  const zg = AISLE.top - AISLE.s * (AISLE.v1 + LIP - vN); // dakrand op de lijst
  parts.push(prism(r0, B, zg - LIP));
  parts.push(hull([...ring(r0, zg - LIP), ...ring(rect(AISLE.u0, AISLE.v0, AISLE.u1, AISLE.v1 + LIP), zg)]));
  parts.push(roofed(rect(AISLE.u0, AISLE.v0, AISLE.u1, AISLE.v1 + LIP), [[0, -AISLE.s, AISLE.top + AISLE.s * vN]], zg - 0.01));
}
// Sacristie met plat dak in de hoek van koor en zijbeuk.
{
  const a = rect(12.75, AISLE.v1, 20.8, 18.17), b = rect(AISLE.u1, 6.4, 20.8, AISLE.v1 + 0.1);
  parts.push(prism(a, B, SAC - LIP), prism(b, B, SAC - LIP));
  parts.push(hull([...ring(a, SAC - LIP), ...ring(rect(12.75 - LIP, AISLE.v1, 20.8 + LIP, 18.17 + LIP), SAC)]));
  parts.push(hull([...ring(b, SAC - LIP), ...ring(rect(AISLE.u1, 6.4, 20.8 + LIP, AISLE.v1 + 0.1), SAC)]));
}
// Schoorsteen tegen de noordmuur van het schip, tussen zijbeuk en sacristie.
parts.push(prism(rect(13.95, 6.9, 14.95, 8.1), B, 15.9));
// Twee kapellen met absis in de hoeken van toren en schip: zadeldak tegen de toren, halve kegel.
const chapel = (c, r, v0, dir, ridge) => {
  // dir = -1: absis naar het zuiden (doopkapel), +1: naar het noorden (Sint-Jozefkapel)
  const e = 5.1, ro = r + 0.25, s = (ridge - e) / ro;
  const body = rect(c[0] - r, Math.min(v0, c[1]), c[0] + r, Math.max(v0, c[1]));
  const bodyO = rect(c[0] - ro, Math.min(v0, c[1]), c[0] + ro, Math.max(v0, c[1]));
  const a0 = dir < 0 ? Math.PI : 0;
  const out = [prism(body, B, e - 0.25), prism(circle(c, r, 32), B, e - 0.25)];
  out.push(hull([...ring(body, e - 0.25), ...ring(bodyO, e)]), hull([...ring(circle(c, r, 32), e - 0.25), ...ring(circle(c, ro, 32), e)]));
  out.push(roofed(bodyO, gableV(c[0], ridge, s), e - 0.01));
  out.push(hull([...ring(halfCircle(c, ro, a0, 16), e), [c[0], c[1], ridge]]));
  return out;
};
parts.push(...chapel([-18.57, -4.05], 2.46, TW.v0 + 0.1, -1, 7.6)); // doopkapel, nok NAP +40,7
parts.push(...chapel([-18.48, 7.8], 2.45, TW.v1 - 0.1, 1, 7.5)); // Sint-Jozefkapel, nok NAP +40,6
// Portaal tegen de zuidgevel: rond betonnen dak op twee vierkante pijlers aan de voorkant.
const porch = (u0, u1, v0, v1, spring, crown) => {
  const c = (u0 + u1) / 2, h = (u1 - u0) / 2, rr = (h * h + (crown - spring) ** 2) / (2 * (crown - spring));
  const prof = [[u0, B], [u1, B]];
  for (let k = 0; k <= 12; k++) {
    const a = Math.asin(h / rr) * (1 - (2 * k) / 12);
    prof.push([c + rr * Math.sin(a), crown - rr + rr * Math.cos(a)]);
  }
  return hull(prof.flatMap(([x, z]) => [[x, v0, z], [x, v1, z]]));
};
parts.push(porch(-10.74, -6.71, -11.0, vS + 0.3, 6.3, 7.3));
parts.push(porch(-11.0, -6.48, -12.26, -10.9, 6.3, 7.4));
// Toren: oude onderbouw met regenlijst, mergelen bovenbouw, sierlijst en ingesnoerde naaldspits.
{
  const lower = rect(TW.u0 - 0.15, TW.v0 - 0.15, TW.u1, TW.v1 + 0.15), upper = rect(TW.u0, TW.v0, TW.u1, TW.v1);
  parts.push(prism(lower, B, TW.band - 0.15), hull([...ring(lower, TW.band - 0.15), ...ring(upper, TW.band)]));
  parts.push(prism(upper, B, TW.top));
  const cor = rect(TW.u0 - 0.35, TW.v0 - 0.35, TW.u1 + 0.35, TW.v1 + 0.35);
  parts.push(hull([...ring(upper, TW.top - 0.01), ...ring(cor, TW.top + 0.35)]));
  const sq = rect(TC[0] - SPIRE.flareHalf, TC[1] - SPIRE.flareHalf, TC[0] + SPIRE.flareHalf, TC[1] + SPIRE.flareHalf);
  const oct = circle(TC, SPIRE.R, 8, Math.PI / 8);
  parts.push(hull([...ring(cor, TW.top + 0.34), ...ring(sq, SPIRE.flare)]));
  parts.push(hull([...ring(sq, SPIRE.flare - 0.01), ...ring(oct, SPIRE.broach)]));
  parts.push(hull([...ring(oct, SPIRE.broach - 0.01), [TC[0], TC[1], SPIRE.apex]]));
}
// Luik of dakkapel op het koordak (luchtfoto en zuidoostfoto), richting -22 graden.
{
  const a = (-22.3 * Math.PI) / 180, d = [Math.cos(a), Math.sin(a)], t = [-d[1], d[0]];
  const p = (r, w) => [APSE[0] + d[0] * r + t[0] * w, APSE[1] + d[1] * r + t[1] * w];
  parts.push(prism([p(5.8, -0.6), p(7.6, -0.6), p(7.6, 0.6), p(5.8, 0.6)], 9.8, 11.9));
}
let solid = union(parts);

// ---------- vensters, deuren en galmgaten als blinde nissen ----------
const cuts = [];
// Zuidgevel van het schip: vijf grote rondboogramen, het portaal tussen het eerste en tweede.
for (const u of [-13.7, -3.3, 2.6, 8.5, 14.4]) cuts.push(sN(u, vS, 1.8, 3.1, 8.3));
// Koor: drie zichtbare ramen (het vierde valt achter de sacristie).
for (const phi of [-70, -25, 20]) cuts.push(arcN(APSE, NAVE.half, phi, 1.8, 3.1, 8.3));
// Zijbeuk: zes kleinere rondboogvensters.
for (const u of [-14.0, -9.1, -4.2, 0.7, 5.6, 10.5]) cuts.push(nN(u, AISLE.v1, 1.2, 2.6, 5.0));
// Sacristie: korfboogvensters (hier als rondboog).
for (const u of [14.7, 18.5]) cuts.push(nN(u, 18.17, 1.2, 1.4, 3.0));
for (const v of [9.0, 14.5]) cuts.push(eN(20.8, v, 1.2, 1.4, 3.0));
cuts.push(wN(12.75, 14.7, 1.2, 1.4, 3.0));
// Portaal: deur tussen de pijlers, rondboogvenstertje in elke zijgevel.
cuts.push(sN(-8.74, -12.26, 2.4, B, 3.9));
cuts.push(wN(-10.74, -9.6, 0.7, 2.4, 3.9), eN(-6.71, -9.6, 0.7, 2.4, 3.9));
// Toren: deur in de westgevel, twee galmgaten per zijde.
cuts.push(wN(TW.u0 - 0.15, TC[1], 1.8, B, 3.4));
for (const d of [-0.95, 0.95]) {
  cuts.push(wN(TW.u0, TC[1] + d, 1.0, 16.4, 20.1), eN(TW.u1, TC[1] + d, 1.0, 16.4, 20.1));
  cuts.push(sN(TC[0] + d, TW.v0, 1.0, 16.4, 20.1), nN(TC[0] + d, TW.v1, 1.0, 16.4, 20.1));
}
// Kapellen: één rondboogvenster in de westgevel.
cuts.push(wN(-18.57 - 2.46, -1.8, 0.9, 1.8, 3.8), wN(-18.48 - 2.45, 7.1, 0.9, 1.8, 3.8));
solid = solid.subtract(union(cuts)).translate([-U0, -V0, 0]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,5–1 m buiten de muren (modelcoördinaten = meetcoördinaten min de oorsprong).
const gp = [[-14, -9], [-3, -9], [5, -9], [13, -9], [-8.6, -13], [-12, 11.9], [-2, 11.9], [8, 11.9], [16.7, 18.9], [-23, 3.4], [-18.6, -7.3], [26.3, -0.58]];

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Heilige Catharinakerk Buchten',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.4,
    groundSamplePoints: gp.map(([u, v]) => [+(u - U0).toFixed(2), +(v - V0).toFixed(2)]),
    replacesBuildings: ['NL.IMBAG.Pand.1883100000033747'],
    description:
      'Mergelstenen zaalkerk (F.P.J. Peutz, 1961–1963) tegen de middeleeuwse toren; oorsprong op de nok boven het midden van het schip op NAP +33,1 m, x langs de nok van de toren (west) naar het halfronde koor (oost), y naar het noorden; toren met ingesnoerde naaldspits, doopkapel en Sint-Jozefkapel met absis, noordelijke zijbeuk met lessenaarsdak, sacristie met plat dak en schoorsteen, portaal met rond dak.',
    realWorld: {
      groundNapM: 33.1,
      naveRidgeNapM: 48.95,
      naveGutterNapM: 43.66,
      aisleRoofNapM: [40.3, 42.55],
      sacristyRoofNapM: 37.65,
      chapelRidgeNapM: [40.7, 40.6],
      porchCrownNapM: 40.5,
      towerCorniceNapM: 56.05,
      spirePeakNapM: 70.0,
      lengthM: 47.9,
      naveWidthM: 15.44,
    },
    sources: [
      'https://reliwiki.nl/index.php/Buchten,_Kerkvonderen_7_-_Catharina',
      'https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0031.php',
      'https://commons.wikimedia.org/wiki/Category:Catharinakerk_(Buchten)',
      'https://www.openstreetmap.org/way/285108197',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000033747',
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
