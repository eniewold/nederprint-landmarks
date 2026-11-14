// Kerk van Den Horn (gemeente Westerkwartier): eenvoudige bakstenen zaalkerk uit 1862 in eclectische
// stijl, van de Stichting Oude Groninger Kerken. Het schip heeft een zadeldak dat aan de achterkant
// (noordnoordwest) in een schild afloopt. De langsgevels zijn met lisenen in vijf vlakken verdeeld,
// elk met een halfrond venster; het voorste venster is dichtgezet. De voorgevel op het zuidzuidoosten
// is een klokgevel tussen twee hoekpijlers met een siervaas, met een deur tussen twee hoge vensters
// en een blinde boognis in de top. Direct achter de gevel staat de dakruiter: een beschoten voet met
// kroonlijst en fronton, een open klokkenstoel met rondbogen en een spits met een uitgezwenkte voet.
//
// Gebouwstelsel: +X (u) langs de nok van de voorgevel naar het achterschild (114,1 graden, uit beide
// langsgevels van BAG-pand 0056100000000620 en de nok in het AHN), +Y (v) 90 graden linksom, naar het
// westen (de slootkant); z = 0 op het maaiveld rond de kerk, NAP +0,35 m (AHN dtm_05m 0,2 tot 0,5).
// Contour uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit) en de 3D BAG (LoD2.2);
// gevelindeling, pijlers, vazen en de opbouw van de dakruiter geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-den-horn";
const B = -0.3;
const GROUND_NAP = 0.35;
const nap = (h) => h - GROUND_NAP;
// Midden van de BAG-contour.
const ORIGIN = [225892.11, 582942.21];
const AXIS_DEG = 114.1;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 30) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// Gesloten veelhoek in het (v, z)-vlak, als plaat van u0 tot u1 (dwars op de as).
const vzSlab = (poly, u0, u1) =>
  prism(poly, 0, u1 - u0).warp((p) => {
    const [x, y, z] = p;
    p[0] = u0 + z;
    p[1] = x;
    p[2] = y;
  });

// Achtzijdige ring op hoogte z.
const oct = (cx, cy, r, z) => Array.from({ length: 8 }, (_, k) => [cx + r * Math.cos((k * Math.PI) / 4 + Math.PI / 8), cy + r * Math.sin((k * Math.PI) / 4 + Math.PI / 8), z]);

// ---------- schip: 20,42 x 8,26 m (BAG) ----------
// AHN-vlakfit: dakvlakken 0,993 (west) en 0,946 (oost) m per m, gemiddeld 0,97 (44,1 graden; 3D BAG
// 43,7 en 44,7), nok NAP +9,50 m op de as. Achterschild 1,10 m per m (47,7 graden; AHN-lengteprofiel
// 1,12 tot 1,15, 3D BAG 48,2) met dezelfde gootlijn; het nokeinde ligt op u = 6,6 m.
const W = 4.13, U_F = -10.21, U_R = 10.21;
const RIDGE = nap(9.5);
const K = 0.97;
const DROP = K * W;
const U_HIP = 6.6;
const KH = DROP / (U_R - U_HIP);
const EAVE = RIDGE - DROP;
const OVER = 0.3;
const overH = (K * OVER) / KH;
const roofPlanes = [
  [0, K, RIDGE],
  [0, -K, RIDGE],
  [-KH, 0, RIDGE + KH * U_HIP],
];
const extPoly = rect(U_F, -W - OVER, U_R + overH, W + OVER);
const FASCIA = RIDGE - K * (W + OVER) - 0.2; // onderkant van de goot
const walls = prism(rect(U_F, -W, U_R, W), B, EAVE);
const roof = roofed(extPoly, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...rect(U_F, -W, U_R, W).map(([u, v]) => [u, v, FASCIA - OVER]), ...extPoly.map(([u, v]) => [u, v, FASCIA + 0.01])]);

// Lisenen (0,6 m breed, 0,2 m voor de gevel) op de grenzen van de vijf vlakken en op de achterhoeken.
const PIL_W = 0.6, PIL_D = 0.2;
const PIER = 1.0, PIER_OUT = 0.2; // hoekpijlers van de voorgevel, 0,2 m voor beide gevelvlakken
const U_PIER = U_F - PIER_OUT + PIER; // achterkant van de pijler
const BAY = (U_R - U_PIER) / 5;
const pilasters = [];
for (const s of [-1, 1]) {
  for (let k = 1; k < 5; k++) {
    const u = U_PIER + k * BAY;
    pilasters.push(prism(rect(u - PIL_W / 2, s > 0 ? W - 0.1 : -W - PIL_D, u + PIL_W / 2, s > 0 ? W + PIL_D : -W + 0.1), B, FASCIA));
  }
  // achterhoek: lisene om de hoek, op de langsgevel en op de achtergevel
  pilasters.push(prism(rect(U_R - PIL_W, s > 0 ? W - 0.1 : -W - PIL_D, U_R + PIL_D, s > 0 ? W + PIL_D : -W + 0.1), B, FASCIA));
  pilasters.push(prism(rect(U_R - 0.1, s > 0 ? W - PIL_W : -W - PIL_D, U_R + PIL_D, s > 0 ? W + PIL_D : -W + PIL_W), B, FASCIA));
}

// ---------- voorgevel: klokgevel tussen hoekpijlers ----------
// Pijlers 1,0 x 1,0 m tot NAP +7,2 m met een dekplaat tot +7,45 (AHN 7,4 tot 7,6) en een siervaas
// tot circa NAP +8,4 m (AHN 8,4). De gevel tussen de pijlers loopt vanaf NAP +7,2 m in een holle
// curve omhoog tot het middendeel van 2,1 m breed, dat tot de kroonlijst van de dakruiter reikt
// (NAP +10,2 m; AHN 8,1 tot 9,1 op 2 m uit het midden). De topgevel is 0,9 m dik.
const PIER_IN = W + PIER_OUT - PIER; // binnenkant van de pijler, |v|
const PIER_TOP = nap(7.2), CAP_TOP = nap(7.45);
const GABLE_TOP = nap(10.2), GABLE_HALF = 1.05, GABLE_T = 0.9;
const shoulder = (t) => PIER_TOP + (GABLE_TOP - PIER_TOP) * (1 - Math.sqrt(Math.max(0, 1 - t)));
const gablePoly = [[-PIER_IN, EAVE - 1], [PIER_IN, EAVE - 1]];
for (let i = 0; i <= 14; i++) {
  const t = i / 14;
  gablePoly.push([PIER_IN - t * (PIER_IN - GABLE_HALF), shoulder(t)]);
}
for (let i = 14; i >= 0; i--) {
  const t = i / 14;
  gablePoly.push([-(PIER_IN - t * (PIER_IN - GABLE_HALF)), shoulder(t)]);
}
const gable = vzSlab(gablePoly, U_F, U_F + GABLE_T);
const piers = [], urns = [];
for (const s of [-1, 1]) {
  const v0 = s > 0 ? PIER_IN : -W - PIER_OUT, v1 = s > 0 ? W + PIER_OUT : -PIER_IN;
  const pr = rect(U_F - PIER_OUT, v0, U_PIER, v1);
  piers.push(prism(pr, B, PIER_TOP));
  const capR = rect(U_F - PIER_OUT - 0.12, v0 - 0.12, U_PIER + 0.12, v1 + 0.12);
  piers.push(hull([...pr.map(([u, v]) => [u, v, PIER_TOP - 0.12]), ...capR.map(([u, v]) => [u, v, PIER_TOP + 0.01])]));
  piers.push(prism(capR, PIER_TOP, CAP_TOP));
  const cu = (U_F - PIER_OUT + U_PIER) / 2, cv = (v0 + v1) / 2;
  urns.push(hull([...oct(cu, cv, 0.3, CAP_TOP - 0.02), ...oct(cu, cv, 0.45, CAP_TOP + 0.4), ...oct(cu, cv, 0.2, nap(8.4))]));
}

// ---------- dakruiter ----------
// Midden op u = -9,16 (AHN-top op u = -9,2, v = 0,1), voorvlak gelijk met de voorgevel.
// Beschoten voet 2,1 x 2,1 m tot de kroonlijst op NAP +10,2 m (0,2 m overstek op een kraag, tot +10,45),
// met een fronton op voor- en achterzijde tot NAP +11,05 m (AHN 10,0 tot 10,6 rond de voet).
// Klokkenstoel 1,7 x 1,7 m tot NAP +13,25 m met een kroonlijst tot +13,45 (AHN 13,0 tot 13,5), op elke
// zijde een rondboog als blinde nis. Spits met een uitgezwenkte vierkante voet tot NAP +14,35 m en
// een achtkante naald tot NAP +17,9 m (AHN 17,6 in de hoogste cel; top geschat uit de verhoudingen op foto).
const RU = U_F + 1.05, RB = 1.05, RC = 0.2;
const baseR = rect(RU - RB, -RB, RU + RB, RB);
const corR = rect(RU - RB - RC, -RB - RC, RU + RB + RC, RB + RC);
const COR_BOT = GABLE_TOP, COR_TOP = nap(10.45);
const KP = 0.5; // fronton 26,6 graden
const PED_TOP = COR_TOP + KP * (RB + RC);
const rBase = prism(baseR, nap(8.0), COR_BOT);
const rKraag = hull([...baseR.map(([u, v]) => [u, v, COR_BOT - RC]), ...corR.map(([u, v]) => [u, v, COR_BOT + 0.01])]);
const rCornice = prism(corR, COR_BOT, COR_TOP);
const rPed = roofed(corR, [[0, KP, PED_TOP], [0, -KP, PED_TOP]], COR_TOP - 0.01);
const BH = 0.85, B_TOP = nap(13.25), BC = 0.15, BC_TOP = nap(13.45);
const belR = rect(RU - BH, -BH, RU + BH, BH);
const belCR = rect(RU - BH - BC, -BH - BC, RU + BH + BC, BH + BC);
const belfry = prism(belR, COR_TOP, B_TOP);
const bKraag = hull([...belR.map(([u, v]) => [u, v, B_TOP - BC]), ...belCR.map(([u, v]) => [u, v, B_TOP + 0.01])]);
const bCornice = prism(belCR, B_TOP, BC_TOP);
const FLARE_TOP = nap(14.35), SPIRE_TOP = nap(17.9);
const flare = hull([...belCR.map(([u, v]) => [u, v, BC_TOP - 0.01]), ...rect(RU - 0.5, -0.5, RU + 0.5, 0.5).map(([u, v]) => [u, v, FLARE_TOP])]);
const needle = hull([...oct(RU, 0, 0.55, FLARE_TOP - 0.3), [RU, 0, SPIRE_TOP]]);
let ruiter = union([rBase, rKraag, rCornice, rPed, belfry, bKraag, bCornice, flare, needle]);
const bCuts = [];
for (const [p, o] of [[[RU - BH, 0], [-1, 0]], [[RU + BH, 0], [1, 0]], [[RU, BH], [0, 1]], [[RU, -BH], [0, -1]]]) bCuts.push(niche(p, o, 1.0, nap(11.3), nap(12.95)));
ruiter = ruiter.subtract(union(bCuts));

let church = union([walls, roof, kraag, ...pilasters, gable, ...piers, ...urns, ruiter]);

const cuts = [];
// Langsgevels: vijf vlakken met elk een halfrond venster; het voorste is dichtgezet (ondiepe nis).
for (const s of [-1, 1]) for (let k = 0; k < 5; k++) cuts.push(niche([U_PIER + (k + 0.5) * BAY, s * W], [0, s], 1.0, 1.4, 4.1, k === 0 ? 0.3 : 0.35));
// Voorgevel: deur met bovenlicht, twee hoge vensters ernaast, blinde boognis in de top.
cuts.push(niche([U_F, 0], [-1, 0], 1.2, B, 3.3));
for (const s of [-1, 1]) cuts.push(niche([U_F, s * 1.95], [-1, 0], 1.1, 1.5, 5.2));
cuts.push(niche([U_F, 0], [-1, 0], 1.0, nap(6.3), nap(9.4)));
// Achtergevel: twee blinde boognissen.
for (const s of [-1, 1]) cuts.push(niche([U_R, s * 1.9], [1, 0], 1.3, 1.3, 4.4));
church = church.subtract(union(cuts));

const pieces = church.decompose();
if (process.argv.includes("--components")) for (const c of pieces) console.log("component", c.volume(), c.boundingBox());
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,8 m buiten de langsgevels, voor de voorgevel en achter de achtergevel.
const groundSamplePoints = [
  [-6, 4.9], [0, 4.9], [6, 4.9],
  [-6, -4.9], [0, -4.9], [6, -4.9],
  [-11.1, -2], [-11.1, 0], [-11.1, 2],
  [11.0, -2], [11.0, 2],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Kerk van Den Horn",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0056100000000620"],
    description:
      "Zaalkerk uit 1862 met klokgevel tussen hoekpijlers met vazen, dakruiter met klokkenstoel en spits direct achter de gevel, lisenen en rondboogvensters, en een schild aan de achterkant; oorsprong RD (225892,11, 582942,21) in het midden van de BAG-contour, +X langs de nok van de voorgevel naar achteren.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: 9.5,
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      rearHipPitchDeg: +((Math.atan(KH) * 180) / Math.PI).toFixed(1),
      naveLengthM: +(U_R - U_F).toFixed(2),
      naveWidthM: 2 * W,
      pierTopNapM: 7.45,
      urnTopNapM: 8.4,
      gableTopNapM: 10.2,
      ruiterBaseM: [2 * RB, 2 * RB],
      ruiterPedimentTopNapM: +(GROUND_NAP + PED_TOP).toFixed(2),
      belfryM: [2 * BH, 2 * BH],
      belfryTopNapM: 13.45,
      spireTopNapM: 17.9,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000620",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://nl.wikipedia.org/wiki/Kerk_van_Den_Horn",
      "https://www.openstreetmap.org/way/278712302",
      "https://commons.wikimedia.org/wiki/File:Den_Horn_-_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Den_Horn_-_hervormde_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk_Den_Horn_2.jpg",
      "https://commons.wikimedia.org/wiki/File:Tsjerke_fan_Den_Horn.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuidgevel_-_Den_Horn_-_20410349_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_van_de_oostgevel_-_Den_Horn_-_20410350_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zicht_op_de_westgevel_-_Den_Horn_-_20410348_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zicht_op_de_noordwestgevel_-_Den_Horn_-_20410345_-_RCE.jpg",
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
