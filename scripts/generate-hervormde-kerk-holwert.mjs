// Hervormde kerk Holwert (Sint-Willibrorduskerk, Holwerd): T-vormige zaalkerk uit 1776-1778 op de
// terp, met een schip onder een zadeldak met een schild aan de westkant, een even brede en even hoge
// dwarsvleugel naar het zuiden met een topgevel (schoorsteen en oculus in de top), een witte
// kroonlijst rondom, hoekpilasters en hoge rondboogvensters. Tegen de zuidoosthoek van de vleugel
// staat de dertiende-eeuwse toren met kroonlijst en een hoge leien naaldspits uit 1729: een
// opgewipte vierkante voet, korte overgangen naar een achtkant en een slanke achtkante naald.
// Gebouwstelsel: u langs de nok van het schip naar het oosten (9,27 graden linksom van RD-oost),
// v 90 graden linksom (noordnoordwest), z = 0 op het maaiveld van de terp (NAP +4,45 m).
// Gebouwd met de oorsprong op RD 188920, 598435; aan het eind verschoven naar het kruispunt van
// de nokken (u 2,2, v 3,0).
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'hervormde-kerk-holwert';
// Vlakke onderkant 1,2 m onder het terpmaaiveld: de toren staat op de flank van de terp, waar het
// maaiveld tot NAP +3,6 zakt.
const B = -1.2;
const GROUND = 4.45;                              // NAP-maaiveld rond de kerk (AHN dtm_05m)
const DEG = 9.27, axis = [+Math.cos(DEG * Math.PI / 180).toFixed(5), +Math.sin(DEG * Math.PI / 180).toFixed(5)];
const BUILD = [188920, 598435], SHIFT = [2.2, 3.0];
const O = [
  +(BUILD[0] + SHIFT[0] * axis[0] - SHIFT[1] * axis[1]).toFixed(3),
  +(BUILD[1] + SHIFT[0] * axis[1] + SHIFT[1] * axis[0]).toFixed(3),
];

// ---------- maten (BAG/3D BAG-contour, AHN dsm_05m; hoogtes boven NAP +4,45) ----------
const NAVE = { u0: -19.34, v0: -3.04, v1: 9.03 };             // schip, nok op v = 3,0
const WING = { u0: -3.82, u1: 8.22, v0: -11.7 };              // dwarsvleugel tot de noordgevel van het schip
const EAVE = 14.9 - GROUND, RIDGE = 23.0 - GROUND;            // goot NAP +14,9, nok NAP +23,0
const HALF = 6.03, PITCH = (RIDGE - EAVE) / HALF;             // 53 graden
const HIP = 1.55;                                             // westschild, 57 graden
const RIDGE_V = 3.0, RIDGE_U = 2.2;
const OUT = 0.35;                                             // uitsprong van de kroonlijst
const CORNICE = EAVE - 1.4;                                   // onderkant kroonlijst (kraag van 45 graden)
const TOWER = { c: [11.75, -14.0], rot: 3, half: 4.15, cornice: 17.3, top: 22.9 - GROUND };
const SPIRE = { foot: 24.85 - GROUND, footHalf: 4.0, broach: 28.45 - GROUND, apothem: 3.6, apex: 54.6 - GROUND };

const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Dakvlakken als z = a u + b v + c.
const north = [0, -PITCH, RIDGE + PITCH * RIDGE_V];
const south = [0, PITCH, RIDGE - PITCH * RIDGE_V];
const west = [PITCH, 0, RIDGE - PITCH * RIDGE_U];
const east = [-PITCH, 0, RIDGE + PITCH * RIDGE_U];
const westHip = [HIP, 0, EAVE - HIP * NAVE.u0];
const raise = ([a, b, c], d) => [a, b, c + d];

// ---------- schip en dwarsvleugel ----------
const naveWalls = prism(rect(NAVE.u0, NAVE.v0, RIDGE_U, NAVE.v1), B, CORNICE + 0.5);
const wingWalls = prism(rect(WING.u0, WING.v0, WING.u1, NAVE.v1), B, CORNICE + 0.5);
// Kroonlijst: kraag van 45 graden vanaf de muur, dan de lijst tot net boven de goot.
const cornice = (u0, v0, u1, v1, o = [OUT, OUT, OUT, OUT]) => union([
  hull([[u0, v0, CORNICE], [u1, v0, CORNICE], [u1, v1, CORNICE], [u0, v1, CORNICE],
    [u0 - o[0], v0 - o[1], CORNICE + OUT], [u1 + o[2], v0 - o[1], CORNICE + OUT], [u1 + o[2], v1 + o[3], CORNICE + OUT], [u0 - o[0], v1 + o[3], CORNICE + OUT]]),
  prism(rect(u0 - o[0], v0 - o[1], u1 + o[2], v1 + o[3]), CORNICE + OUT, EAVE + 0.1),
]);
const naveCornice = cornice(NAVE.u0, NAVE.v0, RIDGE_U, NAVE.v1, [OUT, OUT, 0, OUT]);
const wingCornice = cornice(WING.u0, WING.v0 + 0.2, WING.u1, NAVE.v1, [OUT, 0, OUT, OUT]);
// Daken over de kroonlijst: schip met westschild, vleugel met noordschild gelijk aan het noordvlak
// van het schip (de noordoosthoek is zo een graat) en een topgevel op het zuiden.
const naveRoof = roofed(rect(NAVE.u0 - OUT, NAVE.v0 - OUT, RIDGE_U, NAVE.v1 + OUT), [north, south, westHip], EAVE - 0.6);
const wingRoof = roofed(rect(WING.u0 - OUT, WING.v0, WING.u1 + OUT, NAVE.v1 + OUT), [west, east, north], EAVE - 0.6);
// Topgevel 0,3 m boven het dakvlak, met teruggekeerde kroonlijst op de hoeken en een schoorsteen in de top.
const gable = roofed(rect(WING.u0, WING.v0, WING.u1, WING.v0 + 0.6), [raise(west, 0.3), raise(east, 0.3)], EAVE - 0.6);
const gableReturns = [[WING.u0, WING.u0 + 1.6], [WING.u1 - 1.6, WING.u1]].map(([a, b]) => cornice(a, WING.v0, b, WING.v0 + 0.5, [a === WING.u0 ? OUT : 0, OUT, b === WING.u1 ? OUT : 0, 0]));
const gableChimney = prism(rect(RIDGE_U - 0.5, WING.v0 + 0.05, RIDGE_U + 0.5, WING.v0 + 1.0), RIDGE - 1.5, RIDGE + 1.4);
// Schoorstenen op de nok van het schip (AHN: NAP +24,1 bij de aanzet van het schild).
const ridgeChimneys = [-13.9, -8.6].map((u) => prism(rect(u - 0.5, RIDGE_V - 0.5, u + 0.5, RIDGE_V + 0.5), RIDGE - 1, RIDGE + 1.1));

// Hoekpilasters (dubbel op de hoeken) en een liseen tussen de twee traveeën van het schip.
const pil = (u0, v0, u1, v1) => prism(rect(u0, v0, u1, v1), B, CORNICE + 0.05);
const P = 0.3, PW = 1.0;
const pilasters = [
  // westgevel schip
  pil(NAVE.u0 - P, NAVE.v0 - P, NAVE.u0 + PW, NAVE.v0 + PW), pil(NAVE.u0 - P, NAVE.v1 - PW, NAVE.u0 + PW, NAVE.v1 + P),
  // binnenhoek schip/vleugel (zuidzijde) en de noordoosthoek
  pil(WING.u0 - PW, NAVE.v0 - P, WING.u0 + 0.01, NAVE.v0 + 0.01), pil(WING.u0 - P, NAVE.v0 - PW, WING.u0 + 0.01, NAVE.v0 + 0.01),
  pil(WING.u1 - PW, NAVE.v1 - PW, WING.u1 + P, NAVE.v1 + P),
  // hoeken van de topgevel
  pil(WING.u0 - P, WING.v0 - P, WING.u0 + PW, WING.v0 + PW),
  // lisenen midden op de lange gevels van het schip
  ...[NAVE.v0 - 0.25, NAVE.v1].map((v) => pil(-11.6, v, -10.9, v + 0.25)),
];

// ---------- toren ----------
const tLocal = [];
const T = TOWER.half;
tLocal.push(prism(rect(-T, -T, T, T), B, TOWER.cornice));
tLocal.push(hull([[-T, -T, TOWER.cornice], [T, -T, TOWER.cornice], [T, T, TOWER.cornice], [-T, T, TOWER.cornice],
  [-T - OUT, -T - OUT, TOWER.cornice + OUT], [T + OUT, -T - OUT, TOWER.cornice + OUT], [T + OUT, T + OUT, TOWER.cornice + OUT], [-T - OUT, T + OUT, TOWER.cornice + OUT]]));
tLocal.push(prism(rect(-T - OUT, -T - OUT, T + OUT, T + OUT), TOWER.cornice + OUT, TOWER.top));
// Spits: opgewipte vierkante voet op de kroonlijst, korte overgang naar een achtkant, achtkante naald.
const sq = (h, z) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]];
const oct = (a, z) => { const R = a / Math.cos(Math.PI / 8); return Array.from({ length: 8 }, (_, k) => [R * Math.cos(Math.PI / 8 + k * Math.PI / 4), R * Math.sin(Math.PI / 8 + k * Math.PI / 4), z]); };
tLocal.push(hull([...sq(T + OUT, TOWER.top - 0.01), ...sq(SPIRE.footHalf, SPIRE.foot)]));
tLocal.push(hull([...sq(SPIRE.footHalf, SPIRE.foot - 0.01), ...oct(SPIRE.apothem, SPIRE.broach)]));
tLocal.push(hull([...oct(SPIRE.apothem, SPIRE.broach - 0.01), [0, 0, SPIRE.apex]]));
let tower = union(tLocal);

// ---------- vensters en deuren als blinde nissen ----------
// p = punt op de gevel, n = buitennormaal, breedte w, van z0 tot een spitse top op z1.
const niche = ([pu, pv], [nu, nv], w, z0, z1, depth = 0.35) => {
  const r = w / 2, t = [-nv, nu], pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [0.4, -depth]) pts.push([pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, b]);
  return hull(pts);
};
const cuts = [];
// Schip: zuidgevel venster boven de deur (westtravee) en een hoog venster (oosttravee); noordgevel
// twee vensters; westgevel een blind venster.
cuts.push(niche([-15.3, NAVE.v0], [0, -1], 1.9, 4.4, 8.0), niche([-15.3, NAVE.v0], [0, -1], 1.4, 0, 3.2, 0.4));
cuts.push(niche([-7.4, NAVE.v0], [0, -1], 1.9, 2.4, 7.8));
for (const u of [-15.3, -7.4]) cuts.push(niche([u, NAVE.v1], [0, 1], 1.9, 2.4, 7.8));
cuts.push(niche([NAVE.u0, RIDGE_V], [-1, 0], 1.9, 2.4, 7.8));
// Vleugel: westgevel één venster, noordgevel twee, oostgevel twee; topgevel een hoog venster boven
// de deur en een oculus in de top.
cuts.push(niche([WING.u0, -7.4], [-1, 0], 1.9, 2.4, 7.8));
for (const u of [-0.9, 5.1]) cuts.push(niche([u, NAVE.v1], [0, 1], 1.9, 2.4, 7.8));
for (const v of [-5.6, 3.4]) cuts.push(niche([WING.u1, v], [1, 0], 1.9, 2.4, 7.8));
cuts.push(niche([RIDGE_U, WING.v0], [0, -1], 1.5, 3.6, 9.2), niche([RIDGE_U, WING.v0], [0, -1], 1.4, 0, 3.0, 0.4));
cuts.push(niche([RIDGE_U, WING.v0], [0, -1], 0.9, 12.6, 13.6, 0.3));
// Toren: galmgaten in de klokverdieping (twee op zuid en oost, één op west en noord), deur in de westgevel.
const towerCuts = [];
for (const s of [-1.6, 1.6]) towerCuts.push(niche([s, -T], [0, -1], 1.1, 13.0, 15.9), niche([T, s], [1, 0], 1.1, 13.0, 15.9));
towerCuts.push(niche([-T, 0], [-1, 0], 1.1, 13.0, 15.9), niche([0, T], [0, 1], 1.1, 13.0, 15.9));
towerCuts.push(niche([-T, 0], [-1, 0], 1.3, 0, 2.8, 0.4));
tower = tower.subtract(union(towerCuts)).rotate([0, 0, TOWER.rot]).translate([TOWER.c[0], TOWER.c[1], 0]);

let solid = union([naveWalls, wingWalls, naveCornice, wingCornice, naveRoof, wingRoof, gable, ...gableReturns, gableChimney, ...ridgeChimneys, ...pilasters]);
solid = union([solid.subtract(union(cuts)), tower]).translate([-SHIFT[0], -SHIFT[1], 0]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten ten westen, noorden en oosten van de kerk op de terp (AHN NAP +4,35..4,6), niet op de zuidflank naar de toren.
const groundSamplePoints = [[-21, 3], [-15, 10.5], [-5, 10.5], [5, 10.5], [9.7, 0]].map(([u, v]) => [+(u - SHIFT[0]).toFixed(2), +(v - SHIFT[1]).toFixed(2)]);

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Hervormde kerk Holwert', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    groundSamplePoints, groundHeight: +(GROUND + 43.7).toFixed(2),
    replacesBuildings: ['NL.IMBAG.Pand.0058100000201254'],
    description: 'Sint-Willibrorduskerk (1776-1778): T-vormige zaalkerk met westschild, dwarsvleugel met topgevel, kroonlijst en pilasters, en de dertiende-eeuwse toren met achtkante naaldspits (1729); oorsprong op het kruispunt van de nokken, x langs de nok van het schip naar het oosten.',
    realWorld: { groundNapM: GROUND, eaveNapM: 14.9, ridgeNapM: 23.0, towerCorniceNapM: 22.9, spireApexNapM: 54.6, widthM: 12.05, naveLengthM: 27.6, wingLengthM: 20.7, towerM: 8.3, built: 1778, towerBuilt: '13e eeuw, spits 1729' },
    sources: [
      'https://reliwiki.nl/index.php/Holwerd,_Kerkstraat_11_-_Sint_Willibrorduskerk',
      'https://nl.wikipedia.org/wiki/Holwerd',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38706',
      'https://commons.wikimedia.org/wiki/File:Exterieur_zuidwestzijde_-_Holwerd_-_20114224_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Westzijde_toren_-_Holwerd_-_20114216_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Noordzijde_toren_-_Holwerd_-_20114213_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Aanzicht_exterieur_-_Holwerd_-_20114206_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Holwert,_Tsjerkestrjitte.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000201254',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
