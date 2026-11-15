// Heilige-Kruisverheffingskerk in Cadier en Keer (Eijsden-Margraten, Limburg): bakstenen zaalkerk
// van Jean Huysmans (1957-1958) met een transeptarm (vroeger kinderkapel, nu dagkapel), naast de
// losstaande romaanse toren van de vorige kerk (12e eeuw, breuksteen met mergelen bovenbouw uit de
// 16e eeuw, ingesnoerde leien naaldspits; rijksmonument 34656). De kerk zelf is geen monument.
//
// Het dak is één zadeldak met de nok uit het midden: het westvlak (29,5 graden) loopt over de
// transeptarm door tot 3 m boven het maaiveld, het oostvlak (33,2 graden) daalt aan de pastoriezijde
// tot een lage oostmuur. Boven koor en transeptarm is het dak 'opengebroken': het westvlak loopt
// hoger door tot een koornok, met daarachter een korte lessenaar en een lichtbeuk met vensters naar
// het oosten boven het doorlopende oostvlak. Op de gebroken koorgevel staat een klokkenschacht
// (clocherarcade) met een open boog.
//
// Gebouwstelsel: x langs de nok naar het noorden (voorgevel met portaal), y naar het westen, z omhoog
// vanaf NAP +132,9 m. Oorsprong midden in het schip, 2,33 m oost van de nok. Maten uit de BAG-contouren
// (panden 0936100000005732 en 0936100000005734), de 3D BAG (LoD2.2) en het AHN (dsm_05m, dtm_05m);
// de dakvlakken zijn kleinste-kwadratenvlakken op het DSM. Zie
// models/heilige-kruisverheffingskerk-cadier-en-keer/README.md.
import { union, hull, prism, rect, circle, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'heilige-kruisverheffingskerk-cadier-en-keer';
const B = -0.3;
const O = [181933.0, 315365.0];
const axis = [0.12626, 0.992]; // 7,25 graden oost van noord (BAG-oostmuur; DSM-nok evenwijdig binnen 0,02 graden)

// Prisma op een veelhoek van B tot z, afgesneden door dakvlakken z = a x + b y + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([x, y]) => [x, y, z]);
// Blinde nis met een spitse (keperboog)bovenkant van 45 graden: breedte w, van z0 tot z1, diepte langs
// +y vóór de draaiing (angle in graden om z), geplaatst op (x, y).
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.5) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
// Nissen per gevelrichting; de nis begint 0,1 m buiten de muur en gaat 0,4 m erin.
const southN = (wx, y, w, z0, z1) => niche(wx - 0.1, y, w, z0, z1, -90); // gevel op kleinste x
const northN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90); // gevel op grootste x
const westN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180); // gevel op grootste y
const eastN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0); // gevel op kleinste y

// ---------- hoofdmaten (z boven NAP +132,9) ----------
const SOUTH = -17.35, NORTH = 16.85, EAST = -10.63, WEST = 8.48; // schip 34,2 x 19,1 m (BAG)
const TR = { x1: -7.14, y1: 20.75 }; // transeptarm aan de westkant van het koor, 10,2 x 12,3 m
const CLER = -4.25; // lichtbeuk boven het koor (AHN-sprong tussen y -4,5 en -4,0)
// Dakvlakken (DSM-fit, rms 3 cm): west z = 14,74 - 0,566 y (NAP +147,64 op y = 0), oost
// z = 11,88 + 0,655 y; nok van het schip op y = 2,33, NAP +146,31. Boven het koor: lessenaar naar
// het oosten z = 17,30 + 0,593 y, koornok op y = -2,2, NAP +148,9.
const W_ROOF = [0, -0.566, 14.74], E_ROOF = [0, 0.655, 11.88], S_ROOF = [0, 0.593, 17.3];
const roofW = (y) => W_ROOF[1] * y + W_ROOF[2];
const PORCH_TOP = 3.45; // tochtportaal NAP +136,35 (3D BAG)
const CLOCHER = { x0: SOUTH, x1: -16.2, y0: CLER, y1: -0.6, top: 20.1 }; // NAP +153,0 (AHN 152,5-153,1)
// Toren (BAG 4,47 x 4,31 m): muren tot NAP +147,25, lijst, uitgezwenkte voet van de spits en
// achtkante naald tot NAP +157,1.
const TW = { x0: 1.01, y0: 16.46, x1: 5.48, y1: 20.77, top: 14.35 };
const TC = [(TW.x0 + TW.x1) / 2, (TW.y0 + TW.y1) / 2];
const SPIRE = { cornice: 0.25, flare: 15.6, flareHalf: 1.6, broach: 16.4, R: 1.5, apex: 24.2 };

// ---------- kerk ----------
const parts = [];
// Schip ten noorden van de transeptarm: zadeldak met de nok uit het midden.
parts.push(roofed(rect(TR.x1 - 0.06, EAST, NORTH, WEST), [W_ROOF, E_ROOF]));
// Koor en transeptarm: het westvlak loopt door tot de koornok, daarachter de lessenaar tot de lichtbeuk.
parts.push(roofed(rect(SOUTH, CLER, TR.x1, TR.y1), [W_ROOF, S_ROOF]));
// Oostelijk deel van het koor (sacristie onder het dak): oostvlak tot tegen de lichtbeuk.
parts.push(roofed(rect(SOUTH, EAST, TR.x1, CLER + 0.05), [E_ROOF]));
// Tochtportaal met plat dak midden voor de noordgevel.
parts.push(prism(rect(NORTH - 0.05, 0.24, 19.24, 4.52), B, PORCH_TOP));
// Klokkenschacht op de koorgevel, tussen de lichtbeuk en de koornok, met een open spitsboog.
parts.push(prism(rect(CLOCHER.x0, CLOCHER.y0, CLOCHER.x1, CLOCHER.y1), B, CLOCHER.top));
let kerk = union(parts);

const cuts = [];
// Open boog in de klokkenschacht (1,25 m breed, NAP +149,8 tot +152,05), dwars door de schacht.
{
  const yc = (CLOCHER.y0 + CLOCHER.y1) / 2, r = 0.625;
  cuts.push(hull([CLOCHER.x0 - 0.2, CLOCHER.x1 + 0.2].flatMap((x) => [[yc - r, 16.9], [yc + r, 16.9], [yc + r, 18.4], [yc, 19.15], [yc - r, 18.4]].map(([y, z]) => [x, y, z]))));
}
// Westgevel van het schip: zeven hoge keperboogvensters tussen de spanten (travee 3,45 m).
const bays = [-5.5, -2.05, 1.4, 4.85, 8.3, 11.75, 15.2];
for (const x of bays) cuts.push(westN(x, WEST, 1.6, 1.0, 8.6));
// Oostgevel (pastoriezijde): lage keperboogvensters onder de goot op NAP +137,8.
for (const x of [...bays, -10.0, -14.5]) cuts.push(eastN(x, EAST, 1.2, 0.9, 3.6));
// Noordgevel: drie hoge keperboogvensters boven het portaal, de middelste hoger; portaaldeur.
cuts.push(northN(NORTH, 0.95, 0.9, 4.2, 10.6), northN(NORTH, 2.3, 0.9, 4.2, 11.2), northN(NORTH, 3.65, 0.9, 4.2, 10.6));
cuts.push(northN(19.24, 2.38, 2.4, -0.3, 2.7));
// Koorgevel: zes smalle vensters in de transeptarm die met het dak meelopen, drie in de sacristie.
for (const y of [9.8, 11.4, 13.0, 14.6, 16.2, 17.8]) cuts.push(southN(SOUTH, y, 0.9, 1.0, roofW(y) - 1.1));
for (const y of [-6.3, -7.85, -9.4]) cuts.push(southN(SOUTH, y, 0.9, 2.0, 4.4));
// Lichtbeuk boven het koor: vier vensters naar het oosten boven het oostvlak.
for (const x of [-15.0, -12.9, -10.8, -8.7]) cuts.push(eastN(x, CLER, 1.2, 9.6, 14.0));
// Noordgevel van de transeptarm (naar de toren): deur en twee vensters onder het dalende westvlak.
cuts.push(northN(TR.x1, 15.5, 1.4, -0.3, 2.7), northN(TR.x1, 11.0, 1.0, 1.2, 6.5), northN(TR.x1, 18.8, 0.9, 1.0, 2.9));
kerk = kerk.subtract(union(cuts));

// ---------- toren ----------
const tparts = [];
{
  const wall = rect(TW.x0, TW.y0, TW.x1, TW.y1);
  const c = SPIRE.cornice, cor = rect(TW.x0 - c, TW.y0 - c, TW.x1 + c, TW.y1 + c);
  tparts.push(prism(wall, B, TW.top));
  // Lijst met een onderkant van 45 graden.
  tparts.push(hull([...ring(wall, TW.top - 0.01), ...ring(cor, TW.top + c)]));
  // Uitgezwenkte vierkante voet van de spits en achtkante naald (ingesnoerde naaldspits).
  const h = SPIRE.flareHalf, sq = rect(TC[0] - h, TC[1] - h, TC[0] + h, TC[1] + h);
  const oct = circle(TC, SPIRE.R, 8, Math.PI / 8);
  tparts.push(hull([...ring(cor, TW.top + c - 0.01), ...ring(sq, SPIRE.flare)]));
  tparts.push(hull([...ring(sq, SPIRE.flare - 0.01), ...ring(oct, SPIRE.broach)]));
  tparts.push(hull([...ring(oct, SPIRE.broach - 0.01), [TC[0], TC[1], SPIRE.apex]]));
}
let toren = union(tparts);
const tcuts = [];
// Galmgaten (rondboog, hier spits) op alle vier zijden onder de lijst.
tcuts.push(westN(TC[0], TW.y1, 0.9, 11.6, 13.5), eastN(TC[0], TW.y0, 0.9, 11.6, 13.5));
tcuts.push(northN(TW.x1, TC[1], 0.9, 11.6, 13.5), southN(TW.x0, TC[1], 0.9, 11.6, 13.5));
// Ingang in de westzijde en raampartij in de oostzijde.
tcuts.push(westN(TC[0], TW.y1, 1.2, -0.3, 2.6), eastN(TC[0], TW.y0, 1.0, 2.8, 4.6));
toren = toren.subtract(union(tcuts));

if (process.argv.includes('--components')) for (const [n, s] of [['kerk', kerk], ['toren', toren]]) for (const c of s.decompose()) console.log(n, 'component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', kerk], ['building:toren', toren]],
  catalog: {
    name: 'Heilige-Kruisverheffingskerk Cadier en Keer',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[17.6, -6], [17.6, 7], [20.0, 2.4], [10, 9.3], [-3, 9.3], [-12, 21.5], [-6.4, 14], [-18.1, 15], [-18.1, 0], [-18.1, -8], [-12, -11.4], [6, -11.4]],
    replacesBuildings: ['NL.IMBAG.Pand.0936100000005732', 'NL.IMBAG.Pand.0936100000005734'],
    description:
      'Bakstenen zaalkerk van Jean Huysmans (1957-1958) met transeptarm en de losstaande romaanse toren (rijksmonument 34656); oorsprong midden in het schip op NAP +132,9 m, 2,33 m oost van de nok, x langs de nok naar het noorden (voorgevel), y naar het westen; zadeldak met de nok uit het midden, opengebroken koordak met lichtbeuk, klokkenschacht op de koorgevel, toren met ingesnoerde achtkante naaldspits.',
    realWorld: {
      groundNapM: 132.9,
      naveRidgeNapM: 146.31,
      choirRidgeNapM: 148.9,
      westEavesNapM: 142.84,
      eastEavesNapM: 137.8,
      transeptEavesNapM: 135.9,
      clocherTopNapM: 153.0,
      towerWallTopNapM: 147.25,
      towerSpireApexNapM: 157.1,
      lengthM: 34.2,
      naveWidthM: 19.1,
      transeptWidthM: 31.4,
      towerM: [4.47, 4.31],
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Heilige-Kruisverheffingskerk_(Cadier_en_Keer)',
      'https://www.kerkgebouwen-in-limburg.nl/view.jsp?content=511',
      'https://www.reliwiki.nl/index.php/Cadier_en_Keer,_Kerkstraat_86_-_Kruisverheffing',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/34656',
      'https://commons.wikimedia.org/wiki/Category:Heilige-Kruisverheffingskerk_(Cadier_en_Keer)',
      'https://www.openstreetmap.org/way/277125306',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005732',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005734',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});

// STL's op de andere schalen door de schaal-STL te herschalen.
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii');
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
