// Kerk van Noordwijk (Westerkwartier, Groningen), hervormde kerk op de kerkheuvel midden in het dorp, eigendom
// van de Stichting Oude Groninger Kerken. Eenvoudige rechtgesloten zaalkerk van kloostermoppen in romanogotische
// stijl (begin veertiende eeuw, BAG-bouwjaar 1440), in 1868 rigoureus verbouwd en geheel in blokvorm gepleisterd,
// bij de restauratie van 2005 weer okergeel. Ongeveer 16 bij 7 m onder één steil zadeldak met verbrede
// gevelhoeken, schouderstukken en een gootlijst; vier spitsboogvensters in verdiepte boogvelden in de noord- en
// zuidmuur, de ingang in de noordmuur, in de oostgevel een halfrond venster en twee kleine rondboogvensters en
// op de top een postament. De westgevel is blind. Op het westeinde van de nok staat de houten dakruiter met
// uurwerk, een galmgat in elke zijde, een kroonlijst en een achtkante naaldspits met uitgezwenkte voet (luidklok
// van 1712, windwijzer in de vorm van een leeuw).
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 18,45 graden ten noorden van oost (BAG-
// langsgevels 18,1 en 18,5 graden, vlakfit van beide dakvlakken in AHN dsm_05m 18,55 graden), +Y (v) naar het
// noorden. Oorsprong in het midden van de BAG-contour, z = 0 op NAP +3,45 m, het maaiveld van de kerkheuvel
// direct langs de muren (AHN dtm_05m: zuid 3,5 tot 3,6, noord 3,3 tot 3,5, west en oost 3,5). De heuvel loopt
// binnen 6 m af naar NAP +3,0 tot 3,2; die zit in het PDOK-terrein en hoort niet in het model.
//
// Contour uit de BAG (16,1 bij 7,1 m), dakvlakken uit AHN dsm_05m (vlakfit: helling 1,25 zuid en 1,16 noord,
// gebruikt 1,2 = 50,2 graden voor beide; nok NAP +12,03), goot (DSM noord 7,6 tot 7,7), de dakruiter (kroonlijst
// NAP +14,4, DSM-maximum 16,83 op de naald) en het postament op de oostgevel (12,4) uit het DSM. Vensterindeling,
// boogvelden, deur, gevelvensters, schouderstukken, de vorm van de spits en de top van de naald geschat uit foto's
// op Wikimedia Commons (noord, noordwest, noordoost, zuidoost); de top van de naald valt tussen de rasterpunten.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-noordwijk";
const B = -0.6; // vlakke onderkant; de kerkheuvel loopt langs de noordwestzijde iets af
const GROUND_NAP = 3.45;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
const ORIGIN = [213164.24, 576258.77];
const AXIS_DEG = 18.45;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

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
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);
const octagon = (r, z) => Array.from({ length: 8 }, (_, k) => {
  const t = Math.PI / 8 + (k * Math.PI) / 4;
  return [D.u + r * Math.cos(t), D.v + r * Math.sin(t), z];
});

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const W = { u0: -8.05, u1: 8.05, s: -3.55, n: 3.55 }; // muren (BAG)
const RIDGE = nap(12.03), SLOPE = 1.2; // nok NAP +12,03, dakvlakken 50,2 graden
const roofAt = (v) => RIDGE - SLOPE * Math.abs(v);
const roofPlanes = [[0, SLOPE, RIDGE], [0, -SLOPE, RIDGE]];
const EAVE_OUT = 0.42; // overstek van dak en goot
const GUTTER_TOP = nap(7.65), GUTTER_H = 0.4; // bakgoot op klossen, bovenkant uit het DSM (noordzijde)
// Dakruiter: vierkante houten opbouw 1,9 m, kroonlijst NAP +14,4, achtkante naald tot NAP +18,8 (foto's).
const D = { u: -6.5, v: 0, half: 0.95, top: nap(14.4), cornice: 0.15 };
const SPIRE_TOP = nap(18.8);

const parts = [];
// ---------- schip ----------
parts.push(roofed(rect(W.u0, W.s, W.u1, W.n), roofPlanes));
// Bakgoot op klossen langs beide langsgevels: overstek tot de gootrand op een kraag van 45 graden; het
// dakvlak loopt tot de muur en de goot steekt er als opstaande rand boven uit.
const GB = GUTTER_TOP - GUTTER_H;
for (const sgn of [-1, 1]) {
  const vw = sgn * W.n, ve = sgn * (W.n + EAVE_OUT), vi = vw - 0.1 * sgn, pts = [];
  for (const u of [W.u0, W.u1]) pts.push([u, vi, GUTTER_TOP], [u, ve, GUTTER_TOP], [u, ve, GB], [u, vi, GB - (EAVE_OUT + 0.1)]);
  parts.push(hull(pts));
}
// Verbrede gevelhoeken (lisenen) tot onder de goot, met schouderstukken op een kraag van 45 graden die boven de
// goot uitkomen; topgevels 0,25 m boven het dakvlak en 0,5 m dik.
for (const [u0, u1] of [[W.u0, W.u0 + 0.6], [W.u1 - 0.6, W.u1]]) {
  for (const sgn of [-1, 1]) {
    const vIn = sgn * (W.n - 0.4), vOut = sgn * (W.n + 0.2), vEdge = sgn * (W.n + EAVE_OUT + 0.03);
    parts.push(prism(rect(u0, Math.min(vIn, vOut), u1, Math.max(vIn, vOut)), B, GB - 0.25));
    const pts = [];
    for (const u of [u0, u1]) pts.push([u, vIn, GB - 0.25], [u, vOut, GB - 0.25], [u, vEdge, GB - 0.25 + Math.abs(vEdge - vOut)], [u, vIn, GUTTER_TOP + 0.55], [u, vEdge, GUTTER_TOP + 0.55]);
    parts.push(hull(pts));
  }
}
for (const [u0, u1] of [[W.u0, W.u0 + 0.5], [W.u1 - 0.5, W.u1]]) parts.push(roofed(rect(u0, W.s, u1, W.n), raise(roofPlanes, 0.25)));
// Postament op de top van de oostgevel.
parts.push(prism(rect(W.u1 - 0.9, -0.45, W.u1, 0.45), RIDGE - 0.5, nap(12.6)));

// ---------- dakruiter ----------
{
  const sq = (h) => rect(D.u - h, D.v - h, D.u + h, D.v + h);
  parts.push(prism(sq(D.half), roofAt(D.half) - 0.3, D.top - 0.25));
  // kroonlijst op een kraag van 45 graden
  const w = D.half + D.cornice;
  parts.push(hull([...ring(sq(D.half), D.top - 0.25 - D.cornice), ...ring(sq(w), D.top - 0.25), ...ring(sq(w), D.top)]));
  // uitgezwenkte voet van de spits en achtkante naald
  parts.push(hull([...octagon(1.12, D.top - 0.05), ...octagon(0.78, D.top + 0.35)]));
  parts.push(hull([...octagon(0.78, D.top + 0.35), ...octagon(0.52, D.top + 0.85)]));
  parts.push(hull([...octagon(0.52, D.top + 0.85), [D.u, D.v, SPIRE_TOP]]));
}

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
// Spitsboogvensters in verdiepte boogvelden: zuid op vier traveeën, noord met de deur tussen de westelijke twee.
const WIN_U = [-6.65, -2.1, 2.05, 6.05];
for (const [vf, n] of [[W.s, [0, -1]], [W.n, [0, 1]]]) {
  for (const u of WIN_U) {
    cuts.push(niche([u, vf], n, 1.6, nap(4.55), nap(7.05), 0.3));
    cuts.push(niche([u, vf], n, 1.1, nap(4.75), nap(6.85), 0.55));
  }
}
// Noordingang met rondboog (hier spits voor de printbaarheid).
cuts.push(niche([-4.3, W.n], [0, 1], 1.5, B + 0.6, nap(6.25), 0.3));
cuts.push(niche([-4.3, W.n], [0, 1], 1.1, B + 0.6, nap(6.05), 0.5));
// Oostgevel: halfrond venster boven de goothoogte en twee kleine rondboogvensters.
cuts.push(niche([W.u1, 0], [1, 0], 1.9, nap(6.65), nap(7.85), 0.4));
for (const v of [-1.15, 1.15]) cuts.push(niche([W.u1, v], [1, 0], 0.8, nap(4.5), nap(6.0), 0.4));
// Dakruiter: een galmgat in elke zijde.
for (const [x, y, n] of [[D.u - D.half, D.v, [-1, 0]], [D.u + D.half, D.v, [1, 0]], [D.u, D.v - D.half, [0, -1]], [D.u, D.v + D.half, [0, 1]]]) {
  cuts.push(niche([x, y], n, 0.7, D.top - 1.55, D.top - 0.45, 0.3));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk van Noordwijk",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-6, -4.3], [-2, -4.3], [2, -4.3], [6, -4.3],
      [-6, 4.3], [-2, 4.3], [2, 4.3], [6, 4.3],
      [-8.8, -1.5], [-8.8, 1.5], [8.8, -1.5], [8.8, 1.5],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0025100000006394"],
    description: "Oorsprong in het midden van de BAG-contour, X langs de nok naar het oosten (18,45 graden ten noorden van oost); rechtgesloten romanogotische zaalkerk onder een zadeldak van 50 graden met bakgoten, verbrede gevelhoeken, schouderstukken en een postament op de oostgevel, spitsboogvensters in verdiepte boogvelden, noordingang, halfrond venster en twee rondboogvensters in de oostgevel, en de houten dakruiter op het westeinde met galmgaten, kroonlijst en achtkante naaldspits.",
    realWorld: {
      groundNapM: GROUND_NAP, lengthM: 16.1, widthM: 7.1, gutterNapM: 7.65, ridgeNapM: 12.03, roofPitchDeg: 50.2,
      eastPedestalNapM: 12.6, turretPlanM: 1.9, turretCorniceNapM: 14.4, spireTopNapM: 18.8, ahnDsmMaxNapM: 16.83,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Noordwijk",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Noordwijk,_Groningen)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0025100000006394",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://www.openstreetmap.org/way/279034551",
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
