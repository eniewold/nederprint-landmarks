// NOS-gebouw (Videocentrum), Media Park Hilversum (Journaalplein 1, 1980):
// het getrapte betonnen kantoor- en studiogebouw van de NOS. Het hoofdblok
// van vijf bouwlagen met de techniekverdieping en de drie hogere dakblokken,
// de lagere westvleugel, de lage strook met de entree aan het Journaalplein,
// het pleindek daarvoor, het oostblok en de smalle strook langs de straat,
// de glazen verbinding naar het NPO-gebouw en de schotelantennes op de
// terrassen aan de west- en zuidkant.
//
//   node scripts/generate-nos-gebouw-hilversum.mjs              # 1:1000 (standaard)
//   node scripts/generate-nos-gebouw-hilversum.mjs --scale 2000
//
// Het model staat in het stelsel van het gebouw: de oorsprong ligt op RD
// (140080, 472415), midden in het hoofdblok, +X wijst 15,417 graden noord van
// oost (lengtegewogen richting van alle gevels in de BAG-contour, in het
// AHN-DSM aan de dakranden bevestigd), +Y naar het noordnoordwesten, naar het
// Journaalplein. Hoogtes staan in het script als NAP en worden met rel()
// omgerekend naar meters boven het maaiveld aan de west-, zuid- en oostkant
// (NAP +4,4 m). Het Journaalplein aan de noordkant ligt een bouwlaag hoger
// (NAP +8,25 m) op het dek van de parkeergarage.
//
// De bouwdelen zijn prisma's op de dakranden uit het AHN-DSM (0,5 m), die
// 0,8 tot 0,9 m buiten de BAG-contour liggen: de borstweringsbanden kragen
// zoveel uit voor de terugliggende puien. Dakhoogtes zijn de mediaan per
// dakvlak in het DSM. De vensterbanden liggen in het model 0,6 m terug met
// een schuine bovenkant, zodat ze zonder steun printen.
import {
  box, circle, downFaces, hull, Manifold, prism, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "nos-gebouw-hilversum";
const ORIGIN = [140080, 472415];
const ANGLE = 15.417; // richting van +X in RD, graden noord van oost
const X_AXIS = [+Math.cos((ANGLE * Math.PI) / 180).toFixed(5), +Math.sin((ANGLE * Math.PI) / 180).toFixed(5)];
const GROUND_NAP = 4.4;
const rel = (nap) => +(nap - GROUND_NAP).toFixed(3);
const BASE = -1.0; // onderkant van het model, 1 m onder het maaiveld

// Blok van de onderkant tot een hoogte (NAP), of tussen twee hoogtes.
const blk = (x0, y0, x1, y1, nap) => box(x0, y0, BASE, x1, y1, rel(nap));
const slab = (x0, y0, x1, y1, nap0, nap1) => box(x0, y0, rel(nap0), x1, y1, rel(nap1));
const poly = (pts, nap) => prism(pts, BASE, rel(nap));

// ---------- hoofdmaten (x, y in het gebouwstelsel; hoogtes in NAP) ----------
// Bouwlaag 4,05 m: een borstweringsband van 1,75 m en een vensterband van
// 2,3 m (verhoudingen van foto's, geteld vanaf de dakrand).
const FLOOR = 4.05;
const BAND = 1.75;
const GLASS_H = FLOOR - BAND;

// Hoofdblok: vijf bouwlagen, dakrand +24,65 m (DSM +24,59 noord en oost,
// +24,69 west en zuid). Het zuidoostelijke deel loopt door tot de pandgrens
// met het NPO-gebouw (y = -57,32). Aan de zuidgevel ligt de bovenste bouwlaag
// 0,7 m terug achter de borstwering van de galerij (DSM: dakrand op
// y = -49,45, de lagen eronder op -50,15).
const MAIN = {
  roof: 24.65,
  ring: [
    [-22.45, -49.45], [17.5, -49.45], [17.5, -57.32], [31.85, -57.32], [31.85, -48.2], [27.2, -48.2], [27.2, -24.55],
    [26.4, -24.55], [26.4, 5.96], [26.95, 5.96], [26.95, 25.35], [-14.7, 25.35], [-14.7, -0.2], [-22.45, -0.2],
  ],
  southStep: { rect: [-22.45, -50.15, 17.5, -49.35], top: 21.55 },
  // Onderbouw van drie bouwlagen langs de oostgevel, in de lijn van het oostblok.
  eastLedge: { rect: [26.3, -24.65, 27.2, 6.06], top: 16.9 },
  fascia: { rect: [-4.2, 24.35, 26.95, 25.35], top: 25.2 }, // opstaande dakrand aan de noordgevel
};
// Westvleugel: vier bouwlagen, dak +20,86 m; aan de noordkant steekt hij
// 5,45 m voor de noordgevel van het hoofdblok uit, tot x = -4,2. Ook hier ligt
// de bovenste bouwlaag aan de zuidgevel 0,8 m terug.
const WING = {
  roof: 20.86,
  ring: [[-45.7, -18.2], [-22.35, -18.2], [-22.35, -0.3], [-14.6, -0.3], [-14.6, 25.25], [-4.2, 25.25], [-4.2, 30.8], [-45.7, 30.8]],
  southStep: { rect: [-45.7, -19.0, -22.35, -18.1], top: 17.76 },
};
// Lage strook met de entree aan het plein: dak +12,73 m.
const STRIP = { roof: 12.73, ring: [[-37.85, 30.7], [-4.3, 30.7], [-4.3, 25.25], [25.7, 25.25], [25.7, 38.45], [-37.85, 38.45]] };
// Pleindek voor de entree (deel van het BAG-pand), tot de pandgrens met de
// parkeergarage (y = 53,1). Het westelijke deel ligt 0,2 m hoger.
const DECK = { east: { rect: [-14.55, 38.35, 26.3, 53.1], top: 8.25 }, west: { rect: [-30.0, 38.35, -14.45, 46.15], top: 8.47 } };
// Oostkant: de smalle strook langs de straat (+20,85 m), de schijf en het
// lage blok op de noordoosthoek, het oostblok van drie bouwlagen (+16,93 m),
// het lage blok daar ten zuiden van en de plint langs de straat (+8,41 m,
// 1,5 m buiten de BAG-contour).
const EAST = {
  strip: { rect: [26.3, 5.96, 28.6, 25.35], top: 20.85 },
  fin: { rect: [24.6, 25.25, 26.0, 33.4], top: 16.92 },
  cornerLow: { rect: [25.6, 25.25, 28.6, 33.8], top: 12.61 },
  block: { rect: [26.3, -49.35, 37.8, -24.55], top: 16.93 },
  low: { rect: [31.75, -57.45, 39.15, -49.25], top: 8.41 },
  plinth: { rect: [37.7, -49.35, 39.15, -26.0], top: 8.41 },
};
// Glazen verbinding naar het NPO-gebouw, tot de pandgrens (y = -58,22, ten
// oosten van x = 15,56 al op y = -57,32). Het
// dak loopt van de gevel (+15,65 m) af naar +14,8 m; de westwand staat schuin.
// Tegen het hoofdblok staat een trappenhuis (+21,26 m).
const LINK = {
  west: [[6.0, -49.9], [6.95, -54.5], [7.75, -58.22]], // x van de westwand bij y
  east: 17.6,
  boundary: [15.56, -57.32], // ten zuiden hiervan hoort alleen x < 15,56 bij het pand
  roofAtWall: 15.65,
  roofLow: 14.8,
  skylight: { rect: [9.8, -58.22, 15.3, -56.2], top: 15.45 },
  stair: { rect: [15.9, -57.32, 17.6, -54.4], top: 21.26 },
};

// ---------- techniekverdieping en dakblokken ----------
const PLANT = {
  top: 27.94,
  rects: [
    [-9.85, -41.6, 18.2, 6.2],
    [-9.85, 6.1, 8.3, 9.6],
    [-0.15, 9.5, 8.3, 10.9],
    [18.1, -41.6, 23.55, -36.6],
    [17.55, -54.85, 23.55, -41.5],
  ],
};
const BLOCKS = {
  north: { rect: [-21.6, 9.0, -0.05, 22.1], top: 28.94, from: 20.0 }, // het blok met het NOS-logo, deels boven de westvleugel
  centre: { rect: [-5.7, -10.1, 17.9, 6.2], top: 28.95, from: 24.0 },
  south: { rect: [-13.35, -33.45, 10.5, -17.3], top: 28.95, from: 24.0 },
  east: { rect: [18.6, -22.75, 26.4, -17.0], top: 29.16, from: 24.0 },
};
// Luchtbehandelingskasten op de techniekverdieping en de twee rijen
// koelers op het noordelijke dak.
const UNITS = [
  { rect: [12.4, -21.6, 15.6, -17.6], top: 29.3, from: 27.4 },
  { rect: [12.4, -33.5, 15.6, -29.4], top: 29.3, from: 27.4 },
  { rect: [-5.4, -44.6, -0.6, -41.5], top: 28.0, from: 24.0 }, // installatie op het zuidelijke terras
  { rect: [7.6, 14.0, 20.3, 16.5], top: 26.58, from: 24.0 },
  { rect: [7.6, 18.5, 20.3, 21.0], top: 26.58, from: 24.0 },
];

// ---------- entree ----------
// Luifel met het NOS-bord op twee penanten onder de band boven de pui aan
// het plein, 0,3 m voor de band (plaats en maten van een foto geschat; in
// het DSM steekt hij niet voor de band uit).
const ENTRANCE = { x0: 0.5, x1: 7.5, back: 37.8, front: 38.75, pier: 1.2, canopy: [10.5, 11.9] };

// ---------- schotelantennes ----------
// Schotels vanaf circa 2,7 m doorsnee op het westelijke en zuidelijke
// terras (+24,69 m), plaats en doorsnee uit de luchtfoto, hoogte van de
// bovenrand in het DSM gecontroleerd. Ze kijken naar het zuidzuidoosten
// (-Y, azimut 164,6 graden) op 28 graden elevatie. Elke schotel is de
// omhullende van de schijf en zijn voet, zodat hij zonder steun print.
const DISH = { elevation: 28, thick: 0.5, clear: 0.55, terrace: 24.69 };
const DISHES = [
  // [x, y, straal]
  [-19.6, -3.25, 1.5], [-15.9, -3.4, 1.55], [-19.6, -8.9, 1.55], [-16.1, -10.5, 1.55], [-19.25, -16.5, 1.55],
  [-18.9, -29.1, 1.95],
  [-10.25, -46.8, 1.55], [-5.1, -47.9, 1.55],
  [8.3, -47.5, 1.35], [11.2, -47.25, 1.55], [14.1, -47.5, 1.35],
  [3.7, -48.0, 2.4], // de grote schotel aan de zuidrand
];
const dish = ([x, y, r]) => {
  const tilt = 90 - DISH.elevation;
  const s = Math.sin((tilt * Math.PI) / 180);
  const z = rel(DISH.terrace);
  const disc = Manifold.cylinder(DISH.thick, r, r, 32, true).rotate([tilt, 0, 0]).translate([x, y, z + DISH.clear + r * s]);
  const foot = Manifold.cylinder(0.8, Math.max(0.7, 0.45 * r), Math.max(0.7, 0.45 * r), 24).translate([x, y, z - 0.5]);
  return Manifold.hull([disc, foot]);
};

// ---------- gevels ----------
// Vensterbanden die 0,6 m terugliggen tussen de borstweringsbanden, met een
// schuine bovenkant (50 graden) zodat ze zonder steun printen. De onderste
// band loopt door tot onder het maaiveld: de begane grond ligt terug.
const GLASS = { depth: 0.6, out: 0.5, slope: Math.tan((50 * Math.PI) / 180) };
const PIER = 0.6; // penant waar een gevel tegen een ander bouwdeel eindigt
const OPEN = 0.3; // uitloop voorbij een vrije hoek
// Uitsnede op de gevel van a naar b (linksom langs het bouwdeel, de buitenkant
// ligt rechts) tussen s0 en s1 langs de gevel, van z0 tot z1 (NAP).
const cut = (a, b, s0, s1, z0, z1) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const out = [d[1], -d[0]];
  const at = (s, depth, nap) => [a[0] + d[0] * s - out[0] * depth, a[1] + d[1] * s - out[1] * depth, rel(nap)];
  const head = GLASS.depth * GLASS.slope;
  return hull([s0, s1].flatMap((s) => [
    at(s, -GLASS.out, z0),
    at(s, GLASS.depth, z0),
    at(s, GLASS.depth, z1 - head),
    at(s, -GLASS.out, z1 + GLASS.out * GLASS.slope),
  ]));
};
const UNDER = GROUND_NAP + BASE - 0.5;
// Vensterbanden van boven naar beneden onder een dakrand: `count` lagen;
// `floor` is het dak of dek ervoor (NAP) of "ground" voor een gevel tot het
// maaiveld, waar de onderste band tot onder het model doorloopt.
const levels = (top, count, floor) =>
  Array.from({ length: count }, (_, k) => {
    const z1 = top - BAND - k * FLOOR;
    if (k === count - 1 && floor === "ground") return [UNDER, z1];
    return [k === count - 1 ? Math.max(z1 - GLASS_H, floor + 0.3) : z1 - GLASS_H, z1];
  });
const cuts = [];
// Gevel van a naar b; s0 en s1 zijn afstanden langs de gevel (standaard de
// hele gevel met uitloop voorbij beide hoeken).
const facade = (a, b, bands, s0 = -OPEN, s1 = null) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  for (const [z0, z1] of bands) cuts.push(cut(a, b, s0, s1 ?? len + OPEN, z0, z1));
};

{
  const [P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13] = MAIN.ring;
  const T = MAIN.roof;
  const full = levels(T, 5, "ground");
  const step = MAIN.southStep;
  const L0 = [P0[0], step.rect[1]];
  const L1 = [P1[0], step.rect[1]];
  // Zuidgevel: de bovenste band op de teruggelegde gevel, de band eronder
  // over de hele lengte boven de verbinding, de rest tot de verbinding.
  facade(P0, P1, levels(T, 1, step.top), -OPEN, P1[0] - P0[0] - PIER);
  facade(L0, L1, [full[1]], -OPEN, L1[0] - L0[0] - PIER);
  facade(L0, L1, full.slice(2), -OPEN, LINK.west[0][0] - L0[0] - PIER);
  // Zuidoostelijk deel: westgevel boven de verbinding tot het trappenhuis,
  // oostgevel boven het lage blok, noordgevel boven het oostblok.
  facade(P1, P2, levels(T, 2, LINK.roofAtWall), P1[1] - step.rect[1] + PIER, P1[1] - LINK.stair.rect[3] - PIER);
  facade(P3, P4, levels(T, 2, EAST.block.top), PIER);
  facade(P3, P4, levels(T, 4, EAST.low.top).slice(2), PIER, EAST.block.rect[1] - P3[1] - PIER);
  facade(P4, P5, levels(T, 2, EAST.block.top), -OPEN, P4[0] - P5[0] - PIER);
  // Oostgevel: boven het oostblok, boven de onderbouw (met de banden van de
  // onderbouw zelf) en boven de strook.
  facade(P5, P6, levels(T, 2, EAST.block.top), PIER, P6[1] - P5[1] - PIER);
  facade(P7, P8, levels(T, 2, MAIN.eastLedge.top), PIER, P8[1] - P7[1] - PIER);
  const ledge = MAIN.eastLedge;
  facade([ledge.rect[2], P7[1]], [ledge.rect[2], P8[1]], levels(ledge.top, 3, "ground"), PIER, P8[1] - P7[1] - PIER);
  facade(P9, P10, levels(T, 1, EAST.strip.top), PIER);
  // Noordgevel: drie banden boven de lage strook, één boven de westvleugel.
  const toWing = P10[0] - WING.ring[5][0];
  facade(P10, P11, levels(T, 1, STRIP.roof), -OPEN, toWing - PIER);
  facade(P10, P11, levels(T, 3, STRIP.roof).slice(1), P10[0] - EAST.fin.rect[0] + PIER, toWing - PIER);
  facade(P10, P11, levels(T, 1, WING.roof), toWing + PIER);
  // Boven het dak van de westvleugel, aan weerszijden van het noordelijke dakblok.
  const overWing = levels(T, 1, WING.roof);
  facade(P11, P12, overWing, -OPEN, P11[1] - BLOCKS.north.rect[3] - PIER);
  facade(P11, P12, overWing, P11[1] - BLOCKS.north.rect[1] + PIER, P11[1] - P12[1] - PIER);
  facade(P12, P13, overWing, PIER);
  // Westgevel: boven de vleugel één band, ten zuiden ervan alle vijf (de
  // onderste vier tot de hoek van de galerij aan de zuidgevel).
  const toWingSouth = P13[1] - WING.southStep.rect[1];
  facade(P13, P0, overWing, -OPEN, P13[1] - WING.ring[0][1] - PIER);
  facade(P13, P0, [full[0]], toWingSouth + PIER, P13[1] - P0[1] - PIER);
  facade(P13, L0, full.slice(1), toWingSouth + PIER);
}
{
  const [W0, W1, , , , W5, W6, W7] = WING.ring;
  const full = levels(WING.roof, 4, "ground");
  const step = WING.southStep;
  const L0 = [W0[0], step.rect[1]];
  const L1 = [W1[0], step.rect[1]];
  facade(W0, W1, levels(WING.roof, 1, step.top), -OPEN, W1[0] - W0[0] - 0.1 - PIER);
  facade(L0, L1, full.slice(1), -OPEN, L1[0] - L0[0] - 0.1 - PIER);
  facade(W7, W0, [full[0]], -OPEN, W7[1] - W0[1] - PIER);
  facade(W7, L0, full.slice(1));
  // Noordgevel: boven de lage strook twee banden, ten westen ervan alle vier.
  facade(W6, W7, levels(WING.roof, 2, STRIP.roof));
  facade(W6, W7, full.slice(2), W6[0] - STRIP.ring[0][0] + PIER);
  facade(W5, W6, levels(WING.roof, 2, STRIP.roof), 0.1 + PIER);
}
{
  const [S0, , , , S4, S5] = STRIP.ring;
  // Pui aan het plein boven het dek, daarna de twee lagen tot het maaiveld.
  const toDeckEnd = S4[0] - DECK.west.rect[0];
  facade(S4, S5, [[DECK.west.top + 0.15, STRIP.roof - BAND]], PIER, toDeckEnd - PIER);
  facade(S4, S5, levels(STRIP.roof, 2, "ground"), toDeckEnd + PIER);
  facade(S5, S0, levels(STRIP.roof, 2, "ground"), -OPEN, S5[1] - S0[1] - 0.1 - PIER);
}
{
  const [x0, y0, x1, y1] = EAST.block.rect;
  const T = EAST.block.top;
  // Zuid- en oostgevel boven het lage blok en de plint, noordgevel tot het maaiveld.
  facade([x0, y0], [x1, y0], levels(T, 2, EAST.low.top), MAIN.ring[4][0] - x0 + PIER);
  facade([x1, y0], [x1, y1], levels(T, 2, EAST.plinth.top));
  facade([x1, y1], [x0, y1], levels(T, 3, "ground"), -OPEN, x1 - MAIN.eastLedge.rect[2] - PIER);
}

// ---------- bouwdelen ----------
const rects = (list) => list.map(({ rect, top, from }) => (from === undefined ? blk(...rect, top) : slab(...rect, from, top)));
// Verbinding: twee moten met de schuine westwand, het dak eerst aflopend.
const linkPart = ([xa, ya], [xb, yb], za, zb, east = LINK.east) =>
  hull([
    [xa, ya, BASE], [east, ya, BASE], [xb, yb, BASE], [east, yb, BASE],
    [xa, ya, rel(za)], [east, ya, rel(za)], [xb, yb, rel(zb)], [east, yb, rel(zb)],
  ]);
// x van de westwand op de hoogte van de knik in de pandgrens.
const linkKnee = (() => {
  const [[xa, ya], [xb, yb]] = [LINK.west[1], LINK.west[2]];
  return [xa + ((xb - xa) * (LINK.boundary[1] - ya)) / (yb - ya), LINK.boundary[1]];
})();
const link = union([
  linkPart(LINK.west[0], LINK.west[1], LINK.roofAtWall, LINK.roofLow),
  linkPart(LINK.west[1], linkKnee, LINK.roofLow, LINK.roofLow),
  linkPart([linkKnee[0], linkKnee[1] + 0.1], LINK.west[2], LINK.roofLow, LINK.roofLow, LINK.boundary[0]),
  blk(...LINK.skylight.rect, LINK.skylight.top),
]);

const volumes = union([
  poly(MAIN.ring, MAIN.roof),
  poly(WING.ring, WING.roof),
  poly(STRIP.ring, STRIP.roof),
  ...rects([MAIN.southStep, MAIN.eastLedge, WING.southStep, EAST.block, EAST.strip]),
]);
const shell = volumes.subtract(union(cuts));

const entrance = union([
  slab(ENTRANCE.x0, ENTRANCE.back, ENTRANCE.x1, ENTRANCE.front, ...ENTRANCE.canopy),
  blk(ENTRANCE.x0, ENTRANCE.back, ENTRANCE.x0 + ENTRANCE.pier, ENTRANCE.front, ENTRANCE.canopy[0] + 0.1),
  blk(ENTRANCE.x1 - ENTRANCE.pier, ENTRANCE.back, ENTRANCE.x1, ENTRANCE.front, ENTRANCE.canopy[0] + 0.1),
]);

const building = union([
  shell,
  ...rects([DECK.east, DECK.west, EAST.fin, EAST.cornerLow, EAST.low, EAST.plinth, LINK.stair]),
  link,
  slab(...MAIN.fascia.rect, MAIN.roof - 0.5, MAIN.fascia.top),
  ...PLANT.rects.map((r) => slab(...r, MAIN.roof - 0.5, PLANT.top)),
  ...rects(Object.values(BLOCKS)),
  ...rects(UNITS),
  entrance,
  ...DISHES.map(dish),
]);
if (building.decompose().length !== 1) throw new Error("het model is niet één geheel");
const hanging = downFaces(building, BASE);
console.log("ondervlakken (z boven maaiveld: m2)", JSON.stringify(hanging.map((g) => [g.z, g.area])));

const box3 = building.boundingBox();
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:nos-gebouw", building]],
  title: "NOS-gebouw Hilversum",
  catalog: {
    name: "NOS-gebouw",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Op het maaiveld direct naast de west-, zuid- en oostgevel (AHN-DTM NAP
    // +4,3 tot +4,5 m); niet op het Journaalplein aan de noordkant (+8,25 m).
    groundSamplePoints: [[-48.5, 6], [-34, -22], [-6, -53], [30, -4], [40.5, -37]],
    replacesBuildings: ["NL.IMBAG.Pand.0402100001618024"],
    description:
      "NOS-gebouw op het Media Park (Journaalplein 1), in 1980 gebouwd als Videocentrum. GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt de oorsprong op RD (140080, 472415), midden in het hoofdblok, op het maaiveld aan de west-, zuid- en oostkant (NAP +4,4 m). +X wijst 15,417 graden noord van oost langs de zuidgevel, +Y naar het Journaalplein. Eén node building:nos-gebouw: het hoofdblok van vijf bouwlagen (dakrand +24,65 m) met de techniekverdieping (+27,94 m), de dakblokken (+28,94 tot +29,16 m), luchtbehandelingskasten en koelers; de westvleugel van vier bouwlagen (+20,86 m); de lage strook met de entree en de luifel aan het plein (+12,73 m) en het pleindek ervoor (+8,25 m); het oostblok (+16,93 m), de strook langs de straat (+20,85 m) en de plint (+8,41 m); de glazen verbinding naar het NPO-gebouw tot de pandgrens (+15,65 naar +14,8 m); twaalf schotelantennes van 2,7 tot 4,8 m op de terrassen aan de west- en zuidkant (+24,69 m). Vensterbanden liggen 0,6 m terug tussen de borstweringsbanden; aan de zuidgevels ligt de bovenste bouwlaag 0,7 tot 0,8 m terug. Onderkant 1 m onder het maaiveld. Vervangt de PDOK-reconstructie van het BAG-pand. Nodenaam klasse:label bepaalt de materiaalklasse.",
    realWorld: {
      lengthM: +(box3.max[1] - box3.min[1]).toFixed(2),
      widthM: +(box3.max[0] - box3.min[0]).toFixed(2),
      highestPointNapM: +(box3.max[2] + GROUND_NAP).toFixed(2),
      rotationDeg: ANGLE,
      groundNapM: GROUND_NAP,
      plazaNapM: DECK.east.top,
      mainRoofNapM: MAIN.roof,
      wingRoofNapM: WING.roof,
      entranceStripRoofNapM: STRIP.roof,
      eastBlockRoofNapM: EAST.block.top,
      plantFloorTopNapM: PLANT.top,
      roofBlocksTopNapM: Object.fromEntries(Object.entries(BLOCKS).map(([name, b]) => [name, b.top])),
      floorHeightM: FLOOR,
      dishes: DISHES.length,
      largestDishDiameterM: 2 * Math.max(...DISHES.map((d) => d[2])),
      baseNapM: +(GROUND_NAP + BASE).toFixed(2),
    },
    sources: [
      "PDOK BAG pand 0402100001618024 (bouwjaar 1980), EPSG:28992: contour en richting van de gevels",
      "PDOK AHN DSM/DTM 0,5 m via WCS: dakranden, dakhoogtes, dakopbouwen, schotels en maaiveld",
      "3D BAG (LoD2.2) van het pand: ter controle",
      "PDOK luchtfoto (Actueel_orthoHR): schotels, verbinding, dakopbouwen",
      "https://commons.wikimedia.org/wiki/Category:NOS_(Netherlands)",
    ],
  },
});
