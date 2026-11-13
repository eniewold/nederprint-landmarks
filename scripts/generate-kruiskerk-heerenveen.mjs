// Kruiskerk, Heerenveen (Burgemeester Falkenaweg 12). Gereformeerde kerk uit
// 1921 van A. Nauta en C. Draaisma in gewapend beton, op een T-vormig plan
// zonder toren; sinds 2021 zorgwoningen met een nieuwe vleugel aan de
// zuidwestkant die in hetzelfde BAG-pand valt en daarom meegemodelleerd is.
//
// Gebouwstelsel: u langs de as van de korte voorarm en de lange achterarm
// (37,7 graden, naar het noordoosten), v langs het dwarsschip (127,7 graden,
// naar het noordwesten); oorsprong in de kruising van de nokken. Maten uit de
// 3D BAG (LoD2.2, AHN5) en het AHN-DSM, hoogtes boven maaiveld NAP +0,40 m.
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'kruiskerk-heerenveen';
const B = -0.3;
const O = [191237.5, 552239.2];
const axis = [0.79112, 0.61165];
const GROUND_NAP = 0.4;

// Dakvlakken: z <= a u + b v + c.
const roofed = (poly, planes, z = 30) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};

// Hoofdmaten (m boven maaiveld).
const RIDGE = 15.42; // nok van beide armen, NAP +15,82
const SLOPE = 1.05; // dakhelling 46 graden
const COPING = 0.35; // gevelrand boven het dakvlak (DSM: voorgevel NAP +16,2)
const NAVE_V = [-12.4, 13.0]; // dwarsschip: topgevels zuidoost en noordwest
const NAVE_U = 6.0; // halve breedte dwarsschip
const ARM_U = [-7.5, 12.7]; // voorgevel zuidwest, achtergevel noordoost
const ARM_V = [-6.05, 6.25]; // breedte voor- en achterarm, nok op v = 0,1
const ARM_MID = 0.1;

// Dwarsschip en de arm erdoor, elk een zadeldak met topgevels.
const nave = roofed(rect(-NAVE_U, NAVE_V[0], NAVE_U, NAVE_V[1]), [[SLOPE, 0, RIDGE], [-SLOPE, 0, RIDGE]]);
const armPlanes = (lift = 0) => [[0, SLOPE, RIDGE + lift - SLOPE * ARM_MID], [0, -SLOPE, RIDGE + lift + SLOPE * ARM_MID]];
const navePlanes = (lift = 0) => [[SLOPE, 0, RIDGE + lift], [-SLOPE, 0, RIDGE + lift]];
const arm = roofed(rect(ARM_U[0], ARM_V[0], ARM_U[1], ARM_V[1]), armPlanes());

// Gevelranden: de topgevels steken 0,35 m boven het dak uit.
const T = 0.5;
const copings = [
  roofed(rect(-NAVE_U, NAVE_V[0], NAVE_U, NAVE_V[0] + T), navePlanes(COPING)),
  roofed(rect(-NAVE_U, NAVE_V[1] - T, NAVE_U, NAVE_V[1]), navePlanes(COPING)),
  roofed(rect(ARM_U[0], ARM_V[0], ARM_U[0] + T, ARM_V[1]), armPlanes(COPING)),
  roofed(rect(ARM_U[1] - T, ARM_V[0], ARM_U[1], ARM_V[1]), armPlanes(COPING)),
];

// Hoeklisenen van de topgevels (1,35 m breed, 0,35 m voor beide gevels uit).
const P = 0.35;
const naveEave = RIDGE - SLOPE * NAVE_U;
const armEave = RIDGE - SLOPE * (ARM_V[1] - ARM_MID);
const lisenes = [];
for (const su of [-1, 1]) {
  const u0 = su * (NAVE_U + P), u1 = su * (NAVE_U - 1.0);
  lisenes.push(prism(rect(Math.min(u0, u1), NAVE_V[0] - P, Math.max(u0, u1), NAVE_V[0] + 1.0), B, naveEave + 0.3));
  lisenes.push(prism(rect(Math.min(u0, u1), NAVE_V[1] - 1.0, Math.max(u0, u1), NAVE_V[1] + P), B, naveEave + 0.3));
}
for (const [v0, v1] of [[ARM_V[0] - P, ARM_V[0] + 1.0], [ARM_V[1] - 1.0, ARM_V[1] + P]]) {
  lisenes.push(prism(rect(ARM_U[0] - P, v0, ARM_U[0] + 1.0, v1), B, armEave + 0.3));
  lisenes.push(prism(rect(ARM_U[1] - 1.0, v0, ARM_U[1] + P, v1), B, armEave + 0.3));
}

// Twee lage hoekbouwen met plat dak in de oksels van de achterarm (NAP +7,6).
const corners = [
  prism(rect(5.9, -9.16, 10.85, ARM_V[0] + 0.2), B, 7.2),
  prism(rect(5.9, ARM_V[1] - 0.2, 10.92, 9.69), B, 7.2),
];

// Consistorie tegen de achtergevel: zadeldak langs u, nok NAP +6,27, goot +4,1.
const annex = roofed(rect(ARM_U[1] - 0.2, -3.05, 19.0, 3.5), [[0, 0.66, 5.87 - 0.66 * 0.22], [0, -0.66, 5.87 + 0.66 * 0.22]]);

// Verbindingsbouw voor de voorgevel (plat, NAP +5,2), van 2021.
const link = prism(rect(-14.4, -9.25, -5.8, 9.25), B, 4.8);

// Zorgvleugel van 2021: drie lagen (NAP +10,1) op een rand van twee lagen
// (NAP +7,1), met een besloten tuin tussen vleugel en verbindingsbouw en een
// trappenhuis op het dak (NAP +10,9).
const garden = prism(rect(-19.5, -6.2, -14.2, 6.3), B - 1, 20);
const wingLow = prism(rect(-31.76, -26.61, -14.26, 23.17), B, 6.72);
const wingHigh = prism(rect(-29.6, -24.6, -16.4, 21.2), B, 9.72);
const stair = prism(rect(-22.3, -3.0, -19.5, 3.2), B, 10.53);
const wing = union([wingLow, wingHigh, stair]).subtract(garden);

let solid = union([nave, arm, ...copings, ...lisenes, ...corners, annex, link, wing]);

// Vensters als blinde nissen (0,4 m) met een top van 45 graden.
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.4) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-0.05, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
const cuts = [];
// Topgevels van het dwarsschip: groot rondboogvenster (6 m) boven drie
// venstergroepen op de begane grond.
for (const [y, a] of [[NAVE_V[0], 0], [NAVE_V[1], 180]]) {
  cuts.push(niche(0, y, 6.0, 5.8, 11.7, a));
  for (const x of [-3.4, 0, 3.4]) cuts.push(niche(x, y, 1.6, 1.0, 3.4, a));
}
// Voorgevel: roosvenster met lancetten (5 m) boven de verbindingsbouw.
cuts.push(niche(ARM_U[0], ARM_MID, 5.0, 6.2, 11.6, -90));
// Zijgevels van het dwarsschip buiten de hoekbouwen: twee lagen vensters.
for (const v of [-10.8, 11.2]) {
  for (const [x, a] of [[-NAVE_U, -90], [NAVE_U, 90]]) cuts.push(niche(x, v, 1.6, 4.4, 6.6, a), niche(x, v, 1.6, 1.0, 3.4, a));
}
// Hoekbouwen: drievoudig venster boven, deur met oculus en venster beneden.
for (const [y, a] of [[-9.16, 0], [9.69, 180]]) {
  cuts.push(niche(8.4, y, 2.8, 4.3, 6.5, a), niche(7.3, y, 1.2, 0.0, 2.9, a), niche(9.7, y, 1.2, 1.0, 3.2, a));
}
for (const v of [-7.6, 8.0]) cuts.push(niche(v < 0 ? 10.85 : 10.92, v, 1.8, 4.3, 6.4, 90), niche(v < 0 ? 10.85 : 10.92, v, 1.2, 0.0, 2.9, 90));
// Bovenvensters van de achterarm boven de hoekbouwen.
for (const [y, a] of [[ARM_V[0], 0], [ARM_V[1], 180]]) cuts.push(niche(8.4, y, 1.2, 7.6, 8.8, a, 0.35));
// Consistorie: vensters in de zijgevels.
for (const x of [14.4, 17.2]) cuts.push(niche(x, -3.05, 1.2, 0.9, 2.8, 0), niche(x, 3.5, 1.2, 0.9, 2.8, 180));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Kruiskerk Heerenveen',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    replacesBuildings: ['NL.IMBAG.Pand.0074100000350059'],
    description:
      'Oorsprong in de kruising van de nokken, X naar de achtergevel (noordoost); T-vormige betonkerk uit 1921 zonder toren met zadeldaken en topgevels, plus de verbindingsbouw en zorgvleugel van 2021 in hetzelfde BAG-pand.',
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: 15.82,
      gableTopNapM: 16.17,
      naveEaveNapM: +(GROUND_NAP + naveEave).toFixed(2),
      cornerBlocksNapM: 7.6,
      annexRidgeNapM: 6.27,
      linkRoofNapM: 5.2,
      wingRoofNapM: 10.12,
      wingRimNapM: 7.12,
      naveLengthM: 25.4,
      armLengthM: 20.2,
      armWidthM: 12.3,
      built: 1921,
      architect: 'A. Nauta en C. Draaisma',
    },
    sources: [
      'https://www.reliwiki.nl/index.php?title=Heerenveen,_Burgemeester_Falkenaweg_12_-_Kruiskerk_(1921_-_2012)',
      'https://nl.wikipedia.org/wiki/Kruiskerk_(Heerenveen)',
      'https://commons.wikimedia.org/wiki/Category:Kruiskerk,_Heerenveen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0074100000350059',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});

// 1:1000- en 1:100-STL uit de STL op de standaardschaal.
const i = process.argv.indexOf('--out');
const root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models');
const dir = path.join(root, slug);
const input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`));
const n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii');
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`);
const j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
