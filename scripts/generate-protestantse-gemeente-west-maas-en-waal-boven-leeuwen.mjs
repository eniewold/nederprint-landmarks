// Hervormde Kerk (Protestantse Kerk) Boven-Leeuwen, Waalbandijk 21, rijksmonument 38245.
// Achtkantige bakstenen zaalkerk uit 1753-1758 onder aan de Waalbandijk: plint, hoekpilasters,
// rondboogvensters, ingangspartij met pilasters en hoofdgestel op de noordzijde, achtzijdig
// pannendak (tentdak) van 54 graden met een houten lantaarn (gewijzigd bij de restauratie
// rond 1960), een dakkapel op het zuidoostvlak en aan de oostzijde een plat gedekte gang naar
// de consistoriekamer onder een schilddak met schoorsteen.
//
// Gebouwstelsel: oorsprong in het hart van de achthoek, +x loodrecht op het oostvlak (naar de
// consistorie), +y naar het noordvlak (ingang, naar de dijk); z = NAP - 7,10 m (maaiveld aan de
// zuid- en westzijde, de noordzijde ligt 0,7 m hoger tegen de dijk).
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'protestantse-gemeente-west-maas-en-waal-boven-leeuwen';
const B = -0.3; // onderkant
const NAP0 = 7.1; // NAP-hoogte van z = 0
const ORIGIN = [166289.69, 433253.16]; // hart van de BAG-achthoek (cirkelfit op de hoekpunten)
const ROT = 4.9; // graden: richting van de vlaknormaal van het oostvlak (BAG-zijden en DSM-dakvlakken)
const AXIS = [+Math.cos((ROT * Math.PI) / 180).toFixed(5), +Math.sin((ROT * Math.PI) / 180).toFixed(5)];

// ---------- maten (AHN dsm_05m / dtm_05m, BAG, foto's) ----------
const A = 6.8; // apothema van de achthoek (BAG: omgeschreven straal 7,36 m, zijde 5,63 m)
const PLINTH = 2.1; // bovenkant plint (foto's: ca. een kwart van de muurhoogte)
const PANEL_TOP = 7.6; // bovenkant van het muurveld tussen de hoekpilasters
const PILASTER = 0.7; // breedte van de hoekpilaster langs elk vlak
const RECESS = 0.25; // muurveld ligt terug achter plint en pilasters
const EAVE_A = 7.1; // apothema van de kroonlijst/dakvoet
const ROOF_SLOPE = 1.36; // tan(53,7°): acht DSM-vlakfits 52,6..54,6°
const roofZ = (s) => 15.48 - NAP0 + ROOF_SLOPE * (A - s); // dakvlak: NAP 15,48 op s = 6,8
const APEX = roofZ(0); // denkbeeldige top van het tentdak (onder de lantaarn)

const octagon = (a) => Array.from({ length: 8 }, (_, k) => {
  const r = a / Math.cos(Math.PI / 8), t = Math.PI / 8 + (k * Math.PI) / 4;
  return [r * Math.cos(t), r * Math.sin(t)];
});
const ring = (a, z) => octagon(a).map(([x, y]) => [x, y, z]);
// Onderdeel in het stelsel van vlak k (normaal k*45° vanaf +x): s naar buiten, t langs het vlak.
const onFace = (k, m) => m.rotate([0, 0, k * 45]);
const faceBox = (pts) => hull(pts.map(([s, t, z]) => [s, t, z]));
// Blinde rondboognis (of deur) in vlakstelsel: breedte w rond t0, van z0 tot top z1, voorvlak sFront.
const archNiche = (k, t0, w, z0, z1, sFront, depth = 0.3) => {
  const r = w / 2, spring = z1 - r, pts = [];
  for (let i = 0; i <= 8; i++) {
    const a = (Math.PI * i) / 8;
    for (const s of [sFront - depth, sFront + 1]) pts.push([s, t0 + r * Math.cos(a), spring + r * Math.sin(a)]);
  }
  for (const s of [sFront - depth, sFront + 1]) pts.push([s, t0 - r, z0], [s, t0 + r, z0]);
  return onFace(k, hull(pts));
};
// Rechthoekige vensternis met een afgeschuinde bovenkant (45°), in een wand met normaal n.
const rectNiche = (wallPoint, normal, t0, w, z0, z1, depth = 0.3) => {
  const [nx, ny] = normal, [tx, ty] = [-ny, nx], pts = [];
  for (const [d, top] of [[-depth, z1 - depth], [0, z1], [1, z1]]) for (const t of [t0 - w / 2, t0 + w / 2]) {
    const x = wallPoint[0] + nx * d + tx * t, y = wallPoint[1] + ny * d + ty * t;
    pts.push([x, y, z0], [x, y, top]);
  }
  return hull(pts);
};

// ---------- achthoek ----------
const body = prism(octagon(A), B, PANEL_TOP + 0.3);
const recessCuts = [];
const half = A * Math.tan(Math.PI / 8) - PILASTER; // halve breedte van het muurveld
for (let k = 0; k < 8; k++) {
  const pts = [];
  for (const t of [-half, half]) pts.push(
    [A - RECESS, t, PLINTH], [A + 1, t, PLINTH], [A - RECESS, t, PANEL_TOP], [A + 1, t, PANEL_TOP],
    [A, t, PANEL_TOP + RECESS], [A + 1, t, PANEL_TOP + RECESS]);
  recessCuts.push(onFace(k, faceBox(pts)));
}
// Kroonlijst met afgeschuinde onderkant en het achtzijdige tentdak.
const cornice = hull([...ring(A, PANEL_TOP - 0.2), ...ring(EAVE_A, PANEL_TOP + 0.1), ...ring(EAVE_A, roofZ(EAVE_A))]);
const roof = hull([...ring(EAVE_A, roofZ(EAVE_A) - 0.05), [0, 0, APEX]]);

// Ingangspartij op het noordvlak (k = 2): pilasters met hoofdgestel, rondboogdeur, waaiervenster erboven.
const N = 2, GROUND_N = 0.7; // maaiveld aan de noordzijde (NAP 7,8)
const portal = onFace(N, union([
  faceBox([[A - 0.4, -1.75, B], [A + 0.3, -1.75, B], [A - 0.4, 1.75, B], [A + 0.3, 1.75, B],
    [A - 0.4, -1.75, 5.6], [A + 0.3, -1.75, 5.6], [A - 0.4, 1.75, 5.6], [A + 0.3, 1.75, 5.6]]),
  faceBox([[A - 0.4, -1.75, 5.4], [A + 0.3, -1.75, 5.4], [A - 0.4, 1.75, 5.4], [A + 0.3, 1.75, 5.4],
    ...[-1.95, 1.95].flatMap((t) => [[A - 0.4, t, 5.6], [A + 0.5, t, 5.6], [A - 0.4, t, 6.1], [A + 0.5, t, 6.1]])]),
]));

// Lantaarn: gesloten voet met balustrade, open arcade (hier dicht en terugliggend), kroonlijst, klokvormige kap.
const lantern = union([
  prism(octagon(1.2), 15.0, 18.1),
  prism(octagon(0.95), 18.0, 19.9),
  hull([...ring(0.95, 19.65), ...ring(1.25, 19.95), ...ring(1.25, 20.2)]),
  hull([...ring(1.15, 20.2), ...ring(1.08, 20.55), ...ring(0.85, 20.9), ...ring(0.5, 21.2), [0, 0, 21.5]]),
]);

// Dakkapel op het zuidoostvlak (k = 7), oostelijk van het midden (luchtfoto en foto van het zuiden).
const dormer = onFace(7, faceBox([[4.4, 0.9, 9.3], [5.65, 0.9, 9.3], [4.4, 2.0, 9.3], [5.65, 2.0, 9.3],
  [4.4, 0.9, 11.2], [5.65, 0.9, 11.0], [4.4, 2.0, 11.2], [5.65, 2.0, 11.0]]));

// ---------- gang en consistoriekamer (oostzijde, BAG-contour) ----------
const LINK = { u0: 6.0, u1: 9.33, v0: -2.31, v1: 2.04, top: 10.5 - NAP0 };
const link = prism(rect(LINK.u0, LINK.v0, LINK.u1, LINK.v1), B, LINK.top);
const C = { u0: 9.29, u1: 13.62, v0: -3.06, v1: 2.86, eave: 11.0 - NAP0, ridge: 13.9 - NAP0, over: 0.25 };
const cWalls = prism(rect(C.u0, C.v0, C.u1, C.v1), B, C.eave - C.over);
const halfW = (C.u1 - C.u0) / 2 + C.over, uMid = (C.u0 + C.u1) / 2, rise = C.ridge - C.eave;
const cRoof = hull([
  ...rect(C.u0, C.v0, C.u1, C.v1).map(([x, y]) => [x, y, C.eave - C.over]),
  ...rect(C.u0 - C.over, C.v0 - C.over, C.u1 + C.over, C.v1 + C.over).map(([x, y]) => [x, y, C.eave]),
  [uMid, C.v0 - C.over + halfW, C.ridge], [uMid, C.v1 + C.over - halfW, C.ridge],
]);
const chimney = prism(rect(12.75, -1.35, 13.65, -0.45), C.eave - 1, 14.4 - NAP0);

// De muurvelden worden alleen uit de romp gespaard; kroonlijst, ingangspartij en gang komen erna.
let solid = union([body.subtract(union(recessCuts)), cornice, roof, portal, lantern, dormer, link, cWalls, cRoof, chimney]);

// ---------- nissen ----------
const cuts = [];
for (const k of [1, 3, 4, 5, 6, 7]) cuts.push(archNiche(k, 0, 1.8, 3.1, 7.1, A - RECESS)); // rondboogvensters (ZO blind)
cuts.push(archNiche(N, 0, 1.6, GROUND_N + 0.05, 4.2, A + 0.3, 0.35)); // deur in de ingangspartij
cuts.push(archNiche(N, 0, 1.8, 6.3, 7.2, A - RECESS)); // waaiervenster boven het hoofdgestel
cuts.push(rectNiche([8.1, LINK.v0], [0, -1], 0, 1.5, 1.1, 2.5)); // venster in de gang
cuts.push(rectNiche([11.6, C.v0], [0, -1], 0, 1.2, 1.4, 2.8)); // venster consistorie zuid
cuts.push(rectNiche([C.u1, -0.4 + 1.5], [1, 0], 0, 1.0, 1.2, 2.6)); // venster consistorie oost
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,8 m buiten de gevels (zeven achthoekvlakken, drie zijden van de consistorie).
const groundSamplePoints = [1, 2, 3, 4, 5, 6, 7].map((k) => [+(7.6 * Math.cos((k * Math.PI) / 4)).toFixed(2), +(7.6 * Math.sin((k * Math.PI) / 4)).toFixed(2)]);
groundSamplePoints.push([11.5, -3.86], [14.42, 0], [11.5, 3.66]);

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Hervormde Kerk Boven-Leeuwen', origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: -0.2, groundSamplePoints,
    replacesBuildings: ['NL.IMBAG.Pand.0668100000007121'],
    description: 'Achtkantige zaalkerk (1753-1758) met tentdak, lantaarn, ingangspartij op het noorden en consistorie met schilddak aan de oostzijde; oorsprong in het hart van de achthoek, x loodrecht op het oostvlak.',
    realWorld: { groundNapM: NAP0, eaveNapM: 15.48, roofPitchDeg: 53.7, lanternTopNapM: +(21.5 + NAP0).toFixed(2), octagonApothemM: A },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38245',
      'https://reliwiki.nl/index.php/Boven-Leeuwen,_Waalbandijk_21_-_Protestantse_Kerk',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Boven-Leeuwen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0668100000007121',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80); for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); } const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
