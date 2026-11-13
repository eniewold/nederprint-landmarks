import { union, hull, prism, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Evangelisch-Lutherse kerk, Nieuwe Oosterstraat Leeuwarden (1681, in 1774 grotendeels herbouwd als zaalkerk,
// voorgevel 1888 vernieuwd; rijksmonument 24281). Binnenstadkerk zonder toren: één zaal onder een zadeldak
// tussen de pastorie (west) en buurpanden (oost), met een puntgevel aan de straat (noord) en een gepleisterde
// puntgevel aan het parkeerterrein (zuid); beide gevels met een gemetselde pinakel op de top, de zuidhoeken
// afgeschuind, een hijsluik op elk dakvlak en een goot met kraag op beide lange zijden.
// Stelsel: x langs de nok naar de straat (noord, RD-hoek 78,6°), y naar het westen, z = 0 op NAP +0,9 m
// (parkeerterrein en straat 0,9 tot 1,2). Oorsprong midden op de nok.
// Maten: BAG-contour en 3D BAG LoD2.2 (nok, dakvlakken), AHN dsm_05m (nok NAP 14,85, helling 50,7°, goot
// NAP 8,3); gevelindeling, pinakels, hijsluiken en vensters geschat naar foto's (Commons, RCE, Reliwiki).
const slug = 'evangelisch-lutherse-kerk-leeuwarden', B = -0.3, NAP = 0.9;
const O = [182700.11, 579404.27], axis = [0.197363, 0.98033];
const RIDGE = 13.95, K = 1.22; // nok boven z = 0 en helling (m per m) van beide dakvlakken

// BAG-contour (pand 0080100000358252) in het eigen stelsel, kleine verspringingen weggelaten.
const NE = [11.57, -5.36], NW = [9.98, 5.30], SW1 = [-7.64, 5.07], SW = [-10.97, 4.14], SE = [-10.63, -4.47], SE1 = [-7.14, -5.64];
const FOOT = [SE, SE1, NE, NW, SW1, SW];

const roofed = (poly, top = RIDGE) => prism(poly, B, 30)
  .trimByPlane([0, -K / Math.hypot(K, 1), -1 / Math.hypot(K, 1)], -top / Math.hypot(K, 1))
  .trimByPlane([0, K / Math.hypot(K, 1), -1 / Math.hypot(K, 1)], -top / Math.hypot(K, 1));

// Gevelstelsel: s langs de muur van a naar b, d de diepte naar binnen, z omhoog.
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const wall = (a, b) => {
  const l = Math.hypot(...sub(b, a)), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  let n = [-t[1], t[0]];
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (n[0] * -mid[0] + n[1] * -mid[1] < 0) n = [-n[0], -n[1]]; // naar binnen (naar de nok)
  const at = (s, d, z) => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z];
  return { a, b, t, n, l, at };
};
const north = wall(NE, NW), south = wall(SE, SW), east = wall(SE1, NE), west = wall(SW1, NW);
// Blinde nis met spitse top (55°): venster of deur met rondboog.
const arch = (w, s, width, z0, z1, depth = 0.35) => {
  const r = width / 2, apex = 1.4 * r, p = [];
  for (const [u, z] of [[-r, z0], [r, z0], [r, z1 - apex], [0, z1], [-r, z1 - apex]]) for (const d of [-0.2, depth]) p.push(w.at(s + u, d, z));
  return hull(p);
};
// Blinde nis als ruit (oculus), plafond onder 50°.
const oculus = (w, s, width, zc, depth = 0.35) => {
  const r = width / 2, h = 1.2 * r, p = [];
  for (const [u, z] of [[0, zc - h], [r, zc], [0, zc + h], [-r, zc]]) for (const d of [-0.2, depth]) p.push(w.at(s + u, d, z));
  return hull(p);
};
// Rococo-cartouche van 1774 als reliëfplaat, 0,25 m voor de gevel, onderkant op 45°.
const cartouche = (w, s, width, z0, z1, proud = 0.25) => {
  const r = width / 2, p = [];
  for (const u of [-r, r]) p.push(w.at(s + u, 0.1, z0), w.at(s + u, 0.1, z1), w.at(s + u, -proud, z0 + proud), w.at(s + u, -proud, z1));
  return hull(p);
};

// Zaal onder het zadeldak; de afgeschuinde zuidhoeken laten de goot daar oplopen.
const hall = roofed(FOOT);

// Goot met kraag op de lange zijden: 0,3 m overstek, onderkant onder 45°, 0,15 m boeiboord.
const OV = 0.3;
const cornice = (w, sgn) => {
  const strip = [w.at(0, 0, 0), w.at(w.l, 0, 0), w.at(w.l, -OV, 0), w.at(0, -OV, 0)].map(([x, y]) => [x, y]);
  const ye = Math.max(...strip.map(([, y]) => sgn * y)); // buitenrand van het overstek
  const k = RIDGE - K * ye - ye - 0.15; // onderkant: z = k + |y|
  return roofed(strip).trimByPlane([0, -sgn / Math.SQRT2, 1 / Math.SQRT2], k / Math.SQRT2);
};
const cornices = [cornice(east, -1), cornice(west, 1)];

// Puntgevels steken 0,3 m boven het dak uit met een rollaag van 0,9 m; pinakel op de top.
const band = (w, depth = 0.9) => [w.at(0, 0, 0), w.at(w.l, 0, 0), w.at(w.l, depth, 0), w.at(0, depth, 0)].map(([x, y]) => [x, y]);
const ridgeS = (w) => -w.a[1] / w.t[1]; // s waar de muur de nok (y = 0) kruist
const pinnacle = (w, top) => {
  const s = ridgeS(w), p = [];
  for (const u of [-0.5, 0.5]) for (const d of [0, 0.9]) p.push(w.at(s + u, d, RIDGE - 1.5), w.at(s + u, d, top));
  return hull(p);
};
const gables = [roofed(band(north), RIDGE + 0.3), roofed(band(south), RIDGE + 0.3), pinnacle(north, 15.45), pinnacle(south, 15.3)];

// Hijsluiken met een zadeldakje net boven de goot, op beide dakvlakken.
const hatch = (sgn) => {
  const x = -3.4, p = [];
  for (const y of [2.0, 4.85]) for (const dx of [-0.6, 0.6]) p.push([x + dx, sgn * y, 6.8], [x + dx, sgn * y, 9.1]);
  for (const y of [2.0, 4.85]) p.push([x, sgn * y, 9.7]);
  return hull(p);
};

let solid = union([hall, ...cornices, ...gables, hatch(1), hatch(-1)]);

const sn = ridgeS(north), ss = ridgeS(south);
const cuts = [
  // Straatgevel: grote deur oost, kleinere deur west, twee hoge rondboogvensters, lobvenster en oculus.
  arch(north, 1.6, 1.8, 0.15, 3.7), arch(north, 9.3, 1.3, 0.15, 3.2),
  arch(north, sn - 1.7, 1.4, 2.5, 7.0), arch(north, sn + 1.7, 1.4, 2.5, 7.0),
  oculus(north, sn, 1.3, 8.6), oculus(north, sn, 0.9, 10.8),
  // Zuidgevel: twee rondboogvensters en twee oculi op de as.
  arch(south, ss - 2.2, 1.3, 2.6, 5.8), arch(south, ss + 2.2, 1.3, 2.6, 5.8),
  oculus(south, ss, 1.0, 7.9), oculus(south, ss, 0.9, 11.0),
  // Oostgevel: drie rondboogvensters (deels boven de buren uit); westgevel: één venster naast de pastorie.
  arch(east, 4.6, 2.0, 1.5, 6.2), arch(east, 10.7, 1.8, 3.4, 5.8), arch(east, 16.1, 1.6, 3.6, 5.7),
  arch(west, 2.3, 1.6, 2.0, 5.6),
];
solid = solid.subtract(union(cuts)).add(cartouche(north, sn, 1.5, 3.4, 5.9));

// Maaiveld: straat (noord), parkeerterrein (zuid) en langs beide lange zijden, 0,7 m buiten de muren.
const gp = [[11.9, -3], [11.5, 0], [11.0, 3], [-11.5, -3], [-11.6, 0], [-11.7, 3], [-4, -6.3], [3, -6.2], [9, -6.1], [-6, 5.8], [1, 5.9], [8, 6.0]];
if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Evangelisch-Lutherse kerk Leeuwarden', origin: O, xAxis: axis, groundOffsetMetres: -0.3, groundSamplePoints: gp,
    replacesBuildings: ['NL.IMBAG.Pand.0080100000358252'],
    description: 'Zaalkerk uit 1774 onder één zadeldak tussen buurpanden, met puntgevels en pinakels aan straat- en achterzijde, afgeschuinde zuidhoeken, hijsluiken en goten met kraag; oorsprong midden op de nok, X-as noord langs de nok naar de Nieuwe Oosterstraat.',
    realWorld: { groundNapM: NAP, eaveNapM: +(RIDGE - K * 5.35 + NAP).toFixed(2), ridgeNapM: RIDGE + NAP, pinnacleTopNapM: 15.45 + NAP, roofPitchDeg: +(Math.atan(K) * 180 / Math.PI).toFixed(1), lengthM: 22.2, widthM: 10.8 },
    sources: ['https://nl.wikipedia.org/wiki/Evangelisch-Lutherse_kerk_(Leeuwarden)', 'https://monumentenregister.cultureelerfgoed.nl/monumenten/24281', 'https://reliwiki.nl/index.php/Leeuwarden,_Nieuwe_Oosterstraat_28_-_Evangelisch-Lutherse_Kerk', 'https://commons.wikimedia.org/wiki/Category:Evangelisch-Lutherse_kerk,_Leeuwarden', 'https://www.wikidata.org/wiki/Q7478010', 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000358252', 'https://service.pdok.nl/rws/ahn/wcs/v1_0', 'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0'],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
