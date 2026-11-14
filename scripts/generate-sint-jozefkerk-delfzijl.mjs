// Sint-Jozefkerk (Delfzijl, Buitensingel 16): rooms-katholieke kerk uit 1924-1925 naar ontwerp
// van Clemens Hardeman, rijksmonument 516183. Late neogotische kruisbasiliek met een breed
// middenschip met lichtbeuk, smalle aangekapte zijbeuken, een transept met schilden, een
// koor met veelhoekige sluiting en een uitgebouwde westtoren van vier geledingen met
// hoeksteunberen en een ingesnoerde spits (vierkante voet met wolfseinden die overgaat in een
// achtkante naald). Naast de toren een doopkapel met tentdak (noord) en een smalle vijfhoekige
// traptoren met puntdak (zuid); voor de toren een ingangsportaal met tuitgevel. Aan het koor
// een sacristie met schilddak (zuid), een kaarsenkamer (noord) en een portaal met plat dak
// tegen het zuidtransept. Op de daken vijf dakkapelletjes met een puntdakje. Ten zuiden staat
// de pastorie (zelfde BAG-pand) met een afgeknot schilddak, een driezijdige erker in de
// voorgevel en een serre aan de achterkant; een plat tussenlid verbindt haar met de kerk.
//
// Gebouwstelsel: +u langs de nok van het schip naar het koor in het oosten, 6,76 graden ten
// zuiden van oost (langsgevels van BAG-pand 0010100000010445 en de dakvlakken in de 3D BAG);
// +v naar het noorden. Het stelsel begint in RD (257330, 594995); het model wordt aan het eind
// verschoven zodat de oorsprong in de viering ligt. z = 0 op het maaiveld NAP +1,25 m (AHN
// dtm_05m rond de kerk 1,1 tot 1,3); hoogtes hieronder in NAP. Contour uit de BAG,
// dakvlakken uit de 3D BAG (LoD2.2) en het AHN dsm_05m; toren, vensters, steunberen en
// dakkapellen geschat uit foto's (Rijksdienst voor het Cultureel Erfgoed op Wikimedia Commons).
import { Manifold, CrossSection, union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-jozefkerk-delfzijl";
const B = -0.3;
const GROUND_NAP = 1.25;
const Z = (nap) => nap - GROUND_NAP;
const AXIS_DEG = -6.76;
const ca = Math.cos((AXIS_DEG * Math.PI) / 180), sa = Math.sin((AXIS_DEG * Math.PI) / 180);
const FRAME0 = [257330, 594995];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Dakvlak dat vanaf een gootlijn door p met buitennormaal n (eenheidsvector) met helling k
// naar binnen oploopt: z = eave + k (n.p - n.x).
const eavePlane = (p, n, eave, k) => [-k * n[0], -k * n[1], eave + k * (n[0] * p[0] + n[1] * p[1])];
const offsetPoly = (poly, d) => new CrossSection([poly]).offset(d, "Miter", 4).toPolygons()[0];
// Bouwdeel met muren tot de boeiboord, een dak met overstek en een schuine kraag eronder
// (alleen voor convexe plattegronden). `clip` snijdt het overstek af op [u0, u1].
const block = ({ poly, planes, eave, k, over = 0.35, clip }) => {
  const fascia = eave - k * over - 0.2;
  const outer = offsetPoly(poly, over);
  let roof = roofed(outer, planes).trimByPlane([0, 0, 1], fascia);
  let kraag = hull([...poly.map(([u, v]) => [u, v, fascia - 1.3 * over]), ...outer.map(([u, v]) => [u, v, fascia]), ...outer.map(([u, v]) => [u, v, fascia + 0.01])]);
  if (clip) {
    const cut = (m) => m.trimByPlane([1, 0, 0], clip[0]).trimByPlane([-1, 0, 0], -clip[1]);
    roof = cut(roof);
    kraag = cut(kraag);
  }
  return union([prism(poly, B, fascia + 0.05), roof, kraag]);
};
// Steunbeer tegen een gevel: voet op p, naar buiten langs n, breedte w, uitsprong d, bovenkant
// zTop met een schuine afdekking (52 graden) naar buiten.
const buttress = (p, n, w, d, zTop) => {
  const t = [-n[1], n[0]], pts = [];
  for (const s of [-w / 2, w / 2])
    for (const [o, z0, z1] of [[-0.3, B, zTop], [d, B, zTop - 1.3 * d]]) {
      const x = p[0] + n[0] * o + t[0] * s, y = p[1] + n[1] * o + t[1] * s;
      pts.push([x, y, z0], [x, y, z1]);
    }
  return hull(pts);
};
// Getrapte steunbeer: [uitsprong, bovenkant] van onder naar boven.
const steppedButtress = (p, n, w, steps) => union(steps.map(([d, zt]) => buttress(p, n, w, d, zt)));
// Vensters als blinde nissen, lokale +y naar buiten. `niche` heeft een spitse bovenkant
// (51 graden), `flatNiche` een rechte bovenkant met een schuin plafond.
const ang = ([ox, oy]) => (Math.atan2(-ox, oy) * 180) / Math.PI;
const niche = ([x, y], out, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.25 * r], [0, z1], [-r, z1 - 1.25 * r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
const flatNiche = ([x, y], out, w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const d of [-depth, 0.1]) for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.3 * (0.1 - d)], [-r, z1 - 1.3 * (0.1 - d)]]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
// Dakkapelletje met puntdak: voorgevel op p (bovenkant dakvlak op zBase), kijkt langs n.
const dormer = (p, n, zBase, w = 1.0, h = 1.0, rh = 0.8, back = 2.2) => {
  const t = [-n[1], n[0]];
  const at = (o, s, z) => [p[0] + n[0] * o + t[0] * s, p[1] + n[1] * o + t[1] * s, z];
  const r = w / 2, R = r + 0.15;
  const body = hull([[-r, 0], [r, 0], [-r, -back], [r, -back]].flatMap(([s, o]) => [at(o, s, zBase - 1.5), at(o, s, zBase + h)]));
  const cap = hull([at(0.15, -R, zBase + h - 0.05), at(0.15, R, zBase + h - 0.05), at(-back, -R, zBase + h - 0.05), at(-back, R, zBase + h - 0.05), at(0.15, 0, zBase + h + rh), at(-back, 0, zBase + h + rh)]);
  const kraag = hull([at(0, -r, zBase + h - 0.25), at(0, r, zBase + h - 0.25), at(0.15, -R, zBase + h - 0.05), at(0.15, R, zBase + h - 0.05), at(-back, -R, zBase + h - 0.05), at(-back, R, zBase + h - 0.05)]);
  return union([body, cap, kraag]);
};

// ---------- hoofdmaten (BAG, 3D BAG, AHN) ----------
const VC = 6.1; // as van schip, toren en koor
const RIDGE = Z(13.7); // nok van schip, transept en koor
// Middenschip met lichtbeuk tussen v 1,8 en 10,4: goot NAP +8,9, 47,8 graden.
const NAVE = { u0: -4.6, v0: 1.8, v1: 10.4 };
const NK = (RIDGE - Z(8.9)) / (VC - NAVE.v0);
// Transept 6,6 m breed met schilden: goot NAP +9,3, zijvlakken 53 graden, schilden 55 graden.
const TR = { u0: 5.06, u1: 11.65, v0: -1.07, v1: 13.25 };
const TC = (TR.u0 + TR.u1) / 2;
const TK = (RIDGE - Z(9.3)) / (TC - TR.u0), TKH = 1.45;
// Koor tussen v 2,45 en 9,75 met driezijdige sluiting tot u = 18,5: goot NAP +9,1, 51 graden.
const CH = { v0: 2.45, v1: 9.75, u1: 16.95, ue: 18.5 };
const CK = (RIDGE - Z(9.1)) / (VC - CH.v0);

// ---------- schip, zijbeuken, transept en koor ----------
const parts = [];
parts.push(block({
  poly: rect(NAVE.u0, NAVE.v0, TC, NAVE.v1),
  planes: [eavePlane([0, NAVE.v0], [0, -1], Z(8.9), NK), eavePlane([0, NAVE.v1], [0, 1], Z(8.9), NK)],
  eave: Z(8.9), k: NK, clip: [NAVE.u0, TC],
}));
// Aangekapte zijbeuken van 1,85 m: goot NAP +5,9, lessenaarsdak van 29 graden tegen de lichtbeuk.
const AK = 0.553;
for (const [v0, v1, out] of [[-0.04, NAVE.v0 + 0.1, -1], [NAVE.v1 - 0.1, 12.37, 1]]) {
  const wall = out < 0 ? v0 : v1;
  parts.push(block({ poly: rect(NAVE.u0, v0, TR.u0 + 0.05, v1), planes: [eavePlane([0, wall], [0, out], Z(5.9), AK)], eave: Z(5.9), k: AK, over: 0.3, clip: [NAVE.u0, TR.u0 + 0.05] }));
}
parts.push(block({
  poly: rect(TR.u0, TR.v0, TR.u1, TR.v1),
  planes: [
    eavePlane([TR.u0, 0], [-1, 0], Z(9.3), TK), eavePlane([TR.u1, 0], [1, 0], Z(9.3), TK),
    eavePlane([0, TR.v0], [0, -1], Z(9.3), TKH), eavePlane([0, TR.v1], [0, 1], Z(9.3), TKH),
  ],
  eave: Z(9.3), k: TK,
}));
const choirPoly = [[TC, CH.v0], [CH.u1, CH.v0], [CH.ue, 4.9], [CH.ue, 7.3], [CH.u1, CH.v1], [TC, CH.v1]];
const choirPlanes = [];
for (let i = 0; i < choirPoly.length - 1; i++) {
  const [p, q] = [choirPoly[i], choirPoly[(i + 1) % choirPoly.length]];
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
  choirPlanes.push(eavePlane(p, [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], Z(9.1), CK));
}
parts.push(block({ poly: choirPoly, planes: choirPlanes, eave: Z(9.1), k: CK, clip: [TC, 30] }));

// ---------- westtoren ----------
// Romp 4,66 x 4,4 m tot NAP +19,0, ingesnoerde spits: vierkante voet met 0,3 m overstek en
// wolfseinden van 63 graden tot NAP +21,3, daarboven een achtkante naald tot NAP +31,0
// (AHN-piek 30,6 op een cel van 0,5 m; 3D BAG-vlak van de voet 64 graden).
const TW = { u0: -9.16, u1: -4.5, v0: 3.9, v1: 8.3 }, TCU = -6.88;
const T_TOP = Z(19.0), T_KINK = Z(21.3), T_TIP = Z(31.0), SPH = 2.5, OCT = 1.35;
const square = (h, z) => [[TCU - h, VC - h, z], [TCU + h, VC - h, z], [TCU + h, VC + h, z], [TCU - h, VC + h, z]];
const octagon = (z) => circle([TCU, VC], OCT / Math.cos(Math.PI / 8), 8, Math.PI / 8).map(([u, v]) => [u, v, z]);
const tower = [
  prism(rect(TW.u0, TW.v0, TW.u1, TW.v1), B, T_TOP - 0.3),
  hull([...rect(TW.u0, TW.v0, TW.u1, TW.v1).map(([u, v]) => [u, v, T_TOP - 0.75]), ...square(SPH, T_TOP - 0.3)]),
  prism(rect(TCU - SPH, VC - SPH, TCU + SPH, VC + SPH), T_TOP - 0.31, T_TOP),
  hull([...square(SPH, T_TOP - 0.01), ...octagon(T_KINK)]),
  hull([...octagon(T_KINK - 0.01), [TCU, VC, T_TIP]]),
];
// Hoeksteunberen op de westhoeken (naar het westen en opzij), getrapt tot NAP +15,8.
const TB = [[0.75, Z(6.0)], [0.55, Z(11.0)], [0.35, Z(15.8)]];
for (const [v, side] of [[TW.v0, -1], [TW.v1, 1]]) {
  tower.push(steppedButtress([TW.u0, v - side * 0.4], [-1, 0], 0.8, TB));
  tower.push(steppedButtress([TW.u0 + 0.4, v], [0, side], 0.8, TB));
}
// Ingangsportaal met tuitgevel voor de westgevel: 2,7 m breed, 0,65 m diep, top NAP +6,4.
const PORT = { u0: TW.u0 - 0.65, u1: TW.u0 + 0.1, v0: VC - 1.35, v1: VC + 1.35 };
tower.push(roofed(rect(PORT.u0, PORT.v0, PORT.u1, PORT.v1), [eavePlane([0, PORT.v0], [0, -1], Z(4.9), 1.1), eavePlane([0, PORT.v1], [0, 1], Z(4.9), 1.1)]));
// Doopkapel ten noorden van de toren: goot NAP +4,5, tentdak tot NAP +7,2.
const DK = { u0: -7.37, u1: -4.55, v0: TW.v1 - 0.05, v1: 11.91 };
const DKC = [(DK.u0 + DK.u1) / 2, (DK.v0 + DK.v1) / 2];
{
  const poly = rect(DK.u0, DK.v0, DK.u1, DK.v1), over = 0.3, fascia = Z(4.5) - 0.25, outer = offsetPoly(poly, over);
  tower.push(prism(poly, B, fascia + 0.05));
  tower.push(hull([...outer.map(([u, v]) => [u, v, fascia]), [DKC[0], DKC[1], Z(7.2)]]));
  tower.push(hull([...poly.map(([u, v]) => [u, v, fascia - 1.3 * over]), ...outer.map(([u, v]) => [u, v, fascia + 0.01])]));
}
// Vijfzijdige traptoren tegen de zuidkant van de toren: muren tot NAP +11,0, puntdak tot NAP +13,2.
{
  const poly = [[-7.48, TW.v0 + 0.05], [-7.48, 3.1], [-6.85, 2.4], [-6.05, 2.4], [-5.42, 3.1], [-5.42, TW.v0 + 0.05]];
  const outer = offsetPoly(poly, 0.15), top = Z(11.0);
  tower.push(prism(poly, B, top));
  tower.push(hull([...outer.map(([u, v]) => [u, v, top]), [-6.45, 3.3, Z(13.2)], [-6.45, TW.v0 + 0.05, Z(13.2)]]));
  tower.push(hull([...poly.map(([u, v]) => [u, v, top - 0.2]), ...outer.map(([u, v]) => [u, v, top + 0.01])]));
}

// ---------- aanbouwen bij het koor ----------
// Sacristie: schilddak met de nok noord-zuid op NAP +7,24, goot NAP +4,5.
const SAC = { u0: 11.73, u1: 15.91, v0: -3.21, v1: CH.v0 + 0.2 };
const SK = (Z(7.24) - Z(4.5)) / ((SAC.u1 - SAC.u0) / 2);
parts.push(block({
  poly: rect(SAC.u0, SAC.v0, SAC.u1, SAC.v1),
  planes: [eavePlane([SAC.u0, 0], [-1, 0], Z(4.5), SK), eavePlane([SAC.u1, 0], [1, 0], Z(4.5), SK), eavePlane([0, SAC.v0], [0, -1], Z(4.5), 1.25)],
  eave: Z(4.5), k: SK, over: 0.3,
}));
parts.push(prism(rect(12.0, -2.6, 12.9, -1.7), Z(4.0), Z(7.6))); // schoorsteen
// Portaal met plat dak tegen het zuidtransept.
parts.push(prism(rect(10.16, -3.03, SAC.u0 + 0.05, TR.v0 + 0.05), B, Z(4.75)));
// Kaarsenkamer tegen de noordkant van het koor: schilddak, goot NAP +5,0.
const KK = { u0: 11.97, u1: 14.64, v0: CH.v1 - 0.2, v1: 12.02 };
parts.push(block({
  poly: rect(KK.u0, KK.v0, KK.u1, KK.v1),
  planes: [eavePlane([KK.u0, 0], [-1, 0], Z(5.0), 1.0), eavePlane([KK.u1, 0], [1, 0], Z(5.0), 1.0), eavePlane([0, KK.v1], [0, 1], Z(5.0), 1.0)],
  eave: Z(5.0), k: 1.0, over: 0.25,
}));

// ---------- dakkapelletjes ----------
const roofZ = (planes, u, v) => Math.min(...planes.map(([a, b, c]) => a * u + b * v + c));
const naveS = eavePlane([0, NAVE.v0], [0, -1], Z(8.9), NK), naveN = eavePlane([0, NAVE.v1], [0, 1], Z(8.9), NK);
parts.push(dormer([-0.8, 3.0], [0, -1], roofZ([naveS], 0, 3.0)));
parts.push(dormer([-0.6, 9.2], [0, 1], roofZ([naveN], 0, 9.2)));
parts.push(dormer([TC, 12.0], [0, 1], Z(9.3) + TKH * (TR.v1 - 12.0)));
parts.push(dormer([TC, 0.2], [0, -1], Z(9.3) + TKH * (0.2 - TR.v0)));
parts.push(dormer([16.6, VC], [1, 0], Z(9.1) + CK * (CH.ue - 16.6)));
parts.push(dormer([14.75, -0.6], [1, 0], Z(4.5) + SK * (SAC.u1 - 14.75), 0.9, 0.8, 0.7, 1.4));

// ---------- steunberen ----------
for (const u of [NAVE.u0 + 0.4, -1.45, 1.75]) {
  parts.push(buttress([u, -0.04], [0, -1], 0.6, 0.55, Z(5.2)));
  parts.push(buttress([u, 12.37], [0, 1], 0.6, 0.55, Z(5.2)));
}
for (const u of [TR.u0 + 0.35, TR.u1 - 0.35]) {
  parts.push(buttress([u, TR.v0], [0, -1], 0.6, 0.6, Z(7.6)));
  parts.push(buttress([u, TR.v1], [0, 1], 0.6, 0.6, Z(7.6)));
}
const unit = ([a, b]) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
for (const [p, n] of [
  [[CH.u1, CH.v0], unit([0.3, -1])], [[CH.ue, 4.9], unit([1, -0.6])], [[CH.ue, 7.3], unit([1, 0.6])], [[CH.u1, CH.v1], unit([0.3, 1])], [[15.0, CH.v1], [0, 1]],
]) parts.push(buttress(p, n, 0.6, 0.6, Z(8.0)));

// ---------- vensters en deuren als nissen ----------
const cuts = [];
for (const u of [-3.0, 0.2, 3.4]) {
  cuts.push(niche([u, NAVE.v0], [0, -1], 0.7, Z(7.05), Z(8.2), 0.3)); // lichtbeuk
  cuts.push(niche([u, NAVE.v1], [0, 1], 0.7, Z(7.05), Z(8.2), 0.3));
  cuts.push(niche([u, 12.37], [0, 1], 0.8, Z(2.6), Z(5.0))); // noordbeuk
}
cuts.push(niche([3.4, -0.04], [0, -1], 0.8, Z(2.6), Z(5.0))); // zuidbeuk naast het tussenlid
cuts.push(niche([TC, TR.v0], [0, -1], 2.0, Z(4.2), Z(8.4))); // transeptvensters
cuts.push(niche([TC, TR.v1], [0, 1], 2.0, Z(3.2), Z(8.4)));
for (const [p, n] of [[[(CH.u1 + CH.ue) / 2, (CH.v0 + 4.9) / 2], unit([2.4, -1.55])], [[CH.ue, VC], [1, 0]], [[(CH.u1 + CH.ue) / 2, (CH.v1 + 7.3) / 2], unit([2.45, 1.55])], [[15.9, CH.v1], [0, 1]]])
  cuts.push(niche(p, n, 1.0, Z(3.6), Z(8.3)));
// Toren: deur in het portaal, groot venster, drie lancetten, galmgaten aan vier kanten.
cuts.push(niche([PORT.u0, VC], [-1, 0], 1.7, Z(1.25), Z(4.3)));
cuts.push(niche([TW.u0, VC], [-1, 0], 1.6, Z(6.9), Z(10.5)));
for (const d of [-1.0, 0, 1.0]) {
  cuts.push(niche([TW.u0, VC + d], [-1, 0], 0.6, Z(11.5), Z(13.5), 0.3));
  for (const [p, n] of [[[TW.u0, VC + d], [-1, 0]], [[TCU + d, TW.v0], [0, -1]], [[TCU + d, TW.v1], [0, 1]], [[TW.u1 + 0.1, VC + d], [1, 0]]])
    cuts.push(niche(p, n, 0.6, Z(14.2), Z(17.6), 0.3));
}
cuts.push(niche([DK.u0, DKC[1]], [-1, 0], 0.6, Z(2.2), Z(3.9), 0.3)); // doopkapel
cuts.push(niche([DKC[0], DK.v1], [0, 1], 0.6, Z(2.2), Z(3.9), 0.3));
const church = union([...parts, ...tower]).subtract(union(cuts));

// ---------- pastorie ----------
// Afgeknot schilddak van 48 graden, goot NAP +8,7, plat dak op NAP +11,5; vier schoorstenen,
// een dakkapel in het westvlak, een driezijdige erker in de voorgevel, een serre met plat dak
// aan de zuidkant en een plat tussenlid naar de zuidbeuk van de kerk.
const PA = { u0: -8.4, u1: 3.01, v0: -17.1, v1: -6.2 }, PK = 1.1;
const pastPlanes = [
  eavePlane([PA.u0, 0], [-1, 0], Z(8.7), PK), eavePlane([PA.u1, 0], [1, 0], Z(8.7), PK),
  eavePlane([0, PA.v0], [0, -1], Z(8.7), PK), eavePlane([0, PA.v1], [0, 1], Z(8.7), PK), [0, 0, Z(11.5)],
];
const past = [block({ poly: rect(PA.u0, PA.v0, PA.u1, PA.v1), planes: pastPlanes, eave: Z(8.7), k: PK, over: 0.4 })];
for (const [u, v] of [[-5.3, -9.0], [-0.3, -9.0], [-5.3, -14.0], [-0.3, -14.0]]) past.push(prism(rect(u - 0.45, v - 0.45, u + 0.45, v + 0.45), Z(11.0), Z(12.7)));
past.push(dormer([PA.u0 + 0.9, -11.65], [-1, 0], roofZ(pastPlanes, PA.u0 + 0.9, -11.65), 2.0, 1.3, 0.9, 1.6));
{
  const bay = [[PA.u0 + 0.1, -12.47], [-9.3, -13.58], [-9.3, -15.54], [PA.u0 + 0.1, -16.33]];
  const planes = [];
  for (let i = 0; i < bay.length - 1; i++) {
    const [p, q] = [bay[i], bay[i + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    planes.push(eavePlane(p, [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], Z(4.4), 1.0));
  }
  past.push(block({ poly: bay, planes, eave: Z(4.4), k: 1.0, over: 0.2 }));
}
past.push(prism(rect(-2.74, -20.81, 2.09, PA.v0 + 0.05), B, Z(5.0))); // serre
past.push(prism(rect(NAVE.u0, PA.v1 - 0.05, 2.75, 0.0), B, Z(4.76))); // tussenlid
const pastCuts = [];
for (const v of [-7.6, -9.6, -13.7, -15.7]) pastCuts.push(flatNiche([PA.u0, v], [-1, 0], 1.0, Z(5.3), Z(7.5)));
for (const v of [-7.6, -9.6]) pastCuts.push(flatNiche([PA.u0, v], [-1, 0], 1.0, Z(2.0), Z(4.2)));
pastCuts.push(flatNiche([PA.u0, -11.0], [-1, 0], 1.2, Z(1.4), Z(4.0))); // voordeur
for (const v of [-8.0, -10.5, -13.0, -15.5]) for (const [z0, z1] of [[Z(2.0), Z(4.2)], [Z(5.3), Z(7.5)]]) pastCuts.push(flatNiche([PA.u1, v], [1, 0], 1.0, z0, z1));
for (const u of [-6.6, -3.6]) for (const [z0, z1] of [[Z(2.0), Z(4.2)], [Z(5.3), Z(7.5)]]) pastCuts.push(flatNiche([u, PA.v0], [0, -1], 1.0, z0, z1));
for (const u of [-0.6, 1.8]) pastCuts.push(flatNiche([u, PA.v0], [0, -1], 1.0, Z(5.3), Z(7.5)));
for (const u of [-6.6, -2.6, 1.2]) pastCuts.push(flatNiche([u, PA.v1], [0, 1], 1.0, Z(5.3), Z(7.5)));
pastCuts.push(flatNiche([-7.05, PA.v1], [0, 1], 1.0, Z(2.0), Z(4.2)));
for (const v of [-13.9, -15.2]) pastCuts.push(flatNiche([-9.3, v], [-1, 0], 0.9, Z(2.0), Z(4.0))); // erker
const pastorie = union(past).subtract(union(pastCuts));

let solid = union([church, pastorie]);

// Naar het modelstelsel: oorsprong in de viering.
const CENTER = [TC, VC];
const ORIGIN = [+(FRAME0[0] + CENTER[0] * ca - CENTER[1] * sa).toFixed(2), +(FRAME0[1] + CENTER[0] * sa + CENTER[1] * ca).toFixed(2)];
const X_AXIS = [+ca.toFixed(6), +sa.toFixed(6)];
solid = solid.translate([-CENTER[0], -CENTER[1], 0]);
if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,6-0,9 m buiten de gevels: voor het torenportaal, langs de noordbeuk, voor
// beide transepten, achter het koor, bij sacristie en portaal, en rond de pastorie.
const groundSamplePoints = [
  [-10.6, VC], [-6.0, 12.7], [0.0, 13.1], [TC, 14.0], [13.3, 12.8], [19.3, VC],
  [16.7, -1.0], [11.0, -3.8], [3.8, -10.0], [0.0, -21.6], [-5.0, -17.9], [-9.2, -9.0],
].map(([u, v]) => [+(u - CENTER[0]).toFixed(2), +(v - CENTER[1]).toFixed(2)]);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Jozefkerk Delfzijl",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0010100000010445"],
    description:
      "Neogotische kruisbasiliek uit 1924-1925 (C. Hardeman) met lichtbeuk, smalle zijbeuken, transept met schilden, veelhoekig koor, westtoren met ingesnoerde spits, doopkapel, traptoren, sacristie en de aangebouwde pastorie; oorsprong in de viering, +X langs de nok naar het koor (6,76 graden ten zuiden van oost).",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveNapM: 8.9,
      naveRidgeNapM: 13.7,
      aisleEaveNapM: 5.9,
      transeptEaveNapM: 9.3,
      choirEaveNapM: 9.1,
      towerTopNapM: 19.0,
      spireKinkNapM: 21.3,
      spireTipNapM: 31.0,
      pastorieEaveNapM: 8.7,
      pastorieFlatNapM: 11.5,
      churchLengthM: +(CH.ue - PORT.u0).toFixed(2),
      transeptLengthM: +(TR.v1 - TR.v0).toFixed(2),
      roofPitchDeg: 47.8,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000010445",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://reliwiki.nl/index.php/Delfzijl,_Buitensingel_16_-_Sint-Jozefkerk",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/516183",
      "https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk,_Delfzijl",
      "https://www.openstreetmap.org/way/48354899",
    ],
  },
});

// STL op 1:1000 en 1:100 uit dezelfde mesh.
const i = process.argv.indexOf("--out"),
  root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"),
  dir = path.join(root, slug),
  input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)),
  n = input.readUInt32LE(80);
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
