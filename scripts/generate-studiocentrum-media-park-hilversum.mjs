// Studiocomplex op het Media Park in Hilversum: het Decorcentrum (de grote hal
// met het sheddak), het middenblok, het Studiocentrum (het lange gebouw met de
// hoge studiostrook en de oostvleugel met vier lichtkappen), de technische
// gebouwen aan de noordkant en de loopbrug naar station Hilversum Media Park:
// de koker over het dak van het Studiocentrum, de trappentoren aan de westkant
// en de overspanning over de weg en het spoor naar de twee perrontorens. Eén
// BAG-pand (0402100001618010) van 37.665 m², in de 3D BAG een vlak blok
// (lod11_fallback); de loopbrug buiten het pand is in de BGT een
// overbruggingsdeel.
//
//   node scripts/generate-studiocentrum-media-park-hilversum.mjs            # 1:1000
//   node scripts/generate-studiocentrum-media-park-hilversum.mjs --scale 2000
//   node scripts/generate-studiocentrum-media-park-hilversum.mjs --loopbrug pand --out <map>
//
// Het model staat in het stelsel van het complex: de oorsprong ligt op RD
// (140288, 472249), midden in het middenblok, +u (de modelas X) wijst 15,39
// graden noord van oost, haaks op de lange gevels, en +v (Y) langs die gevels
// naar het noordnoordwesten. Alle gevels van de BAG-contour lopen in dat
// stelsel binnen enkele centimeters recht (lengtegewogen richting van alle
// gevels van meer dan 8 m). Hoogtes staan in het script als NAP en worden met
// rel() omgerekend naar meters boven het laagste maaiveld (NAP +4,3 m, de
// expeditiestraat aan de west- en noordkant van de hal).
//
// Het terrein ligt op twee niveaus: de expeditiestraat en de binnenplaats aan
// de noordwestkant op NAP +4,3 m, het plein en de straten aan de zuid- en
// oostkant op +7 tot +8,3 m. Het model loopt overal door tot NAP +3,8 m; het
// PDOK-terrein dekt de voet af waar het maaiveld hoger ligt.
//
// De bouwdelen zijn prisma's op de BAG-contour en op de dakranden uit het
// AHN-DSM (0,5 m, op 0,25 m uitgelezen in het gebouwstelsel), met de gemeten
// dakhoogtes in centimeters. Het sheddak van de hal en de lichtkappen van de
// oostvleugel zijn dwarsprofielen die langs hun nok geëxtrudeerd zijn.
import {
  Manifold, box, circle, downFaces, flag, hull, prism, ring3, spire, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "studiocentrum-media-park-hilversum";
const ORIGIN = [140288, 472249];
const ANGLE = 15.39; // richting van +u in RD, lengtegewogen uit de BAG-gevels
const X_AXIS = [Math.cos((ANGLE * Math.PI) / 180), Math.sin((ANGLE * Math.PI) / 180)];
const GROUND_NAP = 4.3;
const rel = (nap) => nap - GROUND_NAP;
const BASE = rel(3.8);
// De loopbrug staat er standaard helemaal in, ook buiten de pandcontour (de
// trappentoren aan de westkant, de overspanning over de weg en het spoor en de
// twee perrontorens). `--loopbrug pand` laat alleen het deel op het dak van
// het pand staan.
const BRIDGE_FULL = flag("--loopbrug", "volledig") !== "pand";

// Blok van de onderkant tot een dakhoogte (NAP) op een rechthoek of veelhoek.
const blk = (u0, v0, u1, v1, nap) => box(u0, v0, BASE, u1, v1, rel(nap));
const poly = (pts, nap) => prism(pts, BASE, rel(nap));
// Dakopbouw: blok van 0,5 m onder het dak tot zijn bovenkant.
const onRoof = (u0, v0, u1, v1, roof, top) => box(u0, v0, rel(roof - 0.5), u1, v1, rel(top));
// Dwarsprofiel [[v, NAP], ...] geëxtrudeerd langs u (doorsnede in XY,
// extrusie langs Z; daarna (X, Y, Z) -> (v, z, u)).
const alongU = (section, u0, u1) =>
  prism(section.map(([v, nap]) => [v, rel(nap)]), 0, u1 - u0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, u0, 0, 0, 1]);

// ---------- Decorcentrum: de hal met het sheddak ----------
const HALL = {
  // BAG-contour; de zuidgevel ligt 2,3 m van het middenblok (een open spleet tot op NAP +4,3 m).
  u: [-57.97, 71.2], v: [24.77, 156.9],
  roof: 15.75,
};
// Sheddak: veertien tanden met de nok oost-west, het steile (glazen) vlak op
// het noorden. Uit het AHN-DSM op 0,25 m, in acht blokken van 5 tot 20 m langs
// de nok gecontroleerd (ten westen van de dwarsmuren en per vak ertussen):
// steek 6,00 m, nok +18,89 tot +18,99 m, goot +15,97 tot +16,10 m, het dakvlak
// halverwege 0,67 m per meter met een afgeronde nok. In het model loopt het
// vlak onder 0,64 m per meter (33 graden) van de goot naar de knik onder de
// nokkap.
const SHED = {
  u: [-50.9, 63.85],
  firstRidge: 71.12, pitch: 6.0, count: 14,
  ridge: 18.95, gutter: 16.07,
  glassRun: 0.75, // het glasvlak valt over 0,75 m van de nok naar de goot (75 graden)
  gutterEnd: 1.2, // de goot loopt tot 1,2 m voorbij de nok
  shoulder: [0.55, 18.8], // het dakvlak knikt 0,55 m voor de nok af naar de nokkap
};
SHED.slope = (SHED.shoulder[1] - SHED.gutter) / (SHED.pitch - SHED.shoulder[0] - SHED.gutterEnd);
const shedSection = (() => {
  const pts = [];
  const zb = HALL.roof - 0.5;
  const first = SHED.firstRidge - SHED.shoulder[0] - (SHED.shoulder[1] - HALL.roof) / SHED.slope;
  pts.push([first, zb], [first, HALL.roof]);
  for (let k = 0; k < SHED.count; k++) {
    const r = SHED.firstRidge + k * SHED.pitch;
    pts.push([r - SHED.shoulder[0], SHED.shoulder[1]], [r, SHED.ridge]);
    if (k < SHED.count - 1) pts.push([r + SHED.glassRun, SHED.gutter], [r + SHED.gutterEnd, SHED.gutter]);
    else pts.push([r + SHED.glassRun, HALL.roof], [r + SHED.glassRun, zb]);
  }
  return pts;
})();
const sheds = alongU(shedSection, SHED.u[0], SHED.u[1]);
// Vier dwarsmuren (brandmuren) door het oostelijke deel van het sheddak, hart
// op hart 12,0 m; ze steken 0,47 m voor de noordgevel uit (BAG) en eindigen
// aan de zuidkant bij de eerste tand.
const FIREWALLS = { u: [21.6, 33.6, 45.6, 57.6], width: 1.2, v: [64.0, 157.37], top: 18.95 };
const firewalls = FIREWALLS.u.map((u) => blk(u - FIREWALLS.width / 2, FIREWALLS.v[0], u + FIREWALLS.width / 2, FIREWALLS.v[1], FIREWALLS.top));
// Installaties op het vlakke dakdeel: zes condensors op twee stalen
// bordessen, een koelerblok en een luchtkanaal langs de noordrand.
const hallPlant = [
  ...[[21.3, 58.3, 23.8, 63.3, 19.05], [31.2, 58.3, 33.7, 63.3, 19.05], [39.3, 58.3, 41.8, 63.3, 19.03], [49.3, 58.3, 51.8, 63.3, 19.03], [26.1, 52.8, 28.9, 59.2, 19.38], [44.1, 52.8, 46.9, 59.2, 19.37]]
    .map(([u0, v0, u1, v1, top]) => onRoof(u0, v0, u1, v1, HALL.roof, top)),
  onRoof(23.3, 58.8, 31.7, 64.8, HALL.roof, 16.6),
  onRoof(41.3, 58.8, 49.8, 64.8, HALL.roof, 16.8),
  onRoof(31.7, 63.2, 51.8, 65.4, HALL.roof, 16.6),
  onRoof(35.4, 32.4, 44.1, 38.1, HALL.roof, 17.38),
  onRoof(-19.2, 152.4, -9.8, 154.1, HALL.roof, 17.1),
];
const hall = union([
  blk(HALL.u[0], HALL.v[0], HALL.u[1], HALL.v[1], HALL.roof),
  sheds,
  ...firewalls,
  ...hallPlant,
  // Luifel boven de ingang aan het plein (zuidgevel).
  blk(-20.44, 22.0, -9.08, HALL.v[0] + 0.5, 11.2),
]);

// ---------- technische gebouwen aan de noordkant ----------
const north = union([
  // Hoge strook langs de oostkant van de binnenplaats.
  poly([[3.1, HALL.v[1] - 0.5], [15.82, HALL.v[1] - 0.5], [15.82, 173.54], [10.36, 173.54], [10.36, 199.8], [3.1, 199.95]], 13.68),
  blk(1.63, HALL.v[1] - 0.5, 3.3, 184.0, 6.1),
  // Lage L-vormige bebouwing om de binnenplaats.
  poly([[-80.25, 189.38], [-68.85, 189.38], [-68.85, 192.39], [-63.95, 192.39], [-63.95, 190.41], [-64.7, 190.41], [-64.7, 174.92], [-46.78, 174.92], [-46.78, 168.5], [-43.19, 168.5], [-43.19, 163.2], [-26.7, 163.2], [-26.7, 168.52], [-23.4, 168.52], [-23.4, 184.0], [3.3, 184.0], [3.3, 197.81], [-80.25, 198.15]], 8.43),
  // Koeltorenblok (acht ventilatoren op een stalen onderbouw) en het lagere blok ernaast.
  blk(-47.3, 169.3, -32.9, 195.5, 15.32),
  blk(-64.7, 174.92, -47.4, 190.2, 10.91),
  ...[[-62.4, 183.6, -60.0, 185.8, 13.7], [-52.6, 183.6, -50.2, 185.8, 13.65], [-62.4, 177.6, -60.2, 179.9, 12.7], [-51.6, 177.6, -49.3, 179.9, 12.7], [-63.0, 188.2, -57.5, 190.2, 12.38], [-53.0, 188.0, -47.4, 190.2, 12.37]]
    .map(([u0, v0, u1, v1, top]) => onRoof(u0, v0, u1, v1, 10.91, top)),
  onRoof(-80.25, 192.4, -70.3, 195.0, 8.43, 10.09),
]);

// ---------- middenblok ----------
const MID = { roof: 22.21, west: 19.83, east: 18.37, low: 11.15, link: 13.67, duct: 24.0 };
// De zuidrand van het oostelijke dak loopt als flauwe boog schuin weg boven de glazen pui.
const MID_ARC = [[20.0, -21.1], [21.7, -21.5], [24.5, -22.5], [29.2, -23.5], [36.5, -24.5], [44.0, -25.1], [51.68, -25.24]];
const middle = union([
  blk(-3.75, -17.0, 45.1, 22.5, MID.roof),
  blk(-7.52, -12.88, -3.25, 18.37, MID.west),
  poly([[44.6, -17.5], [51.68, -17.5], [51.68, -10.73], [57.74, -10.73], [57.74, 2.59], [76.05, 2.59], [76.05, 20.95], [44.6, 20.95]], MID.east)
    // Drie inspringingen in de gevels van het oostdeel (AHN-DSM).
    .subtract(union([box(59.6, 2, BASE - 1, 64.5, 3.9, 100), box(73.6, 17.2, BASE - 1, 77, 21.5, 100), box(59.1, 19.7, BASE - 1, 65.0, 21.5, 100)])),
  poly([[20.0, -16.5], ...MID_ARC, [51.68, -16.5]], MID.east),
  blk(8.02, -25.24, 51.68, -16.5, MID.low),
  blk(2.71, -24.36, 8.5, -20.9, 9.73),
  // Verbinding met de hal.
  blk(45.34, 20.45, 57.7, HALL.v[0] + 0.5, MID.link),
  // Luchtkanaal op het hoge dak: een hoofdkanaal met drie aftakkingen en een bocht naar het zuiden.
  onRoof(3.8, -14.2, 18.5, -12.6, MID.roof, MID.duct),
  onRoof(18.0, -14.1, 39.5, -12.0, MID.roof, MID.duct),
  onRoof(28.8, -12.5, 40.0, -11.2, MID.roof, MID.duct),
  ...[4.8, 17.0, 29.7].map((u) => onRoof(u - 0.95, -12.5, u + 0.95, -7.5, MID.roof, MID.duct)),
  prism([[39.0, -12.0], [40.5, -12.0], [43.9, -14.8], [43.9, -20.8], [41.0, -20.8], [41.0, -16.2], [38.9, -14.1]], rel(MID.east - 0.5), rel(MID.duct)),
  // Luchtbehandelingskasten op het lage zuiddak en opbouwen op het oostelijke dak.
  Manifold.intersection(
    union([onRoof(21.8, -21.1, 41.2, -18.0, MID.east, 21.42), onRoof(21.8, -18.5, 25.0, -16.5, MID.east, 21.42), onRoof(31.8, -22.0, 37.2, -20.5, MID.east, 21.5), onRoof(33.0, -21.1, 38.0, -18.0, MID.east, 23.7)]),
    prism([[20.0, -16.5], ...MID_ARC, [51.68, -16.5]], BASE, 100),
  ),
  onRoof(45.0, 1.0, 47.2, 4.6, MID.east, 21.28),
  onRoof(46.4, -19.3, 49.0, -11.2, MID.east, 19.79),
  onRoof(49.2, 4.9, 57.5, 8.9, MID.east, 19.8),
  onRoof(56.4, 8.5, 57.6, 15.4, MID.east, 19.5),
  // Achtkante piramidekap van de lichtkoepel.
  spire([61.9, 11.6], 3.5 / Math.cos(Math.PI / 8), rel(MID.east - 0.3), rel(21.5)),
]);

// ---------- Studiocentrum ----------
// front: de dakrand van de zuidgevel in het AHN-DSM (de BAG-lijn ligt 1,05 m
// terug); bayWest: de dakrand van de uitbouw aan de westgevel (BAG -11,96).
const SOUTH = { base: 14.72, high: 21.42, patio: 11.26, front: -202.6, bayWest: -14.4 };
// Lichtkappen van de oostvleugel: vier zadeldakjes met de nok oost-west (steek
// 12,0 m, nok +17,75 m, 47 graden), die aan de oostgevel uitlopen in een
// driehoekige erker (BAG).
const LANTERN = { ridges: [-141.5, -153.5, -165.5, -177.5], half: 2.8, ridge: 17.75, u: [51.4, 82.22], bay: 3.02, facade: 79.2 };
const southFootprint = [
  [-6.68, -25.22], [-6.68, -83.88], [SOUTH.bayWest, -83.88], [SOUTH.bayWest, -113.1], [-6.68, -113.1], [-6.68, SOUTH.front],
  [45.75, SOUTH.front], [45.75, -186.56], [51.57, -186.56], [51.57, SOUTH.front], [LANTERN.facade, SOUTH.front],
  ...[...LANTERN.ridges].reverse().flatMap((r) => [[LANTERN.facade, r - LANTERN.bay], [LANTERN.u[1], r], [LANTERN.facade, r + LANTERN.bay]]),
  [LANTERN.facade, -25.22], [2.93, -25.22], [2.93, -27.8], [-5.72, -27.8], [-5.72, -25.22],
];
const lanterns = Manifold.intersection(
  union(LANTERN.ridges.map((r) => alongU([[r - LANTERN.half, SOUTH.base - 0.5], [r + LANTERN.half, SOUTH.base - 0.5], [r + LANTERN.half, SOUTH.base], [r, LANTERN.ridge], [r - LANTERN.half, SOUTH.base]], LANTERN.u[0], LANTERN.u[1] + 1))),
  prism(southFootprint, BASE, 100),
);
// Overdekte doorgang in de zuidgevel: het dak loopt door boven een open nis van 5,8 m breed.
const PASSAGE = { u: [45.75, 51.57], v: [SOUTH.front, -186.56], under: 12.9 };
// Glazen trappenhuis voor de zuidgevel.
const STAIR_DRUM = { c: [17.6, SOUTH.front], r: 3.0, top: 15.2 };
// Raamstroken in de zuidgevel (twee bouwlagen, van de foto vanaf het
// zuiden): banden die 0,35 m terugliggen tussen de witte borstweringen, met een
// schuine bovenkant van 50 graden zodat ze zonder steun printen. Het westelijke
// geveldeel is gesloten.
const GLASS = { depth: 0.35, out: 0.5, floors: [[7.2, 9.3], [11.2, 13.4]], spans: [[5.0, 14.2], [21.0, 44.9]] };
const frontGlass = GLASS.spans.flatMap(([u0, u1]) => GLASS.floors.map(([z0, z1]) => {
  const head = GLASS.depth * Math.tan((50 * Math.PI) / 180);
  const section = [[SOUTH.front - GLASS.out, z0], [SOUTH.front + GLASS.depth, z0], [SOUTH.front + GLASS.depth, z1 - head], [SOUTH.front - GLASS.out, z1 + (head * GLASS.out) / GLASS.depth]];
  return alongU(section, u0, u1);
}));
const studio = union([
  poly(southFootprint, SOUTH.base)
    // Patio in de oostvleugel.
    .subtract(box(57.3, -128.5, rel(SOUTH.patio), 73.4, -119.1, 100))
    .subtract(union(frontGlass)),
  box(PASSAGE.u[0] - 0.5, PASSAGE.v[0], rel(PASSAGE.under), PASSAGE.u[1] + 0.5, PASSAGE.v[1] + 0.5, rel(SOUTH.base)),
  prism(circle(STAIR_DRUM.c, STAIR_DRUM.r, 32), BASE, rel(STAIR_DRUM.top)),
  // De hoge studiostrook met zeven dakopbouwen.
  blk(2.35, -187.1, 45.6, -34.2, SOUTH.high),
  ...[[11.2, -56.8, 15.6, -52.8, 23.55], [35.3, -58.2, 43.2, -51.3, 23.06], [11.2, -100.3, 15.6, -96.7, 23.57], [35.3, -102.2, 43.2, -94.8, 23.07], [10.4, -149.4, 13.6, -146.2, 22.79], [10.4, -162.4, 13.6, -159.2, 22.8], [32.3, -159.2, 40.2, -148.8, 23.15]]
    .map(([u0, v0, u1, v1, top]) => onRoof(u0, v0, u1, v1, SOUTH.high, top)),
  lanterns,
  // Opbouwen op het lage dak: naast de patio, de uitgang van de loopbrug, een
  // kast aan de westkant en de luchtkanalen op de zuidoosthoek.
  onRoof(49.8, -123.7, 57.2, -116.9, SOUTH.base, 17.45),
  onRoof(8.9, -34.7, 12.7, -31.5, SOUTH.base, 19.8),
  onRoof(-0.2, -152.2, 2.6, -148.8, SOUTH.base, 16.6),
  onRoof(30.3, -194.8, 33.8, -191.3, SOUTH.base, 15.95),
  onRoof(63.0, -190.0, 74.0, -188.0, SOUTH.base, 16.6),
  onRoof(64.5, -192.2, 66.0, -189.5, SOUTH.base, 16.9),
]);

// ---------- loopbrug naar het station ----------
// Ronde koker (straal 2,4 m, kruin +19,80 m, AHN-DSM dwars op de brug), aan de
// onderkant afgevlakt op de hoogte waar de wand 45 graden haalt. Over het pand
// ligt hij op de noordrand van het dak van het Studiocentrum.
const TUBE = { v: -28.95, r: 2.4, crown: 19.8 };
const tubeSection = (bottom) => {
  const zc = TUBE.crown - TUBE.r;
  const a0 = -Math.PI / 4;
  const arc = Array.from({ length: 19 }, (_, i) => {
    const a = a0 + ((Math.PI * 1.5) * i) / 18;
    return [TUBE.v + TUBE.r * Math.cos(a), zc + TUBE.r * Math.sin(a)];
  });
  const flat = zc - TUBE.r * Math.SQRT1_2;
  return bottom < flat ? [...arc, [arc[18][0], bottom], [arc[0][0], bottom]] : arc;
};
const TUBE_PAND = [-6.68, 79.2];
const bridgeParts = [alongU(tubeSection(SOUTH.base - 0.5), TUBE_PAND[0], TUBE_PAND[1])];
if (BRIDGE_FULL) {
  const END = 151.3;
  bridgeParts.push(
    // Trappentoren aan de westkant en het korte stuk naar de gevel.
    blk(-19.3, -39.4, -12.3, -25.9, 20.2),
    alongU(tubeSection(100), -12.8, TUBE_PAND[0] + 0.5),
    // Vrije overspanning over de weg en het spoor, op de twee perrontorens.
    alongU(tubeSection(100), TUBE_PAND[1] - 0.5, END),
    blk(121.0, -27.5, 126.6, -22.0, 20.7), blk(117.6, -26.5, 121.5, -19.4, 15.3), blk(121.0, -22.5, 126.6, -19.4, 17.5),
    blk(143.4, -27.5, 149.0, -22.0, 20.7), blk(148.5, -26.5, 151.4, -19.4, 15.3), blk(141.6, -22.5, 149.0, -19.4, 17.5), blk(141.6, -27.5, 143.9, -22.0, 20.2),
  );
}
const bridge = union(bridgeParts);

// ---------- samenstellen en controleren ----------
// Zonder de loopbrug en de doorgang heeft het model geen enkel ondervlak dat
// vlakker hangt dan 45 graden.
const core = union([hall, north, middle, studio.subtract(box(PASSAGE.u[0], PASSAGE.v[0] - 1, BASE - 1, PASSAGE.u[1], PASSAGE.v[1], rel(PASSAGE.under)))]);
const passageCheck = union([core, box(PASSAGE.u[0] - 0.1, PASSAGE.v[0] - 0.1, BASE, PASSAGE.u[1] + 0.1, PASSAGE.v[1] + 0.1, rel(PASSAGE.under) + 0.1)]);
const hanging = downFaces(passageCheck, BASE);
if (hanging.length > 0) throw new Error(`ondervlakken buiten de doorgang: ${JSON.stringify(hanging)}`);
const complex = union([core, bridge]);
const parts = complex.decompose().length;
if (parts !== 1) throw new Error(`verwacht 1 samenhangend deel, gevonden ${parts}`);

const box3 = complex.boundingBox();
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:studiocomplex", complex]],
  title: "Studiocentrum Media Park Hilversum",
  catalog: {
    name: "Studiocentrum en Decorcentrum Media Park",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Op de expeditiestraat langs de westgevel van de hal en op de binnenplaats
    // aan de noordkant (AHN-DTM NAP +4,29 tot +4,41 m), 2 tot 3 m van de gevel.
    groundSamplePoints: [[-61, 149], [-61, 119], [-61, 104], [-36, 160], [-21, 160], [-57, 172]],
    // Terugval: het laagste PDOK-maaiveld op die punten, ellipsoïdisch (NAP + 43,2 m).
    groundHeight: 47.5,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001618010"],
    // De BGT-overbruggingsdelen van de loopbrug en van de twee perrontorens,
    // die PDOK plat op de weg, het spoor en de perrons legt
    // (scripts/replaces-terrain.mjs). Het dek van de westelijke trappentoren
    // (G0402.b10efc4a57384c54870c6a14ab2a3309) ligt maar voor 65 % onder het
    // model en blijft staan.
    ...(BRIDGE_FULL
      ? {
          replacesTerrain: [
            "G0402.46d045a79f214a218aaea15c02bcd0c6",
            "G0402.79ab3c72126a43fa9023f0a465390b61",
            "G0402.d1fc2f659e174e31a3c3c4d9be39055a",
          ],
        }
      : {}),
    description:
      "GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt de oorsprong op RD (140288, 472249), midden in het middenblok, op het laagste maaiveld (NAP +4,3 m, de expeditiestraat aan de noordwestkant). +X wijst 15,39 graden noord van oost, haaks op de lange gevels, +Y langs die gevels naar het noordnoordwesten. Eén node building:studiocomplex: de hal van het Decorcentrum (NAP +15,75 m) met veertien sheddaktanden (steek 6,0 m, nok +18,95 m, goot +16,07 m, glas op het noorden), vier dwarsmuren en de installaties op het vlakke dakdeel; de technische gebouwen aan de noordkant met het koeltorenblok (+15,32 m); het middenblok (+22,21 m) met het luchtkanaal op het dak, het lagere oostdeel (+18,37 m) met de piramidekap en de lage glazen pui; het Studiocentrum (+14,72 m) met de hoge studiostrook (+21,42 m) en zeven dakopbouwen, de oostvleugel met vier lichtkappen (+17,75 m) en hun driehoekige erkers, de patio, de overdekte doorgang en het ronde trappenhuis in de zuidgevel; en de loopbrug naar station Hilversum Media Park: een ronde koker van 4,8 m (kruin +19,80 m, onderkant +15,7 m) van de trappentoren aan de westkant over de noordrand van het Studiocentrum en vrij over de weg en het spoor naar de twee perrontorens (+20,7 m), samen 164 m; buiten het pand open eronder. Onderkant op NAP +3,8 m; het terrein ligt aan de zuid- en oostkant 3 tot 4 m hoger dan aan de noordwestkant. Vervangt de PDOK-reconstructie van het BAG-pand. Nodenaam klasse:label bepaalt de materiaalklasse.",
    realWorld: {
      lengthM: +(box3.max[0] - box3.min[0]).toFixed(2),
      widthM: +(box3.max[1] - box3.min[1]).toFixed(2),
      highestPointNapM: +(box3.max[2] + GROUND_NAP).toFixed(2),
      rotationDeg: ANGLE,
      groundNapM: GROUND_NAP,
      baseNapM: 3.8,
      hallRoofNapM: HALL.roof,
      shed: { count: SHED.count, pitchM: SHED.pitch, firstRidgeV: SHED.firstRidge, ridgeNapM: SHED.ridge, gutterNapM: SHED.gutter, slopeMPerM: +SHED.slope.toFixed(3) },
      firewallsU: FIREWALLS.u,
      middleRoofsNapM: MID,
      studioRoofsNapM: SOUTH,
      lantern: { ridgesV: LANTERN.ridges, ridgeNapM: LANTERN.ridge, halfWidthM: LANTERN.half },
      footbridge: { axisV: TUBE.v, radiusM: TUBE.r, crownNapM: TUBE.crown, fromU: TUBE_PAND[0], toU: BRIDGE_FULL ? 151.3 : TUBE_PAND[1] },
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Media_Park",
      "https://commons.wikimedia.org/wiki/File:Overzicht_Media_Park_te_Hilversum.jpg",
      "https://commons.wikimedia.org/wiki/File:Media_Park,_Hilversum_2022-10-18.jpg",
      "https://commons.wikimedia.org/wiki/Category:Footbridge,_Station_Hilversum_Media_Park",
      "PDOK BAG pand 0402100001618010 (bouwjaar 1964), EPSG:28992",
      "PDOK BGT: overbruggingsdeel G0402.46d045a79f214a218aaea15c02bcd0c6 (de loopbrug, relatieve hoogteligging 3)",
      "PDOK AHN DSM/DTM 0,5 m via WCS, op 0,25 m uitgelezen in het gebouwstelsel: dakranden en dakhoogtes, sheddak, lichtkappen, loopbrug en maaiveld",
      "PDOK luchtfoto (Actueel_orthoHR)",
    ],
  },
});
