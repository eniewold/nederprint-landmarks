// Hervormde kerk van Scheemda (Scheemder Kerk, rijksmonument 33077), eigendom van de Stichting Oude
// Groninger Kerken. Laatgotische bakstenen zaalkerk, volgens de tekstband op de orgeltribune gebouwd in
// 1515, met een driezijdige koorsluiting naar het oosten en een steil dak met een schild boven de
// westgevel en drie schilden boven de koorsluiting; op beide nokeinden een makelaar. De westgevel heeft
// een deur met een stenen omlijsting en fronton en daarboven het spitsboogvenster van 1888 met het beeld
// van een bijbellezende vrouw. In de zuidgevel vier hoge spitsboogvensters, in de noordgevel drie, de
// dichtgezette ingang en de uitbouw van de traptoren; in elke zijde van de koorsluiting een spitsboogvenster
// en in de oostzijde een deur. Op het oostelijke koordakvlak een luikkapel.
// Ten noordwesten, aan de overkant van de Oosterstraat, staat de vrijstaande toren: zadeldak tussen
// trapgevels, aan de kerkzijde een topgevel met uurwerk, een opengewerkte zeskantige lantaarn met spits en
// naald op de nok (1887-1888), twee rondboogalmgaten in elke zijde en een ingang met een stenen omlijsting
// en fronton; tegen de achterzijde een lage aanbouw met plat dak.
//
// Gebouwstelsel kerk = modelstelsel: +X (u) langs de nok naar het oosten, 10,14 graden ten noorden van
// oost (zuidgevel en westgevel van BAG-pand 1895100000015214; de nok in AHN dsm_05m ligt daarop evenwijdig
// op v = 0), +Y (v) naar het noorden. z = 0 op NAP +3,75 m, het kerkhof langs de langsgevels (AHN dtm_05m
// 3,6 tot 4,0; voor de westgevel 3,25, naar de weg). De toren (BAG-pand 1895100000013452) heeft een eigen
// stelsel, 12,24 graden gedraaid; zijn maaiveld ligt op NAP +2,68 m, daarom ligt de vlakke onderkant op
// -1,5 m.
//
// Contouren uit de BAG, dakvlakken uit AHN dsm_05m (vlakfit per dakvlak, 3D BAG ter controle), hoogtes
// van de trapgevels, topgevel en lantaarn uit het DSM; gevelindeling, vensters, deuren, makelaars,
// luikkapel, trappen van de trapgevels en de vorm van de lantaarn geschat uit foto's op Wikimedia Commons
// (RCE-opnamen en recente foto's) en de luchtfoto.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-scheemda";
const B = -1.5; // vlakke onderkant: de toren staat 1,07 m lager dan het kerkhof
const GROUND_NAP = 3.75;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok van de kerk, ongeveer halverwege de westgevel en de oostgevel.
const ORIGIN = [260926.9, 577952.3];
const AXIS_DEG = 10.14;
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
const lower = (planes, dz) => planes.map(([a, b, c]) => [a, b, c - dz]);
// Dak als schaal van dikte T (verticaal) boven een uitgezette contour: de onderkant van het overstek volgt
// het dakvlak (47 tot 56 graden) en is zo zonder steun printbaar.
const roofShell = (poly, planes, T) => roofed(poly, planes).subtract(roofed(poly, lower(planes, T), B - 1));
// Convexe veelhoek d meter naar buiten uitzetten (randen evenwijdig verschuiven, hoeken snijden).
const offsetPoly = (poly, d) => {
  const n = poly.length, lines = [];
  for (let i = 0; i < n; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n], l = Math.hypot(x1 - x0, y1 - y0);
    const nx = (y1 - y0) / l, ny = -(x1 - x0) / l; // buitennormaal bij een veelhoek tegen de klok in
    lines.push([x0 + nx * d, y0 + ny * d, (x1 - x0) / l, (y1 - y0) / l]);
  }
  return lines.map((L, i) => {
    const P = lines[(i + n - 1) % n];
    const det = P[2] * -L[3] - P[3] * -L[2];
    const t = ((L[0] - P[0]) * -L[3] - (L[1] - P[1]) * -L[2]) / det;
    return [P[0] + P[2] * t, P[1] + P[3] * t];
  });
};
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Achthoekige nis (uurwerk, rond venster), `depth` diep.
const roundNiche = ([x, y], [ox, oy], d, zc, depth = 0.2) => {
  const pts = [];
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 2 + (k * Math.PI) / 4;
    for (const dd of [-depth, 0.6]) pts.push([(d / 2) * Math.cos(a), dd, zc + (d / 2) * Math.sin(a)]);
  }
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const hexagon = (r, z, phase = 0) => Array.from({ length: 6 }, (_, k) => [r * Math.cos(phase + (k * Math.PI) / 3), r * Math.sin(phase + (k * Math.PI) / 3), z]);

// ---------- kerk ----------
// Muren uit de BAG: westgevel u = -14,39, zuidgevel v = -5,06, noordgevel v = 5,24 (BAG 5,14 west en
// 5,34 oost van de traptoren, gemiddeld), koorsluiting met de oostzijde op u = 14,81.
const WALL = [[-14.39, -5.06], [12.59, -5.06], [14.81, -1.63], [14.81, 2.39], [12.65, 5.24], [-14.39, 5.24]];
// Dakvlakken (AHN-vlakfit): langsvlakken 1,272 m per m (51,8 graden) met de nok op NAP +21,06 m; schild
// boven de westgevel 1,477 m per m (55,9 graden), nokeinde op u = -9,83; de drie koorschilden 1,05 m per m
// (46,4 graden) vanaf NAP +14,75 m op de muur, nokeinde op u = 8,78.
const RIDGE = nap(21.06), K = 1.272, KW = 1.477, KA = 1.05, APSE_EAVE = nap(14.75);
const planes = [[0, K, RIDGE], [0, -K, RIDGE], [KW, 0, nap(35.62)]];
for (const i of [1, 2, 3]) {
  const [x0, y0] = WALL[i], [x1, y1] = WALL[i + 1], l = Math.hypot(x1 - x0, y1 - y0);
  const nx = (y1 - y0) / l, ny = -(x1 - x0) / l;
  planes.push([-KA * nx, -KA * ny, APSE_EAVE + KA * (nx * x0 + ny * y0)]);
}
const W_RIDGE_END = (RIDGE - nap(35.62)) / KW, E_RIDGE_END = 14.81 - (RIDGE - APSE_EAVE) / KA;
const OVER = 0.35, T = 0.45;
const parts = [roofed(WALL, planes), roofShell(offsetPoly(WALL, OVER), planes, T)];
// Makelaars op beide nokeinden (witte blokjes op de luchtfoto).
for (const u of [W_RIDGE_END + 0.25, E_RIDGE_END - 0.25]) parts.push(prism(rect(u - 0.45, -0.45, u + 0.45, 0.45), RIDGE - 0.8, RIDGE + 0.9));
// Luikkapel op het oostelijke koordakvlak (luchtfoto: witte wangen op v = 0,2 tot 1,4, tot 0,9 m van de
// muur), voorzijde 1,0 m boven het dakvlak, zadeldakje van 45 graden met de nok naar het oosten.
{
  const front = 13.9, roofFront = APSE_EAVE + KA * (14.81 - front), top = roofFront + 1.0, vc = 0.8, hw = 0.65;
  parts.push(roofed(rect(11.0, vc - hw, front, vc + hw), [[0, 1, top + hw - vc], [0, -1, top + hw + vc]], roofFront - 1.5));
}
// Traptoren tegen de noordgevel (BAG-uitbouw 2,76 m breed, 1,1 m diep), met een lessenaarsdak van 45
// graden tegen de gevel; de hoogte is geschat.
parts.push(roofed(rect(-8.2, 5.0, -5.44, 6.38), [[0, -1, 6.4 + 6.38]]));
// Westportaal: stenen omlijsting met fronton rond de deur.
parts.push(roofed(rect(-14.69, -2.0, -14.3, 0.4), [[0, 0.35, 4.55 + 0.35 * 0.8], [0, -0.35, 4.55 - 0.35 * 0.8]], B, 4.6));
let church = union(parts);

const cuts = [];
// Zuidgevel: vier hoge spitsboogvensters.
for (const u of [-9.6, -3.6, 2.4, 8.4]) cuts.push(niche([u, -5.06], [0, -1], 1.6, 3.0, 8.9));
// Noordgevel: drie spitsboogvensters, de dichtgezette spitsboogingang west van de traptoren en een klein
// venster in de traptoren.
for (const u of [-3.0, 2.4, 8.4]) cuts.push(niche([u, 5.24], [0, 1], 1.6, 3.0, 8.9));
cuts.push(niche([-9.6, 5.24], [0, 1], 1.3, 0.1, 3.0, 0.4));
cuts.push(niche([-6.82, 6.38], [0, 1], 0.9, 3.0, 4.7));
// Koorsluiting: een venster in elke zijde, de oostzijde met een hoger venster boven de deur.
{
  const mid = (i) => [(WALL[i][0] + WALL[i + 1][0]) / 2, (WALL[i][1] + WALL[i + 1][1]) / 2];
  const nrm = (i) => { const [x0, y0] = WALL[i], [x1, y1] = WALL[i + 1], l = Math.hypot(x1 - x0, y1 - y0); return [(y1 - y0) / l, -(x1 - x0) / l]; };
  cuts.push(niche(mid(1), nrm(1), 1.6, 3.4, 9.3));
  cuts.push(niche(mid(3), nrm(3), 1.6, 3.4, 9.3));
  cuts.push(niche([14.81, 0.38], [1, 0], 1.9, 3.6, 9.6));
  cuts.push(niche([14.81, 0.38], [1, 0], 1.3, 0.0, 2.7, 0.4));
}
// Westgevel: spitsboogvenster met beeldnis boven het portaal, deur in het portaal.
cuts.push(niche([-14.39, -0.8], [-1, 0], 1.4, 4.9, 9.5));
cuts.push(niche([-14.69, -0.8], [-1, 0], 1.2, -0.45, 2.7, 0.4));
church = church.subtract(union(cuts));

// ---------- vrijstaande toren ----------
// Eigen stelsel: +X langs de nok (22,38 graden ten noorden van oost), +Y naar het noordnoordwesten; het
// midden van de romp van 8,69 bij 8,76 m (BAG) in de oorsprong. Zadeldak 1,5 m per m (56 graden), nok op
// NAP +21,95 m (DSM-vlakfit), goot op de muren NAP +15,38 m.
const TG = nap(2.68);
const TU = 4.345, TV = 4.38;
const T_RIDGE = nap(21.95), TK = 1.5;
const tPlanes = [[0, TK, T_RIDGE], [0, -TK, T_RIDGE]];
const tower = [];
tower.push(roofed(rect(-TU, -TV, TU, TV), tPlanes));
tower.push(roofShell(rect(-TU, -TV - 0.3, TU, TV + 0.3), tPlanes, 0.4));
// Trapgevels op de kopse zijden (WZW en ONO), 0,6 m dik: vier treden van 0,95 m per kant en een
// middenstuk tot NAP +22,7 m (DSM).
{
  const roofAt = (r) => T_RIDGE - TK * r;
  const rs = [TV, TV - 0.95, TV - 1.9, TV - 2.85, TV - 3.8];
  for (const s of [-1, 1]) {
    const u0 = s < 0 ? -TU : TU - 0.6, u1 = u0 + 0.6;
    for (let k = 1; k < rs.length; k++) tower.push(prism(rect(u0, -rs[k - 1], u1, rs[k - 1]), roofAt(TV) - 0.5, roofAt(rs[k]) + 0.35));
    tower.push(prism(rect(u0, -rs[4], u1, rs[4]), roofAt(TV) - 0.5, nap(22.7)));
  }
}
// Topgevel met uurwerk in de zuidzuidoostgevel (naar de kerk): 4,4 m breed, top op NAP +19,35 m (DSM),
// eigen zadeldakje van 61 graden dat in het hoofddak doorloopt; gevel 0,3 m boven het dakje en een
// pinakel op de top.
{
  const G = nap(19.35), GK = 1.8, hw = 2.2;
  tower.push(roofed(rect(-hw, -TV, hw, -0.5), [[GK, 0, G], [-GK, 0, G]], nap(14.5)));
  tower.push(roofed(rect(-hw - 0.1, -TV, hw + 0.1, -TV + 0.5), [[GK, 0, G + 0.3], [-GK, 0, G + 0.3]], nap(14.5)));
  tower.push(prism(rect(-0.45, -TV, 0.45, -TV + 0.9), G - 0.4, G + 0.9));
}
// Ingang: stenen omlijsting met fronton (2,8 m breed, 0,3 m voor de gevel).
tower.push(roofed(rect(-1.4, -TV - 0.3, 1.4, -TV + 0.1), [[0.45, 0, TG + 4.5], [-0.45, 0, TG + 4.5]], B, TG + 4.6));
// Lage aanbouw met plat dak tegen de noordnoordwestgevel (BAG, DSM NAP +5,75 m).
tower.push(prism(rect(-2.835, TV - 0.1, 3.215, TV + 3.54), B, nap(5.75)));
// Lantaarn op de nok: zeskantige voet, open lantaarn (hier met nissen), kroonlijst op een kraag van 45
// graden, zeskantige spits tot NAP +27,4 m en een naald tot NAP +28,8 m (DSM-top 28,0).
{
  const zb0 = T_RIDGE - 1.85, zb1 = nap(23.2), zl1 = nap(25.0), zc = nap(25.3), zs = nap(25.45);
  tower.push(hull([...hexagon(1.05, zb0), ...hexagon(1.05, zb1)]));
  tower.push(hull([...hexagon(0.9, zb1 - 0.01), ...hexagon(0.9, zl1)]));
  tower.push(hull([...hexagon(0.9, zl1 - 0.01), ...hexagon(1.15, zl1 + 0.25), ...hexagon(1.15, zs)]));
  tower.push(hull([...hexagon(1.0, zs - 0.01), [0, 0, nap(27.4)]]));
  tower.push(hull([...hexagon(0.25, nap(27.0)), [0, 0, nap(28.8)]]));
  void zc;
}
let towerSolid = union(tower);
const tCuts = [];
// Twee rondboogalmgaten in elke zijde (NAP +10,9 tot +14,2), als spitse nis.
for (const s of [-1, 1]) {
  tCuts.push(niche([-1.0, s * TV], [0, s], 1.3, nap(10.9), nap(14.2), 0.4), niche([1.0, s * TV], [0, s], 1.3, nap(10.9), nap(14.2), 0.4));
  tCuts.push(niche([s * TU, -1.0], [s, 0], 1.3, nap(10.9), nap(14.2), 0.4), niche([s * TU, 1.0], [s, 0], 1.3, nap(10.9), nap(14.2), 0.4));
  // Rond venster of uurwerk in de trapgevels.
  tCuts.push(roundNiche([s * TU, 0], [s, 0], 1.0, nap(17.6), 0.25));
}
// Uurwerk in de topgevel, ingang in het portaal en een open boog in elke zijde van de lantaarn.
tCuts.push(roundNiche([0, -TV], [0, -1], 1.2, nap(17.0), 0.25));
tCuts.push(niche([0, -TV - 0.3], [0, -1], 1.3, TG, TG + 3.0, 0.5));
for (let k = 0; k < 6; k++) {
  const a = Math.PI / 6 + (k * Math.PI) / 3, r = 0.9 * Math.cos(Math.PI / 6);
  tCuts.push(niche([r * Math.cos(a), r * Math.sin(a)], [Math.cos(a), Math.sin(a)], 0.6, nap(23.5), nap(24.8), 0.22));
}
towerSolid = towerSolid.subtract(union(tCuts));
// Torenmidden in het kerkstelsel (RD 260890,71; 577974,46), 12,24 graden gedraaid.
const TOWER_AT = [-31.727, 28.184], TOWER_DEG = 12.24;
towerSolid = towerSolid.rotate([0, 0, TOWER_DEG]).translate([...TOWER_AT, 0]);

for (const [name, s] of [["kerk", church], ["toren", towerSolid]]) {
  const pieces = s.decompose();
  if (process.argv.includes("--components")) for (const c of pieces) console.log(name, "component", c.volume(), c.boundingBox());
  if (pieces.length !== 1) throw new Error(`${name}: verwacht één gesloten deel, kreeg ${pieces.length}`);
}

// Maaiveldpunten 0,8 tot 0,9 m buiten de langsgevels en voor de koorsluiting, op het kerkhof; voor de
// westgevel (0,5 m lager, naar de weg) en bij de toren bewust geen punten.
const groundSamplePoints = [
  [-11, -5.9], [-6, -5.9], [0, -5.9], [5, -5.9], [10, -5.9],
  [-12, 6.1], [-2, 6.1], [4, 6.1], [10, 6.1],
  [15.7, -1.0], [15.7, 1.5],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church], ["building:toren", towerSolid]],
  catalog: {
    name: "Kerk Scheemda",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.1895100000015214", "NL.IMBAG.Pand.1895100000013452"],
    description:
      "Laatgotische zaalkerk (1515) met driezijdige koorsluiting onder een steil dak met schilden, makelaars en luikkapel, spitsboogvensters, westportaal en traptoren, met ten noordwesten de vrijstaande toren met zadeldak tussen trapgevels, topgevel met uurwerk, almgaten en zeskantige lantaarn met spits en naald; oorsprong RD (260926,9, 577952,3) op de nok van de kerk, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      towerGroundNapM: 2.68,
      churchRidgeNapM: 21.06,
      churchEaveNapM: 14.62,
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchWestHipPitchDeg: +((Math.atan(KW) * 180) / Math.PI).toFixed(1),
      churchApseHipPitchDeg: +((Math.atan(KA) * 180) / Math.PI).toFixed(1),
      churchLengthM: 29.2,
      churchWidthM: 10.3,
      towerPlanM: [8.69, 8.76],
      towerEaveNapM: 15.38,
      towerRidgeNapM: 21.95,
      towerStepGableTopNapM: 22.7,
      towerClockGableNapM: 19.35,
      towerSpireTopNapM: 27.4,
      towerNeedleTopNapM: 28.8,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Scheemda",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33077",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000015214",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000013452",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Scheemda",
      "https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_Scheemda.jpg",
      "https://commons.wikimedia.org/wiki/File:Tsjerke_fan_Scheemda.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_koor_-_Scheemda_-_20195346_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-oosten_-_Scheemda_-_20195348_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_zuid-westen_-_Scheemda_-_20195347_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_zuid-oosten_en_vanuit_het_zuid-westen_-_Scheemda_-_20195343_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_Scheemda.jpg",
      "https://commons.wikimedia.org/wiki/File:Scheemda,_tsjerketoer.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vrijstaande_kerktoren_met_voorgevel_en_rechter_zijgevel_buurpand_-_Scheemda_-_20364986_-_RCE.jpg",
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
