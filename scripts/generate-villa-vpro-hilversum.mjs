// Genereert een vereenvoudigd, gesloten 3D-model van Villa VPRO op het Media
// Park in Hilversum (MVRDV, 1993-1997; Wim T. Schippersplein 1) met het lage
// entreegebouw dat in de BAG tot hetzelfde pand hoort (Wim T. Schippersplein
// 3A: het dek met de wig van de voormalige Net3-entree). Alle maten zijn meters
// op ware grootte.
//
//   node scripts/generate-villa-vpro-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-villa-vpro-hilversum.mjs --scale 500
//
// De villa is een compact vierkant kantoor van 53,8 x 53,8 m met vijf
// bouwlagen onder een daktuin op NAP +25,85 m. Het staat in een helling: aan de
// zuidkant ligt het maaiveld op +14, aan de noordkant op +8. In het blok zijn
// patio's uitgesneden tot hun eigen vloerniveau (+12,6, +15,65, +19,05 en
// +22,5), het dak heeft drie hellende vlakken (de lange dakhelling boven de
// oostelijke helft, de grashelling naar de noordwestpatio en de trechter naar
// de middenpatio) en op de noordoosthoek is het gebouw opgetild: het dek van
// het entreegebouw loopt daar op +12,75 onder het gebouw door, onder een vloer
// die van de ene verdieping naar de volgende omhoog krult.
//
// Gebouwstelsel (u, v): oorsprong op de zuidwesthoek van het BAG-pand, u langs
// de zuidgevel naar het oosten (10,32 graden in RD), v haaks daarop naar het
// noorden; hoogtes in NAP. Modelstelsel: oorsprong midden in de villa
// (u = v = 26,9) op het maaiveld aan de noordkant (NAP +7,9 m), +X = +u,
// +Y = +v, Z omhoog.
//
// Bronnen: BAG-pand 0402100001618020 en de BGT (voetafdruk), AHN DSM/DTM 0,5 m
// (PDOK WCS) in het gebouwstelsel uitgelezen voor dakniveaus, patio's en de
// planvergelijkingen van de hellende vlakken, de 3D BAG (LoD2.2 op AHN5 2023,
// TU Delft/3D geoinformatie, CC BY 4.0) als controle van dezelfde vlakken, het
// PDOK-terrein voor het maaiveld rondom, en foto's op Wikimedia Commons voor
// de opgetilde hoek, de krul en de wig met de entree.
import { Manifold, CrossSection, box, ccw, prism, rect, union, writeLandmark, downFaces } from "./efteling-kit.mjs";

const slug = "villa-vpro-hilversum";
const SW = [140095.21, 471899.88]; // zuidwesthoek van het BAG-pand (RD)
const AXIS_DEG = 10.32; // zuidgevel, van de zuidwest- naar de zuidoosthoek
const U_DIR = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)];
const V_DIR = [-U_DIR[1], U_DIR[0]];
const SIDE = 53.8; // zijde van de villa (BAG en BGT; AHN-dakrand op halve hoogte 53,7 tot 53,8)
const UC = SIDE / 2; // modeloorsprong in het gebouwstelsel
const VC = SIDE / 2;
const ORIGIN = [0, 1].map((i) => +(SW[i] + UC * U_DIR[i] + VC * V_DIR[i]).toFixed(2));
const X_AXIS = U_DIR.map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) ----------
const GROUND_NAP = 7.9; // maaiveld langs de noordgevel van de villa (AHN-DTM 7,9 tot 8,0; PDOK-terrein 51,11 m ellipsoïdisch)
const BASE_NAP = 2.8; // onderkant van het model: 0,6 m onder de expeditiestraat aan de zuidoostkant (+3,4)
const ROOF = 25.85; // daktuin (AHN 25,8 tot 25,9)
// Vloerniveaus, afgelezen aan de patiovloeren; de vloeropbouw is 0,7 m.
const L0 = 12.6; // entreelaag: de parkeervloer onder het gebouw en de diepe schacht van de middenpatio
const L1 = 15.65;
const L2 = 19.05;
const L3 = 22.5;
const SLAB = 0.7;
const TOP = 45; // bovengrens voor snijblokken (NAP)

// ---------- hulpfuncties: gebouwstelsel (u, v, NAP) -> modelstelsel ----------
const X = (u) => u - UC;
const Y = (v) => v - VC;
const Z = (nap) => nap - GROUND_NAP;
const BASE = Z(BASE_NAP);
const blk = (u0, v0, u1, v1, nap0, nap1) => box(X(u0), Y(v0), Z(nap0), X(u1), Y(v1), Z(nap1));
const col = (pts, nap0, nap1) => prism(pts.map(([u, v]) => [X(u), Y(v)]), Z(nap0), Z(nap1));
// Vlak NAP = a u + b v + c. `under` houdt van een lichaam wat onder het vlak ligt, `over` wat erboven ligt.
const planeArgs = (a, b, c) => {
  const cm = a * UC + b * VC + c - GROUND_NAP; // z = a x + b y + cm in het modelstelsel
  const n = Math.hypot(a, b, 1);
  return [[a / n, b / n, -1 / n], -cm / n];
};
const under = (solid, a, b, c) => solid.trimByPlane(...planeArgs(a, b, c));
const over = (solid, a, b, c) => {
  const [normal, offset] = planeArgs(a, b, c);
  return solid.trimByPlane(normal.map((k) => -k), -offset);
};
// Profiel [[v, NAP], ...] geëxtrudeerd langs u van u0 tot u1.
const extrudeU = (profile, u0, u1) =>
  Manifold.extrude(new CrossSection([ccw(profile.map(([v, nap]) => [Y(v), Z(nap)]))]), u1 - u0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, X(u0), 0, 0, 1]);

// ---------- villa: hoofdmassa en gevelbanden ----------
// Elke verdieping is een glasband tussen de vloerranden; de band ligt als
// blinde nis 0,35 m terug, zodat de vloeren als doorlopende platen tekenen.
const BAND_DEPTH = 0.35;
const BANDS = [
  [L0 + 0.35, L1 - SLAB],
  [L1, L2 - SLAB],
  [L2, L3 - SLAB],
  [L3, ROOF - SLAB],
];

// ---------- villa: daktuin ----------
// De lange dakhelling boven de oostelijke helft: één vlak van +29,2 bij de
// zuidpatio's tot het dakniveau aan de noordgevel (AHN: 29,25 op v = 17,25 en
// 26,2 op v = 51,25; 3D BAG 4,9 graden).
const RAMP = { u: [29.4, 46.2], v: [14.0, SIDE], top: 29.2, slope: -0.0897, at: [17.25, 29.25] };
// Installatieveld in de zuidoosthoek van de dakhelling: koelunits tot +28,2.
const PLANT = { u: [42.3, 46.2], v: [14.0, 25.0], top: 28.2 };
// Liftopbouw van de daktuin en de opbouw aan de westkant van de middenpatio.
const ROOF_BOXES = [
  { name: "liftopbouw", u: [24.6, 27.4], v: [19.3, 21.7], top: 30.0 },
  { name: "opbouw middenpatio", u: [16.2, 18.0], v: [28.8, 31.3], top: 27.3 },
  // Twee lange wanden op het westdak (AHN +27,3 en +28,0, luchtfoto: circa 0,6 m dik; hier 1,2 m).
  { name: "dakwand west", u: [1.2, 2.4], v: [16.0, 31.5], top: 27.3 },
  { name: "dakwand midden", u: [8.4, 9.6], v: [16.0, 31.0], top: 28.0 },
];

// ---------- villa: patio's ----------
// Noordwestpatio: de grashelling daalt van het dak aan de noordgevel naar
// +22,5 (AHN 25,45 op v = 52,25 en 22,65 op v = 44,25; 3D BAG 20 graden) en
// eindigt boven de diepe patio op +15,65.
const NW = { u: [10.0, 15.0], deep: [38.5, 43.6], slope: [43.6, SIDE], a: 0.349, at: [43.8, L3] };
// Middenpatio: +19,05 met aan de oostkant een schacht tot de entreelaag.
const MID = { v: [31.5, 35.6], shallow: [18.0, 25.0], deep: [25.0, RAMP.u[0]] };
// Trechter: het dak daalt diagonaal naar de zuidoosthoek van de middenpatio,
// NAP = 25,85 - 0,2 (u + v - 49) (AHN 25,6 op (20,25 30,25) en 23,9 op
// (28,75 30,25); 3D BAG 14,6 graden).
const FUNNEL = { k: 0.2, fold: 49, pts: [[RAMP.u[0], 19.6], [RAMP.u[0], MID.v[0]], [17.5, MID.v[0]]] };
// Zuidwestpatio: terras op +22,5 met een sleuf die in de zuidgevel uitkomt,
// daarachter een diep deel op +15,65 en een deel op +19,05, met een trap van
// 1,2 m breed van +19,05 naar het terras.
const SWP = {
  terrace: { u: [11.0, 21.4], v: [9.9, 17.0] },
  slot: { u: [16.9, 21.4], v: [-1, 9.9] },
  deep: { u: [11.0, 15.1], v: [17.0, 22.2] },
  mid: { u: [15.1, 21.4], v: [17.0, 22.2] },
  stair: { u: [15.6, 21.4], v: [17.0, 18.2] },
};
// Zuidpatio's tegen de voet van de dakhelling.
const SOUTH = { v: [10.0, RAMP.v[0]], high: [32.5, 38.5], low: [38.5, 44.0] };

// ---------- villa: opgetilde noordoosthoek ----------
// Het dek van het entreegebouw loopt op +12,75 onder de villa door: de entree
// en het parkeren onder het gebouw. De onderkant is de vloer van de eerste
// verdieping, die naar het noorden toe in een vloeiende krul naar de tweede
// verdieping stijgt (foto's van de oostgevel: de krul loopt over bijna twee
// traveeën van 7,2 m). Ten zuiden van de krul is de entreelaag ook open, tot
// achter de expeditiepatio. De hoek staat op kolommen van het stramien van
// 7,2 m (stramienlijnen op 1,7 + 7,2 k); de open ruimte eindigt een halve
// kolom voor een stramienlijn, zodat de kolom daar in de wand opgaat.
const COLUMN = 1.5; // in het echt circa 0,5 m; verdikt om op 1:2000 te kunnen printen
const LIFT = { u: [37.7 - COLUMN / 2, SIDE], v: [30.5 - COLUMN / 2, SIDE], floor: 12.75, low: L1 - SLAB, high: L2 - SLAB, curl: [38.0, 51.0] };
const COLUMNS = [37.7, 44.9, 52.1].flatMap((v) => [44.9, 52.1].map((u) => [u, v]));

// Loopbrug van de helling aan de westkant naar de westgevel (luchtfoto: 1,5 m
// breed, oost-west in RD; AHN +11,2 tot +12,3 boven maaiveld +9,2 tot +11).
const BRIDGE = { from: [-7.6, 22.2], to: [0.2, 20.8], width: 1.8, top: 11.6, thick: 0.6 };

// ---------- entreegebouw (Wim T. Schippersplein 3A) ----------
// Dek op +12,75 dat ten oosten van u = 76,5 naar het voorplein afloopt (AHN
// 12,5 op u = 80,25 en 11,9 op u = 89,25).
const DECK = { u: [SIDE, 89.7], v: [0, SIDE], top: 12.75, fall: -0.067, from: 76.5 };
// Expeditiepatio tussen de villa en het dek: een bordes op +6,8 en langs de
// villa een helling van +7,4 naar +5,3. Die helling zit al in het PDOK-terrein
// (7,4 tot 5,4); het model laat daar een sleuf tot +4,6 open, zodat het
// terrein de vloer is.
const YARD = { u: [SIDE, 64.8], v: [19.3, 37.0], floor: 6.8, ramp: 58.75, rampFloor: 4.6 };
// Wig met de entree: het dak stijgt van het dek naar de kop boven de ingang
// aan het voorplein (AHN 14,5 op u = 76,25 en 18,4 op u = 96,25; 3D BAG 11 graden).
const WEDGE = { u: [67.7, 97.0], v: [9.5, 22.8], a: 0.197, at: [66.75, 12.6] };
const ENTRANCE = { v: [10.6, 21.7], z: [9.0, 12.4], depth: 0.4 }; // glazen pui onder de kop, als blinde nis
// Oplopende rand langs de zuidkant van het dek (AHN 13,2 op (80,25 1,75), 13,7
// op (87,25 1,75) en 12,8 op (85,25 5,75)), die voorbij u = 87,3 weer afloopt
// (13,0 op u = 88,25 en 12,7 op u = 89,25).
const BERM = { u: [76.0, DECK.u[1]], v: [0, 6.2], a: 0.085, b: -0.2, at: [76.0, 1.75, 12.75], end: { a: -0.55, at: [87.3, 13.75] } };

// ---------- villa ----------
let villa = blk(0, 0, SIDE, SIDE, BASE_NAP, ROOF);
{
  const m = 2; // snijmarge buiten de gevels
  const cuts = [];
  for (const [n0, n1] of BANDS) {
    cuts.push(blk(-m, -m, SIDE + m, BAND_DEPTH, n0, n1), blk(-m, SIDE - BAND_DEPTH, SIDE + m, SIDE + m, n0, n1));
    cuts.push(blk(-m, -m, BAND_DEPTH, SIDE + m, n0, n1), blk(SIDE - BAND_DEPTH, -m, SIDE + m, SIDE + m, n0, n1));
  }
  villa = villa.subtract(union(cuts));
}

// Dakhelling met het installatieveld.
const rampC = RAMP.at[1] - RAMP.slope * RAMP.at[0];
const ramp = under(blk(RAMP.u[0], RAMP.v[0], RAMP.u[1], RAMP.v[1], ROOF - 1, RAMP.top), 0, RAMP.slope, rampC).subtract(
  blk(PLANT.u[0], PLANT.v[0] - 1, PLANT.u[1] + 1, PLANT.v[1], PLANT.top, TOP),
);
const roofBoxes = ROOF_BOXES.map((b) => blk(b.u[0], b.v[0], b.u[1], b.v[1], ROOF - 1, b.top));

// Patio's: alles boven de vloer of boven het hellende vlak weg.
const funnelC = ROOF + FUNNEL.k * FUNNEL.fold;
const patioCuts = [
  blk(NW.u[0], NW.deep[0], NW.u[1], NW.deep[1], L1, TOP),
  over(blk(NW.u[0], NW.slope[0], NW.u[1], NW.slope[1] + 1, L1, TOP), 0, NW.a, NW.at[1] - NW.a * NW.at[0]),
  blk(MID.shallow[0], MID.v[0], MID.shallow[1], MID.v[1], L2, TOP),
  blk(MID.deep[0], MID.v[0], MID.deep[1], MID.v[1], L0, TOP),
  over(col(FUNNEL.pts, L0, TOP), -FUNNEL.k, -FUNNEL.k, funnelC),
  blk(SWP.terrace.u[0], SWP.terrace.v[0], SWP.terrace.u[1], SWP.terrace.v[1], L3, TOP),
  blk(SWP.slot.u[0], SWP.slot.v[0], SWP.slot.u[1], SWP.slot.v[1], L3, TOP),
  blk(SWP.deep.u[0], SWP.deep.v[0], SWP.deep.u[1], SWP.deep.v[1], L1, TOP),
  blk(SWP.mid.u[0], SWP.mid.v[0], SWP.mid.u[1], SWP.mid.v[1], L2, TOP),
  blk(SOUTH.high[0], SOUTH.v[0], SOUTH.high[1], SOUTH.v[1], L3, TOP),
  blk(SOUTH.low[0], SOUTH.v[0], SOUTH.low[1], SOUTH.v[1], L2, TOP),
];
// Trap in de zuidwestpatio: één hellend vlak van +19,05 naar +22,5.
const stairA = (L3 - L2) / (SWP.stair.u[1] - SWP.stair.u[0]);
const stair = under(blk(SWP.stair.u[0], SWP.stair.v[0], SWP.stair.u[1], SWP.stair.v[1], L2 - 1, L3), stairA, 0, L2 - stairA * SWP.stair.u[0]);

// Opgetilde hoek: de ruimte tussen het dek en de krullende vloer.
const smooth = (t) => t * t * (3 - 2 * t);
const curl = Array.from({ length: 17 }, (_, i) => {
  const t = i / 16;
  return [LIFT.curl[0] + t * (LIFT.curl[1] - LIFT.curl[0]), LIFT.low + smooth(t) * (LIFT.high - LIFT.low)];
});
const liftProfile = [[LIFT.v[0], LIFT.floor], [LIFT.v[1] + 2, LIFT.floor], [LIFT.v[1] + 2, LIFT.high], ...[...curl].reverse(), [LIFT.v[0], LIFT.low]];
const liftVoid = extrudeU(liftProfile, LIFT.u[0], LIFT.u[1] + 2);
const columns = COLUMNS.map(([u, v]) => blk(u - COLUMN / 2, v - COLUMN / 2, u + COLUMN / 2, v + COLUMN / 2, LIFT.floor - 1, LIFT.high + 1));
// De gevelband van de eerste verdieping volgt de krul: de vloerrand blijft een vloerdikte hoog staan.
const curlEdge = liftVoid.translate([0, 0, SLAB]).intersect(blk(SIDE - BAND_DEPTH - 0.01, LIFT.v[0], SIDE, SIDE - BAND_DEPTH - 0.01, L1 - 1, L2 - SLAB));

villa = union([villa.subtract(union(patioCuts)), ramp, ...roofBoxes, stair]);
// Loopbrug: een plaat met de kop in de helling en in de gevel.
const bridgeDir = [BRIDGE.to[0] - BRIDGE.from[0], BRIDGE.to[1] - BRIDGE.from[1]];
const bridgeLen = Math.hypot(...bridgeDir);
const bridgeN = [(-bridgeDir[1] / bridgeLen) * (BRIDGE.width / 2), (bridgeDir[0] / bridgeLen) * (BRIDGE.width / 2)];
const bridge = col(
  [
    [BRIDGE.from[0] + bridgeN[0], BRIDGE.from[1] + bridgeN[1]],
    [BRIDGE.from[0] - bridgeN[0], BRIDGE.from[1] - bridgeN[1]],
    [BRIDGE.to[0] - bridgeN[0], BRIDGE.to[1] - bridgeN[1]],
    [BRIDGE.to[0] + bridgeN[0], BRIDGE.to[1] + bridgeN[1]],
  ],
  BRIDGE.top - BRIDGE.thick,
  BRIDGE.top,
);
villa = union([villa.subtract(liftVoid), curlEdge.subtract(liftVoid), ...columns, bridge]);

// ---------- entreegebouw ----------
const deck = union([
  blk(DECK.u[0], DECK.v[0], DECK.from, DECK.v[1], BASE_NAP, DECK.top),
  under(blk(DECK.from, DECK.v[0], DECK.u[1], DECK.v[1], BASE_NAP, DECK.top), DECK.fall, 0, DECK.top - DECK.fall * DECK.from),
]).subtract(union([blk(YARD.ramp, YARD.v[0], YARD.u[1], YARD.v[1], YARD.floor, TOP), blk(YARD.u[0] - 0.01, YARD.v[0], YARD.ramp + 0.01, YARD.v[1], YARD.rampFloor, TOP)]));
const wedge = under(blk(WEDGE.u[0], WEDGE.v[0], WEDGE.u[1], WEDGE.v[1], BASE_NAP, TOP), WEDGE.a, 0, WEDGE.at[1] - WEDGE.a * WEDGE.at[0]).subtract(
  blk(WEDGE.u[1] - ENTRANCE.depth, ENTRANCE.v[0], WEDGE.u[1] + 1, ENTRANCE.v[1], ENTRANCE.z[0], ENTRANCE.z[1]),
);
const berm = under(
  under(blk(BERM.u[0], BERM.v[0], BERM.u[1], BERM.v[1], DECK.top - 2, TOP), BERM.a, BERM.b, BERM.at[2] - BERM.a * BERM.at[0] - BERM.b * BERM.at[1]),
  BERM.end.a,
  0,
  BERM.end.at[1] - BERM.end.a * BERM.end.at[0],
);

// ---------- samenvoegen ----------
let model = union([villa, deck, wedge, berm]);
if (model.status() !== "NoError") throw Error(`Model kapot: ${model.status()}`);
const pieces = model.decompose();
if (pieces.length !== 1) throw Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
model = model.asOriginal();
const wedgeTop = +(WEDGE.at[1] + WEDGE.a * (WEDGE.u[1] - WEDGE.at[0])).toFixed(2);
console.log("ondervlakken > 20 m2:", JSON.stringify(downFaces(model, BASE).filter((g) => g.area > 20)));
console.log({ origin: ORIGIN, xAxis: X_AXIS, wedgeTopNap: wedgeTop, rampNorthNap: +(rampC + RAMP.slope * SIDE).toFixed(2) });

const gp = (u, v) => [+X(u).toFixed(1), +Y(v).toFixed(1)];
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:Villa VPRO met patio's, daktuin, opgetilde hoek en entreegebouw", model]],
  catalog: {
    name: "Villa VPRO",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Het maaiveld langs de noordgevel van de villa, 2,7 m buiten de gevel:
    // daar is het PDOK-terrein vlak (51,11 tot 51,18 m ellipsoïdisch = NAP
    // +7,9 tot +8,0). Rond de rest van het pand helt het terrein van +14 naar
    // +3,4; het parkeerterrein ten noorden van het entreegebouw ligt in het
    // PDOK-terrein tot 2 m te hoog.
    groundSamplePoints: [gp(4, 56.5), gp(14, 56.5), gp(24, 56.5), gp(34, 56.5), gp(44, 56.5)],
    groundHeight: 51.11,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001618020"],
    description:
      "Oorsprong midden in de villa op het maaiveld aan de noordkant (NAP +7,9 m), +X op 10,32 graden in RD langs de zuidgevel naar het oosten, +Y naar het noorden; vierkant kantoor van 53,8 x 53,8 m met de daktuin op NAP +25,85 m, patio's tot +12,6, +15,65, +19,05 en +22,5, drie hellende dakvlakken (de dakhelling tot +29,2, de grashelling naar de noordwestpatio en de trechter naar de middenpatio) en de opgetilde noordoosthoek waar het dek op +12,75 onder de krullende vloer doorloopt; aan de oostkant (+X) het entreegebouw uit hetzelfde BAG-pand: dek op +12,75, expeditiepatio op +6,8 en de wig met de entree tot +18,56. Voetafdruk uit BAG en BGT, hoogtes en hellingen uit het AHN (gecontroleerd met de 3D BAG), de opgetilde hoek en de krul uit foto's geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      baseNapM: BASE_NAP,
      roofGardenNapM: ROOF,
      floorsNapM: [L0, L1, L2, L3],
      villaSideM: SIDE,
      axisDegrees: AXIS_DEG,
      roofRampTopNapM: RAMP.top,
      roofRampSlopeDegrees: +((Math.atan(-RAMP.slope) * 180) / Math.PI).toFixed(1),
      northWestSlopeDegrees: +((Math.atan(NW.a) * 180) / Math.PI).toFixed(1),
      funnelSlopeDegrees: +((Math.atan(FUNNEL.k * Math.SQRT2) * 180) / Math.PI).toFixed(1),
      liftedCornerM: [+(LIFT.u[1] - LIFT.u[0]).toFixed(1), +(LIFT.v[1] - LIFT.v[0]).toFixed(1)],
      liftedCornerFloorNapM: LIFT.floor,
      liftedCornerSoffitNapM: [LIFT.low, LIFT.high],
      deckNapM: DECK.top,
      yardNapM: YARD.floor,
      wedgeTopNapM: wedgeTop,
      wedgeSlopeDegrees: +((Math.atan(WEDGE.a) * 180) / Math.PI).toFixed(1),
      estimates: [
        "opgetilde hoek: diepte (twee traveeën van 7,2 m plus de uitkraging), de lengte langs de oostgevel (ruim drie traveeën) en de open noordzijde uit twee foto's; het AHN ziet de onderkant niet",
        "krul: van de onderkant van de eerste naar die van de tweede verdieping over 13 m, vloeiend profiel naar de foto van de oostgevel",
        "kolommen onder de hoek 1,5 m in plaats van circa 0,5 m, op het stramien van 7,2 m",
        "vloerniveaus uit de patiovloeren in het AHN; vloerdikte 0,7 m uit de beschrijving; de gevelbanden zijn blinde nissen van 0,35 m",
        "trap in de zuidwestpatio als één hellend vlak van 1,2 m breed",
        "entreepui van de wig als blinde nis van 0,4 m",
        "loopbrug aan de westgevel: bovenkant +11,6, 0,6 m dik en 1,8 m breed (luchtfoto 1,5 m), uit het AHN en de luchtfoto",
        "twee dakwanden op het westdak 1,2 m dik in plaats van circa 0,6 m",
      ],
    },
    sources: [
      "PDOK BAG pand 0402100001618020 (bouwjaar 1995; verblijfsobjecten Wim T. Schippersplein 1 en 3A), BGT pand, Actueel_orthoHR en het PDOK-terrein; 2026-12-06",
      "AHN DSM en DTM 0,5 m via de PDOK WCS (service.pdok.nl/rws/ahn/wcs/v1_0), uitgelezen in het gebouwstelsel",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001618020 (3D BAG, LoD2.2 op AHN5 2023, TU Delft/3D geoinformatie, CC BY 4.0): hellingen en niveaus ter controle",
      "https://nl.wikipedia.org/wiki/Villa_VPRO_(gebouw) (MVRDV, opgeleverd 1997; stramien 7,2 m, vijf bouwlagen en een daktuin)",
      "https://www.architectuur.org/bouwwerk/361/Villa_VPRO.html (zijde 53 m, entree op de eerste verdieping, vloeropbouw 70 cm)",
      "https://archis.org/?p=1928 (recensie in Archis: de entree onder een vloer die naar de volgende verdieping omkrult, het parkeren op de helft van de entreelaag)",
      "Wikimedia Commons, als visuele referentie: 'NTR gebouw.jpg' (Jeroen Mirck, CC BY 2.0), 'VPRO VARA RVU NPS gebouw 1.JPG' (Itsr, CC BY-SA 3.0) en 'Mediapark, Net3, VPRO (211893339).jpg' (CC BY 2.0); zie de README",
    ],
  },
});
