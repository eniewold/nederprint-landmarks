import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Grutte tsjerke (voormalige gereformeerde kerk, eerste steen 26 mei 1925), Foarwei 97 Kollumersweach:
// kruiskerk met vier gelijke zadeldaken (helling 48,5°) en een dakruiter met leien naaldspits op de
// kruising, een gevelportaal voor de noordgevel aan de Foarwei, platte hoekstukken tussen de noordarm en
// de dwarsarmen, en aan de zuidkant het verenigingsgebouw De Boei (1960, zadeldak langs de straat) met
// platte tussenleden.
// Stelsel: x langs de dwarsnok naar het oosten (RD-hoek -1,35°), y langs de langsnok naar het noorden,
// z = 0 op NAP +2,3 m (maaiveld rond de kerk). Oorsprong in de kruising van de nokken.
// Maten: BAG-contour en 3D BAG LoD2.2 (dakvlakken), AHN dsm_05m (nok NAP 16,57, goten NAP 9,3 en 8,6,
// dakruiter tot NAP 20,2 in het raster); gevelindeling, dakruiter en portaal uit foto's.
const slug = 'grutte-tsjerke-kollumersweach', B = -0.3, O = [201444.35, 586474.3];
const ang = -1.35 * Math.PI / 180, axis = [+Math.cos(ang).toFixed(6), +Math.sin(ang).toFixed(6)];

const roofed = (poly, planes, z = 30) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Zadeldaken van de kerk: nok op z = 14,27 (NAP 16,57), helling 1,13 (48,5°).
const K = 1.13, RIDGE = 14.27;
const alongY = (top = RIDGE, k = K, u0 = 0) => [[k, 0, top - k * u0], [-k, 0, top + k * u0]];
const alongX = (top = RIDGE, k = K) => [[0, k, top], [0, -k, top]];

// Langsarm: 12,9 m breed, van de zuidgevel (y = -8,2) tot de noordgevel aan de Foarwei (y = 14,7);
// goten NAP 9,3.
const nave = roofed(rect(-6.4, -8.2, 6.5, 14.7), alongY());
// Dwarsarm: 13,45 m breed, van gevel tot gevel 19,4 m; zuidgoot NAP 9,37, noordgoot NAP 8,55.
const transept = roofed(rect(-9.65, -6.35, 9.76, 7.1), alongX());
// Platte hoekstukken tussen de noordarm en de dwarsarmen (NAP 8,7).
const corners = [rect(6.5, 7.1, 9.76, 10.7), rect(-9.65, 7.1, -6.4, 10.7)].map((p) => prism(p, B, 6.4));
// Gevelportaal voor de noordgevel: 5,05 m breed, 2,2 m diep, nok NAP 8,1, goten NAP 5,3.
const porch = roofed(rect(-2.4, 14.6, 2.66, 16.9), alongY(5.8, 1.1, 0.13));
// Dakruiter op de kruising: vierkant 1,6 m met galmgaten, vierzijdige naaldspits tot NAP 20,9.
const sq = (h, z) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]];
const turret = union([
  prism(rect(-0.8, -0.8, 0.8, 0.8), 12, 15.95),
  hull([...sq(0.8, 15.9), [0, 0, 18.6]]),
]);

// Zuidkant: tweelaags tussenlid voor de zuidgevel (NAP 7,0), lage aanbouw in de zuidoosthoek (NAP 5,0),
// platte gangen en zalen (NAP 5,8, 5,1 en 5,5) en De Boei met zadeldak langs de straat (nok NAP 9,33,
// goten NAP 6,5, helling 28,5°).
const middle = prism(rect(-6.8, -14.5, 6.5, -8.0), B, 4.7);
const lowEast = prism(rect(6.4, -9.77, 9.63, -6.3), B, 2.7);
const hallNorth = prism(rect(-10.3, -20.3, 2.18, -14.3), B, 3.5);
const hallWest = prism(rect(-13.53, -23.0, -10.2, -14.27), B, 2.8);
const wing = prism([[-10.3, -20.2], [-8.1, -20.2], [-8.1, -38.0], [-13.72, -38.0], [-13.71, -29.77], [-10.26, -29.78]], B, 3.2);
const boei = roofed([[-8.2, -20.2], [2.16, -20.2], [2.14, -38.62], [-7.72, -38.61], [-7.72, -38.0], [-8.2, -38.0]], alongY(7.03, 0.545, -2.9));
// Luifel boven de ingang van De Boei in de oostgevel van de gang (bovenkant gelijk met het platte dak).
const canopy = prism(rect(2.0, -19.6, 3.3, -15.0), 2.0, 3.5);

let solid = union([nave, transept, ...corners, porch, turret, middle, lowEast, hallNorth, hallWest, wing, boei, canopy]);

// Blinde nissen met een spitse (45°) kop; (x, y) ligt op de gevel, (nx, ny) is de buitennormaal.
const niche = (x, y, nx, ny, w, z0, z1, depth = 0.35) => {
  const r = w / 2, tx = -ny, ty = nx, pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-0.4, depth]) pts.push([x + tx * a - nx * d, y + ty * a - ny * d, b]);
  return hull(pts);
};
const cuts = [];
// Vijf rondboogvensters onder een boog (midden het hoogst) in de noordgevel en beide dwarsgevels.
const lancets = (along, fixed, nx, ny, z0, tops) => {
  for (let k = -2; k <= 2; k++) {
    const t = along + k * 1.0, top = tops[Math.abs(k)];
    cuts.push(nx ? niche(fixed, t, nx, 0, 0.7, z0, top) : niche(t, fixed, 0, ny, 0.7, z0, top));
  }
};
// Noordgevel (Foarwei): vensterboog boven het portaal, twee smalle vensters ernaast, een venstertje in
// de top en drie vensters aan weerszijden van het portaal.
lancets(0.08, 14.7, 0, 1, 6.5, [10.9, 10.7, 10.0]);
for (const s of [-1, 1]) {
  cuts.push(niche(0.08 + s * 3.8, 14.7, 0, 1, 0.6, 6.8, 8.1));
  for (const u of [3.3, 4.2, 5.1]) cuts.push(niche(0.08 + s * u, 14.7, 0, 1, 0.55, 1.4, 4.2));
}
cuts.push(niche(0.08, 14.7, 0, 1, 0.6, 11.9, 13.1));
// Ingang in het portaal.
cuts.push(niche(0.13, 16.9, 0, 1, 1.6, 0, 2.9, 0.5));
// Dwarsgevels oost en west: vensterboog, zeven smalle vensters op de begane grond, een deur bij het
// hoekstuk en een venstertje in de top.
for (const [u, nx] of [[9.76, 1], [-9.65, -1]]) {
  lancets(0.2, u, nx, 0, 6.4, [10.6, 10.4, 9.8]);
  for (let k = -3; k <= 3; k++) cuts.push(niche(u, 0.2 + k * 1.2, nx, 0, 0.5, 1.2, 3.4));
  cuts.push(niche(u, 5.6, nx, 0, 1.1, 0, 2.5, 0.5));
  cuts.push(niche(u, 0.2, nx, 0, 0.5, 11.8, 12.9));
}
// Hoekstukken: deur en vensters in de noordzijde, vensters in de zijgevel; vensters in de zijmuren van
// de noordarm op twee verdiepingen.
for (const s of [1, -1]) {
  const uc = s > 0 ? 8.13 : -8.03, ue = s > 0 ? 9.76 : -9.65, un = s > 0 ? 6.5 : -6.4;
  cuts.push(niche(uc, 10.7, 0, 1, 1.0, 0, 2.3, 0.5));
  cuts.push(niche(uc - 0.75, 10.7, 0, 1, 0.6, 3.6, 5.6), niche(uc + 0.75, 10.7, 0, 1, 0.6, 3.6, 5.6));
  cuts.push(niche(ue, 8.9, s, 0, 0.6, 3.6, 5.6), niche(ue, 8.9, s, 0, 0.6, 1.2, 2.9));
  for (const v of [12.2, 13.2]) cuts.push(niche(un, v, s, 0, 0.6, 1.2, 3.4), niche(un, v, s, 0, 0.6, 4.2, 6.2));
}
// Zuidgevel: blinde boog met vijf panelen boven het tussenlid en twee smalle vensters ernaast.
lancets(0.05, -8.2, 0, -1, 6.6, [10.4, 10.1, 9.2]);
for (const s of [-1, 1]) cuts.push(niche(0.05 + s * 3.7, -8.2, 0, -1, 0.6, 5.2, 7.2));
// Zuidmuren van de dwarsarmen: vensters boven de lage aanbouw (oost) en op twee verdiepingen (west).
cuts.push(niche(8.1, -6.35, 0, -1, 0.7, 3.4, 6.1));
cuts.push(niche(-8.1, -6.35, 0, -1, 0.7, 1.2, 3.0), niche(-8.1, -6.35, 0, -1, 0.7, 3.8, 6.1));
// Tussenlid: groot venster in de zuidzijde, vensters in de oostzijde op twee verdiepingen.
cuts.push(niche(4.3, -14.5, 0, -1, 1.6, 0.9, 3.9));
cuts.push(niche(6.5, -12.2, 1, 0, 0.8, 0.9, 2.4), niche(6.5, -12.2, 1, 0, 0.8, 2.9, 4.2));
// De Boei: vijf grote vensters in de oostgevel; ingang onder de luifel.
for (const v of [-22.6, -25.8, -29.0, -32.2, -35.4]) cuts.push(niche(2.15, v, 1, 0, 1.4, 0.8, 3.1));
cuts.push(niche(2.18, -17.3, 1, 0, 1.6, 0, 1.95, 0.5));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Grutte tsjerke Kollumersweach', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    groundSamplePoints: [[0.1, 17.6], [-4.5, 15.4], [4.5, 15.4], [10.5, 0], [10.5, 9], [-10.4, 0], [-10.4, 9], [7.3, -12], [3.0, -28], [-14.4, -33], [-3, -39.3], [-7.5, -11]],
    replacesBuildings: ['NL.IMBAG.Pand.0079100000364313'],
    description: 'Kruiskerk (1925) met vier gelijke zadeldaken, dakruiter met naaldspits op de kruising, gevelportaal aan de Foarwei, platte hoekstukken en aan de zuidkant De Boei (1960) met platte tussenleden; oorsprong in de kruising van de nokken, x naar het oosten langs de dwarsnok.',
    realWorld: { groundNapM: 2.3, ridgeNapM: 16.57, roofPitchDeg: 48.5, naveEavesNapM: 9.3, transeptNorthEavesNapM: 8.55, turretTopNapM: 20.9, crossLengthM: 25.1, crossWidthM: 19.4, deBoeiRidgeNapM: 9.33 },
    sources: [
      'https://fy.wikipedia.org/wiki/Grifformearde_tsjerke_(Kollumersweach)',
      'https://www.openstreetmap.org/way/275180265',
      'https://commons.wikimedia.org/wiki/File:Kollumersweach,_Grifformearde_tsjerke.jpg',
      'https://commons.wikimedia.org/wiki/File:Kollumerzwaag,_de_Gereformeerde_kerk_foto5_2013-08-25_15.22.jpg',
      'https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Kollumerzwaag_-_Religieus_Erfgoed,_24-04-1990,_signatuur_63359.jpg',
      'https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0097.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000364313',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
