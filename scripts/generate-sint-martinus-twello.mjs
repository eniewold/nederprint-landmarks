// Sint-Martinuskerk, Twello (Duistervoorde), Kerklaan 16: rooms-katholieke
// kerk van 1887-1888 naar ontwerp van G. te Riele, een driebeukige
// neogotische pseudobasiliek op de plek van het koetshuis van Huis
// Duistervoorde, gemeentelijk monument (Reliwiki, Archimon). Toren van circa
// 75 m met een achtzijdige naaldspits op een overgang met vier
// dakkapelletjes, schip en zijbeuken onder één dak met een knik (steil boven
// de arcade, flauwer boven de zijbeuken), dakruiter met lantaarn op de
// overgang naar het koor, veelhoekige zijkapellen met een tentdak aan het
// einde van de zijbeuken, koor met vijfachtste sluiting, een lage
// achtzijdige kapel achter het koor, lage aanbouwen en sacristie rond het
// koor en twee kleine veelhoekige portalen in de zijgevels. Eén BAG-pand
// (0285100000103551, bouwjaar 1888); de pastorie (0285100000104925) is een
// eigen pand en blijft PDOK.
//
// Gebouwstelsel: u loopt langs de as van de toren (west-noordwest) naar het
// koor (oost-zuidoost), 28,47 graden rechtsom van RD-oost (BAG-gevels van de
// zijbeuken en de nok in het AHN); v staat daar 90 graden linksom op, dus
// naar het noord-noordoosten. Hoogtes in meters boven NAP +6,15 (AHN dtm_05m
// rondom: 6,1 bij het koor, 6,9 voor de toren).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-martinus-twello";
const B = -0.3;
const GROUND_NAP = 6.15;
const O = [203091.14, 471460.25];
const DEG = -28.47; // RD-richting van u
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];
const z = (nap) => +(nap - GROUND_NAP).toFixed(2);

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, top = 80) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const at = (poly, h) => poly.map(([u, v]) => [u, v, h]);
const mirror = (poly) => poly.map(([u, v]) => [u, -v]).reverse();
// Dakvlak dat vanaf een rand (punten p, q, buitenkant links van p->q niet nodig:
// n is de buitenwaartse normaal) met helling s naar binnen oploopt vanaf hoogte h0.
const edgePlane = (p, n, h0, s) => {
  const l = Math.hypot(...n), [nu, nv] = n.map((c) => c / l);
  const d = nu * p[0] + nv * p[1];
  return [-s * nu, -s * nv, h0 + s * d];
};
// Regelmatige veelhoek met k zijden, binnenstraal r, een vlak loodrecht op +u.
const ngon = (cu, cv, r, k = 8) => {
  const R = r / Math.cos(Math.PI / k);
  return Array.from({ length: k }, (_, i) => {
    const a = Math.PI / k + (2 * Math.PI * i) / k;
    return [cu + R * Math.cos(a), cv + R * Math.sin(a)];
  });
};

// ---------- schip en zijbeuken ----------
// Eén dak met een knik (AHN-dwarsprofiel u -20..8, 3D BAG): nok op v = 0 op
// NAP +30,85 (3D BAG 30,86), steil deel 1,72 (59,8 graden) tot de knik op
// v = +-5,6 op NAP +21,2, daarna 0,83 (39,7 graden; 3D BAG 39,9) tot de goot
// op de zijbeukmuren v = +-10,3 (BAG) op NAP +17,3. Westgevels van de
// zijbeuken op u = -28,5, oosteinde van de zijbeuken op u = 19,4 (BAG).
const RIDGE = z(30.85), NS = 1.72, KNIK_V = 5.6, AS = 0.83;
const KNIK = +(RIDGE - NS * KNIK_V).toFixed(2);
const AW = 10.3, AISLE_EAVE = +(KNIK - AS * (AW - KNIK_V)).toFixed(2);
const NAVE_U0 = -28.5, AISLE_U1 = 19.4;
const navePlanes = [[0, -NS, RIDGE], [0, NS, RIDGE]]; // z = RIDGE -+ NS v
const aislePlanes = [[0, -AS, KNIK + AS * KNIK_V], [0, AS, KNIK + AS * KNIK_V]];
const bodyRect = rect(NAVE_U0, -AW, AISLE_U1, AW);
const nave = roofed(bodyRect, navePlanes);
const aisles = roofed(bodyRect, aislePlanes);
const roofZ = (v) => Math.max(RIDGE - NS * Math.abs(v), KNIK - AS * (Math.abs(v) - KNIK_V));

// ---------- koor met vijfachtste sluiting ----------
// Muren op v = +-5,3 (AHN: dakvlak stopt daar), goot NAP +21,7 (3D BAG 21,71),
// dak in het verlengde van het schipdak. Middelpunt van de sluiting op
// u = 21,7, kopvlak op u = 27,0 (AHN), achtkant met binnenstraal 5,3.
const CW = 5.3, CC = 21.7;
const CHOIR_EAVE = +(RIDGE - NS * CW).toFixed(2);
const apsePts = ngon(CC, 0, CW).filter(([u]) => u > CC + 0.1).sort((a, b) => Math.atan2(a[1], a[0] - CC) - Math.atan2(b[1], b[0] - CC));
const choirPoly = [[AISLE_U1 - 0.5, -CW], ...apsePts, [AISLE_U1 - 0.5, CW]];
const apsePlanes = [0, 1, -1].map((k) => {
  const a = (k * Math.PI) / 4;
  return edgePlane([CC + CW * Math.cos(a), CW * Math.sin(a)], [Math.cos(a), Math.sin(a)], CHOIR_EAVE, NS);
});
const choir = roofed(choirPoly, [...navePlanes, ...apsePlanes]);

// ---------- veelhoekige zijkapellen ----------
// Aan het einde van elke zijbeuk (u 13,4..19,4, BAG) springt een veelhoekige
// kapel 0,8 m uit; haar tentdak loopt van de goot van de zijbeuk op tot
// NAP +22,3 bij u = 16,4, v = +-7,5 (AHN 22,1..22,3; 3D BAG 55..58 graden).
const CH0 = 13.4, CH1 = 19.4, CHO = 11.1;
const chapelN = [[CH0, 5.6], [CH0, AW], [15.0, CHO], [17.8, CHO], [CH1, AW], [CH1, 5.6]];
const CHS = 1.39, CHU = 1.67;
const chapelPlanes = [
  [CHU, 0, AISLE_EAVE - CHU * CH0],
  [-CHU, 0, AISLE_EAVE + CHU * CH1],
  edgePlane([15.0, CHO], [0, 1], AISLE_EAVE, CHS),
  edgePlane([CH0, AW], [-0.8, 1.6], AISLE_EAVE, CHS),
  edgePlane([CH1, AW], [0.8, 1.6], AISLE_EAVE, CHS),
];
const mirrorPlanes = (planes) => planes.map(([a, b, c]) => [a, -b, c]);
const chapels = [roofed(chapelN, chapelPlanes), roofed(mirror(chapelN), mirrorPlanes(chapelPlanes))];

// ---------- achtzijdige kapel achter het koor ----------
// Middelpunt u = 30,25, v = 0,15, binnenstraal 3,3 (BAG: oostvlak 33,5),
// goot NAP +10,7, achtzijdig tentdak tot NAP +14,75 (AHN 14,74).
const OCT = ngon(30.25, 0.15, 3.3);
const OCT_EAVE = z(10.7), OCT_TOP = z(14.75);
const eastChapel = union([prism(OCT, B, OCT_EAVE), hull([...at(OCT, OCT_EAVE - 0.01), [30.25, 0.15, OCT_TOP]])]);

// ---------- lage aanbouwen rond het koor ----------
// Lessenaarsdaken langs de koormuren van NAP +11,8 tegen de muur naar
// +10,6 (3D BAG 28..30 graden, AHN 11,0..11,9), om de schuine koorvlakken
// heen tot de achtzijdige kapel (BAG). Zuid daarachter de platte sacristie
// op NAP +9,25 (AHN 9,2..9,3, 3D BAG 9,22..9,29), u 18,8..26,85.
const LEAN_TOP = z(11.8), LEAN_S = 0.53;
const leanN = [[19.0, 5.0], [23.9, 5.0], [26.0, 1.0], [29.5, 1.0], [29.5, 3.4], [29.3, 5.0], [28.7, 5.7], [26.9, 5.3], [25.05, 7.1], [25.2, 7.6], [19.3, 7.8]];
const leanS = [[19.0, -5.0], [23.9, -5.0], [26.0, -1.0], [29.5, -1.0], [29.5, -3.3], [28.65, -3.53], [25.62, -6.58], [26.86, -7.81], [26.86, -8.0], [19.0, -8.0]];
const leanPlane = (sign) => [[0, -sign * LEAN_S, LEAN_TOP + LEAN_S * CW]];
const annexes = [
  roofed(leanN, leanPlane(1), LEAN_TOP),
  roofed(leanS, leanPlane(-1), LEAN_TOP),
  box(20.9, 7.4, B, 22.6, 8.8, z(10.1)), // portaaltje noordzijde (BAG, AHN 9,9..10,3)
  box(18.8, -11.7, B, 26.85, -7.9, z(9.25)), // sacristie
  box(26.7, -10.4, B, 27.6, -9.0, z(8.8)), // schoorsteenblok (BAG)
];

// ---------- zijportalen ----------
// Halve achtkant tegen elke zijbeukmuur, u 7,3..11,3 en 2,4 m uit de muur
// (BAG), goot NAP +9,0, tentdakje tot +10,6 (AHN 10,2..10,6).
const porchN = [[7.9, AW - 0.2], [7.3, 11.6], [8.3, 12.7], [10.3, 12.7], [11.3, 11.6], [10.7, AW - 0.2]];
const porch = (poly, sign) => union([
  prism(poly, B, z(9.0)),
  hull([...at(poly, z(9.0) - 0.01), [9.3, sign * 11.2, z(10.6)]]),
]);
const porches = [porch(porchN, 1), porch(mirror(porchN), -1)];

// ---------- toren ----------
// Romp u -31,45..-22,3, v -4,5..4,6 (BAG-voorgevel, AHN-omhullende tot NAP
// +40: 9,1 m in beide richtingen). Kroonlijst op NAP +41,5 (omhullende
// begint daar te versmallen; 3D BAG torendak vanaf 39,5..41,2) met 0,3 m
// overstek op een kraag. Daarboven een overgang van vierkant naar achtkant
// tot NAP +47,5 (3D BAG-vlakken tot 47,8, foto's: hoeken als bezems) met een
// dakkapelletje in elk zijvlak, en een achtzijdige naald (omhullende: 0,21 m
// smaller per m) tot NAP +78,3 (AHN-maximum; met kruis circa 75 m).
const TU0 = -31.45, TU1 = -22.3, TV0 = -4.5, TV1 = 4.6;
const TUC = (TU0 + TU1) / 2, TVC = (TV0 + TV1) / 2, TH = (TU1 - TU0) / 2;
const CORN = z(41.5), SKIRT = z(47.5), APEX = z(78.3), OV = 0.3;
const spireBase = ngon(TUC, TVC, 2.8);
const tower = union([
  box(TU0, TV0, B, TU1, TV1, CORN),
  hull([...at(rect(TU0, TV0, TU1, TV1), CORN - OV - 0.05), ...at(rect(TU0 - OV, TV0 - OV, TU1 + OV, TV1 + OV), CORN)]),
  hull([...at(rect(TU0 - OV, TV0 - OV, TU1 + OV, TV1 + OV), CORN), ...at(rect(TU0 - OV, TV0 - OV, TU1 + OV, TV1 + OV), CORN + 0.4)]),
  hull([...at(rect(TU0 - OV, TV0 - OV, TU1 + OV, TV1 + OV), CORN + 0.39), ...at(spireBase, SKIRT)]),
  hull([...at(spireBase, SKIRT - 0.01), [TUC, TVC, APEX]]),
]);
// Dakkapelletje (lucarne) midden in elk vlak van de overgang: 1,2 m breed,
// voorvlak 4,3 m uit het hart, van 2,0 m boven de kroonlijst (daar ligt het
// vlak van de overgang op 4,27 m) tot een goot op 4,0 m en een top op 4,8 m.
const lucarne = (dir) => {
  const [du, dv] = dir, [tu, tv] = [-dv, du];
  const p = (d, s, h) => [TUC + du * d + tu * s, TVC + dv * d + tv * s, h];
  const prof = [[-0.6, CORN + 2.0], [0.6, CORN + 2.0], [0.6, CORN + 4.0], [0, CORN + 4.8], [-0.6, CORN + 4.0]];
  return hull(prof.flatMap(([s, h]) => [p(4.3, s, h), p(2.0, s, h)]));
};
const lucarnes = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(lucarne);
// Steunberen op de twee westhoeken (BAG): naar voren v = +-3,1..4,15 tot
// u = -32,85 en opzij u = -31,25..-30,15 tot v = +-5,8; ze verjongen naar
// boven en eindigen schuin op 23,5 m (foto's).
const buttress = (p, dir, w, d0, top, d1 = 0.4) => {
  const [du, dv] = dir.map((c) => c / Math.hypot(...dir));
  const [nu, nv] = [-dv, du];
  const pt = (s, t) => [p[0] + du * s + nu * t, p[1] + dv * s + nv * t];
  const h = w / 2;
  return hull([
    ...at([pt(-0.3, -h), pt(-0.3, h), pt(d0, h), pt(d0, -h)], B),
    ...at([pt(d0, h), pt(d0, -h)], top * 0.45),
    ...at([pt(d1, h), pt(d1, -h)], top),
    ...at([pt(-0.3, -h), pt(-0.3, h)], top + d1 + 0.3),
  ]);
};
const towerButtresses = [
  buttress([TU0, 3.62], [-1, 0], 1.1, 1.4, 22.5),
  buttress([TU0, -3.6], [-1, 0], 1.1, 1.4, 22.5),
  buttress([-30.7, TV1], [0, 1], 1.1, 1.2, 22.5),
  buttress([-30.7, TV0], [0, -1], 1.1, 1.2, 22.5),
];
// Stukjes tussen toren en westgevel van de zijbeuken (BAG u -30,15..-28,5,
// v tot +-5,8), tot de goot van de zijbeuk.
const towerLinks = [box(-30.2, TV1 - 0.1, B, NAVE_U0 + 0.1, 5.8, AISLE_EAVE - 0.5), box(-30.2, -5.8, B, NAVE_U0 + 0.1, TV0 + 0.1, AISLE_EAVE - 0.5)];
// Portaalrisaliet met wimberg in de voorgevel: v -1,8..1,9, 0,75 m voor de
// toren, wanden tot 6,0 m en een spitse top tot 8,2 m (foto's).
const portal = hull([-1.8, 1.9].flatMap((v) => [[TU0 + 0.1, v, B], [TU0 - 0.75, v, B], [TU0 + 0.1, v, 6.0], [TU0 - 0.75, v, 6.0]]).concat([[TU0 + 0.1, 0.05, 8.2], [TU0 - 0.75, 0.05, 8.2]]));

// ---------- dakruiter ----------
// Op de nok bij u = 12,9 (AHN-piek NAP +43,5): vierkante voet van 2,4 m tot
// NAP +31,75 (3D BAG plat 31,6), achtkante lantaarn tot +34,6 (foto's) en een
// achtzijdige naald tot +46,0 (AHN mist de dunne top; foto's tot circa +47).
const DU = 12.9;
const dakruiter = union([
  box(DU - 1.2, -1.2, z(28.5), DU + 1.2, 1.2, z(31.75)),
  prism(ngon(DU, 0, 1.06), z(31.7), z(34.6)),
  hull([...at(ngon(DU, 0, 0.95), z(34.59)), [DU, 0, z(46.0)]]),
]);

// ---------- dakkapelletjes ----------
// Kleine dakkapellen (1,0 m breed, 1,4 m hoog) op het steile schipdak en op de
// zijbeukdaken, drie per kant (ortho en foto's; plaats geschat).
const dormer = (u, vf, sign, vin) => {
  const zr = roofZ(vf);
  const prof = [[-0.5, zr - 0.3], [0.5, zr - 0.3], [0.5, zr + 0.9], [0, zr + 1.4], [-0.5, zr + 0.9]];
  return hull(prof.flatMap(([s, h]) => [[u + s, sign * vf, h], [u + s, sign * vin, h]]));
};
const dormers = [];
for (const sign of [1, -1]) {
  for (const u of [-16.5, -2.5, 8.0]) dormers.push(dormer(u, 3.6, sign, 2.6));
  for (const u of [-19.0, -5.0, 4.5]) dormers.push(dormer(u, 8.0, sign, 6.0));
}

let solid = union([nave, aisles, choir, ...chapels, eastChapel, tower, ...towerLinks, portal, dakruiter, ...dormers]);

// ---------- gevelreliëf: blinde nissen ----------
const archProfile = (w, z0, z1) => {
  const r = w / 2;
  return [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]];
};
const nicheU = (face, out, vc, w, z0, z1, depth = 0.35) =>
  hull(archProfile(w, z0, z1).flatMap(([s, h]) => [[face + out * 0.2, vc + s, h], [face - out * depth, vc + s, h]]));
const nicheV = (face, out, uc, w, z0, z1, depth = 0.35) =>
  hull(archProfile(w, z0, z1).flatMap(([s, h]) => [[uc + s, face + out * 0.2, h], [uc + s, face - out * depth, h]]));
const nicheN = (p, n, w, z0, z1, depth = 0.35) => {
  const l = Math.hypot(...n), [nu, nv] = n.map((c) => c / l), [tu, tv] = [-nv, nu];
  return hull(archProfile(w, z0, z1).flatMap(([s, h]) => [0.2, -depth].map((d) => [p[0] + tu * s + nu * d, p[1] + tv * s + nv * d, h])));
};
const diamond = (axisU, face, out, c, zc, r = 0.8, depth = 0.3) => {
  const pts = [[0, zc - r], [r, zc], [0, zc + r], [-r, zc]];
  return hull(pts.flatMap(([s, h]) => [face + out * 0.2, face - out * depth].map((f) => (axisU ? [f, c + s, h] : [c + s, f, h]))));
};

const cuts = [];
// Toren: portaalnis in het risaliet, groot venster erboven, vier lancetten
// in het middendeel (west, noord, zuid; oost zit achter het schipdak), twee
// galmgaten en een wijzerplaat per zijde (foto's).
cuts.push(nicheU(TU0 - 0.75, -1, 0.05, 2.0, 0, 5.0, 0.9));
cuts.push(nicheU(TU0, -1, TVC, 2.6, 9.5, 16.5, 0.4));
const towerFaces = [[true, TU0, -1], [true, TU1, 1], [false, TV0, -1], [false, TV1, 1]];
for (const [axisU, face, out] of towerFaces) {
  const c = axisU ? TVC : TUC;
  const nf = (s, w, z0, z1) => (axisU ? nicheU(face, out, c + s, w, z0, z1) : nicheV(face, out, c + s, w, z0, z1));
  if (!(axisU && out > 0)) for (const s of [-2.55, -0.85, 0.85, 2.55]) cuts.push(nf(s, 0.8, 18.5, 25.8));
  for (const s of [-1.0, 1.0]) cuts.push(nf(s, 1.0, 26.8, 32.0));
  cuts.push(diamond(axisU, face, out, c, 33.6));
}
// Zijbeuken: een spitsboogvenster per travee tussen de steunberen.
const BUT = [-22.42, -15.37, -8.31, -1.26, 5.8, 12.87];
const bays = [-25.46, -18.9, -11.84, -4.79, 2.27, 9.34];
for (const u of bays) for (const [face, out] of [[AW, 1], [-AW, -1]]) cuts.push(nicheV(face, out, u, 1.9, 3.2, 9.2));
// Westgevels van de zijbeuken: een venster per kant.
for (const v of [7.6, -7.6]) cuts.push(nicheU(NAVE_U0, -1, v, 1.4, 3.0, 8.5));
// Zijkapellen: een venster in elk schuin vlak.
for (const sign of [1, -1]) {
  cuts.push(nicheN([14.2, sign * 10.7], [-0.8, sign * 1.6], 1.0, 3.0, 8.3));
  cuts.push(nicheN([18.6, sign * 10.7], [0.8, sign * 1.6], 1.0, 3.0, 8.3));
}
// Koor: een venster in elke zijmuur boven de lessenaarsdaken en een hoog
// venster in elk vlak van de sluiting (foto's).
for (const [face, out] of [[CW, 1], [-CW, -1]]) cuts.push(nicheV(face, out, 21.3, 1.6, 7.0, 13.5));
for (const k of [1, -1]) {
  const a = (k * Math.PI) / 4;
  cuts.push(nicheN([CC + CW * Math.cos(a), CW * Math.sin(a)], [Math.cos(a), Math.sin(a)], 1.8, 6.5, 13.8));
}
cuts.push(nicheU(CC + CW, 1, 0, 1.8, 6.5, 13.8));
// Achtzijdige kapel: venster in het oostvlak en de twee schuine oostvlakken.
for (const k of [0, 1, -1]) {
  const a = (k * Math.PI) / 4;
  cuts.push(nicheN([30.25 + 3.3 * Math.cos(a), 0.15 + 3.3 * Math.sin(a)], [Math.cos(a), Math.sin(a)], 0.9, 1.0, 3.6));
}
solid = solid.subtract(union(cuts));

// ---------- steunberen, portalen en aanbouwen (na de nissen) ----------
// Zijbeuken: 1,1 m breed, 1,5 m uit de muur (BAG), verjongend tot 0,4 m en
// schuin eindigend onder de goot.
const aisleButtresses = BUT.flatMap((u) => [buttress([u, AW], [0, 1], 1.08, 1.5, 9.4), buttress([u, -AW], [0, -1], 1.08, 1.5, 9.4)]);
// Diagonale hoeksteunberen op de westhoeken van de zijbeuken (BAG).
const cornerButtresses = [buttress([NAVE_U0, AW], [-1, 1], 1.07, 1.5, 9.0), buttress([NAVE_U0, -AW], [-1, -1], 1.07, 1.5, 9.0)];
// Middensteunbeer van elke zijkapel (BAG u 15,25..16,13, tot v = +-12,2).
const chapelButtresses = [buttress([15.7, CHO], [0, 1], 0.9, 1.1, 8.5), buttress([15.7, -CHO], [0, -1], 0.9, 1.1, 8.5)];
// Steunberen op de hoeken van de koorsluiting (foto's), tot 14 m.
const apseButtresses = apsePts.filter(([u]) => u > CC + 1).map(([u, v]) => {
  const a = Math.atan2(v, u - CC);
  return buttress([u, v], [Math.cos(a), Math.sin(a)], 0.8, 1.0, 14.0, 0.3);
});
solid = union([solid, ...aisleButtresses, ...cornerButtresses, ...chapelButtresses, ...apseButtresses, ...towerButtresses, ...lucarnes, ...porches, ...annexes]);

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Martinuskerk Twello",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-33.6, 0], [-29.3, 7.5], [-29.3, -7.5], [-25.5, 11.0], [-25.5, -11.0], [-12, 11.0], [-12, -11.0],
      [2.2, 11.0], [2.2, -11.0], [14.3, 11.7], [14.3, -11.7], [23, -12.4], [32.2, -4.4], [34.4, -1.0],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0285100000103551"],
    description:
      "Neogotische pseudobasiliek van G. te Riele (1887-1888) met toren van circa 75 m, dakruiter, veelhoekige zijkapellen, koor met vijfachtste sluiting en achtzijdige kapel; oorsprong midden op de schipas, X-as langs de as van de toren (west-noordwest) naar het koor (oost-zuidoost), maten uit BAG, 3D BAG en AHN, nissen, dakkapellen en dakruitertop uit foto's geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      roofKinkNapM: +(GROUND_NAP + KNIK).toFixed(2),
      aisleEaveNapM: +(GROUND_NAP + AISLE_EAVE).toFixed(2),
      choirEaveNapM: +(GROUND_NAP + CHOIR_EAVE).toFixed(2),
      towerCorniceNapM: 41.5,
      towerSpireBaseNapM: 47.5,
      towerApexNapM: 78.3,
      dakruiterApexNapM: 46.0,
      lengthM: +(33.55 - TU0 + 0.75).toFixed(2),
      widthM: 2 * AW,
      upperRoofPitchDeg: +((Math.atan(NS) * 180) / Math.PI).toFixed(1),
      aisleRoofPitchDeg: +((Math.atan(AS) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://reliwiki.nl/index.php/Twello_(Duistervoorde),_Kerklaan_16_-_Martinus",
      "https://www.archimon.nl/gelderland/voorst.html",
      "https://commons.wikimedia.org/wiki/Category:Martinuskerk,_Twello",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000103551",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE((input.readFloatLE(off) * scale) / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
