import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// De Kandelaar, Voorstraat 24 Kollum: zaalkerk van de Hervormde Gemeente op Gereformeerde
// Grondslag (in gebruik 1941, verbouwde boerderij uit 1910, nieuwe rode frontgevel 1996,
// gesloten 2021). Stelsel: x langs de nok naar de frontgevel (noord, RD-hoek 96,09°),
// y naar het westen, z = 0 op NAP +1,75 m (maaiveld langs de zaal); onderkant -0,9 m en
// groundOffsetMetres -0,5 omdat het maaiveld naar achteren 0,4 m daalt.
// Maten: BAG-contour en 3D BAG LoD2.2 (nok en goten), AHN dsm_05m; gevelindeling uit foto's.
const slug = 'de-kandelaar-kollum', B = -0.9, O = [205698.312, 588355.001], axis = [-0.10616, 0.99435];

const roofed = (poly, planes, z = 20) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const gable = (ridge, k, v0 = 0) => [[0, k, ridge - k * v0], [0, -k, ridge + k * v0]];

// Zaal: 8,8 m breed, zadeldak 51° (nok NAP 10,78, goot NAP 5,3).
const HALL = { u0: -8.2, u1: 8.45, w: 4.4, ridge: 9.03, k: 1.245 };
const hall = roofed(rect(HALL.u0, -HALL.w, HALL.u1, HALL.w), gable(HALL.ridge, HALL.k));
// Rode frontgevel (1996) als dikke schijf die iets buiten de zijmuren steekt, met een
// gevelrand 0,25 m boven de dakvlakken.
const front = roofed(rect(7.9, -4.6, 8.6, 4.6), gable(HALL.ridge + 0.25, HALL.k));
// Achterdeel (oude boerderij): 7,8 m breed, nok NAP 9,5, helling 49°.
const rear = roofed(rect(-14.35, -3.9, -8.0, 3.9), gable(7.75, 1.15));
// Platte tussenlid en aanbouw aan de oostkant achter (zadeldak langs de as, nok NAP 5,36).
const link = prism(rect(-17.5, -3.9, -14.2, 0), B, 2.45);
const annex = roofed(rect(-23.5, -3.9, -17.4, 0), gable(3.61, 0.65, -1.95));
let solid = union([hall, front, rear, link, annex]);

// Blinde nissen met spitse (45°) bovenkant; (u, v) is het midden op de gevel, dir de
// richting naar binnen.
const niche = (u, v, w, z0, z1, dir, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-0.2, depth]) {
      if (dir === 'x-') pts.push([u - d, v + a, b]);
      else if (dir === 'y+') pts.push([u + a, v + d, b]);
      else pts.push([u + a, v - d, b]);
    }
  return hull(pts);
};
// Rond venster: cirkel met een spitse top van 45° zodat de nis zonder steun print.
const oculus = (u, v, zc, r, depth = 0.35) => {
  const pts = [];
  for (let i = 0; i < 24; i++) { const t = (2 * Math.PI * i) / 24; for (const d of [-0.2, depth]) pts.push([u - d, v + r * Math.cos(t), zc + r * Math.sin(t)]); }
  for (const d of [-0.2, depth]) pts.push([u - d, v, zc + r * Math.SQRT2]);
  return hull(pts);
};
const cuts = [];
// Frontgevel: rondboogdeur, twee vensterparen en het ronde venster in de top.
cuts.push(niche(8.6, 0, 2.0, 0, 3.5, 'x-'));
for (const v of [-2.85, 2.85]) cuts.push(niche(8.6, v, 1.2, 1.8, 3.25, 'x-'));
cuts.push(oculus(8.6, 0, 5.8, 0.95));
// Zijmuren van de zaal: vijf groepen van drie hoge rondboogvensters per kant.
for (const u of [6.7, 3.5, 0.3, -2.9, -6.1]) {
  cuts.push(niche(u, -HALL.w, 1.6, 1.4, 2.9, 'y+'));
  cuts.push(niche(u, HALL.w, 1.6, 1.4, 2.9, 'y-'));
}
// Achterdeel, oostgevel: venster en deur.
cuts.push(niche(-10.5, -3.9, 0.9, 1.0, 2.6, 'y+'), niche(-13.1, -3.9, 1.0, 0, 2.3, 'y+'));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'De Kandelaar Kollum', origin: O, xAxis: axis, groundOffsetMetres: -0.5,
    groundSamplePoints: [[-4, -5.4], [0, -5.4], [4, -5.4], [-4, 5.4], [0, 5.4], [4, 5.4]],
    replacesBuildings: ['NL.IMBAG.Pand.0079100000358444'],
    description: 'Zaalkerk (verbouwde boerderij, kerk sinds 1941) met rode frontgevel, rond venster en rondboogvensters in groepen van drie, lager achterdeel en aanbouw; oorsprong midden in de zaal op de nokas, x naar de frontgevel (noord).',
    realWorld: { groundNapM: 1.75, hallRidgeNapM: 10.78, hallEavesNapM: 5.3, rearRidgeNapM: 9.5, annexRidgeNapM: 5.36, hallWidthM: 8.8, lengthM: 32 },
    sources: [
      'https://reliwiki.nl/index.php?curid=10939',
      'https://www.wikidata.org/wiki/Q41710198',
      'https://commons.wikimedia.org/wiki/Category:De_Kandelaar_(Kollum)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000358444',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
