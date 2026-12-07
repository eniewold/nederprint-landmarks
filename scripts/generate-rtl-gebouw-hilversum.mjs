// Genereert een vereenvoudigd, gesloten 3D-model van het RTL-gebouw op het Media
// Park in Hilversum (Barend en Van Dorpweg 2, bouwjaar 2000): het hoofdkantoor
// van RTL Nederland, sinds 1 juli 2025 onderdeel van DPG Media. Een kamvormig
// complex op een helling: de hoge westvleugel om een verdiept binnenhof, twee
// lage dwarsvleugels met daartussen twee open hoven en een vierkante
// middenopbouw, en de lange oostvleugel langs de Mies Bouwmanboulevard die aan
// de zuidkant als brug over de Barend en Van Dorpweg doorloopt tot op Studio 22.
// In elk hof staat een laag paviljoen met een gebogen wand en een schuine pui.
// Alle maten zijn meters op ware grootte.
//
//   node scripts/generate-rtl-gebouw-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-rtl-gebouw-hilversum.mjs --scale 500
//
// Gebouwstelsel = modelstelsel (u, v): oorsprong in het hart van de vierkante
// middenopbouw, op de symmetrieas van de BAG-contour; u langs de dwarsvleugels
// naar het oosten, naar de boulevard (15,38 graden in RD: 30 van de 35
// BAG-randen liggen tussen 15,32 en 15,45, de rest is korter dan 3,7 m), v
// haaks daarop naar het noorden.
// Hoogtes in NAP; z = 0 op het maaiveld aan de westkant (+4,9). Aan de oost-,
// noord- en zuidkant ligt het maaiveld een bouwlaag hoger (+8,3).
//
// Bronnen: BAG-pand 0402100001617965 en het BGT-pand (voetafdruk, arcade,
// kolommen, de weg onder de brug), AHN DSM/DTM 0,5 m (PDOK WCS) in het
// gebouwstelsel uitgelezen voor alle dakniveaus, dakranden, de paviljoens, de
// opbouwen en de schotels, de 3D BAG (LoD2.2 op AHN5 2023, TU Delft/3D
// geoinformatie, CC BY 4.0) als controle van dezelfde niveaus, en de
// PDOK-luchtfoto's van 2016 tot en met 2025 voor de vorm van de paviljoens, de
// glazen dakstroken, de lichtstraten en wat er nu nog op het dak staat. Van de
// gevels is geen open foto gevonden: de onderkant van de brug, van de arcade
// en van de uitbouw aan de noordkop zijn geschat.
import { Manifold, box, circle, prism, union, writeLandmark, downFaces } from "./efteling-kit.mjs";

const slug = "rtl-gebouw-hilversum";
const ORIGIN = [140216.56, 472551.9]; // hart van de middenopbouw (RD)
const AXIS_DEG = 15.38;
const X_AXIS = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)].map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) en hulpfuncties ----------
const GROUND_NAP = 4.9; // AHN-DTM langs de west- en zuidwestkant 4,8 tot 5,0
const UPPER_GROUND = 8.3; // maaiveld aan de oost-, noord- en zuidkant en de vloer van de twee oostelijke hoven (AHN 8,2 tot 8,35)
const BASE_NAP = 4.0; // onderkant van het model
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
const mirror = (solid) => solid.mirror([0, 1, 0]); // spiegeling in de as v = 0

// ---------- westvleugel ----------
// Zeven lagen aan de westkant (+30,03; 3D BAG op AHN5 met zonnepanelen 30,1 tot
// 30,3). De dakrand ligt in het AHN op u = -57,6, drie meter buiten de BAG- en
// BGT-lijn (-54,73); het model volgt het AHN. Aan de hofkant ligt het hoge deel
// terug achter een rand op het niveau van de dwarsvleugels, aan de noordkant
// verder dan aan de zuidkant (daar ligt een leidingstraat).
const WEST = {
  top: 30.03,
  u0: -57.5, // AHN: vanaf hier is het dak dicht; de strook van 1 m erbuiten is de rail van de gevelinstallatie
  uStep: -39.5, // ten oosten hiervan is het hoge deel smaller
  u1: -32.85, // oostrand van het hoge deel
  vOut: 23.87, // BAG -23,89 en 23,86
  vIn: 22.15, // AHN-dakrand van het smallere oostdeel
  recessU: -41.8, // hofkant: het hoge deel ligt terug tot hier
  recessV: [-8.8, 10.2], // en tot hier aan de zuid- en de noordkant van het hof
};
// Lage hoekstukken in de inspringing van het smallere oostdeel (AHN zuid 15,65; 3D BAG 15,66 tot 15,79 aan beide kanten).
const CORNER = { top: 15.65 };
// Rand en armen op +19,24 om het westelijke hof en tot de dwarsvleugels.
const ARM = { top: 19.24, u1: -25.17 };
// Westelijk hof (BAG-gat 1), vloer +4,94: AHN-dakranden.
const COURT1 = { u: [-39.7, -24.5], v: [-6.3, 6.4], floor: 4.94 };
// Gevelonderhoudsinstallatie op het dak: twee lage plateaus (AHN +30,5) en een kast (+31,4 tot +32,4).
const WEST_PLINTHS = [
  [-44.4, 10.2, -40.4, 13.4, 30.52],
  [-43.7, -12.57, -40.45, -10.57, 30.54],
];
const WEST_UNIT = { u: [-46.8, -43.6], v: [11.4, 13.0], top: 31.6 };

// ---------- dwarsvleugels en middenopbouw ----------
// Drie lagen boven het hoge maaiveld (+19,35; 3D BAG 19,30 tot 19,42). De
// vleugels beginnen met een inspringing van 0,75 m tegen de westvleugel (BAG).
const MID = { top: 19.35, u0: -25.17, uStep: -22.21, vIn: 6.77, vOut: 22.04, vStep: 21.28, u1: 22.5 };
// Lichtstraat boven de entree in de noord- en de zuidgevel: glas, 1,15 m onder het dak (AHN 18,2; aan de zuidkant kijkt het AHN erdoorheen tot +11,1).
const ROOFLIGHT = { u: [0.25, 6.36], depth: 2.35, top: 18.2 };
// De travee eronder is in beide gevels een glazen pui (BAG-hoekpunten op u = 0,25 en 6,36): als blinde nis van 0,4 m tot onder de lichtstraat.
const BAY = { depth: 0.4, top: 17.3 };
// Muur met loopbrug tussen het westelijke hof (+4,94) en het middenhof (+8,34): AHN 11,62, hier gelijk aan het paviljoendak.
const LINK = { u: [-24.5, -22.3], top: 11.6 };
// Vierkante middenopbouw, vier lagen (+23,34; 3D BAG 23,52), met aan de oostkant een strook op dakniveau van de vleugels.
const CORE = { half: 7.5, halfV: 7.56, top: 23.34, ledge: 8.7 };

// ---------- paviljoens in de hoven ----------
// Eén laag (+11,6 op een hofvloer van +8,34), in beide hoven een band van
// zuidwest naar noordoost op 19,3 graden met een plat, licht gebold dak (AHN
// 11,51 tot 11,62). De zuidoostzijde is een schuine pui: in het AHN zakt het
// vlak in 1,15 m van +11,6 naar de hofvloer. West: gebogen wand aan de
// noordwestkant (cirkel met straal 20,1 m door 23 AHN-randpunten, rms 0,17 m),
// rechte pui. Oost: rechte wand aan de noordwestkant, gebogen pui (straal
// 19,75 m door 28 randpunten, rms 0,18 m). De twee bogen zijn elkaars
// puntspiegeling om het hart van het complex.
const PAV = { top: 11.6, floor: 8.34, run: 1.15, segments: 256 };
const PAV_WEST = { centre: [-9.77, -15.45], radius: 20.12, edge: [0.3558, 4.133], u: [-22.4, -7.4] }; // dakrand zuidoost: v = k u + v0
const PAV_EAST = { centre: [9.95, 16.2], radius: 19.75, wall: [0.3427, -2.845], u: [8.6, 22.5] }; // wand noordwest: v = k u + v0

// ---------- oostvleugel ----------
// Vijf lagen boven het hoge maaiveld (+27,44; 3D BAG 27,55 tot 27,64). Langs
// de westrand ligt over de hele lengte een glazen dakstrook, langs de oostrand
// een tweede vanaf v = 2,4 naar het zuiden (beide +27,17).
const EAST = {
  top: 27.44,
  u: [24.54, 39.57], // BAG-contour van de zuidelijke uitloper; het AHN-dak loopt hier tot dezelfde lijnen
  v: [-51.14, 22.03],
  glassTop: 27.17,
  glassWest: 22.4, // AHN-dakrand van de westelijke glasstrook
  glassEast: 43.22, // BAG; AHN-dakrand 43,0 tot 43,2
  glassEastNorth: 2.4,
  northTop: 27.52, // dak van de noordoosthoek, zonder glasstrook
  studio: -36.52, // ten zuiden hiervan staat de vleugel op Studio 22 (BAG-pand 0402100001617966); de glasstroken horen daar bij dat pand
};
// Brug over de Barend en Van Dorpweg: het BGT-pand houdt op bij v = -22,05 en
// het BGT-pand van Studio 22 begint bij -36,52; ertussen ligt een rijbaan
// (BGT-wegdeel) onder de vleugel. Onderkant geschat op twee bouwlagen boven de weg.
const BRIDGE = { v: [-36.52, -22.05], under: 15.65 };
// Arcade aan de boulevard: in de BGT ligt de gevel op de begane grond 3,7 m
// terug ten noorden van v = -6,55, met drie kolommen op de rooilijn en een
// uitgebouwde entree. Onderkant van de overstek geschat op een bouwlaag.
const ARCADE = {
  u: 39.51,
  v0: -6.55,
  under: 11.6,
  columns: [6.4, 13.58, 20.53], // zuidrand van elke kolom (BGT 0,9 tot 1,1 m, hier 1,5 m)
  column: 1.5,
  entrance: { u1: 42.38, v: [0.8, 5.59] },
};
// Uitbouw boven aan de noordkop (AHN +26,29, buiten de BAG- en de BGT-contour): als uitkragende doos; de onderkant is geschat.
const NORTH_BOX = { u: [24.3, 28.55], v1: 24.78, top: 26.29, under: 22.3 };
// Installaties op het dak: [u0, v0, u1, v1, bovenkant] (AHN).
const EAST_UNITS = [
  [25.6, -12.87, 28.6, -9.12, 28.4],
  [25.85, -9.22, 28.1, -6.87, 28.95],
  [28.0, -8.87, 29.85, -7.12, 28.9],
  [34.1, -3.37, 35.85, -1.62, 28.9],
  [27.85, 7.38, 29.35, 9.13, 28.8],
  [36.25, -47.07, 38.0, -45.32, 28.4],
];

// ---------- dak van de dwarsvleugels ----------
// Schotelantennes die er in 2025 nog staan (luchtfoto), plaats uit het AHN:
// [u, v, straal, vrije hoogte onder de rand]. Ze kijken naar het
// zuidzuidoosten (-v, azimut 164,6 graden) op 28 graden elevatie. Elke schotel
// is de omhullende van de schijf en zijn voet, zodat hij zonder steun print.
const DISH = { elevation: 28, thick: 0.5 };
const DISHES = [
  [9.4, 19.1, 1.85, 0.3],
  [14.4, 19.3, 1.85, 0.3],
  [-18.7, -18.5, 1.85, 1.6], // staat hoger (AHN-top +24,4)
];
// Drie kastjes op de zuidvleugel (AHN +20,2 tot +20,3; 1,25 m, hier 1,4 m).
const SOUTH_BOXES = { u: [-17.1, -15.7], top: 20.3, v: [-13.9, -11.3, -8.8], size: 1.4 };

// ---------- westvleugel ----------
const westHigh = union([
  blk(WEST.u0, -WEST.vOut, WEST.uStep, WEST.vOut, BASE_NAP, WEST.top),
  blk(WEST.uStep - 0.1, -WEST.vIn, WEST.u1, WEST.vIn, BASE_NAP, WEST.top),
])
  .subtract(blk(WEST.recessU, WEST.recessV[0], WEST.u1 + 1, WEST.recessV[1], ARM.top, TOP));
const corner = blk(WEST.uStep, WEST.vIn - 0.1, WEST.u1, WEST.vOut, BASE_NAP, CORNER.top);
const west = [
  westHigh,
  corner,
  mirror(corner),
  blk(WEST.recessU - 0.1, -WEST.vIn, WEST.u1 + 0.1, WEST.vIn, BASE_NAP, ARM.top),
  blk(WEST.u1, -WEST.vOut, ARM.u1, WEST.vOut, BASE_NAP, ARM.top),
  ...WEST_PLINTHS.map(([u0, v0, u1, v1, top]) => blk(u0, v0, u1, v1, WEST.top - 0.5, top)),
  blk(WEST_UNIT.u[0], WEST_UNIT.v[0], WEST_UNIT.u[1], WEST_UNIT.v[1], WEST.top - 0.5, WEST_UNIT.top),
];
const court1 = blk(COURT1.u[0], COURT1.v[0], COURT1.u[1], COURT1.v[1], BASE_NAP - 1, TOP);

// ---------- dwarsvleugels, muur en middenopbouw ----------
const wingNorth = col(
  [
    [MID.u0 - 0.1, MID.vIn],
    [MID.u1, MID.vIn],
    [MID.u1, MID.vOut],
    [MID.uStep, MID.vOut],
    [MID.uStep, MID.vStep],
    [MID.u0 - 0.1, MID.vStep],
  ],
  BASE_NAP,
  MID.top,
)
  .subtract(blk(ROOFLIGHT.u[0], MID.vOut - ROOFLIGHT.depth, ROOFLIGHT.u[1], MID.vOut + 1, ROOFLIGHT.top, TOP))
  .subtract(blk(ROOFLIGHT.u[0], MID.vOut - BAY.depth, ROOFLIGHT.u[1], MID.vOut + 1, BASE_NAP - 1, BAY.top));
const mid = [
  wingNorth,
  mirror(wingNorth),
  blk(LINK.u[0], -MID.vIn - 0.1, LINK.u[1], MID.vIn + 0.1, BASE_NAP, LINK.top),
  blk(-CORE.half, -CORE.halfV, CORE.half, CORE.halfV, BASE_NAP, CORE.top),
  blk(CORE.half - 0.1, -MID.vIn - 0.1, CORE.ledge, MID.vIn + 0.1, BASE_NAP, MID.top),
];

// ---------- paviljoens ----------
const disc = (centre, radius, nap0, nap1) => col(circle(centre, radius, PAV.segments), nap0, nap1);
const slope = (PAV.top - PAV.floor) / PAV.run; // 2,83 m per m: 70,6 graden
// West: cirkelwand, rechte schuine pui. t = afstand buiten de dakrand, loodrecht op de rand naar het zuidoosten.
const pavilionWest = (() => {
  const [k, v0] = PAV_WEST.edge;
  const len = Math.hypot(1, k);
  const out = [k / len, -1 / len]; // naar buiten
  const footAt = (u) => [u + out[0] * PAV.run, k * u + v0 + out[1] * PAV.run];
  const [uA, uB] = PAV_WEST.u;
  const body = col([footAt(uA - 2), footAt(uB + 2), [uB, 12], [uA, 12]], BASE_NAP, PAV.top)
    .intersect(blk(uA, -12, uB, 12, BASE_NAP - 1, TOP))
    .intersect(disc(PAV_WEST.centre, PAV_WEST.radius, BASE_NAP - 1, TOP));
  // NAP = top - slope * t, met t = (u, v - v0) . out
  return under(body, -slope * out[0], -slope * out[1], PAV.top + slope * v0 * out[1]);
})();
// Oost: rechte wand, gebogen schuine pui als kegelvlak.
const pavilionEast = (() => {
  const [k, v0] = PAV_EAST.wall;
  const [uA, uB] = PAV_EAST.u;
  const cone = Manifold.cylinder(PAV.top - PAV.floor, PAV_EAST.radius + PAV.run, PAV_EAST.radius, PAV.segments).translate([...PAV_EAST.centre, Z(PAV.floor)]);
  const foot = disc(PAV_EAST.centre, PAV_EAST.radius + PAV.run, BASE_NAP, PAV.floor + 0.05);
  return union([cone, foot]).intersect(col([[uA, k * uA + v0], [uA, -12], [uB, -12], [uB, k * uB + v0]], BASE_NAP - 1, TOP));
})();

// ---------- oostvleugel ----------
const eastBody = union([
  blk(EAST.u[0], EAST.v[0], EAST.u[1], EAST.v[1], BASE_NAP, EAST.top),
  blk(EAST.glassWest, EAST.studio, EAST.u[0] + 0.1, EAST.v[1], BASE_NAP, EAST.glassTop),
  blk(EAST.u[1] - 0.1, EAST.studio, EAST.glassEast, EAST.glassEastNorth, BASE_NAP, EAST.glassTop),
  blk(EAST.u[1] - 0.1, EAST.glassEastNorth - 0.1, EAST.glassEast, EAST.v[1], BASE_NAP, EAST.northTop),
])
  .subtract(blk(EAST.glassWest - 1, BRIDGE.v[0], EAST.glassEast + 1, BRIDGE.v[1], BASE_NAP - 1, BRIDGE.under))
  .subtract(blk(ARCADE.u, ARCADE.v0, EAST.glassEast + 1, EAST.v[1] + 1, BASE_NAP - 1, ARCADE.under));
const east = [
  eastBody,
  ...ARCADE.columns.map((v) => blk(EAST.glassEast - ARCADE.column, v, EAST.glassEast, v + ARCADE.column, BASE_NAP, ARCADE.under + 0.1)),
  blk(ARCADE.u - 0.1, ARCADE.entrance.v[0], ARCADE.entrance.u1, ARCADE.entrance.v[1], BASE_NAP, ARCADE.under + 0.1),
  blk(NORTH_BOX.u[0], EAST.v[1] - 0.1, NORTH_BOX.u[1], NORTH_BOX.v1, NORTH_BOX.under, NORTH_BOX.top),
  ...EAST_UNITS.map(([u0, v0, u1, v1, top]) => blk(u0, v0, u1, v1, EAST.top - 0.5, top)),
];

// ---------- schotels en kastjes ----------
const dish = ([u, v, r, clear]) => {
  const tilt = 90 - DISH.elevation;
  const s = Math.sin((tilt * Math.PI) / 180);
  const z = Z(MID.top);
  const plate = Manifold.cylinder(DISH.thick, r, r, 32, true).rotate([tilt, 0, 0]).translate([u, v, z + clear + r * s]);
  const foot = Manifold.cylinder(0.8, 0.45 * r, 0.45 * r, 24).translate([u, v, z - 0.5]);
  return Manifold.hull([plate, foot]);
};
const roofWorks = [
  ...DISHES.map(dish),
  ...SOUTH_BOXES.v.map((v) => blk(SOUTH_BOXES.u[0], v, SOUTH_BOXES.u[1], v + SOUTH_BOXES.size, MID.top - 0.5, SOUTH_BOXES.top)),
];

// ---------- samenvoegen ----------
let model = union([union(west).subtract(court1), ...mid, pavilionWest, pavilionEast, ...east, ...roofWorks]);
if (model.status() !== "NoError") throw Error(`Model kapot: ${model.status()}`);
const pieces = model.decompose();
if (pieces.length !== 1) throw Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
model = model.asOriginal();
console.log("ondervlakken > 15 m2:", JSON.stringify(downFaces(model, BASE).filter((g) => g.area > 15)));
console.log({ origin: ORIGIN, xAxis: X_AXIS });

await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:RTL-gebouw met de westvleugel, de dwarsvleugels, de hofpaviljoens en de oostvleugel", model]],
  catalog: {
    name: "RTL-gebouw",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Maaiveld langs de westgevel, tussen de gevel en de afrit naar de garage:
    // AHN-DTM 4,85 tot 4,95, PDOK-terrein 47,99 tot 48,16 m ellipsoidisch
    // (2026-12-07). Aan de oost-, noord- en zuidkant ligt het maaiveld op +8,3;
    // het model loopt daar onder het terrein door.
    groundSamplePoints: [[-59, -20], [-59, 0], [-59, 10], [-59, 20]],
    groundHeight: 48.0,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001617965"],
    description:
      "Hoofdkantoor van RTL Nederland (sinds 1 juli 2025 een dochter van DPG Media) op het Media Park, Barend en Van Dorpweg 2, bouwjaar 2000. Oorsprong in het hart van de vierkante middenopbouw op het maaiveld aan de westkant (NAP +4,9 m; aan de oost-, noord- en zuidkant ligt het maaiveld op +8,3), +X op 15,38 graden in RD naar de Mies Bouwmanboulevard, +Y naar het noorden. Westvleugel van zeven lagen (+30,03) om een verdiept hof, met lage hoekstukken (+15,65) en een rand op +19,24; twee dwarsvleugels van drie lagen (+19,35) met een lichtstraat boven de entreetravee in de noord- en de zuidgevel; daartussen de middenopbouw (+23,34), een muur tussen de hoven (+11,6) en twee open hoven met elk een paviljoen van een laag (+11,6): een band op 19,3 graden met een cirkelboog van 20 m straal en een schuine pui van 70 graden; de oostvleugel van vijf lagen (+27,44) met glazen dakstroken (+27,17), een arcade met drie kolommen aan de boulevard, een uitbouw aan de noordkop en aan de zuidkant een brug over de Barend en Van Dorpweg tot op Studio 22; drie schotelantennes en de installaties op de daken. Voetafdruk uit BAG en BGT, alle dakhoogtes, dakranden en de paviljoens uit het AHN (gecontroleerd met de 3D BAG); de onderkant van de brug (+15,65), van de arcade (+11,6) en van de uitbouw (+22,3) zijn geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      upperGroundNapM: UPPER_GROUND,
      baseNapM: BASE_NAP,
      axisDegrees: AXIS_DEG,
      westWingNapM: WEST.top,
      westWingCornerBlocksNapM: CORNER.top,
      courtRimNapM: ARM.top,
      westCourtFloorNapM: COURT1.floor,
      crossWingsNapM: MID.top,
      rooflightNapM: ROOFLIGHT.top,
      courtWallNapM: LINK.top,
      centreBlockNapM: CORE.top,
      centreBlockSizeM: [2 * CORE.half, 2 * CORE.halfV],
      pavilionRoofNapM: PAV.top,
      pavilionCourtFloorNapM: PAV.floor,
      pavilionAxisDegrees: +((Math.atan(PAV_WEST.edge[0]) * 180) / Math.PI).toFixed(1),
      pavilionArcRadiusM: [PAV_WEST.radius, PAV_EAST.radius],
      pavilionFrontDegrees: +((Math.atan(slope) * 180) / Math.PI).toFixed(1),
      eastWingNapM: EAST.top,
      eastWingGlassRoofNapM: EAST.glassTop,
      bridgeUndersideNapM: BRIDGE.under,
      bridgeSpanM: +(BRIDGE.v[1] - BRIDGE.v[0]).toFixed(2),
      arcadeUndersideNapM: ARCADE.under,
      arcadeDepthM: +(EAST.glassEast - ARCADE.u).toFixed(2),
      northBoxNapM: [NORTH_BOX.under, NORTH_BOX.top],
      roofPlantNapM: [WEST_UNIT.top, ...EAST_UNITS.map((unit) => unit[4])],
      dishes: DISHES.length,
      dishDiameterM: 2 * DISHES[0][2],
      highestPointNapM: WEST_UNIT.top,
      sizeM: [+(EAST.glassEast - WEST.u0).toFixed(2), +(NORTH_BOX.v1 - EAST.v[0]).toFixed(2)],
      estimates: [
        "onderkant van de brug over de Barend en Van Dorpweg +15,65 (twee bouwlagen boven de weg): de brug zelf volgt uit de BGT (rijbaan onder het BAG-pand) en het AHN, van de hoogte van de doorgang is geen open bron gevonden",
        "arcade aan de boulevard: gevellijn, kolommen en entree uit de BGT, onderkant +11,6 (een bouwlaag) geschat; kolommen 1,5 m (BGT 0,9 tot 1,1 m)",
        "uitbouw aan de noordkop: plaats en bovenkant (+26,29) uit het AHN, buiten de BAG- en de BGT-contour; als uitkragende doos met de onderkant op +22,3",
        "schuine pui van de paviljoens: in het AHN 1,15 m uitloop over 3,26 m hoogte (70 graden); het dak is in het AHN 0,1 m gebold en hier vlak",
        "entreetravee in de noord- en de zuidgevel als blinde nis van 0,4 m; het glas zelf is niet te meten",
        "leidingstraat langs de noordrand van het westelijke hof (AHN 5 tot 19 door elkaar) als dichte rand op +19,24",
        "schotels 3,7 m doorsnee uit de luchtfoto, de bovenrand in het AHN gecontroleerd (zuidvleugel +24,4); voet en schijf als een massieve vorm",
        "westgevel op de AHN-dakrand u = -57,5; de BAG- en de BGT-lijn liggen 2,8 m verder naar binnen",
      ],
    },
    sources: [
      "PDOK BAG pand 0402100001617965 (bouwjaar 2000; verblijfsobject 0402010001624176, Barend en Van Dorpweg 2, 13.346 m2 kantoor, en 0402010001624157, Jos Brinklaan 3, 36 m2), BGT pand, wegdeel en onbegroeid terreindeel; 2026-12-07",
      "PDOK luchtfoto's 2016 tot en met 2025 (service.pdok.nl/hwh/luchtfotorgb/wms/v1_0, lagen <jaar>_ortho25, <jaar>_orthoHR en Actueel_orthoHR): paviljoens, glazen dakstroken, lichtstraten, schotels en dakinstallaties",
      "AHN DSM en DTM 0,5 m via de PDOK WCS (service.pdok.nl/rws/ahn/wcs/v1_0), uitgelezen in het gebouwstelsel: dakniveaus, dakranden, paviljoens, hofvloeren en maaiveld",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001617965 (3D BAG, LoD2.2 op AHN5 2023, TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle",
      "OpenStreetMap (ODbL): node 2877924229 'RTL Nederland' (office=broadcaster, Barend en Van Dorpweg 2), alleen voor de naam van de gebruiker",
      "https://nl.wikipedia.org/wiki/RTL_(Nederland) en https://nl.wikipedia.org/wiki/Media_Park (CC BY-SA): RTL Nederland is sinds 1 juli 2025 een dochter van DPG Media en zit sinds 2003 in dit deel van het Media Park, in het voormalige pand van John de Mol Produkties; geraadpleegd 2026-12-07",
    ],
  },
});
