// Sint-Nicolaaskerk (Appingedam, Solwerderstraat 45): voormalige rooms-katholieke kerk,
// neogotische zaalkerk uit 1900-1901 naar ontwerp van G.A. Ebbers en A.J. van Schaik (op de
// plek van een kerk uit 1859; de BAG noemt 1760). Sinds 1999 restaurant De Basiliek.
// Schip onder een steil zadeldak (58 graden) met een stenen topgevel aan de straatkant,
// korte dwarsarmen met eigen topgevels, een vijfzijdig gesloten koor (halve tienhoek) onder
// een schilddak dat in de nok van het schip uitloopt, steunberen tussen de traveeën en op
// de koorhoeken, en een lage sacristie met zadeldak en schoorsteen tegen het koor. In de
// voorgevel staat een vooruitspringend ingangsportaal met diagonale steunberen en een
// spitse wimperg; daaruit rijst de zeer slanke toren op: vierkant, boven de nok achtkant, met
// een achtkante klokkenverdieping met galmgaten en een achtkante naaldspits.
//
// Gebouwstelsel: +X (u) langs de nok van de voorgevel (zuid) naar het koor (noord), 101,8
// graden linksom vanaf RD-oost (gemeten langs beide langsgevels van de BAG-contour), +Y (v)
// naar het westen; v = 0 op de nok. z = 0 op NAP +1,15 m: het laagste maaiveldpunt van de
// groundSamplePoints (NAP +1,55 m) min de 0,4 m groundOffset; het maaiveld loopt van
// NAP +2,3 m aan de straat naar NAP +1,3 m achter het koor.
// Contour uit BAG-pand 0003100000119902, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m;
// toren, portaal, vensters en steunberen uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-nicolaaskerk-appingedam";
const B = -0.3;
const GROUND_NAP = 1.15;
const ORIGIN = [253061.26, 593808.45];
const AXIS_DEG = 101.8;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];
const h = (nap) => +(nap - GROUND_NAP).toFixed(3);

// Prisma onder een stel dakvlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
const deg = Math.PI / 180;
// Lokaal stelsel van een gevel: x langs de gevel, -y naar buiten; draai naar de buitennormaal phi.
const onWall = (m, u, v, phi) => m.rotate([0, 0, phi + 90]).translate([u, v, 0]);
// Blinde nis met spitse boog: breedte w, van z0 tot de top z1, diepte d achter het geveloppervlak.
const niche = (u, v, phi, w, z0, z1, d = 0.35) => {
  const r = w / 2;
  const p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const y of [-0.3, d]) p.push([a, y, b]);
  return onWall(hull(p), u, v, phi);
};
// Steunbeer: w breed, d diep, tot top met een afzaat van 45 graden tegen de muur.
const buttress = (u, v, phi, top, w = 0.6, d = 0.45) => {
  const r = w / 2;
  const body = hull([
    ...[-r, r].flatMap((x) => [[x, -d, B], [x, 0.2, B], [x, -d, top], [x, 0.2, top], [x, 0.2, top + d + 0.2]]),
  ]);
  return onWall(body, u, v, phi);
};

// ---------- schip: 21,9 x 7,86 m, goot NAP +8,45, nok NAP +14,66 (3D BAG en AHN) ----------
const W = 3.93; // halve breedte tussen de buitenmuren
const U0 = -12.95; // voorgevel
const U1 = 9.45; // aanzet van het koor
const EAVE = h(8.45);
const RIDGE = h(14.66);
const K = (RIDGE - EAVE) / W; // 1,58: 57,7 graden
const OVER = 0.3;
const ZF = EAVE - OVER * K; // onderkant dakvlak op de overstek
const FASCIA = ZF - 0.25;
// z <= RIDGE - K|v|: [0,-K,RIDGE] begrenst de westkant (v > 0), [0,K,RIDGE] de oostkant.
const navePlanes = [[0, -K, RIDGE], [0, K, RIDGE]];
const walls = prism(rect(U0, -W, U1, W), B, EAVE);
const naveRoof = roofed(rect(U0 + 0.35, -W - OVER, U1, W + OVER), navePlanes).trimByPlane([0, 0, 1], FASCIA);
const naveKraag = hull([...ring(rect(U0 + 0.35, -W, U1, W), FASCIA - OVER), ...ring(rect(U0 + 0.35, -W - OVER, U1, W + OVER), FASCIA + 0.01)]);
// Stenen topgevel aan de straat, 0,4 m boven het dakvlak.
const frontGable = roofed(rect(U0, -W, U0 + 0.5, W), navePlanes.map(([a, b, c]) => [a, b, c + 0.4]));

// ---------- koor: halve tienhoek op de breedte van het schip, iets ingekort (BAG) ----------
const E = 0.93;
const apsePt = (t, R = W, e = E) => [U1 + R * Math.cos(t * deg) * e, R * Math.sin(t * deg)];
const ANG = [-90, -54, -18, 18, 54, 90];
const apsePoly = [[U1 - 0.5, -W], ...ANG.map((t) => apsePt(t)), [U1 - 0.5, W]];
const apseOut = ANG.map((t) => apsePt(t, W + OVER, 0.94));
const apseWalls = prism(apsePoly, B, EAVE);
const apseRoof = hull([...ring(apseOut, ZF), [U1, 0, RIDGE]]).trimByPlane([0, 0, 1], FASCIA);
const apseKraag = hull([...ring(ANG.map((t) => apsePt(t)), FASCIA - OVER), ...ring(apseOut, FASCIA + 0.01)]);

// ---------- dwarsarmen: u 2,55..7,65, goot NAP +8,35, nok NAP +12,6 ----------
const TU0 = 2.55, TU1 = 7.65, TC = (TU0 + TU1) / 2;
const TW = 6.55, TE = -6.6; // westelijke en oostelijke topgevel
const T_EAVE = h(8.35);
const T_RIDGE = h(12.6);
const KT = (T_RIDGE - T_EAVE) / (TC - TU0);
const tPlanes = [[KT, 0, T_RIDGE - KT * TC], [-KT, 0, T_RIDGE + KT * TC]];
const TZF = T_EAVE - OVER * KT;
const T_FASCIA = TZF - 0.25;
const tWalls = prism(rect(TU0, TE, TU1, TW), B, T_EAVE);
const tRoof = roofed(rect(TU0 - OVER, TE + 0.5, TU1 + OVER, TW - 0.5), tPlanes).trimByPlane([0, 0, 1], T_FASCIA);
const tKraag = hull([...ring(rect(TU0, TE + 0.5, TU1, TW - 0.5), T_FASCIA - OVER), ...ring(rect(TU0 - OVER, TE + 0.5, TU1 + OVER, TW - 0.5), T_FASCIA + 0.01)]);
const tGables = [rect(TU0, TW - 0.5, TU1, TW), rect(TU0, TE, TU1, TE + 0.5)].map((p) => roofed(p, tPlanes.map(([a, b, c]) => [a, b, c + 0.4])));

// ---------- sacristie tegen de oostkant van het koor: zadeldak langs u, nok NAP +8,2 ----------
const SV = -6.53; // nok
const S_RIDGE = h(8.2);
const sPlanes = [[0, -1, S_RIDGE + SV], [0, 1, S_RIDGE - SV]]; // z <= S_RIDGE - |v - SV|
const sacristy = roofed(rect(7.33, -8.72, 13.09, -4.35), sPlanes);
const sLink = roofed(rect(7.33, -4.45, 9.6, -3.8), sPlanes);
const chimney = prism(rect(12.15, SV - 0.45, 13.0, SV + 0.45), B, S_RIDGE + 1.45);

// ---------- strook aan de oostkant van de voorgevel (BAG) met hoekpijler tot NAP +8,5 ----------
const eastStrip = roofed(rect(-12.76, -5.28, -8.47, -3.8), navePlanes);
const cornerPier = prism(rect(-12.76, -5.28, -11.2, -3.8), B, h(8.5));

// ---------- portaal en toren ----------
const TOWER = [-13.55, 0];
const PU0 = -14.6; // voorkant portaal en torenschacht
const PH = 2.5; // helling van de wimperg
const P_TOP = h(7.25); // goothoogte van het portaal
const portal = roofed(rect(PU0, -1.55, U0 + 0.4, 1.55), [[0, -PH, P_TOP + PH * 1.55], [0, PH, P_TOP + PH * 1.55]]);
const oct = (ap) => circle(TOWER, ap / Math.cos(22.5 * deg), 8, 22.5 * deg);
const SQ_TOP = h(13.65); // vierkante schacht tot vlak onder de nok
const BELFRY0 = h(15.7);
const SPIRE0 = h(17.6);
const TIP = h(21.4);
const shaft = prism(rect(PU0, -1.05, PU0 + 2.1, 1.05), B, SQ_TOP);
const octShaft = prism(oct(1.05), SQ_TOP - 0.1, SPIRE0);
const belfryBand = union([hull([...ring(oct(1.05), BELFRY0 - 0.45), ...ring(oct(1.2), BELFRY0 - 0.3)]), prism(oct(1.2), BELFRY0 - 0.3, BELFRY0)]);
const spireKraag = hull([...ring(oct(1.05), SPIRE0 - 0.25), ...ring(oct(1.3), SPIRE0)]);
const spire = hull([...ring(oct(1.3), SPIRE0), [TOWER[0], TOWER[1], TIP]]);

// ---------- steunberen ----------
const BT = 5.3;
const buttresses = [
  ...[-8.71, -4.86, -1.02, 9.2].map((u) => buttress(u, W, 90, BT)),
  ...[-4.86, -1.02].map((u) => buttress(u, -W, -90, BT)),
  ...[-54, -18, 18, 54].map((t) => buttress(...apsePt(t), t, BT)),
  buttress(U0 + 0.28, W, 90, 6.2, 0.5, 0.4), // hoekpijler voorgevel west
  ...[[1.55, 135], [-1.55, -135]].map(([v, phi]) => buttress(PU0, v, phi, 4.6, 0.6, 0.6)), // diagonale beren portaal
];

let solid = union([
  walls, naveRoof, naveKraag, frontGable,
  apseWalls, apseRoof, apseKraag,
  tWalls, tRoof, tKraag, ...tGables,
  sacristy, sLink, chimney,
  eastStrip, cornerPier,
  portal, shaft, octShaft, belfryBand, spireKraag, spire,
  ...buttresses,
]);

// ---------- vensters en deuren als blinde nissen ----------
const cuts = [];
// Langsgevels: spitsboogvensters tussen de steunberen.
for (const u of [-10.6, -6.8, -2.9, 0.78]) cuts.push(niche(u, W, 90, 1.2, 2.7, 6.4));
for (const u of [-6.8, -2.9, 0.78]) cuts.push(niche(u, -W, -90, 1.2, 2.7, 6.4));
// Koor: drie tweelichtvensters in de middelste zijden.
for (const [t0, t1] of [[-54, -18], [-18, 18], [18, 54]]) {
  const [p, q] = [apsePt(t0), apsePt(t1)];
  const phi = Math.atan2(-(q[0] - p[0]), q[1] - p[1]) / deg; // buitennormaal van een linksom lopende zijde
  cuts.push(niche((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, phi, 1.6, 3.0, 6.4));
}
// Dwarsarmen: hoge lancet in elke topgevel, een venster in de zijmuren.
cuts.push(niche(TC, TW, 90, 1.3, 2.3, 8.6), niche(TC, TE, -90, 1.3, 2.3, 8.6));
cuts.push(niche(TU0, 5.25, 180, 1.0, 2.7, 5.9), niche(TU1, 5.25, 0, 1.0, 2.7, 5.9), niche(TU0, -5.25, 180, 1.0, 2.7, 5.9));
// Voorgevel: hoge lancet met een tweelichtvenster eronder aan weerszijden van het portaal.
for (const v of [-2.75, 2.75]) cuts.push(niche(U0, v, 180, 1.05, 4.9, 6.9), niche(U0, v, 180, 1.0, 3.0, 4.3));
// Portaal: spitsboogdeur; torenschacht: smal venster.
cuts.push(niche(PU0, 0, 180, 1.8, h(2.3), h(6.6), 0.4));
cuts.push(niche(PU0, 0, 180, 0.5, 9.4, 11.2, 0.25));
// Klokkenverdieping: een galmgat in elk van de acht zijden.
for (let k = 0; k < 8; k++) {
  const phi = k * 45;
  cuts.push(niche(TOWER[0] + 1.05 * Math.cos(phi * deg), TOWER[1] + 1.05 * Math.sin(phi * deg), phi, 0.45, BELFRY0 + 0.3, SPIRE0 - 0.35, 0.25));
}
// Sacristie: twee kleine spitsboognissen in de noordgevel.
cuts.push(niche(13.09, -7.15, 0, 0.5, 4.2, 5.4, 0.3), niche(13.09, -5.9, 0, 0.5, 4.2, 5.4, 0.3));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,5..1 m buiten de muren; niet achter het koor, waar het terrein 0,3 m lager ligt.
const groundSamplePoints = [
  [-10.6, 4.9], [-6.8, 4.9], [-2.9, 4.9], [1, 4.9], [5.1, 7.3],
  [-6.8, -5.9], [-2.9, -4.9], [1, -4.9], [4, -7.3],
  [-15.3, 0], [-13.8, -2.5], [10.5, 4.7],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Nicolaaskerk Appingedam",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0003100000119902"],
    description:
      "Neogotische zaalkerk (1900-1901) met dwarsarmen, vijfzijdig koor, sacristie en een slanke toren boven het ingangsportaal in de voorgevel; oorsprong op de nok halverwege het schip, +X naar het koor (noord), maaiveld NAP +1,15 m onder z = 0.",
    realWorld: {
      groundNapM: 1.55,
      naveEaveNapM: 8.45,
      naveRidgeNapM: 14.66,
      transeptRidgeNapM: 12.6,
      sacristyRidgeNapM: 8.2,
      belfryBaseNapM: 15.7,
      spireBaseNapM: 17.6,
      spireTipNapM: 21.4,
      naveWidthM: 7.86,
      lengthM: 27.8,
    },
    sources: [
      "https://www.dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0009.php",
      "https://www.openstreetmap.org/way/114656637",
      "https://commons.wikimedia.org/wiki/File:Building_in_Appingedam_06.JPG",
      "https://commons.wikimedia.org/wiki/File:Appingedam_-_Sint-Nicolaaskerk_-_achterzijde.jpg",
      "https://commons.wikimedia.org/wiki/File:Appingedam_-_Solwerderstraat_45-47.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000119902",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL op 1:100 en 1:1000 uit de STL op de gekozen schaal.
const i = process.argv.indexOf("--out");
const root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models");
const dir = path.join(root, slug);
const input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`));
const n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`);
const j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
