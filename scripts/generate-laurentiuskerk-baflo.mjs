// Sint-Laurentiuskerk (Baflo, Kostersgang 8, rijksmonument 8578): eenbeukige kerk uit het
// begin van de 12e eeuw (tufsteen in het schip) met een rechtgesloten koor uit de 13e eeuw,
// alles onder één steil zadeldak van circa 51 graden tussen twee topgevels. De westgevel is
// begin 18e eeuw vernieuwd (rondboogdeur, twee luikvensters in de top); de oostgevel heeft
// drie rondboogvensters boven een deur en drie blinde rondboognissen in de top. In de
// zuidgevel zes spitsboogvensters en een dichtgezette deur, in de noordgevel vier vensters
// en de dichtgezette doorgang van 2 m in tufsteen.
// Enkele meters ten zuidoosten staat de vrijstaande, ongelede toren (13e eeuw, rond 1500
// verhoogd) onder een zadeldak met de topgevels naar noord en zuid, een blokje op elke
// gevelspits en een dakruiter met naald midden op de nok. De toren loopt iets taps toe.
//
// Gebouwstelsel: +X (u) langs de nok van de kerk naar het oosten (1,54 graden ten noorden
// van oost, uit beide langsgevels van BAG-pand 0053100000006584), +Y (v) naar het noorden;
// z = 0 op het maaiveld NAP +5,35 m (kerkhof, AHN dtm_05m rond de kerk 5,25 tot 5,6).
// De toren (BAG-pand 0053100000006392) staat 1,7 graden gedraaid ten opzichte van de kerk.
// Contouren uit de BAG, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m; vensters,
// nissen, deuren, dakruiter en gevelblokjes geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "laurentiuskerk-baflo";
const B = -0.3;
const GROUND_NAP = 5.35;
// Midden van de BAG-rechthoek van de kerk.
const ORIGIN = [229982.22, 597966.155];
const AXIS_DEG = 1.54;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};

// Blinde nis met een spitse top (dak van 50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.15]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- kerk: rechthoek 32,66 x 11,04 m onder een zadeldak ----------
// AHN: nok NAP +20,15 m over de hele lengte, dakvlakken 1,24 m per m (51 graden), de
// 3D BAG geeft 50 tot 51 graden. Goot op de gevellijn NAP +13,3 m, overstek 0,4 m.
const W = { u: 16.33, v: 5.52 };
const RIDGE = 20.15 - GROUND_NAP;
const K = 1.24;
const EAVE = RIDGE - K * W.v;
const OVER = 0.4;
const roofPlanes = [[0, K, RIDGE], [0, -K, RIDGE]];
const wallRect = rect(-W.u, -W.v, W.u, W.v);
const extRect = rect(-W.u, -W.v - OVER, W.u, W.v + OVER);
const FASCIA = RIDGE - K * (W.v + OVER) - 0.25; // onderkant van de bakgoot
const walls = prism(wallRect, B, EAVE);
const roof = roofed(extRect, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
// Bakgoot op klossen: schuine kraag van 45 graden onder het overstek.
const kraag = hull([...wallRect.map(([u, v]) => [u, v, FASCIA - OVER]), ...extRect.map(([u, v]) => [u, v, FASCIA + 0.01])]);
// Beide topgevels steken 0,3 m boven de pannen uit (0,6 m dik).
const GABLE_UP = 0.3, GABLE_T = 0.6;
const gables = [-1, 1].map((s) => roofed(rect(s < 0 ? -W.u : W.u - GABLE_T, -W.v, s < 0 ? -W.u + GABLE_T : W.u, W.v), [
  [0, K, RIDGE + GABLE_UP],
  [0, -K, RIDGE + GABLE_UP],
]));
let church = union([walls, roof, kraag, ...gables]);

const cuts = [];
// Zuidgevel: zes hoge spitsboogvensters (op de luchtfoto en foto's geteld), het westelijkste
// breder; tussen de eerste twee een dichtgezette rondboogdeur.
for (const [u, w] of [[-12.0, 2.0], [-6.3, 1.6], [-2.5, 1.6], [3.4, 1.6], [7.9, 1.6], [12.1, 1.6]]) cuts.push(niche([u, -W.v], [0, -1], w, 2.1, 7.0));
cuts.push(niche([-9.2, -W.v], [0, -1], 1.2, 0, 2.6));
// Noordgevel: vier spitsboogvensters in het oostelijke deel, in het westelijke deel de
// dichtgezette doorgang van 2 m.
for (const u of [13.2, 8.6, 4.0, -0.6]) cuts.push(niche([u, W.v], [0, 1], 1.5, 2.3, 6.9));
cuts.push(niche([-8.5, W.v], [0, 1], 2.0, 0, 3.4));
// Oostgevel (koor): drie rondboogvensters, het middelste hoger, met een deur eronder, en
// drie blinde rondboognissen in de top.
for (const [v, z1] of [[-2.8, 6.3], [0, 6.9], [2.8, 6.3]]) cuts.push(niche([W.u, v], [1, 0], 1.3, 2.7, z1));
cuts.push(niche([W.u, 0], [1, 0], 1.0, 0, 2.4));
for (const [v, z1, w] of [[-2.8, 10.6, 1.2], [0, 12.4, 1.4], [2.8, 10.6, 1.2]]) cuts.push(niche([W.u, v], [1, 0], w, 8.2, z1));
// Westgevel: rondboogdeur iets ten zuiden van het midden en twee luikvensters in de top.
cuts.push(niche([-W.u, -0.6], [-1, 0], 1.3, 0, 2.8));
cuts.push(niche([-W.u, -2.4], [-1, 0], 0.9, 9.6, 10.9, 0.3), niche([-W.u, 1.6], [-1, 0], 0.9, 10.6, 11.9, 0.3));
church = church.subtract(union(cuts));

// ---------- vrijstaande toren ----------
// BAG: 6,85 x 7,16 m aan de voet; AHN: goten op NAP +22,3 m aan de oost- en westkant, nok
// (noord-zuid) op NAP +27,38 m, dakvlakken 1,55 m per m (57 graden). Het dak is boven de
// goot circa 0,35 m smaller per kant dan de BAG-voet: de toren loopt taps toe.
const T = { x: 3.42, y: 3.58, taper: 0.17 };
const T_EAVE = 17.0;
const T_RIDGE = 27.38 - GROUND_NAP;
const TK = (T_RIDGE - T_EAVE) / (T.x - T.taper);
const half = (z) => [T.x - (T.taper * z) / T_EAVE, T.y - (T.taper * z) / T_EAVE];
const [tx1, ty1] = half(T_EAVE);
const shaft = hull([
  ...rect(-T.x, -T.y, T.x, T.y).map(([x, y]) => [x, y, B]),
  ...rect(-tx1, -ty1, tx1, ty1).map(([x, y]) => [x, y, T_EAVE]),
]);
const T_OVER = 0.25;
const tPlanes = (up = 0) => [[TK, 0, T_RIDGE + up], [-TK, 0, T_RIDGE + up]];
const tRoofRect = rect(-tx1 - T_OVER, -ty1, tx1 + T_OVER, ty1);
const T_FASCIA = T_RIDGE - TK * (tx1 + T_OVER) - 0.2;
const tRoof = roofed(tRoofRect, tPlanes()).trimByPlane([0, 0, 1], T_FASCIA);
const tKraag = hull([...rect(-tx1, -ty1, tx1, ty1).map(([x, y]) => [x, y, T_FASCIA - T_OVER]), ...tRoofRect.map(([x, y]) => [x, y, T_FASCIA + 0.01])]);
// Topgevels noord en zuid, 0,3 m boven de pannen, met een blokje op de spits.
const tGables = [-1, 1].map((s) => roofed(rect(-tx1, s < 0 ? -ty1 : ty1 - 0.7, tx1, s < 0 ? -ty1 + 0.7 : ty1), tPlanes(0.3)).trimByPlane([0, 0, 1], T_EAVE - 0.5));
const apex = [-1, 1].map((s) => prism(rect(-0.45, s < 0 ? -ty1 : ty1 - 0.8, 0.45, s < 0 ? -ty1 + 0.8 : ty1), T_RIDGE - 1.0, T_RIDGE + 1.1));
// Dakruiter midden op de nok: vierkante lantaarn van 1,1 m met een achtzijdige naald
// (AHN-top NAP +30,8 m midden op de nok; naaldtop uit foto's geschat op NAP +31,6 m).
const LANT_TOP = T_RIDGE + 1.6, NEEDLE_TOP = 31.6 - GROUND_NAP;
const lantern = prism(rect(-0.55, -0.55, 0.55, 0.55), T_RIDGE - 1.0, LANT_TOP);
const needle = hull([
  ...Array.from({ length: 8 }, (_, k) => [0.6 * Math.cos((k * Math.PI) / 4 + Math.PI / 8), 0.6 * Math.sin((k * Math.PI) / 4 + Math.PI / 8), LANT_TOP - 0.01]),
  [0, 0, NEEDLE_TOP],
]);
let tower = union([shaft, tRoof, tKraag, ...tGables, ...apex, lantern, needle]);

// Nissen in de torengevels; de gevel ligt op hoogte z op half(z).
const tCuts = [];
const face = (side, z) => (side === "n" || side === "s" ? half(z)[1] : half(z)[0]);
const tn = (side, at, w, z0, z1, depth = 0.35) => {
  const d = face(side, (z0 + z1) / 2);
  const [p, o] = { n: [[at, d], [0, 1]], s: [[at, -d], [0, -1]], e: [[d, at], [1, 0]], w: [[-d, at], [-1, 0]] }[side];
  return niche(p, o, w, z0, z1, depth);
};
// Noord- en zuidgevel: spitsboogdeur, venstertje, galmgat (zuid: spitsboog boven de ingang)
// en een venstertje in de top.
for (const s of ["n", "s"]) tCuts.push(tn(s, 0, 1.3, 0, 2.9), tn(s, 0, 0.7, 6.0, 7.1, 0.3), tn(s, 0, 1.2, 10.3, 13.2), tn(s, 0, 0.7, 18.2, 19.5, 0.3));
// Oost- en westgevel: twee rondbogige galmgaten naast elkaar.
for (const s of ["e", "w"]) for (const y of [-1.0, 1.0]) tCuts.push(tn(s, y, 1.0, 11.7, 14.9));
tower = tower.subtract(union(tCuts));
// Torenmidden in het kerkstelsel uit de BAG-contour.
const TOWER_AT = [24.47, -11.47], TOWER_DEG = -1.7;
tower = tower.rotate([0, 0, TOWER_DEG]).translate([...TOWER_AT, 0]);

for (const [name, s] of [["kerk", church], ["toren", tower]]) {
  const pieces = s.decompose();
  if (process.argv.includes("--components")) for (const c of pieces) console.log(name, "component", c.volume(), c.boundingBox());
  if (pieces.length !== 1) throw new Error(`${name}: verwacht één gesloten deel, kreeg ${pieces.length}`);
}

// Maaiveldpunten 0,7 m buiten de gevels van kerk en toren.
const toWorld = ([x, y]) => {
  const r = (TOWER_DEG * Math.PI) / 180;
  return [+(TOWER_AT[0] + x * Math.cos(r) - y * Math.sin(r)).toFixed(2), +(TOWER_AT[1] + x * Math.sin(r) + y * Math.cos(r)).toFixed(2)];
};
const groundSamplePoints = [
  [-12, -6.2], [-4, -6.2], [4, -6.2], [12, -6.2],
  [-12, 6.2], [-4, 6.2], [4, 6.2], [12, 6.2],
  [-17.0, -3], [-17.0, 3], [17.0, -3], [17.0, 3],
  toWorld([-4.1, 0]), toWorld([4.1, 0]), toWorld([0, 4.3]), toWorld([0, -4.3]),
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church], ["building:toren", tower]],
  catalog: {
    name: "Sint-Laurentiuskerk Baflo",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0053100000006584", "NL.IMBAG.Pand.0053100000006392"],
    description:
      "Romaanse eenbeukige kerk met rechtgesloten koor onder een zadeldak tussen twee topgevels, met ten zuidoosten de vrijstaande zadeldaktoren met dakruiter; oorsprong RD (229982,22, 597966,155) in het midden van de kerk, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      churchEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      churchRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchLengthM: 2 * W.u,
      churchWidthM: 2 * W.v,
      towerEaveNapM: +(GROUND_NAP + T_EAVE).toFixed(2),
      towerRidgeNapM: 27.38,
      towerRoofPitchDeg: +((Math.atan(TK) * 180) / Math.PI).toFixed(1),
      towerNeedleTopNapM: 31.6,
      towerBaseM: [2 * T.x, 2 * T.y],
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000006584",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000006392",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8578",
      "https://nl.wikipedia.org/wiki/Sint-Laurentiuskerk_(Baflo)",
      "https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk,_Baflo",
      "https://commons.wikimedia.org/wiki/File:Laurentiuskerk_Baflo_-_zijaanzicht.jpg",
      "https://commons.wikimedia.org/wiki/File:Laurentiuskerk_Baflo_-_toren.jpg",
      "https://commons.wikimedia.org/wiki/File:Vrijstaande_toren_Sint-Laurentiuskerk_(Baflo).jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_noordoostgevel_met_vrijstaande_kerktoren_-_Baflo_-_20364280_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_vrijstaande_kerktoren_-_Baflo_-_20364281_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Oostgevel_-_Baflo_-_20027486_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noord-west_gevel_-_Baflo_-_20027485_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Sint-Laurentiuskerk_(Baflo).jpg",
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
