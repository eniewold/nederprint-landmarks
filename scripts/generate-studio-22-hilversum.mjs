// Studio 22, Media Park Hilversum (1990): de grootste televisiestudio van het
// park. De vrijwel vierkante studiohal met het flauwe zadeldak, de
// techniekstrook aan het expeditiehof met vier luchtbehandelingskasten, de
// lage zuidstrook met de luifels naar het Studiocentrum, de lage oostbouw en
// het zuidoostblok met de luchtkanalen op het dak, het kantoorblok aan de
// Willem Ruisweg met de strook naar het noorden en het glazen entreeportaal,
// en de trappentoren op de noordoosthoek tegen het RTL-gebouw.
//
//   node scripts/generate-studio-22-hilversum.mjs              # 1:1000 (standaard)
//   node scripts/generate-studio-22-hilversum.mjs --scale 2000
//   node scripts/generate-studio-22-hilversum.mjs --rtl-kop mee --out <map>
//
// Het model staat in het stelsel van het gebouw: de oorsprong ligt op RD
// (140220, 472472), in de studiohal, +X wijst 15,417 graden noord van oost
// (lengtegewogen richting van alle gevels in de BAG-contour, in het AHN-DSM
// aan de dakranden bevestigd), +Y naar het noordnoordwesten, naar het
// RTL-gebouw. Hoogtes staan in het script als NAP en worden met rel()
// omgerekend naar meters boven het expeditiehof aan de noord- en westkant
// (NAP +4,8 m). Aan de oost- en zuidkant ligt het maaiveld op +8,2 tot
// +8,3 m; het model loopt overal door tot NAP +4,3 m en het PDOK-terrein dekt
// de voet af waar het maaiveld hoger ligt.
//
// De bouwdelen zijn prisma's op de BAG-contour (in het AHN-DSM van 0,5 m aan
// de dakranden gecontroleerd), met de mediane dakhoogte per dakvlak. Het dak
// van de hal is een zadeldak van twee vlakken. Kasten en kanalen op de daken
// staan op hun plaats uit de luchtfoto met hun hoogte uit het DSM.
//
// BAG-pand 0402100001617966 en het RTL-pand 0402100001617965 overlappen: de
// kop van de hoge RTL-schijf (x 42,43 tot 57,46, y 26,79 tot 41,36) ligt in
// beide contouren. Het model van het RTL-gebouw
// (generate-rtl-gebouw-hilversum.mjs) bouwt die kop tot op het maaiveld en
// laat zijn glazen gevelstroken op de pandgrens (y = 41,4) ophouden; hier
// blijft de kop weg en lopen de stroken door. `--rtl-kop mee` bouwt hem wel.
import {
  box, downFaces, flag, prism, strip, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "studio-22-hilversum";
const ORIGIN = [140220, 472472];
const ANGLE = 15.417; // richting van +X in RD, graden noord van oost
const X_AXIS = [+Math.cos((ANGLE * Math.PI) / 180).toFixed(5), +Math.sin((ANGLE * Math.PI) / 180).toFixed(5)];
const GROUND_NAP = 4.8;
const rel = (nap) => +(nap - GROUND_NAP).toFixed(3);
const BASE = rel(4.3); // onderkant van het model, 0,5 m onder het expeditiehof
const RTL_HEAD = flag("--rtl-kop", "weg") === "mee";

// Blok van de onderkant tot een dakhoogte (NAP) op een rechthoek of veelhoek.
const blk = (x0, y0, x1, y1, nap) => box(x0, y0, BASE, x1, y1, rel(nap));
const poly = (pts, nap) => prism(pts, BASE, rel(nap));
// Dakopbouw: blok van 0,5 m onder het dak tot zijn bovenkant.
const onRoof = (x0, y0, x1, y1, roof, top) => box(x0, y0, rel(roof - 0.5), x1, y1, rel(top));
// Kanaal op een dak langs de lijn a → b.
const duct = (a, b, width, roof, top) => prism(strip(a, b, width, 0, Infinity), rel(roof - 0.5), rel(top));
// Prisma op een veelhoek met een hellend bovenvlak z = a x + b y + c (NAP).
const roofPlane = (solid, a, b, c) => {
  const n = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / n, b / n, -1 / n], -rel(c) / n);
};

// ---------- studiohal ----------
// Oost- en westgevel op de BAG-contour; de noord- en de zuidrand van het dak
// liggen in het DSM 0,5 m noordelijker (y = -23,6 en 29,2; BAG -24,12 en
// 28,72), bij gelijke diepte. Flauw
// zadeldak met de nok oost-west: mediaan per 2 m over de hele breedte +23,18
// op y = 2,0, aflopend met 0,0208 m per meter naar +22,64 aan de noord- en de
// zuidrand (bovenkant van de zonnepanelen). Borstwering aan de noordrand
// +23,46; langs de oost- en de westrand een opstand van 0,25 m.
const HALL = {
  x: [-34.9, 22.35], y: [-23.6, 29.2],
  ridgeY: 2.0, ridge: 23.18, slope: 0.0208,
  parapetNorth: 23.46, upstand: 0.25, edge: 0.9,
};
const gable = (x0, y0, x1, y1, lift = 0) => {
  const column = box(x0, y0, BASE, x1, y1, rel(HALL.ridge) + 5);
  const c = HALL.ridge + lift;
  return roofPlane(roofPlane(column, 0, HALL.slope, c - HALL.slope * HALL.ridgeY), 0, -HALL.slope, c + HALL.slope * HALL.ridgeY);
};
const hall = union([
  gable(HALL.x[0], HALL.y[0], HALL.x[1], HALL.y[1]),
  gable(HALL.x[0], HALL.y[0], HALL.x[0] + HALL.edge, HALL.y[1], HALL.upstand),
  gable(HALL.x[1] - HALL.edge, HALL.y[0], HALL.x[1], HALL.y[1], HALL.upstand),
  blk(HALL.x[0], HALL.y[1] - HALL.edge, HALL.x[1], HALL.y[1], HALL.parapetNorth),
]);

// ---------- techniekstrook aan het expeditiehof (noord) ----------
const NORTH = { x: [-26.77, 22.38], y: [HALL.y[1] - 0.5, 41.36], roof: 15.45 };
// Luchtbehandelingskasten op het dak: twee lange met een hogere kop aan de
// noordkant (de oostelijke met een verspringing) en twee korte ertussen.
const NORTH_PLANT = [
  [-15.5, 28.9, -13.2, 36.0, 16.9], [-15.6, 35.8, -13.0, 39.6, 17.75],
  [-10.4, 33.7, -7.7, 38.5, 17.0],
  [-4.7, 33.7, -2.3, 38.5, 17.0],
  [0.8, 28.9, 3.4, 31.9, 16.8], [1.6, 31.5, 4.0, 36.0, 16.95], [1.5, 35.8, 3.9, 39.6, 17.75],
  [-7.4, 29.3, -5.6, 30.7, 17.5],
];
const north = union([
  blk(NORTH.x[0], NORTH.y[0], NORTH.x[1], NORTH.y[1], NORTH.roof),
  ...NORTH_PLANT.map(([x0, y0, x1, y1, top]) => onRoof(x0, y0, x1, y1, NORTH.roof, top)),
]);

// ---------- zuidstrook ----------
// Tussen de hal en het Studiocentrum ligt een verdiepte hof (NAP +4,8 m) met
// twee patio's (gaten in de BAG-contour). Daarin staan de aanbouw tegen de
// hal, het entreeblok, twee kleine blokken en de golfplaatluifels van de
// overdekte gang langs het Studiocentrum en het Reportagecentrum. De open
// delen van de hof en de patio's blijven leeg: daar ligt het PDOK-terrein.
const SOUTH = {
  y1: HALL.y[0] + 0.5,
  annex: { x: [-10.42, 6.18], y0: -27.9, roof: 13.62 }, // zuidrand uit het DSM (BAG -28,24)
  // Zuidrand op de pandgrens met het Studiocentrum (BAG), dat daar met zijn hoge strook tegenaan staat.
  east: { ring: [[9.64, -33.11], [16.74, -33.26], [16.74, HALL.y[0] + 0.5], [9.64, HALL.y[0] + 0.5]], roof: 13.8 },
  entrance: { rect: [-7.79, -33.2, 1.4, -27.8], south: [-7.79, -35.1, 2.8, -33.1], roof: 8.37 },
  blockWest: { rect: [-32.7, -28.2, -26.3, HALL.y[0] + 0.5], roof: 8.33 },
  blockMid: { rect: [-20.1, -28.2, -17.81, HALL.y[0] + 0.5], roof: 11.05 },
  canopyEast: { rect: [1.3, -33.1, 9.74, -28.14], underAnnex: [1.3, -28.2, 6.28, -27.8], roof: 6.5 },
  // Luifel west: van het entreeblok tot de ronde hoek van het Reportagecentrum
  // (de boog uit de BAG-contour), oplopend van +6,5 m naar +7,2 m.
  canopyWest: {
    ring: [
      [-7.69, -32.69], [-7.69, -27.8], [-10.52, -27.8], [-10.52, -28.1], [-40.95, -28.08], [-42.2, -29.26], [-43.6, -30.25], [-45.12, -31.04], [-46.74, -31.62],
      [-48.42, -31.97], [-50.14, -32.09], [-50.12, -32.75],
    ],
    at: [-10, 6.5], slope: -0.0175,
  },
};
const south = union([
  blk(SOUTH.annex.x[0], SOUTH.annex.y0, SOUTH.annex.x[1], SOUTH.y1, SOUTH.annex.roof),
  poly(SOUTH.east.ring, SOUTH.east.roof),
  blk(...SOUTH.entrance.rect, SOUTH.entrance.roof),
  blk(...SOUTH.entrance.south, SOUTH.entrance.roof),
  blk(...SOUTH.blockWest.rect, SOUTH.blockWest.roof),
  blk(...SOUTH.blockMid.rect, SOUTH.blockMid.roof),
  blk(...SOUTH.canopyEast.rect, SOUTH.canopyEast.roof),
  blk(...SOUTH.canopyEast.underAnnex, SOUTH.canopyEast.roof),
  roofPlane(prism(SOUTH.canopyWest.ring, BASE, rel(9)), SOUTH.canopyWest.slope, 0, SOUTH.canopyWest.at[1] - SOUTH.canopyWest.slope * SOUTH.canopyWest.at[0]),
]);

// ---------- lage oostbouw en zuidoostblok ----------
const LOW = {
  rect: [21.77, -36.59, 36.7, 12.4], roof: 12.6,
  strip: { rect: [22.0, 12.3, 24.27, 23.45], roof: 11.1 }, // smalle strook langs de halgevel
  wall: { rect: [21.77, -36.59, 22.67, HALL.y[0] + 0.5], top: 13.7 }, // muur in het verlengde van de halgevel
  // Luifel boven de doorgang tussen de zuidstrook en de oostbouw (BGT:
  // gebouwinstallatie luifel, x 16,7 tot 21,8, y -34,8 tot -23,5; in het DSM
  // ligt de dakrand op y = -34,3). De doorgang eronder is open; de dikte van
  // de plaat is geschat.
  passage: { rect: [16.64, -34.3, 21.87, HALL.y[0] + 0.5], roof: 12.8, thick: 0.9 },
};
const SE = { rect: [36.6, -29.47, 57.33, -12.64], roof: 13.25 };
// Luchtkanalen van de hal over de daken naar het oosten (plaats uit de
// luchtfoto, bovenkant uit het DSM): een stijgstuk langs de halgevel, twee
// lange kanalen met elk twee schuine aftakkingen naar de dakrand, en de kast
// met het kanaal op het noordelijke deel van de oostbouw.
const DUCT_W = 1.2; // in het DSM 0,5 tot 1 m breed; iets royaler om te printen
const ducts = union([
  onRoof(23.2, -26.4, 24.7, -15.9, LOW.roof, 14.6),
  // noordelijk kanaal
  duct([23.9, -16.5], [44.9, -16.5], DUCT_W, LOW.roof, 14.3),
  duct([37.9, -16.5], [40.6, -13.4], DUCT_W, SE.roof, 14.3),
  duct([44.5, -16.6], [47.7, -13.3], DUCT_W, SE.roof, 14.3),
  // zuidelijk kanaal
  duct([23.9, -25.85], [44.9, -25.85], DUCT_W, LOW.roof, 14.45),
  duct([37.6, -25.85], [40.7, -28.7], DUCT_W, SE.roof, 14.4),
  duct([44.5, -25.75], [47.7, -28.7], DUCT_W, SE.roof, 14.4),
  onRoof(28.8, -28.5, 29.7, -25.6, LOW.roof, 13.8),
  // kast met kop en aansluitkanalen
  onRoof(32.1, -12.7, 33.5, -1.9, LOW.roof, 14.4),
  onRoof(32.0, -9.9, 33.6, -7.6, LOW.roof, 15.05),
  duct([32.8, -2.4], [31.5, 0.5], 1.4, LOW.roof, 14.3),
  onRoof(28.9, -12.9, 33.5, -11.6, LOW.roof, 14.3),
]);
const lowEast = union([
  blk(...LOW.rect, LOW.roof),
  blk(...LOW.strip.rect, LOW.strip.roof),
  blk(...LOW.wall.rect, LOW.wall.top),
  box(LOW.passage.rect[0], LOW.passage.rect[1], rel(LOW.passage.roof - LOW.passage.thick), LOW.passage.rect[2], LOW.passage.rect[3], rel(LOW.passage.roof)),
  blk(...SE.rect, SE.roof),
  ducts,
]);

// ---------- kantoorblok aan de Willem Ruisweg ----------
const OFFICE = {
  block: { rect: [36.0, -0.71, 56.8, 12.45], roof: 18.92 },
  eastEnd: { rect: [56.7, -0.74, 63.85, 12.59], roof: 15.45 },
  // Strook naar het noorden, tot de zuidgevel van de RTL-schijf.
  strip: { rect: [43.28, 12.35, 56.64, 26.79], roof: 19.0 },
  raised: { rect: [44.9, 10.6, 51.2, 26.79], roof: 21.95 },
  units: [[46.0, 10.7, 47.6, 12.3], [46.0, 17.3, 47.6, 18.9], [46.2, 21.9, 48.0, 23.6]],
  unitTop: 22.85,
  // Luifel boven de entree aan de Willem Ruisweg (BGT: gebouwinstallatie
  // luifel; bovenkant +11,45 uit de 3D BAG, het DSM kijkt door het glas). De
  // dikte van de plaat is geschat.
  porch: { rect: [56.54, 16.7, 61.4, 23.6], roof: 11.45, thick: 0.9 },
};
const office = union([
  blk(...OFFICE.block.rect, OFFICE.block.roof),
  blk(...OFFICE.eastEnd.rect, OFFICE.eastEnd.roof),
  blk(...OFFICE.strip.rect, OFFICE.strip.roof),
  blk(...OFFICE.raised.rect, OFFICE.raised.roof),
  ...OFFICE.units.map(([x0, y0, x1, y1]) => onRoof(x0, y0, x1, y1, OFFICE.raised.roof, OFFICE.unitTop)),
  box(OFFICE.porch.rect[0], OFFICE.porch.rect[1], rel(OFFICE.porch.roof - OFFICE.porch.thick), OFFICE.porch.rect[2], OFFICE.porch.rect[3], rel(OFFICE.porch.roof)),
]);

// ---------- noordoosthoek, tegen de RTL-schijf ----------
const RTL = { x: [42.43, 57.46], y: [26.79, 41.36], roof: 27.44 }; // de kop van de RTL-schijf (overlap van de twee panden)
const NE = {
  y: [28.1, 41.36],
  block: { x: [36.0, 40.4], roof: 19.0 },
  tower: { ring: [[31.07, 33.6], [36.45, 33.6], [36.45, 40.86], [33.1, 40.86], [33.1, 39.5], [31.07, 39.5]], roof: 27.1 },
  towerTop: { rect: [31.2, 36.0, 33.7, 39.5], top: 28.3 },
  link: { rect: [36.3, 33.6, 40.4, 35.9], roof: 26.3 }, // verbinding van de toren naar de schijf
  // Glazen gevelstroken langs de schijf. Buitenrand, bovenkant en noordeinde
  // sluiten aan op de stroken in het model van het RTL-gebouw (daar u = 22,4
  // en 43,22, +27,17 m, tot v = -36,52); DSM hier +27,15 en +27,2 m.
  screenWest: { x: [40.3, RTL.x[0]], roof: 27.17 },
  screenEast: { x: [RTL.x[1], 61.12], y0: 28.04, roof: 27.17 },
  screenNorth: 41.4,
  eastLow: { x: [61.02, 63.87], y0: 28.04, roof: 15.5 },
};
// Zonder de RTL-kop staan de delen ten westen en ten oosten ervan los van de
// rest: ze zijn dan elk een eigen onderdeel.
const neWest = union([
  blk(NE.block.x[0], NE.y[0], NE.block.x[1], NE.y[1], NE.block.roof),
  poly(NE.tower.ring, NE.tower.roof),
  onRoof(...NE.towerTop.rect, NE.tower.roof, NE.towerTop.top),
  blk(...NE.link.rect, NE.link.roof),
  blk(NE.screenWest.x[0], NE.y[0], NE.screenWest.x[1], NE.screenNorth, NE.screenWest.roof),
]);
const neEast = union([
  blk(NE.screenEast.x[0], NE.screenEast.y0, NE.screenEast.x[1], NE.screenNorth, NE.screenEast.roof),
  blk(NE.eastLow.x[0], NE.eastLow.y0, NE.eastLow.x[1], NE.y[1], NE.eastLow.roof),
]);
const rtlHead = blk(RTL.x[0] - 0.1, RTL.y[0] - 0.1, RTL.x[1] + 0.1, RTL.y[1], RTL.roof);

// ---------- samenstellen en controleren ----------
const main = union([hall, north, south, lowEast, office]);
const nodes = RTL_HEAD
  ? [["building:studio-22", union([main, neWest, neEast, rtlHead])]]
  : [["building:studio-22", main], ["building:trappentoren", neWest], ["building:gevelstrook-oost", neEast]];
for (const [name, solid] of nodes) {
  const pieces = solid.decompose().length;
  if (pieces !== 1) throw new Error(`${name}: verwacht 1 samenhangend deel, gevonden ${pieces}`);
}
const building = union(nodes.map(([, solid]) => solid));
// Ondervlakken: alleen de twee luifels (doorgang en entree).
const hanging = downFaces(building, BASE);
console.log("ondervlakken (z boven maaiveld: m2)", JSON.stringify(hanging.map((g) => [g.z, g.area])));

const box3 = building.boundingBox();
await writeLandmark({
  slug,
  base: BASE,
  nodes,
  title: "Studio 22 Hilversum",
  catalog: {
    name: "Studio 22",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Op het expeditiehof direct ten noorden van de techniekstrook (AHN-DTM NAP +4,8 m).
    groundSamplePoints: [[-22, 44.5], [-8, 44.5], [6, 44.5]],
    // Terugval als geen van die punten in de uitsnede valt: NAP +4,8 m als
    // ellipsoidische hoogte (NAP + 43,13 m, het verschil dat op het PDOK-terrein
    // bij het NPO-gebouw 150 m verderop is gemeten; hier niet zelf gemeten).
    groundHeight: 47.9,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001617966"],
    description:
      "Studio 22 op het Media Park in Hilversum (1990), de grootste televisiestudio van het park. GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt de oorsprong op RD (140220, 472472), in de studiohal, op het expeditiehof aan de noord- en westkant (NAP +4,8 m). +X wijst 15,417 graden noord van oost naar de Willem Ruisweg, +Y naar het RTL-gebouw. Node building:studio-22: de studiohal (57,25 x 52,8 m) met een flauw zadeldak (nok +23,18 m op y = 2,0, dakranden +22,64 m) en de borstwering aan de noordrand (+23,46 m); de techniekstrook aan het expeditiehof (+15,45 m) met vier luchtbehandelingskasten (+16,8 tot +17,75 m); de zuidstrook in de verdiepte hof met de aanbouw (+13,62 m), het blok tegen het Studiocentrum (+13,8 m), het entreeblok (+8,37 m), twee kleine blokken, de oplopende luifel van de overdekte gang (+6,5 tot +7,2 m) en twee open patio's; de lage oostbouw (+12,6 m) en het zuidoostblok (+13,25 m) met twee lange luchtkanalen, het stijgstuk langs de hal en de kast op het dak; de luifel boven de doorgang naar de hal (+12,8 m, eronder open); het kantoorblok aan de Willem Ruisweg (+18,92 m) met de oostkop (+15,45 m), de strook naar het noorden (+19,0 m) met het verhoogde middendeel (+21,95 m) en de luifel boven de entree (+11,45 m, eronder open). Node building:trappentoren: de trappentoren op de noordoosthoek (+27,1 m, opbouw +28,3 m) met het blok (+19,0 m), de verbinding (+26,3 m) en de glazen gevelstrook langs de RTL-schijf (+27,17 m). Node building:gevelstrook-oost: de glazen gevelstrook aan de oostkant van de schijf (+27,17 m) en het lage deel ernaast (+15,5 m). De kop van de RTL-schijf zelf (x 42,43 tot 57,46, y 26,79 tot 41,36) ligt ook in de contour van het RTL-pand en hoort bij dat model; met --rtl-kop mee bouwt de generator hem hier. Onderkant op NAP +4,3 m; aan de oost- en zuidkant ligt het maaiveld op +8,2 tot +8,3 m. Vervangt de PDOK-reconstructie van het BAG-pand. Nodenaam klasse:label bepaalt de materiaalklasse.",
    realWorld: {
      lengthM: +(box3.max[0] - box3.min[0]).toFixed(2),
      widthM: +(box3.max[1] - box3.min[1]).toFixed(2),
      highestPointNapM: +(box3.max[2] + GROUND_NAP).toFixed(2),
      rotationDeg: ANGLE,
      groundNapM: GROUND_NAP,
      eastGroundNapM: 8.25,
      baseNapM: +(GROUND_NAP + BASE).toFixed(2),
      hall: { lengthM: +(HALL.x[1] - HALL.x[0]).toFixed(2), depthM: +(HALL.y[1] - HALL.y[0]).toFixed(2), ridgeNapM: HALL.ridge, ridgeY: HALL.ridgeY, slopeMPerM: HALL.slope, parapetNorthNapM: HALL.parapetNorth },
      northStripRoofNapM: NORTH.roof,
      northPlantTopsNapM: NORTH_PLANT.map((unit) => unit[4]),
      southStripNapM: { annex: SOUTH.annex.roof, east: SOUTH.east.roof, entrance: SOUTH.entrance.roof, canopyAtX: SOUTH.canopyWest.at, canopySlopeMPerM: SOUTH.canopyWest.slope },
      lowEastRoofNapM: LOW.roof,
      southEastBlockRoofNapM: SE.roof,
      passageCanopy: { topNapM: LOW.passage.roof, thicknessM: LOW.passage.thick },
      office: { blockNapM: OFFICE.block.roof, eastEndNapM: OFFICE.eastEnd.roof, stripNapM: OFFICE.strip.roof, raisedNapM: OFFICE.raised.roof, entranceCanopyTopNapM: OFFICE.porch.roof },
      northEast: { towerNapM: NE.tower.roof, towerTopNapM: NE.towerTop.top, blockNapM: NE.block.roof, linkNapM: NE.link.roof, screenWestNapM: NE.screenWest.roof, screenEastNapM: NE.screenEast.roof, eastLowNapM: NE.eastLow.roof },
      rtlHead: { x: RTL.x, y: RTL.y, roofNapM: RTL.roof, inModel: RTL_HEAD },
    },
    sources: [
      "PDOK BAG pand 0402100001617966 (bouwjaar 1990), EPSG:28992: contour en richting van de gevels; pand 0402100001617965 (RTL) voor de overlap",
      "PDOK AHN DSM/DTM 0,5 m via WCS: dakranden, dakhoogtes, het zadeldak van de hal, kasten, kanalen en maaiveld",
      "3D BAG (LoD2.2) van het pand: ter controle, en de hoogte van de luifel boven de entree",
      "PDOK BGT: gebouwinstallatie (luifel) boven de doorgang en boven de entree aan de Willem Ruisweg",
      "PDOK luchtfoto (Actueel_orthoHR en de jaargangen 2018 tot en met 2025): kasten, kanalen, luifels",
    ],
  },
});
