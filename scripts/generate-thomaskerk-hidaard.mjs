// Thomaskerk Hidaard: zaalkerk uit 1873 (J.A. Tuinenga) op de terp, met een
// driezijdig gesloten koor en een half ingebouwde toren van twee geledingen
// (bakstenen onderbouw, houten klokkenverdieping) met ingesnoerde spits.
// Gebouwstelsel: x langs de nok van west (toren) naar oost (koor), y naar het
// noorden, z = 0 op het maaiveld van de terp (NAP +3,0 m).
import { union, hull, prism, rect, spire, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'thomaskerk-hidaard';
const B = -0.3;
// RD-oorsprong op de nokas, 1 m oostelijk van het BAG-midden; as uit de nok (31,8° boven oost).
const O = [169468.203, 565903.958], axis = [0.84965, 0.52731];

// Maten uit BAG/3D BAG (contour) en AHN dsm_05m (hoogtes), maaiveld NAP +3,0.
const WEST = -8.75, CHOIR = 7.3, EAST = 9.8, HALF = 4.07, EAST_HALF = 1.65; // gevel, koorhoek, koorsluiting
const OVER = 0.3; // overstek van de gootlijst
const RIDGE = 9.05, EAVE = RIDGE - HALF - OVER, WALL = EAVE - OVER; // nok NAP 12,05; dak 45°, goot NAP 7,7
const TOWER = { x0: -10.2, x1: -7.2, half: 1.5, brick: 7.8, woodHalf: 1.4, wood: 11.35, cornice: 11.6, top: 11.8, skirtTop: 12.6, skirtHalf: 1.1, apex: 18.5 };
const TX = (TOWER.x0 + TOWER.x1) / 2;

const roofed = (poly, planes, z0, z1 = 30) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Convexe veelhoek naar buiten verschuiven (verstek).
const offset = (poly, d) => poly.map((p, i) => {
  const a = poly[(i + poly.length - 1) % poly.length], c = poly[(i + 1) % poly.length];
  const n1 = norm([p[1] - a[1], a[0] - p[0]]), n2 = norm([c[1] - p[1], p[0] - c[0]]);
  const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), k = d / (m[0] * n1[0] + m[1] * n1[1]);
  return [p[0] + m[0] * k, p[1] + m[1] * k];
});
const norm = ([x, y]) => { const l = Math.hypot(x, y); return [x / l, y / l]; };

// ---------- schip en koor ----------
// Voetafdruk met de klok mee: zuidgevel, driezijdige sluiting, noordgevel.
const foot = [[WEST, -HALF], [CHOIR, -HALF], [EAST, -EAST_HALF], [EAST, EAST_HALF], [CHOIR, HALF], [WEST, HALF]];
const eaveRing = offset(foot, OVER).map(([x, y]) => [Math.max(x, WEST), y]); // geen overstek aan de topgevel
const walls = prism(foot, B, WALL);
const cornice = hull([...foot.map(([x, y]) => [x, y, WALL]), ...eaveRing.map(([x, y]) => [x, y, EAVE])]); // lijst onder 45°
// Zadeldak van 45° tot de nok; het koor als drie dakschilden naar het nokeinde.
const naveRoof = roofed(rect(WEST, -HALF - OVER, CHOIR, HALF + OVER), [[0, 1, RIDGE], [0, -1, RIDGE]], EAVE - 0.01);
const choirRoof = hull([...eaveRing.filter(([x]) => x > CHOIR - 0.5).map(([x, y]) => [x, y, EAVE]), [CHOIR - 0.6, -HALF - OVER, EAVE], [CHOIR - 0.6, HALF + OVER, EAVE], [CHOIR - 0.6, 0, RIDGE], [CHOIR - 0.1, 0, RIDGE]]);
// Topgevel aan de westzijde: opstaande rand van 0,3 m boven het dakvlak.
const gable = roofed(rect(WEST, -HALF, WEST + 0.6, HALF), [[0, 1, RIDGE + 0.3], [0, -1, RIDGE + 0.3]], WALL);
// Schoorsteen aan de noordzijde van de nok, bij het koor.
const chimney = prism(rect(5.6, 0.1, 6.5, 1.0), 7, RIDGE + 0.85);
// Lisenen tussen de traveeën en op de hoeken (0,5 m breed, 0,25 m voor de muur).
const lisenen = [];
for (const x of [WEST + 0.25, -5.75, -2.5, 0.75, 4.0, CHOIR - 0.25])
  for (const s of [-1, 1]) lisenen.push(prism(rect(x - 0.25, s > 0 ? HALF - 0.1 : -HALF - 0.25, x + 0.25, s > 0 ? HALF + 0.25 : -HALF + 0.1), B, WALL));

// ---------- toren ----------
const brick = prism(rect(TOWER.x0, -TOWER.half, TOWER.x1, TOWER.half), B, TOWER.brick);
const sq = (h, z) => [[TX - h, -h, z], [TX + h, -h, z], [TX + h, h, z], [TX - h, h, z]];
const ledge = hull([...sq(TOWER.half, TOWER.brick - 0.01), ...sq(TOWER.woodHalf, TOWER.brick + 0.1)]); // afzaat op de onderbouw
const wood = prism(rect(TX - TOWER.woodHalf, -TOWER.woodHalf, TX + TOWER.woodHalf, TOWER.woodHalf), TOWER.brick, TOWER.wood);
const crown = hull([...sq(TOWER.woodHalf, TOWER.wood), ...sq(TOWER.woodHalf + 0.25, TOWER.cornice), ...sq(TOWER.woodHalf + 0.25, TOWER.top)]); // kroonlijst onder 45°
// Ingesnoerde spits: vierkante voet die uitwaaiert over de kroonlijst, daarboven een achtkante naald.
const skirt = hull([...sq(TOWER.woodHalf + 0.25, TOWER.top - 0.01), ...sq(TOWER.skirtHalf, TOWER.skirtTop)]);
const needle = spire([TX, 0], TOWER.skirtHalf / Math.cos(Math.PI / 8), TOWER.skirtTop - 0.01, TOWER.apex, 8, Math.PI / 8);
// Ingangsportaal: twee pilasters naast de deur met een kap onder 50°.
const portal = [-1, 1].map((s) => hull([
  [TOWER.x0 - 0.3, s * 1.05 - 0.22, B], [TOWER.x0 + 0.01, s * 1.05 - 0.22, B], [TOWER.x0 - 0.3, s * 1.05 + 0.22, B], [TOWER.x0 + 0.01, s * 1.05 + 0.22, B],
  [TOWER.x0 - 0.3, s * 1.05 - 0.22, 3.4], [TOWER.x0 + 0.01, s * 1.05 - 0.22, 3.4], [TOWER.x0 - 0.3, s * 1.05 + 0.22, 3.4], [TOWER.x0 + 0.01, s * 1.05 + 0.22, 3.4],
  [TOWER.x0 + 0.01, s * 1.05, 3.75], [TOWER.x0 - 0.05, s * 1.05, 3.75],
]));

let solid = union([walls, cornice, naveRoof, choirRoof, gable, chimney, ...lisenen, brick, ledge, wood, crown, skirt, needle, ...portal]);

// ---------- vensters en deur als blinde nissen ----------
// Nis in een gevel: p = punt op de gevel, n = buitennormaal, breedte w, van z0 tot een spitse top op z1 (≈ 50°).
const niche = ([px, py], [nx, ny], w, z0, z1, depth = 0.4) => {
  const r = w / 2, t = [-ny, nx], pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [0.1, -depth]) pts.push([px + t[0] * a + nx * d, py + t[1] * a + ny * d, b]);
  return hull(pts);
};
const cuts = [];
for (const s of [-1, 1]) {
  const n = [0, s];
  cuts.push(niche([-7.2, s * HALF], n, 0.9, 2.6, 4.0)); // klein venster in de westelijke travee
  for (const x of [-4.1, -0.85, 2.4, 5.65]) cuts.push(niche([x, s * HALF], n, 1.2, 1.1, 3.95));
  // Koorschuinten.
  const a = [CHOIR, s * HALF], b = [EAST, s * EAST_HALF], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  cuts.push(niche(mid, norm([HALF - EAST_HALF, s * (EAST - CHOIR)]), 1.2, 1.1, 3.95));
  // Gevel naast de toren.
  cuts.push(niche([WEST, s * 2.85], [-1, 0], 0.9, 0.9, 2.6));
  // Galmgaten in de houten verdieping, noord- en zuidzijde.
  cuts.push(niche([TX, s * TOWER.woodHalf], n, 0.9, 9.9, 11.0, 0.3));
}
cuts.push(niche([TOWER.x0, 0], [-1, 0], 1.4, 0, 3.1)); // deur
cuts.push(niche([TX - TOWER.woodHalf, 0], [-1, 0], 0.9, 9.9, 11.0, 0.3)); // galmgat west
cuts.push(niche([TX + TOWER.woodHalf, 0], [1, 0], 0.9, 9.9, 11.0, 0.3)); // galmgat oost
cuts.push(niche([TX - TOWER.woodHalf, 0], [-1, 0], 0.7, 8.6, 9.5, 0.25)); // wijzerplaat
// Roosvenster boven de deur als ruitvormige nis.
cuts.push(hull([[-0.55, 5.0], [0.55, 5.0], [0, 4.45], [0, 5.55]].flatMap(([y, z]) => [[TOWER.x0 - 0.1, y, z], [TOWER.x0 + 0.35, y, z]])));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Thomaskerk Hidaard', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    replacesBuildings: ['NL.IMBAG.Pand.0140100000168577'],
    description: 'Zaalkerk uit 1873 met driezijdig gesloten koor en half ingebouwde toren met houten klokkenverdieping en ingesnoerde spits; oorsprong op de nokas, x naar het koor (oost-noordoost).',
    realWorld: { groundNapM: 3.0, eaveNapM: 7.7, naveRidgeNapM: 12.05, towerCorniceNapM: 14.8, spireApexNapM: 21.5, lengthM: 20.0, widthM: 8.14, built: 1873, architect: 'J.A. Tuinenga' },
    sources: [
      'https://nl.wikipedia.org/wiki/Kerk_van_Hidaard',
      'https://commons.wikimedia.org/wiki/File:Hidaard,_Tomastsjerke.jpg',
      'https://commons.wikimedia.org/wiki/File:Kerk_-_Hidaard_-_20214937_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Exterieur_-_Hidaard_-_20112562_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000168577',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
