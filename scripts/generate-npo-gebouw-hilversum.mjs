// Genereert een vereenvoudigd, gesloten 3D-model van het NPO-gebouw op het Media
// Park in Hilversum (Bart de Graaffweg 2): de ronde kantoortoren "de Peperbus"
// (1996) met het voormalige Filmcentrum van de NOS, het hoekige kantoor ten
// zuiden en oosten ervan, en het atrium met lichtstraten daartussen. Alle maten
// zijn meters op ware grootte.
//
//   node scripts/generate-npo-gebouw-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-npo-gebouw-hilversum.mjs --scale 500
//
// Gebouwstelsel = modelstelsel (u, v): oorsprong in het hart van de Peperbus
// (cirkelfit op 121 boogpunten van BAG-pand 0402100001617957: straal 14,11 m),
// u langs de korte gevels naar het oosten, naar de straat (15,40 graden in RD,
// het gemiddelde van tien lange BAG-randen van pand 0402100001626689), v haaks
// daarop naar het noorden, naar het NOS-gebouw. Hoogtes in NAP; z = 0 op het
// maaiveld (+4,3).
//
// Bronnen: BAG-panden 0402100001617957 en 0402100001626689 en de BGT
// (voetafdruk), AHN DSM/DTM 0,5 m (PDOK WCS) in het gebouwstelsel uitgelezen
// voor alle dakniveaus, de terrasring, de opbouwen, de richels en de
// lichtstraten, de 3D BAG (LoD2.2 op AHN5 2023, TU Delft/3D geoinformatie,
// CC BY 4.0) als controle van dezelfde niveaus, en de PDOK-luchtfoto's van 2018
// tot en met 2025 voor de vorm van de opbouw, de schuine pui van het atrium, de
// galerijen aan de koppen en de gevelbanden. Van de gevels zelf is geen open
// foto gevonden: de vensterbanden en de vloerniveaus zijn geschat.
import { box, circle, prism, union, writeLandmark, downFaces } from "./efteling-kit.mjs";

const slug = "npo-gebouw-hilversum";
const ORIGIN = [140087.9, 472342.03]; // hart van de Peperbus (RD)
const AXIS_DEG = 15.4;
const X_AXIS = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)].map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) en hulpfuncties ----------
const GROUND_NAP = 4.3; // AHN-DTM rondom 4,27 tot 4,47; het binnenhof ligt op 3,8 tot 4,1
const BASE_NAP = 3.5; // onderkant van het model, onder het binnenhof
const TOP = 60; // bovengrens voor snijblokken (NAP)
const Z = (nap) => nap - GROUND_NAP;
const BASE = Z(BASE_NAP);
const blk = (u0, v0, u1, v1, nap0, nap1) => box(u0, v0, Z(nap0), u1, v1, Z(nap1));
const col = (pts, nap0, nap1) => prism(pts, Z(nap0), Z(nap1));
// Vlak NAP = a u + b v + c: `under` houdt van een lichaam wat onder het vlak ligt.
const under = (solid, a, b, c) => {
  const n = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / n, b / n, -1 / n], -(c - GROUND_NAP) / n);
};
// Vensterbanden als blinde nissen van NICHE diep, met een dichte hoek van
// CORNER aan beide einden. `bandsU`: gevel langs u op v = pos; `bandsV`: gevel
// langs v op u = pos; `out` is de buitenrichting (+1 of -1).
const NICHE = 0.35;
const CORNER = 1.6;
const BAND = [0.9, 2.5]; // onder- en bovenkant van de band boven de vloer (geschat)
const levels = (floors) => floors.map((floor) => [floor + BAND[0], floor + BAND[1]]);
const span = (pos, out) => [Math.min(pos - out * NICHE, pos + out), Math.max(pos - out * NICHE, pos + out)];
const bandsU = (pos, out, u0, u1, lv) => lv.map(([n0, n1]) => blk(u0 + CORNER, span(pos, out)[0], u1 - CORNER, span(pos, out)[1], n0, n1));
const bandsV = (pos, out, v0, v1, lv) => lv.map(([n0, n1]) => blk(span(pos, out)[0], v0 + CORNER, span(pos, out)[1], v1 - CORNER, n0, n1));

// ---------- Peperbus ----------
const SEGMENTS = 96; // de trommel is echt rond: 0,92 m per segment
const DRUM = {
  r: 14.1, // gevel: BAG-cirkelfit 14,11
  roof: 23.9, // hoofddak (AHN 23,8 tot 24,0; 3D BAG 23,93)
  rim: 24.25, // dakrand (AHN 24,0 tot 24,2), 0,7 m breed zoals de witte rand op de luchtfoto
  rimOut: 0.25, // de dakrand steekt iets buiten de gevel (AHN-rand op 14,3 m, luchtfoto 14,5 m)
  terrace: 20.45, // westelijk terras (AHN 20,4 tot 20,5; 3D BAG 20,44)
  upperR: 11.25, // bovenste laag aan de westkant teruggelegd (AHN: muur op 11,2 m)
  upperLine: -5.3, // rechte stukken van die muur bij de trappentoren en de inham
  upperNorth: 11.9, // ten westen van de trappentoren houdt de bovenste laag hier op
};
// De witte ring om het terras: een band die 0,5 m buiten de gevel steekt
// (AHN-rand op 14,6 m, luchtfoto 14,55 m), bovenkant AHN +20,6 tot +20,7. Hier
// 1,0 m breed en tot +21,0, zodat hij op de kaart leesbaar blijft.
const RING = { rIn: 13.6, rOut: 14.6, bottom: 19.85, top: 21.0 };
// Vloerniveaus: de aanbouwen en het terras wijzen op lagen van 4,0 m (+8,4 en +20,45).
const DRUM_FLOORS = [4.4, 8.4, 12.4, 16.4];
const DRUM_BAND = [1.0, 2.9];
const DRUM_TOP_BAND = [21.4, 23.1];
// Inham in de zuidgevel tot het maaiveld (BAG-contour; AHN: maaiveld op v = -12,5).
const NOTCH = { u: [-5.23, -0.3], v: -11.92 };
// Opbouw in de vorm van een "b": een balk van het hart naar het noorden die
// buiten de trommel doorloopt als trappentoren (BGT-deel), met een ronde
// installatieruimte die er aan de oostkant tegenaan ligt.
const BAR = { u: [-3.9, -1.6], v: [0.4, 15.57], top: 27.55, towerFrom: 11.4 };
const DEE = { c: [0.05, 5.0], r: 4.6, top: 27.55 }; // AHN: rand op 4,45 tot 4,7 m van dit hart
const DEE_UNIT = { u: [-1.4, 0.4], v: [5.6, 7.1], top: 28.7 };
// Glazen lichtkap op het dak, hellend van +24,45 naar +26,2 (AHN 24,5 tot 26,1; 3D BAG 24,25 tot 26,26).
const SKYLIGHT = { u: [-4.1, -1.3], v: [-5.25, -1.75], low: 24.45, slope: 0.5 };

// ---------- aanbouw aan de oostkant van de Peperbus (zelfde BAG-pand) ----------
const ANNEX = { u: [6.88, 22.48], v: [-17.17, -5.2], top: 11.8 };
const ANNEX_LOW = { u: [8, 22.48], v: [-5.3, -0.34], top: 8.85 };
const LINK = { u: [10, 17.55], v: [-0.5, 6.06], top: 9.05 };
// Glazen gang van de aanbouw naar het Filmcentrum (ligt in geen van beide BAG-panden).
const CORRIDOR = { u: [22.3, 27.0], v: [-16.3, -11.8], top: 8.45 };

// ---------- atrium tussen Peperbus, NOS-gebouw en Filmcentrum ----------
// Vlak dak op +14,85 achter een schuine pui; ligt in geen BAG-pand. De pui
// loopt van de hoek van het NOS-gebouw naar de westgevel van het Filmcentrum:
// u = 17,05 + 0,367 (21 - v) (AHN-dakrand per halve meter). Aan de noordkant
// houdt het model op bij de contour van het NOS-pand: v = 14,25 tussen
// u = 21,28 en 27,30, en ten westen daarvan v = 22,6, waar de pui tegen het
// NOS-gebouw aankomt.
const ATRIUM = { top: 14.85, north: 22.6, nosU: 21.28, nosV: 14.25, nubU: 27.3, nubV: 15.03 };
const diag = (v) => 17.05 + 0.367 * (21 - v);
// Strook op dezelfde hoogte langs de westgevel van het Filmcentrum, van het atrium tot de westvleugel (AHN 0,9 m breed).
const WALK = { u: 26.75 };
const walkNorth = 21 - (WALK.u - 17.05) / 0.367; // waar de pui de strook bereikt
// Zaagtand-lichtstraten: elke tand heeft een verticale noordrand op +15,6 en
// loopt in 2,5 m naar het zuiden af tot +14,95. [noordrand v, westeinde u].
// De pui zelf als blinde nis tussen een plint en een dakrand (hoogtes geschat).
const PUI = { v: [-3.2, 20.2], nap: [5.4, 13.7] };
const SHED = { high: 15.6, slope: 0.26, pitch: 2.5, east: 27.7 };
const SHEDS = [[15.5, 21.5], [13.0, 22.5], [10.5, 23.5], [8.0, 24.5], [5.5, 25.5], [3.0, 26.5]];

// ---------- Filmcentrum: strook langs de straat ----------
// Zes lagen (AHN 25,0; 3D BAG 25,04). Oostgevel: AHN-dakrand op 43,3 tot 43,5 (BAG 43,4 tot 43,6); zuidgevel uit
// het AHN op -44,7, de BAG-lijn op -45,29 is daar de rand van de richel.
const STRIP = { u: [28.48, 43.5], v: [-44.7, 15.03], top: 25.05, ledgeSouth: -45.29 };
const SOUTH_BLOCK = { u: [28.48, 50.58], v: [-44.7, -23.2], top: 25.05 };
const STRIP_FLOORS = [4.3, 7.8, 11.3, 14.85, 18.1, 21.3];
// Richel op +21,3 langs de westgevel (AHN 0,6 m breed; hier 0,9 m): de bovenste laag ligt terug.
const SETBACK = { top: 21.3, width: 0.9, south: -36.5 };
const EAST_LOW = { u: [43.4, 50.58], v: [-23.3, 15.03], top: 8.42 };
const EAST_HOODS = { u: [46.6, 48.9], top: 10.55, v: [[3.9, 6.1], [-5.1, -2.9], [-14.1, -11.9]] };
// Luifel aan de straat: in de BAG-contour maar niet in het BGT-pand, dus een overstek. Plaatdikte geschat.
const CANOPY = { pts: [[50.4, -15.5], [56.27, -16.5], [51.21, -44.7], [50.4, -44.7]], top: 8.42, thick: 0.9 };
const PENTHOUSE = { u: [26.6, 40.6], v: [-32.55, -26.6], top: 26.3 }; // staat ook op de aansluiting met de westvleugel
const PLANT = { u: [35.6, 43.5], v: [-38.2, -29.1], top: 27.87 };
const COOLERS = { u: [45.2, 46.5], top: 27.65, v: [[-33.2, -30.3], [-37.9, -34.7]] };
const SOUTH_EAST = { u: [35.0, 43.4], v: [-56.65, -44.6], top: 11.7 };

// ---------- Filmcentrum: westvleugel, zuidstrook en zuidwestvleugel ----------
const WING = {
  top: 18.55, // vier lagen (AHN 18,5 tot 18,6; 3D BAG 18,56)
  west: -7.65, // BAG -7,5; AHN-dakrand op -7,7
  north: -23.18,
  south: -38.1,
  stripWest: 20.09,
  stripEast: 35.0,
  stripSouth: -90.87,
};
const WING_FLOORS = [4.3, 7.8, 11.3, 14.85];
// Richel op +14,85 onder de vierde laag: 0,7 m breed langs de lange gevels
// (hier 0,9 m), aan de koppen een galerij van 1,4 tot 1,6 m met een traptoren.
const LEDGE = { top: 14.85, thick: 0.9, out: 0.9, into: 0.2 };
const WEST_HEAD = { u: -9.25, tower: { v: [-32.6, -28.8], top: 16.95 } };
const SOUTH_HEAD = { v: -92.3, east: 35.3, tower: { u: [25.72, 28.6], v: -92.39, top: 17.0 } };
const SOUTH_WEST = { u: [0.9, 20.2], v: [-90.87, -76.0], top: 15.45, eave: -0.85, eaveTop: 14.8 };
const SOUTH_WEST_FLOORS = [4.3, 7.8, 11.3];
const PORCH = { u: [-4.67, 1.0], v: [-80.73, -76.79], top: 7.4 };
const STAIR = { u: [-0.64, 1.0], v: [-85.22, -81.65], top: 14.8 };

// ---------- Peperbus ----------
const disc = (r, nap0, nap1, c = [0, 0]) => col(circle(c, r, SEGMENTS), nap0, nap1);
const ringBand = (rIn, rOut, nap0, nap1) => disc(rOut, nap0, nap1).subtract(disc(rIn, nap0 - 1, nap1 + 1));
const east = (uMin, nap0, nap1) => blk(uMin, -30, 30, 30, nap0, nap1);
const west = (uMax, nap0, nap1) => blk(-30, -30, uMax, 30, nap0, nap1);
// Bovenste laag: de volle trommel aan de oostkant, aan de westkant teruggelegd achter het terras.
const upperFloor = (nap0, nap1, inset = 0) =>
  union([disc(DRUM.r - inset, nap0, nap1).intersect(east(DRUM.upperLine + inset, nap0, nap1)), disc(DRUM.upperR - inset, nap0, nap1)]).subtract(
    blk(-30, DRUM.upperNorth - inset, BAR.u[0], 30, nap0 - 1, nap1 + 1),
  );
const drumBands = union(DRUM_FLOORS.map((floor) => ringBand(DRUM.r - NICHE, DRUM.r + 1, floor + DRUM_BAND[0], floor + DRUM_BAND[1])));
const topBands = union([
  ringBand(DRUM.r - NICHE, DRUM.r + 1, ...DRUM_TOP_BAND).intersect(east(DRUM.upperLine + CORNER, DRUM_TOP_BAND[0] - 1, DRUM_TOP_BAND[1] + 1)),
  ringBand(DRUM.upperR - NICHE, DRUM.upperR + 1, ...DRUM_TOP_BAND).intersect(west(DRUM.upperLine - CORNER, DRUM_TOP_BAND[0] - 1, DRUM_TOP_BAND[1] + 1)),
]);
// De ring loopt van de trappentoren om de westkant naar de inham.
const ring = ringBand(RING.rIn, RING.rOut, RING.bottom, RING.top).intersect(union([blk(-30, 0, BAR.u[0], 30, 0, TOP), blk(-30, -30, NOTCH.u[0], 0.1, 0, TOP)]));
const notch = blk(NOTCH.u[0], -30, NOTCH.u[1], NOTCH.v, BASE_NAP - 1, TOP);
const drum = union([
  disc(DRUM.r, BASE_NAP, DRUM.terrace).subtract(drumBands),
  ring,
  upperFloor(DRUM.terrace - 0.3, DRUM.roof).subtract(topBands),
  upperFloor(DRUM.roof - 0.5, DRUM.rim, -DRUM.rimOut).subtract(upperFloor(DRUM.roof, DRUM.rim + 1, 0.7 - DRUM.rimOut)),
]).subtract(notch);

const roofWorks = [
  blk(BAR.u[0], BAR.towerFrom, BAR.u[1], BAR.v[1], BASE_NAP, BAR.top), // trappentoren, buiten de trommel tot het maaiveld
  blk(BAR.u[0], BAR.v[0], BAR.u[1], BAR.towerFrom + 0.1, DRUM.roof - 0.5, BAR.top),
  disc(DEE.r, DRUM.roof - 0.5, DEE.top, DEE.c).intersect(east(BAR.u[0] + 0.1, DRUM.roof - 1, DEE.top + 1)),
  blk(DEE_UNIT.u[0], DEE_UNIT.v[0], DEE_UNIT.u[1], DEE_UNIT.v[1], DEE.top - 0.5, DEE_UNIT.top),
  under(blk(SKYLIGHT.u[0], SKYLIGHT.v[0], SKYLIGHT.u[1], SKYLIGHT.v[1], DRUM.roof - 0.5, TOP), 0, -SKYLIGHT.slope, SKYLIGHT.low + SKYLIGHT.slope * SKYLIGHT.v[1]),
];

const annex = [
  blk(ANNEX.u[0], ANNEX.v[0], ANNEX.u[1], ANNEX.v[1], BASE_NAP, ANNEX.top),
  blk(ANNEX_LOW.u[0], ANNEX_LOW.v[0], ANNEX_LOW.u[1], ANNEX_LOW.v[1], BASE_NAP, ANNEX_LOW.top),
  blk(LINK.u[0], LINK.v[0], LINK.u[1], LINK.v[1], BASE_NAP, LINK.top),
  blk(CORRIDOR.u[0], CORRIDOR.v[0], CORRIDOR.u[1], CORRIDOR.v[1], BASE_NAP, CORRIDOR.top),
];

// ---------- atrium ----------
const stepWest = STRIP.u[0] - SETBACK.width; // westgevel van het Filmcentrum onder de richel van +21,3
const atriumPts = [
  [diag(ATRIUM.north), ATRIUM.north],
  [WALK.u, walkNorth],
  [WALK.u, WING.north - 0.2],
  [STRIP.u[0] + 0.12, WING.north - 0.2],
  [STRIP.u[0] + 0.12, ATRIUM.nubV],
  [ATRIUM.nubU, ATRIUM.nubV],
  [ATRIUM.nubU, ATRIUM.nosV],
  [ATRIUM.nosU, ATRIUM.nosV],
  [ATRIUM.nosU, ATRIUM.north],
];
const sheds = SHEDS.map(([vN, uW]) => {
  const north = Math.min(vN, ATRIUM.nosV); // de eerste tand loopt in het NOS-pand door en eindigt hier op de pandgrens
  return under(blk(uW, vN - SHED.pitch, SHED.east, north, ATRIUM.top - 0.5, TOP), 0, SHED.slope, SHED.high - SHED.slope * vN);
});
// Nis langs de pui: een strook van NICHE aan de binnenkant tot 1 m buiten de lijn.
const puiNormal = [-1 / Math.hypot(1, 0.367), -0.367 / Math.hypot(1, 0.367)]; // naar buiten, naar het voorplein
const puiPoint = (v, d) => [diag(v) + d * puiNormal[0], v + d * puiNormal[1]];
const pui = col([puiPoint(PUI.v[0], -NICHE), puiPoint(PUI.v[0], 1), puiPoint(PUI.v[1], 1), puiPoint(PUI.v[1], -NICHE)], ...PUI.nap);
const atrium = [col(atriumPts, BASE_NAP, ATRIUM.top).subtract(pui), ...sheds];

// ---------- Filmcentrum: strook langs de straat ----------
const stripLevels = levels(STRIP_FLOORS);
const above = (lv, nap) => lv.filter(([n0]) => n0 > nap);
const stripBody = union([
  blk(STRIP.u[0], STRIP.v[0], STRIP.u[1], STRIP.v[1], BASE_NAP, STRIP.top),
  blk(SOUTH_BLOCK.u[0], SOUTH_BLOCK.v[0], SOUTH_BLOCK.u[1], SOUTH_BLOCK.v[1], BASE_NAP, SOUTH_BLOCK.top),
  // Teruggelegde bovenste laag: de westgevel eronder staat SETBACK.width verder naar buiten.
  blk(stepWest, SETBACK.south, STRIP.u[0] + 0.1, STRIP.v[1], ATRIUM.top - 0.5, SETBACK.top),
]).subtract(
  union([
    // oostgevel boven de laagbouw, westgevel boven het atrium (onder en boven de richel)
    ...bandsV(STRIP.u[1], +1, SOUTH_BLOCK.v[1], STRIP.v[1], above(stripLevels, EAST_LOW.top)),
    ...bandsV(stepWest, -1, WING.north, STRIP.v[1], above(stripLevels, ATRIUM.top).filter(([, n1]) => n1 < SETBACK.top)),
    ...bandsV(STRIP.u[0], -1, WING.north, STRIP.v[1], above(stripLevels, SETBACK.top)),
    // zuidblok: oostgevel boven de luifel, noordgevel boven de laagbouw, zuidgevel
    ...bandsV(SOUTH_BLOCK.u[1], +1, SOUTH_BLOCK.v[0], SOUTH_BLOCK.v[1], above(stripLevels, CANOPY.top)),
    ...bandsU(SOUTH_BLOCK.v[1], +1, STRIP.u[1], SOUTH_BLOCK.u[1], above(stripLevels, EAST_LOW.top)),
    ...bandsU(SOUTH_BLOCK.v[0], -1, STRIP.u[1], SOUTH_BLOCK.u[1], stripLevels),
    ...bandsU(SOUTH_BLOCK.v[0], -1, SOUTH_EAST.u[0], STRIP.u[1] + 2 * CORNER, above(stripLevels, SOUTH_EAST.top)),
  ]),
);
const ledge = (u0, v0, u1, v1, top = LEDGE.top) => blk(u0, v0, u1, v1, top - LEDGE.thick, top);
const strip = [
  stripBody,
  blk(EAST_LOW.u[0], EAST_LOW.v[0], EAST_LOW.u[1], EAST_LOW.v[1], BASE_NAP, EAST_LOW.top),
  ...EAST_HOODS.v.map(([v0, v1]) => blk(EAST_HOODS.u[0], v0, EAST_HOODS.u[1], v1, EAST_LOW.top - 0.5, EAST_HOODS.top)),
  col(CANOPY.pts, CANOPY.top - CANOPY.thick, CANOPY.top),
  blk(PENTHOUSE.u[0], PENTHOUSE.v[0], PENTHOUSE.u[1], PENTHOUSE.v[1], WING.top - 0.5, PENTHOUSE.top),
  blk(PLANT.u[0], PLANT.v[0], PLANT.u[1], PLANT.v[1], STRIP.top - 0.5, PLANT.top),
  ...COOLERS.v.map(([v0, v1]) => blk(COOLERS.u[0], v0, COOLERS.u[1], v1, STRIP.top - 0.5, COOLERS.top)),
  blk(SOUTH_EAST.u[0], SOUTH_EAST.v[0], SOUTH_EAST.u[1], SOUTH_EAST.v[1], BASE_NAP, SOUTH_EAST.top),
  // Richel op +14,85 langs de noord- en de zuidgevel van het zuidblok (AHN 0,7 m).
  ledge(STRIP.u[1] - LEDGE.into, SOUTH_BLOCK.v[1] - LEDGE.into, SOUTH_BLOCK.u[1], SOUTH_BLOCK.v[1] + LEDGE.out),
  ledge(SOUTH_EAST.u[0] - LEDGE.into, STRIP.ledgeSouth, SOUTH_BLOCK.u[1], SOUTH_BLOCK.v[0] + LEDGE.into),
];

// ---------- Filmcentrum: westvleugel, zuidstrook en zuidwestvleugel ----------
const wingLevels = levels(WING_FLOORS);
const wingPts = [
  [WING.west, WING.north], [STRIP.u[0] + 0.12, WING.north], [STRIP.u[0] + 0.12, STRIP.v[0] + 0.1], [WING.stripEast, STRIP.v[0] + 0.1],
  [WING.stripEast, WING.stripSouth], [WING.stripWest, WING.stripSouth], [WING.stripWest, WING.south], [WING.west, WING.south],
];
const wingBody = col(wingPts, BASE_NAP, WING.top).subtract(
  union([
    ...bandsU(WING.north, +1, WING.west, WALK.u, wingLevels),
    ...bandsU(WING.south, -1, WING.west, WING.stripWest, wingLevels),
    ...bandsV(WING.stripWest, -1, SOUTH_WEST.v[1], WING.south, wingLevels),
    ...bandsV(WING.stripEast, +1, WING.stripSouth, SOUTH_EAST.v[0], wingLevels),
    ...bandsU(WING.stripSouth, -1, SOUTH_HEAD.tower.u[1], WING.stripEast, wingLevels),
  ]),
);
const southWestLevels = levels(SOUTH_WEST_FLOORS);
const southWestBody = blk(SOUTH_WEST.u[0], SOUTH_WEST.v[0], SOUTH_WEST.u[1], SOUTH_WEST.v[1], BASE_NAP, SOUTH_WEST.top).subtract(
  union([...bandsU(SOUTH_WEST.v[1], +1, SOUTH_WEST.u[0], WING.stripWest, southWestLevels), ...bandsU(SOUTH_WEST.v[0], -1, SOUTH_WEST.u[0], WING.stripWest, southWestLevels)]),
);
const wings = [
  wingBody,
  ledge(WEST_HEAD.u, WING.north - LEDGE.into, WALK.u + 0.1, WING.north + LEDGE.out), // noordgevel van de westvleugel
  ledge(WEST_HEAD.u, WING.south - LEDGE.out, WING.stripWest + LEDGE.into, WING.south + LEDGE.into), // zuidgevel van de westvleugel
  ledge(WEST_HEAD.u, WING.south - LEDGE.out, WING.west + LEDGE.into, WING.north + LEDGE.out), // galerij aan de westkop
  ledge(WING.stripWest - LEDGE.out, SOUTH_WEST.v[1] - LEDGE.into, WING.stripWest + LEDGE.into, WING.south + LEDGE.into), // westgevel van de zuidstrook
  ledge(SOUTH_HEAD.tower.u[1] - LEDGE.into, SOUTH_HEAD.v, SOUTH_HEAD.east, WING.stripSouth + LEDGE.into), // galerij aan de zuidkop
  blk(WEST_HEAD.u, WEST_HEAD.tower.v[0], WING.west + LEDGE.into, WEST_HEAD.tower.v[1], BASE_NAP, WEST_HEAD.tower.top),
  blk(SOUTH_HEAD.tower.u[0], SOUTH_HEAD.tower.v, SOUTH_HEAD.tower.u[1], WING.stripSouth + LEDGE.into, BASE_NAP, SOUTH_HEAD.tower.top),
  southWestBody,
  ledge(SOUTH_WEST.eave, SOUTH_WEST.v[0], SOUTH_WEST.u[0] + LEDGE.into, SOUTH_WEST.v[1], SOUTH_WEST.eaveTop), // dakrand aan de westkant
  blk(PORCH.u[0], PORCH.v[0], PORCH.u[1], PORCH.v[1], BASE_NAP, PORCH.top),
  blk(STAIR.u[0], STAIR.v[0], STAIR.u[1], STAIR.v[1], BASE_NAP, STAIR.top),
];

// ---------- samenvoegen ----------
let model = union([drum, ...roofWorks, ...annex, ...atrium, ...strip, ...wings]);
if (model.status() !== "NoError") throw Error(`Model kapot: ${model.status()}`);
const pieces = model.decompose();
if (pieces.length !== 1) throw Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
model = model.asOriginal();
console.log("ondervlakken > 15 m2:", JSON.stringify(downFaces(model, BASE).filter((g) => g.area > 15)));
console.log({ origin: ORIGIN, xAxis: X_AXIS });

await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:NPO-gebouw met de Peperbus, het atrium en het Filmcentrum", model]],
  catalog: {
    name: "NPO-gebouw",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Maaiveld op het voorplein ten westen van de Peperbus en langs de kop van
    // de westvleugel: AHN-DTM 4,27 tot 4,39, PDOK-terrein 47,40 tot 47,48 m
    // ellipsoïdisch (2026-12-07). Het binnenhof ligt in het PDOK-terrein tot
    // 0,4 m lager (47,03) en is daarom geen maaiveldpunt.
    groundSamplePoints: [[-17, 0], [-16, 8], [-16, -8], [-12, -20], [-11.5, -30]],
    groundHeight: 47.4,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001617957", "NL.IMBAG.Pand.0402100001626689"],
    description:
      "Oorsprong in het hart van de Peperbus op het maaiveld (NAP +4,3 m), +X op 15,40 graden in RD naar de straat, +Y naar het NOS-gebouw; de Peperbus is een ronde kantoortoren van 28,2 m doorsnede en vijf lagen (dak +23,9) met aan de westkant een terras op +20,45 achter een uitkragende ring, een inham in de zuidgevel, een opbouw in de vorm van een b tot +27,55 die aan de noordkant als trappentoren buiten de trommel doorloopt en een glazen lichtkap; aan de oostkant (+X) een lage aanbouw, het atrium met een schuine pui en zes zaagtand-lichtstraten (+14,85) en het voormalige Filmcentrum: de strook van zes lagen langs de straat (+25,05) met laagbouw, luifel en dakopbouwen, en de westvleugel en zuidstrook van vier lagen (+18,55) met een richel op +14,85 en galerijen met traptorens aan de koppen. Voetafdruk uit BAG en BGT, alle hoogtes uit het AHN (gecontroleerd met de 3D BAG); vloerniveaus en vensterbanden zijn geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      baseNapM: BASE_NAP,
      axisDegrees: AXIS_DEG,
      drumDiameterM: 2 * DRUM.r,
      drumRoofNapM: DRUM.roof,
      drumTerraceNapM: DRUM.terrace,
      roofStructureNapM: BAR.top,
      highestPointNapM: DEE_UNIT.top,
      annexNapM: [ANNEX.top, ANNEX_LOW.top, LINK.top, CORRIDOR.top],
      atriumRoofNapM: ATRIUM.top,
      atriumFacadeDegreesFromV: +((Math.atan(0.367) * 180) / Math.PI).toFixed(1),
      skylightRidgeNapM: SHED.high,
      skylightSlopeDegrees: +((Math.atan(SHED.slope) * 180) / Math.PI).toFixed(1),
      streetWingNapM: STRIP.top,
      streetWingSetbackNapM: SETBACK.top,
      roofPlantNapM: [PENTHOUSE.top, PLANT.top, COOLERS.top],
      lowWingNapM: EAST_LOW.top,
      officeWingsNapM: WING.top,
      ledgeNapM: LEDGE.top,
      southWestWingNapM: SOUTH_WEST.top,
      sizeM: [+(CANOPY.pts[1][0] + RING.rOut).toFixed(2), +(ATRIUM.north - SOUTH_HEAD.tower.v).toFixed(2)],
      estimates: [
        "vloerniveaus: Peperbus 4,0 m per laag (uit het terras op +20,45 en de aanbouw op +8,4), Filmcentrum 3,5 m per laag (uit de richels op +14,85 en +21,3); de vensterbanden zijn blinde nissen van 0,35 m, 1,6 tot 1,9 m hoog, en geschat: van de gevels is geen open foto gevonden",
        "ring om het terras 1,0 m breed en 0,55 m boven het terras (AHN 0,2 m), dakrand van de Peperbus 0,35 m hoog en 0,7 m breed",
        "richel op +14,85 als plaat van 0,9 m dik en 0,9 m breed (AHN 0,7 m); galerijen aan de koppen als plaat van 1,6 en 1,4 m, de open stalen trappen als gesloten torens",
        "richel op +21,3 langs de westgevel van de strook 0,9 m breed (AHN 0,6 m) en als gesloten trede tot het atriumdak",
        "luifel aan de straat als uitkragende plaat van 0,9 m dik zonder kolommen; alleen de contour (BAG) en de bovenkant (AHN) zijn gemeten",
        "atrium en glazen gang als gesloten volumes; wat er onder het dak open is, is niet te zien",
      ],
    },
    sources: [
      "PDOK BAG panden 0402100001617957 (Peperbus met aanbouw, bouwjaar 1996; verblijfsobject 0402010001624276, Bart de Graaffweg 2, 15.000 m2 kantoor) en 0402100001626689 (bouwjaar 1996; Bart de Graaffweg 4), BGT pand en Actueel_orthoHR; 2026-12-07",
      "PDOK luchtfoto's 2018 tot en met 2025 (service.pdok.nl/hwh/luchtfotorgb/wms/v1_0, lagen <jaar>_ortho25 en <jaar>_orthoHR): opbouw, ring, schuine pui, lichtstraten, galerijen en gevelbanden uit de wisselende scheefstand",
      "AHN DSM en DTM 0,5 m via de PDOK WCS (service.pdok.nl/rws/ahn/wcs/v1_0), uitgelezen in het gebouwstelsel",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001617957 en .../NL.IMBAG.Pand.0402100001626689 (3D BAG, LoD2.2 op AHN5 2023, TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle",
      "OpenStreetMap (ODbL): way 52652986 'Peperbus' en way 66559026 'Filmcentrum', alleen voor de namen van de twee bouwdelen",
      "Bestemmingsplan Media Park Hilversum, bijlage bij de toelichting (ruimtelijkeplannen.nl, NL.IMRO.0402.05bp00mediapark-oh01), uit een zoekresultaat: 'NOS: A. Filmcentrum, kantoren 15.754 m2; B. Peperbus, kantoren 2.995 m2'",
    ],
  },
});
