// Genereert een vereenvoudigd, gesloten 3D-model van het Sluishuis op IJburg
// (Amsterdam, Haringbuisdijk; BIG en Barcode Architects, 2022). Alle maten zijn
// meters op ware grootte.
//
//   node scripts/generate-sluishuis-amsterdam.mjs            # 1:1000 (standaard)
//   node scripts/generate-sluishuis-amsterdam.mjs --scale 500
//
// Het gebouw is een gesloten bouwblok van 86,2 x 85,9 m rond een binnenhof,
// dat op twee hoeken vervormd is:
// - de noordhoek is opgetild: de noordwest- en de noordoostvleugel kragen
//   vanaf het water schuin uit tot ze elkaar boven het IJ ontmoeten, zodat een
//   poort ontstaat waardoor het water de binnenhof in loopt. De onderkant van
//   elke vleugel is één hellend vlak over de volle vleugeldiepte;
// - de zuidhoek is omlaag gedrukt: de zuidwest- en de zuidoostvleugel lopen in
//   terrassen van één verdieping per travee af naar het plein, elk met twee
//   rijen daktuinen en daartussen een openbare trap naar het dak.
//
// Gebouwstelsel (u, v): oorsprong in de westhoek van het BAG-pand, u langs de
// noordwestgevel naar de noordhoek (33,68 graden in RD), v haaks daarop naar
// het zuidoosten. Modelstelsel: oorsprong midden in het blok op het dek
// (NAP +2,2 m), +X = +u, +Y = -v (naar het noordwesten), Z omhoog. De noordhoek
// met de poort ligt dus op (+X, +Y), de lage zuidhoek op (-X, -Y).
//
// Bronnen: BAG-pand 0363100012252462 (voetafdruk en binnenbassin), AHN5 DSM
// 0,5 m (opname 2023, ahn.arcgisonline.nl) in het gebouwstelsel uitgelezen
// voor dakranden, verdiepingsraster, terrassen en trappen, de 3D BAG (LoD2.2,
// TU Delft/3D geoinformatie, CC BY 4.0) als controle van de niveaus, het
// PDOK-terrein voor de voet van de uitkragingen (onder de poort ligt water) en
// Commons-foto's van alle kanten voor de poort, de onderkant en de balkons.
// Het AHN5 is boven het water van de binnenhof opgevuld door interpolatie (een
// schijnhelling van 45 graden naar de noordhoek); die is niet gebruikt.
import { Manifold, box, union, writeLandmark, downFaces, toStl, scale, flag } from "./efteling-kit.mjs";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sluishuis-amsterdam";
const WEST = [127303.186, 486361.412]; // westhoek van het BAG-pand (RD)
const AXIS_DEG = 33.68; // noordwestgevel, van de westhoek naar de noordhoek
const U_DIR = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)];
const V_DIR = [U_DIR[1], -U_DIR[0]];
const UC = 43.1; // modeloorsprong in het gebouwstelsel
const VC = 43.0;
const ORIGIN = [0, 1].map((i) => +(WEST[i] + UC * U_DIR[i] + VC * V_DIR[i]).toFixed(2));
const X_AXIS = U_DIR.map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) ----------
const GROUND_NAP = 2.2; // dek rondom en binnentuin (AHN5 2,15 tot 2,3)
const WATER_NAP = 0.0; // IJ en binnenbassin (AHN5 0,0)
const BASE = -3.0; // onderkant van het model, 0,8 m onder water
const z = (nap) => nap - GROUND_NAP;
// Verdiepingsvloeren: begane grond tot +6,6, daarboven tien woonlagen per 3,2 m
// (AHN5-pieken 6,6 9,8 13,0 16,2 19,4 22,6 25,8 29,0 32,2 35,5), dak op +39,2.
const FLOORS = [6.6, 9.8, 13.0, 16.2, 19.4, 22.6, 25.8, 29.0, 32.2, 35.5];
const ROOF = 39.2; // dakrand en dakpad
const PV = 40.1; // verhoogd veld met zonnepanelen
const TOP = z(60); // bovengrens voor snijblokken

// ---------- plattegrond (m, gebouwstelsel) ----------
const UE = 86.2; // noordoostgevel
const VE = 85.9; // zuidoostgevel
const VS = 88.7; // kop van de zuidwestvleugel (buitenste rij, u < 13,2)
const NW_IN = 19.0; // binnengevel van de noordwestvleugel (v)
const NE_IN = 67.2; // binnengevel van de noordoostvleugel (u)
const SW_IN = 19.5; // binnengevel van de zuidwestvleugel (u)
const SE_IN = 67.0; // binnengevel van de zuidoostvleugel (v)
const SETBACK = 2.0; // bovenste woonlaag ligt aan de hofzijde 2 m terug
const SLOT = 23.5; // begin van de zuidoostvleugel: doorgang van 4 m naar de hof
const BAY = 5.2; // travee: één verdieping zakken per travee (AHN5 5,2 m)

// ---------- poort ----------
// De onderkant van elke uitkragende vleugel is een vlak van de top op de
// noordhoek (+32,2: onder de twee bovenste woonlagen, foto's) naar het water
// bij de rand van het binnenbassin (BAG-binnenring u = 34,7 en v = 51,4;
// PDOK-terrein: water onder de vleugels tot u = 34 en v = 52). Dat is 32,2 m
// over 51,5 m: dezelfde helling als de terrassen en de trappen.
const GATE = { apex: 32.2, run: 51.5 };
const gateSlope = (GATE.apex - WATER_NAP) / GATE.run;
const gateNw = (u) => GATE.apex - gateSlope * (UE - u); // NAP-hoogte van de onderkant onder de noordwestvleugel
const gateNe = (v) => GATE.apex - gateSlope * v; // idem onder de noordoostvleugel

// ---------- terrassen en trappen ----------
const RIM = { width: 1.5, height: 0.9 }; // plantenbakken langs de open terrasranden
const STEPS_PER_BAY = 4; // traptreden van 1,3 x 0,8 m
// Zuidwestvleugel: buitenste rij (u 0..10) begint op v = 37,0, binnenste rij
// (u 13..19,5) een halve travee eerder; de trap ligt ertussen en komt op
// v = 30 op het dak uit.
const SW = { outer: [0, 10], lane: [10, 13], inner: [13, SW_IN], outerStart: 37.0, innerStart: 34.5, stairTop: 30.0 };
// Zuidoostvleugel: binnenste rij (v 67..76,2) haalt het dak op u = 67,2, de
// buitenste rij (v 76,2..85,9) anderhalve travee later op u = 75,2; de trap
// ligt in een sleuf in de buitenste rij en komt op u = 81 op het dak uit.
const SE = { inner: [SE_IN, 76.2], outer: [76.2, VE], stair: [77.8, 79.8], innerEnd: 67.2, outerEnd: 75.2, stairTop: 81.0 };

// ---------- balkons en vensters ----------
// Uitkragende aluminium balkons in dambordpatroon (om de travee, per
// verdieping verspringend), in plattegrond een trapezium. De glazen
// balustrade is als massa meegenomen (0,9 m) en de schuine onderkant loopt
// onder 45 graden terug naar de gevel (in het echt circa 30 graden), zodat een
// balkon zonder steun print. In de traveeën zonder balkon ligt een
// verdiepingshoog venster als blinde nis, op de begane grond de hoge pui.
const BALCONY = { depth: 2.0, wide: 5.0, narrow: 3.6, rail: 0.9, front: 0.15, heel: 2.2, embed: 0.3 };
const WINDOW = { wide: 3.4, sill: 0.3, head: 2.7, depth: 0.3 };
const PLINTH = { wide: 3.8, sill: 2.8, head: 6.0, depth: 0.35 }; // NAP-hoogtes van de pui

// ---------- dak ----------
// Verhoogde velden met zonnepanelen (+40,1) binnen het dakpad van 3,8 m langs
// de buitengevels, met een uitsparing voor het uitkijkpunt op de noordhoek, en
// twee opbouwen tot +41,0.
const PV_FIELDS = [
  [3.8, 3.8, 66.0, 15.0],
  [66.0, 7.0, 83.0, 15.0],
  [71.8, 15.0, 83.0, 76.2],
  [3.8, 15.0, 9.0, 28.8],
  [13.5, 15.0, 17.5, 28.8],
  [9.0, 15.0, 13.5, 26.0],
];
const ROOF_BOXES = [
  [11.0, 10.5, 14.5, 14.0, 41.0],
  [72.5, 72.0, 76.0, 76.0, 41.0],
];

// ---------- hulpfuncties: gebouwstelsel -> modelstelsel ----------
const P = (u, v) => [u - UC, VC - v];
// Blok van (u0, v0) tot (u1, v1) tussen de NAP-hoogtes n0 en n1 (of modelhoogtes met raw).
const block = (u0, v0, u1, v1, top, bottom = null) => box(u0 - UC, VC - v1, bottom ?? BASE, u1 - UC, VC - v0, top);
const hull3 = (pts) => Manifold.hull(pts.map(([u, v, h]) => [...P(u, v), h]));

// Terras: massa tot de vloer met plantenbakken langs de opgegeven randen.
function tray(u0, v0, u1, v1, floorNap, rims) {
  const parts = [block(u0, v0, u1, v1, z(floorNap))];
  const top = z(floorNap + RIM.height);
  const bottom = z(floorNap) - 0.5;
  for (const side of rims) {
    if (side === "u0") parts.push(block(u0, v0, Math.min(u0 + RIM.width, u1), v1, top, bottom));
    if (side === "u1") parts.push(block(Math.max(u1 - RIM.width, u0), v0, u1, v1, top, bottom));
    if (side === "v0") parts.push(block(u0, v0, u1, Math.min(v0 + RIM.width, v1), top, bottom));
    if (side === "v1") parts.push(block(u0, Math.max(v1 - RIM.width, v0), u1, v1, top, bottom));
  }
  return parts;
}

// ---------- vleugels op volle hoogte ----------
// Noordwestvleugel over de hele lengte; de bovenste woonlaag ligt tussen de
// koppen 2 m terug met een dakterras op +35,5.
let nwBar = block(0, 0, UE, NW_IN, z(ROOF)).subtract(block(SW_IN, NW_IN - SETBACK, NE_IN + SETBACK, NW_IN + 1, TOP, z(FLOORS[9])));
// Noordoostvleugel tot de zuidoostgevel; in de oosthoek loopt de buitenste rij
// terrassen door tot u = 75,2.
let neBar = union([block(NE_IN, 0, UE, SE.outer[0], z(ROOF)), block(SE.outerEnd, SE.outer[0], UE, VE, z(ROOF))]).subtract(
  block(NE_IN - 1, NW_IN - SETBACK, NE_IN + SETBACK, SE_IN, TOP, z(FLOORS[9])),
);
// Poort: alles onder het hellende vlak weg, per vleugel. In het hoekvierkant
// overlappen de vleugels; de vereniging geeft daar het laagste van de twee
// vlakken, met een kilkeper van de top naar de binnenhoek (foto's).
const far = 12; // marge buiten de gevels
const lowNap = BASE + GROUND_NAP - 2;
const uLow = UE - (GATE.apex - lowNap) / gateSlope;
const vLow = (GATE.apex - lowNap) / gateSlope;
const wedgeNw = hull3(
  [-far, NW_IN + far].flatMap((v) => [
    [uLow, v, z(lowNap)],
    [UE + far, v, z(lowNap)],
    [UE + far, v, z(gateNw(UE + far))],
  ]),
);
const wedgeNe = hull3(
  [NE_IN - far, UE + far].flatMap((u) => [
    [u, vLow, z(lowNap)],
    [u, -far, z(lowNap)],
    [u, -far, z(gateNe(-far))],
  ]),
);
const nwBarFull = nwBar;
const neBarFull = neBar;
nwBar = nwBar.subtract(wedgeNw);
neBar = neBar.subtract(wedgeNe);

// Westkop: de buitenste rij blijft tot v = 37,0 op dakhoogte, de binnenste
// tot v = 34,5; de trap komt ertussen op v = 30 boven.
const westHead = [
  block(SW.outer[0], NW_IN - 1, SW.outer[1], SW.outerStart, z(ROOF)),
  block(SW.lane[0], NW_IN - 1, SW.lane[1], SW.stairTop, z(ROOF)),
  block(SW.inner[0], NW_IN - 1, SW.inner[1], SW.innerStart, z(ROOF)),
];

// ---------- terrassen ----------
const terraces = [];
const levelAt = { swOuter: [], swInner: [], seInner: [], seOuter: [] }; // [van, tot, vloer-NAP] voor de balkons
for (let k = 9; k >= 0; k--) {
  const n = 9 - k;
  // Zuidwestvleugel, buitenste rij (langs de gevel aan het water).
  let [a, b] = [SW.outerStart + BAY * n, Math.min(SW.outerStart + BAY * (n + 1), VS)];
  if (k === 0) b = VS;
  terraces.push(...tray(SW.outer[0], a, SW.outer[1], b, FLOORS[k], ["u0", "u1", "v1"]));
  levelAt.swOuter.push([a, b, FLOORS[k]]);
  // Zuidwestvleugel, binnenste rij (langs de hof).
  [a, b] = [SW.innerStart + BAY * n, Math.min(SW.innerStart + BAY * (n + 1), VE)];
  if (k === 0) b = VE;
  terraces.push(...tray(SW.inner[0], a, SW.inner[1], b, FLOORS[k], ["u0", "u1", "v1"]));
  levelAt.swInner.push([a, b, FLOORS[k]]);
  // Zuidoostvleugel, buitenste rij (langs de gevel aan de dijk), met een bak
  // aan weerszijden van de trapsleuf.
  [a, b] = [Math.max(SE.outerEnd - BAY * (n + 1), SLOT), SE.outerEnd - BAY * n];
  if (k === 0) a = SLOT;
  terraces.push(...tray(a, SE.outer[0], b, SE.outer[1], FLOORS[k], ["u0", "v0", "v1"]));
  terraces.push(block(a, SE.stair[1], b, SE.stair[1] + RIM.width, z(FLOORS[k] + RIM.height), z(FLOORS[k]) - 0.5));
  levelAt.seOuter.push([a, b, FLOORS[k]]);
  // Zuidoostvleugel, binnenste rij (langs de hof): anderhalve travee hoger.
  [a, b] = [Math.max(SE.innerEnd - BAY * (n + 1), SLOT), SE.innerEnd - BAY * n];
  if (b - a >= 2) {
    terraces.push(...tray(a, SE.inner[0], b, SE.inner[1], FLOORS[k], ["u0", "v0", "v1"]));
    levelAt.seInner.push([a, b, FLOORS[k]]);
  }
}
const level = (table, t) => table.find(([a, b]) => t >= a && t < b)?.[2];

// ---------- trappen ----------
// Eén verdieping per travee, in treden van 1,3 x 0,8 m, van het dak tot het dek.
const tread = BAY / STEPS_PER_BAY;
const rise = 3.2 / STEPS_PER_BAY;
const swStairs = [];
const seStairs = [];
const seTrench = [];
for (let j = 0; ROOF - rise * (j + 1) > GROUND_NAP + 0.2; j++) {
  const top = z(ROOF - rise * (j + 1));
  swStairs.push(block(SW.lane[0], SW.stairTop + tread * j, SW.lane[1], SW.stairTop + tread * (j + 1) + 0.01, top));
  const [a, b] = [SE.stairTop - tread * (j + 1), SE.stairTop - tread * j];
  seStairs.push(block(a - 0.01, SE.stair[0], b, SE.stair[1], top));
  seTrench.push(block(a, SE.stair[0], b, SE.stair[1], TOP, top));
}

// ---------- dak ----------
const roofParts = [
  ...PV_FIELDS.map(([u0, v0, u1, v1]) => block(u0, v0, u1, v1, z(PV), z(ROOF) - 0.5)),
  ...ROOF_BOXES.map(([u0, v0, u1, v1, top]) => block(u0, v0, u1, v1, z(top), z(ROOF) - 0.5)),
];

// ---------- balkons ----------
// Een gevel is een lijn met een buitennormaal; t loopt langs de gevel. Een
// balkon op vloer L komt er alleen als de gevel daar over zijn hele breedte
// bestaat: boven de onderkant van de poort en onder het terras erboven.
const balconies = [];
function balcony(at, normal, floorNap) {
  const along = [-normal[1], normal[0]];
  const pt = (s, d, nap) => [at[0] + along[0] * s + normal[0] * d, at[1] + along[1] * s + normal[1] * d, z(nap)];
  const { depth, wide, narrow, rail, front, heel, embed } = BALCONY;
  return hull3([
    ...[-1, 1].flatMap((sgn) => [
      pt((sgn * wide) / 2, -embed, floorNap + rail),
      pt((sgn * narrow) / 2, depth, floorNap + rail),
      pt((sgn * narrow) / 2, depth, floorNap - front),
      pt((sgn * (wide - 1.2)) / 2, -embed, floorNap - heel),
    ]),
  ]);
}
const niches = [];
function niche(at, normal, wide, depth, nap0, nap1) {
  const along = [-normal[1], normal[0]];
  const c = [-1, 1].flatMap((sgn) => [-depth, 0.6].map((d) => [at[0] + (along[0] * sgn * wide) / 2 + normal[0] * d, at[1] + (along[1] * sgn * wide) / 2 + normal[1] * d]));
  const us = c.map((q) => q[0]);
  const vs = c.map((q) => q[1]);
  return block(Math.min(...us), Math.min(...vs), Math.max(...us), Math.max(...vs), z(nap1), z(nap0));
}
function facade({ start, dir, normal, length, exists, floors = FLOORS.length, margin = 1.0, phase = 0 }) {
  const bays = Math.floor(length / BAY);
  const offset = (length - bays * BAY) / 2;
  for (let i = 0; i < bays; i++) {
    const t = offset + (i + 0.5) * BAY;
    if (t - BALCONY.wide / 2 < margin || t + BALCONY.wide / 2 > length - margin) continue;
    const at = [start[0] + dir[0] * t, start[1] + dir[1] * t];
    const whole = (L) => exists(t - BALCONY.wide / 2, L) && exists(t + BALCONY.wide / 2, L);
    // Pui op de begane grond: alleen waar de gevel op het dek staat.
    if (whole(GROUND_NAP + BALCONY.heel)) niches.push(niche(at, normal, PLINTH.wide, PLINTH.depth, PLINTH.sill, PLINTH.head));
    for (let k = 0; k < floors; k++) {
      if (!whole(FLOORS[k])) continue;
      if ((i + k + phase) % 2) niches.push(niche(at, normal, WINDOW.wide, WINDOW.depth, FLOORS[k] + WINDOW.sill, FLOORS[k] + WINDOW.head));
      else balconies.push(balcony(at, normal, FLOORS[k]));
    }
  }
}
const aboveGate = (ceiling, floorNap) => floorNap - BALCONY.heel >= ceiling + 0.4;
const below = (top, floorNap) => top !== undefined && floorNap < top - 0.1;
// Buitengevels.
facade({ start: [0, 0], dir: [1, 0], normal: [0, -1], length: UE, exists: (u, L) => aboveGate(gateNw(u), L) });
facade({ start: [UE, 0], dir: [0, 1], normal: [1, 0], length: VE, exists: (v, L) => aboveGate(gateNe(v), L), phase: 1 });
facade({ start: [0, 0], dir: [0, 1], normal: [-1, 0], length: VS, exists: (v, L) => v < SW.outerStart || below(level(levelAt.swOuter, v), L), phase: 1 });
facade({
  start: [SLOT, VE],
  dir: [1, 0],
  normal: [0, 1],
  length: UE - SLOT,
  exists: (t, L) => t + SLOT >= SE.outerEnd || below(level(levelAt.seOuter, t + SLOT), L),
});
// Hofgevels: de bovenste woonlaag van de hoge vleugels ligt terug (geen balkon).
facade({ start: [SW_IN, NW_IN], dir: [1, 0], normal: [0, 1], length: NE_IN - SW_IN, floors: 9, margin: 2.6, exists: (t, L) => aboveGate(gateNw(t + SW_IN), L) });
facade({ start: [NE_IN, NW_IN], dir: [0, 1], normal: [-1, 0], length: SE_IN - NW_IN, floors: 9, margin: 2.6, exists: (t, L) => aboveGate(gateNe(t + NW_IN), L), phase: 1 });
facade({
  start: [SW_IN, NW_IN],
  dir: [0, 1],
  normal: [1, 0],
  length: SE_IN - NW_IN, // tot de doorgang; in de doorgang zelf geen balkons
  margin: 2.6,
  exists: (t, L) => (t + NW_IN < SW.innerStart ? L < FLOORS[9] : below(level(levelAt.swInner, t + NW_IN), L)),
  phase: 1,
});
facade({
  start: [SLOT, SE_IN],
  dir: [1, 0],
  normal: [0, -1],
  length: NE_IN - SLOT,
  margin: 2.6,
  exists: (t, L) => below(level(levelAt.seInner, t + SLOT), L),
});

// ---------- samenvoegen ----------
const south = union([neBar, ...terraces]).subtract(union(seTrench));
const shell = union([nwBar, south, ...westHead, ...swStairs, ...seStairs, ...roofParts]).subtract(union(niches));
let model = union([shell, ...balconies]);
if (model.status() !== "NoError") throw Error(`Model kapot: ${model.status()}`);
const pieces = model.decompose();
if (pieces.length !== 1) throw Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
model = model.asOriginal();
const down = downFaces(model, BASE).filter((g) => g.area > 25);
console.log("ondervlakken > 25 m2:", JSON.stringify(down));
console.log({ balconies: balconies.length, windows: niches.length, terraces: Object.values(levelAt).reduce((s, t) => s + t.length, 0), origin: ORIGIN, xAxis: X_AXIS });

// Printvorm voor de losse STL: de onderkant van de poort (32 graden) print
// niet zonder steun. Onder elke uitkraging komt daarom een vulling tot een
// vlak van 45 graden vanaf de top op de noordhoek; de poort blijft een open
// spitse doorgang. De GLB houdt de werkelijke vorm; de export van de webshop
// vult zelf op.
const fill = (full, gateWedge, pts) => full.intersect(gateWedge).subtract(hull3(pts));
const printNw = fill(
  nwBarFull,
  wedgeNw,
  [-far, NW_IN + far].flatMap((v) => [[UE - (GATE.apex - lowNap), v, z(lowNap)], [UE + far, v, z(lowNap)], [UE + far, v, z(GATE.apex + far)]]),
);
const printNe = fill(
  neBarFull,
  wedgeNe,
  [NE_IN - far, UE + far].flatMap((u) => [[u, GATE.apex - lowNap, z(lowNap)], [u, -far, z(lowNap)], [u, -far, z(GATE.apex + far)]]),
);
const printModel = union([model, printNw, printNe]).asOriginal();
if (printModel.status() !== "NoError" || printModel.decompose().length !== 1) throw Error("Printvorm kapot");

const gp = (u, v) => P(u, v).map((c) => +c.toFixed(1));
await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:Sluishuis bouwblok met poort, terrassen, trappen en balkons", model]],
  catalog: {
    name: "Sluishuis",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Het dek onder de vleugels die op de grond staan (PDOK-terrein 45,1 tot
    // 45,2 m ellipsoïdisch = NAP +2,2); rond het blok en onder de poort ligt
    // water, 2,25 m lager.
    groundSamplePoints: [gp(8, 8), gp(24, 8), gp(8, 44), gp(8, 80), gp(44, 76), gp(76, 76), gp(76, 60)],
    groundHeight: 45.1,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012252462"],
    description:
      "Oorsprong midden in het bouwblok op het dek (NAP +2,2 m), +X op 33,68 graden in RD langs de noordwestgevel naar de noordhoek, +Y naar het noordwesten; gesloten blok van 86,2 x 85,9 m rond een binnenhof, dak op NAP +39,2 m met zonnepaneelvelden op +40,1; op de noordhoek (+X, +Y) kragen de noordwest- en de noordoostvleugel vanaf het water uit tot een poort met de top op +32,2 m, op de zuidhoek (-X, -Y) lopen de zuidwest- en de zuidoostvleugel in terrassen van 3,2 m per travee van 5,2 m af, elk met twee rijen daktuinen en een trap naar het dak; balkons in dambordpatroon op de buiten- en hofgevels. Voetafdruk uit de BAG, hoogtes, terrassen en trappen uit AHN5 (2023), poort en balkons uit foto's geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      waterNapM: WATER_NAP,
      roofNapM: ROOF,
      solarFieldNapM: PV,
      heightAboveDeckM: +(ROOF - GROUND_NAP).toFixed(1),
      footprintM: [UE, VE],
      axisDegrees: AXIS_DEG,
      storeyM: 3.2,
      bayM: BAY,
      floorsNapM: FLOORS,
      gateApexNapM: GATE.apex,
      gateRunM: GATE.run,
      gateSlopeDegrees: +((Math.atan(gateSlope) * 180) / Math.PI).toFixed(1),
      terraces: Object.values(levelAt).reduce((s, t) => s + t.length, 0),
      balconies: balconies.length,
      estimates: [
        "poort: top op +32,2 (twee woonlagen onder het dak) en voet bij de rand van het binnenbassin, uit foto's en het PDOK-terrein; het AHN ziet de onderkant niet",
        "balkons: dambordpatroon per travee van 5,2 m, 2,0 m diep en 5,0 m breed, naar foto's en niet per balkon gemeten; de onderkant loopt onder 45 graden terug (in het echt circa 30 graden) en de glazen balustrade is massa",
        "vensters als blinde nissen van 3,4 x 2,4 m in de traveeën zonder balkon en de pui op de begane grond, naar foto's",
        "plantenbakken van 1,5 x 0,9 m langs de open terrasranden (AHN5: 0,9 tot 1,0 m hoog, 1,2 tot 1,7 m breed)",
        "traptreden van 1,3 x 0,8 m in plaats van de werkelijke treden",
        "binnengevels en de terugliggende bovenste woonlaag aan de hof uit AHN5 en de BAG-binnenring",
      ],
    },
    sources: [
      "PDOK BAG pand 0363100012252462 (2022), Locatieserver, Actueel_orthoHR en het PDOK-terrein; 2026-11-26",
      "AHN5 DSM 0,5 m (opname 2023), ahn.arcgisonline.nl Hoogtebestand/AHN5_DSM_50cm",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012252462 (3D BAG, TU Delft/3D geoinformatie, CC BY 4.0): niveaus ter controle",
      "https://nl.wikipedia.org/wiki/Sluishuis_(Amsterdam) (BIG en Barcode Architects, geopend 13 juli 2022)",
      "Wikimedia Commons, foto's van Hay Kranen (CC BY 4.0) en IchbincoolXD (CC BY-SA 4.0) als visuele referentie voor de poort, de onderkant, de terrassen en de balkons; zie de README",
    ],
  },
});

// De losse print-STL krijgt de printvorm (poort tot 45 graden gevuld).
{
  const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), slug);
  const solid = printModel.translate([0, 0, -BASE]);
  const { buffer, triangles } = toStl(solid, `NederPrint Sluishuis 1:${scale} mm Z-up printvorm`);
  await writeFile(path.join(outDir, `${slug}-1-${scale}.stl`), buffer);
  const bb = solid.boundingBox();
  console.log(
    JSON.stringify({
      printStl: { triangles, genus: solid.genus(), volumeCm3: +(solid.volume() / scale ** 3 * 1e6).toFixed(2), extraVsModelPct: +((solid.volume() / model.volume() - 1) * 100).toFixed(2), sizeM: [0, 1, 2].map((i) => +(bb.max[i] - bb.min[i]).toFixed(1)) },
    }),
  );
}
