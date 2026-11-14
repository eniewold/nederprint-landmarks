// Bartholomeuskerk (Beerta, Hoofdstraat 257a, rijksmonument 8868): eenbeukige laatgotische
// zaalkerk van baksteen, blijkens de stichtingssteen in 1506-1508 gebouwd, rechtgesloten aan
// beide kanten onder één steil dak met schilden naar west en oost. Op de vier hoeken staan
// zware diagonale steunberen met versnijdingen, in de langsgevels vlakke steunberen tussen
// zes traveeën: de westelijke travee is blind (hoge spitsboognis), de vijf andere hebben een
// hoog spitsboogvenster, met onder het westelijkste venster een deur. De westgevel heeft een
// verhoogde spitsboogdeur met een trap en daarboven een hoge blinde spitsboognis; in de
// oostgevel zit één hoog spitsboogvenster. Een schoorsteen staat op het westelijke nokeinde.
// Circa 40 m ten zuiden staat de vrijstaande klokkentoren uit 1806: drie geledingen die iets
// versnijden, twee rondboogalmgaten en een uurwerk op elke zijde, een steile tentdak met
// opgewipte voet en een lantaarn met uivormige bekroning en naald.
//
// Gebouwstelsel: +X (u) langs de nok van de kerk naar het oosten (5,55 graden ten noorden van
// oost, uit beide langsgevels van BAG-pand 1895100000026468), +Y (v) naar het noorden;
// z = 0 op het kerkhofmaaiveld NAP +3,45 m (AHN dtm_05m rond de kerk 3,35 tot 3,75; rond de
// toren 3,15). De toren (BAG-pand 1895100000026467) staat 48,53 graden gedraaid ten opzichte
// van de kerk. Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (plan-fit),
// vensters, nissen, deuren, steunberen, lantaarn en uurwerk geschat uit foto's op Wikimedia
// Commons.
import { union, hull, prism, rect, dome, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "bartholemeus-kerk-beerta";
const B = -0.3;
const GROUND_NAP = 3.45;
const nap = (h) => h - GROUND_NAP;
// Midden van de BAG-contour van de kerk (zonder de hoeksteunberen).
const ORIGIN = [269299.24, 577841.04];
const AXIS_DEG = 5.55;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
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
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- kerk: 33,58 x 10,24 m (BAG) ----------
// AHN-planfit: dakvlakken 1,357 m per m (53,6 graden), snijlijn (nok) NAP +21,25 m; schilden
// 2,0 m per m (63 graden), nokeinden op u = ±13,3. Goot op de gevellijn NAP +14,30 m.
const W = { u: 16.79, v: 5.12 };
const RIDGE = nap(21.25);
const K = 1.357;
const EAVE = RIDGE - K * W.v;
const KH = 2.0;
const RIDGE_END = W.u - (K * W.v) / KH;
const OVER = 0.3, OVER_END = (K * OVER) / KH; // gelijke gootlijn rondom
const roofPlanes = [[0, K, RIDGE], [0, -K, RIDGE], [KH, 0, RIDGE + KH * RIDGE_END], [-KH, 0, RIDGE + KH * RIDGE_END]];
const wallRect = rect(-W.u, -W.v, W.u, W.v);
const extRect = rect(-W.u - OVER_END, -W.v - OVER, W.u + OVER_END, W.v + OVER);
const FASCIA = RIDGE - K * (W.v + OVER) - 0.25; // onderkant van de bakgoot
const walls = prism(wallRect, B, EAVE);
const roof = roofed(extRect, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
// Bakgoot: schuine kraag onder het overstek (45 graden op de langsgevels, steiler op de kopse).
const kraag = hull([...wallRect.map(([u, v]) => [u, v, FASCIA - OVER]), ...extRect.map(([u, v]) => [u, v, FASCIA + 0.01])]);
// Schoorsteen op het westelijke nokeinde (AHN-top NAP +22,1 m).
const chimney = prism(rect(-13.95, -0.45, -13.05, 0.45), RIDGE - 3, nap(22.15));

// Vlakke steunberen tussen de traveeën van de langsgevels (plaats uit de perspectief-fit op
// de zuidgevelfoto), 0,9 m breed en 0,4 m diep, met een afzaat onder de goot.
const BUTTRESS_U = [-9.42, -4.18, 1.07, 6.31, 11.56];
const sideButtress = (u, s) => {
  const v0 = s * (W.v - 0.2), v1 = s * (W.v + 0.4);
  const top = 9.4;
  const n = Math.hypot(1, 1);
  // afzaat: z <= top - (|v| - W.v) (45 graden naar buiten)
  return prism(rect(u - 0.45, Math.min(v0, v1), u + 0.45, Math.max(v0, v1)), B, top + 1).trimByPlane([0, -s / n, -1 / n], -(top + W.v) / n);
};
// Diagonale hoeksteunberen (BAG: 1,2 m uit de hoek, 0,9 m breed) in drie geledingen.
const cornerButtress = (su, sv) => {
  const c = [su * W.u, sv * W.v], d = [su / Math.SQRT2, sv / Math.SQRT2], p = [-d[1], d[0]];
  const part = (s1, z1) => {
    const poly = [[-0.8, -0.45], [s1, -0.45], [s1, 0.45], [-0.8, 0.45]].map(([s, t]) => [c[0] + d[0] * s + p[0] * t, c[1] + d[1] * s + p[1] * t]);
    // afzaat van 50 graden naar buiten: z <= z1 - 1.2 (s - (s1 - 0.6))
    const k = 1.2, n = Math.hypot(k, 1);
    return prism(poly, B, z1 + 2).trimByPlane([-(k * d[0]) / n, -(k * d[1]) / n, -1 / n], -(z1 + k * (s1 - 0.6) + k * (d[0] * c[0] + d[1] * c[1])) / n);
  };
  return union([part(1.2, 3.4), part(0.85, 6.6), part(0.5, 9.2)]);
};
const buttresses = [];
for (const s of [-1, 1]) for (const u of BUTTRESS_U) buttresses.push(sideButtress(u, s));
for (const su of [-1, 1]) for (const sv of [-1, 1]) buttresses.push(cornerButtress(su, sv));
// Trap voor de verhoogde westdeur: wig van 0,9 m aan de gevel naar 0,3 m, 1,5 m diep.
const stair = hull([
  ...[-1.1, 1.1].flatMap((v) => [[-W.u + 0.2, v, B], [-W.u - 1.5, v, B], [-W.u + 0.2, v, 0.9], [-W.u - 0.1, v, 0.9], [-W.u - 1.5, v, 0.3]]),
]);
let church = union([walls, roof, kraag, chimney, ...buttresses, stair]);

const cuts = [];
// Langsgevels: blinde westelijke travee met hoge spitsboognis, vijf hoge spitsboogvensters
// en een deur onder het westelijkste venster.
const WINDOW_U = [-6.8, -1.55, 3.69, 8.94, 14.18];
for (const s of [-1, 1]) {
  for (const u of WINDOW_U) cuts.push(niche([u, s * W.v], [0, s], 1.6, 4.3, 9.3));
  cuts.push(niche([-13.1, s * W.v], [0, s], 1.8, 4.9, 10.0));
  cuts.push(niche([-6.85, s * W.v], [0, s], 1.3, 0, 2.9));
}
// Westgevel: verhoogde spitsboogdeur boven de trap en een hoge blinde spitsboognis.
cuts.push(niche([-W.u, 0], [-1, 0], 1.25, 0.9, 3.9));
cuts.push(niche([-W.u, 0], [-1, 0], 1.8, 5.3, 10.3));
// Oostgevel: één hoog spitsboogvenster (interieurfoto naar het oosten) boven een blinde nis.
cuts.push(niche([W.u, 0], [1, 0], 1.6, 5.0, 9.9));
cuts.push(niche([W.u, 0], [1, 0], 1.2, 0.6, 3.4));
church = church.subtract(union(cuts));

// ---------- vrijstaande toren ----------
// BAG: 5,85 x 5,88 m. Maaiveld NAP +3,15 m (z = -0,3 in het kerkstelsel). Drie geledingen
// die elk 0,09 m per kant versnijden (foto's), muur tot NAP +18,3 m. Tentdak uit het AHN:
// vlakken van 2,4 m per m (67 graden) met een opgewipte voet van 45 graden, gootlijn NAP
// +18,9 m, 0,3 m overstek. Lantaarn 1,3 m breed, uivormige bekroning tot NAP +27,1 m en een
// naald tot NAP +29,3 m (AHN-top 29,4).
const T = { x: 2.925, y: 2.937 };
const stage = (inset, z0, z1) => prism(rect(-T.x + inset, -T.y + inset, T.x - inset, T.y - inset), z0, z1);
const T_TOP = nap(18.6);
const shaft = union([stage(0, B, nap(3.85)), stage(0.07, B, nap(9.15)), stage(0.16, B, nap(14.05)), stage(0.25, B, T_TOP)]);
const tw = { x: T.x - 0.25, y: T.y - 0.25 };
const T_OVER = 0.3;
const tRoofRect = rect(-tw.x - T_OVER, -tw.y - T_OVER, tw.x + T_OVER, tw.y + T_OVER);
const pyramid = (k, c) => roofed(tRoofRect, [[k, 0, c], [-k, 0, c], [0, k, c], [0, -k, c]], nap(18.0));
// z = c - k r op afstand r van het midden; hoofdvlak door (2,33; NAP 19,55), voet door (2,98; NAP 18,9).
const R_EDGE = tw.x + T_OVER;
const mainRoof = pyramid(2.4, nap(19.55) + 2.4 * 2.33);
const flare = pyramid(1.0, nap(18.9) + R_EDGE);
const T_FASCIA = nap(18.6);
const tRoof = union([mainRoof, flare]).trimByPlane([0, 0, 1], T_FASCIA);
const tKraag = hull([...rect(-tw.x, -tw.y, tw.x, tw.y).map(([x, y]) => [x, y, T_FASCIA - T_OVER]), ...tRoofRect.map(([x, y]) => [x, y, T_FASCIA + 0.01])]);
const LANT_BOT = nap(23.0), LANT_TOP = nap(25.3);
const lantern = prism(rect(-0.65, -0.65, 0.65, 0.65), LANT_BOT, LANT_TOP);
const onion = dome([0, 0], [[0.62, LANT_TOP - 0.01], [0.75, LANT_TOP + 0.25], [0.75, LANT_TOP + 0.55], [0.55, LANT_TOP + 1.0], [0.28, LANT_TOP + 1.45], [0.2, nap(27.1)]], 32);
const needle = hull([
  ...Array.from({ length: 8 }, (_, k) => [0.28 * Math.cos((k * Math.PI) / 4 + Math.PI / 8), 0.28 * Math.sin((k * Math.PI) / 4 + Math.PI / 8), nap(26.9)]),
  [0, 0, nap(29.3)],
]);
let tower = union([shaft, tRoof, tKraag, lantern, onion, needle]);

// Nissen in de torengevels. Zijde e (+x) wijst naar het noordoosten, naar de kerk.
const tCuts = [];
const faceAt = (side, z) => {
  const inset = z < nap(3.85) ? 0 : z < nap(9.15) ? 0.07 : z < nap(14.05) ? 0.16 : 0.25;
  return side === "n" || side === "s" ? T.y - inset : T.x - inset;
};
const tn = (side, at, w, z0, z1, depth = 0.35) => {
  const d = faceAt(side, (z0 + z1) / 2);
  const [p, o] = { n: [[at, d], [0, 1]], s: [[at, -d], [0, -1]], e: [[d, at], [1, 0]], w: [[-d, at], [-1, 0]] }[side];
  return niche(p, o, w, z0, z1, depth);
};
// Uurwerk: achthoekige nis van 1,2 m met een punt boven, 0,2 m diep.
const clock = (side) => {
  const d = faceAt(side, nap(17.5)), pts = [];
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 2 + (k * Math.PI) / 4;
    for (const dd of [-0.2, 0.6]) pts.push([0.6 * Math.cos(a), dd, nap(17.5) + 0.6 * Math.sin(a)]);
  }
  const o = { n: [0, 1], s: [0, -1], e: [1, 0], w: [-1, 0] }[side];
  const at = { n: [0, d], s: [0, -d], e: [d, 0], w: [-d, 0] }[side];
  return hull(pts).rotate([0, 0, (Math.atan2(-o[0], o[1]) * 180) / Math.PI]).translate([...at, 0]);
};
for (const s of ["n", "e", "s", "w"]) {
  for (const y of [-0.85, 0.85]) tCuts.push(tn(s, y, 0.8, nap(15.05), nap(16.75)));
  tCuts.push(clock(s));
}
tCuts.push(tn("e", 0, 1.2, B, nap(5.75)));
// Lantaarn: een open boog op elke zijde als nis.
for (const [o, at] of [[[1, 0], [0.65, 0]], [[-1, 0], [-0.65, 0]], [[0, 1], [0, 0.65]], [[0, -1], [0, -0.65]]]) tCuts.push(niche(at, o, 0.7, nap(23.75), nap(25.05), 0.2));
tower = tower.subtract(union(tCuts));
// Torenmidden in het kerkstelsel uit de BAG-contour.
const TOWER_AT = [8.153, -41.096], TOWER_DEG = 48.53;
tower = tower.rotate([0, 0, TOWER_DEG]).translate([...TOWER_AT, 0]);

for (const [name, s] of [["kerk", church], ["toren", tower]]) {
  const pieces = s.decompose();
  if (process.argv.includes("--components")) for (const c of pieces) console.log(name, "component", c.volume(), c.boundingBox());
  if (pieces.length !== 1) throw new Error(`${name}: verwacht één gesloten deel, kreeg ${pieces.length}`);
}

// Maaiveldpunten 0,8 m buiten de langsgevels (tussen de steunberen) en voor de kopse
// gevels naast de trap; de toren staat 0,3 m lager en zakt daardoor iets verder in.
const groundSamplePoints = [
  [-12.5, -6.0], [-1.5, -6.0], [3.7, -6.0], [8.9, -6.0],
  [-12.5, 6.0], [-1.5, 6.0], [3.7, 6.0], [8.9, 6.0],
  [-17.6, -2.6], [-17.6, 2.6], [17.6, -2.6], [17.6, 2.6],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church], ["building:toren", tower]],
  catalog: {
    name: "Bartholomeuskerk Beerta",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.1895100000026468", "NL.IMBAG.Pand.1895100000026467"],
    description:
      "Laatgotische zaalkerk (1506-1508) onder een steil dak met schilden, hoeksteunberen en spitsboogvensters, met ten zuiden de vrijstaande toren van 1806 met tentdak, lantaarn en naald; oorsprong RD (269299,24, 577841,04) in het midden van de kerk, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      towerGroundNapM: 3.15,
      churchEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      churchRidgeNapM: 21.25,
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchHipPitchDeg: +((Math.atan(KH) * 180) / Math.PI).toFixed(1),
      churchLengthM: 2 * W.u,
      churchWidthM: 2 * W.v,
      chimneyTopNapM: 22.15,
      towerBaseM: [2 * T.x, 2 * T.y],
      towerEaveNapM: 18.9,
      towerRoofPitchDeg: +((Math.atan(2.4) * 180) / Math.PI).toFixed(1),
      towerOnionTopNapM: 27.1,
      towerNeedleTopNapM: 29.3,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000026468",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000026467",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8868",
      "https://nl.wikipedia.org/wiki/Kerk_van_Beerta",
      "https://reliwiki.nl/index.php/Beerta,_Hoofdstraat_263_-_Bartholomeuskerk",
      "https://commons.wikimedia.org/wiki/Category:Bartholomeuskerk,_Beerta",
      "https://commons.wikimedia.org/wiki/File:Beerta_Kerk.JPG",
      "https://commons.wikimedia.org/wiki/File:Bartholomeuskerk_Beerta_5.jpg",
      "https://commons.wikimedia.org/wiki/File:Bartholomeuskerk_Beerta_6.jpg",
      "https://commons.wikimedia.org/wiki/File:Ext._v.h.Z.W._en_v.h.N._-_Beerta_-_20029624_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Interieur_naar_het_oosten_-_Beerta_-_20029629_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk,_vrijstaande_toren_Beerta_1.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vrijstaande_kerktoren_met_zicht_op_de_zuidoostgevel_-_Beerta_-_20364963_-_RCE.jpg",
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
