// Sint-Barbarakerk in Treebeek (Brunssum, Limburg): eenbeukige rectoraatskerk van
// A.J. Kropholler (1919-1922), in 1951-1952 naar het zuiden verlengd met een nieuwe voorgevel;
// geen monumentstatus. Zaalkerk onder een zadeldak van 45 graden met een schild aan de noordkant,
// twee lage dwarsvleugels met schilddaken, een vlak gedekt koorblok met afgeschuinde hoeken,
// steunberen met getrapte koppen en smalle lessenaarsbeuken langs de flanken. De ontworpen toren
// is nooit gebouwd; de stalen klokkenstoel (1979) staat los ten noordwesten.
//
// Gebouwstelsel: x langs de nok naar het noorden (koor), y naar het westen, z omhoog vanaf
// NAP +93,85 m (vlak maaiveld rondom). Oorsprong op de nok, 23 m achter de voorgevel. Maten uit de
// BAG-contour (pand 0899100000251193), de 3D BAG (LoD2.2-dakvlakken) en het AHN (dsm_05m, dtm_05m);
// zie models/barbara-brunssum/README.md.
import { union, hull, prism, rect, circle, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'barbara-brunssum';
const B = -0.3;
const O = [194651.319, 327557.618];
const axis = [0.162459, 0.986715]; // 9,35 graden oost van noord (3D BAG-dakvlakken en BAG-voorgevel)

// Prisma op een veelhoek van B tot z, afgesneden door dakvlakken z = a x + b y + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak met de nok langs x op y = yc (helling s), of langs y op x = xc.
const gableX = (yc, ridge, s) => [[0, -s, ridge + s * yc], [0, s, ridge - s * yc]];
const gableY = (xc, ridge, s) => [[-s, 0, ridge + s * xc], [s, 0, ridge - s * xc]];
// Schilddak over een rechthoek met de nok langs y: zadeldak plus schilden met nokeinden y0 en y1.
const hipY = (xc, ridge, s, y0, y1) => [...gableY(xc, ridge, s), [0, -s, ridge + s * y1], [0, s, ridge - s * y0]];
const block = (x0, y0, x1, y1, z1) => prism(rect(x0, y0, x1, y1), B, z1);
// Blinde nis met een spitse bovenkant van 45 graden: breedte w, van z0 tot z1, diepte langs
// +y vóór de draaiing (angle in graden om z), geplaatst op (x, y).
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.5) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
// Nissen per gevelrichting; de nis begint 0,1 m buiten de muur en gaat 0,4 m erin.
const frontN = (wx, y, w, z0, z1, depth) => niche(wx - 0.1, y, w, z0, z1, -90, depth); // zuid (-x)
const backN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90); // noord (+x)
const westN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180); // +y
const eastN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0); // -y

// ---------- hoofdmaten (z boven NAP +93,85) ----------
const FRONT = -23.0, NORTH = 17.1, HW = 8.35; // schip: 40,1 x 16,7 m (BAG)
const RIDGE = 13.85; // nok NAP +107,7, goot +99,35 (3D BAG 13,82; AHN 13,7-13,9)
const HIP_END = 11.8, HIP_S = 0.974; // noordschild vanaf het nokeinde (3D BAG-vlak 106)
const W_RIDGE = 9.0, W_S = 0.97; // dwarsvleugels: nok NAP +102,85, goot ca. +99,0
const WW = { x0: 9.3, x1: 17.0, y1: 17.25 }; // westvleugel
const EW = { x0: 9.0, x1: 16.9, y0: -19.55 }; // oostvleugel
const CHOIR_TOP = 8.5; // vlak koorblok NAP +102,35

// ---------- bouwdelen ----------
const parts = [];
// Schip: zadeldak van 45 graden, voorgevel als topgevel, noordkant met een schild tot op het koorblok.
parts.push(roofed(rect(FRONT, -HW, NORTH, HW), [...gableX(0, RIDGE, 1.0), [-HIP_S, 0, RIDGE + HIP_S * HIP_END]]));
// Gevelrand van de voorgevel: 0,25 m boven het dakvlak, 0,6 m diep.
parts.push(roofed(rect(FRONT, -HW, FRONT + 0.6, HW), gableX(0, RIDGE + 0.25, 1.0)));
// Hoekpijlers van de voorgevel (1951) boven de goot, met natstenen kap (AHN 8,2 m).
for (const s of [1, -1]) parts.push(block(FRONT - 0.15, s > 0 ? 7.0 : -8.5, FRONT + 1.2, s > 0 ? 8.5 : -7.0, 8.2));
// Sokkel en stenen kruis op de top van de voorgevel (AHN-top NAP +110,45).
parts.push(prism(rect(FRONT - 0.1, -0.75, FRONT + 1.0, 0.75), 12.0, 14.4));
parts.push(prism(rect(FRONT + 0.0, -0.45, FRONT + 0.9, 0.45), 14.0, 16.6));
parts.push(hull([0, 0.9].flatMap((dx) => [[-0.45, 14.55], [-1.0, 15.1], [-1.0, 15.9], [1.0, 15.9], [1.0, 15.1], [0.45, 14.55]].map(([y, z]) => [FRONT + dx, y, z]))));
// Steunberen met getrapte kop: west 1,5 m en oost 1,0 m uit de muur, kop 6,8 m, onderste trap 5,7 m.
const pier = (x, s, depth) => {
  const y0 = s * (HW - 0.15), yi = s * (HW + 0.6), yo = s * (HW + depth);
  return union([block(x - 0.5, Math.min(y0, yi), x + 0.5, Math.max(y0, yi), 6.8), block(x - 0.5, Math.min(y0, yo), x + 0.5, Math.max(y0, yo), 5.7)]);
};
for (const x of [-15.25, -11.25, -7.25, -3.25, 1.0, 5.0]) parts.push(pier(x, 1, 1.5));
for (const x of [-19.0, -15.0, -11.0, -7.0, -2.75, 1.25, 5.5]) parts.push(pier(x, -1, 1.0));
// Lessenaarsbeuken tussen de steunberen van het oude schip (1920): west van 3,0 naar 2,3 m, oost vlak.
parts.push(roofed(rect(-11.6, HW - 0.1, 1.25, HW + 1.5), [[0, -0.47, 3.0 + 0.47 * HW]]));
parts.push(block(-11.5, -HW - 1.5, 2.4, -HW + 0.1, 3.2));
// Westelijke aanbouw tegen schip en westvleugel, plat (NAP +97,25).
parts.push(prism([[1.25, HW - 0.1], [1.25, 11.45], [6.6, 11.45], [6.6, 15.05], [WW.x0 + 0.1, 15.05], [WW.x0 + 0.1, HW - 0.1]], B, 3.4));
// Dwarsvleugels met schilddak; het binnenste schild loopt in het dak van het schip.
parts.push(roofed(rect(WW.x0, HW - 3, WW.x1, WW.y1), hipY((WW.x0 + WW.x1) / 2, W_RIDGE, W_S, 9.05, WW.y1 - (WW.x1 - WW.x0) / 2)));
parts.push(roofed(rect(EW.x0, EW.y0, EW.x1, -HW + 3), hipY((EW.x0 + EW.x1) / 2, W_RIDGE, W_S, EW.y0 + (EW.x1 - EW.x0) / 2, -8.85)));
// Oostelijke aanbouwen: lage strook tegen het schip (NAP +97,35) en hogere vleugel met afgeschuinde hoeken (+98,65).
parts.push(block(2.3, -12.45, EW.x0 + 0.1, -HW + 0.1, 3.5));
parts.push(prism([[2.4, -12.15], [EW.x0 + 0.1, -12.15], [EW.x0 + 0.1, -20.85], [9.46, -20.85], [9.46, -21.28], [8.17, -22.68], [3.89, -22.7], [2.4, -21.27]], B, 4.8));
// Ingangsportaal aan de oostkant van de oostvleugel (NAP +96,45).
parts.push(block(9.0, -20.85, 12.32, EW.y0 + 0.1, 2.6));
// Schoorsteen tussen de oostelijke aanbouw en de pastorie (NAP +105,35).
parts.push(block(1.55, -13.7, 2.45, -12.1, 11.5));
// Koorblok met afgeschuinde noordhoeken, plat gedekt, tegen het noordschild van het schip.
parts.push(prism([[NORTH - 0.1, -5.45], [18.0, -5.45], [19.8, -3.55], [19.8, 3.26], [17.8, 5.22], [NORTH - 0.1, 5.22]], B, CHOIR_TOP));
// Sacristie ten noorden van het koor (plat, NAP +97,2) en lage aanbouw tegen de oostvleugel (+96,25).
parts.push(block(NORTH - 0.1, -7.5, 26.7, -1.95, 3.35));
parts.push(block(EW.x1 - 0.1, -13.4, 21.1, -7.4, 2.4));
let solid = union(parts);

// ---------- vensters en portaal als blinde nissen ----------
const cuts = [];
// Voorgevel: spitsboogportaal (3,0 x 5,4 m, 0,8 m diep), rond venster in de top en lancetvensters.
cuts.push(frontN(FRONT, 0, 3.0, -0.3, 5.4, 0.9));
cuts.push(hull(circle([0, 9.3], 0.6, 8, Math.PI / 2).flatMap(([y, z]) => [[FRONT - 0.2, y, z], [FRONT + 0.35, y, z]])));
cuts.push(frontN(FRONT, 4.6, 1.0, 1.6, 3.7), frontN(FRONT, 2.7, 0.9, 2.2, 3.6), frontN(FRONT, -2.7, 0.9, 2.2, 3.6), frontN(FRONT, -4.6, 0.9, 2.2, 3.6), frontN(FRONT, -6.2, 0.9, 2.2, 3.6));
// Flanken van de verlenging (1951): een lancetvenster in de westgevel.
cuts.push(westN(-19.8, HW, 1.0, 1.4, 3.7));
// Lessenaarsbeuken: lage vensters tussen de steunberen.
for (const x of [-9.25, -5.25, -1.1]) cuts.push(westN(x, HW + 1.5, 0.9, 0.6, 1.9));
for (const x of [-9.0, -4.9, -0.75]) cuts.push(eastN(x, -HW - 1.5, 0.9, 0.6, 2.3));
// Dwarsvleugels: rij van zeven smalle rondboogvensters in de noordgevel (oost naast de lage
// aanbouw, west gespiegeld), twee in de kopgevels naast het oostportaal.
for (let k = 0; k < 7; k++) {
  cuts.push(backN(EW.x1, -14.0 - 0.82 * k, 0.6, 1.6, 3.5));
  cuts.push(backN(WW.x1, 11.6 + 0.82 * k, 0.6, 1.6, 3.5));
}
for (const x of [13.5, 14.5]) cuts.push(eastN(x, EW.y0, 0.8, 1.6, 3.7), westN(x, WW.y1, 0.8, 1.6, 3.7));
// Oostelijke aanbouw: hoog rondboogvenster in de oostgevel.
cuts.push(eastN(6.0, -22.7, 1.2, 1.0, 3.9));
// Koorblok: vensters in de afgeschuinde hoeken en in de oostgevel.
const chamfer = (a, b, z0, z1) => niche((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1.0, z0, z1, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, 0.5);
cuts.push(chamfer([18.0, -5.45], [19.8, -3.55], 4.4, 7.2).translate([0.07, -0.07, 0]), chamfer([19.8, 3.26], [17.8, 5.22], 4.4, 7.2).translate([0.07, 0.07, 0]));
cuts.push(eastN(17.6, -5.45, 0.9, 4.4, 7.2));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Barbarakerk Brunssum',
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-24, -5], [-24, 5], [-18, 9.3], [-6, 10.6], [4, 12.3], [13, 18.1], [18, 10], [27.5, -4.7], [14.5, -20.4], [-21, -9.2], [6, -23.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0899100000251193'],
    description:
      'Eenbeukige traditionalistische kerk van Kropholler (1920, verlengd 1951); oorsprong op de nok 23 m achter de voorgevel op NAP +93,85 m, x langs de nok naar het noorden (koor), y naar het westen; zadeldak met noordschild, twee lage dwarsvleugels met schilddaken, vlak koorblok, steunberen met getrapte koppen, kruis op de voorgevel.',
    realWorld: {
      groundNapM: 93.85,
      naveRidgeNapM: 107.7,
      naveGutterNapM: 99.35,
      crossTopNapM: 110.45,
      wingRidgeNapM: 102.85,
      choirBlockNapM: 102.35,
      lengthM: 40.1,
      naveWidthM: 16.7,
      transeptWidthM: 36.8,
    },
    sources: [
      'https://www.reliwiki.nl/index.php/Brunssum,_Schildstraat_44_-_Barbara',
      'https://nl.wikipedia.org/wiki/Sint-Barbarakerk_(Treebeek)',
      'https://archimon.nl/limburg/brunssum.html',
      'https://www.openstreetmap.org/way/277467011',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0899100000251193',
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
