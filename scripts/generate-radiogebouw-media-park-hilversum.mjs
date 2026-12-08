// Genereert een vereenvoudigd, gesloten 3D-model van het Muziekpaviljoen op
// het Media Park in Hilversum (Frits Spitsstraat 1 en 3; P.J. Elling,
// 1962-1966; later Audiocentrum, gebouw 1), met de kelder van 2011 onder het
// groene dak en het aangebouwde schotelgebouw Media Parkboulevard 7. Alle
// maten zijn meters op ware grootte.
//
//   node scripts/generate-radiogebouw-media-park-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-radiogebouw-media-park-hilversum.mjs --scale 2000
//
// Het complex staat in een helling. Het maaiveld ligt aan de zuidwestkant op
// NAP +12,3 m en zakt naar +6,4 m langs de noordgevel. De kelder (2011, voor
// regiewagens) vult dat hoogteverschil: het dek ligt aan de zuidwestkant
// gelijk met het voorplein en staat aan de noordkant 5,9 m boven het maaiveld.
// - Op het dek ligt een grasdak van 2.161 m2 in een L-vorm om de bebouwing. Het
//   is vlak: het kleinste-kwadratenvlak door het AHN helt 0,06 procent. Het is
//   een eigen node van klasse vegetation met BGT-attributen.
// - Het voorplein en het binnenhof (in de BGT één wegdeel, voetpad) zijn een
//   eigen node van klasse road met de attributen van dat wegdeel.
// - Twee vleugels van twee lagen (wit metselwerk, dunne overstekende
//   dakplaten): de zuidvleugel met de glazen hal en de middenvleugel, elk met
//   een hogere strook en een lager deel met een flauw zadeldak. Daartussen het
//   binnenhof met vijf plantenbakken en aan de oostkant de glazen entreehal.
//   Naar het oosten een gang met een luifel richting Beeld en Geluid.
// - Aan de noordoostkant het schotelgebouw (BAG-pand 618013, 1994) met zes
//   grote en drie kleine schotels.
//
// Gebouwstelsel = modelstelsel: oorsprong RD (140290, 471880) midden in de
// middenvleugel, +X (u) op 10,33 graden in RD (oostnoordoost, langs de
// vleugels; BAG-randen 10,2 tot 10,5, de dakranden in het AHN lopen in dit
// stelsel recht), +Y (v) naar het noordnoordwesten, Z omhoog met z = 0 op het
// maaiveld langs de noordgevel (NAP +6,42 m).
//
// Bronnen: BAG-panden 0402100001618018 en 0402100001618013 en BGT-pand
// G0402.855ea64ded4c4eb0bf587d732ddcb7a4 (wanden), BGT-wegdeel
// G0402.b5b23aa4cf4d421eb4561004984daed6 (dek en binnenhof), AHN DSM/DTM 0,5 m
// (PDOK WCS) in het gebouwstelsel uitgelezen voor alle hoogtes, dakvlakken,
// dakranden, plantenbakken, luifel en schotels, de 3D BAG (LoD2.2 op AHN5,
// 2023) als controle, de PDOK-luchtfoto (Actueel_orthoHR) voor het gras, de
// daklichten, de dakkasten en de schotels, het PDOK-terrein voor het maaiveld,
// en foto's van Wikimedia Commons (alleen als referentie) voor de gevels.
import { Manifold, CrossSection, ccw, prism, rect, circle, union, check, downFaces, toStl, scale, flag } from "./efteling-kit.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "radiogebouw-media-park-hilversum";
const ORIGIN = [140290, 471880];
const AXIS_DEG = 10.33;
const X_AXIS = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)].map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) ----------
const GROUND_NAP = 6.42; // maaiveld langs de noordgevel (AHN-DTM 6,36 tot 6,51; PDOK-terrein 49,63 tot 49,69 m ellipsoïdisch)
const BASE = -3.0; // onderkant van het model, 3 m onder dat maaiveld
const TOP = 40; // bovengrens voor snijblokken
const z = (nap) => nap - GROUND_NAP;

// ---------- kelderdek ----------
const EAST = 31.95; // oostgevel van beide vleugels (BAG 31,99; BGT 31,92)
const WEST = -21.08; // westgevel van beide vleugels
const DECK = { rect: [-44.31, -26.98, 19.22, 51.28], nap: 12.32 }; // grindrand 12,31, voorplein 12,33
// Dekstrook ten noorden van de middenvleugel, tot de zuidgevel van het schotelgebouw.
const DECK_STRIP = [[19.22, 18.32], [EAST, 18.32], [EAST, 25.18], [26.18, 25.18], [26.18, 25.86], [19.22, 25.86]];
// Grasdak: L-vorm binnen een grindrand van 1,8 tot 2,7 m. Kleinste-kwadratenvlak
// door het AHN-DSM (8000 cellen, rms 0,035 m): NAP = 12,553 - 0,00020 u - 0,00054 v.
const GRASS = {
  outline: [[-42.5, -7.4], [-23.5, -7.4], [-23.5, 22.5], [16.5, 22.5], [16.5, 49.5], [-42.5, 49.5]],
  plane: { nap0: 12.553, du: -0.0002, dv: -0.00054 },
  under: 0.3, // de graslaag begint 0,3 m onder de grindrand
};
// Voorplein (gelijk met de straat) en binnenhof: bestrating als laag van 0,5 m.
const PAVING = 0.5;
const FORECOURT = [-44.31, -26.98, -23.0, -7.6];
const STEPS = { v: [-25.0, -10.5], treads: [[-23.0, -22.05, 12.56], [-22.05, WEST, 12.8]] }; // 0,73 m in drie optreden
const COURT = { rect: [WEST, -26.98, 22.18, -7.54], nap: 13.05 };
// Vijf plantenbakken op een rij (AHN: 2,5 x 2,4 m, bovenkant +13,68).
const PLANTERS = { u: [-15.4, -8.25, -1.1, 6.15, 13.4], v: -17.4, size: [2.5, 2.4], nap: 13.68 };
const STOOP = { rect: [19.6, -15.6, 21.25, -11.6], nap: 13.55 }; // bordes voor de entree
const PORCH = { rect: [21.25, -14.68, 22.18, -12.57], nap: 16.2 }; // tochtportaal (BGT), hoogte geschat

// ---------- vleugels ----------
const EAVE = 0.5; // dikte van de overstekende dakplaat
// Zuidvleugel: kopblok en hoge strook (+21,02) als L, daarvoor de glazen hal met een flauw zadeldak.
const SOUTH = {
  head: [WEST, -52.94, -12.9, -26.98],
  strip: [-12.9, -36.6, EAST, -26.98],
  highNap: 21.02,
  hall: [-12.9, -53.8, EAST, -36.6],
  // Dakvlakken van de hal uit het AHN (rms 0,034 en 0,036 m): nok op v = -43,52, NAP +19,58.
  hallSouth: { nap0: 20.923, dv: 0.03091 },
  hallNorth: { nap0: 17.872, dv: -0.0392 },
  overhang: { west: 0.5, south: 0.65, hallSouth: 1.1, north: 0.5, east: 0.4 },
};
// Middenvleugel: hoge strook (+21,00) aan het binnenhof, lager deel met flauw zadeldak, laag oostblok.
const MIDDLE = {
  high: [WEST, -7.54, EAST, 2.0],
  highNap: 21.0,
  low: [WEST, 2.0, 26.8, 18.32],
  // Dakvlakken uit het AHN (rms 0,033 en 0,026 m): nok op v = 11,50, NAP +19,56.
  lowSouth: { nap0: 19.289, dv: 0.02352 },
  lowNorth: { nap0: 19.968, dv: -0.03554 },
  east: [26.8, 2.0, EAST, 18.32],
  eastNap: 17.47,
  overhang: { west: 0.5, south: 0.85, north: 1.2, east: 0.4 },
};
const HALL = { rect: [22.18, -26.98, EAST, -7.54], nap: 17.47, overhang: 0.6 }; // glazen entreehal
const LINK = { rect: [EAST, -19.25, 50.19, -11.64], nap: 17.0 }; // gang naar het oosten
// Luifel ten noorden van de gang (BGT-gebouwinstallatie; AHN: bovenkant +13,45): plaat op vier kolommen.
const CANOPY = { rect: [EAST, -11.64, 50.19, -5.0], nap: 13.45, thick: 0.5, columns: [34.5, 39.5, 44.5, 49.3], column: 0.9 };
// Schotelgebouw Media Parkboulevard 7 (BAG-pand 618013).
const DISH_BUILDING = { rect: [26.18, 25.18, 39.6, 60.57], nap: 16.62 };
// Schotels [u, v, straal]: zes grote in twee rijen en drie kleine (AHN-toppen +18,1 tot +19,5; luchtfoto).
const DISHES = [
  [28.6, 48.0, 1.7], [33.0, 48.0, 1.7], [37.2, 48.0, 1.7],
  [28.2, 38.0, 1.7], [33.0, 38.0, 1.7], [37.8, 38.0, 1.7],
  [30.3, 44.5, 1.0], [37.0, 44.8, 1.0], [30.5, 35.5, 1.0],
];
const DISH = { elevation: 30, thick: 0.5, foot: 1.2 }; // de schotels kijken naar het zuiden, 30 graden boven de horizon (geschat)
const COOLER = { rect: [29.6, 26.2, 36.2, 29.8], height: 0.4 }; // koelunit met twee ventilatoren (AHN +0,3 m)

// ---------- dakdetails ----------
const SKYLIGHT = { size: 1.1, height: 0.35 };
const SOUTH_SKYLIGHTS = { first: -11.6, pitch: 3.62, count: 12, v: -38.2 }; // rij koepels op het haldak
const MIDDLE_SKYLIGHTS = { first: -19.2, pitch: 3.63, count: 13, v: 2.9 }; // rij koepels langs de dakopstand
const ROOF_BOXES = [
  // [u0, v0, u1, v1, NAP-bovenkant]
  [-20.6, -32.7, -17.4, -31.4, 21.75], // kast op het kopblok
  [28.4, -4.7, 29.7, -2.4, 21.65], // kast op de middenvleugel
  [20.0, 5.6, 21.2, 6.8, 19.85], // twee luiken op het lage dak
  [23.6, 5.6, 24.8, 6.8, 19.85],
];

// ---------- gevels (nissen van 0,3 m; ritme naar foto's geschat) ----------
const NICHE = 0.3;
const WINDOW = { width: 1.7, rows: [[13.95, 15.65], [17.25, 18.95]] };
const GLASS_HALL = { bays: 13, mullion: 0.6, rows: [[13.4, 15.55], [16.45, 18.55]] }; // glaspui met rode borstwering ertussen
const ENTRANCE = { bays: 7, mullion: 0.5, rows: [[13.45, 16.6]] };

// ---------- hulpfuncties ----------
const block = ([u0, v0, u1, v1], z0, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const grow = ([u0, v0, u1, v1], { west = 0, south = 0, east = 0, north = 0 }) => [u0 - west, v0 - south, u1 + east, v1 + north];
// Alles onder het vlak NAP = nap0 + du u + dv v, boven een veelhoek.
const roofPlane = (poly, { nap0, du = 0, dv = 0 }) => {
  const n = Math.hypot(du, dv, 1);
  return prism(poly, BASE, TOP).trimByPlane([du / n, dv / n, -1 / n], -z(nap0) / n);
};
const planeNap = ({ nap0, du = 0, dv = 0 }, u, v) => nap0 + du * u + dv * v;
// Bouwdeel met overstekende dakplaat: wanden tot onder de plaat, daarboven het dak over de grotere rechthoek.
const wing = (walls, eaves, roofs, underNap) => {
  const roof = roofs.map((plane) => roofPlane(rect(...eaves), plane)).reduce((a, b) => a.intersect(b));
  return roof.intersect(union([block(walls, BASE - 1, TOP), block(eaves, z(underNap), TOP)]));
};

// ---------- kelder en dek ----------
const grassTop = roofPlane(GRASS.outline, GRASS.plane);
const deck = union([
  block(DECK.rect, BASE, z(DECK.nap)),
  prism(DECK_STRIP, BASE, z(DECK.nap)),
  grassTop,
  ...STEPS.treads.map(([u0, u1, nap]) => block([u0, STEPS.v[0], u1, STEPS.v[1]], BASE, z(nap))),
  block(COURT.rect, BASE, z(COURT.nap)),
  ...PLANTERS.u.map((u) => block([u - PLANTERS.size[0] / 2, PLANTERS.v - PLANTERS.size[1] / 2, u + PLANTERS.size[0] / 2, PLANTERS.v + PLANTERS.size[1] / 2], BASE, z(PLANTERS.nap))),
  block(STOOP.rect, BASE, z(STOOP.nap)),
  block(PORCH.rect, BASE, z(PORCH.nap)),
]);

// ---------- zuidvleugel ----------
const southHigh = union([
  wing(SOUTH.head, grow(SOUTH.head, { west: SOUTH.overhang.west, south: SOUTH.overhang.south, north: SOUTH.overhang.north }), [{ nap0: SOUTH.highNap }], SOUTH.highNap - EAVE),
  wing(SOUTH.strip, grow(SOUTH.strip, { north: SOUTH.overhang.north, east: SOUTH.overhang.east }), [{ nap0: SOUTH.highNap }], SOUTH.highNap - EAVE),
]);
const hallEaves = grow(SOUTH.hall, { south: SOUTH.overhang.hallSouth, east: SOUTH.overhang.east });
const hallEaveNap = planeNap(SOUTH.hallSouth, 0, hallEaves[1]);
const southHall = wing(SOUTH.hall, hallEaves, [SOUTH.hallSouth, SOUTH.hallNorth], hallEaveNap - EAVE);

// ---------- middenvleugel ----------
const middleHigh = wing(MIDDLE.high, grow(MIDDLE.high, { west: MIDDLE.overhang.west, south: MIDDLE.overhang.south, east: MIDDLE.overhang.east }), [{ nap0: MIDDLE.highNap }], MIDDLE.highNap - EAVE);
const lowEaves = grow(MIDDLE.low, { west: MIDDLE.overhang.west, north: MIDDLE.overhang.north });
const lowEaveNap = planeNap(MIDDLE.lowNorth, 0, lowEaves[3]);
const middleLow = wing(MIDDLE.low, lowEaves, [MIDDLE.lowSouth, MIDDLE.lowNorth], lowEaveNap - EAVE);
const middleEast = block(MIDDLE.east, BASE, z(MIDDLE.eastNap));

// ---------- entreehal, gang en luifel ----------
const hall = wing(HALL.rect, grow(HALL.rect, { west: HALL.overhang }), [{ nap0: HALL.nap }], HALL.nap - EAVE);
const link = block(LINK.rect, BASE, z(LINK.nap));
const canopySlab = block(CANOPY.rect, z(CANOPY.nap - CANOPY.thick), z(CANOPY.nap));
const canopyColumns = CANOPY.columns.map((u) => block([u - CANOPY.column / 2, CANOPY.rect[3] - CANOPY.column, u + CANOPY.column / 2, CANOPY.rect[3]], BASE, z(CANOPY.nap - CANOPY.thick) + 0.1));

// ---------- schotelgebouw ----------
const dishRoof = z(DISH_BUILDING.nap);
const dish = ([u, v, r]) => {
  // Schijf met de as naar het zuiden (-v), `elevation` graden boven de horizon, op een voet.
  const tilt = 90 - DISH.elevation;
  const lift = r * Math.sin((tilt * Math.PI) / 180) + 0.25;
  const disc = Manifold.cylinder(DISH.thick, r, r, 28, true).rotate([tilt, 0, 0]).translate([u, v, dishRoof + lift]);
  const foot = block([u - DISH.foot / 2, v - DISH.foot / 2, u + DISH.foot / 2, v + DISH.foot / 2], dishRoof - 0.2, dishRoof + 0.3);
  return Manifold.hull([disc, foot]);
};
const dishBuilding = union([
  block(DISH_BUILDING.rect, BASE, dishRoof),
  ...DISHES.map(dish),
  block(COOLER.rect, dishRoof - 0.2, dishRoof + COOLER.height),
]).asOriginal();

// ---------- dakdetails ----------
const skylight = (u, v, roofNap) => block([u - SKYLIGHT.size / 2, v - SKYLIGHT.size / 2, u + SKYLIGHT.size / 2, v + SKYLIGHT.size / 2], z(roofNap) - 0.3, z(roofNap) + SKYLIGHT.height);
const roofDetails = [
  ...Array.from({ length: SOUTH_SKYLIGHTS.count }, (_, k) => skylight(SOUTH_SKYLIGHTS.first + SOUTH_SKYLIGHTS.pitch * k, SOUTH_SKYLIGHTS.v, planeNap(SOUTH.hallNorth, 0, SOUTH_SKYLIGHTS.v))),
  ...Array.from({ length: MIDDLE_SKYLIGHTS.count }, (_, k) => skylight(MIDDLE_SKYLIGHTS.first + MIDDLE_SKYLIGHTS.pitch * k, MIDDLE_SKYLIGHTS.v, planeNap(MIDDLE.lowSouth, 0, MIDDLE_SKYLIGHTS.v))),
  ...ROOF_BOXES.map(([u0, v0, u1, v1, nap]) => block([u0, v0, u1, v1], z(nap) - 1.2, z(nap))),
];

// ---------- gevelnissen ----------
const niches = [];
// Nis in een gevel langs u (vast v) of langs v (vast u); `out` is de buitenrichting (+1 of -1).
const niche = (axis, at, out, c, width, [nap0, nap1], depth = NICHE) => {
  const a = [at - out * depth, at + out * 0.7].sort((p, q) => p - q);
  const b = [c - width / 2, c + width / 2];
  niches.push(axis === "v" ? block([b[0], a[0], b[1], a[1]], z(nap0), z(nap1)) : block([a[0], b[0], a[1], b[1]], z(nap0), z(nap1)));
};
const windows = (axis, at, out, first, pitch, count, rows = WINDOW.rows, width = WINDOW.width) => {
  for (let k = 0; k < count; k++) for (const row of rows) niche(axis, at, out, first + pitch * k, width, row);
};
// Glazen hal, zuidgevel: dertien traveeën, twee stroken glas met de rode borstwering ertussen.
{
  const bay = (SOUTH.hall[2] - SOUTH.hall[0]) / GLASS_HALL.bays;
  windows("v", SOUTH.hall[1], -1, SOUTH.hall[0] + bay / 2, bay, GLASS_HALL.bays, GLASS_HALL.rows, bay - GLASS_HALL.mullion);
}
// Kopblok, westgevel: vier vensters per laag en de glasstrook van het trappenhuis.
windows("u", WEST, -1, -50.0, 4.4, 4);
niche("u", WEST, -1, -30.6, 1.3, [13.4, 20.2]);
// Oostgevel van de zuidvleugel en van de hoge strook van de middenvleugel: één glasstrook.
niche("u", EAST, 1, -40.5, 1.6, [13.4, 18.55]);
niche("u", EAST, 1, -3.4, 1.6, [13.4, 20.2]);
// Gevels aan het binnenhof.
windows("v", SOUTH.strip[3], 1, -18.0, 3.6, 11);
windows("v", MIDDLE.high[1], -1, -18.7, 3.4, 12);
// Middenvleugel: westgevel en noordgevel (boven het grasdak), oostblok.
windows("u", WEST, -1, -4.5, 4.4, 5);
windows("v", MIDDLE.low[3], 1, -19.4, 3.6, 13, [[13.95, 15.65], [16.9, 18.5]]);
windows("u", EAST, 1, 4.0, 3.6, 4, [[14.3, 15.9]]);
// Entreehal, westgevel: zeven glastraveeën; het tochtportaal staat in de vierde.
{
  const bay = (HALL.rect[3] - HALL.rect[1]) / ENTRANCE.bays;
  for (let k = 0; k < ENTRANCE.bays; k++) if (k !== 4) niche("u", HALL.rect[0], -1, HALL.rect[1] + bay * (k + 0.5), bay - ENTRANCE.mullion, ENTRANCE.rows[0]);
}

// ---------- samenvoegen ----------
const raw = union([deck, southHigh, southHall, middleHigh, middleLow, middleEast, hall, link, canopySlab, ...canopyColumns, ...roofDetails]).subtract(union(niches));

// Gras en bestrating zijn de bovenste laag van het dek; het gebouw houdt
// daaronder op. Zo delen de onderdelen geen bovenvlak (geen z-fighting) en
// tellen de volumes op tot het geheel.
const cs = (pts) => new CrossSection([ccw(pts)]);
const column = (plan, z0, z1) => Manifold.extrude(plan, z1 - z0).translate([0, 0, z0]);
const grassCut = column(cs(GRASS.outline), z(DECK.nap - GRASS.under), z(GRASS.plane.nap0) + 1);
const courtPlan = cs(rect(...COURT.rect))
  .subtract(CrossSection.union(PLANTERS.u.map((u) => cs(rect(u - PLANTERS.size[0] / 2, PLANTERS.v - PLANTERS.size[1] / 2, u + PLANTERS.size[0] / 2, PLANTERS.v + PLANTERS.size[1] / 2)))))
  .subtract(cs(rect(...STOOP.rect)))
  .subtract(cs(rect(...PORCH.rect)));
// De kolommen van plein, treden en binnenhof overlappen elkaar in plattegrond
// (0,05 tot 0,3 m), zodat de bestrating één aaneengesloten volume is.
const LAP = 0.05;
const pavingCut = union([
  column(cs(rect(FORECOURT[0], FORECOURT[1], FORECOURT[2] + LAP, FORECOURT[3])), z(DECK.nap - PAVING), z(DECK.nap)),
  ...STEPS.treads.map(([u0, u1, nap], k) => column(cs(rect(u0, STEPS.v[0], u1 + (k ? 0 : LAP), STEPS.v[1])), z((k ? STEPS.treads[k - 1][2] : DECK.nap) - PAVING), z(nap))),
  column(courtPlan, z(COURT.nap - PAVING), z(COURT.nap)),
  column(cs(rect(WEST - 0.3, STEPS.v[0], WEST, STEPS.v[1])), z(COURT.nap - PAVING), z(COURT.nap)),
]);
const grass = raw.intersect(grassCut).asOriginal();
const paving = raw.intersect(pavingCut).asOriginal();
const building = raw.subtract(grassCut).subtract(pavingCut).asOriginal();

const nodes = [
  ["building:Muziekpaviljoen met kelderdek, zuidvleugel, middenvleugel, entreehal, gang en luifel", building],
  // Het grasdak ligt in de BGT onder het wegdeel van het dek; de attributen zijn
  // die van een gazon in de PDOK-terreintegels (groenvoorziening, gras- en kruidachtigen).
  ["vegetation:grasdak", grass, { bgt_fysiekvoorkomen: "groenvoorziening", plus_fysiekvoorkomen: "gras- en kruidachtigen" }],
  // Voorplein, trap en binnenhof: BGT-wegdeel G0402.b5b23aa4cf4d421eb4561004984daed6.
  ["road:voorplein en binnenhof", paving, { bgt_functie: "voetpad", bgt_fysiekvoorkomen: "open verharding" }],
  ["building:schotelgebouw Media Parkboulevard 7", dishBuilding],
];

// ---------- controles ----------
const report = check(nodes, BASE);
for (const [name, solid] of nodes) if (solid.decompose().length !== 1) throw new Error(`${name}: niet één geheel`);
const whole = union(nodes.map(([, solid]) => solid));
if (whole.status() !== "NoError") throw new Error(`Geheel kapot: ${whole.status()}`);
const pieces = whole.decompose();
if (pieces.length !== 1) throw new Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
const sum = nodes.reduce((total, [, solid]) => total + solid.volume(), 0);
if (Math.abs(sum - whole.volume()) > 0.5) throw new Error(`Onderdelen overlappen: ${sum.toFixed(2)} tegen ${whole.volume().toFixed(2)} m3`);
console.log("ondervlakken > 5 m2 (gebouw):", JSON.stringify(downFaces(building, BASE).filter((g) => g.area > 5)));

// ---------- printvorm voor de losse STL ----------
// De luifel hangt 3,4 m vrij boven het maaiveld; in de losse STL is de ruimte
// eronder dicht. De GLB houdt de open vorm; de export van de webshop vult zelf op.
const printModel = union([whole, block(CANOPY.rect, BASE, z(CANOPY.nap) - 0.1)]).asOriginal();
if (printModel.status() !== "NoError" || printModel.decompose().length !== 1) throw new Error("Printvorm kapot");

// ---------- GLB (glTF 2.0, meters, Y omhoog, attributen in extras) ----------
function toGlb(namedParts, generator) {
  const chunks = [];
  let byteLength = 0;
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const gltfNodes = [];
  const pushView = (typedArray, target) => {
    const bytes = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const padded = Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
    bufferViews.push({ buffer: 0, byteOffset: byteLength, byteLength: bytes.length, target });
    chunks.push(padded);
    byteLength += padded.length;
    return bufferViews.length - 1;
  };
  for (const [name, solid, attributes] of namedParts) {
    // Vertexnormalen met scherpe randen boven 40 graden.
    const mesh = solid.calculateNormals(0, 40).getMesh();
    const stride = mesh.numProp;
    const count = mesh.vertProperties.length / stride;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    const v = mesh.vertProperties;
    for (let i = 0; i < count; i++) {
      // Z omhoog (model) naar Y omhoog (glTF): (x, y, z) -> (x, z, -y).
      const p = [v[i * stride], v[i * stride + 2], -v[i * stride + 1]];
      const n = stride >= 6 ? [v[i * stride + 3], v[i * stride + 5], -v[i * stride + 4]] : [0, 1, 0];
      for (let a = 0; a < 3; a++) {
        positions[i * 3 + a] = p[a];
        normals[i * 3 + a] = n[a];
        min[a] = Math.min(min[a], p[a]);
        max[a] = Math.max(max[a], p[a]);
      }
    }
    const indices = Uint32Array.from(mesh.triVerts);
    const positionView = pushView(positions, 34962);
    const normalView = pushView(normals, 34962);
    const indexView = pushView(indices, 34963);
    accessors.push(
      { bufferView: positionView, componentType: 5126, count, type: "VEC3", min, max },
      { bufferView: normalView, componentType: 5126, count, type: "VEC3" },
      { bufferView: indexView, componentType: 5125, count: indices.length, type: "SCALAR" },
    );
    const base = accessors.length - 3;
    meshes.push({ name, primitives: [{ attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, mode: 4 }] });
    gltfNodes.push({ name, mesh: meshes.length - 1, ...(attributes ? { extras: { attributes } } : {}) });
  }
  const json = Buffer.from(
    JSON.stringify({
      asset: { version: "2.0", generator },
      scene: 0,
      scenes: [{ nodes: gltfNodes.map((_, i) => i) }],
      nodes: gltfNodes,
      meshes,
      buffers: [{ byteLength }],
      bufferViews,
      accessors,
    }),
  );
  const jsonPadded = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + jsonPadded.length + 8 + bin.length, 8);
  const chunkHeader = (length, type) => {
    const b = Buffer.alloc(8);
    b.writeUInt32LE(length, 0);
    b.writeUInt32LE(type, 4);
    return b;
  };
  return Buffer.concat([header, chunkHeader(jsonPadded.length, 0x4e4f534a), jsonPadded, chunkHeader(bin.length, 0x004e4942), bin]);
}

// ---------- wegschrijven ----------
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), slug);
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, `${slug}.glb`), toGlb(nodes, `NederPrint generate-${slug}.mjs (manifold-3d)`));

const stlName = `${slug}-1-${scale}.stl`;
{
  const solid = printModel.translate([0, 0, -BASE]);
  const { buffer, triangles } = toStl(solid, `NederPrint Muziekpaviljoen Hilversum 1:${scale} mm Z-up printvorm`);
  await writeFile(path.join(outDir, stlName), buffer);
  const bb = solid.boundingBox();
  report.stl = {
    file: stlName,
    status: solid.status(),
    genus: solid.genus(),
    triangles,
    volumeCm3: +((solid.volume() / scale ** 3) * 1e6).toFixed(2),
    extraVsModelPct: +((solid.volume() / whole.volume() - 1) * 100).toFixed(2),
    sizeMm: [0, 1, 2].map((i) => +(((bb.max[i] - bb.min[i]) * 1000) / scale).toFixed(1)),
  };
}
report.whole = { genus: whole.genus(), parts: pieces.length, triangles: whole.numTri(), volumeM3: +whole.volume().toFixed(1) };

const grassArea = +cs(GRASS.outline).area().toFixed(0);
const grassSlope = Math.hypot(GRASS.plane.du, GRASS.plane.dv);
await writeFile(
  path.join(outDir, `${slug}.json`),
  JSON.stringify(
    {
      name: "Muziekpaviljoen",
      file: `${slug}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      groundOffsetMetres: 0,
      // Het maaiveld langs de noordgevel, 2,2 m buiten de keldergevel (PDOK-terrein
      // 49,63 tot 49,69 m ellipsoïdisch). Het voorplein aan de zuidwestkant ligt
      // 5,9 m hoger: daar wordt niet bemonsterd.
      groundSamplePoints: [[-30, 53.5], [-24, 53.5], [-18, 53.5], [-12, 53.5]],
      groundHeight: 49.63,
      replacesBuildings: ["NL.IMBAG.Pand.0402100001618018", "NL.IMBAG.Pand.0402100001618013"],
      // Het BGT-wegdeel (voetpad) dat het hele kelderdek en het binnenhof beslaat.
      // PDOK interpoleert het als schuin vlak van NAP +12,95 naar +6,0 dwars door
      // de kelder; het model vervangt het met het dek, het gras en de bestrating.
      replacesTerrain: ["G0402.b5b23aa4cf4d421eb4561004984daed6"],
      description:
        "Oorsprong midden in de middenvleugel, z = 0 op het maaiveld langs de noordgevel (NAP +6,42 m), +X op 10,33 graden in RD langs de vleugels naar het oostnoordoosten, +Y naar het noordnoordwesten. Het complex staat in een helling: het kelderdek (NAP +12,32 m) ligt aan de zuidwestkant gelijk met het voorplein en staat aan de noordkant 5,9 m boven het maaiveld. Op het dek een vlak grasdak in een L-vorm (AHN-vlak +12,55 m, helling 0,06 procent), twee vleugels van twee lagen met overstekende dakplaten (hoge stroken +21,0 m, lage delen met flauwe zadeldaken tot +19,6 m), daartussen het binnenhof (+13,05 m) met vijf plantenbakken en de glazen entreehal (+17,47 m), een gang met luifel naar het oosten en aan de noordoostkant het aangebouwde schotelgebouw (+16,62 m) met negen schotels. Vier nodes: building (het Muziekpaviljoen met het dek), vegetation (het grasdak, met BGT-attributen), road (voorplein, trap en binnenhof, met de attributen van het BGT-wegdeel) en building (het schotelgebouw). Wanden uit BAG en BGT, alle hoogtes en dakvlakken uit het AHN; vensterritme, luifelkolommen en de stand van de schotels geschat.",
      printFiles: [stlName],
      realWorld: {
        groundNapM: GROUND_NAP,
        deckNapM: DECK.nap,
        grassRoof: { areaM2: grassArea, napM: GRASS.plane.nap0, slopePercent: +(grassSlope * 100).toFixed(3), slopeDegrees: +((Math.atan(grassSlope) * 180) / Math.PI).toFixed(3) },
        courtyardNapM: COURT.nap,
        southWing: { highNapM: SOUTH.highNap, hallRidgeNapM: 19.58, hallEavesNapM: [19.26, 19.31] },
        middleWing: { highNapM: MIDDLE.highNap, lowRidgeNapM: 19.56, lowEavesNapM: [19.33, 19.32], eastBlockNapM: MIDDLE.eastNap },
        entranceHallNapM: HALL.nap,
        linkNapM: LINK.nap,
        canopyNapM: CANOPY.nap,
        dishBuildingNapM: DISH_BUILDING.nap,
        dishes: DISHES.length,
        axisDegrees: AXIS_DEG,
        footprintM: [94.5, 115.47],
        estimates: [
          "vensters als nissen van 0,3 m: ritme en maat naar twee foto's van de zuid- en westkant; de gevels aan het binnenhof, de noordgevel van de middenvleugel en het oostblok zijn niet gefotografeerd en volgen hetzelfde ritme",
          "glazen hal: dertien traveeën en twee glasstroken in plaats van de werkelijke fijnere verdeling (circa 44 stijlen)",
          "overstekken van de dakplaten 0,4 tot 1,2 m en 0,5 m dik (AHN: gemengde strook langs de dakranden; in het echt dunner)",
          "luifel: plaat van 0,5 m op vier kolommen van 0,9 m; de kolommen zijn niet waargenomen",
          "tochtportaal van de entree: hoogte +16,2 m geschat",
          "schotels: zes van 3,4 m en drie van 2,0 m, 30 graden boven de horizon naar het zuiden, als schijf op een voet; plaats uit AHN en luchtfoto",
          "koepels 1,1 m in plaats van circa 0,9 m, 0,35 m hoog; traptreden van 0,95 m in plaats van de werkelijke treden",
          "graslaag 0,53 m en bestrating 0,5 m dik (onderdelen moeten een eigen volume hebben)",
        ],
      },
      sources: [
        "PDOK BAG panden 0402100001618018 (1966) en 0402100001618013 (1994), BGT (pand G0402.855ea64ded4c4eb0bf587d732ddcb7a4, wegdeel G0402.b5b23aa4cf4d421eb4561004984daed6, luifel G0402.5fc46f4fa96744d2a0df00ee9a586471), Actueel_orthoHR en het PDOK-terrein; 2026-12-08",
        "AHN DSM en DTM 0,5 m via de PDOK-WCS (service.pdok.nl/rws/ahn/wcs/v1_0, dsm_05m en dtm_05m)",
        "3D BAG LoD2.2 (api.3dbag.nl, op AHN5 2023) als controle op de dakniveaus en de gedeelde wand met pand 0402100001618013",
        "https://nl.wikipedia.org/wiki/Muziekpaviljoen (naam, P.J. Elling, 1962-1966, Audiocentrum gebouw 1, verbouwing 2011 met de kelder voor regiewagens, gemeentelijk monument GMH1326)",
        "https://www.wikidata.org/wiki/Q111724001",
        "https://www.openstreetmap.org/way/52652675 (Muziekpaviljoen, ref:bag 0402100001618018)",
        "https://commons.wikimedia.org/wiki/File:Muziekpaviljoen_te_Hilversum_vernieuwd.JPG (zuidwestkant, 2014; alleen als visuele referentie)",
        "https://commons.wikimedia.org/wiki/File:Hilversum_Audiocentrum1_Main_Entrance_1.jpg (entreehal, 2007; alleen als visuele referentie)",
        "https://commons.wikimedia.org/wiki/File:Media_Park,_Hilversum_2022-10-18.jpg (luchtfoto uit het zuidoosten, 2022; alleen als visuele referentie)",
      ],
    },
    null,
    2,
  ),
);
console.log(JSON.stringify({ ...report, origin: ORIGIN, xAxis: X_AXIS, grassAreaM2: grassArea }, null, 2));
