// Van Nellefabriek, Rotterdam (Brinkman en Van der Vlugt, 1925-1931,
// werelderfgoed): de fabrieksstrook met de tabaks-, koffie- en theefabriek, de
// trappenhuizen aan de straatzijde en de theekoepel op het dak, de hallen
// erachter, het expeditiegebouw met de drie transportbruggen, het gebogen
// kantoor met de loopbrug naar de fabriek, het ketelhuis met de schoorsteen en
// de twee loodsen langs de Schie.
//
//   node scripts/generate-van-nellefabriek.mjs              # 1:1000 (standaard)
//   node scripts/generate-van-nellefabriek.mjs --scale 2000
//
// Het model staat in het stelsel van het gebouw: de oorsprong ligt op RD
// (89323,24, 437704,44), tussen de fabriek en het expeditiegebouw, +u (de
// modelas X) wijst 37,53 graden noord van oost, dwars op de fabrieksstrook
// naar de Schie, en +v (Y) langs de strook naar het noordwesten. Alle gevels,
// dakranden en bruggen zijn in dat stelsel recht; de catalogus draait het model
// met xAxis naar RD. Hoogtes staan in het script als NAP en worden met rel()
// omgerekend naar meters boven het maaiveld (NAP 0,0 m).
//
// De bouwdelen zijn prisma's op de BAG-contouren en op de dakranden uit het
// AHN-DSM (0,5 m, in het gebouwstelsel uitgelezen), met de gemeten dakhoogtes
// in centimeters. De sheddaken van de koffiefabriek (diagonaal, glas op het
// noorden) en van de lage hal zijn zaagtanden met de gemeten steek, de daken
// van het ketelhuis tongewelven. De glasgevels zijn banden die 0,3 m
// terugliggen tussen de borstweringen. De transportbruggen en luifels zijn open
// zoals in het echt: de export vult eronder op.
import { writeFile } from "node:fs/promises";
import path from "node:path";
import {
  Manifold, box, circle, downFaces, flag, hull, mmPerMetre, prism, ring3, scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "van-nellefabriek";
const ORIGIN = [89323.24, 437704.44];
const ANGLE = 37.53; // richting van +u in RD, uit de lange BAG-gevels
const X_AXIS = [Math.cos((ANGLE * Math.PI) / 180), Math.sin((ANGLE * Math.PI) / 180)];
const GROUND_NAP = 0.0;
const rel = (nap) => nap - GROUND_NAP;
const BASE = rel(-0.5);

// Blok van de onderkant tot een dakhoogte (NAP) op een rechthoek of veelhoek.
const blk = (u0, v0, u1, v1, nap) => box(u0, v0, BASE, u1, v1, rel(nap));
const poly = (pts, nap) => prism(pts, BASE, rel(nap));

// ---------- fabrieksstrook ----------
const UW = -11.98; // achtergevel (BAG)
const UE = 7.28; // voorgevel aan de straat (BAG)
const ROOF = { tobacco: 31.09, coffee: 23.75, terrace: 19.92, tea: 12.75 };

// Tabaksfabriek, acht bouwlagen: aan de zuidkant springt de oosthoek in, aan
// de noordkant loopt de koffiefabriek aan de achterzijde 7,5 m door.
const tobacco = poly([[UW, -120.75], [0.91, -120.75], [0.91, -116.6], [UE, -116.6], [UE, -24.5], [-4.5, -24.5], [-4.5, -32], [UW, -32]], ROOF.tobacco);
// Koffiefabriek: vijf bouwlagen tot het terras aan de achterzijde, daarboven
// de teruggelegde branderij met het sheddak.
const COFFEE_W = -6.9;
const coffee = union([
  poly([[COFFEE_W, -32], [-4.5, -32], [-4.5, -24.5], [UE, -24.5], [UE, 56.2], [COFFEE_W, 56.2]], ROOF.coffee),
  blk(UW, -32, COFFEE_W, 18.3, ROOF.terrace),
]);
// Theefabriek, drie bouwlagen, met het smalle eindtravee aan de noordkant; de
// achterste strook loopt tot naast de koffiefabriek door.
const tea = union([
  blk(UW, 56.2, UE, 108.87, ROOF.tea),
  blk(UW, 18.3, COFFEE_W, 56.2, ROOF.tea),
  blk(-10.24, 108.87, 5.5, 111.28, ROOF.tea),
]);

// Sheddak van de koffiefabriek: zaagtanden onder 45 graden op de gevels (steek
// 4,04 m, de kolomafstand van 5,71 m gedeeld door wortel 2), het glas op het
// noorden. p is de afstand
// langs de normaal (1, 1) / wortel 2; elke tand loopt van de dakrand (+23,75)
// op tot +25,30 en valt daar recht af.
const SHED = { pitch: 4.04, face: 3.6, low: ROOF.coffee, high: 25.3, area: [-6.3, -23, 6.0, 50] };
const coffeeSheds = (() => {
  const s = Math.SQRT1_2;
  const [u0, v0, u1, v1] = SHED.area;
  const teeth = [];
  const pMin = (u0 + v0) * s;
  const pMax = (u1 + v1) * s;
  for (let k = Math.floor((pMin - SHED.face) / SHED.pitch); SHED.face + (k - 1) * SHED.pitch < pMax; k++) {
    const pf = SHED.face + k * SHED.pitch;
    const section = [[pf - SHED.pitch, SHED.low - 0.5], [pf - SHED.pitch, SHED.low], [pf, SHED.high], [pf, SHED.low - 0.5]];
    // Langs de nok (1, -1) / wortel 2, ruim voorbij het dak; daarna afgesneden.
    teeth.push(hull([-80, 80].flatMap((t) => section.map(([p, z]) => [p * s + t * s, p * s - t * s, rel(z)]))));
  }
  return Manifold.intersection(union(teeth), box(u0, v0, rel(SHED.low - 0.5), u1, v1, rel(SHED.high + 1)));
})();

// Trappenhuis tussen tabaks- en koffiefabriek, met de liftopbouw en de balkons
// aan de straat, en het lage voorgebouw eronder.
const stairSouth = union([
  poly([[UE, -41.6], [14.5, -41.6], [14.5, -26.76], [12.14, -26.76], [12.14, -24.06], [UE, -24.06]], 31.07),
  blk(6.1, -33.5, 14.5, -26.76, 34.21),
  blk(5.9, -37.5, 8.1, -33.5, 34.21),
  blk(14.5, -36.6, 15.95, -29.55, 29.5),
  poly([[UE, -44.88], [11.61, -44.88], [11.61, -54.2], [15.95, -54.2], [15.95, -41.6], [UE, -41.6]], 3.4),
]);
// Trappenhuis tussen koffie- en theefabriek, met de twee liftopbouwen en de
// lage aanbouwen aan weerszijden.
const stairNorth = union([
  blk(UE, 32.45, 17.98, 50.26, 23.73),
  blk(5.9, 33.5, 12.2, 37.6, 27.03),
  blk(5.9, 45.5, 12.2, 49.6, 27.03),
  blk(UE, 26.95, 15.3, 32.45, 3.48),
  blk(UE, 50.26, 15.3, 55.78, 3.48),
]);
// Kop aan de zuidkant: trappenhuis met de liftopbouw naast de theekoepel, de
// balkons aan de straat en het lage bouwdeel aan de achterzijde.
const stairHead = union([
  blk(3.0, -114.2, UE, -107.2, 34.24),
  blk(-1.2, -110.2, 3.0, -107.3, 39.7),
  blk(UE, -116.55, 9.27, -111.07, 29.5),
  poly([[-14.62, -108.1], [UW, -108.1], [UW, -116.8], [-13.38, -116.8], [-13.38, -112.29], [-14.62, -112.29]], 3.7),
]);
// Theekoepel: glazen trommel met een overstekende dakschijf op een schuine kraag.
const TEA = { c: [-2.7, -110.95], drum: 4.6, roof: 5.2, eave: 36.6, top: 37.2 };
const teaRoom = union([
  prism(circle(TEA.c, TEA.drum, 48), rel(ROOF.tobacco - 0.5), rel(TEA.eave)),
  hull([
    // De kraag begint 0,2 m binnen de trommel, zodat zijn onderkant in het glas verdwijnt.
    ...ring3(circle(TEA.c, TEA.drum - 0.2, 48), rel(TEA.eave - 1.25 * (TEA.roof - TEA.drum + 0.2))),
    ...ring3(circle(TEA.c, TEA.roof, 48), rel(TEA.eave)),
    ...ring3(circle(TEA.c, TEA.roof, 48), rel(TEA.top)),
  ]),
]);
// Laadperron langs de koffiefabriek.
const dock = blk(UE, -21.25, 9.33, 21.9, 1.6);

// Glasgevels: per bouwlaag een band die 0,3 m terugligt, met een schuine
// bovenkant (50 graden) zodat hij zonder steun print. De banden worden uit de
// strook gesneden voordat de hallen en trappenhuizen erbij komen.
const GLASS = { depth: 0.3, out: 0.5, head: 0.3 * Math.tan((50 * Math.PI) / 180), sill: 1.0, height: 3.2, inset: 1.0 };
// Vloerpeilen (NAP): begane grond 5,2 m hoog, daarboven 3,69 m per bouwlaag
// (uit de dakhoogtes van de drie fabrieken: 3, 5 en 8 lagen).
const FLOOR = (i) => 5.3 + (i - 1) * 3.69;
const floors = (from, to) => Array.from({ length: to - from + 1 }, (_, k) => [FLOOR(from + k) + GLASS.sill, FLOOR(from + k) + GLASS.height]);
const GROUND_BAND = [1.2, 4.4];
// Banden op de gevel van a naar b (u, v); `out` is de normaal naar buiten.
const bands = (a, b, out, list) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const at = (s, depth, nap) => [a[0] + d[0] * s - out[0] * depth, a[1] + d[1] * s - out[1] * depth, rel(nap)];
  return list.map(([z0, z1]) =>
    hull([GLASS.inset, len - GLASS.inset].flatMap((s) => [
      at(s, -GLASS.out, z0),
      at(s, GLASS.depth, z0),
      at(s, GLASS.depth, z1 - GLASS.head),
      at(s, -GLASS.out, z1 + (GLASS.head * GLASS.out) / GLASS.depth),
    ])),
  );
};
const W = [-1, 0];
const E = [1, 0];
const N = [0, 1];
const S = [0, -1];
const stripGlass = [
  // Achtergevel: de tabaksfabriek boven de hallen, de koffiefabriek tot het
  // terras met de branderij erboven, de theefabriek over de volle hoogte.
  ...bands([UW, -108.14], [UW, -32], W, floors(2, 7)),
  ...bands([UW, -120.75], [UW, -108.14], W, floors(1, 7)),
  ...bands([UW, -24], [UW, 18.3], W, [GROUND_BAND, ...floors(1, 4)]),
  ...bands([UW, -32], [UW, -24], W, floors(1, 4)),
  ...bands([COFFEE_W, -32], [COFFEE_W, 18.3], W, [[20.9, 23.2]]),
  ...bands([UW, 18.3], [UW, 108.87], W, [GROUND_BAND, ...floors(1, 2)]),
  // Voorgevel: de tabaksfabriek tussen de kop en het trappenhuis, de
  // koffiefabriek boven het laadperron en de theefabriek.
  ...bands([UE, -107.2], [UE, -54.2], E, [GROUND_BAND, ...floors(1, 7)]),
  ...bands([UE, -54.2], [UE, -41.6], E, floors(1, 7)),
  ...bands([UE, -24.06], [UE, 26.95], E, [[2.0, 4.4], ...floors(1, 5)]),
  ...bands([UE, 26.95], [UE, 32.45], E, floors(1, 5)),
  ...bands([UE, 50.26], [UE, 56.2], E, floors(1, 5)),
  ...bands([UE, 56.2], [UE, 108.87], E, [GROUND_BAND, ...floors(1, 2)]),
];
const strip = union([union([tobacco, coffee, tea]).subtract(union(stripGlass)), coffeeSheds, stairSouth, stairNorth, stairHead, teaRoom, dock]);

// ---------- hallen achter de fabriek ----------
// Lage hal met zes sheds: de glaswand op het noordwesten, het dakvlak loopt
// onder 0,45 m per meter af naar de goot.
const LOW = { roof: 9.1, ridge: 11.2, slope: 0.45, pitch: 8.74, first: 2.67, u: [-167.38, -114.4] };
const lowSheds = Array.from({ length: 6 }, (_, k) => {
  const v = LOW.first - k * LOW.pitch;
  const run = (LOW.ridge - LOW.roof) / LOW.slope;
  const section = [[v, LOW.roof - 0.5], [v, LOW.ridge], [v - run, LOW.roof], [v - run, LOW.roof - 0.5]];
  return hull(LOW.u.flatMap((u) => section.map(([vv, z]) => [u, vv, rel(z)])));
});
const halls = union([
  // Lage hal met het vlakke deel aan de noord- en oostkant.
  poly([[-167.38, -50.48], [-101.07, -50.48], [-101.07, -24], [-110.7, -24], [-110.7, 11.47], [-138.79, 11.47], [-138.79, 2.67], [-167.38, 2.67]], LOW.roof),
  ...lowSheds,
  // Hoge hal.
  blk(-110.7, -24, -44.03, 11.47, 14.46),
  // Gang naar de fabriek en de hallen ten zuiden ervan.
  blk(-101.07, -28.28, UW, -24, 5.19),
  blk(-31.6, -35, UW, -28.28, 5.19),
  poly([[-56.42, -108.14], [UW, -108.14], [UW, -35], [-31.6, -35], [-31.6, -28.28], [-56.42, -28.28]], 7.12),
  blk(-32.1, -93.5, UW, -35, 7.7),
  blk(-56.1, -91.3, -32.1, -81, 9.46),
  blk(-50.1, -81, -35.4, -77, 9.3),
]);

// ---------- expeditiegebouw ----------
const EXP = { ring: [[42.99, 30.72], [42.99, 32.39], [35.12, 32.42], [35.06, -23.86], [42.98, -23.88], [43.03, -22.11], [63.63, -22.21], [63.67, 30.72]], roof: 12.7 };
const expeditionGlass = [
  ...bands([35.06, -23.86], [35.06, 32.4], W, floors(1, 2)),
  ...bands([63.65, -22.2], [63.65, 30.72], E, [GROUND_BAND, ...floors(1, 2)]),
  ...bands([43.0, 30.72], [63.65, 30.72], N, [GROUND_BAND, ...floors(1, 2)]),
  ...bands([43.0, -22.16], [63.65, -22.16], S, [GROUND_BAND, ...floors(1, 2)]),
];
const expedition = union([
  poly(EXP.ring, EXP.roof).subtract(union(expeditionGlass)),
  blk(45.8, -21.2, 50.3, -16.6, 15.32),
  blk(45.8, 25, 50.4, 29.7, 15.32),
]);
// Luifel boven het laadperron van het expeditiegebouw.
const canopy = box(31, -22, rel(2.57), 35.5, 32, rel(4.07));

// ---------- transportbruggen ----------
// Koker van 2,8 m hoog langs een as van punten [u, v, bovenkant NAP].
const tube = (pts, width, height = 2.8) =>
  union(pts.slice(1).map((q, i) => {
    const p = pts[i];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = [(-(q[1] - p[1]) / len) * (width / 2), ((q[0] - p[0]) / len) * (width / 2)];
    return hull([p, q].flatMap(([u, v, top]) => [
      [u + n[0], v + n[1], rel(top)], [u - n[0], v - n[1], rel(top)],
      [u + n[0], v + n[1], rel(top - height)], [u - n[0], v - n[1], rel(top - height)],
    ]));
  }));
const BRIDGES = {
  // Twee bruggen van de koffiefabriek naar het expeditiegebouw, met aan beide
  // einden een steil stuk (AHN-DSM per 0,5 m langs de brug, beide bruggen
  // gelijk): bij de fabriek onder 35 graden omhoog tot de knik op 3,3 m van de
  // gevel, dan flauw oplopend, en vanaf de knik op 4,3 m voor het
  // expeditiegebouw onder 22 graden weer omlaag.
  "koffiefabriek noord": [[7.0, 24.35, 6.0], [10.6, 24.35, 8.5], [30.75, 24.35, 11.1], [35.5, 24.35, 9.2]],
  "koffiefabriek zuid": [[7.0, 3.05, 6.0], [10.6, 3.05, 8.5], [30.75, 3.05, 11.1], [35.5, 3.05, 9.2]],
  // Twee lange bruggen recht boven elkaar van de tabaksfabriek omlaag naar het
  // expeditiegebouw. De bovenste (in het AHN-DSM te zien) loopt van de zesde
  // bouwlaag naar de bovenste laag van het expeditiegebouw. De onderste ligt
  // voor het DSM onder de bovenste verborgen: volgens de foto (RCE 20535959)
  // vertrekt ze drie lagen lager, met haar vloer op het peil van +8,99 m, en
  // komt ze één laag onder de bovenste aan, op +5,30 m.
  "tabaksfabriek boven": [[7.0, -55.53, 22.83], [35.5, -10.5, 12.02]],
  "tabaksfabriek onder": [[7.0, -55.53, 11.83], [35.5, -10.5, 8.04]],
};
// De lange bruggen scheren op 0,25 m langs de hoek van het trappenhuis.
const bridges = Object.entries(BRIDGES).map(([name, pts]) => tube(pts, name.startsWith("tabaksfabriek") ? 1.8 : 1.6));
// Loopbrug van het kantoor naar de kop van de fabriek.
const officeBridge = tube([[7.8, -116.0, 7.1], [7.8, -134.0, 7.1]], 1.6);

// ---------- kantoor ----------
const OFFICE = {
  ring: [[31.64, -173.79], [27.19, -170.77], [23.11, -167.26], [19.47, -163.29], [16.3, -158.94], [13.67, -154.24], [11.59, -149.27], [10.11, -144.1], [9.23, -138.79], [8.97, -133.41], [-0.17, -133.38], [-2.11, -131.96], [-4.0, -131.6], [-8.32, -131.58], [-8.3, -133.39], [-11.43, -133.4], [-11.44, -132.88], [-49.47, -132.85], [-49.53, -149.12], [-44.37, -149.1], [6.38, -168.16], [6.73, -167.93], [11.3, -173.77], [14.66, -177.13], [20.0, -181.6], [24.84, -184.86]],
  // Binnenrand van de gebogen vleugel (AHN-DSM).
  inner: [[3.6, -133.4], [3.6, -149.5], [0.6, -152], [0.95, -154], [1.8, -156], [2.95, -158], [3.8, -160], [4.7, -162], [5.6, -164], [6.95, -166], [8.3, -168], [10.2, -170], [11.8, -172], [13.95, -174], [15.6, -176], [18.2, -178], [20.5, -180]],
  low: 8.63, wing: 13.21, slab: 18.08, core: 20.53, lodge: 5.31,
};
// De vleugel eindigt op een dwarse lijn; daarachter ligt de lage portiersloge.
const wingEnd = (() => {
  const p = [26.4, -172];
  const d = [-0.555, -0.832];
  const far = 60;
  // Halfvlak aan de kant van de loge (zuidoost van de lijn).
  return prism([[p[0] - d[0] * far, p[1] - d[1] * far], [p[0] + d[0] * far, p[1] + d[1] * far], [p[0] + d[0] * far + d[1] * -far, p[1] + d[1] * far - d[0] * -far], [p[0] - d[0] * far + d[1] * -far, p[1] - d[1] * far - d[0] * -far]], BASE, 100);
})();
const officeOuter = OFFICE.ring.slice(0, 10); // de gebogen gevel, van de loge naar de fabriek
const officeFloors = [GROUND_BAND, ...floors(1, 2)];
const officeGlass = [
  // De gebogen gevel, per recht stuk van de BAG-contour.
  ...officeOuter.slice(2).flatMap((q, i) => {
    const p = officeOuter[i + 1];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const out = [(q[1] - p[1]) / len, -(q[0] - p[0]) / len]; // de bolle kant, naar de oprit
    const ext = GLASS.inset + 0.05; // de stukken sluiten op elkaar aan
    return bands([p[0] - ((q[0] - p[0]) / len) * ext, p[1] - ((q[1] - p[1]) / len) * ext], [q[0] + ((q[0] - p[0]) / len) * ext, q[1] + ((q[1] - p[1]) / len) * ext], out, officeFloors);
  }),
  // De rechte vleugel: vier lagen aan de noordzijde, drie boven de laagbouw.
  ...bands([-49.47, -132.87], [-11.9, -132.87], N, [GROUND_BAND, [6.3, 8.7], [10.4, 12.8], [14.5, 16.9]]),
  ...bands([-49.5, -149.1], [3.1, -149.1], S, [[10.4, 12.8], [14.5, 16.9]]),
];
const officeBody = union([
  poly(OFFICE.ring, OFFICE.low).subtract(wingEnd),
  Manifold.intersection(poly(OFFICE.ring, OFFICE.lodge), wingEnd),
  Manifold.intersection(poly([...officeOuter.slice(1), ...OFFICE.inner], OFFICE.wing), poly(OFFICE.ring, 100)).subtract(wingEnd),
  blk(-49.5, -149.1, 3.1, -132.87, OFFICE.slab),
]).subtract(union(officeGlass));
const office = union([
  officeBody,
  // Trappenhuis met de liftopbouw aan de entree.
  poly([[-11.9, -141.5], [-4.0, -141.5], [-4.0, -131.6], [-8.6, -131.6], [-8.6, -138.5], [-11.9, -138.5]], OFFICE.core),
  blk(-12, -147, -4.2, -141.5, 19.1),
]);

// ---------- ketelhuis ----------
// Lage kolenbunker met de halfronde uitbouw, het hoge ketelhuis en twee
// tongewelven, de tank en de achtkante schoorsteen.
// Cirkelboog [positie, NAP] van a0 naar a1, van de geboorte tot de kruin.
const arcProfile = (a0, a1, crown, spring) => {
  const hw = (a1 - a0) / 2;
  const sag = crown - spring;
  const r = (hw * hw + sag * sag) / (2 * sag);
  return Array.from({ length: 13 }, (_, i) => {
    const t = Math.asin(hw / r) * (i / 6 - 1);
    return [(a0 + a1) / 2 + r * Math.sin(t), crown - r + r * Math.cos(t)];
  });
};
// Tongewelf met de as langs v (overspanning u0 tot u1) op wanden tot de geboorte.
const vault = (u0, u1, crown, spring, v0, v1) =>
  hull([v0, v1].flatMap((v) => [[u0, v, BASE], [u1, v, BASE], ...arcProfile(u0, u1, crown, spring).map(([u, z]) => [u, v, rel(z)])]));
// Rij tongewelven met de as langs u, tussen de grenzen `edges` langs v: één
// doorsnede in (v, z), geëxtrudeerd van u0 tot u1, zodat de gewelven zonder
// naden in elkaar overgaan.
const vaultRow = (edges, crown, spring, u0, u1) => {
  const top = edges.slice(1).flatMap((v1, k) => arcProfile(edges[k], v1, crown, spring).slice(k === 0 ? 0 : 1));
  const section = [[edges[0], BASE], [edges[edges.length - 1], BASE], ...top.reverse().map(([v, z]) => [v, rel(z)])];
  // Doorsnede in XY, extrusie langs Z; daarna (X, Y, Z) -> (v, z, u).
  return prism(section, 0, u1 - u0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, u0, 0, 0, 1]);
};
// Achthoek met de vlakken evenwijdig aan de gevels; `half` is de halve breedte over de vlakken.
const octagon = (c, half) => circle(c, half / Math.cos(Math.PI / 8), 8, Math.PI / 8);
// Schoorsteen: taps toelopende achtkante schacht, een uitkragende kraag op een
// schuine onderkant en daarboven de twee rookpijpen als één stomp.
const CHIMNEY = { c: [35.4, -75.0], foot: 1.3, neck: 1.0, collar: 1.25, collarFrom: 43.2, collarTop: 44.2, flue: 0.6, top: 45.2 };
const boiler = union([
  poly([[33.63, -41.45], [57.03, -41.61], [57.13, -39.54], [57.57, -38.53], [58.33, -37.72], [59.32, -37.22], [60.41, -37.08], [61.5, -37.31], [62.44, -37.89], [63.13, -38.75], [63.54, -40.35], [63.69, -60.13], [55.66, -60.24], [55.9, -61.21], [55.5, -61.98], [54.86, -62.31], [53.54, -62.35], [53.54, -66.6], [33.63, -66.6]], 5.0),
  blk(41.9, -54.6, 43.6, -44.6, 8.0),
  blk(50.6, -50.2, 54.6, -47.4, 7.0),
  blk(38.6, -66.6, 52.9, -62.4, 13.7),
  blk(37.63, -76.86, 38.9, -66.6, 9.1),
  vault(38.9, 46.6, 12.15, 10.3, -76.86, -66.6),
  vault(46.6, 53.4, 12.05, 10.3, -76.86, -66.6),
  blk(53.4, -76.86, 55.4, -66.6, 4.0),
  prism(circle([56.3, -64.6], 2.1, 32), BASE, rel(12.75)),
  hull([...ring3(octagon(CHIMNEY.c, CHIMNEY.foot), BASE), ...ring3(octagon(CHIMNEY.c, CHIMNEY.neck), rel(CHIMNEY.collarTop))]),
  hull([
    ...ring3(octagon(CHIMNEY.c, CHIMNEY.neck - 0.1), rel(CHIMNEY.collarFrom - 0.45)),
    ...ring3(octagon(CHIMNEY.c, CHIMNEY.collar), rel(CHIMNEY.collarFrom)),
    ...ring3(octagon(CHIMNEY.c, CHIMNEY.collar), rel(CHIMNEY.collarTop)),
  ]),
  prism(octagon(CHIMNEY.c, CHIMNEY.flue), rel(CHIMNEY.collarTop - 0.5), rel(CHIMNEY.top)),
]);

// ---------- loodsen langs de Schie ----------
// De lange loods aan het water: twaalf schaaldaken dwars op de loods, elk een
// cirkelboog van de goot (+5,2 m) naar de kruin (+6,5 m). De L-vormige loods
// erachter heeft een plat dak met lichtstraten.
const QUAY = { u: [69.7, 109.75], v: [-56.95, 144.41], bays: 12, spring: 5.2, crown: 6.5 };
const quayEdges = Array.from({ length: QUAY.bays + 1 }, (_, k) => QUAY.v[0] + ((QUAY.v[1] - QUAY.v[0]) * k) / QUAY.bays);
const quayShed = vaultRow(quayEdges, QUAY.crown, QUAY.spring, QUAY.u[0], QUAY.u[1]);
const yardShed = poly([[-4.96, 152.73], [-4.96, 129.7], [32.09, 129.7], [32.09, 125.65], [33.68, 125.65], [33.68, 72.55], [63.74, 72.55], [63.74, 152.73]], 4.45);

// ---------- samenstellen en controleren ----------
// Zonder de bruggen en de luifel heeft het model geen enkel ondervlak dat
// vlakker hangt dan 45 graden: alles print zonder steun.
const core = union([strip, halls, expedition, office, boiler, quayShed, yardShed]);
const hanging = downFaces(core, BASE);
if (hanging.length > 0) throw new Error(`ondervlakken buiten bruggen en luifel: ${JSON.stringify(hanging)}`);
const complex = union([core, canopy, officeBridge, ...bridges]);
// Fabriek met hallen, expeditiegebouw en kantoor hangen via de bruggen aan
// elkaar; het ketelhuis, de tank, de schoorsteen en de twee loodsen staan los.
const parts = complex.decompose().length;
if (parts !== 6) throw new Error(`verwacht 6 losse delen, gevonden ${parts}`);

const box3 = complex.boundingBox();
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:fabriek", complex]],
  title: "Van Nellefabriek Rotterdam",
  catalog: {
    name: "Van Nellefabriek",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Op de straat en het gras direct rond de gebouwen (AHN-DTM NAP 0,0 tot +0,3 m).
    groundSamplePoints: [[12, -80], [20, 12], [-20, 70], [0, 116], [-20, -127], [45, -30], [66.5, 5], [20, -100], [-120, 16], [66.5, 110], [20, 122]],
    // Terugval: het laagste PDOK-maaiveld op die punten, ellipsoïdisch (NAP + 43,6 m).
    groundHeight: 43.63,
    replacesBuildings: ["0599100000763317", "0599100000763318", "0599100000763319", "0599100000763320", "0599100000763321", "0599100000763322"].map((id) => `NL.IMBAG.Pand.${id}`),
    description:
      "GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt de oorsprong op RD (89323,24, 437704,44), tussen de fabriek en het expeditiegebouw, op het maaiveld (NAP 0 m). +X wijst 37,53 graden noord van oost, dwars op de fabrieksstrook naar de Schie, +Y langs de strook naar het noordwesten. Eén node building:fabriek: de strook met de tabaksfabriek (NAP +31,09 m), de koffiefabriek (+23,75 m, met het diagonale sheddak tot +25,30 m en het terras op +19,92 m) en de theefabriek (+12,75 m), de trappenhuizen met liftopbouwen, de theekoepel (+37,20 m), de hallen met het zaagtanddak, het expeditiegebouw met vier transportbruggen (twee lange boven elkaar vanaf de tabaksfabriek), het gebogen kantoor met de loopbrug en het ketelhuis met tongewelven, tank en achtkante schoorsteen (+45,2 m), en de twee loodsen langs de Schie (de lange met twaalf schaaldaken tot +6,5 m). De glasgevels zijn banden van 0,3 m diep per bouwlaag. Onderkant op NAP -0,5 m; de bruggen en de luifel van het expeditiegebouw hangen vrij. Vervangt de PDOK-reconstructie van de zes BAG-panden. Nodenaam klasse:label bepaalt de materiaalklasse.",
    realWorld: {
      lengthM: +(box3.max[0] - box3.min[0]).toFixed(2),
      widthM: +(box3.max[1] - box3.min[1]).toFixed(2),
      highestPointNapM: +(box3.max[2] + GROUND_NAP).toFixed(2),
      rotationDeg: ANGLE,
      roofsNapM: ROOF,
      floorHeightM: 3.69,
      groundFloorNapM: FLOOR(1),
      coffeeShedPitchM: SHED.pitch,
      coffeeShedRidgeNapM: SHED.high,
      teaRoomTopNapM: TEA.top,
      teaRoomRoofRadiusM: TEA.roof,
      chimneyTopNapM: CHIMNEY.top,
      bridges: Object.entries(BRIDGES).map(([name, pts]) => ({ name, topNapM: pts.map((p) => p[2]) })),
      groundNapM: GROUND_NAP,
      baseNapM: -0.5,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Van_Nellefabriek",
      "https://commons.wikimedia.org/wiki/Category:Van_Nelle_Factory,_Rotterdam",
      "PDOK BAG panden 0599100000763318 (fabriek en hallen), 0599100000763320 (expeditiegebouw), 0599100000763317 (kantoor), 0599100000763319 (ketelhuis), 0599100000763322 en 0599100000763321 (loodsen langs de Schie), EPSG:28992",
      "PDOK AHN DSM/DTM 0,5 m via WCS: dakranden en dakhoogtes, sheddaken, theekoepel, bruggen, schoorsteen en maaiveld",
      "PDOK luchtfoto (Actueel_orthoHR)",
    ],
  },
});

// Tweede STL op een grondplaat van 1 m (1 mm op 1:1000), omdat het ketelhuis,
// de tank, de schoorsteen en de loodsen los van de rest staan.
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), slug);
const plateName = `${slug}-grondplaat-1-${scale}.stl`;
const plateSolid = union([
  complex,
  box(box3.min[0] - 2, box3.min[1] - 2, BASE - 1, box3.max[0] + 2, box3.max[1] + 2, BASE + 0.01),
]).translate([0, 0, -(BASE - 1)]);
if (plateSolid.decompose().length !== 1) throw new Error("grondplaat verbindt niet alle delen");
await writeFile(path.join(outDir, plateName), toStl(plateSolid, `NederPrint Van Nellefabriek grondplaat 1:${scale} mm Z-up`).buffer);
const jsonFile = path.join(outDir, `${slug}.json`);
const { readFile } = await import("node:fs/promises");
const catalog = JSON.parse(await readFile(jsonFile, "utf8"));
catalog.printFiles = [...catalog.printFiles, plateName];
await writeFile(jsonFile, JSON.stringify(catalog, null, 2));
console.log(JSON.stringify({ grondplaat: plateName, volumeCm3: +((plateSolid.volume() * mmPerMetre ** 3) / 1000).toFixed(2) }));
