// Grafkapel met grafkelder van de familie Regout, Markt 15 Meerssen (rijksmonument 507229, 1869).
// Neogotische mergelkapel met driezijdige sluiting en zinken zadeldak; schermgevel met
// tuitgevel, hoekpijlers en pinakels aan de Markt; ten zuiden het asfaltdak van de grafkelder
// met borstweringen, poortje met trap en drie ontluchtingskanalen (samen BAG-pand 0938100000007188).
// Gebouwstelsel: x langs de nok (16,2 graden, voorgevel op -x naar de Markt), y = 0 op de nok,
// z = 0 op het maaiveld voor de gevel (AHN NAP +60,6 m).
import { union, hull, prism, rect, writeLandmark, scale, CrossSection } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'grafkapel-familie-regout-meerssen';
const B = -0.3;
const O = [180920.26, 321635.48];
const axis = [0.9603, 0.279];

const roofed = (poly, planes, z = 30) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Spitsboognis: breedte w, van z0 tot top z1, diepte d vanaf het vlak, gedraaid naar de gevel.
const niche = (x, y, w, z0, z1, angle, depth = 0.35) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [-0.2, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
const box = (x0, y0, z0, x1, y1, z1) => prism(rect(x0, y0, x1, y1), z0, z1);
const mirrorY = (m) => m.mirror([0, 1, 0]);

// ---- Kapel: rechthoek 8,6 x 6,5 m met driezijdige sluiting naar het oosten ----
const EAVE = 5.55, SIDE = 0.6, EAST = 1.0, CHAMF = 0.8;
const wall = [[-3.5, -3.25], [2.9, -3.25], [4.5, -1.65], [4.5, 1.65], [2.9, 3.25], [-3.5, 3.25]];
const eave = [[-3.6, -3.5], [3.004, -3.5], [4.75, -1.754], [4.75, 1.754], [3.004, 3.5], [-3.6, 3.5]];
const walls = prism([[-4.1, -3.25], ...wall.slice(1, 5), [-4.1, 3.25]], B, 5.3);
const cornice = hull([...wall.map(([x, y]) => [x, y, 5.05]), ...eave.map(([x, y]) => [x, y, 5.3])]);
const s2 = Math.SQRT2;
// Dakvlakken z = a x + b y + c: zijschilden 31 graden, oostschild 45 graden, schuine schilden 39 graden.
const roof = roofed(eave, [
  [0, -SIDE, EAVE + SIDE * 3.5],
  [0, SIDE, EAVE + SIDE * 3.5],
  [-EAST, 0, EAVE + EAST * 4.75],
  [-CHAMF / s2, -CHAMF / s2, EAVE + CHAMF * 6.504 / s2],
  [-CHAMF / s2, CHAMF / s2, EAVE + CHAMF * 6.504 / s2],
]).trimByPlane([0, 0, -1], -9).trimByPlane([0, 0, 1], 5.25);
// Lisene midden op elke zijgevel.
const lisenes = [box(0.8, 3.0, B, 1.7, 3.5, 5.05), mirrorY(box(0.8, 3.0, B, 1.7, 3.5, 5.05))];

// ---- Schermgevel aan de Markt: drie delen tussen steunberen ----
const front = union([
  box(-4.1, -3.25, B, -3.5, 3.25, 5.3),
  box(-4.1, -3.05, B, -3.5, 3.05, 7.1),
]);
const cornerPier = box(-4.4, 2.15, B, -3.5, 3.05, 7.75);
const cornerButt = union([
  box(-4.4, 3.0, B, -3.6, 3.6, 4.6),
  hull([[-4.4, 3.0, 4.6], [-3.6, 3.0, 4.6], [-4.4, 3.6, 4.6], [-3.6, 3.6, 4.6], [-4.4, 3.0, 5.15], [-3.6, 3.0, 5.15]]),
]);
const innerPier = union([
  box(-4.35, 0.9, B, -3.6, 1.5, 7.3),
  hull([[-4.35, 0.9, 7.29], [-3.6, 0.9, 7.29], [-4.35, 1.5, 7.29], [-3.6, 1.5, 7.29], [-4.35, 1.2, 7.75], [-3.6, 1.2, 7.75]]),
]);
const centre = union([
  box(-4.3, -0.9, B, -3.3, 0.9, 7.1),
  hull([[-4.3, -0.9, 7.09], [-3.3, -0.9, 7.09], [-4.3, 0.9, 7.09], [-3.3, 0.9, 7.09], [-4.3, 0, 8.5], [-3.3, 0, 8.5]]),
]);
const doorStep = box(-4.85, -1.0, B, -4.25, 1.0, 0.3);

// ---- Dak van de grafkelder ten zuiden van de kapel ----
// Asfaltdek iets aflopend naar het westen (AHN NAP +61,7..62,2), borstwering 1,2 m erboven.
const terrace = [[-4.1, -1.5], [-4.0, -13.0], [-2.2, -24.1], [3.85, -24.2], [4.45, -1.9], [3.5, -1.5]];
const DECK = [0.08, 0, 1.35], PARAPET = [0.08, 0, 2.55];
const inner = new CrossSection([terrace]).offset(-0.9, 'Miter').toPolygons()[0].map(([x, y]) => [x, y]);
const deck = roofed(terrace, [DECK]);
const parapet = roofed(terrace, [PARAPET]).subtract(prism(inner, B - 1, 10));
const vents = [-8.5, -13.5, -18.5].map((y) => box(-0.75, y - 0.45, 1.0, 0.15, y + 0.45, 2.35));
// Poortje in de borstwering naast de gevel, met trap vanaf de Markt.
const gate = box(-4.35, -5.2, B, -3.45, -3.55, 3.6);
const steps = [0, 1, 2].map((k) => box(-5.65 + 0.43 * k, -5.1, B, -4.3, -3.7, 0.38 * (k + 1)));

let solid = union([
  walls, cornice, roof, ...lisenes, front,
  cornerPier, mirrorY(cornerPier), cornerButt, mirrorY(cornerButt), innerPier, mirrorY(innerPier), centre, doorStep,
  deck, parapet, ...vents, gate, ...steps,
]);

// Nissen: deur en beeldnis in het middendeel, ventilatievensters in de zijdelen,
// tracering-vensters in beide zijgevels, deur in het poortje.
const cuts = [
  niche(-4.3, 0, 1.45, 0.3, 4.65, -90),
  niche(-4.3, 0, 0.64, 5.8, 7.5, -90, 0.3),
  niche(-4.1, 1.82, 0.6, 3.3, 5.1, -90, 0.3),
  niche(-4.1, -1.82, 0.6, 3.3, 5.1, -90, 0.3),
  niche(-1.67, -3.25, 1.6, 2.2, 4.6, 0),
  niche(-1.67, 3.25, 1.6, 2.2, 4.6, 180),
  niche(-4.35, -4.4, 0.95, 1.15, 3.6 - 0.45, -90, 0.35),
];
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:grafkapel', solid]],
  catalog: {
    name: 'Grafkapel familie Regout Meerssen', origin: O, xAxis: axis, groundOffsetMetres: 0.1,
    groundSamplePoints: [[-5.0, 0], [-5.0, -2.0], [-5.0, 2.0], [-5.0, -7.0], [-4.9, -12.0], [-3.2, -19.0], [0.5, -24.9], [4.6, -8.0], [4.4, -18.0], [-2.0, 4.0], [1.5, 4.0], [5.2, 0]],
    replacesBuildings: ['NL.IMBAG.Pand.0938100000007188'],
    description: 'Neogotische grafkapel (1869) met driezijdige sluiting en schermgevel naar de Markt; oorsprong op de nok midden in de kapel, x langs de nok naar het oosten, met het dak van de grafkelder als terras ten zuiden.',
    realWorld: { groundNapM: 60.6, eaveNapM: 66.15, ridgeNapM: 68.25, gableApexNapM: 69.1, crenelPierTopNapM: 68.35, cryptDeckNapM: [61.7, 62.2], chapelWidthM: 6.5, chapelLengthM: 8.6, cryptLengthM: 22.7, built: 1869, rijksmonument: 507229 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/507229',
      'https://commons.wikimedia.org/wiki/Category:Mausoleum_Regout_family',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0938100000007188',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
