// Genereert een vereenvoudigd, gesloten 3D-model van de Omroeptoren van
// Hilversum (Witte Kruislaan 47): de bijna vierkante betonschacht van Van der
// Zee en Auer (1973) met vier vensterstroken in molenwiekopstelling, vier open
// straalverbindingsplatforms en drie glazen ringen van 20,66 m, de kroon, de
// twee stalen schotelbordessen bij de voet en de vakwerkmast van 2001. Het lage
// U-vormige gebouw rond het binnenterrein (BAG 0402100001475607) gaat mee als
// blokken op AHN-hoogte: de PDOK-reconstructie van dat pand heeft punten van de
// ringen meegenomen en zet naast de schacht een naald tot 115 m.
// Alle maten zijn meters op ware grootte.
//
//   node scripts/generate-omroeptoren-hilversum.mjs             # STL op 1:1000
//   node scripts/generate-omroeptoren-hilversum.mjs --scale 2000
//
// Torenstelsel: oorsprong in het hart van de schacht op het maaiveld van het
// binnenterrein (NAP +6,28 m), Z omhoog, +X haaks op de oostgevel en +Y haaks
// op de noordgevel. De toren staat 10,43 graden tegen de klok in gedraaid; die
// draaiing zit in xAxis van de catalogus, niet in de geometrie.
//
// Bronnen: BGT-pand en BAG-pand 0402100001475178 (voetafdruk van de schacht,
// hoofdrichting en hart), AHN DSM/DTM 0,5 m (maaiveld, de kroon op +140,3 en
// +143,6 m, straal van de ringen, daken van de laagbouw), 3D BAG (maaiveld en
// dakniveaus van de kroon), nl.wikipedia en tgooi.info (196 m met mast, zeven
// ringen van 20,66 m), en foto's van Wikimedia Commons voor de opstand: de
// hoogtes van ringen en mast zijn gemeten op ZendmastHilversum2017-4.jpg
// (opname van ver, vrijwel zonder perspectief). Het AHN-DSM is in de zone van
// de ringen onbruikbaar (waarden tussen 20 en 100 m door elkaar).
import { Manifold, CrossSection, box, prism, circle, hull, ring3, union, place, ccw, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "omroeptoren-hilversum";
// Hart van de schacht: midden van de BGT-contour zonder de lage aanbouw
// (10,01 x 9,82 m); het midden van de mast in het AHN ligt er 0,4 m vandaan.
const ORIGIN = [139788.3, 472752.02];
const AXIS_DEG = 10.43; // lengtegewogen richting van de BGT-zijden
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(5), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(5)];
const BASE = -0.5; // vlakke onderkant, in het maaiveld
// Terugval als de uitsnede geen maaiveld onder de meetpunten heeft: laagste
// PDOK-terreinhoogte op de groundSamplePoints, ellipsoïdisch (gemeten op
// 2026-12-06 in de terreintegels van de export; NAP +6,28 m).
const GROUND_HEIGHT = 49.42;

// ---------- schacht ----------
const SHAFT = {
  half: 4.95, // zijde 9,9 m (BGT: 10,01 x 9,82 m; AHN bovenaan 9,5 m)
  // Bovenkant van de vier wandvlakken (AHN en 3D BAG: NAP +146,6 m over
  // stroken van 1,1 tot 1,7 m langs alle vier de gevels).
  wallTop: 140.3,
  // Bovenkant van de kern en van de opstanden naast de vensterstroken (3D
  // BAG: dakvlak op NAP +149,9 m). De bronnen noemen 142 m voor het beton.
  top: 143.6,
};
const WALL = 1.4; // dikte van de lage wandstrook in de kroon
// Elke gevel is van links naar rechts (van buiten gezien): de kopse kant van
// de wand om de hoek, een vensterstrook en het brede wandvlak.
const PIER = 2.0; // foto 2,1 m, BGT 1,6 m
const SLOT = { width: 1.2, depth: 0.5, bottom: 3.0 }; // strook met ramen als blinde nis, bovenaan open
// Opstand rond de vensterstrook tot de volle hoogte, gemeten vanaf de
// linkerhoek van de gevel (AHN: 1,5 tot 3,5 m; hier 0,6 m materiaal naast de nis).
const SLOT_TOWER = { from: 1.4, to: 3.8 };

// ---------- ringen ----------
// Hoogtes van ringen en mast: gemeten op de foto uit het noordnoordoosten en
// geschaald tussen de bovenkant van het beton (143,6 m, AHN) en de top van de
// mast (196 m, bronnen): 0,109 m per pixel. De ringdiameter komt op die schaal
// uit op 20,3 m.
const RING_RADIUS = 10.33; // 20,66 m (tgooi.info); AHN: hoge punten tot 10,4 m uit het hart
const RINGS_SEGMENTS = 96;
// Bovenkant van de vier open platforms.
const PLATFORM_DECKS = [79.1, 86.3, 91.4, 96.1];
const PLATFORM = { rim: 0.9, haunch: 1.7, haunchRadius: 6.6 }; // rand in het echt circa 0,5 m
// Dak van de drie glazen ringen (foto: 105,9 / 110,6 / 115,8; hier op een
// gelijke steek van 4,95 m).
const GLAZED_TOPS = [105.9, 110.85, 115.8];
const GLAZED = { fascia: 1.1, glassBottom: 3.4, rimBottom: 4.3, recess: 0.35, grooveRadius: 8.3, soffit: 5.0, lowestSoffitRadius: 7.0 };
// Getrapte betonconsoles op de vier hoeken onder elk platform en onder de
// onderste glazen ring.
const CORBEL = { upperReach: 1.6, upperHeight: 1.0, lowerReach: 0.9, lowerHeight: 0.9 };

// ---------- voet ----------
// Twee stalen roosterbordessen voor schotels aan de zuid-, oost- en westkant
// (luchtfoto: 17,9 m breed, zuidrand 9,1 m uit het hart; hoogtes geschat op een
// dronefoto uit 2014). In het echt een rooster op liggers van circa 0,6 m.
const DISH_DECKS = { tops: [14.0, 22.0], thickness: 0.9, halfWidth: 8.95, south: -9.1, north: 2.0 };
// Lage aanbouw tegen de zuidgevel uit de BGT-contour; de hoogte is niet
// gemeten (onder de ringen en bordessen ziet het AHN niets).
const ANNEX = { x0: -2.5, x1: 4.8, south: -7.15, top: 4.2 };

// ---------- laagbouw (BAG 0402100001475607) ----------
// Platte daken als blokken [x0, y0, x1, y1, bovenkant] in het torenstelsel:
// contouren uit de BAG, hoogtes de mediaan van het AHN-DSM per dakvlak boven
// het binnenterrein (NAP +6,28 m). Buiten de west- en zuidgevel ligt het
// maaiveld circa 3 m hoger; dat deel van de blokken verdwijnt in het
// PDOK-terrein, net als bij de PDOK-reconstructie.
const LOW_ROOFS = [
  [4.45, -7.04, 16.15, -2.34, 3.1], // verbinding tussen toren en oostvleugel
  [16.05, -15.84, 36.85, 28.26, 3.69], // oostvleugel
  [18.35, 28.0, 20.35, 29.66, 3.69], // uitbouw aan de noordkop
  [16.15, -30.64, 21.2, -26.5, 3.71], // lage hoek achter de zuidvleugel
  [21.0, -27.0, 24.5, -14.6, 11.37], // overgang van zuidvleugel naar zuidoostblok (AHN: 1,2 m verder naar het noorden dan de zuidvleugel)
  [21.0, -30.64, 24.5, -26.8, 10.1],
  [24.3, -30.64, 36.85, -14.6, 9.0], // zuidoostblok
  [-4.0, -24.94, 21.2, -16.2, 12.22], // zuidvleugel, oostelijk deel (dakrand in het AHN 0,4 m binnen de BAG-contour)
  [-48.85, -24.94, -3.8, -16.2, 11.33], // zuidvleugel, westelijk deel
  [-48.85, -16.4, -31.75, 25.26, 11.33], // westvleugel, binnenste strook
  [-31.95, -13.84, -29.65, -7.94, 11.33], // trappenhuis aan het binnenterrein
  [-48.55, 25.0, -42.3, 27.7, 11.33],
  [-48.55, 27.5, -34.65, 45.56, 15.05], // noordblok
  [-42.5, 25.26, -33.15, 30.66, 17.57], // opbouw op het noordblok
  [-47.5, -1.5, -40.5, 16.5, 14.61], // opbouw op de binnenste strook
  [-65.05, -1.94, -51.75, 41.86, 12.09], // westvleugel, buitenste hal
  [-51.95, -1.04, -48.55, 40.96, 10.7], // tussenlid
];
// Installaties en stalen stellingen op de daken (AHN; minstens 2 m in het vlak).
const LOW_ROOF_UNITS = [
  [-45.5, 16.3, -44.5, 27.6, 14.25], // kanaal over de binnenste strook
  [-37.0, -20.3, -32.0, -17.5, 14.86],
  [-37.0, -24.6, -31.5, -22.4, 15.4],
  [-12.5, -19.6, -7.5, -17.5, 14.86],
  [-12.5, -24.6, -7.5, -22.5, 15.0],
  [7.5, -19.6, 12.5, -17.5, 15.78],
  [6.5, -24.6, 10.5, -22.6, 15.0],
  [15.5, -19.6, 20.5, -17.5, 15.86],
  [16.5, -24.6, 21.0, -21.6, 17.0],
  // drie koelmachines op het zuidoostblok
  [25.6, -26.4, 28.4, -16.6, 10.1],
  [29.7, -26.4, 31.6, -16.6, 10.1],
  [33.6, -26.4, 35.6, -16.6, 10.1],
];

// ---------- mast ----------
// Vakwerkmast van circa 3 m in het vierkant, 45 graden gedraaid ten opzichte
// van het noorden, als dichte taps toelopende staaf; daarboven de antennepaal.
const MAST = {
  bottom: SHAFT.top - 0.1,
  bottomWidth: 3.2,
  topWidth: 2.8,
  latticeTop: 184.8, // foto
  deg: 45 - AXIS_DEG,
  poleRadius: 0.9, // in het echt 0,5 m tot 194,2 m, daarboven een spriet van circa 0,2 m
  top: 196.0, // bronnen: 196 m
};

// ---------- hulpfuncties ----------
// Omwentelingslichaam van een profiel [[r, z], ...] rond de as van de toren.
const revolve = (profile) => Manifold.revolve(new CrossSection([ccw(profile)]), RINGS_SEGMENTS);
const quarterTurns = (solid) => [0, 90, 180, 270].map((deg) => place(solid, { deg }));
const squareAt = (half, z) => ring3([[-half, -half], [half, -half], [half, half], [-half, half]], z);

// ---------- schacht met vensterstroken en kroon ----------
const a = SHAFT.half;
const above = SHAFT.top + 0.5;
const body = box(-a, -a, BASE, a, a, SHAFT.wallTop);
const core = box(-a + WALL, -a + WALL, SHAFT.wallTop - 0.5, a - WALL, a - WALL, SHAFT.top);
// Noordgevel, van buiten gezien: links is het oosten.
const slotTowerNorth = box(a - SLOT_TOWER.to, a - WALL - 0.2, SHAFT.wallTop - 0.5, a - SLOT_TOWER.from, a, SHAFT.top);
const slotNorth = box(a - PIER - SLOT.width, a - SLOT.depth, SLOT.bottom, a - PIER, a + 0.2, above);
const shaft = union([body, core, ...quarterTurns(slotTowerNorth)]).subtract(union(quarterTurns(slotNorth)));

// ---------- ringen ----------
const R = RING_RADIUS;
const platforms = PLATFORM_DECKS.map((deck) =>
  revolve([
    [3, deck],
    [R, deck],
    [R, deck - PLATFORM.rim],
    [PLATFORM.haunchRadius, deck - PLATFORM.haunch],
    [3, deck - PLATFORM.haunch],
  ]),
);
const glazedRings = GLAZED_TOPS.map((top, index) => {
  const lowest = index === 0;
  return revolve([
    [3, top],
    [R, top],
    [R, top - GLAZED.fascia],
    [R - GLAZED.recess, top - GLAZED.fascia],
    [R - GLAZED.recess, top - GLAZED.glassBottom],
    [R, top - GLAZED.glassBottom],
    [R, top - GLAZED.rimBottom],
    [lowest ? GLAZED.lowestSoffitRadius : GLAZED.grooveRadius, top - GLAZED.soffit],
    [3, top - GLAZED.soffit],
  ]);
});
// Console op de noordoosthoek: bovenste trede tot in de plaat, onderste trede
// eronder; soffit is de onderkant van de plaat tegen de schacht.
const corbel = (soffit, embed) =>
  union([
    box(a - CORBEL.upperReach, a - CORBEL.upperReach, soffit - CORBEL.upperHeight, a + CORBEL.upperReach, a + CORBEL.upperReach, soffit + embed),
    box(a - CORBEL.lowerReach, a - CORBEL.lowerReach, soffit - CORBEL.upperHeight - CORBEL.lowerHeight, a + CORBEL.lowerReach, a + CORBEL.lowerReach, soffit - CORBEL.upperHeight + 0.1),
  ]);
const corbels = [
  ...PLATFORM_DECKS.flatMap((deck) => quarterTurns(corbel(deck - PLATFORM.haunch, PLATFORM.haunch - 0.5))),
  ...quarterTurns(corbel(GLAZED_TOPS[0] - GLAZED.soffit, 0.9)),
];

// ---------- schotelbordessen en aanbouw ----------
const dishDecks = DISH_DECKS.tops.map((top) =>
  box(-DISH_DECKS.halfWidth, DISH_DECKS.south, top - DISH_DECKS.thickness, DISH_DECKS.halfWidth, DISH_DECKS.north, top),
);
const annex = box(ANNEX.x0, ANNEX.south, BASE, ANNEX.x1, -a + 0.5, ANNEX.top);

// ---------- mast ----------
const mast = union([
  place(hull([...squareAt(MAST.bottomWidth / 2, MAST.bottom), ...squareAt(MAST.topWidth / 2, MAST.latticeTop)]), { deg: MAST.deg }),
  prism(circle([0, 0], MAST.poleRadius, 24), MAST.latticeTop - 0.1, MAST.top),
]);

const lowBuilding = union([...LOW_ROOFS, ...LOW_ROOF_UNITS].map(([x0, y0, x1, y1, top]) => box(x0, y0, BASE, x1, y1, top)));

const tower = union([shaft, ...platforms, ...glazedRings, ...corbels, ...dishDecks, annex, mast]);

await writeLandmark({
  slug: SLUG,
  base: BASE,
  title: "Omroeptoren Hilversum",
  nodes: [
    ["building:Omroeptoren met ringen, schotelbordessen en mast", tower],
    ["building:Laagbouw rond het binnenterrein", lowBuilding],
  ],
  catalog: {
    name: "Omroeptoren van Hilversum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundHeight: GROUND_HEIGHT,
    groundOffsetMetres: -0.1,
    // Op het binnenterrein en de strook langs de zuidvleugel, vlak naast de schacht.
    groundSamplePoints: [[0, 9], [-9, 0], [-7, 7], [7, 7]],
    // De toren en het lage gebouw eromheen (zie de kop van dit script).
    replacesBuildings: ["NL.IMBAG.Pand.0402100001475178", "NL.IMBAG.Pand.0402100001475607"],
    description:
      "GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt het hart van de schacht op het maaiveld van het binnenterrein in de oorsprong, +X haaks op de oostgevel (10,43 graden tegen de klok in vanaf het oosten) en +Y haaks op de noordgevel. Bijna vierkante betonschacht met vier vensterstroken, vier open platforms en drie glazen ringen van 20,66 m, de kroon, twee schotelbordessen bij de voet en de vakwerkmast als dichte staaf tot 196 m. Het lage U-vormige gebouw eromheen (BAG 0402100001475607) is een tweede onderdeel van blokken op AHN-hoogte, omdat de PDOK-reconstructie van dat pand naast de schacht een naald tot 115 m heeft.",
    realWorld: {
      totalHeightM: MAST.top,
      concreteTopM: SHAFT.top,
      concreteTopSourcesM: 142,
      wallTopM: SHAFT.wallTop,
      shaftSideM: SHAFT.half * 2,
      ringDiameterM: RING_RADIUS * 2,
      openPlatformDecksM: PLATFORM_DECKS,
      glazedRingRoofsM: GLAZED_TOPS,
      dishDeckTopsM: DISH_DECKS.tops,
      latticeMastTopM: MAST.latticeTop,
      latticeMastWidthM: [MAST.bottomWidth, MAST.topWidth],
      modelPoleDiameterM: MAST.poleRadius * 2,
      realPoleDiameterM: 1.0,
      groundNapM: 6.28,
      lowBuildingRoofsM: [...new Set(LOW_ROOFS.map((r) => r[4]))].sort((p, q) => p - q),
      minimumPartM: 0.9,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Omroeptoren_van_Hilversum",
      "http://www.tgooi.info/omroep/kpn_toren.php",
      "https://www.wikidata.org/wiki/Q44595985",
      "https://commons.wikimedia.org/wiki/Category:Zendmast_Hilversum",
      "Wikimedia Commons: ZendmastHilversum2017-4.jpg (opstand), KPN-zendmast Hilversum.jpg (ringen en consoles), KPN Zendmast.JPG, ZendmastHilversum2017-1.jpg en -2.jpg (schacht, kroon en voet), DJI00501.jpg (bordessen en binnenterrein)",
      "PDOK BGT-pand en BAG-pand 0402100001475178, AHN DSM/DTM 0,5 m (WCS), luchtfoto Actueel_orthoHR en 3D BAG, 2026-12-06",
    ],
  },
});
