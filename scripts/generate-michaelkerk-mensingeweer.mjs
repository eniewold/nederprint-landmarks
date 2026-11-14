// Michaelkerk Mensingeweer (Hoofdstraat 1, rijksmonument 24004), op het kerkhof van de wierde. Middeleeuwse
// zaalkerk (BAG-bouwjaar 1300) van drie traveeën, recht gesloten, sinds 1842 wit gepleisterd; het
// zadeldak eindigt aan de oostkant in een schild. Tussen de traveeën en op de hoeken staan lisenen,
// aan de noordzijde met een versnijding op ongeveer een derde van de hoogte. In elke travee een
// spitsboogvenster in een spitse nis, in de oostgevel twee hoge smalle vensters. Tegen de westgevel
// staat de bakstenen toren (volgens het register wel achttiende-eeuws) met een ingang in de
// westgevel, een galmgat per zijde en een steil tentdak; achter de toren steken de resten van de
// westelijke topgevel boven het schipdak uit, met aan weerszijden van de toren een blinde nis.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 3,8 graden ten zuiden van oost
// (vlakfit van beide dakvlakken en de goten in AHN dsm_05m; de BAG-contour is scheef, zuidgevel -5,1
// en noordgevel -3,5 graden), +Y (v) naar het noorden. z = 0 op NAP +2,6 m, het maaiveld aan de
// noord- en oostzijde (AHN dtm_05m 2,55 tot 2,65; aan de zuidkant ligt de wierde op 2,8 tot 2,9).
//
// Contouren uit de BAG en het AHN, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit per dakvlak,
// tentdak uit het profiel rond de top); gevelindeling, nissen, lisenen en de hoogte van de
// galmgaten geschat uit foto's op Wikimedia Commons (RCE-opnamen en recente foto's).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "michaelkerk-mensingeweer";
const B = -0.3;
const GROUND_NAP = 2.6;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok, midden tussen de west- en de oostgevel van het schip (AHN-vlakfit).
const ORIGIN = [226805.72, 596571.13];
const AXIS_DEG = -3.8;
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
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const NAVE = { u0: -8.0, u1: 8.15, h: 4.0 }; // muren van het schip (BAG en AHN-goten)
const OVER = 0.15; // goot en dakoverstek
const RIDGE = nap(12.47), SLOPE = 1.105; // nok en helling 47,9 graden (vlakfit beide dakvlakken)
const EAVE = +(RIDGE - SLOPE * (NAVE.h + OVER)).toFixed(3); // goot NAP +7,88
const HIP = 1.035; // schild boven de oostgevel, 46 graden (vlakfit)
const HIP_C = EAVE + HIP * (NAVE.u1 + OVER);
const GABLE = { u0: NAVE.u0, u1: -7.2, rise: 0.35 }; // resten van de westelijke topgevel
const TOWER = { u0: -10.75, u1: -7.9, v0: -1.4, v1: 1.7 }; // toren (AHN-omhullende van het tentdak, BAG)
const T_WALL = nap(13.85), T_EAVE = nap(14.0), T_APEX = nap(17.9);
const LIS = 0.3, LIS_W = 0.8; // lisenen 0,3 m voor de gevel, 0,8 m breed

const parts = [];
// ---------- schip ----------
parts.push(prism(rect(NAVE.u0, -NAVE.h, NAVE.u1, NAVE.h), B, EAVE - OVER));
// Gootlijst op een kraag van 45 graden, daarop het zadeldak met schild; het westeinde ligt in de topgevel.
const roofRect = rect(GABLE.u0 + 0.5, -NAVE.h - OVER, NAVE.u1 + OVER, NAVE.h + OVER);
parts.push(hull([...ring(rect(GABLE.u0 + 0.5, -NAVE.h, NAVE.u1, NAVE.h), EAVE - OVER - 0.01), ...ring(roofRect, EAVE)]));
const roofPlanes = [[0, SLOPE, RIDGE], [0, -SLOPE, RIDGE], [-HIP, 0, HIP_C]];
parts.push(roofed(roofRect, roofPlanes, EAVE - 0.01));
// Topgevel: 0,8 m dik, 0,35 m boven het dakvlak.
parts.push(roofed(rect(GABLE.u0, -NAVE.h, GABLE.u1, NAVE.h), [[0, SLOPE, RIDGE + GABLE.rise], [0, -SLOPE, RIDGE + GABLE.rise]]));

// Lisenen op de langsgevels (foto's en de ortho: hoeken en tussen de traveeën bij u = -2,75 en 2,4).
const LIS_U = [NAVE.u0 + LIS_W / 2, -2.75, 2.4, NAVE.u1 - LIS_W / 2];
const LIS_TOP = EAVE - OVER - 0.1;
for (const uc of LIS_U) {
  for (const s of [-1, 1]) {
    const v0 = s * (NAVE.h - 0.2), v1 = s * (NAVE.h + LIS);
    parts.push(prism(rect(uc - LIS_W / 2, Math.min(v0, v1), uc + LIS_W / 2, Math.max(v0, v1)), B, LIS_TOP));
    if (s > 0) {
      // Noordzijde: onderste deel 0,55 m voor de gevel met een versnijding van 45 graden.
      const step = nap(4.6), out = NAVE.h + 0.55;
      const p = (v) => [[uc - LIS_W / 2, NAVE.h - 0.2, 0], [uc + LIS_W / 2, NAVE.h - 0.2, 0], [uc + LIS_W / 2, v, 0], [uc - LIS_W / 2, v, 0]];
      const lift = (pts, z) => pts.map(([x, y]) => [x, y, z]);
      parts.push(hull([...lift(p(out), B), ...lift(p(out), step), ...lift(p(NAVE.h + LIS), step + 0.25)]));
    }
  }
}

// ---------- toren ----------
{
  const t = rect(TOWER.u0, TOWER.v0, TOWER.u1, TOWER.v1);
  const o = rect(TOWER.u0 - OVER, TOWER.v0 - OVER, TOWER.u1 + OVER, TOWER.v1 + OVER);
  parts.push(prism(t, B, T_WALL));
  parts.push(hull([...ring(t, T_WALL - 0.01), ...ring(o, T_EAVE)]));
  // Tentdak van 66 tot 68 graden tot NAP +17,9 m (DSM-top 17,4 op een pixel van 0,5 m, 3D BAG 17,5).
  const cu = (TOWER.u0 + TOWER.u1) / 2, cv = (TOWER.v0 + TOWER.v1) / 2;
  parts.push(hull([...ring(o, T_EAVE - 0.01), [cu, cv, T_APEX]]));
}

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
// Langsgevels: een spitsboogvenster midden in elke travee.
for (const u of [-5.4, -0.2, 5.3]) for (const s of [-1, 1]) cuts.push(niche([u, s * NAVE.h], [0, s], 1.3, nap(4.85), nap(7.3)));
// Oostgevel: twee hoge smalle vensters.
for (const v of [-1.2, 1.2]) cuts.push(niche([NAVE.u1, v], [1, 0], 0.9, nap(4.6), nap(7.4)));
// Westgevel: blinde nis in de topgevel aan weerszijden van de toren.
for (const v of [-2.7, 2.85]) cuts.push(niche([NAVE.u0, v], [-1, 0], 0.8, nap(7.6), nap(8.9), 0.3));
// Toren: ingang in de westgevel, galmgat in elke zijde (oost boven het schipdak).
const tcv = (TOWER.v0 + TOWER.v1) / 2, tcu = (TOWER.u0 + TOWER.u1) / 2;
cuts.push(niche([TOWER.u0, tcv], [-1, 0], 1.2, B + 0.3, nap(5.1), 0.4));
cuts.push(niche([TOWER.u0, tcv], [-1, 0], 0.9, nap(11.6), nap(13.6), 0.4));
cuts.push(niche([tcu, TOWER.v0], [0, -1], 0.9, nap(11.6), nap(13.6), 0.4));
cuts.push(niche([tcu, TOWER.v1], [0, 1], 0.9, nap(11.6), nap(13.6), 0.4));
cuts.push(niche([TOWER.u1, tcv], [1, 0], 0.9, nap(12.95), nap(13.65), 0.4));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Michaelkerk Mensingeweer",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-6, -4.9], [0, -4.9], [6, -4.9], [-6, 4.9], [0, 4.9], [6, 4.9],
      [8.8, -2], [8.8, 2], [-11.4, -0.5], [-11.4, 1], [-9.3, -2.1], [-9.3, 2.4],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.1663100000005980"],
    description: "Oorsprong op de nok, midden tussen west- en oostgevel van het schip, X langs de nok naar het oosten (3,8 graden ten zuiden van oost); wit gepleisterde middeleeuwse zaalkerk van drie traveeën met lisenen, spitsboognissen en een schild boven de rechte oostgevel, de resten van de westelijke topgevel boven het dak en de bakstenen westtoren met ingang, galmgaten en steil tentdak.",
    realWorld: {
      groundNapM: GROUND_NAP, naveEaveNapM: 7.88, naveRidgeNapM: 12.47, roofPitchDeg: 47.9, hipPitchDeg: 46,
      towerEaveNapM: 14.0, towerApexNapM: 17.9, towerRoofPitchDeg: 67,
      naveLengthM: 16.15, naveWidthM: 8.0, towerPlanM: [2.85, 3.1],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Michaelkerk_(Mensingeweer)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/24004",
      "https://commons.wikimedia.org/wiki/Category:Michaelkerk_(Mensingeweer)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000005980",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de geschreven STL.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
