// Koepelkerk (Heilig Hart van Jezuskerk), Maastricht-Wyckerpoort.
// Centraalbouw van Alphons Boosten en Jos Ritzen (1921-1923, uitbreidingen 1929-1953):
// achthoekige trommel met een koperen koepel, een teruggezette bovenband met pijlers,
// en een krans van platte bouwvolumes: twee hoge blokken voor de nooit gebouwde torens
// (noord en west), het ingangsportaal op de diagonaal ertussen, het priesterkoor (zuid),
// twee schuine blokken naast het koor met veelhoekige kapellen in de hoeken, en lage
// aanbouwen rondom.
//
// Gebouwstelsel: u langs de gevels (18,6 graden linksom van RD-oost), v haaks erop;
// oorsprong in het hart van de koepel (AHN-DSM), z = 0 op NAP +47,8 m (laagste maaiveld
// rond de kerk). Alle maten uit BAG-pand 0935100000026987, AHN4 dsm_05m/dtm_05m en de
// 3D BAG; gevelreliëf (vensters, pijlers, deuren) uit foto's op Wikimedia Commons.
import { Manifold, union, prism, rect, hull, dome, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'heilig-hart-van-jezuskerk-maastricht';
const B = -0.3;
const ANGLE = 18.6;
const O = [177562.70, 317545.85];
const axis = [+Math.cos((ANGLE * Math.PI) / 180).toFixed(5), +Math.sin((ANGLE * Math.PI) / 180).toFixed(5)];
const GROUND_NAP = 47.8;

// ---------- hoogtes (m boven z = 0) ----------
const DRUM_AP = 17.1; // apothema van de achthoekige trommel
const DRUM_TOP = 20.2; // NAP 68,0
const BAND_AP = 16.0; // teruggezette bovenband
const BAND_TOP = 23.2; // NAP 71,0
const PIER_TOP = 22.6;
const DOME_R = 18.0; // bolkap, top NAP 80,2
const DOME_TOP = 32.4;
const TOWER_N = 16.5; // torenstompen noord en west, NAP 64,3
const TOWER_W = 16.6;
const CHOIR = 19.5; // priesterkoor, NAP 67,3
const DIAG = 20.0; // schuine blokken naast het koor
const CHAPEL = 7.4; // veelhoekige kapellen, NAP 55,2
const PORTAL = 7.2; // ingangsportaal noordwest, NAP 55,0
const WINGS = 4.1; // lage vleugels naast het portaal, NAP 51,9
const ANNEX = 2.8; // lage aanbouw zuidwest, NAP 50,6
const SOUTH = 4.8; // strook achter het koor, NAP 52,6
const HOUSE = 6.2; // aanbouw zuid, NAP 54,0
const EAST = 10.1; // smalle aanbouw oost, NAP 57,9
const NE_LOW = 7.2; // noordoostvleugel, NAP 55,0
const NE_HIGH = 10.2; // verspringend volume bij de zij-ingang, NAP 58,0

// ---------- vlakke hulpen ----------
const deg = Math.PI / 180;
// Rechthoek in een stelsel dat theta graden gedraaid is: p langs de richting theta, q haaks erop.
const frameRect = (theta, p0, p1, q0, q1) => {
  const c = Math.cos(theta * deg), s = Math.sin(theta * deg);
  return [[p0, q0], [p1, q0], [p1, q1], [p0, q1]].map(([p, q]) => [p * c - q * s, p * s + q * c]);
};
const octagon = (ap) => Array.from({ length: 8 }, (_, k) => {
  const a = (22.5 + 45 * k) * deg, r = ap / Math.cos(22.5 * deg);
  return [r * Math.cos(a), r * Math.sin(a)];
});
const chamfered = (x0, y0, x1, y1, c) => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]];
// Blinde nis in een gevel met normaalrichting theta op afstand p van de oorsprong, positie t
// langs de gevel, breedte w, van z0 tot z1, met een spitse top (ca. 50 graden) en diepte d.
const niche = (theta, p, t, w, z0, z1, d = 0.4) => {
  const r = w / 2, top = z1 - r * 1.2;
  const pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, top], [0, z1], [-r, top]])
    for (const n of [p - d, p + 0.3]) pts.push([n, a, z]);
  return hull(pts).rotate([0, 0, theta]);
};
// Verticaal blok (pijler) op een gevel: van p0 tot p1 langs de normaal, t ± w/2, z0..z1.
const pier = (theta, p0, p1, t, w, z0, z1) => prism(frameRect(theta, p0, p1, t - w / 2, t + w / 2), z0, z1);

// ---------- BAG-contour in het gebouwstelsel ----------
const BAG = [[18.4, 7.3], [18.35, 7.88], [17.21, 9.11], [16.82, 9.07], [17.07, 18.58], [17.19, 22.98], [17.27, 26.0], [16.65, 26.0], [-13.46, 25.79], [-13.8, 26.06], [-14.71, 25.11], [-15.27, 25.6], [-18.64, 22.21], [-16.45, 19.95], [-21.41, 14.8], [-23.7, 17.13], [-25.78, 15.1], [-26.05, 14.29], [-25.57, 13.77], [-25.56, -6.22], [-22.49, -6.29], [-22.5, -6.85], [-22.97, -6.87], [-23.09, -29.19], [-9.92, -29.25], [-9.94, -34.97], [3.06, -35.02], [3.06, -34.08], [1.06, -34.07], [1.08, -31.07], [1.47, -31.66], [9.5, -33.16], [11.01, -26.08], [11.35, -26.09], [13.56, -23.31], [13.56, -19.66], [11.61, -18.03], [12.1, -17.86], [18.03, -12.11], [18.21, -11.31], [15.8, -8.98], [16.15, -8.61], [15.88, -8.35], [16.99, -7.26], [17.05, -5.41], [18.64, -5.4]];
const bagPart = (x0, y0, x1, y1, z) => prism(BAG, B, z).intersect(prism(rect(x0, y0, x1, y1), B - 1, z + 1));

// ---------- trommel, bovenband en koepel ----------
const drum = prism(octagon(DRUM_AP), B, DRUM_TOP);
const band = prism(octagon(BAND_AP), DRUM_TOP - 0.5, BAND_TOP);
// Bolkap: bol met straal 18 m, afgesneden op de bovenband (straal daar 15,7 m).
const domeProfile = [];
for (let i = 0; i <= 24; i++) {
  const z = BAND_TOP - 0.2 + ((DOME_TOP - BAND_TOP + 0.2) * i) / 24;
  domeProfile.push([Math.sqrt(Math.max(0, DOME_R ** 2 - (z - (DOME_TOP - DOME_R)) ** 2)), z]);
}
domeProfile[domeProfile.length - 1][0] = 0.6;
const cupola = dome([0, 0], domeProfile, 96);
// Kruis op de top: staander en armen met een afschuining van 45 graden aan de onderkant.
const crossPost = prism(rect(-0.45, -0.45, 0.45, 0.45), DOME_TOP - 0.3, DOME_TOP + 3.0);
const ch = DOME_TOP + 2.4;
const crossArms = hull([[-1.0, -0.45, ch], [1.0, -0.45, ch], [-1.0, 0.45, ch], [1.0, 0.45, ch],
  [-1.0, -0.45, ch - 0.5], [1.0, -0.45, ch - 0.5], [-1.0, 0.45, ch - 0.5], [1.0, 0.45, ch - 0.5],
  [-0.45, -0.45, ch - 1.05], [0.45, -0.45, ch - 1.05], [-0.45, 0.45, ch - 1.05], [0.45, 0.45, ch - 1.05]]);
// Pijlers op de rand van de trommel voor de bovenband, vier per zijde.
const piers = [];
for (let k = 0; k < 8; k++) for (const t of [-4.5, -1.5, 1.5, 4.5]) piers.push(pier(45 * k, BAND_AP - 0.3, DRUM_AP - 0.1, t, 1.0, DRUM_TOP - 0.3, PIER_TOP));

// ---------- krans van bouwvolumes ----------
const towerN = prism(rect(-5.4, 12, 4.6, 25.6), B, TOWER_N);
const towerW = prism(rect(-25.7, -5.3, -12, 5.2), B, TOWER_W);
const choir = prism(rect(-5.5, -24.2, 4.5, -12), B, CHOIR);
const diagSW = prism(frameRect(225, 12, 20.9, -4.5, 4.5), B, DIAG);
const diagSE = prism(frameRect(315, 12, 20.9, -4.5, 4.5), B, DIAG);
const chapelSW = prism(chamfered(-13.5, -25.5, -5.0, -16.5, 2.4), B, CHAPEL);
const chapelSE = prism(chamfered(4.0, -25.5, 12.5, -16.5, 2.4), B, CHAPEL);
const portal = prism(frameRect(135, 12, 25.8, -6.2, 5.9), B, PORTAL);
const wings = bagPart(-27, 5.0, -5.0, 27, WINGS);
const annexSW = bagPart(-27, -36, 0, -4.8, ANNEX);
const southBand = bagPart(-5.5, -27.5, 11.5, -20, SOUTH);
const house = bagPart(-10.0, -36, 0.5, -30.5, HOUSE);
const annexSE = bagPart(0, -36, 20, -4.8, ANNEX);
const eastStrip = prism(rect(14, -5.4, 18.5, 7.9), B, EAST);
const northEast = bagPart(4.0, 7.0, 18, 27, NE_LOW);
const northEastHigh = prism(rect(4.4, 20.5, 10.8, 25.75), B, NE_HIGH);

// ---------- gevelreliëf ----------
const cuts = [];
// Hoog drieledig venster boven het portaal (noordwestgevel van de trommel).
cuts.push(niche(135, DRUM_AP, 0, 1.8, 8.6, 18.6), niche(135, DRUM_AP, -2.2, 0.9, 8.6, 17.6), niche(135, DRUM_AP, 2.2, 0.9, 8.6, 17.6));
// Hoge vensters in de vrije trommelgevels oost en noordoost.
cuts.push(niche(0, DRUM_AP, 0, 1.6, 11.2, 18.6), niche(45, DRUM_AP, 0, 1.6, 8.6, 18.6));
// Drie hoge vensters in de torenstompen (noord- en westgevel).
for (const t of [-2.6, 0, 2.6]) {
  cuts.push(niche(90, 25.6, t + 0.4, 1.0, 4.0, 14.6));
  cuts.push(niche(180, 25.7, -t - 0.1, 1.0, 4.0, 14.6));
}
// Koor en schuine blokken: hoog venster met twee spitsboogvensters eronder.
cuts.push(niche(270, 24.2, -0.5, 1.6, 8.0, 17.6));
for (const th of [225, 315]) {
  cuts.push(niche(th, 20.9, 0, 1.4, 8.5, 18.0), niche(th, 20.9, -2.3, 1.4, 2.6, 7.0), niche(th, 20.9, 2.3, 1.4, 2.6, 7.0));
}
// Kapellen: smalle vensters in de schuine zijden.
cuts.push(niche(270, 25.5, -9.25, 0.9, 2.0, 5.8), niche(270, 25.5, 8.25, 0.9, 2.0, 5.8));
// Drie deuren in het portaal, tussen vier pijlers die 0,5 m voor de gevel staan.
for (const t of [-3.875, -0.15, 3.575]) cuts.push(niche(135, 25.8, t, 2.4, 0, 4.6));
const portalPiers = [-5.7, -2.05, 1.75, 5.4].map((t) => pier(135, 25.0, 26.3, t, 1.0, B, PORTAL - 0.6));

let church = union([drum, band, ...piers, towerN, towerW, choir, diagSW, diagSE, chapelSW, chapelSE, portal, wings,
  annexSW, southBand, house, annexSE, eastStrip, northEast, northEastHigh]);
church = church.subtract(union(cuts));
church = union([church, ...portalPiers, cupola, crossPost, crossArms]);

if (process.argv.includes('--components')) for (const c of church.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,5–1 m buiten de muren (modelcoördinaten).
const groundSamplePoints = [[0, 26.6], [-9, 26.6], [10, 26.8], [-26.5, 0], [-26.4, 9], [-24, -16], [-23.9, -28], [-15, -30.1], [-4, -35.8], [19.4, 0], [17.9, 16], [14.6, -21.5]];

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:koepelkerk', church]],
  catalog: {
    name: 'Koepelkerk Maastricht',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ['NL.IMBAG.Pand.0935100000026987'],
    description: 'Heilig Hart van Jezuskerk (Koepelkerk): oorsprong in het hart van de koepel, x langs de gevels (18,6 graden linksom van RD-oost), y haaks erop; achthoekige trommel met bolkap, bovenband met pijlers en een krans van platte bouwvolumes naar AHN en BAG.',
    realWorld: {
      groundNapM: GROUND_NAP,
      drumApothemM: DRUM_AP,
      drumTopNapM: GROUND_NAP + DRUM_TOP,
      bandTopNapM: GROUND_NAP + BAND_TOP,
      domeSphereRadiusM: DOME_R,
      domeTopNapM: GROUND_NAP + DOME_TOP,
      towerStumpsNapM: [GROUND_NAP + TOWER_N, GROUND_NAP + TOWER_W],
      choirTopNapM: GROUND_NAP + CHOIR,
      portalTopNapM: GROUND_NAP + PORTAL,
      interiorVaultHeightM: 29,
      interiorDomeDiameterM: 24,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Koepelkerk_(Maastricht)',
      'https://www.wikidata.org/wiki/Q2426337',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/506644',
      'https://service.pdok.nl/lv/bag/wfs/v2_0 (pand 0935100000026987)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000026987',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0 (dsm_05m, dtm_05m)',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Koepelkerk_(Maastricht)',
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie (schaal de geschreven STL).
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
j.printFiles = [...new Set([`${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
void Manifold;
