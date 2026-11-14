// Kerk Solwerd (Appingedam, Pastorielaan 5, rijksmonument 8256): sobere classicistische
// zaalkerk uit 1783 op de wierde van Solwerd, onder een schilddak met vier dakschilden van
// circa 46 graden. Op de hoeken staan inzwenkende (naar onderen uitlopende) overhoekse
// beren. De zuidgevel is de ingangsgevel: een middenpartij tussen gekoppelde pilasters met
// een fronton boven de zware kroonlijst, een later ingangsportaal met een eigen
// frontondakje, en aan weerszijden een hoog rondboogvenster. De noordgevel heeft drie
// rondboogvensters, de kopse gevels zijn blind. De losse houten klokkenstoel ten westen van
// de kerk is geen BAG-pand en blijft weg (open vakwerk, staanders dunner dan 0,9 m). Tegen
// de noordgevel staat een platte aanbouw uit 1970.
//
// Gebouwstelsel: +X (u) langs de nok naar het oosten (21,6 graden ten zuiden van oost,
// gemeten langs beide langsgevels van de BAG-contour en de nok in de 3D BAG), +Y (v) naar
// het noorden; z = 0 op het maaiveld NAP +2,35 m (laagste kant van de wierde, zuidoosten).
// Contour uit BAG-pand 0003100000118021, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m;
// fronton, pilasters, beren, vensters en portaal uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale, Manifold, CrossSection, ccw } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-solwerd-appingedam";
const B = -0.3;
const GROUND_NAP = 2.35;
// Midden van de BAG-rechthoek (zonder portaal).
const ORIGIN = [253746.3, 594072.27];
const AXIS_DEG = -21.6;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 30) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};

// ---------- schip: rechthoek 16,72 x 7,87 m onder een schilddak ----------
// AHN en 3D BAG: nok NAP +14,25 m, goot op de gevellijn NAP +10,12 m, alle vier de
// dakschilden circa 46 graden; de nok loopt van u = -4,4 tot 4,4.
const W = { u: 8.36, v: 3.935 };
const EAVE = 10.12 - GROUND_NAP;
const RIDGE = 14.25 - GROUND_NAP;
const K = (RIDGE - EAVE) / W.v;
const HIP_U = W.u - W.v;
const OVER = 0.35; // overstek van de goot
const roofPlanes = [
  [0, K, RIDGE],
  [0, -K, RIDGE],
  [-K, 0, RIDGE + K * HIP_U],
  [K, 0, RIDGE + K * HIP_U],
];
const wallRect = rect(-W.u, -W.v, W.u, W.v);
const extRect = rect(-W.u - OVER, -W.v - OVER, W.u + OVER, W.v + OVER);
const FASCIA = RIDGE - K * (W.v + OVER) - 0.25; // onderkant van de goot/kroonlijst
const walls = prism(wallRect, B, EAVE);
const roof = roofed(extRect, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
// Kroonlijst: schuine kraag van 45 graden onder het overstek.
const kraag = hull([...wallRect.map(([u, v]) => [u, v, FASCIA - OVER]), ...extRect.map(([u, v]) => [u, v, FASCIA + 0.01])]);

// ---------- middenpartij van de zuidgevel: fronton tussen gekoppelde pilasters ----------
// AHN/3D BAG: fronton circa 7,8 m breed, top NAP +11,85 m, dakjes van 24 graden.
const UC = 0.2;
const PED = { half: 3.9, s: 0.444 };
const PED_TOP = EAVE + PED.half * PED.s;
const VF = -W.v - OVER + 0.005;
const pediment = roofed(rect(UC - PED.half - OVER, VF, UC + PED.half + OVER, -1.0), [
  [PED.s, 0, PED_TOP - PED.s * UC],
  [-PED.s, 0, PED_TOP + PED.s * UC],
]).trimByPlane([0, 0, 1], FASCIA);
// Gekoppelde pilasters (0,5 m breed, 0,3 m voor de gevel) tot onder de kroonlijst.
const pilasters = [];
for (const side of [-1, 1]) for (const [a, b] of [[2.3, 2.8], [3.15, 3.65]]) {
  const u0 = UC + side * a, u1 = UC + side * b;
  pilasters.push(prism(rect(Math.min(u0, u1), -W.v - 0.3, Math.max(u0, u1), -W.v + 0.05), B, FASCIA - OVER + 0.32));
}

// ---------- ingangsportaal (2,6 x 1,8 m) met frontondakje ----------
// AHN: dak NAP +6,0 tot +6,3 m; in de BAG 2,44 m breed en 1,77 m diep.
const P = { half: 1.3, v0: -5.75, eave: 3.35, ridge: 3.95 };
const ps = (P.ridge - P.eave) / P.half;
const porch = roofed(rect(UC - P.half, P.v0, UC + P.half, -W.v + 0.2), [
  [ps, 0, P.ridge - ps * UC],
  [-ps, 0, P.ridge + ps * UC],
]);

// ---------- inzwenkende overhoekse beren op de vier hoeken ----------
// Voet tot 1,8 m, 1,5 m uit de hoek; daarboven een holle zwenking die op 6,6 m in de
// gevel opgaat. Breedte 1,0 m.
const beer = ([x, y], [dx, dy]) => {
  const P0 = 1.5, zp = 1.8, zt = 6.6, w = 1.0, n = 8;
  const prof = [[-0.8, B], [P0, B], [P0, zp]];
  for (let k = 1; k <= n; k++) {
    const t = k / n;
    prof.push([P0 * (1 - t) ** 2, zp + t * (zt - zp)]);
  }
  prof.push([-0.8, zt + 0.8]);
  const m = Manifold.extrude(new CrossSection([ccw(prof)]), w).translate([0, 0, -w / 2]).rotate([90, 0, 0]);
  return m.rotate([0, 0, (Math.atan2(dy, dx) * 180) / Math.PI]).translate([x, y, 0]);
};
const beren = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([su, sv]) => beer([su * W.u, sv * W.v], [su, sv]));

let solid = union([walls, roof, kraag, pediment, ...pilasters, porch, ...beren]);

// ---------- vensters, deur en timpaan als blinde nissen ----------
// Rondboogvensters als nis met een spitse top van 45 graden (printbaar), 0,35 m diep.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Ruitvormige nis voor de ronde venstertjes (oculi) van het portaal.
const oculus = ([x, y], [ox, oy], d, zc, depth = 0.3) => {
  const r = d / 2, pts = [];
  for (const [a, z] of [[-r, zc], [r, zc], [0, zc - r], [0, zc + r]]) for (const e of [-depth, 0.1]) pts.push([a, e, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const cuts = [];
// Zuidgevel: twee hoge rondboogvensters buiten de pilasters; noordgevel: drie.
for (const du of [-5.2, 5.2]) cuts.push(niche([UC + du, -W.v], [0, -1], 1.6, 2.2, 6.4));
for (const du of [-5.2, 0, 5.2]) cuts.push(niche([UC + du, W.v], [0, 1], 1.6, 2.2, 6.4));
// Portaal: rondboogdeur in de voorgevel, oculus in beide zijgevels.
cuts.push(niche([UC, P.v0], [0, -1], 1.1, 0, 2.55, 0.3));
cuts.push(oculus([UC - P.half, (P.v0 - W.v) / 2], [-1, 0], 0.7, 1.9), oculus([UC + P.half, (P.v0 - W.v) / 2], [1, 0], 0.7, 1.9));
// Timpaan: driehoekige nis van 0,3 m binnen een lijst van 0,45 m; de achterkant ligt
// 0,3 m lager zodat het plafond steiler dan 45 graden blijft.
{
  const zb = EAVE + 0.1, top = PED_TOP - 0.45 / Math.cos(Math.atan(PED.s)), d = 0.3;
  const tri = (apex, v) => {
    const half = (apex - zb) / PED.s;
    return [[UC - half, v, zb], [UC + half, v, zb], [UC, v, apex]];
  };
  cuts.push(hull([...tri(top + 0.1, VF - 0.1), ...tri(top - d, VF + d)]));
}
solid = solid.subtract(union(cuts));

// ---------- aanbouw tegen de noordgevel (BAG-pand 0003100000143897, 1970) ----------
// Plat dak op NAP +5,35 m (AHN). De PDOK-reconstructie trok dit pand op tot de goot van
// de kerk (NAP +10,3 m), daarom vervangt het model het als eenvoudig blok.
const ANNEX = { u0: -7.22, u1: -2.0, v1: 5.88, top: 5.35 - GROUND_NAP };
solid = solid.add(prism(rect(ANNEX.u0, W.v - 0.2, ANNEX.u1, ANNEX.v1), B, ANNEX.top));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,5-1 m buiten de gevels (zuid, noord, west, oost), buiten de beren.
const groundSamplePoints = [
  [-5.5, -4.7], [-2.5, -4.7], [3.0, -4.7], [5.5, -4.7], [UC, -6.4],
  [-7.8, 4.9], [-4.5, 6.6], [0.5, 4.7], [5.5, 4.7],
  [-9.1, -2], [-9.1, 2], [9.1, -2], [9.1, 2],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk Solwerd",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0003100000118021", "NL.IMBAG.Pand.0003100000143897"],
    description:
      "Classicistische zaalkerk uit 1783 onder een schilddak, met inzwenkende hoekberen, een fronton tussen gekoppelde pilasters en een ingangsportaal aan de zuidkant; oorsprong RD (253746,3, 594072,27) in het midden van de zaal, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      eaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      pedimentTopNapM: +(GROUND_NAP + PED_TOP).toFixed(2),
      porchRidgeNapM: +(GROUND_NAP + P.ridge).toFixed(2),
      annexRoofNapM: 5.35,
      roofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      lengthM: 2 * W.u,
      widthM: 2 * W.v,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000118021",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8256",
      "https://nl.wikipedia.org/wiki/Kerk_van_Solwerd",
      "https://commons.wikimedia.org/wiki/File:Kerk2_Solwerd.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_zuid-oosten_-_Solwerd_-_20202478_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerkhof_-_Solwerd_-_20364735_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerkhof_-_Solwerd_-_20364737_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Solwerter_tsjerke.jpg",
      "https://commons.wikimedia.org/wiki/File:Detail_hervormde_kerk-_noordwestelijke_steunbeer_met_oorlogsschade_-_Solwerd_-_20321923_-_RCE.jpg",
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
