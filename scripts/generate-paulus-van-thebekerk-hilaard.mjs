// Paulus van Thebekerk Hilaard (Hijlaard): voormalige gereformeerde kerk uit 1888, sinds 2000
// Koptisch-orthodox. Zaalkerk met een topgevel naar de straat (hoekpilasters met pinakels,
// drie rondboogvensters en een deur met bovenlicht, een vierkante sokkel op de top), een
// afgewolfd achtereind, een lagere achtervleugel met zadeldak, een aanbouw met lessenaarsdak
// aan de oostzijde en een gemetselde schoorsteen op de westelijke achterhoek.
// Gebouwstelsel: x langs de nok van achter (zuid-zuidoost) naar de voorgevel (noord-noordwest),
// y 90 graden linksom (naar west-zuidwest, de kant van de pastorie), z = 0 op het maaiveld (NAP +0,55 m).
// Gebouwd met u = 0 op de voorgevel; aan het eind 15 m naar voren geschoven zodat de oorsprong
// op de nokas bij de aansluiting van zaal en achtervleugel ligt.
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'paulus-van-thebekerk-hilaard';
const B = -0.3;
// As uit de zijgevels in BAG/3D BAG (gelijk aan de nok); oorsprong 15 m achter het midden van de voorgevel.
const axis = [-0.2385, 0.9711], SHIFT = 15;
const FRONT = [176839.185, 575406.54];
const O = [+(FRONT[0] - SHIFT * axis[0]).toFixed(3), +(FRONT[1] - SHIFT * axis[1]).toFixed(3)];

// ---------- maten (BAG-contour, AHN dsm_05m; hoogtes boven maaiveld NAP +0,55) ----------
const HALF = 3.78;                 // halve zaalbreedte (gevels 7,56 m uit elkaar)
const RIDGE = 8.55, PITCH = 0.75;  // nok NAP +9,10, dakhelling 36,9 graden; goot op de gevel 5,72
const HIP_START = -15, HIP = 0.82; // nok houdt op 15 m achter de voorgevel; schild van 39 graden
const BACK = -20.5;                // achtergevel van de zaal (goot van het schild NAP +4,6)
const WING = { u0: -30.8, v0: -4.84, v1: 0.15, ridge: 5.53, eave: 3.45 }; // achtervleugel, nok NAP +6,08
const ANNEX = { u0: -23.3, u1: -14.92, v0: -8.35, split: -20.3, flat: 3.15 }; // oostaanbouw
const EAVE = RIDGE - PITCH * HALF;

const roofed = (poly, planes, z0 = B, z1 = 30) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const sides = (ridge, slope, mid = 0) => [[0, slope, ridge - slope * mid], [0, -slope, ridge + slope * mid]];

// ---------- zaal ----------
// Zadeldak tot 15 m achter de voorgevel, daarachter een schild dat tot NAP +4,6 zakt.
const hipPlane = [HIP, 0, RIDGE - HIP * HIP_START];
const hall = roofed(rect(BACK, -HALF, 0, HALF), [...sides(RIDGE, PITCH), hipPlane]);
// Gevelafdekking: de topgevel staat 0,25 m boven het dakvlak.
const coping = roofed(rect(-0.4, -HALF, 0, HALF), sides(RIDGE + 0.25, PITCH));
// Vierkante sokkel op de top (het kruis erop is te dun om te printen).
const pedestal = prism(rect(-0.9, -0.45, 0, 0.45), RIDGE - 0.6, RIDGE + 0.8);
// Hoekpilasters aan de voorgevel met pinakels (schacht en piramidekap) boven de goot.
const PIL = 0.9, PILTOP = EAVE + 0.9, PILAPEX = EAVE + 1.4;
const pilasters = [-1, 1].map((s) => {
  const v0 = s > 0 ? HALF - PIL + 0.15 : -HALF - 0.15, v1 = v0 + PIL, u0 = -PIL + 0.15, u1 = 0.15;
  const shaft = prism(rect(u0, v0, u1, v1), B, PILTOP);
  const cap = hull([[u0, v0, PILTOP - 0.01], [u1, v0, PILTOP - 0.01], [u1, v1, PILTOP - 0.01], [u0, v1, PILTOP - 0.01], [(u0 + u1) / 2, (v0 + v1) / 2, PILAPEX]]);
  return union([shaft, cap]);
});
// Lisenen tussen de vensters aan de vrije oostgevel (aan de westzijde staat de pastorie tegen de kerk).
const lisenen = [-4.3, -7.7, -11.1, -14.5].map((u) => prism(rect(u - 0.3, -HALF - 0.2, u + 0.3, -HALF + 0.1), B, EAVE - 0.2));

// ---------- achtervleugel en aanbouw ----------
const wingMid = (WING.v0 + WING.v1) / 2, wingSlope = (WING.ridge - WING.eave) / ((WING.v1 - WING.v0) / 2);
const wing = roofed(rect(WING.u0, WING.v0, HIP_START, WING.v1), sides(WING.ridge, wingSlope, wingMid));
// Oostaanbouw: lessenaarsdak (25 graden) naar het oosten, het zuidelijke deel plat op NAP +3,7.
const leanTo = [0, 0.42, 6.25];
const annexNorth = roofed(rect(ANNEX.split, ANNEX.v0, ANNEX.u1, -HALF + 0.05), [leanTo]);
const annexSouth = roofed(rect(ANNEX.u0, ANNEX.v0, ANNEX.split + 0.05, WING.v0 + 0.05), [leanTo], B, ANNEX.flat);
// Schoorsteen op de westelijke achterhoek van de zaal (AHN: NAP +9,3 over circa 1,8 m).
const chimney = union([
  prism(rect(-20.2, 3.2, -18.5, 5.0), B, 8.55),
  hull([[-20.3, 3.1, 8.55], [-18.4, 3.1, 8.55], [-18.4, 5.1, 8.55], [-20.3, 5.1, 8.55], [-20.3, 3.1, 8.75], [-18.4, 3.1, 8.75], [-18.4, 5.1, 8.75], [-20.3, 5.1, 8.75]]),
]);

let solid = union([hall, coping, pedestal, ...pilasters, ...lisenen, wing, annexNorth, annexSouth, chimney]);

// ---------- vensters en deuren als blinde nissen ----------
// p = punt op de gevel, n = buitennormaal, breedte w, van z0 tot een top op z1 (boog als spitse top van ~50 graden).
const niche = ([pu, pv], [nu, nv], w, z0, z1, depth = 0.35) => {
  const r = w / 2, t = [-nv, nu], pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [0.3, -depth]) pts.push([pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, b]);
  return hull(pts);
};
const cuts = [];
// Voorgevel: twee hoge rondboogvensters, het bovenvenster in de top en de deur met bovenlicht.
for (const v of [-2.3, 2.3]) cuts.push(niche([0, v], [1, 0], 1.2, 1.7, 5.1));
cuts.push(niche([0, 0], [1, 0], 1.05, 4.0, 6.9));
cuts.push(niche([0, 0], [1, 0], 1.4, 0, 3.1, 0.4));
// Oostgevel van de zaal: vier vensters tussen de lisenen; westgevel: één venster achter de pastorie.
for (const u of [-2.6, -6.0, -9.4, -12.8]) cuts.push(niche([u, -HALF], [0, -1], 1.1, 1.8, 4.9));
cuts.push(niche([-12.8, HALF], [0, 1], 1.1, 1.8, 4.9));
// Achtervleugel (geschat): vensters in de zijgevels en een deur in de achtergevel.
for (const u of [-23.6, -27.6]) cuts.push(niche([u, WING.v1], [0, 1], 1.0, 0.9, 2.6));
cuts.push(niche([-27.2, WING.v0], [0, -1], 1.0, 0.9, 2.6));
cuts.push(niche([WING.u0, wingMid], [-1, 0], 1.0, 0, 2.4, 0.4));
solid = solid.subtract(union(cuts)).translate([SHIFT, 0, 0]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Paulus van Thebekerk Hilaard', origin: O, xAxis: axis, groundOffsetMetres: -0.3,
    replacesBuildings: ['NL.IMBAG.Pand.0140100000162465'],
    description: 'Voormalige gereformeerde zaalkerk uit 1888 (nu Koptisch-orthodox) met topgevel, hoekpinakels, afgewolfd achtereind, achtervleugel, oostaanbouw en schoorsteen; oorsprong op de nokas 15 m achter de voorgevel, x naar de voorgevel (noord-noordwest).',
    realWorld: { groundNapM: 0.55, eaveNapM: 6.27, naveRidgeNapM: 9.1, pedestalTopNapM: 9.9, chimneyTopNapM: 9.3, wingRidgeNapM: 6.08, lengthM: 30.8, hallWidthM: 7.56, built: 1888 },
    sources: [
      'https://nl.wikipedia.org/wiki/Hilaard',
      'https://commons.wikimedia.org/wiki/File:Voormalige_Gereformeerde_Kerk_in_Hijlaard,_17-05-1991,_signatuur_61692.jpg',
      'https://commons.wikimedia.org/wiki/File:Hilaard,_Koptysk_Otterdokske_tsjerke.jpg',
      'https://commons.wikimedia.org/wiki/File:2022_Hillige_Marije-_en_Sint-Paulus_fan_Tebe-tsjerke_yn_Hilaard.jpg',
      'https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_en_Pastorie_te_Hilaard,_1920,_ca._archiefnr_2086.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000162465',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
