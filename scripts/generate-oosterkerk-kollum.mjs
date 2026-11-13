import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Oosterkerk (gereformeerde kerk, 1924-1925, E. Reitsma), Oostenburgstraat 1 Kollum: Grieks kruis
// onder een samengesteld zadeldak, geveltoren met ingesnoerde leien spits aan de westzijde, een
// vierzijdige aankapping onder tentdak tegen de noord- en zuidgevel, consistorie (1969) en het
// kerkelijk centrum Pro Rege (1985) met platte daken en twee zalen met mansardekap aan de oostzijde.
// Stelsel: x langs de oost-westnok naar het oosten (RD-hoek 18,0°), y langs de noord-zuidnok naar het
// noorden, z = 0 op NAP +1,15 m (maaiveld rond de kerk). Oorsprong in de kruising van de nokken.
// Maten: BAG-contour en 3D BAG LoD2.2 (dakvlakken, helling 51,5°), AHN dsm_05m (nok NAP 17,5,
// torenrand NAP 21,2, spits NAP 32,7); gevelindeling en spitsvorm uit foto's en het monumentenregister.
const slug = 'oosterkerk-kollum', B = -0.3, O = [205976.527, 588312.287], axis = [0.951057, 0.309017];

const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Zadeldak met de nok langs x (op y = 0) of langs y (op x = 0).
const K = 1.255, RIDGE = 16.35;
const alongX = (top = RIDGE) => [[0, K, top], [0, -K, top]];
const alongY = (top = RIDGE) => [[K, 0, top], [-K, 0, top]];

// Kruisarmen: west en oost 13,5 m breed (goot NAP 9,0), noord en zuid 12,3 m (goot NAP 9,8).
const west = union([
  roofed(rect(-11.29, -5.33, 0, 5.3), alongX()),
  roofed(rect(-10.48, -6.78, 0, 6.73), alongX()),
]);
const east = roofed(rect(0, -6.78, 11.9, 6.73), alongX());
const north = roofed(rect(-6.1, 0, 6.2, 10.1), alongY());
const south = roofed(rect(-6.11, -10.17, 6.19, 0), alongY());
// Lage hoekvullingen aan de westzijde (plat, NAP 9,4).
const corners = [rect(-8.62, 6.0, -6.0, 10.12), rect(-8.62, -10.19, -6.0, -6.0)].map((p) => prism(p, B, 8.25));

// Aankapping onder tentdak: vierzijdig, goot NAP 10,2, top NAP 13,6 tegen de geveltop (helling 37°).
const apse = (sgn) => {
  const pts = [[6.2, 10.1], [4.0, 13.15], [0.07, 14.46], [-3.86, 13.15], [-6.1, 10.1]].map(([u, v]) => [u, sgn * v]);
  const poly = sgn > 0 ? pts : [...pts].reverse();
  let s = prism(poly, B, 30);
  const eave = 9.05, k = 0.76;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    // Buitennormaal van de zijde a→b (weg van de geveltop).
    let nx = b[1] - a[1], ny = -(b[0] - a[0]);
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    if (nx * mx + ny * (my - sgn * 10.1) < 0) { nx = -nx; ny = -ny; }
    const l = Math.hypot(nx, ny); nx /= l; ny /= l;
    // z = eave + k * (afstand naar binnen) = eave - k * (n · (p - a)).
    const A = -k * nx, Bv = -k * ny, C = eave + k * (nx * a[0] + ny * a[1]);
    const n = Math.hypot(A, Bv, 1); s = s.trimByPlane([A / n, Bv / n, -1 / n], -C / n);
  }
  return s.trimByPlane([0, 0, -1], -12.45);
};

// Geveltoppen als scherm: 0,2 m buiten de muur en 0,45 m boven het dak; bij noord en zuid
// trapsgewijs breder ter hoogte van het tentdak.
const screen = (poly, planes, top = RIDGE + 0.45) => roofed(poly, planes.map(([a, b]) => [a, b, top]));
const screens = [
  screen(rect(-11.49, -5.53, -10.89, 5.5), alongX()),
  screen(rect(11.6, -6.98, 12.1, 6.93), alongX()),
];
for (const s of [1, -1]) {
  const v0 = s > 0 ? 9.7 : -10.37, v1 = s > 0 ? 10.3 : -9.77;
  screens.push(screen(rect(-6.3, v0, 6.4, v1), alongY()));
  screens.push(prism(rect(-6.75, v0, 6.85, v1), B, 9.6), prism(rect(-7.15, v0, 7.25, v1), B, 8.6));
}

// Toren: vierkant, parabolisch verjongend van 5,5 m aan de voet tot 5,0 m onder de spits (NAP 21,2),
// ingesnoerde vierzijdige leien spits tot NAP 33,0.
const T = [-11.8, 0];
const sq = (h, z) => [[T[0] - h, T[1] - h, z], [T[0] + h, T[1] - h, z], [T[0] + h, T[1] + h, z], [T[0] - h, T[1] + h, z]];
const tower = hull([...sq(2.75, B), ...sq(2.72, 7), ...sq(2.65, 13), ...sq(2.5, 20.05)]);
const spire = union([
  hull([...sq(2.5, 20.0), ...sq(2.1, 21.0)]),
  hull([...sq(2.1, 20.9), [T[0], T[1], 31.85]]),
]);
// Lage blokken aan weerszijden van de toren (NAP 4,5) en steunberen op de hoeken van de westgevel.
const porches = [rect(-13.4, 2.6, -11.0, 5.3), rect(-13.4, -5.36, -11.0, -2.6)].map((p) => prism(p, B, 3.35));
const piers = [rect(-11.37, 6.6, -10.4, 8.93), rect(-11.37, -9.0, -10.4, -6.6)].map((p) => prism(p, B, 7.05));
// Schoorsteen tegen de oostgeveltop (3D BAG: dakvlak op NAP 18,5).
const chimney = prism(rect(11.2, -0.45, 12.9, 0.45), B, 17.4);
// Lage aanbouw achter de oostgevel (lessenaarsdaken, NAP 9,8 tot 8,0).
const vestry = roofed(rect(11.8, -6.2, 13.6, 6.2), [[0, 0.28, 8.6], [0, -0.28, 8.6]]);

// Consistorie (1969) en kerkelijk centrum Pro Rege (1985): platte daken op NAP 5,3 (noord) en
// NAP 4,4 (oost en zuid), een lage entree (NAP 3,55) en twee zalen met mansardekap.
const proRegeNorth = union([
  prism([[6.0, 6.5], [11.9, 6.5], [11.9, 2.71], [23.04, 2.71], [22.95, 17.86], [8.56, 17.77], [8.6, 10.09], [6.0, 10.09]], B, 4.15),
]);
const low = prism([[11.9, -2.78], [18.43, -2.78], [18.44, 2.72], [11.9, 2.72]], B, 3.25);
const proRegeSouth = prism([
  [6.0, -6.6], [6.0, -10.17], [8.13, -10.17], [8.12, -22.02], [11.2, -22.02], [11.2, -37.65], [18.93, -37.66],
  [18.93, -31.75], [20.17, -31.76], [20.17, -29.8], [20.62, -29.8], [20.63, -17.96], [22.85, -17.96], [22.86, -2.78], [11.9, -2.78], [11.9, -6.6],
], B, 3.3);
const entrance = prism([[6.15, -10.17], [8.13, -10.17], [8.12, -22.02], [6.15, -22.02]], B, 2.4);
const hallSouth = roofed(rect(-0.69, -37.65, 11.2, -22.01), [[1.625, 0, 1.87 + 1.625 * 0.69], [-1.68, 0, 3.17 + 1.68 * 11.2]], 4.83);
const hallEast = roofed(rect(13.1, -29.7, 20.8, -14.7), [[1.7, 0, 3.2 - 1.7 * 13.1], [-1.7, 0, 3.2 + 1.7 * 20.8]], 6.07);

let solid = union([west, east, north, south, ...corners, apse(1), apse(-1), ...screens, tower, spire, ...porches, ...piers, chimney, vestry,
  proRegeNorth, low, proRegeSouth, entrance, hallSouth, hallEast]);

// Blinde nissen met een spitse (45°) kop; (x, y) ligt op de gevel, (nx, ny) is de buitennormaal.
const niche = (x, y, nx, ny, w, z0, z1, depth = 0.35) => {
  const r = w / 2, tx = -ny, ty = nx, pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-0.4, depth]) pts.push([x + tx * a - nx * d, y + ty * a - ny * d, b]);
  return hull(pts);
};
const cuts = [];
// Aankappingen: groepen van drie en vier gekoppelde rondboogvensters op twee verdiepingen.
for (const s of [1, -1]) {
  const pts = [[6.2, 10.1], [4.0, 13.15], [0.07, 14.46], [-3.86, 13.15], [-6.1, 10.1]].map(([u, v]) => [u, s * v]);
  for (let i = 0; i < 4; i++) {
    const [a, b] = [pts[i], pts[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len;
    let nx = dy, ny = -dx;
    if (nx * (a[0] + b[0]) / 2 + ny * ((a[1] + b[1]) / 2 - s * 10.1) < 0) { nx = -nx; ny = -ny; }
    const count = i === 0 || i === 3 ? 3 : 4;
    for (let k = 0; k < count; k++) {
      const t = len / 2 + (k - (count - 1) / 2) * 0.85;
      const x = a[0] + dx * t, y = a[1] + dy * t;
      cuts.push(niche(x, y, nx, ny, 0.6, 1.5, 4.3), niche(x, y, nx, ny, 0.6, 5.2, 8.3));
    }
  }
  // Smal venster in de geveltop boven het tentdak.
  cuts.push(niche(0, s * 10.3, 0, s, 0.6, 12.9, 14.9));
}
// Toren, westzijde: ingang onder verjongende rondbogen, smal venster erboven en een hoog venster.
const towerFace = (z) => T[0] - 2.75 + 0.25 * (z / 20) ** 2;
cuts.push(niche(towerFace(2), 0, -1, 0, 2.7, 0, 4.6, 0.6));
cuts.push(niche(towerFace(7), 0, -1, 0, 0.6, 6.0, 8.2));
cuts.push(niche(towerFace(11), 0, -1, 0, 0.8, 9.0, 13.4));
cuts.push(niche(towerFace(18.5), 0, -1, 0, 0.6, 18.0, 19.3));
// Galmgaten: drie smalle rondboogopeningen in de noord- en zuidzijde (de oostzijde zit achter de nok).
for (const k of [-1, 0, 1]) {
  const off = k * 1.15;
  cuts.push(niche(T[0] + off, 2.55, 0, 1, 0.65, 14.6, 18.0));
  cuts.push(niche(T[0] + off, -2.55, 0, -1, 0.65, 14.6, 18.0));
}
// Westgevel naast de toren: gekoppelde vensters boven de lage blokken en een enkel venster eronder.
for (const s of [1, -1]) {
  cuts.push(niche(-11.49, s * 3.6, -1, 0, 0.7, 6.9, 8.6), niche(-11.49, s * 4.6, -1, 0, 0.7, 6.9, 8.6));
  cuts.push(niche(-10.48, s * 6.0, -1, 0, 0.7, 4.4, 6.0));
  // Deur in de zijkant van de lage blokken.
  cuts.push(niche(-12.2, s * (s > 0 ? 5.3 : 5.36), 0, s, 1.3, 0, 2.6));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Oosterkerk Kollum', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    replacesBuildings: ['NL.IMBAG.Pand.0079100000357520'],
    description: 'Kruiskerk (Grieks kruis, 1924-1925, E. Reitsma) met geveltoren en ingesnoerde spits aan de westzijde, vierzijdige aankappingen onder tentdak tegen de noord- en zuidgevel en de platte aanbouwen van 1969 en 1985 aan de oostzijde; oorsprong in de kruising van de nokken, x naar het oosten langs de nok.',
    realWorld: { groundNapM: 1.15, ridgeNapM: 17.5, roofPitchDeg: 51.5, westEastEavesNapM: 9.0, northSouthEavesNapM: 9.8, apseRoofTopNapM: 13.6, towerTopNapM: 21.2, spireTopNapM: 33.0, towerWidthM: 5.5, crossSpanM: 30 },
    sources: [
      'https://nl.wikipedia.org/wiki/Oosterkerk_(Kollum)',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/512871',
      'https://commons.wikimedia.org/wiki/Category:Oosterkerk,_Kollum',
      'https://www.wikidata.org/wiki/Q2767166',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357520',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
