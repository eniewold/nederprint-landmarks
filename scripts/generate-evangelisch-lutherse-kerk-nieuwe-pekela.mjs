import { union, hull, prism, rect, box, circle, ring3, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
// Lutherse kerk Nieuwe Pekela: zaalkerk van na de brand van 1865 (ingewijd 17-12-1865) met
// schilddak aan de achterzijde, lisenen tussen vier spitsboogvensters per zijgevel, een
// voorgevel met ingezwenkte schouders en pinakels op de hoekpijlers, en de vierkante
// geveltoren met open houten lantaarn en achtkante spits.
// Gebouwstelsel: X van de achtergevel (NW) naar de toren (ZO), Y naar het NO, Z boven maaiveld NAP +1,95 m.
const slug = 'evangelisch-lutherse-kerk-nieuwe-pekela', B = -0.3, GROUND_NAP = 1.95;
const O = [261711.7, 567943.4], axis = [0.78665, -0.61739];
const L0 = -9.1, L1 = 9.1, W = 5.06; // muren schip (BAG 0765100000001947)
const EAVE = 9.35, RIDGE = 13.41, SIDE = 0.8, HIP = 1.14; // AHN-DSM: goot NAP 11,3, nok 15,36, schild 1,14
const plane = (s, a, b, c) => { const n = Math.hypot(a, b, 1); return s.trimByPlane([a / n, b / n, -1 / n], -c / n); };
const nave = prism(rect(L0, -W, L1, W), B, EAVE + 0.01);
// Dak: twee zijvlakken tot de nok op Y = 0 en een schild aan de achterzijde, met 0,35 m overstek op een kraag van 45 graden.
const OV = 0.35;
let roof = prism(rect(L0 - OV, -W - OV, L1, W + OV), EAVE - 0.45, 40);
roof = plane(roof, 0, SIDE, RIDGE); roof = plane(roof, 0, -SIDE, RIDGE); roof = plane(roof, -HIP, 0, EAVE + HIP * L0);
const cornice = hull([...ring3(rect(L0, -W, L1, W), EAVE - 0.8), ...ring3(rect(L0 - OV, -W - OV, L1, W + OV), EAVE - 0.45)]);
// Lisenen: hoeken en drie tussenlisenen per zijgevel, 0,9 m breed en 0,3 m voor de muur.
const pil = [];
for (const x of [-8.65, -4.35, -0.05, 4.25]) for (const s of [-1, 1]) pil.push(box(x - 0.45, s < 0 ? -W - 0.3 : W - 0.1, B, x + 0.45, s < 0 ? -W + 0.1 : W + 0.3, 7.9));
pil.push(box(L0 - 0.3, -W - 0.3, B, L0 + 0.1, -W + 0.6, 7.9), box(L0 - 0.3, W - 0.6, B, L0 + 0.1, W + 0.3, 7.9));
// Voorgevel met ingezwenkte schouders van de hoekpijlers naar de toren.
const TW = 1.79, GX0 = 8.18, PIER = 10.6;
const shoulder = (s) => { const pts = [[TW - 0.05, B]], n = 16, w = W - 0.9 - TW, z0 = 10.4, h = 15.0 - z0;
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([TW - 0.05 + t * w, z0 + h * (1 - t) ** 1.4]); }
  pts.push([W - 0.85, B]);
  // Profiel in het (Y, Z)-vlak, geëxtrudeerd over de geveldikte in X.
  const p2 = pts.map(([y, z]) => [y * s, z]);
  return prism(p2, GX0, L1).rotate([90, 0, 0]).rotate([0, 0, 90]); };
const gableShoulders = [shoulder(1), shoulder(-1)];
// Hoekpijlers aan de voorzijde met pinakels.
const piers = [], pinnacles = [];
for (const s of [-1, 1]) {
  const y0 = s < 0 ? -W - 0.3 : W - 0.6, y1 = y0 + 0.9;
  piers.push(box(8.2, y0, B, L1, y1, PIER));
  pinnacles.push(hull([...ring3(rect(8.2, y0, L1, y1), PIER - 0.01), [(8.2 + L1) / 2, (y0 + y1) / 2, 12.8]]));
}
const facade = prism(rect(GX0, -W, L1, W), B, 9.6);
// Toren: X 7,6..11,57 en 3,58 m breed, band op gootshoogte, kroonlijst op een kraag, bovenkant NAP +17,55.
const TX0 = 7.6, TX1 = 11.57, TOP = 15.6, TC = [(TX0 + TX1) / 2, 0];
const tower = box(TX0, -TW, B, TX1, TW, TOP - 0.45);
const band = hull([...ring3(rect(TX0, -TW, TX1, TW), 9.2), ...ring3(rect(TX0, -TW - 0.25, TX1 + 0.25, TW + 0.25), 9.45), ...ring3(rect(TX0, -TW - 0.25, TX1 + 0.25, TW + 0.25), 9.75)]);
const tcorn = hull([...ring3(rect(TX0, -TW, TX1, TW), TOP - 0.75), ...ring3(rect(TX0 - 0.3, -TW - 0.3, TX1 + 0.3, TW + 0.3), TOP - 0.45), ...ring3(rect(TX0 - 0.3, -TW - 0.3, TX1 + 0.3, TW + 0.3), TOP)]);
// Open houten lantaarn als dichte achtkant met spitsboognissen, kroonlijst op een kraag en achtkante spits met uitzwenkende voet.
const oct = (r, z) => ring3(circle(TC, r / Math.cos(Math.PI / 8), 8, Math.PI / 8), z);
const lantern = hull([...oct(1.4, TOP - 0.01), ...oct(1.4, 17.95)]);
const lcorn = hull([...oct(1.4, 17.95), ...oct(1.7, 18.25), ...oct(1.7, 18.45)]);
const skirt = hull([...oct(1.6, 18.44), ...oct(0.95, 19.3)]);
const needle = hull([...oct(0.95, 19.29), [TC[0], TC[1], 23.05]]);
let solid = union([nave, roof, cornice, ...pil, facade, ...gableShoulders, ...piers, ...pinnacles, tower, band, tcorn, lantern, lcorn, skirt, needle]);
// Vensters en deuren als blinde nissen van 0,35 m met spitse boog.
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.7, pointed = true) => {
  const r = w / 2, prof = pointed ? [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]] : [[-r, z0], [r, z0], [r, z1], [-r, z1]], p = [];
  for (const [a, b] of prof) for (const d of [-depth / 2, depth / 2]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
const cuts = [];
for (const x of [-6.5, -2.2, 2.1, 6.3]) for (const s of [-1, 1]) cuts.push(niche(x, s * W, 1.1, 3.1, 7.5));
for (const s of [-1, 1]) cuts.push(niche(L1, s * 2.95, 1.0, 3.0, 7.6, 90));
cuts.push(niche(TX1, 0, 1.5, 0, 3.5, 90, 0.7, false));
for (const s of [-1, 1]) cuts.push(niche(TX1, s * 0.8, 0.7, 4.6, 8.4, 90));
cuts.push(niche(TX1, 0, 1.0, 10.4, 14.0, 90));
for (const s of [-1, 1]) cuts.push(niche(10.3, s * TW, 1.0, 10.2, 14.2));
for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; cuts.push(niche(TC[0] + 1.4 * Math.cos(a), TC[1] + 1.4 * Math.sin(a), 0.75, 16.0, 17.75, (a * 180) / Math.PI + 90)); }
solid = solid.subtract(union(cuts));
if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
const gs = [[-7, -5.9], [0, -5.9], [7, -5.9], [-7, 5.9], [0, 5.9], [7, 5.9], [-9.9, -3], [-9.9, 0], [-9.9, 3], [12.3, 0], [9.9, -3.6], [9.9, 3.6]];
await writeLandmark({ slug, base: B, nodes: [['building:kerk', solid]], catalog: {
  name: 'Lutherse kerk Nieuwe Pekela', origin: O, xAxis: axis, groundOffsetMetres: -0.3, groundSamplePoints: gs,
  replacesBuildings: ['NL.IMBAG.Pand.0765100000001947'],
  description: 'Oorsprong midden in het schip, X naar de toren (ZO); zaalkerk met schilddak, lisenen en spitsboogvensters, voorgevel met ingezwenkte schouders en pinakels, geveltoren met lantaarn en achtkante spits.',
  realWorld: { groundNapM: GROUND_NAP, eaveNapM: 11.3, naveRidgeNapM: 15.36, towerTopNapM: 17.55, spireTipNapM: 25.0, naveLengthM: 18.2, naveWidthM: 10.12 },
  sources: ['https://nl.wikipedia.org/wiki/Lutherse_kerk_(Nieuwe_Pekela)', 'https://commons.wikimedia.org/wiki/File:Noord-west_zijde_exterieur_-_Nieuwe_Pekela_-_20164480_-_RCE.jpg', 'https://commons.wikimedia.org/wiki/File:Zuid-zijde_exterieur_-_Nieuwe_Pekela_-_20164479_-_RCE.jpg', 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000001947', 'https://service.pdok.nl/rws/ahn/wcs/v1_0', 'https://www.openstreetmap.org/way/285651251'] } });
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
