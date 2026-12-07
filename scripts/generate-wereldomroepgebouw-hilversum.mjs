// Wereldomroepgebouw, Hilversum (Van den Broek en Bakema, 1961, rijksmonument
// 532255): de lange romp van drie kantoorlagen op een teruggelegde onderbouw,
// de dwarsvleugel van één bouwlaag die er op kolommen doorheen kruist, de
// zeshoekige studio's onder en naast de romp, de staart van 1989 met de hals
// en de kern ertussen, en de opbouwen en luchtkanalen op de daken.
//
//   node scripts/generate-wereldomroepgebouw-hilversum.mjs              # 1:1000 (standaard)
//   node scripts/generate-wereldomroepgebouw-hilversum.mjs --scale 2000
//
// Het model staat in het stelsel van het gebouw: de oorsprong ligt op RD
// (139973,95, 472882,72), het kruispunt van de as van de romp en de as van de
// vleugels, +X wijst 14,42 graden noord van oost langs de vleugels (uit de
// lange gevels in de BAG, in het AHN-DSM op 0,1 graad bevestigd), +Y langs de
// romp naar het noordnoordwesten. Hoogtes staan in het script als NAP en worden
// met rel() omgerekend naar meters boven het maaiveld aan de zuid- en oostkant
// (NAP +9,4 m). Aan de noord- en noordwestkant ligt een verdiept terrein op
// NAP +5,9 m; alle bouwdelen lopen daarom door tot NAP +5,4 m.
//
// De bouwdelen zijn prisma's op de BAG-contour (in het gebouwstelsel recht en
// spiegelbeeldig om de as van de romp) met de dakhoogtes uit het AHN-DSM
// (0,5 m, mediaan per dakvlak). Wat het AHN niet ziet komt van foto's: de
// onderkant van de vleugels en van de romp, de kolommen en de onderbouw. De
// vleugels, de overstek van de romp en de neus boven de zuidelijke studio zijn
// open zoals in het echt: de export vult eronder op.
import {
  box, circle, downFaces, hull, prism, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "wereldomroepgebouw-hilversum";
const ORIGIN = [139973.95, 472882.72];
const ANGLE = 14.42; // richting van +X in RD
const X_AXIS = [+Math.cos((ANGLE * Math.PI) / 180).toFixed(5), +Math.sin((ANGLE * Math.PI) / 180).toFixed(5)];
const GROUND_NAP = 9.4;
const rel = (nap) => +(nap - GROUND_NAP).toFixed(3);
const BASE = rel(5.4);

// Blok van de onderkant tot een hoogte (NAP), of tussen twee hoogtes.
const blk = (x0, y0, x1, y1, nap) => box(x0, y0, BASE, x1, y1, rel(nap));
const slab = (x0, y0, x1, y1, nap0, nap1) => box(x0, y0, rel(nap0), x1, y1, rel(nap1));
const poly = (pts, nap) => prism(pts, BASE, rel(nap));
// Doorsnede [y, NAP] geëxtrudeerd langs X van x0 tot x1.
const alongX = (section, x0, x1) =>
  prism(section.map(([y, nap]) => [y, rel(nap)]), 0, x1 - x0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);

// ---------- romp ----------
// Drie kantoorlagen (NAP +14,7 tot +25,27 m) die aan beide langszijden 1,2 m
// over de onderbouw kragen; aan de zuidkant steekt de neus 3,6 m voorbij de
// onderbouw boven het dak van de grote studio. De onderkant ligt op de hoogte
// van de onderkant van de vleugels: het dak van de vleugel (+18,34 m) valt
// samen met de bovenkant van de onderste kantoorlaag, zodat een bouwlaag
// 3,5 m meet (foto's van de kruising en van de kopwand).
const BODY = {
  half: 6.0, // halve breedte van de kantoorlagen (BAG: 12,0 m)
  south: -23.77, // kop van de neus (AHN-DSM)
  north: 52.17, // noordgevel van het gebouw van 1961, aan de hals
  roof: 25.27,
  soffit: 14.7, // onderkant van de onderste kantoorlaag
  baseHalf: 4.8, // onderbouw, 1,2 m terug
  baseSouth: -20.13, // de onderbouw begint waar de grote studio de romp raakt
};
const FLOORS = 3;
const FLOOR_H = (BODY.roof - BODY.soffit) / FLOORS;
// Staart van 1989: dezelfde hoogte, boven de studio's 13,7 m breed. De twee
// eindtraveeën (trappenhuizen) zijn aan de westkant 0,8 m smaller.
const TAIL = { half: 6.85, south: 54.22, north: 85.97, baseHalf: 5.55, bayWest: -6.05, bays: [57.95, 82.31] };

const bodyUpper = slab(-BODY.half, BODY.south, BODY.half, BODY.north, BODY.soffit, BODY.roof);
const bodyBase = blk(-BODY.baseHalf, BODY.baseSouth, BODY.baseHalf, BODY.north, BODY.soffit + 0.1);
const tailUpper = union([
  slab(-TAIL.half, TAIL.bays[0], TAIL.half, TAIL.bays[1], BODY.soffit, BODY.roof),
  slab(TAIL.bayWest, TAIL.south, TAIL.half, TAIL.north, BODY.soffit, BODY.roof),
]);
const tailBase = blk(-TAIL.baseHalf, TAIL.south, TAIL.baseHalf, TAIL.north, BODY.soffit + 0.1);

// Hals tussen 1961 en 1989: een spleet van 2 m met de kern (liftmachinekamer
// tot +28,23 m, de westelijke strook tot +27,49 m) en aan de westkant de
// vluchttrap, 1,2 m terug van de gevel. Aan de oostkant is de spleet open.
const NECK = { core: [-1.72, 51.42, 3.38, 55.72], top: 28.23, lowTop: 27.49, lowTo: -0.22, stairTop: 23.2 };
const neck = union([
  blk(NECK.lowTo, NECK.core[1], NECK.core[2], NECK.core[3], NECK.top),
  blk(NECK.core[0], NECK.core[1], NECK.lowTo, NECK.core[3], NECK.lowTop),
  blk(-BODY.baseHalf, BODY.north - 0.1, NECK.core[0], TAIL.south + 0.1, NECK.stairTop),
]);

// ---------- vleugels ----------
// Eén doorgaande plaat van één bouwlaag dwars door de romp, 14,36 m breed en
// 91,9 m lang. De onderkant loopt van de dragende strook boven de kolommen
// (+13,95 m) schuin op naar de gevels (+14,7 m): de kopwand is in het midden
// circa 4,6 m en aan de randen circa 3,8 m hoog (foto's). De kopwanden zijn
// dichte betonschijven die 0,3 m buiten de gevels en boven het dak uitsteken.
const WING = { half: 7.18, west: -50.73, east: 41.17, roof: 18.34, soffitEdge: BODY.soffit, soffitSpine: 13.95, spineHalf: 2.4 };
const HEAD = { thick: 0.6, proud: 0.3 };
const wingSection = (half, drop, top) => [
  [-half, WING.soffitEdge - drop], [-WING.spineHalf, WING.soffitSpine - drop], [WING.spineHalf, WING.soffitSpine - drop],
  [half, WING.soffitEdge - drop], [half, top], [-half, top],
];
const wingSlab = alongX(wingSection(WING.half, 0, WING.roof), WING.west, WING.east);
const headSection = wingSection(WING.half + HEAD.proud, 0.1, WING.roof + HEAD.proud);
const wingHeads = union([
  alongX(headSection, WING.west, WING.west + HEAD.thick),
  alongX(headSection, WING.east - HEAD.thick, WING.east),
]);

// Onder de oostvleugel: de glazen entreehal tegen de romp, daarna open op twee
// rijen kolommen met een dicht blok aan de noordzijde. Kolommen 1,4 m in het
// model (in het echt circa 0,6 bij 0,9 m), zodat ze op 1:1000 printen.
const UNDER = { half: 4.8, hallEast: 25.0, top: WING.soffitEdge + 0.3 };
const COLUMN = { size: 1.4, xs: [30.37, 37.57], ys: [-WING.spineHalf, WING.spineHalf] };
const hall = blk(BODY.baseHalf - 0.1, -UNDER.half, UNDER.hallEast, UNDER.half, UNDER.top - 0.3);
const eastBlock = blk(31.9, 3.0, 35.9, 6.9, UNDER.top);
const columns = COLUMN.xs.flatMap((x) => COLUMN.ys.map((y) => blk(x - COLUMN.size / 2, y - COLUMN.size / 2, x + COLUMN.size / 2, y + COLUMN.size / 2, WING.soffitSpine + 0.3)));
// Onder de westvleugel: een dichte onderbouw tussen de kolomlijnen, met de
// aanbouw aan de zuidkant (dak +13,62 m) en de buitentrap ernaast.
const ANNEX = { rect: [-48.01, -11.41, -33.6, -UNDER.half], roof: 13.62 };
const westBase = blk(ANNEX.rect[0], -UNDER.half, -BODY.baseHalf + 0.1, UNDER.half, UNDER.top - 0.3);
const annex = blk(...ANNEX.rect, ANNEX.roof);
// Buitentrap langs de oostwand van de aanbouw: bordes op het dak van de
// aanbouw, daarna in één helling naar het maaiveld (AHN-DSM langs de trap).
const STAIR = { x: [-33.62, -32.12], top: ANNEX.roof, landingTo: -10.58, foot: -14.58, footTop: 9.9 };
const stair = hull([STAIR.x[0], STAIR.x[1]].flatMap((x) => [
  [x, -WING.half, BASE], [x, STAIR.foot, BASE], [x, STAIR.foot, rel(STAIR.footTop)],
  [x, STAIR.landingTo, rel(STAIR.top)], [x, -WING.half, rel(STAIR.top)],
]));

// ---------- studio's ----------
// Lage dichte blokken van betonsteen onder en naast de romp. De schuine
// zijden staan 12 graden (grote studio 14,9 graden) op de vleugelrichting.
const STUDIO = {
  // Zeshoekig studiocomplex van 1961, aan weerszijden van de romp.
  mid: { ring: [[-7.2, 19.81], [7.2, 19.81], [25.0, 23.59], [25.0, 41.16], [7.2, 44.93], [-7.2, 44.93], [-25.0, 41.16], [-25.0, 23.59]], roof: 13.18 },
  // Grote studio onder de neus; de noordrand ligt 0,5 m in de onderbouw.
  south: { ring: [[-6.0, -19.64], [-6.0, -20.14], [-12.0, -21.72], [-12.0, -33.22], [0, -36.41], [12.0, -33.22], [12.0, -21.72], [6.0, -20.14], [6.0, -19.64]], roof: 13.14 },
  // Studio's van 1989: oost een halve zeshoek, west doorgetrokken tot de
  // noordgevel. De ringen lopen tot in de onderbouw van de staart (x = 5).
  northEast: { ring: [[5.0, 57.97], [8.5, 57.97], [25.39, 61.56], [25.39, 78.72], [8.54, 82.31], [5.0, 82.31]], roof: 13.29 },
  northWest: { ring: [[-5.0, 57.95], [-8.43, 57.95], [-25.25, 61.41], [-25.25, 85.97], [-5.0, 85.97]], roof: 13.29 },
};
// Dakbak op de noordoostelijke studio en de lichtkoepels op het studiocomplex.
const ROOF_BOX = { rect: [9.83, 64.92, 20.18, 75.32], top: 14.14 };
// De koepels zijn in het model 1,6 m breed (in het echt circa 1,2 m).
const DOME = { r: 0.8, rise: 0.7, mid: [[9.8, 34.07], [13.6, 32.22], [9.8, 30.52]], northWest: [[-17.7, 79.6], [-17.7, 77.5], [-17.7, 74.1]] };
const dome = ([x, y], roof) => prism(circle([x, y], DOME.r, 24), BASE, rel(roof + DOME.rise));
const studios = union([
  ...Object.values(STUDIO).map(({ ring, roof }) => poly(ring, roof)),
  blk(...ROOF_BOX.rect, ROOF_BOX.top),
  ...DOME.mid.flatMap(([x, y]) => [x, -x].map((sx) => dome([sx, y], STUDIO.mid.roof))),
  ...DOME.northWest.map((c) => dome(c, STUDIO.northWest.roof)),
]);

// ---------- dakopbouwen ----------
const DUCT = 26.33; // bovenkant van de luchtkanalen op de romp
const roofParts = union([
  // Liftmachinekamer west en de trappentoren oost, die uit het dak van de
  // oostvleugel oprijst en 1,2 m buiten de gevel van de romp staat, met de
  // schoorsteenkap op de oosthoek.
  slab(-4.55, -0.78, -1.65, 3.12, BODY.roof - 0.5, 28.48),
  slab(2.23, 2.72, 7.18, 5.6, WING.roof - 0.5, 28.43),
  slab(5.3, 3.8, 6.7, 5.5, 28.0, 28.95),
  // Kanaal langs de as van de romp boven de kruising.
  slab(0.1, -6.78, 1.2, 7.6, BODY.roof - 0.5, DUCT),
  // Luchtkanalen in een lus om de centrale unit: een blok aan de zuidkant,
  // de westelijke poot die bij de unit naar binnen buigt en de oostelijke
  // poot die er aan de noordkant omheen loopt.
  slab(-4.02, 7.22, 3.98, 11.22, BODY.roof - 0.5, DUCT),
  slab(-3.77, 11.0, -2.67, 24.22, BODY.roof - 0.5, DUCT),
  slab(-3.77, 23.12, 0.3, 24.22, BODY.roof - 0.5, DUCT),
  slab(2.73, 11.0, 3.83, 26.22, BODY.roof - 0.5, DUCT),
  slab(0.13, 25.12, 3.83, 26.22, BODY.roof - 0.5, DUCT),
  slab(0.13, 23.5, 1.23, 26.22, BODY.roof - 0.5, DUCT),
  slab(-1.27, 13.22, 1.23, 23.72, BODY.roof - 0.5, 27.08),
  // Unit op de staart.
  slab(-1.12, 56.52, 1.08, 59.02, BODY.roof - 0.5, 26.99),
  // Kanalen op de vleugels: langs de as, met een dwarskanaal bij de romp.
  slab(-19.92, -1.08, -9.32, 0.52, WING.roof - 0.5, 19.56),
  slab(9.48, -0.88, 19.68, 0.72, WING.roof - 0.5, 19.56),
  slab(-10.02, -6.28, -9.02, 3.72, WING.roof - 0.5, 19.15),
  slab(9.0, -4.5, 10.0, 4.0, WING.roof - 0.5, 19.15),
]);

// ---------- gevels ----------
// Vensterbanden die 0,35 m terugliggen tussen de borstweringen, met een
// schuine bovenkant (50 graden) zodat ze zonder steun printen. Dezelfde snede
// maakt de verticale lamellenvelden bij de kruising en in de kop van de neus.
const GLASS = { depth: 0.35, out: 0.5, slope: Math.tan((50 * Math.PI) / 180) };
// Uitsnede op de gevel van a naar b (x, y) tussen s0 en s1 langs de gevel;
// `out` is de normaal naar buiten, z0 en z1 in NAP.
const cut = (a, b, out, s0, s1, z0, z1) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const at = (s, depth, nap) => [a[0] + d[0] * s - out[0] * depth, a[1] + d[1] * s - out[1] * depth, rel(nap)];
  const head = GLASS.depth * GLASS.slope;
  return hull([s0, s1].flatMap((s) => [
    at(s, -GLASS.out, z0),
    at(s, GLASS.depth, z0),
    at(s, GLASS.depth, z1 - head),
    at(s, -GLASS.out, z1 + GLASS.out * GLASS.slope),
  ]));
};
const W = [-1, 0];
const E = [1, 0];
const N = [0, 1];
const S = [0, -1];
// Vensterband per kantoorlaag: borstwering 1,05 m, glas 1,75 m.
const floorBand = (k) => [BODY.soffit + k * FLOOR_H + 1.05, BODY.soffit + k * FLOOR_H + 2.8];
const bands = (a, b, out, floors, inset = 1.0) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return floors.map((k) => cut(a, b, out, inset, len - inset, ...floorBand(k)));
};
// Lamellenveld: verticale sleuven van 1,0 m om de 2,0 m, van z0 tot z1.
const fins = (a, b, out, starts, z0, z1) => starts.map((s) => cut(a, b, out, s, s + 1.0, z0, z1));
const ALL = [0, 1, 2];
const FIN_Z = [WING.roof + 0.9, BODY.roof - 0.6];
const NORTH_FINS = 45.8; // begin van het lamellenveld aan de oostgevel (foto's)
const bodyGlass = [
  // Romp 1961, west- en oostgevel: ten zuiden van de vleugel, en van de
  // vleugel tot de hals. Boven de vleugel het lamellenveld.
  ...[[-BODY.half, W], [BODY.half, E]].flatMap(([x, out]) => [
    ...bands([x, BODY.south], [x, -WING.half], out, ALL),
    ...bands([x, WING.half], [x, out === E ? NORTH_FINS : BODY.north], out, ALL),
  ]),
  // Lamellenveld met de vluchtbalkons aan het noordeinde van de oostgevel.
  ...fins([BODY.half, NORTH_FINS], [BODY.half, BODY.north], E, [0.6, 2.6, 4.6], BODY.soffit + 1.05, BODY.roof - 0.7),
  ...fins([-BODY.half, -WING.half], [-BODY.half, WING.half], W, [1.2, 3.2, 5.2, 7.2, 9.2, 11.2], ...FIN_Z),
  ...fins([BODY.half, -WING.half], [BODY.half, WING.half], E, [1.2, 3.2, 5.2, 7.2], ...FIN_Z),
  // Kop van de neus: twee glazen hoektraveeën met een lamellenveld ertussen.
  ...bands([-BODY.half, BODY.south], [-1.9, BODY.south], S, ALL, 0.6),
  ...bands([1.9, BODY.south], [BODY.half, BODY.south], S, ALL, 0.6),
  ...fins([-BODY.half, BODY.south], [BODY.half, BODY.south], S, [4.5, 6.5], BODY.soffit + 1.05, BODY.roof - 0.7),
  // Staart van 1989: banden tussen de twee dichte eindtraveeën.
  ...bands([-TAIL.half, TAIL.bays[0]], [-TAIL.half, TAIL.bays[1]], W, ALL),
  ...bands([TAIL.half, TAIL.bays[0]], [TAIL.half, TAIL.bays[1]], E, ALL),
];
// Vleugels: één band (bovenlichten en ramen) per langsgevel, op de hoogte
// van de onderste band van de romp.
const WING_BAND = floorBand(0);
const wingGlass = [[WING.west + HEAD.thick, -BODY.half], [BODY.half, WING.east - HEAD.thick]].flatMap(([x0, x1]) => [
  cut([x0, WING.half], [x1, WING.half], N, 1.0, x1 - x0 - 1.0, ...WING_BAND),
  cut([x0, -WING.half], [x1, -WING.half], S, 1.0, x1 - x0 - 1.0, ...WING_BAND),
]);

// ---------- samenstellen en controleren ----------
const shell = union([bodyUpper, tailUpper, wingSlab]).subtract(union([...bodyGlass, ...wingGlass]));
const building = union([
  shell, wingHeads, bodyBase, tailBase, neck, hall, eastBlock, ...columns, westBase, annex, stair, studios, roofParts,
]);
if (building.decompose().length !== 1) throw new Error("het model is niet één geheel");
// Ondervlakken: alleen de onderkant van de vleugels (+13,85 tot +14,7 m) en
// van de kantoorlagen van de romp (+14,7 m). Alles daaronder staat op de grond.
const hanging = downFaces(building, BASE);
const lowest = Math.min(...hanging.map((g) => g.z));
if (lowest < rel(WING.soffitSpine - 0.15)) throw new Error(`ondervlak onder de vleugels: ${JSON.stringify(hanging)}`);
console.log("ondervlakken (z boven maaiveld: m2)", JSON.stringify(hanging.map((g) => [g.z, g.area])));

const box3 = building.boundingBox();
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:omroepgebouw", building]],
  title: "Wereldomroepgebouw Hilversum",
  catalog: {
    name: "Wereldomroepgebouw",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Op het maaiveld direct naast de romp, ten noorden en ten zuiden van de
    // vleugels (AHN-DTM NAP +9,4 m); niet in het verdiepte terrein aan de
    // noordkant (+5,9 m) en niet op het terras voor de entree (+10,2 m).
    groundSamplePoints: [[12.5, 13.7], [-15.5, 13.7], [16.5, -16.3], [-19.5, -16.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0402100001496086"],
    description:
      "GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt de oorsprong op RD (139973,95, 472882,72), het kruispunt van de as van de romp en de as van de vleugels, op het maaiveld aan de zuid- en oostkant (NAP +9,4 m). +X wijst 14,42 graden noord van oost langs de vleugels, +Y langs de romp naar het noordnoordwesten. Eén node building:omroepgebouw: de romp van drie kantoorlagen (NAP +14,7 tot +25,27 m, 12 m breed) op een onderbouw die 1,2 m terugligt, met de neus die 3,6 m over de grote studio kraagt; de dwarsvleugel van één bouwlaag (dak +18,34 m, onderkant +13,95 tot +14,7 m, 14,4 bij 91,9 m) met dichte kopwanden, aan de oostkant open op kolommen naast de entreehal, aan de westkant op een dichte onderbouw met aanbouw en buitentrap; de zeshoekige studio's (+13,14 tot +13,29 m) met dakbak en lichtkoepels; de staart van 1989 met de hals, de kern (+28,23 m) en de vluchttrap; de liftmachinekamer (+28,48 m), de trappentoren (+28,43 m, kap +28,95 m) en de luchtkanalen op de daken. Vensterbanden en lamellenvelden liggen 0,35 m terug. Onderkant op NAP +5,4 m, omdat het terrein aan de noordkant op +5,9 m ligt. De vleugels, de overstek van de romp en de neus hangen vrij. Vervangt de PDOK-reconstructie van het BAG-pand. Nodenaam klasse:label bepaalt de materiaalklasse.",
    realWorld: {
      lengthM: +(box3.max[1] - box3.min[1]).toFixed(2),
      widthM: +(box3.max[0] - box3.min[0]).toFixed(2),
      highestPointNapM: +(box3.max[2] + GROUND_NAP).toFixed(2),
      rotationDeg: ANGLE,
      bodyRoofNapM: BODY.roof,
      bodySoffitNapM: BODY.soffit,
      bodyWidthM: BODY.half * 2,
      tailWidthM: +(TAIL.half * 2).toFixed(2),
      floorHeightM: +FLOOR_H.toFixed(3),
      wingRoofNapM: WING.roof,
      wingSoffitNapM: [WING.soffitSpine, WING.soffitEdge],
      wingWidthM: WING.half * 2,
      wingLengthM: +(WING.east - WING.west).toFixed(2),
      studioRoofsNapM: Object.fromEntries(Object.entries(STUDIO).map(([name, s]) => [name, s.roof])),
      neckCoreTopNapM: NECK.top,
      liftRoomTopNapM: 28.48,
      stairTowerTopNapM: 28.43,
      groundNapM: GROUND_NAP,
      sunkenYardNapM: 5.9,
      baseNapM: 5.4,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Wereldomroepgebouw",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/532255",
      "https://commons.wikimedia.org/wiki/Category:Wereldomroepgebouw",
      "PDOK BAG pand 0402100001496086, EPSG:28992: contour van romp, vleugels, studio's en aanbouw",
      "PDOK AHN DSM/DTM 0,5 m via WCS: dakhoogtes, dakopbouwen, buitentrap en maaiveld",
      "3D BAG (LoD2.2) van het pand: dakvlakken ter controle",
      "PDOK luchtfoto (Actueel_orthoHR)",
    ],
  },
});
