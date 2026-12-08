// Genereert een vereenvoudigd, gesloten 3D-model van het Nederlands Instituut
// voor Beeld en Geluid in Hilversum (Media Parkboulevard 1, Media Park;
// Neutelings Riedijk, 2006). Alle maten zijn meters op ware grootte.
//
//   node scripts/generate-beeld-en-geluid.mjs              # 1:1000 (standaard)
//   node scripts/generate-beeld-en-geluid.mjs --scale 2000
//
// Het gebouw is een kubus van 55,2 x 55,2 m met een huid van gekleurd
// reliëfglas, voor de helft onder de grond. Van buiten te zien en hier
// gemodelleerd:
// - de kubus met de voegen van de glashuid per bouwlaag, de dakrand, de
//   wigvormige lichtstraat boven de kloof met de loopbrug eroverheen en de
//   installaties op het dak;
// - de open plint: aan de noordgevel een teruggelegde pui met W-kolommen, aan
//   de oostgevel een teruggelegde pui onder de overstekende huid, aan de
//   zuidgevel de heldere pui van de hal en aan de westgevel een heldere strook
//   langs de afrit van de parkeergarage;
// - de zwarte doos (restaurant) die om de zuidoosthoek uitsteekt en op
//   W-kolommen boven de vijver zweeft;
// - het terras en de loopsteiger aan de zuidgevel;
// - de cascadevijver op het dak van de parkeergarage: zes etappes die naar de
//   zuidgevel afdalen, als watervlakken binnen betonnen randen en stuwen;
// - het paviljoen aan de zuidrand van de vijver (2022) met zijn begroeide dak.
//
// Gebouwstelsel = modelstelsel: oorsprong op het hart van de kubus, +X (u)
// langs de zuidgevel naar het oosten (15,4 graden in RD, uit de BAG-contour),
// +Y (v) naar het noorden, Z omhoog met z = 0 op het wateroppervlak van de
// vijver zoals PDOK dat legt (48,78 m ellipsoïdisch = NAP +5,62 m).
//
// Bronnen: BAG-panden 0402100001624069 (kubus), 0402100001617959
// (parkeergarage onder de vijver), 0402100001627922 en 0402100001626442
// (trappenhuis en vitrine, nu in het paviljoen); BGT-waterdeel
// W0155.d74a4611ac8e403f8e4328438b7d6114 (omtrek van de vijver met de vijf
// stuwen); AHN DSM/DTM 0,5 m (PDOK WCS) voor het dak, de dakrand, de
// lichtstraat, de installaties, de doos, de stuwkruinen en het maaiveld;
// 3D BAG (LoD2.2) als controle van de dakdelen; de PDOK-gebouwtegel voor het
// paviljoen (niet in het AHN); PDOK-luchtfoto's 2016-2026; Wikipedia en foto's
// van Wikimedia Commons (alleen als referentie) voor de plint, de W-kolommen,
// de doos en de paneelverdeling.
import { Manifold, CrossSection, ccw, prism, rect, box, union, check, downFaces, toStl, scale, flag } from "./efteling-kit.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "beeld-en-geluid";
const ORIGIN = [140373.47, 471950.63]; // hart van de kubus (RD)
const X_AXIS = [0.964095, 0.265556]; // 15,4 graden, langs de gevels

// ---------- hoogtes (NAP) ----------
const GROUND_NAP = 5.62; // PDOK-wateroppervlak van de vijver (48,78 m ellipsoïdisch)
const BASE_NAP = 4.0; // onderkant: 1 m onder de vloer van de afrit en het terras (AHN 4,9 tot 5,0)
const Z = (nap) => nap - GROUND_NAP;
const BASE = Z(BASE_NAP);
const TOP = 60;

// ---------- kubus ----------
const HALF = 27.6; // BAG-contour: 55,2 x 55,2 m
const ROOF_NAP = 33.51; // dakvlak (AHN, mediaan van 9289 cellen)
const PARAPET = { nap: 33.87, width: 0.9 }; // dakrand (AHN, zuid- en westzijde)
const RAIL = { nap: 33.72, from: 1.7, to: 2.3 }; // richel van de gevelonderhoudsrail op 2 m van de rand
// Glashuid: 16 paneelrijen van 1,648 m vanaf het plein (NAP +7,5) tot de
// dakrand; hier één voeg per bouwlaag (twee paneelrijen).
const SKIN = { plazaNap: 7.5, storey: 3.296, depth: 0.35, height: 0.75 };
const storeyNap = (k) => SKIN.plazaNap + k * SKIN.storey;
const SKIN_EDGE_NAP = storeyNap(2); // onderrand van de huid boven de puien: 14,09

// Plint. Noord: teruggelegde pui van u = -12 tot de noordoosthoek, met de
// W-kolommen in het gevelvlak vanaf u = 1,4. Oost: teruggelegde pui van de
// doos tot de hoek. Zuid: heldere pui van de hal. West: heldere strook.
const NORTH = { u0: -12, depth: 2.4, trussFrom: 1.4 };
const EAST = { v0: -4.86, depth: 3.0 };
const SOUTH_GLASS = { u0: -15.6, u1: 3.66, depth: 0.6 };
const WEST_GLASS = { topNap: storeyNap(1), depth: 0.5, corner: 0.6 };
const TRUSS = { bays: 4, half: 0.6, thickness: 1.2 }; // W-kolommen: 1,2 m in plaats van circa 0,8 m

// Zwevende doos om de zuidoosthoek (BAG-contour buiten de kubus; bovenkant
// uit het AHN, onderkant van een foto).
const POD = { u0: 3.66, u1: 29.73, v0: -29.75, v1: -4.86, topNap: 14.3, bottomNap: 10.4, band: [11.1, 13.6], bandDepth: 0.3 };

// ---------- dak ----------
// Lichtstraat boven de kloof: wigvormig, de westrand loopt schuin.
const SKYLIGHT = { outline: [[-9.1, -25.5], [-9.1, 25.2], [-12.9, 25.2], [-16.4, -25.5]], nap: 34.35, frame: 0.5, recess: 0.2, panes: 15, bar: 0.5 };
const CATWALK = { u: [-15.3, -8.3], v: [-3.5, -2.4], nap: 35.0 }; // loopbrug over de lichtstraat
// Installaties [u0, v0, u1, v1, NAP-bovenkant] (AHN, vergeleken met de 3D BAG).
const ROOF_UNITS = [
  // oost: de grote unit met twee aanbouwen
  [16.0, -2.5, 20.0, 3.5, 35.43], [17.0, -5.8, 19.4, -2.5, 34.9], [20.0, -0.9, 22.8, 0.7, 34.9],
  // midden: lage kast
  [-1.7, -3.5, 6.2, 1.2, 34.23],
  // westrand, van noord naar zuid
  [-21.0, 19.5, -20.0, 20.5, 34.6],
  [-21.0, 15.0, -17.5, 18.0, 34.67], [-23.5, 15.5, -21.5, 17.5, 35.07],
  [-21.0, 8.0, -17.5, 13.0, 34.65], [-24.0, 9.5, -21.0, 11.0, 35.07],
  [-21.0, -6.5, -17.5, -1.0, 34.7],
  [-21.0, -11.0, -18.5, -9.5, 34.7],
  [-20.5, -17.5, -18.5, -13.0, 35.7],
  [-21.0, -21.0, -18.5, -18.5, 35.28],
  // kanalen naast de lichtstraat
  [-6.9, 18.0, -0.6, 19.6, 34.88], [-7.4, -20.5, -0.5, -18.3, 34.88],
  [-8.6, 15.5, -6.9, 22.5, 34.05], [-8.6, -22.5, -6.9, -14.5, 34.05],
  // kleine kasten van 0,5 m hoog
  [17, -23.5, 18, -21, 34.0], [17, -12.5, 18, -10, 34.0], [17, 18.5, 18, 21, 34.0],
  [-0.5, 7.5, 2, 9, 34.0], [-0.5, 19.5, 2, 21, 34.0], [-0.5, -21, 1.5, -20, 34.0], [-0.5, -9, 2, -8, 34.0],
];
// Schacht in de unit aan de westrand (AHN: 1,0 tot 1,4 m onder het dakvlak).
const ROOF_SHAFT = { u: [-20.5, -19.5], v: [8.5, 11.0], nap: 32.3 };

// ---------- terras en steiger ----------
const DECK = { u: [-16.1, 1.07], v: [-39.3, -HALF], nap: 5.92 }; // 0,3 m boven het PDOK-water (AHN: +5,0)
const JETTY = { u: [-26.75, -16.1], v: [-33.0, -31.0], nap: 6.0 }; // loopsteiger langs de zuidgevel (AHN +6,0)

// ---------- cascadevijver ----------
// Omtrek uit het BGT-waterdeel; de stuwen liggen op de knikken in die omtrek.
// Niveaus: etappe 1 (aan de gevel) 0,1 m boven het PDOK-water, de andere op
// de stuwkruinen uit het AHN.
const POND = { west: -26.75, rim: 0.5, rimUp: 0.08, layer: 0.4 };
const STAGES = [
  { nap: 5.72, outline: [[-26.75, -51.01], [23.23, -50.99], [24.91, -48.69], [26.62, -46.42], [28.36, -44.16], [30.12, -41.92], [34.28, -36.53], [36.25, -33.96], [37.99, -31.22], [39.48, -28.34], [40.71, -25.34], [41.38, -23.09], [42.07, -20.83], [42.77, -18.59], [POD.u1, -18.57], [POD.u1, POD.v0], [POD.u0, POD.v0], [POD.u0, -HALF], [DECK.u[1], -HALF], [DECK.u[1], DECK.v[0]], [DECK.u[0], DECK.v[0]], [DECK.u[0], JETTY.v[0]], [-26.75, JETTY.v[0]]] },
  { nap: 6.0, outline: [[-26.75, -58.44], [18.41, -58.45], [19.93, -56.08], [21.45, -53.71], [22.98, -51.35], [23.23, -50.99], [-26.75, -51.01]] },
  { nap: 6.45, outline: [[-26.75, -65.93], [14.32, -65.93], [15.63, -63.56], [16.92, -61.17], [18.19, -58.77], [18.41, -58.45], [-26.75, -58.44]] },
  { nap: 6.85, outline: [[-26.75, -73.3], [10.73, -73.38], [14.04, -66.29], [14.32, -65.93], [-26.75, -65.93]] },
  { nap: 7.2, outline: [[-26.75, -80.79], [7.81, -80.85], [10.59, -73.73], [10.73, -73.38], [-26.75, -73.3]] },
  { nap: 7.5, outline: [[-26.75, -88.3], [-5.49, -88.3], [-5.5, -92.11], [-4.4, -91.77], [-2.97, -91.24], [-0.71, -90.15], [1.39, -88.79], [3.31, -87.18], [5.02, -85.35], [6.49, -83.33], [7.71, -81.14], [7.81, -80.85], [-26.75, -80.79]] },
];
// Het water tussen de steiger en de gevel hoort bij etappe 1.
const POOL = { u: [-26.75, -16.1], v: [JETTY.v[1], -HALF] };

// ---------- paviljoen ----------
// Omtrek en hoogte uit de PDOK-gebouwtegel (drie panden naast elkaar); het
// dakveld van de luchtfoto.
const PAVILION = { u: [-29.6, -6.7], v: [-97.1, -88.3], roofNap: 13.1, rim: 0.9, layer: 0.4, fieldNap: 12.95, units: [[-28.5, -91.3, -26.9, -89.9], [-28.5, -94.5, -26.7, -93.1]], unitNap: 13.75 };

// ---------- hulpfuncties ----------
const cs = (pts) => new CrossSection([ccw(pts)]);
const blockNap = (u0, v0, u1, v1, nap0, nap1) => box(u0, v0, Z(nap0), u1, v1, Z(nap1));
const column = (plan, z0, z1) => Manifold.extrude(plan, z1 - z0).translate([0, 0, z0]);
// Doorsnede (u, z) uitgetrokken over v0..v1.
const alongV = (section, v0, v1) => Manifold.extrude(section, v1 - v0).rotate([90, 0, 0]).translate([0, v1, 0]);
// Doorsnede (v, z) uitgetrokken over u0..u1.
const alongU = (section, u0, u1) => Manifold.extrude(section, u1 - u0).rotate([90, 0, 0]).rotate([0, 0, 90]).translate([u0, 0, 0]);
const square3 = (half, z) => [[-half, -half, z], [half, -half, z], [half, half, z], [-half, half, z]];
// Voeg rondom de kubus: onderzijde vlak, bovenzijde schuin (65 graden), zodat ze zonder opvulling print.
const joint = (nap) =>
  box(-40, -40, Z(nap), 40, 40, Z(nap + SKIN.height)).subtract(Manifold.hull([...square3(HALF - SKIN.depth, Z(nap)), ...square3(HALF, Z(nap + SKIN.height))]));
// W-kolommen: zigzag van `bays` V's tussen x0 en x1, van z0 tot z1, als doorsnede (x, z).
const zigzag = (x0, x1, z0, z1) => {
  const pitch = (x1 - x0) / TRUSS.bays;
  const bars = [];
  for (let k = 0; k < TRUSS.bays; k++) {
    const [top0, foot, top1] = [x0 + k * pitch, x0 + (k + 0.5) * pitch, x0 + (k + 1) * pitch];
    for (const top of [top0, top1]) bars.push(cs([[foot - TRUSS.half, z0], [foot + TRUSS.half, z0], [top + TRUSS.half, z1], [top - TRUSS.half, z1]]));
  }
  return CrossSection.union(bars).intersect(cs(rect(x0, z0, x1, z1)));
};

// ---------- kubus met voegen ----------
let cube = box(-HALF, -HALF, BASE, HALF, HALF, Z(ROOF_NAP));
// Vijf voegen rondom boven de puien; de twee eronder alleen waar de huid tot
// de grond loopt (noordgevel west van de pui, zuidgevel west van de hal).
for (let k = 3; k <= 7; k++) cube = cube.subtract(joint(storeyNap(k)));
const skinToGround = union([box(-40, HALF - 2, BASE, NORTH.u0 - 1.2, 40, TOP), box(-40, -40, BASE, SOUTH_GLASS.u0 - 1.2, -HALF + 2, TOP)]);
for (const k of [1, 2]) cube = cube.subtract(joint(storeyNap(k)).intersect(skinToGround));
cube = cube.subtract(joint(storeyNap(0)).intersect(box(-40, -40, BASE, SOUTH_GLASS.u0 - 1.2, -HALF + 2, TOP)));

// ---------- plint ----------
const plintCuts = [
  // noord: pui 2,4 m terug, van het plein tot de onderrand van de huid
  blockNap(NORTH.u0, HALF - NORTH.depth, HALF + 1, HALF + 1, SKIN.plazaNap, SKIN_EDGE_NAP),
  // oost: pui 3,0 m terug
  blockNap(HALF - EAST.depth, EAST.v0, HALF + 1, HALF + 1, SKIN.plazaNap, SKIN_EDGE_NAP),
  // zuid: heldere pui van de hal, 0,6 m terug, van het terras tot de onderrand van de huid
  blockNap(SOUTH_GLASS.u0, -HALF - 1, SOUTH_GLASS.u1, -HALF + SOUTH_GLASS.depth, BASE_NAP - 1, SKIN_EDGE_NAP),
  // west: heldere strook langs de afrit, 0,5 m terug
  blockNap(-HALF - 1, -HALF + WEST_GLASS.corner, -HALF + WEST_GLASS.depth, HALF - WEST_GLASS.corner, BASE_NAP - 1, WEST_GLASS.topNap),
];
const northTruss = alongV(zigzag(NORTH.trussFrom, HALF, Z(SKIN.plazaNap) - 0.5, Z(SKIN_EDGE_NAP) + 0.2), HALF - TRUSS.thickness, HALF);

// ---------- zwevende doos ----------
const podPlan = cs(rect(POD.u0, POD.v0, POD.u1, -HALF + 0.3)).add(cs(rect(HALF - 0.3, POD.v0, POD.u1, POD.v1)));
let pod = column(podPlan, Z(POD.bottomNap), Z(POD.topNap));
// Vensterband in de zuid- en oostwand: 0,3 m terug, bovenzijde schuin.
{
  const [b0, b1] = POD.band.map(Z);
  const d = POD.bandDepth;
  const south = alongU(cs([[POD.v0 - 1, b0], [POD.v0 + d, b0], [POD.v0, b1], [POD.v0 - 1, b1]]), POD.u0 + 0.8, POD.u1 - 0.8);
  const east = alongV(cs([[POD.u1 + 1, b0], [POD.u1 - d, b0], [POD.u1, b1], [POD.u1 + 1, b1]]), POD.v0 + 0.8, POD.v1 - 0.8);
  pod = pod.subtract(union([south, east]));
}
// Vloer onder de doos op de hoogte van de vijverrand, met de W-kolommen aan de voorrand.
const podFloorNap = STAGES[0].nap + POND.rimUp;
const podFloor = column(podPlan, BASE, Z(podFloorNap));
const southTruss = alongV(zigzag(POD.u0, POD.u1, Z(podFloorNap) - 0.3, Z(POD.bottomNap) + 0.3), POD.v0, POD.v0 + TRUSS.thickness);

// ---------- dak ----------
const ring = (inset0, inset1, nap) =>
  column(cs(rect(-HALF + inset0, -HALF + inset0, HALF - inset0, HALF - inset0)).subtract(cs(rect(-HALF + inset1, -HALF + inset1, HALF - inset1, HALF - inset1))), Z(ROOF_NAP) - 0.3, Z(nap));
const parapet = ring(0, PARAPET.width, PARAPET.nap);
const rail = ring(RAIL.from, RAIL.to, RAIL.nap);
const skyPlan = cs(SKYLIGHT.outline);
const skyCurb = column(skyPlan, Z(ROOF_NAP) - 0.3, Z(SKYLIGHT.nap));
const [skyV0, skyV1] = [SKYLIGHT.outline[0][1], SKYLIGHT.outline[1][1]];
const panePitch = (skyV1 - skyV0) / SKYLIGHT.panes;
const skyBars = CrossSection.union(Array.from({ length: SKYLIGHT.panes - 1 }, (_, k) => cs(rect(-30, skyV0 + (k + 1) * panePitch - SKYLIGHT.bar / 2, 0, skyV0 + (k + 1) * panePitch + SKYLIGHT.bar / 2))));
const skyPanes = column(skyPlan.offset(-SKYLIGHT.frame, "Miter", 4).subtract(skyBars), Z(SKYLIGHT.nap) - SKYLIGHT.recess, TOP);
const catwalk = blockNap(CATWALK.u[0], CATWALK.v[0], CATWALK.u[1], CATWALK.v[1], ROOF_NAP - 0.3, CATWALK.nap);
const roofUnits = ROOF_UNITS.map(([u0, v0, u1, v1, nap]) => blockNap(u0, v0, u1, v1, ROOF_NAP - 0.3, nap));
const roofShaft = column(cs(rect(ROOF_SHAFT.u[0], ROOF_SHAFT.v[0], ROOF_SHAFT.u[1], ROOF_SHAFT.v[1])), Z(ROOF_SHAFT.nap), TOP);

// ---------- terras en steiger ----------
const deck = blockNap(DECK.u[0], DECK.v[0], DECK.u[1], DECK.v[1] + 0.3, BASE_NAP, DECK.nap);
const jetty = blockNap(JETTY.u[0], JETTY.v[0], JETTY.u[1], JETTY.v[1], BASE_NAP, JETTY.nap);

// ---------- cascadevijver ----------
// Elke etappe is een betonnen bak tot 0,08 m boven zijn waterpeil; het water
// is een laag van 0,4 m binnen een rand van 0,5 m. De stuw is de noordrand van
// de hogere bak.
const stagePlans = STAGES.map(({ outline }, k) => (k === 0 ? cs(outline).add(cs(rect(POOL.u[0], POOL.v[0], POOL.u[1], POOL.v[1]))) : cs(outline)));
// Eerst 0,1 m te ver naar binnen en dan terug: zo blijven er in de spitse hoeken van de omtrek geen splinters zonder breedte over.
const waterPlans = stagePlans.map((plan) => CrossSection.compose(plan.offset(-POND.rim - 0.1, "Miter", 2).offset(0.1, "Miter", 2).simplify(0.005).decompose().filter((part) => part.area() > 2)));
const trays = STAGES.map(({ nap }, k) => column(stagePlans[k], BASE, Z(nap + POND.rimUp)).subtract(column(waterPlans[k], Z(nap) - POND.layer, TOP)));
const water = union(STAGES.map(({ nap }, k) => column(waterPlans[k], Z(nap) - POND.layer, Z(nap)))).asOriginal();

// ---------- paviljoen ----------
const pavilionBody = blockNap(PAVILION.u[0], PAVILION.v[0], PAVILION.u[1], PAVILION.v[1], BASE_NAP, PAVILION.roofNap);
const fieldPlan = cs(rect(PAVILION.u[0] + PAVILION.rim, PAVILION.v[0] + PAVILION.rim, PAVILION.u[1] - PAVILION.rim, PAVILION.v[1] - PAVILION.rim));
const unitPlans = CrossSection.union(PAVILION.units.map(([u0, v0, u1, v1]) => cs(rect(u0, v0, u1, v1))));
// Het dakveld ligt 0,15 m onder de dakrand; de units staan erin. De
// begroeiing is de bovenste 0,4 m van het veld.
const sedumPlan = fieldPlan.subtract(unitPlans);
const pavilion = union([
  pavilionBody.subtract(column(sedumPlan, Z(PAVILION.fieldNap) - PAVILION.layer, TOP)),
  ...PAVILION.units.map(([u0, v0, u1, v1]) => blockNap(u0, v0, u1, v1, PAVILION.fieldNap - PAVILION.layer - 0.3, PAVILION.unitNap)),
]);
const sedum = column(sedumPlan, Z(PAVILION.fieldNap) - PAVILION.layer, Z(PAVILION.fieldNap)).asOriginal();

// ---------- samenvoegen ----------
// Water en begroeiing zijn eigen prisma's in de uitsparingen van het beton
// en het paviljoendak; hun bovenvlak ligt 0,08 en 0,15 m onder de rand
// eromheen, zodat geen twee onderdelen een bovenvlak delen.
const building = union([
  union([cube.subtract(union(plintCuts)), northTruss, parapet, rail, skyCurb, catwalk, ...roofUnits]).subtract(union([skyPanes.subtract(catwalk), roofShaft])),
  pod, podFloor, southTruss, deck, jetty, ...trays, pavilion,
]).asOriginal();

const nodes = [
  ["building:kubus met plint, zwevende doos, terras, vijverranden en paviljoen", building],
  // Attributen van het BGT-waterdeel van de vijver (W0155.d74a4611ac8e403f8e4328438b7d6114).
  ["water:cascadevijver", water, { bgt_type: "watervlakte", plus_type: "meer, plas, ven, vijver" }],
  ["vegetation:begroeid dak paviljoen", sedum, { bgt_fysiekvoorkomen: "groenvoorziening" }],
];

// ---------- controles ----------
const report = check(nodes, BASE);
const whole = union(nodes.map(([, solid]) => solid));
if (whole.status() !== "NoError") throw new Error(`Geheel kapot: ${whole.status()}`);
const pieces = whole.decompose();
if (pieces.length !== 1) throw new Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
const sum = nodes.reduce((total, [, solid]) => total + solid.volume(), 0);
if (Math.abs(sum - whole.volume()) > 0.5) throw new Error(`Onderdelen overlappen: ${sum.toFixed(2)} tegen ${whole.volume().toFixed(2)} m3`);
console.log("ondervlakken > 5 m2 (gebouw):", JSON.stringify(downFaces(building, BASE).filter((g) => g.area > 5)));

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
  const solid = whole.translate([0, 0, -BASE]);
  const { buffer, triangles } = toStl(solid, `NederPrint Beeld en Geluid 1:${scale} mm Z-up`);
  await writeFile(path.join(outDir, stlName), buffer);
  const bb = solid.boundingBox();
  report.stl = {
    file: stlName,
    status: solid.status(),
    genus: solid.genus(),
    triangles,
    volumeCm3: +((solid.volume() / scale ** 3) * 1e6).toFixed(2),
    sizeMm: [0, 1, 2].map((i) => +(((bb.max[i] - bb.min[i]) * 1000) / scale).toFixed(1)),
  };
}
report.whole = { genus: whole.genus(), parts: pieces.length, triangles: whole.numTri(), volumeM3: +whole.volume().toFixed(1) };

const r2 = (value) => +value.toFixed(2);
await writeFile(
  path.join(outDir, `${slug}.json`),
  JSON.stringify(
    {
      name: "Beeld en Geluid",
      file: `${slug}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      groundOffsetMetres: 0,
      // Het PDOK-wateroppervlak van de vijver vlak voor de zuidgevel (48,78 m
      // ellipsoïdisch): vlak en dicht bij het gebouw. Het plein aan de noord-
      // en oostzijde ligt 2 m hoger en de afrit loopt schuin; daar wordt niet
      // bemonsterd.
      groundSamplePoints: [[5, -36], [15, -40], [25, -36], [-22, -40], [-4, -44]],
      groundHeight: 48.78,
      replacesBuildings: ["0402100001624069", "0402100001617959", "0402100001627922", "0402100001626442"].map((id) => `NL.IMBAG.Pand.${id}`),
      description:
        "Oorsprong op het hart van de kubus, z = 0 op het wateroppervlak van de vijver zoals PDOK dat legt (NAP +5,62 m), +X op 15,4 graden in RD langs de zuidgevel naar het oosten, +Y naar het noorden. Kubus van 55,2 x 55,2 m met het dak op NAP +33,51 m, voegen van de glashuid per bouwlaag, dakrand, wigvormige lichtstraat met loopbrug en de dakinstallaties; open plint met W-kolommen aan de noordgevel, teruggelegde pui aan de oostgevel, heldere pui aan de zuidgevel en een heldere strook aan de westgevel; zwevende doos om de zuidoosthoek op W-kolommen; terras en loopsteiger; de cascadevijver in zes etappes (water) binnen betonnen randen en stuwen; het paviljoen aan de zuidrand met begroeid dak. Drie nodes: building, water (attributen van het BGT-waterdeel) en vegetation. Voetafdruk uit de BAG en de BGT, hoogtes uit het AHN, het paviljoen uit de PDOK-gebouwtegel en de luchtfoto; plint, kolommen, onderkant van de doos en voegen geschat van foto's.",
      printFiles: [stlName],
      realWorld: {
        groundNapM: GROUND_NAP,
        baseNapM: BASE_NAP,
        cubeM: [2 * HALF, 2 * HALF],
        roofNapM: ROOF_NAP,
        parapetNapM: PARAPET.nap,
        highestPointNapM: Math.max(...ROOF_UNITS.map((unit) => unit[4])),
        skinEdgeNapM: r2(SKIN_EDGE_NAP),
        storeyM: SKIN.storey,
        podNapM: [POD.bottomNap, POD.topNap],
        pondStageNapM: STAGES.map((stage) => stage.nap),
        pondWaterAreaM2: Math.round(waterPlans.reduce((total, plan) => total + plan.area(), 0)),
        pavilionM: [r2(PAVILION.u[1] - PAVILION.u[0]), r2(PAVILION.v[1] - PAVILION.v[0])],
        pavilionRoofNapM: PAVILION.roofNap,
        roofUnits: ROOF_UNITS.length,
        estimates: [
          "voegen van de glashuid: één per bouwlaag van 3,3 m (in het echt een raster van 2244 panelen van circa 1,6 x 1,65 m), 0,35 m diep",
          "plint: diepte van de teruggelegde puien (noord 2,4 m, oost 3,0 m, zuid 0,6 m, west 0,5 m) en hun lengte van foto's; de hoogte volgt de paneelrijen",
          "W-kolommen: vier V's per zijde, 1,2 m dik in plaats van circa 0,8 m; aantal en plaats van foto's",
          "zwevende doos: onderkant NAP +10,4 m van een foto (bovenkant +14,3 m uit het AHN); vensterband als nis van 0,3 m",
          "lichtstraat: opstand +34,35 m met vijftien verdiepte glasvelden in plaats van de werkelijke roedeverdeling",
          "dakrand aan de noord- en oostzijde gelijk genomen aan de gemeten zuid- en westzijde",
          "terras 0,3 m boven het PDOK-water (AHN: NAP +5,0 m, PDOK legt het water op +5,62 m)",
          "vijver: etappe 1 op 0,1 m boven het PDOK-water, de andere etappes op de stuwkruinen uit het AHN; randen en stuwen 0,5 m breed (BGT: stuwen 0,3 m)",
          "paviljoen: omtrek en hoogte uit de PDOK-gebouwtegel, dakrand 0,9 m en twee units van de luchtfoto; dat het dakveld begroeid is (sedum) is een aanname naar de kleur op de luchtfoto's van 2023 tot 2026",
        ],
      },
      sources: [
        "https://nl.wikipedia.org/wiki/Nederlands_Instituut_voor_Beeld_en_Geluid (54 x 54 m, 26 m hoog, begane grond plus 7 verdiepingen, 2244 glaspanelen, de vijver daalt in zes etappes als cascade af naar de zuidgevel, de tuin ligt op de parkeergarage)",
        "PDOK BAG panden 0402100001624069, 0402100001617959, 0402100001627922 en 0402100001626442; BGT waterdeel W0155.d74a4611ac8e403f8e4328438b7d6114; 2026-12-08",
        "AHN DSM en DTM 0,5 m via de PDOK-WCS (service.pdok.nl/rws/ahn/wcs/v1_0, dsm_05m en dtm_05m)",
        "3D BAG LoD2.2 van pand 0402100001624069 (api.3dbag.nl), als controle van de dakdelen",
        "PDOK 3D-gebouwtegel en -terreintegel (hoogte van het paviljoen, wateroppervlak van de vijver)",
        "PDOK luchtfoto's 2016 tot en met 2026 (service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)",
        "https://commons.wikimedia.org/wiki/Category:Building_of_Netherlands_Institute_for_Sound_and_Vision (foto's, alleen als visuele referentie)",
      ],
    },
    null,
    2,
  ),
);
console.log(JSON.stringify({ ...report, origin: ORIGIN, xAxis: X_AXIS }, null, 2));
