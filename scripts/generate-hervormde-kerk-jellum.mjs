// Hervormde kerk Jellum (Theaterkerk Mammemahuis, Hegedyk 15): bakstenen zaalkerk uit 1895, gebouwd
// nadat de oude kerk in 1893 door blikseminslag afbrandde. Schip van vijf traveeën onder een zadeldak
// van 47 graden met lisenen tussen de traveeën, hoge rondboogvensters en een witte gootlijst; aan de
// oostkant een vijfzijdige sluiting onder een schilddak met evenveel dakvlakken. Tegen de westgevel een
// smalle toren in drie geledingen (deur, uurwerk, galmgaten in paren) met een overstekende kroonlijst
// en een achtkante leien naaldspits met een uitgezwenkte voet.
// Gebouwstelsel: u langs de nok naar het oosten (3,08 graden linksom van RD-oost), v 90 graden linksom
// (noorden), z = 0 op het maaiveld van het kerkhof (NAP +2,30). Oorsprong midden tussen de langsmuren,
// 5,56 m oostelijk van de westgevel van het schip.
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'hervormde-kerk-jellum';
const B = -0.6;                                   // vlakke onderkant; het kerkhof zakt naar het oosten tot NAP +1,97
const GROUND = 2.3;                               // NAP-maaiveld rond de kerk (AHN dtm_05m, noord/zuid/west)
const DEG = 3.08, axis = [+Math.cos(DEG * Math.PI / 180).toFixed(5), +Math.sin(DEG * Math.PI / 180).toFixed(5)];
const O = [178839.967, 575174.613];

// ---------- maten (BAG-contour, AHN dsm_05m; hoogtes boven NAP +2,30) ----------
const W = 3.78;                                   // halve breedte van het schip (BAG 7,57 m)
const NAVE = { u0: -5.56, u1: 10.3 };             // westgevel en aanzet van de sluiting
const EAVE = 7.6 - GROUND;                        // dakvlak op de muurlijn NAP +7,60
const PITCH = 1.075;                              // 47 graden (AHN: zuid 1,082, noord 1,069; nok NAP +11,66)
const OUT = 0.25;                                 // uitsprong van de gootlijst
const CORNICE = EAVE - 0.75;                      // onderkant van de gootlijst (kraag van 45 graden)
const BAYS = 5, BAY = (NAVE.u1 - NAVE.u0) / BAYS;
const TOWER = { u0: -9.49, u1: -5.56, v0: -2.18, v1: 2.15, cornice: 15.7 - GROUND, out: 0.35 };
const SPIRE = { foot: 1.75, waist: 1.2, waistZ: 17.6 - GROUND, apex: 25.0 - GROUND };

// Sluiting: de vijf muurvlakken uit de BAG-contour (afgeschuinde hoekjes van 0,4 m weggelaten),
// gespiegeld om de as: het lange vlak onder 16 graden, het schuine vlak onder 60 graden en het oostvlak.
const lineHit = ([p1, p2], [p3, p4]) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]];
  const den = d1[0] * d2[1] - d1[1] * d2[0], t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den;
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
};
const LONG = [[NAVE.u1, W], [12.72, 3.07]], DIAG = [[12.99, 2.79], [13.98, 1.29]], EAST = [[14.075, 0], [14.075, 1]];
const A1 = lineHit(LONG, DIAG), A2 = lineHit(DIAG, EAST);
// Kerkcontour tegen de klok in, beginnend bij de noordwesthoek; rand 0 is de westgevel (topgevel).
const CHURCH = [
  [NAVE.u0, W], [NAVE.u0, -W], [NAVE.u1, -W], [A1[0], -A1[1]], [A2[0], -A2[1]], A2, A1, [NAVE.u1, W],
];
const edges = CHURCH.map((p, k) => [p, CHURCH[(k + 1) % CHURCH.length]]);
const inward = ([p, q]) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / d, (q[0] - p[0]) / d]; };
// Dakvlak per muurvlak: z = EAVE + PITCH * afstand naar binnen, behalve boven de westgevel.
const planes = edges.slice(1).map((e) => {
  const n = inward(e), p = e[0];
  return [PITCH * n[0], PITCH * n[1], EAVE - PITCH * (n[0] * p[0] + n[1] * p[1])];
});
const roofed = (poly, pl, z0 = B, z1 = 40) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of pl) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Convexe contour per rand naar buiten verschoven (d per rand).
const offset = (poly, d) => {
  const lines = poly.map((p, k) => {
    const q = poly[(k + 1) % poly.length], n = inward([p, q]), s = typeof d === 'number' ? d : d[k];
    return [[p[0] - n[0] * s, p[1] - n[1] * s], [q[0] - n[0] * s, q[1] - n[1] * s]];
  });
  return lines.map((l, k) => lineHit(lines[(k + poly.length - 1) % poly.length], l));
};
const ring = (poly, z) => poly.map(([u, v]) => [u, v, z]);

// ---------- schip en sluiting ----------
const body = roofed(CHURCH, planes);
// Gootlijst rondom behalve langs de westgevel: kraag van 45 graden, dan de lijst tot net boven de goot.
const corniceOut = offset(CHURCH, CHURCH.map((_, k) => (k === 0 ? 0 : OUT)));
const cornice = union([
  hull([...ring(CHURCH, CORNICE), ...ring(corniceOut, CORNICE + OUT)]),
  prism(corniceOut, CORNICE + OUT, EAVE + 0.05),
]);
// Gemetselde plint van 0,15 m met een schuine bovenkant.
const plinth = hull([...ring(offset(CHURCH, 0.15), B), ...ring(offset(CHURCH, 0.15), 0.55), ...ring(CHURCH, 0.7)]);
// Lisenen tussen de traveeën en op de hoeken van schip en sluiting.
const P = 0.25, PW = 0.6;
const lisenen = [];
for (let k = 0; k <= BAYS; k++) {
  const u = NAVE.u0 + k * BAY, a = Math.max(NAVE.u0, u - PW / 2), b = u + (k === 0 ? PW : PW / 2);
  lisenen.push(prism(rect(a, W - 0.01, b, W + P), B, CORNICE + 0.05), prism(rect(a, -W - P, b, -W + 0.01), B, CORNICE + 0.05));
}
// Hoeklisenen van de sluiting: een strook van 0,6 m op elk knikpunt, loodrecht op de bissectrice.
for (const [x, y] of [A1, A2, [A1[0], -A1[1]], [A2[0], -A2[1]]]) {
  const k = CHURCH.findIndex(([a, b]) => Math.abs(a - x) < 1e-9 && Math.abs(b - y) < 1e-9);
  const n1 = inward(edges[(k + CHURCH.length - 1) % CHURCH.length]), n2 = inward(edges[k]);
  const m = [-(n1[0] + n2[0]), -(n1[1] + n2[1])], ml = Math.hypot(...m), o = [m[0] / ml, m[1] / ml], t = [-o[1], o[0]];
  const pts = [];
  for (const s of [-PW / 2, PW / 2]) for (const d of [-0.3, P]) pts.push([x + t[0] * s + o[0] * d, y + t[1] * s + o[1] * d]);
  lisenen.push(prism([pts[0], pts[1], pts[3], pts[2]], B, CORNICE + 0.05));
}
// Dubbele schoorsteenpijp op het zuidelijke dakvlak bij de nok (foto's, AHN-piek bij u 6).
const chimney = prism(rect(5.55, -0.95, 6.45, -0.05), EAVE + 2, 12.2 - GROUND);

// ---------- toren ----------
const T = TOWER, TC = T.cornice - 0.6, TO = T.out;
const tRect = rect(T.u0, T.v0, T.u1 + 0.2, T.v1), tOut = rect(T.u0 - TO, T.v0 - TO, T.u1 + TO, T.v1 + TO);
const tower = [
  prism(tRect, B, TC),
  hull([...ring(rect(T.u0, T.v0, T.u1, T.v1), TC), ...ring(tOut, TC + TO)]),
  prism(tOut, TC + TO, T.cornice),
];
const tc = [(T.u0 + T.u1) / 2, (T.v0 + T.v1) / 2];
const oct = (a, z) => { const R = a / Math.cos(Math.PI / 8); return Array.from({ length: 8 }, (_, k) => [tc[0] + R * Math.cos(Math.PI / 8 + k * Math.PI / 4), tc[1] + R * Math.sin(Math.PI / 8 + k * Math.PI / 4), z]); };
// Achtkante naald met een uitgezwenkte voet (AHN: 4 m stijging per m inval onderaan, 6,2 m bovenin).
tower.push(hull([...oct(SPIRE.foot, T.cornice - 0.01), ...oct(SPIRE.waist, SPIRE.waistZ)]));
tower.push(hull([...oct(SPIRE.waist, SPIRE.waistZ - 0.01), [tc[0], tc[1], SPIRE.apex]]));

// ---------- vensters, deuren, galmgaten en uurwerk als blinde nissen ----------
// p = punt op de gevel, n = buitennormaal, breedte w, van z0 tot een spitse top op z1.
const niche = ([pu, pv], [nu, nv], w, z0, z1, depth = 0.35) => {
  const r = w / 2, t = [-nv, nu], pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [0.4, -depth]) pts.push([pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, b]);
  return hull(pts);
};
const disc = ([pu, pv], [nu, nv], d, z, depth = 0.3) => {
  const t = [-nv, nu], pts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * 2 * Math.PI + Math.PI / 8, x = Math.cos(a) * d / 2, y = Math.sin(a) * d / 2;
    for (const e of [0.4, -depth]) pts.push([pu + t[0] * x + nu * e, pv + t[1] * x + nv * e, z + y]);
  }
  return hull(pts);
};
const cuts = [];
const WIN = { w: 1.3, z0: 1.6, z1: 4.3 };
// Langsgevels: eerste travee een kleine bovenlicht (zuid met deur eronder), dan vier hoge vensters.
for (const s of [-1, 1]) {
  const u1 = NAVE.u0 + BAY / 2;
  cuts.push(niche([u1, s * W], [0, s], 0.8, 3.1, 4.3));
  for (let k = 1; k < BAYS; k++) cuts.push(niche([NAVE.u0 + (k + 0.5) * BAY, s * W], [0, s], WIN.w, WIN.z0, WIN.z1));
}
cuts.push(niche([NAVE.u0 + BAY / 2, -W], [0, -1], 1.2, 0, 2.6, 0.4));
// Sluiting: een hoog venster midden in elk lang vlak van 16 graden.
for (const s of [-1, 1]) {
  const a = [NAVE.u1, s * W], b = [A1[0], s * A1[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const n = inward(s > 0 ? [b, a] : [a, b]);
  cuts.push(niche(m, [-n[0], -n[1]], WIN.w, WIN.z0, WIN.z1));
}
// Toren: deur in de westgevel, uurwerk op west, zuid en noord, galmgaten in paren op elke zijde.
const tCuts = [];
tCuts.push(niche([T.u0, tc[1]], [-1, 0], 1.2, 0, 2.7, 0.4));
for (const [p, n] of [[[T.u0, tc[1]], [-1, 0]], [[tc[0], T.v0], [0, -1]], [[tc[0], T.v1], [0, 1]]]) tCuts.push(disc(p, n, 1.0, 8.6));
for (const s of [-0.62, 0.62]) {
  tCuts.push(niche([T.u0, tc[1] + s], [-1, 0], 0.7, 10.2, 12.3), niche([T.u1, tc[1] + s], [1, 0], 0.7, 10.2, 12.3));
  tCuts.push(niche([tc[0] + s, T.v0], [0, -1], 0.7, 10.2, 12.3), niche([tc[0] + s, T.v1], [0, 1], 0.7, 10.2, 12.3));
}
// Het oostelijke galmgatenpaar ligt boven de nok van het schip (nok 9,36 m, galmgaten vanaf 10,2 m).

let solid = union([body, cornice, plinth, ...lisenen, chimney]).subtract(union(cuts));
solid = union([solid, union(tower).subtract(union(tCuts))]);
if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten op het kerkhof ten noorden, zuiden en westen van de kerk (AHN NAP +2,1..2,4), niet
// aan de oostkant waar het kerkhof naar NAP +1,9 zakt.
const groundSamplePoints = [[-11.5, 0], [-3, 5.5], [6, 5.5], [-3, -5.5], [6, -5.5], [12, 5], [12, -5]];

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Hervormde kerk Jellum', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    groundSamplePoints, groundHeight: +(GROUND + 43.7).toFixed(2),
    replacesBuildings: ['NL.IMBAG.Pand.0140100000165220'],
    description: 'Zaalkerk uit 1895 (nu Theaterkerk Mammemahuis) met vijfzijdige sluiting onder een schilddak, lisenen, gootlijst en rondboogvensters, en een westtoren met galmgaten, uurwerk en achtkante naaldspits; oorsprong midden tussen de langsmuren, x langs de nok naar het oosten.',
    realWorld: { groundNapM: GROUND, eaveNapM: 7.6, ridgeNapM: 11.66, roofPitchDeg: 47, towerCorniceNapM: 15.7, spireApexNapM: 25.0, widthM: 7.57, lengthM: 23.6, towerM: [3.93, 4.33], built: 1895 },
    sources: [
      'https://reliwiki.nl/index.php/Jellum,_Hegedijk_15_-_Protestantse_Kerk_(1895_-_2022)',
      'https://nl.wikipedia.org/wiki/Kerk_van_Jellum',
      'https://commons.wikimedia.org/wiki/File:20190419_kerk_van_Jellum2.jpg',
      'https://commons.wikimedia.org/wiki/File:20190419_kerk_van_Jellum3.jpg',
      'https://commons.wikimedia.org/wiki/File:2022_Jellum,_tsjerke.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_-_Jellum_-_20120805_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000165220',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
