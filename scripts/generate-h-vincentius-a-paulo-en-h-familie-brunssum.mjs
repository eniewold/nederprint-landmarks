// Sint-Vincentius a Paulokerk (parochie H. Vincentius a Paulo en H. Familie) in Brunssum (Limburg):
// door het rationalisme beïnvloede kruiskerk van F.P.J. Peutz, eerste steen 20 juli 1924, rijksmonument
// 518603. Driebeukig schip onder één steil zadeldak tot over de zijbeuken, kruisarmen direct achter de
// massieve westtoren (op het zuidwesten) met platte portaalvolumes aan weerszijden, versmald priesterkoor
// met verlaagde nok en een nogmaals versmalde halfronde apsis met half tentdak. Kinderkapel met garage
// (1953-1955) als kruisarm aan de noordwestkant van het koor; sacristie en bijsacristie aan de
// zuidoostkant. Het convent (apart BAG-pand) blijft PDOK.
//
// Gebouwstelsel: x langs de nok naar het koor (noordoost), y naar het noordwesten, z omhoog vanaf
// NAP +85,05 m (maaiveld aan de noordwestkant; zuidoost- en voorzijde liggen 0,35-0,7 m hoger).
// Oorsprong op de lengteas in het schip. Maten uit de BAG-contour (pand 0899100000266211), de 3D BAG
// (LoD2.2-dakvlakken) en het AHN (dsm_05m, dtm_05m); zie models/<slug>/README.md.
import { union, hull, prism, rect, circle, dome, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'h-vincentius-a-paulo-en-h-familie-brunssum';
// Vlakke onderkant 2,4 m onder het modelmaaiveld: aan de kerkhofkant (noordwest) ligt het terrein bij
// de kinderkapel en de garage op NAP +83,2 tot +83,6 (souterrain); daar moet de voet ook in het terrein staan.
const B = -2.4;
const DEG = 40.27; // langsgevels van de BAG-contour (22 zijden van 40,16 tot 40,43 graden) en de nokken in de 3D BAG
const AX = [Math.cos((DEG * Math.PI) / 180), Math.sin((DEG * Math.PI) / 180)];
// Lengteas op 2,29 m ten noordwesten van RD 196430 / 328050 (midden tussen de BAG-zijgevels).
const O = [196430 - 2.29 * AX[1], 328050 + 2.29 * AX[0]].map((c) => +c.toFixed(3));

// Prisma op een veelhoek van B tot z, afgesneden door dakvlakken z = a x + b y + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak met de nok langs x op y = yc, of langs y op x = xc, helling s.
const gableX = (yc, ridge, s) => [[0, -s, ridge + s * yc], [0, s, ridge - s * yc]];
const gableY = (xc, ridge, s) => [[-s, 0, ridge + s * xc], [s, 0, ridge - s * xc]];
// Blinde nis met een spitse bovenkant van 45 graden (Beek): breedte w, van z0 tot z1, diepte langs +y
// vóór de draaiing (angle in graden om z), geplaatst op (x, y).
const niche = (x, y, w, z0, z1, angle = 0, depth = 0.5) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([x, y, 0]);
};
// Nissen per gevelrichting; de nis begint 0,1 m buiten de muur en gaat 0,4 m erin.
const seN = (x, wy, w, z0, z1) => niche(x, wy - 0.1, w, z0, z1, 0); // gevel naar het zuidoosten (-y)
const nwN = (x, wy, w, z0, z1) => niche(x, wy + 0.1, w, z0, z1, 180); // gevel naar het noordwesten (+y)
const swN = (wx, y, w, z0, z1) => niche(wx - 0.1, y, w, z0, z1, -90); // gevel naar het zuidwesten (-x)
const neN = (wx, y, w, z0, z1) => niche(wx + 0.1, y, w, z0, z1, 90); // gevel naar het noordoosten (+x)

// ---------- hoofdmaten (z boven NAP +85,05) ----------
const NAVE = { x0: -18.1, x1: 15.1, w: 9.48, ridge: 19.35, s: 1.225 }; // nok +104,40, goot +92,8, helling 50,8°
const TR = { x0: -18.1, x1: -7.86, xc: -12.1, w: 13.45, ridge: 10.65, sW: 1.08, sE: 1.25 }; // kruisarmen, nok +95,70
const TW = { x0: -22.93, x1: -14.9, w: 3.85, top: 21.65 }; // toren 8,0 x 7,7 m, plat op +106,70
const CROWN = [-18.9, 0];
const CH = { x0: 15.1, x1: 21.38, w: 5.7, ridge: 17.0, s: 1.235 }; // priesterkoor, nok +102,05
const APSE = { c: [21.38, 0], r: 4.66, eave: 8.25, apex: 14.5 }; // apsis, goot +93,3
const KK = { x0: 13.78, x1: 22.25, y0: 11.2, y1: 23.65, xc: 18.015, ridge: 9.8, s: 1.0 }; // kinderkapel, nok +94,85
const GA = { x0: 21.34, x1: 31.8, y0: 8.32, y1: 14.44, yc: 10.96, ridge: 5.95, s: 1.1 }; // garage, nok +91,0

const naveRoof = (dz = 0) => gableX(0, NAVE.ridge + dz, NAVE.s);
const transeptRoof = (dz = 0) => [[TR.sW, 0, TR.ridge + dz - TR.sW * TR.xc], [-TR.sE, 0, TR.ridge + dz + TR.sE * TR.xc]];
const choirRoof = (dz = 0) => gableX(0, CH.ridge + dz, CH.s);

// ---------- bouwdelen ----------
const parts = [];
// Schip met zijbeuken onder één zadeldak; kopgevels aan beide einden 0,45 m boven het dakvlak.
parts.push(roofed(rect(NAVE.x0, -NAVE.w, NAVE.x1, NAVE.w), naveRoof()));
parts.push(roofed(rect(14.3, -NAVE.w, 15.3, NAVE.w), naveRoof(0.45)));
parts.push(roofed(rect(NAVE.x0, -NAVE.w, NAVE.x0 + 1.0, NAVE.w), naveRoof(0.45)));
// Kruisarmen (doopkapel noordwest, Vincentiuskapel zuidoost): asymmetrisch zadeldak dwars op het schip,
// 47° naar de toren en 51° naar het koor; kopgevels met vlechtingen.
parts.push(roofed(rect(TR.x0, -TR.w, TR.x1, TR.w), transeptRoof()));
for (const sy of [-1, 1]) parts.push(roofed(rect(TR.x0, sy > 0 ? TR.w - 1.0 : -TR.w, TR.x1, sy > 0 ? TR.w : -TR.w + 1.0), transeptRoof(0.4)));
// Massieve toren met plat dak; aan de voet een bredere plint (BAG 9,9 m) achter de portalen.
parts.push(prism(rect(TW.x0, -TW.w, TW.x1, TW.w), B, TW.top));
parts.push(prism(rect(TW.x0, -4.96, -18.05, 4.96), B, 5.2));
// Ingesnoerde betonnen bekroning: voetstuk, achtkante trommel met uurwerken, kroonlijst en zinken schaaldak.
parts.push(prism(rect(CROWN[0] - 2.2, -2.2, CROWN[0] + 2.2, 2.2), TW.top - 0.1, 22.3));
parts.push(prism(circle(CROWN, 2.15, 8, Math.PI / 8), 22.2, 25.85));
parts.push(hull([...circle(CROWN, 2.15, 8, Math.PI / 8).map(([x, y]) => [x, y, 25.75]), ...circle(CROWN, 2.35, 32).map(([x, y]) => [x, y, 26.2])]));
parts.push(dome(CROWN, [[2.35, 26.19], [2.25, 26.8], [2.0, 27.4], [1.6, 27.95], [1.05, 28.45], [0.4, 28.85], [0.01, 28.95]], 32));
// Portaalvolumes met plat dak aan weerszijden van de toren, iets terug ten opzichte van de torengevel.
for (const sy of [-1, 1]) {
  parts.push(prism(rect(-21.5, sy > 0 ? TW.w - 0.1 : -11.08, -18.05, sy > 0 ? 11.08 : -TW.w + 0.1), B, 6.85));
  // Hoger blok tegen de torenflank (oksaal), +93,4.
  parts.push(prism(rect(-19.7, sy > 0 ? TW.w - 0.1 : -6.1, -17.6, sy > 0 ? 6.1 : -TW.w + 0.1), B, 8.35));
}
// Priesterkoor, smaller dan het schip en met verlaagde nok; kopgevel boven de apsis.
parts.push(roofed(rect(CH.x0 - 0.5, -CH.w, CH.x1, CH.w), choirRoof()));
parts.push(roofed(rect(20.9, -CH.w, 21.8, CH.w), choirRoof(0.4)));
// Halfronde apsis met half tentdak tegen de oostgevel van het koor.
{
  const arc = Array.from({ length: 17 }, (_, k) => {
    const t = -Math.PI / 2 + (Math.PI * k) / 16;
    return [APSE.c[0] + APSE.r * Math.cos(t), APSE.c[1] + APSE.r * Math.sin(t)];
  });
  const plan = [[21.0, -APSE.r], ...arc, [21.0, APSE.r]];
  parts.push(prism(plan, B, APSE.eave));
  parts.push(hull([...plan.map(([x, y]) => [x, y, APSE.eave - 0.01]), [APSE.c[0], 0, APSE.apex], [21.0, 0, APSE.apex]]));
}
// Sacristie (twee lagen): plat +95,3 tegen het koor, lessenaar van 60° naar een lager plat +92,7, schoorsteen.
parts.push(roofed(rect(14.9, -12.8, 21.0, -CH.w + 0.2), [[0, 1.73, 26.32]], 10.25));
parts.push(prism(rect(14.9, -12.8, 21.0, -9.0), B, 7.65));
parts.push(prism(rect(17.5, -12.79, 18.5, -11.79), B, 11.25));
// Bijsacristie (één laag, plat +89,7) tegen de laatste travee van de zuidoostelijke zijbeuk.
parts.push(prism(rect(8.51, -12.8, 15.0, -NAVE.w + 0.1), B, 4.65));
// Platte verbinding tussen koor en kinderkapel (+90,55).
parts.push(prism(rect(13.78, CH.w - 0.2, 21.34, KK.y0 + 0.1), B, 5.5));
// Kinderkapel (1953-1955) met souterrain: zadeldak met de nok dwars op de kerk, topgevel naar het kerkhof.
parts.push(roofed(rect(KK.x0, KK.y0, KK.x1, KK.y1), gableY(KK.xc, KK.ridge, KK.s)));
// Garage tegen de kinderkapel: zadeldak met de nok evenwijdig aan de kerk.
parts.push(roofed(rect(GA.x0, GA.y0, GA.x1, GA.y1), gableX(GA.yc, GA.ridge, GA.s)));
// Trapsgewijs verjongende steunberen tussen de traveeën van de zijbeuken.
const buttress = (x, sy) => {
  const w = sy * NAVE.w, at = (d) => w + sy * d;
  const pts = (list) => list.flatMap(([d, z]) => [[x - 0.5, at(d), z], [x + 0.5, at(d), z]]);
  return union([
    hull(pts([[-0.2, B], [1.0, B], [1.0, 3.0], [0.55, 3.45], [-0.2, 3.45]])),
    hull(pts([[-0.2, 3.0], [0.55, 3.0], [0.55, 5.8], [-0.2, 6.55]])),
  ]);
};
for (const x of [-3.0, 3.0]) for (const sy of [-1, 1]) parts.push(buttress(x, sy));
parts.push(buttress(8.9, 1));
// Licht uitgebouwde biechtstoelnissen in de tweede en vierde travee (lessenaar van 45°).
const BAYS = [-5.95, 0, 5.95];
for (const c of [BAYS[0], BAYS[2]]) {
  parts.push(roofed(rect(c - 1.6, -NAVE.w - 0.9, c + 1.6, -NAVE.w + 0.1), [[0, 1, 2.9 + NAVE.w]]));
  parts.push(roofed(rect(c - 1.6, NAVE.w - 0.1, c + 1.6, NAVE.w + 0.9), [[0, -1, 2.9 + NAVE.w]]));
}
// Drie blinde driehoekige dakkapellen op elk dakvlak van het schip (bulten van 0,5-0,7 m in het AHN).
const roofZ = (y) => NAVE.ridge - NAVE.s * Math.abs(y);
const dormer = (x, sy) => {
  const y0 = sy * 8.0, z0 = roofZ(y0), yb = sy * 6.0;
  return hull([[x - 0.7, y0, z0], [x + 0.7, y0, z0], [x, y0, z0 + 1.0], [x - 0.7, yb, z0], [x + 0.7, yb, z0], [x, yb, z0 + 1.0]]);
};
for (const x of BAYS) for (const sy of [-1, 1]) parts.push(dormer(x, sy));
let solid = union(parts);

// ---------- vensters, portalen en galmgaten als blinde nissen ----------
const cuts = [];
// Zijbeuken: drie gekoppelde rondboogvensters per travee (vierde travee alleen aan de noordwestkant).
for (const c of [...BAYS, 11.9]) for (const dx of [-1.0, 0, 1.0]) {
  if (c < 8) cuts.push(seN(c + dx, -NAVE.w, 0.8, 3.2, 6.6));
  cuts.push(nwN(c + dx, NAVE.w, 0.8, 3.2, 6.6));
}
// Kruisarmen: drie gekoppelde vensters, zij-ingang en een smal topgevelvenster in elke kopgevel.
for (const [wy, f] of [[-TR.w, seN], [TR.w, nwN]]) {
  for (const dx of [-1.1, 0, 1.1]) cuts.push(f(-10.9 + dx, wy, 0.9, 2.2, 6.2));
  cuts.push(f(-15.0, wy, 1.8, -0.3, 3.4), f(TR.xc, wy, 0.7, 7.3, 8.9));
}
// Korte zijgevels van de kruisarmen: rondboogvenster naar het koor, venster naar de toren.
for (const sy of [-1, 1]) cuts.push(neN(TR.x1, sy * 11.5, 0.9, 2.4, 4.8), swN(TR.x0, sy * 12.3, 0.9, 2.4, 4.2));
// Toren: twee hoge rondbogen tussen de drie lisenen van de voorgevel, twee vensters op de begane grond,
// in de zijgevels een galmgat en twee gekoppelde vensters ter hoogte van het oksaal.
for (const y of [-1.55, 1.55]) cuts.push(swN(TW.x0, y, 1.5, 12.4, 20.5), swN(TW.x0, y, 1.0, 1.6, 4.4));
for (const [wy, f] of [[-TW.w, seN], [TW.w, nwN]]) {
  cuts.push(f(-18.9, wy, 1.5, 15.4, 19.0), f(-19.65, wy, 0.9, 9.3, 11.7), f(-18.15, wy, 0.9, 9.3, 11.7));
}
// Bekroning: galmopening onder de uurwerken op de vier zijden van de trommel.
for (const deg of [0, 90, 180, 270]) {
  const t = (deg * Math.PI) / 180, r = 1.99 + 0.1;
  cuts.push(niche(CROWN[0] + r * Math.cos(t), CROWN[1] + r * Math.sin(t), 0.9, 22.6, 24.4, deg + 90, 0.4));
}
// Portalen: verdiept rondboogportiek in de voorgevel, klein venster in de zijgevel.
for (const sy of [-1, 1]) {
  cuts.push(swN(-21.5, sy * 7.45, 2.0, -0.3, 3.8));
  cuts.push((sy < 0 ? seN : nwN)(-19.8, sy * 11.08, 0.8, 2.0, 3.4));
}
// Priesterkoor: drie hoge rondboogvensters boven het platte dak van de verbinding (noordwest).
for (const x of [16.4, 18.2, 20.0]) cuts.push(nwN(x, CH.w, 0.9, 6.0, 9.3));
// Apsis: blinde boognissen (de apsis is geheel blind, met gemetselde boogfriezen).
for (const deg of [-54, -18, 18, 54]) {
  const t = (deg * Math.PI) / 180, r = APSE.r + 0.1;
  cuts.push(niche(APSE.c[0] + r * Math.cos(t), APSE.c[1] + r * Math.sin(t), 1.0, 3.6, 7.2, deg + 90, 0.4));
}
// Bijsacristie: drie en twee gekoppelde smalle vensters; sacristie: drie vensters onder en twee
// rondboogvensters van de bidkamer boven in de noordoostgevel.
for (const y of [-11.9, -11.1, -10.3]) cuts.push(swN(8.51, y, 0.6, 1.3, 3.4));
for (const x of [9.6, 10.4]) cuts.push(seN(x, -12.8, 0.6, 1.3, 3.4));
for (const y of [-11.6, -10.6, -9.6]) cuts.push(neN(21.0, y, 0.7, 1.2, 3.2));
for (const y of [-11.0, -9.9]) cuts.push(neN(21.0, y, 0.8, 4.4, 6.7));
// Kinderkapel: drie vensters en twee souterrainvensters in de topgevel naar het kerkhof, vensters in
// de zijgevels.
for (const x of [16.8, 18.0, 19.2]) cuts.push(nwN(x, KK.y1, 0.9, 0.6, 4.6));
for (const x of [15.3, 20.7]) cuts.push(nwN(x, KK.y1, 1.2, -1.4, -0.2));
for (const y of [14.5, 17.5, 20.5]) cuts.push(swN(KK.x0, y, 0.9, 1.4, 4.5));
for (const y of [17.5, 20.5]) cuts.push(neN(KK.x1, y, 0.9, 1.4, 4.5));
// Garage: deur in de kopgevel naar het noordoosten.
cuts.push(neN(GA.x1, GA.yc, 2.6, -0.3, 2.4));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Vincentius a Paulokerk Brunssum',
    origin: O,
    xAxis: AX.map((c) => +c.toFixed(6)),
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[0, -10.3], [-1.5, -10.3], [0, 10.3], [1.5, 10.3], [-23.7, -2], [-23.7, 2], [-22.3, -7.5], [-22.3, 7.5], [-12, -14.3], [-12, 14.3], [26.6, 0], [10, -13.6]],
    replacesBuildings: ['NL.IMBAG.Pand.0899100000266211'],
    description:
      'Kruiskerk van Peutz (1924); oorsprong op de lengteas in het schip op NAP +85,05 m, x langs de nok naar het koor (noordoost), y naar het noordwesten; westtoren met ingesnoerde bekroning en schaaldak, platte portalen, kruisarmen direct achter de toren, versmald koor met halfronde apsis, sacristieën aan de zuidoostkant en kinderkapel met garage aan de noordwestkant.',
    realWorld: {
      groundNapM: 85.05,
      naveRidgeNapM: 104.4,
      naveGutterNapM: 92.8,
      transeptRidgeNapM: 95.7,
      choirRidgeNapM: 102.05,
      apseGutterNapM: 93.3,
      towerRoofNapM: 106.7,
      crownPeakNapM: 114.0,
      chapelRidgeNapM: 94.85,
      lengthM: 54.7,
      transeptWidthM: 26.9,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Sint-Vincentius_a_Paulokerk_(Brunssum)',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518603',
      'https://commons.wikimedia.org/wiki/Category:Sint-Vincentius_a_Paolokerk_(Brunssum)',
      'https://www.openstreetmap.org/way/277382161',
      'https://www.wikidata.org/wiki/Q2211375',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0899100000266211',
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
