import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Gereformeerde kerk, Foijingaweg 54 Kollumerpomp: neoromaanse zaalkerk uit 1906 zonder toren,
// met een topgevel naar de weg (hoekpijlers met witte pinakels, lisenen, rond venster en een
// verhoogd middenstuk met de jaarsteen), een lagere consistoriekamer achter en een plat
// aanbouwtje met deur aan de noordwestkant daarvan.
// Stelsel: x langs de nok naar de frontgevel (noordoost, RD-hoek 52,11°), y naar het
// noordwesten, z = 0 op NAP +0,40 m (maaiveld langs de zaal; voor 0,65, achter 0,1).
// Maten: BAG-contour en 3D BAG LoD2.2 (nokken, goten), AHN dsm_05m/dtm_05m; gevelindeling,
// pinakels en vensters uit foto's (Wikimedia Commons, Reliwiki).
const slug = 'gereformeerde-kerk-kollumerpomp', B = -0.9, O = [208519.481, 591130.876], axis = [0.61413, 0.7892];

const roofed = (poly, planes, z = 30) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const gable = (ridge, k) => [[0, k, ridge], [0, -k, ridge]];
// Goot: 0,25 m overstek met een schuine onderkant van 45° vanaf 0,7 m onder de dakrand.
const eave = (x0, x1, w, ridge, k) => {
  const zw = ridge - k * w, off = (zw - 0.7 - w) / Math.SQRT2;
  return roofed(rect(x0, -w - 0.25, x1, w + 0.25), gable(ridge, k))
    .trimByPlane([0, 0, 1], zw - 1.5)
    .trimByPlane([0, -Math.SQRT1_2, Math.SQRT1_2], off)
    .trimByPlane([0, Math.SQRT1_2, Math.SQRT1_2], off);
};

// Zaal: 18,24 x 9,6 m, zadeldak 43,5° (nok NAP 10,70, goot NAP 6,14).
const HALL = { x0: -9.12, x1: 9.12, w: 4.8, ridge: 10.3, k: 0.95 };
const hall = roofed(rect(HALL.x0, -HALL.w, HALL.x1, HALL.w), gable(HALL.ridge, HALL.k));
const hallEave = eave(HALL.x0, 8.6, HALL.w, HALL.ridge, HALL.k);
// Topgevel: 0,3 m boven de dakvlakken, met twee lisenen langs de middentravee en het
// verhoogde middenstuk (jaarsteen 1906) met een frontonnetje (top NAP 10,95).
const front = roofed(rect(8.6, -HALL.w, HALL.x1, HALL.w), gable(HALL.ridge + 0.3, HALL.k));
const lisenes = [-1.25, 1.25].map((y) => roofed(rect(HALL.x1 - 0.1, y - 0.25, HALL.x1 + 0.25, y + 0.25), gable(HALL.ridge + 0.3, HALL.k)));
const crown = roofed(rect(8.4, -0.8, HALL.x1 + 0.25, 0.8), gable(10.55, 0.5)).trimByPlane([0, 0, 1], 8.7);
// Hoekpijlers met wit kapstuk en pinakel (top NAP 7,35).
const pier = (y0, y1) => {
  const x0 = 8.3, x1 = HALL.x1 + 0.25, ring = (d, z) => [[x0 - d, y0 - d, z], [x1 + d, y0 - d, z], [x1 + d, y1 + d, z], [x0 - d, y1 + d, z]];
  return union([prism(rect(x0, y0, x1, y1), B, 6.0), hull([...ring(0, 5.95), ...ring(0.1, 6.05), ...ring(0.1, 6.5)]), hull([...ring(0.1, 6.5), [(x0 + x1) / 2, (y0 + y1) / 2, 6.95]])]);
};
const piers = [pier(HALL.w - 0.65, HALL.w + 0.25), pier(-HALL.w - 0.25, -HALL.w + 0.65)];
// Lisenen tussen de vijf travees van de zijgevels.
const bays = [-7.38, -3.9, -0.42, 3.06, 6.54], pilasterX = [-5.64, -2.16, 1.32, 4.8];
const pilasters = pilasterX.flatMap((x) => [prism(rect(x - 0.3, HALL.w - 0.1, x + 0.3, HALL.w + 0.3), B, 5.04), prism(rect(x - 0.3, -HALL.w - 0.3, x + 0.3, -HALL.w + 0.1), B, 5.04)]);
// Luifeltje boven de deur: driehoek met een onderkant van 45°.
const hood = hull([[HALL.x1 - 0.05, -0.95, 3.45], [HALL.x1 - 0.05, 0.95, 3.45], [HALL.x1 - 0.05, 0, 3.95], [HALL.x1 + 0.25, -0.95, 3.75], [HALL.x1 + 0.25, 0.95, 3.75], [HALL.x1 + 0.25, 0, 4.2]]);
// Consistoriekamer: 5,92 x 8,9 m, zadeldak in dezelfde richting (nok NAP 8,62, goot NAP 4,4).
const CONS = { x0: -15.04, x1: -9.0, w: 4.45, ridge: 8.22, k: 0.95 };
const cons = roofed(rect(CONS.x0, -CONS.w, CONS.x1, CONS.w), gable(CONS.ridge, CONS.k));
const consEave = eave(CONS.x0, HALL.x0, CONS.w, CONS.ridge, CONS.k);
// Plat aanbouwtje (NAP 2,65) aan de noordwestkant van de consistorie.
const annex = prism(rect(-14.81, CONS.w - 0.15, -9.11, 6.09), B, 2.25);
// Schoorsteen op de achtergevel van de zaal (top NAP 11,69).
const chimney = prism(rect(-9.42, -0.24, -8.52, 0.76), 7.0, 11.29);
let solid = union([hall, hallEave, front, ...lisenes, crown, ...piers, ...pilasters, hood, cons, consEave, annex, chimney]);

// Blinde nissen met een spitse (45°) bovenkant; (x, y) het midden op de gevel, (nx, ny) naar binnen.
const niche = (x, y, w, z0, z1, [nx, ny], depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-0.4, depth]) pts.push([x - ny * a + nx * d, y + nx * a + ny * d, b]);
  return hull(pts);
};
const oculus = (x, y, zc, r, depth = 0.35) => {
  const pts = [];
  for (let i = 0; i < 24; i++) { const t = (2 * Math.PI * i) / 24; for (const d of [-0.4, depth]) pts.push([x - d, y + r * Math.cos(t), zc + r * Math.sin(t)]); }
  for (const d of [-0.4, depth]) pts.push([x - d, y, zc + r * Math.SQRT2]);
  return hull(pts);
};
const IN_X = [-1, 0], IN_Yp = [0, -1], IN_Ym = [0, 1];
const cuts = [];
// Frontgevel: rondboogdeur, twee rondboogvensters, hoog middenvenster en rond venster.
cuts.push(niche(HALL.x1, 0, 1.5, 0, 3.3, IN_X));
for (const y of [-2.6, 2.6]) cuts.push(niche(HALL.x1, y, 1.25, 2.1, 4.5, IN_X));
cuts.push(niche(HALL.x1, 0, 1.3, 4.3, 6.3, IN_X));
cuts.push(oculus(HALL.x1, 0, 7.67, 0.55));
// Zijgevels van de zaal: vijf rondboogvensters per kant.
for (const x of bays) cuts.push(niche(x, HALL.w, 1.1, 1.95, 4.3, IN_Yp), niche(x, -HALL.w, 1.1, 1.95, 4.3, IN_Ym));
// Consistorie: venster in de zuidoostgevel en de achtergevel, deur in het aanbouwtje.
cuts.push(niche(-12.1, -CONS.w, 1.0, 1.0, 2.7, IN_Ym), niche(CONS.x0, 0, 1.0, 1.2, 2.9, [1, 0]), niche(-9.11, 5.4, 0.9, 0, 1.95, IN_X));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Gereformeerde kerk Kollumerpomp', origin: O, xAxis: axis, groundOffsetMetres: -0.4,
    groundSamplePoints: [[-6, 5.5], [-2, 5.5], [2, 5.5], [6, 5.5], [-6, -5.5], [-2, -5.5], [2, -5.5], [6, -5.5], [9.9, -3], [9.9, 3], [-12, -5.1], [-15.6, 0]],
    replacesBuildings: ['NL.IMBAG.Pand.0079100000365661'],
    description: 'Neoromaanse zaalkerk (1906) met topgevel naar de weg (hoekpijlers met pinakels, lisenen, rond venster, verhoogd middenstuk), vijf rondboogvensters per zijgevel, lagere consistoriekamer met schoorsteen en plat aanbouwtje; oorsprong midden in de zaal op de nokas, x naar de frontgevel (noordoost).',
    realWorld: { groundNapM: 0.4, hallRidgeNapM: 10.7, hallEavesNapM: 6.14, frontCrownNapM: 10.95, cornerPinnaclesNapM: 7.35, consistoryRidgeNapM: 8.62, consistoryEavesNapM: 4.4, chimneyNapM: 11.69, hallWidthM: 9.6, lengthM: 24.2 },
    sources: [
      'https://reliwiki.nl/index.php?title=Kollumerpomp,_Foijingaweg_54_-_Gereformeerde_Kerk',
      'https://nl.wikipedia.org/wiki/Gereformeerde_kerk_(Kollumerpomp)',
      'https://www.wikidata.org/wiki/Q12012870',
      'https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk,_Kollumerpomp',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000365661',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
