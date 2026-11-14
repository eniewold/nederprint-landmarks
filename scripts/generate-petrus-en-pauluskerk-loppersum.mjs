// Petrus en Pauluskerk in Loppersum (rijksmonument 26265). Bakstenen kruiskerk op de wierde,
// gebouwd van de 13de tot de 16de eeuw: een schip met aan de zuidkant een smalle zijbeuk
// (1520-1530) onder een doorlopend lessenaarsdak, een zuidelijke dwarsarm (13de eeuw) en een
// zuidkapel (1480-1493) elk met een eigen dwars zadeldak en topgevel, aan de noordkant de
// noorddwarsarm en de Mariakapel (1480-1493) onder één langsdak met een schild aan de westkant en
// een driezijdige sluiting, het laatgotische koor met een vijfzijdige sluiting (vijf vlakken van
// een tienhoek) onder een schilddak, en de massieve zadeldaktoren (tweede helft 14de eeuw,
// verbouwd 1610) met topgevels naar west en oost.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 11,3 graden ten noorden van
// oost (nok van schip en toren in het AHN, westgevel van de toren in de BAG), +Y (v) naar het
// noorden; de toren ligt op -X, het koor op +X. z = 0 op NAP +2,6 m, het maaiveld langs de
// langsgevels op de wierde (AHN dtm_05m); naar oost en west loopt het af tot NAP +2,4 m, de vlakke
// modelvoet ligt op -0,7 m.
//
// Contour uit de BAG (pand 0024100000145981), dakvlakken en hoogtes uit AHN dsm_05m (vlakfit per
// dakvlak) en de 3D BAG (LoD2.2); vensters, deuren, nissen en steunberen uit de BAG-contour en
// foto's op Wikimedia Commons (RCE en eigen opnames).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "petrus-en-pauluskerk-loppersum";
const B = -0.7;
const GROUND_NAP = 2.6;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden tussen de langsgevels van het schip, ter hoogte van de westgevel van de dwarsarmen.
const ORIGIN = [245650.39, 594808.04];
const AXIS_DEG = 11.3;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 60) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
const dirv = (deg) => [Math.cos(rad(deg)), Math.sin(rad(deg))];

// Lijnen n·p = d van een convexe veelhoek (tegen de klok in) en de veelhoek van die lijnen,
// elk verschoven met offsets[i] (voor oversteken).
const edges = (poly) => poly.map(([x0, y0], i) => {
  const [x1, y1] = poly[(i + 1) % poly.length];
  const l = Math.hypot(x1 - x0, y1 - y0), n = [(y1 - y0) / l, -(x1 - x0) / l];
  return { n, d: n[0] * x0 + n[1] * y0, mid: [(x0 + x1) / 2, (y0 + y1) / 2], len: l };
});
const offsetPoly = (poly, offsets) => {
  const E = edges(poly).map((e, i) => ({ ...e, d: e.d + offsets[i] }));
  return E.map((e, i) => {
    const f = E[(i + E.length - 1) % E.length];
    const det = f.n[0] * e.n[1] - f.n[1] * e.n[0];
    return [(f.d * e.n[1] - e.d * f.n[1]) / det, (f.n[0] * e.d - e.n[0] * f.d) / det];
  });
};
// Dakvlak door de gootlijn van ribbe {n, d} op hoogte `eave` en door het punt `apex` [u, v, z].
const hipPlane = ({ n, d }, eave, apex) => {
  const k = (apex[2] - eave) / (d - (n[0] * apex[0] + n[1] * apex[1]));
  return [-k * n[0], -k * n[1], eave + k * d];
};
// Bouwdeel: muren onder de dakvlakken plus een overstek van `over` m langs de ribben met
// offsets[i] > 0, afgesneden op `fascia` en gedragen door een kraag van 45 graden.
const wing = (poly, planes, offsets, fascia) => {
  const ext = offsetPoly(poly, offsets);
  const over = Math.max(...offsets);
  const walls = roofed(poly, planes);
  const roof = roofed(ext, planes).trimByPlane([0, 0, 1], fascia);
  const kraag = hull([...ring(poly, fascia - over), ...ring(ext, fascia + 0.01)]);
  return union([walls, roof, kraag]);
};

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Steunbeer: breedte w, `d` m uit de gevel, tot hoogte h aan de muur, bovenkant onder 45 graden.
const buttress = ([x, y], [ox, oy], w, d, h) => {
  const r = w / 2, pts = [];
  for (const a of [-r, r]) {
    pts.push([a, -0.3, B], [a, -0.3, h], [a, d, B], [a, d, Math.max(0.4, h - d)]);
  }
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const S = [0, -1], N = [0, 1], E = [1, 0], W = [-1, 0];
const OVER = 0.3;

// ---------- schip en koor ----------
// Schip en koor 11,5 m breed (BAG), van de toren (u = -18,0) tot de koorsluiting. Nok NAP +24,2 m
// over de hele lengte; AHN-vlakfit: zuidvlak 1,63 en noordvlak 1,70 m per m (58,5 en 59,5
// graden), goten op NAP +14,83 (zuid) en +14,4 m (noord), zoals in de 3D BAG. Koorsluiting: vijf
// vlakken van een tienhoek rond (21,8; 0) met de muren op 5,75 m (BAG: hoekpunten op 25,4/-4,9 en
// 27,5/-1,9, oostvlak op u = 27,5). Het schilddak erboven loopt uit het DSM-vlak (1,51 m per m)
// naar een top op u = 21,5.
const HV = 5.75;
const TOWER_E = -18.0;
const RIDGE = nap(24.2);
const KS = 1.63, KN = 1.70;
const EAVE_S = RIDGE - KS * HV, EAVE_N = RIDGE - KN * HV;
const A0 = 21.8;
// Hoekpunten van de sluiting: tussen de vlaknormalen 90/72 graden (op de muurlijn) en 72/36 en
// 36/0 graden.
const apse = [-81, -54, -18, 18, 54, 81].map((deg) => {
  const R = HV / Math.cos(rad(Math.abs(deg) === 81 ? 9 : 18));
  return [A0 + R * Math.cos(rad(deg)), R * Math.sin(rad(deg))];
});
const mainPoly = [[TOWER_E, -HV], ...apse, [TOWER_E, HV]];
const mEdges = edges(mainPoly);
const APEX = [21.5, 0, RIDGE];
const mainPlanes = mEdges.map((e, i) => {
  if (i === mEdges.length - 1) return null; // tegen de toren
  if (Math.abs(e.n[1]) > 0.999) return e.n[1] < 0 ? [0, KS, RIDGE] : [0, -KN, RIDGE];
  const eave = (EAVE_S + EAVE_N) / 2 + ((EAVE_N - EAVE_S) / 2) * e.n[1];
  return hipPlane(e, eave, APEX);
}).filter(Boolean);
const mOffsets = mEdges.map((_, i) => (i === mEdges.length - 1 ? 0 : OVER));
const mExt = offsetPoly(mainPoly, mOffsets);
const FASCIA_S = EAVE_S - KS * OVER - 0.25, FASCIA_N = EAVE_N - KN * OVER - 0.25;
const mainWalls = roofed(mainPoly, mainPlanes);
const roofHalf = (fascia, side) => roofed(mExt, mainPlanes).trimByPlane([0, 0, 1], fascia).trimByPlane([0, side, 0], 0);
const kraagHalf = (fascia, side) => hull([...ring(mainPoly, fascia - OVER), ...ring(mExt, fascia + 0.01)]).trimByPlane([0, side, 0], 0);
const main = union([mainWalls, roofHalf(FASCIA_S, -1), roofHalf(FASCIA_N, 1), kraagHalf(FASCIA_S, -1), kraagHalf(FASCIA_N, 1)]);

// ---------- zuidbeuk (1520-1530) ----------
// Smalle zijbeuk tot v = -9,7 (BAG), van de toren tot de zuiddwarsarm. AHN-vlakfit: lessenaarsdak
// z = 22,58 + 1,248 v (NAP), dat bij v = -4,4 het dakvlak van het schip snijdt; goot NAP +10,47 m.
const AISLE_V = -9.7;
const aislePlane = [0, 1.248, nap(22.58)];
const AISLE_EAVE = aislePlane[2] + aislePlane[1] * AISLE_V;
const aisle = wing(rect(-18.8, AISLE_V, -1.0, -4.0), [aislePlane, [0, KS, RIDGE]], [OVER, 0, 0, 0], AISLE_EAVE - 1.248 * OVER - 0.25);

// ---------- zuiddwarsarm (13de eeuw) en zuidkapel (1480-1493) ----------
// Beide tot v = -12,3 (BAG) met een dwars zadeldak en een topgevel naar het zuiden. AHN-vlakfit:
// dwarsarm u -1,0..9,55, vlakken 1,392 en 1,370 m per m, nok NAP +18,82 m op u = 4,05;
// zuidkapel u 9,55..17,9, vlakken 1,577 en 1,863 m per m, nok NAP +18,72 m op u = 13,85.
const SV = -12.3;
const trPlanes = [[1.392, 0, nap(13.18)], [-1.37, 0, nap(24.37)]];
const transept = wing(rect(-1.0, SV, 9.55, -3.0), trPlanes, [0, 0, 0, OVER], nap(13.18 - 1.392 * 1.0) - 1.392 * OVER - 0.25);
const chPlanes = [[1.577, 0, nap(-3.12)], [-1.863, 0, nap(44.52)]];
const chapelS = wing(rect(9.55, SV, 17.9, -3.0), chPlanes, [0, OVER, 0, 0], nap(44.52 - 1.863 * 17.9) - 1.863 * OVER - 0.25);

// ---------- noorddwarsarm en Mariakapel (1480-1493) ----------
// Eén langsdak van u = -0,75 tot de driezijdige sluiting op u = 25,3, noordmuur op v = 12,3
// (BAG). AHN: nok NAP +17,3 m op v = 8,5, noordvlak 1,6 en zuidvlak 1,85 m per m, schild aan de
// westkant z = 13,05 + 1,496 u (NAP), schilden van de sluiting naar een top op u = 22,0.
const NV = 12.3;
const NR = nap(17.3), NRV = 8.5;
const nC = 22.0, nHalf = (NV - HV) / 2, nMid = (NV + HV) / 2, nT = nHalf * Math.tan(rad(22.5));
const northPoly = [[-0.75, 5.5], [nC + nT - (HV - 5.5), 5.5], [nC + nHalf, nMid - nT], [nC + nHalf, nMid + nT], [nC + nT, NV], [-0.75, NV]];
const nEdges = edges(northPoly);
const N_EAVE_N = NR - 1.6 * (NV - NRV), N_EAVE_S = NR - 1.85 * (NRV - HV);
const northPlanes = [
  [0, -1.6, NR + 1.6 * NRV],
  [0, 1.85, NR - 1.85 * NRV],
  [1.496, 0, nap(13.05)],
  hipPlane(nEdges[1], N_EAVE_S, [nC, NRV, NR]),
  hipPlane(nEdges[2], (N_EAVE_N + N_EAVE_S) / 2, [nC, NRV, NR]),
  hipPlane(nEdges[3], N_EAVE_N, [nC, NRV, NR]),
];
const northWing = wing(northPoly, northPlanes, [0, OVER, OVER, OVER, OVER, OVER], N_EAVE_N - 1.6 * OVER - 0.25);

// ---------- toren (tweede helft 14de eeuw, verbouwd 1610) ----------
// 9,8 bij 11,6 m (BAG), zadeldak met de nok langs de as en topgevels naar west en oost. AHN-vlakfit:
// dakvlakken 1,91 en 1,88 m per m (62 graden), nok NAP +41,5 m, goten op NAP +30,5 m.
const TW = -27.8, TH = 5.8, TK = 1.9, TRIDGE = nap(41.5);
const TEAVE = TRIDGE - TK * TH;
const TCU = (TW + TOWER_E) / 2;
const tPlanes = [[0, TK, TRIDGE], [0, -TK, TRIDGE]];
let tower = wing(rect(TW, -TH, TOWER_E, TH), tPlanes, [OVER, 0, OVER, 0], TEAVE - TK * OVER - 0.25);
// Dakkapel op het zuidelijke dakvlak, aan de westkant (foto's).
{
  const u0 = -24.6, u1 = -23.1, vf = -4.6, vb = -2.4;
  const zt = TRIDGE - TK * Math.abs(vf) + 1.2, zr = zt + 0.75;
  tower = union([tower, hull([...ring(rect(u0, vf, u1, vb), zt - 2.5), ...ring(rect(u0, vf, u1, vb), zt), [u0 + 0.75, vf, zr], [u0 + 0.75, vb, zr]])]);
}
const tc = [];
// Westgevel: ingang, venster en galmgat, en een hoge spitsboognis in de topgevel.
tc.push(niche([TW, 0], W, 1.8, 0, 3.8, 0.45));
tc.push(niche([TW, 0], W, 1.2, 8.0, 11.0));
tc.push(niche([TW, 0], W, 2.6, 19.5, 25.5, 0.45));
tc.push(niche([TW, 0], W, 4.4, TEAVE + 0.4, TEAVE + 7.4, 0.4));
// Oostgevel boven het schipdak: galmgat met uurwerk en de nis in de topgevel.
tc.push(niche([TOWER_E, 0], E, 2.4, 21.0, 26.0, 0.45));
tc.push(niche([TOWER_E, 0], E, 4.4, TEAVE + 0.4, TEAVE + 7.4, 0.4));
// Zuid- en noordgevel: galmgat met uurwerk onder de goot en een klein venster.
for (const o of [S, N]) {
  tc.push(niche([TCU, o[1] * TH], o, 2.6, 19.5, 25.5, 0.45));
  tc.push(niche([TCU, o[1] * TH], o, 1.0, 10.0, 13.0));
}
tower = tower.subtract(union(tc));

// ---------- steunberen ----------
const parts = [];
for (const u of [-12.55, -6.55]) parts.push(buttress([u, AISLE_V], S, 0.9, 1.0, 5.0));
const D1 = [-Math.SQRT1_2, -Math.SQRT1_2];
parts.push(buttress([-18.8, AISLE_V], D1, 1.0, 1.0, 4.5));
parts.push(buttress([-1.0, SV], D1, 1.0, 1.3, 6.5));
parts.push(buttress([9.3, SV], S, 1.4, 1.3, 7.0));
parts.push(buttress([13.55, SV], S, 0.9, 0.9, 6.5));
parts.push(buttress([17.9, SV], [Math.SQRT1_2, -Math.SQRT1_2], 0.9, 0.9, 6.5));
// Koor: steunberen met een versnijding halverwege (foto's).
parts.push(buttress([21.75, -HV], S, 1.1, 1.5, 5.0), buttress([21.75, -HV], S, 1.1, 0.9, 10.0));
for (const deg of [-54, -18, 18, 54]) {
  const R = HV / Math.cos(rad(18)), p = [A0 + R * Math.cos(rad(deg)), R * Math.sin(rad(deg))];
  parts.push(buttress(p, dirv(deg), 0.9, 1.2, 5.0), buttress(p, dirv(deg), 0.9, 0.7, 10.0));
}
parts.push(buttress([6.25, NV], N, 1.5, 2.6, 2.6));
parts.push(buttress([9.65, NV], N, 1.5, 2.1, 2.6));
for (const u of [13.4, 17.55]) parts.push(buttress([u, NV], N, 0.9, 1.4, 5.0));
parts.push(buttress([-0.75, NV], [-Math.SQRT1_2, Math.SQRT1_2], 1.0, 1.0, 4.0));
parts.push(buttress(northPoly[2], dirv(-22.5), 0.9, 1.0, 6.0));
parts.push(buttress(northPoly[3], dirv(22.5), 0.9, 1.0, 6.0));

let church = union([main, aisle, transept, chapelS, northWing, ...parts]);

// ---------- gevelindeling (nissen 0,35-0,45 m diep) ----------
const cuts = [];
// Noordmuur van het schip: hoge, smalle vensters.
for (const u of [-15.5, -11.5, -7.5, -3.5]) cuts.push(niche([u, HV], N, 1.1, 6.0, 9.6));
// Zuidbeuk: ingang naast de toren en drie spitsboogvensters tussen de steunberen.
cuts.push(niche([-17.3, AISLE_V], S, 1.4, 0, 3.0, 0.45));
for (const u of [-15.3, -9.55, -3.55]) cuts.push(niche([u, AISLE_V], S, 1.4, 1.8, 5.8));
// Zuiddwarsarm: rondboogingang met een venster erboven, een spitsboogvenster rechts en drie
// blinde nissen in de topgevel.
cuts.push(niche([2.3, SV], S, 1.6, 0, 3.4, 0.45));
cuts.push(niche([2.3, SV], S, 1.2, 4.6, 8.0));
cuts.push(niche([6.4, SV], S, 1.4, 3.4, 8.2));
cuts.push(niche([4.05, SV], S, 1.0, 9.4, 14.2));
for (const u of [2.1, 6.0]) cuts.push(niche([u, SV], S, 1.0, 9.4, 12.2));
// Zuidkapel: twee grote spitsboogvensters, drie nissen in de topgevel, een venster in de oostmuur.
for (const u of [11.3, 15.8]) cuts.push(niche([u, SV], S, 2.2, 3.0, 9.6, 0.4));
cuts.push(niche([13.85, SV], S, 1.0, 10.6, 14.2));
for (const u of [12.3, 15.3]) cuts.push(niche([u, SV], S, 0.9, 10.6, 12.6));
cuts.push(niche([17.9, -9.0], E, 1.6, 3.6, 7.6));
// Koor: venster in het rechte deel en in elk vlak van de sluiting.
cuts.push(niche([19.6, -HV], S, 1.6, 5.0, 10.4));
for (let i = 1; i <= 5; i++) cuts.push(niche(mEdges[i].mid, mEdges[i].n, mEdges[i].len > 3 ? 2.0 : 1.3, i === 5 ? 6.0 : 4.4, 10.4, 0.4));
// Noorddwarsarm en Mariakapel: spitsboogvensters tussen de steunberen en in de sluiting.
for (const u of [2.4, 11.7, 15.5, 20.3]) cuts.push(niche([u, NV], N, 1.6, 2.6, 7.0));
cuts.push(niche([8.0, NV], N, 1.0, 3.0, 7.0));
for (const i of [2, 3]) cuts.push(niche(nEdges[i].mid, nEdges[i].n, 1.3, 2.4, 7.0));
church = church.subtract(union(cuts));

const solid = union([church, tower]);
{
  const comps = solid.decompose();
  if (comps.length !== 1) throw new Error(`${comps.length} delen`);
  if (solid.genus() !== 0) console.warn(`genus ${solid.genus()}`);
}

// Maaiveldpunten 0,7 m buiten de gevels: langs de zuidbeuk, de zuidarm en de zuidkapel, langs de
// noordmuur van schip en Mariakapel, en voor de toren en de koorsluiting.
const groundSamplePoints = [
  [-15, -10.4], [-9.5, -10.4], [-3.5, -10.4], [4, -13.0], [13.5, -13.0],
  [-15, 6.45], [-8, 6.45], [3, 13.0], [12, 13.0], [20, 13.0],
  [-28.5, 0], [28.3, 0],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Petrus en Pauluskerk Loppersum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0024100000145981"],
    description:
      "Oorsprong midden tussen de langsgevels van het schip op NAP +2,6 m, +X langs de nok naar het oosten, toren op -X; kruiskerk met smalle zuidbeuk, zuiddwarsarm en zuidkapel met topgevels, noorddwarsarm en Mariakapel onder één langsdak met driezijdige sluiting, laatgotisch koor met vijfzijdige sluiting en steunberen, en een massieve zadeldaktoren; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveWidthM: 2 * HV,
      lengthM: +(27.55 - TW).toFixed(2),
      naveRidgeNapM: 24.2,
      naveEaveNapM: [14.83, 14.4],
      transeptRidgeNapM: 18.82,
      southChapelRidgeNapM: 18.72,
      northWingRidgeNapM: 17.3,
      aisleEaveNapM: +(AISLE_EAVE + GROUND_NAP).toFixed(2),
      towerBaseM: [9.8, 11.6],
      towerEaveNapM: +(TEAVE + GROUND_NAP).toFixed(2),
      towerRidgeNapM: 41.5,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000145981",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://nl.wikipedia.org/wiki/Petrus_en_Pauluskerk_(Loppersum)",
      "https://www.openstreetmap.org/way/50985624",
      "https://commons.wikimedia.org/wiki/Category:Petrus-_en_Pauluskerk,_Loppersum",
      "https://commons.wikimedia.org/wiki/File:Petrus_en_Pauluskerk_Loppersum.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuidoosten_-_Loppersum_-_20327946_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_noorden_-_Loppersum_-_20322775_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noord_oost_zijde_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Zijkant_Zuid_Oost.jpg",
      "https://commons.wikimedia.org/wiki/File:KerkLoppersum.JPG",
      "https://commons.wikimedia.org/wiki/File:Plattegrond_Petrus_en_Pauluskerk_Loppersum.jpg",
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
