// Kerk van Ezinge (Torenstraat 48, rijksmonument 15547) met de vrijstaande toren (rijksmonument
// 15548). Romaanse eenbeukige zaalkerk uit de 13de eeuw op de wierde, later naar het westen
// verlengd, met een vijfzijdige oostsluiting. Steil zadeldak met gelijke hellingen dat aan de
// oostkant in vijf dakvlakken over de sluiting doorloopt; de westgevel is een topgevel die iets
// boven het dak uitsteekt, met een schoorsteenachtige pinakel op de top en de ingang onderin.
// Langsgevels met rondboogvensters en dichtgemetselde rondboogdeuren; de sluiting heeft een
// rondboogvenster in beide schuine vlakken. Ongeveer 13 m ten zuiden staat de zadeldaktoren
// (13de eeuw, BAG 1600 voor het hele complex), met de nok oost-west tussen twee topgevels met een
// pinakel, rondboogalmgaten en een deur in de oostgevel. Tegen de westkant van de toren staat
// een aangebouwd huisje uit 1806 (BAG 0053100000008903); dat blijft PDOK.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 0,4 graden ten noorden van
// oost (BAG-langsgevels), +Y (v) naar het noorden; de westgevel ligt op -X. z = 0 op het
// maaiveld van de wierde rond de kerk, NAP +5,58 m (AHN dtm_05m 5,5 tot 5,65). De toren staat
// 0,4 tot 0,7 m lager op de flank van de wierde (NAP +4,85 zuid tot 5,2 noord) en is 13,6 graden
// gedraaid ten opzichte van de kerk (nok uit de vlakfit van het AHN-DSM). De vlakke modelvoet ligt
// daarom op -1,05 m, onder het maaiveld van de toren.
//
// Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit), gevelindeling, nissen,
// pinakels en de afmetingen van de oversteken geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-ezinge";
const B = -1.05;
const GROUND_NAP = 5.58;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour van het schip (zonder sluiting), op de nok.
const ORIGIN = [225130.0, 592159.05];
const AXIS_DEG = 0.4;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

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

// ---------- kerk: schip 21,4 x 8,74 m met vijfzijdige sluiting (BAG, gespiegeld) ----------
// AHN-vlakfit: beide langsvlakken 1,175 m per m (49,6 graden), nok NAP +16,62 m. De vlakken van
// de sluiting hebben dezelfde helling (DSM-profiel langs de as: 1,17 m per m tot de oostgevel),
// dus elk dakvlak loopt met 1,175 vanaf een gootlijn op gelijke hoogte (NAP +11,49 m op de muur).
const HV = 4.37;
const WEST = -10.93;
const wallPoly = [[WEST, -HV], [10.5, -HV], [13.35, -3.62], [15.05, -1.47], [15.05, 1.47], [13.35, 3.62], [10.5, HV], [WEST, HV]];
const RIDGE = nap(16.62);
const K = 1.175;
const EAVE = RIDGE - K * HV; // dakvlak op de muurlijn
const OVER = 0.25;
const FASCIA = EAVE - K * OVER - 0.25; // onderkant van de goot
const cEdges = edges(wallPoly);
const westIndex = cEdges.length - 1; // laatste ribbe: westgevel (geen dakvlak)
const roofPlanes = cEdges.filter((_, i) => i !== westIndex).map(({ n, d }) => [-K * n[0], -K * n[1], EAVE + K * d]);
const extPoly = offsetPoly(wallPoly, cEdges.map((_, i) => (i === westIndex ? -0.33 : OVER)));
const kraagPoly = offsetPoly(wallPoly, cEdges.map((_, i) => (i === westIndex ? 0 : OVER)));
const walls = prism(wallPoly, B, FASCIA + 0.5);
const roof = roofed(extPoly, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...ring(wallPoly, FASCIA - OVER), ...ring(kraagPoly, FASCIA + 0.01)]);
// Westgevel: topgevel van 0,9 m dik die 0,3 m boven het dak uitsteekt, met een pinakel op de top.
const COPING = 0.3;
const gable = roofed(rect(WEST, -HV, WEST + 0.9, HV), roofPlanes.map(([a, b, c]) => [a, b, c + COPING]));
const gablePin = prism(rect(WEST, -0.45, WEST + 0.9, 0.45), RIDGE - 0.6, RIDGE + COPING + 0.75);
let church = union([walls, roof, kraag, gable, gablePin]);
const churchCuts = [];
const S = [0, -1], N = [0, 1];
// Zuidgevel (west naar oost): klein hoog venster en de huidige ingang in het verlengde westdeel,
// dan hoge rondboogvensters en dichtgemetselde rondboogdeuren in het oude deel.
churchCuts.push(niche([-8.6, -HV], S, 0.9, 3.4, 4.8));
churchCuts.push(niche([-7.4, -HV], S, 1.3, 0, 2.7, 0.45));
for (const u of [-3.8, 2.2, 8.3]) churchCuts.push(niche([u, -HV], S, 1.0, 3.0, 5.1, 0.35));
for (const u of [-3.8, 5.4]) churchCuts.push(niche([u, -HV], S, 1.3, 0, 2.5));
// Noordgevel: vier hoge rondboogvensters en een dichtgemetselde deur.
for (const u of [-7.0, -2.0, 3.0, 8.0]) churchCuts.push(niche([u, HV], N, 1.0, 3.0, 5.1, 0.35));
churchCuts.push(niche([5.6, HV], N, 1.3, 0, 2.5));
// Sluiting: rondboogvenster in beide schuine vlakken (normaal ±38 graden).
for (const i of [2, 4]) churchCuts.push(niche(cEdges[i].mid, cEdges[i].n, 1.0, 3.0, 5.1, 0.35));
// Westgevel: rondboogingang in een terugliggende omlijsting.
churchCuts.push(niche([WEST, 0], [-1, 0], 1.6, 0, 3.0, 0.45));
church = church.subtract(union(churchCuts));

// ---------- toren: 5,76 x 5,76 m (BAG), 13,6 graden gedraaid ----------
// AHN: nok oost-west op NAP +18,15 m, dakvlakken van 1,34 m per m (53 graden) tot de goot op
// NAP +14,3 m; beide topgevels 0,3 m boven het dak met een pinakel op de top. Maaiveld rond de
// toren NAP +4,85 (zuid) tot +5,2 (noord).
const TOWER_RD = [225140.04, 592138.36];
const TOWER_DEG = 14.0 - AXIS_DEG;
const TC = (() => {
  const dx = TOWER_RD[0] - ORIGIN[0], dy = TOWER_RD[1] - ORIGIN[1], a = rad(AXIS_DEG);
  return [+(dx * Math.cos(a) + dy * Math.sin(a)).toFixed(3), +(-dx * Math.sin(a) + dy * Math.cos(a)).toFixed(3)];
})();
const TH = 2.88;
const TG = nap(4.9);
const TE = nap(14.3);
const TR = nap(18.15);
const KT = (TR - TE) / TH;
const TOVER = 0.2;
const TFASCIA = TE - KT * TOVER - 0.2;
const tPlanes = [[0, -KT, TE + KT * TH], [0, KT, TE + KT * TH]];
const tWalls = prism(rect(-TH, -TH, TH, TH), B, TFASCIA + 0.5);
const tRoof = roofed(rect(-TH + 0.4, -TH - TOVER, TH - 0.4, TH + TOVER), tPlanes).trimByPlane([0, 0, 1], TFASCIA);
const tKraag = hull([...ring(rect(-TH, -TH, TH, TH), TFASCIA - TOVER), ...ring(rect(-TH, -TH - TOVER, TH, TH + TOVER), TFASCIA + 0.01)]);
const tGables = [-1, 1].map((s) => roofed(rect(Math.min(s * TH, s * (TH - 0.9)), -TH, Math.max(s * TH, s * (TH - 0.9)), TH), tPlanes.map(([a, b, c]) => [a, b, c + COPING])));
const tPins = [-1, 1].map((s) => prism(rect(s * (TH - 0.45) - 0.45, -0.45, s * (TH - 0.45) + 0.45, 0.45), TR - 0.6, TR + COPING + 0.7));
let tower = union([tWalls, tRoof, tKraag, ...tGables, ...tPins]);
const towerCuts = [];
// Rondboogalmgaten (met galmborden) onder de goot: zuid links van de wijzerplaat, noord oostelijk,
// smallere in beide topgevels (west boven het dak van het aangebouwde huisje).
towerCuts.push(niche([-1.1, -TH], [0, -1], 1.25, TE - 2.75, TE - 0.35, 0.35));
towerCuts.push(niche([1.0, TH], [0, 1], 1.25, TE - 2.75, TE - 0.35, 0.35));
for (const s of [-1, 1]) towerCuts.push(niche([s * TH, 0], [s, 0], 0.9, TE - 2.6, TE - 0.4, 0.35));
// Rondboogdeur onderin de oostgevel.
towerCuts.push(niche([TH, 0], [1, 0], 1.2, TG - 0.1, TG + 2.4, 0.45));
tower = tower.subtract(union(towerCuts)).rotate([0, 0, TOWER_DEG]).translate([TC[0], TC[1], 0]);

for (const [name, s] of [["kerk", church], ["toren", tower]]) {
  const parts = s.decompose();
  if (parts.length !== 1) throw new Error(`${name}: ${parts.length} delen`);
  if (s.genus() !== 0) throw new Error(`${name}: genus ${s.genus()}`);
}

// Maaiveldpunten 0,8 m buiten de gevels van de kerk, op de top van de wierde (AHN 5,5-5,65).
// De toren staat lager; punten daar zouden de kerk 0,5 m laten wegzakken.
const groundSamplePoints = [
  [-8, -5.2], [0, -5.2], [8, -5.2], [-8, 5.2], [0, 5.2], [8, 5.2],
  [-11.75, -2.5], [-11.75, 2.5], [15.85, 0], [14.3, -3.4], [14.3, 3.4],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church], ["building:toren", tower]],
  catalog: {
    name: "Kerk van Ezinge",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.45,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0053100000008906", "NL.IMBAG.Pand.0053100000008892"],
    description:
      "Oorsprong in het midden van het schip op het maaiveld van de wierde (NAP +5,58 m), +X langs de nok naar het oosten, westgevel op -X; romaanse zaalkerk met vijfzijdige sluiting onder één doorlopend dak en de vrijstaande zadeldaktoren 13 m zuidelijker op de flank van de wierde; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      churchBaseM: [26.0, 8.74],
      churchRidgeNapM: 16.62,
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchEaveNapM: +(EAVE + GROUND_NAP).toFixed(2),
      towerGroundNapM: 4.9,
      towerBaseM: [5.76, 5.76],
      towerEaveNapM: 14.3,
      towerRidgeNapM: 18.15,
      towerRoofPitchDeg: +((Math.atan(KT) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000008906",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000008892",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/15547",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/15548",
      "https://nl.wikipedia.org/wiki/Kerk_van_Ezinge",
      "https://reliwiki.nl/index.php/Ezinge,_Torenstraat_48_-_Protestantse_Kerk",
      "https://commons.wikimedia.org/wiki/File:Kerk_Ezinge.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_in_Ezinge.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_van_Ezinge.jpg",
      "https://commons.wikimedia.org/wiki/File:EZINGE_HERVORMDE_KERK_01.jpg",
      "https://commons.wikimedia.org/wiki/File:EZINGE_HERVORMDE_KERK_04.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_Ezinge.JPG",
      "https://commons.wikimedia.org/wiki/File:20090228_Church_Ezinge_NL_1.jpg",
      "https://commons.wikimedia.org/wiki/File:20090228_Church_Ezinge_NL_2.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_kerk_vanuit_het_westen,_met_de_situering_op_de_Wierde_-_Ezinge_-_20399881_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_noord-oostelijke_zijde_kerk_-_Ezinge_-_20399844_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_van_de_toren_in_relatie_met_de_kerk_-_Ezinge_-_20399909_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Achterzijde_-_Ezinge_-_20073201_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_vanuit_het_westen_-_Ezinge_-_20073163_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_vanuit_het_oosten_-_Ezinge_-_20073164_-_RCE.jpg",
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
