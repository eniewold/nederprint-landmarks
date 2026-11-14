// Kerk van Harkstede (Hoofdweg 63, rijksmonument 33807). Gotiserende zaalkerk uit 1692-1700,
// gebouwd door Henric Piccardt tegen de dertiende-eeuwse toren van de afgebroken middeleeuwse
// kerk. Eenbeukig schip met een steil zadeldak dat oostelijk in drie dakvlakken over de
// driezijdige koorsluiting doorloopt; steunberen langs de zijgevels en diagonaal op de hoeken van
// de sluiting. De westgevel is een topgevel die iets boven het dak uitsteekt, met een vaas op de
// top, twee getrapte lisenen met vazen, het stenen ingangsportaal met wapensteen (1694), de
// reliëfsteen erboven en een oculus in de top; voor de gevel een bordes met trappen en een steile
// zijtrap naar de galerijdeur. Aan de noordzijde de dwarse aanbouw (grafkelder, herenkamer met
// kamer erboven) met een eigen zadeldak en een topgevel met vaas naar het noorden. Aan de
// zuidzijde de middeleeuwse toren met spaarnissen, gekoppelde galmgaten, een tentdak en een
// achtkante open lantaarn.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 20,0 graden ten noorden van
// oost (BAG-langsgevels en de nok in AHN dsm_05m), +Y (v) naar het noorden; de westgevel ligt op
// -X. z = 0 op NAP -1,0 m, het maaiveld aan de zuid- en oostkant (AHN dtm_05m -1,0 tot -1,1);
// aan de noordkant (kerkhof) ligt het maaiveld op NAP -0,2 tot -0,5, voor de westgevel op -0,55.
//
// Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit per dakvlak), gevelindeling,
// nissen, lisenen, lantaarn en trappen geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-harkstede";
const B = -0.3;
const GROUND_NAP = -1.0;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van het schip op de westgevellijn-as (BAG), nok op v = 0.
const ORIGIN = [242329.06, 581492.34];
const AXIS_DEG = 20.0;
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
// Dakvlak dat vanaf de rand p0 -> p1 (veelhoek tegen de klok in) met helling s naar binnen
// oploopt, met de goot op hoogte eave.
const eavePlane = ([x0, y0], [x1, y1], eave, s) => {
  const l = Math.hypot(x1 - x0, y1 - y0), m = [-(y1 - y0) / l, (x1 - x0) / l];
  return [s * m[0], s * m[1], eave - s * (m[0] * x0 + m[1] * y0)];
};
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Bouwdeel uit een profiel in (t, z): t langs de buitennormaal [ox, oy] vanaf het gevelpunt,
// breedte w dwars daarop. Het profiel moet convex zijn.
const profileSolid = ([x, y], [ox, oy], w, profile) => {
  const l = Math.hypot(ox, oy), o = [ox / l, oy / l], s = [-o[1], o[0]], pts = [];
  for (const [t, z] of profile) for (const a of [-w / 2, w / 2]) pts.push([x + o[0] * t + s[0] * a, y + o[1] * t + s[1] * a, z]);
  return hull(pts);
};
// Steunbeer: onderdeel diep tot de versnijding, dan ondieper tot onder de goot, schuine zetels
// van 45 graden naar de muur.
const buttress = (p, o, w, d0, d1, zStep, zTop) => union([
  profileSolid(p, o, w, [[-0.3, B], [d0, B], [d0, zStep], [d1, zStep + (d0 - d1)], [-0.3, zStep + (d0 - d1)]]),
  profileSolid(p, o, w, [[-0.3, zStep], [d1, zStep], [d1, zTop], [-0.3, zTop + d1 + 0.3]]),
]);
// Vaas of pinakel: voetstuk van 0,9 m met een achtzijdige punt.
const vase = ([x, y], z0, h = 1.4, w = 0.9) => union([
  prism(rect(x - w / 2, y - w / 2, x + w / 2, y + w / 2), z0 - 1.0, z0 + 0.45),
  hull([...octagon([x, y], w * 0.5, z0 + 0.45), [x, y, z0 + h]]),
]);
const octagon = ([x, y], r, z) => Array.from({ length: 8 }, (_, k) => [x + r * Math.cos(rad(22.5 + 45 * k)), y + r * Math.sin(rad(22.5 + 45 * k)), z]);

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const WEST = -9.46, HALF = 4.57; // schip: westgevel en halve breedte (BAG)
const EAVE = nap(11.1), SLOPE = 1.5, RIDGE = nap(17.9); // goot, helling 56 graden, nok
const APSE = [[8.1, -HALF], [10.78, -1.85], [10.78, 1.85], [8.1, HALF]]; // driezijdige sluiting
const NAVE = [[WEST, -HALF], ...APSE, [WEST, HALF]];
const ANNEX = { u0: -1.85, u1: 4.56, v1: 9.8, eave: nap(11.25), slope: 1.48 }; // noordaanbouw
const TOWER = { u0: -1.5, u1: 5.0, v0: -10.0, v1: -4.0, eave: nap(13.1), slope: 1.65 }; // zuidtoren
const TC = [(TOWER.u0 + TOWER.u1) / 2, (TOWER.v0 + TOWER.v1) / 2];

// ---------- schip met koorsluiting ----------
const navePlanes = NAVE.slice(0, -1).map((p, i) => eavePlane(p, NAVE[i + 1], EAVE, SLOPE)); // alle randen behalve de westgevel
let nave = roofed(NAVE, navePlanes).trimByPlane([0, 0, -1], -RIDGE);
// Topgevel 0,35 m boven het dak, 0,7 m dik, met een vaas op de top.
const gableTop = RIDGE + 0.35;
const westGable = roofed(rect(WEST, -HALF, WEST + 0.7, HALF), raise([navePlanes[0], navePlanes.at(-1)], 0.35)).trimByPlane([0, 0, -1], -gableTop);
const parts = [nave, westGable, vase([WEST + 0.45, 0], gableTop - 0.2, 1.6)];

// Steunberen langs de zijgevels (BAG) en diagonaal op de hoeken van de sluiting.
const bt = (p, o) => buttress(p, o, 0.84, 1.08, 0.6, nap(4.5), EAVE - 1.6);
for (const u of [-8.45, -4.55]) parts.push(bt([u, -HALF], [0, -1]), bt([u, HALF], [0, 1]));
for (const [p, o] of [[APSE[0], [0.383, -0.924]], [APSE[1], [0.924, -0.383]], [APSE[2], [0.924, 0.383]], [APSE[3], [0.383, 0.924]]]) parts.push(bt(p, o));

// Getrapte lisenen aan de westgevel tot aan de dakrand, met een vaas.
for (const v of [-3.5, 3.5]) {
  const top = RIDGE + 0.35 - SLOPE * Math.abs(v) - 0.2;
  parts.push(buttress([WEST, v], [-1, 0], 0.84, 1.12, 0.55, nap(4.0), top), vase([WEST - 0.1, v], top + 0.55, 1.3));
}

// Ingangsportaal (natuursteen) met deur, wapensteen erboven; reliëfsteen hoger in de gevel.
parts.push(prism(rect(WEST - 0.3, -1.3, WEST + 0.1, 1.3), B, nap(7.0)));
parts.push(hull([[WEST + 0.1, -1.0, nap(9.0) - 0.3], [WEST + 0.1, 1.0, nap(9.0) - 0.3], ...[[-1.0, nap(9.0)], [1.0, nap(9.0)], [-1.0, nap(11.6)], [1.0, nap(11.6)]].map(([v, z]) => [WEST - 0.25, v, z]), [WEST + 0.1, -1.0, nap(11.6)], [WEST + 0.1, 1.0, nap(11.6)]]));

// Bordes voor de westgevel (AHN NAP +0,3), trede ervoor, bordestrap naar de deur en de steile
// zijtrap naar de galerijdeur in de noordhelft van de gevel.
const terrace = nap(0.3), sill = nap(1.4);
parts.push(prism(rect(-15.3, -3.2, WEST + 0.1, 3.2), B, terrace));
parts.push(prism(rect(-16.1, -2.2, -15.2, 1.8), B, nap(-0.15)));
for (let k = 0; k < 5; k++) {
  const u0 = -11.9 + k * 0.42;
  parts.push(prism(rect(u0, -1.0, WEST - 0.2, 1.0), B, terrace + ((k + 1) * (sill - terrace)) / 5));
}
const gallerySill = nap(3.5);
parts.push(hull([
  [WEST - 1.0, 0.95, B], [WEST + 0.1, 0.95, B], [WEST - 1.0, 3.1, B], [WEST + 0.1, 3.1, B],
  [WEST - 1.0, 0.95, terrace + 0.1], [WEST + 0.1, 0.95, terrace + 0.1],
  [WEST - 1.0, 2.05, gallerySill], [WEST + 0.1, 2.05, gallerySill],
  [WEST - 1.0, 3.1, gallerySill], [WEST + 0.1, 3.1, gallerySill],
]));

// ---------- noordaanbouw met dwars zadeldak en topgevel ----------
const ap = [[ANNEX.u0, 0], [ANNEX.u1, 0], [ANNEX.u1, ANNEX.v1], [ANNEX.u0, ANNEX.v1]];
const annexPlanes = [eavePlane(ap[1], ap[2], ANNEX.eave, ANNEX.slope), eavePlane(ap[3], ap[0], ANNEX.eave, ANNEX.slope)];
parts.push(roofed(ap, annexPlanes));
const annexRidge = ANNEX.eave + ANNEX.slope * (ANNEX.u1 - ANNEX.u0) / 2;
parts.push(roofed(rect(ANNEX.u0, ANNEX.v1 - 0.7, ANNEX.u1, ANNEX.v1), raise(annexPlanes, 0.35)).trimByPlane([0, 0, -1], -(annexRidge + 0.35)));
parts.push(vase([(ANNEX.u0 + ANNEX.u1) / 2, ANNEX.v1 - 0.45], annexRidge + 0.15, 1.4));

// ---------- toren met tentdak en lantaarn ----------
const tp = [[TOWER.u0, TOWER.v0], [TOWER.u1, TOWER.v0], [TOWER.u1, TOWER.v1], [TOWER.u0, TOWER.v1]];
parts.push(roofed(tp, tp.map((p, i) => eavePlane(p, tp[(i + 1) % 4], TOWER.eave, TOWER.slope))));
// Achtkante lantaarn: trommel, afgeschuinde kroonlijst, klokvormige kap, bovenlantaarn en spits.
const L0 = nap(16.4), L1 = nap(19.9), L2 = nap(20.3), L3 = nap(21.0), L4 = nap(21.7), L5 = nap(22.8);
parts.push(hull([...octagon(TC, 0.8, L0), ...octagon(TC, 0.8, L1)]));
parts.push(hull([...octagon(TC, 0.8, L1), ...octagon(TC, 0.62, L2)]));
parts.push(hull([...octagon(TC, 0.62, L2), ...octagon(TC, 0.47, L3)]));
parts.push(hull([...octagon(TC, 0.47, L3), ...octagon(TC, 0.47, L4), [TC[0], TC[1], L5]]));

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
const win = nap(3.0), winTop = nap(9.3);
// Zijgevels van het schip en het koor.
for (const [u, w] of [[-6.5, 1.5], [-2.9, 1.2], [6.5, 1.3]]) cuts.push(niche([u, -HALF], [0, -1], w, win, winTop));
for (const [u, w] of [[-6.5, 1.5], [-3.1, 1.2], [6.3, 1.3]]) cuts.push(niche([u, HALF], [0, 1], w, win, winTop));
// Schuine vlakken van de sluiting.
cuts.push(niche([9.44, -3.21], [0.707, -0.707], 1.3, win, winTop), niche([9.44, 3.21], [0.707, 0.707], 1.3, win, winTop));
// Westgevel: ingang in het portaal, galerijdeur, oculus.
cuts.push(niche([WEST - 0.3, 0], [-1, 0], 1.4, sill, nap(4.6), 0.4));
cuts.push(niche([WEST, 2.58], [-1, 0], 0.9, gallerySill, nap(5.6)));
cuts.push(hull([WEST - 0.6, WEST + 0.35].flatMap((u) => octagon([0, nap(15.6)], 0.5, 0).map(([v, z]) => [u, v, z]))));
// Noordaanbouw: twee hoge vensters in de noordgevel, deur en venster in de westgevel, venster oost.
for (const u of [0.35, 2.35]) cuts.push(niche([u, ANNEX.v1], [0, 1], 1.0, nap(1.8), nap(8.4)));
cuts.push(niche([ANNEX.u0, 5.7], [-1, 0], 1.1, nap(-0.25), nap(2.2)), niche([ANNEX.u0, 8.0], [-1, 0], 1.0, nap(3.5), nap(8.0)));
cuts.push(niche([ANNEX.u1, 7.2], [1, 0], 1.0, nap(3.0), nap(8.4)));
// Toren: spaarnissen in de zuidgevel, gekoppelde galmgaten op drie zijden, deur in de westgevel.
for (const du of [-2.1, -0.7, 0.7, 2.1]) cuts.push(niche([TC[0] + du, TOWER.v0], [0, -1], 1.0, nap(4.0), nap(9.4)));
for (const d of [-0.85, 0.85]) {
  cuts.push(niche([TC[0] + d, TOWER.v0], [0, -1], 0.9, nap(10.4), nap(12.2)));
  cuts.push(niche([TOWER.u0, TC[1] + d], [-1, 0], 0.9, nap(10.4), nap(12.2)));
  cuts.push(niche([TOWER.u1, TC[1] + d], [1, 0], 0.9, nap(10.4), nap(12.2)));
}
cuts.push(niche([TOWER.u0, -7.6], [-1, 0], 1.1, nap(-0.6), nap(1.9)));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk van Harkstede",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    groundSamplePoints: [
      [-7.0, -5.3], [-2.9, -5.3], [6.5, -5.4], [TC[0], -10.8], [-2.2, -8.0], [5.8, -8.0],
      [11.6, 0], [-6.5, 5.3], [6.3, 5.3], [1.35, 10.6], [-11.0, -4.2], [-11.0, 4.2],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0040100000011121"],
    description: "Oorsprong midden in het schip op de nok, X langs de nok naar het oosten (20 graden ten noorden van oost); zaalkerk uit 1692-1700 met driezijdige koorsluiting, steunberen, topgevel met lisenen en vazen, portaal en bordestrappen, noordaanbouw met dwarskap en de middeleeuwse zuidtoren met tentdak en achtkante lantaarn.",
    realWorld: {
      groundNapM: GROUND_NAP, naveEaveNapM: 11.1, naveRidgeNapM: 17.9, roofPitchDeg: 56,
      annexRidgeNapM: +(annexRidge + GROUND_NAP).toFixed(2), towerEaveNapM: 13.1, lanternTopNapM: 22.8,
      naveLengthM: 20.2, naveWidthM: 9.14, terraceNapM: 0.3,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Harkstede",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33807",
      "https://commons.wikimedia.org/wiki/Category:Kerk_van_Harkstede",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000011121",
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
