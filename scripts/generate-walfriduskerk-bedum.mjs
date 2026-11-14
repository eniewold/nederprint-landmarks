// Walfriduskerk (Bedum, Plantsoen 2): romaanse kruiskerk uit de 11e eeuw, rond 1484 verbreed tot
// een tweebeukige gotische hallenkerk; het koor met omgang is rond 1600 gesloopt en de
// noordelijke zijbeuk verlaagd (rijksmonument 8728). Twee evenwijdige zadeldaken: het hoge
// noordelijke dak (schip) loopt aan de noordkant in één vlak door tot de lage goot van de
// verlaagde noordbeuk, het zuidelijke dak (gotische zuidbeuk met opgenomen zuidarm) heeft een
// topgevel aan de westkant en een hoge zuidgevel; tussen beide daken ligt een vlakke kilgoot.
// Aan de oostkant sluit een dwarsdak met schild beide daken af. Lage aanbouw met plat dak langs
// de oostelijke noordgevel, brede lisenen in de oostgevel en diagonale steunberen op de
// zuidwest- en noordoosthoek.
// De romaanse westtoren helt 2,61 m op 35,7 m (4,18 graden, meting 2008) naar het westen; het
// ruitdak (vier topgevels met een lage spits, restauratie 1953-1958) staat te lood op de
// scheve romp: de AHN-top ligt 1,9 m ten westen van het midden van de voet.
//
// Gebouwstelsel: +X (u) langs de nokken naar het oosten, 3,05 graden linksom vanaf RD-oost
// (langsgevels van de BAG-contour), +Y (v) naar het noorden. Oorsprong op RD (236080, 591246),
// midden in het schip. z = 0 op NAP +0,35 m: het laagste maaiveldpunt van de groundSamplePoints
// (NAP +0,75 m, west van de toren) min de 0,4 m groundOffset.
// Contour uit BAG-pand 0005100000001562, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m;
// toren, vensters, deuren en steunberen uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "walfriduskerk-bedum";
const B = -0.3;
const GROUND_NAP = 0.35;
const ORIGIN = [236080.0, 591246.0];
const AXIS_DEG = 3.05;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];
const h = (nap) => +(nap - GROUND_NAP).toFixed(3);
const deg = Math.PI / 180;

// Dakvlak z <= a u + b v + c (c in NAP); `roofed` trimt een prisma met zulke vlakken.
const plane = (a, b, cNap) => [a, b, h(cNap)];
const roofed = (poly, planes, top = 45) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const raise = (planes, d) => planes.map(([a, b, c]) => [a, b, c + d]);
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
// Lokaal stelsel van een gevel: x langs de gevel, -y naar buiten; draai naar de buitennormaal phi.
const onWall = (m, u, v, phi) => m.rotate([0, 0, phi + 90]).translate([u, v, 0]);
// Blinde nis met spitse boog (50 graden): breedte w, van z0 tot de top z1, diepte d achter de gevel.
const niche = (u, v, phi, w, z0, z1, d = 0.35) => {
  const r = w / 2;
  const p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const y of [-0.3, d]) p.push([a, y, b]);
  return onWall(hull(p), u, v, phi);
};

// ---------- daken (3D BAG en AHN) ----------
// Noordelijk dak: nok v = 1,1 op NAP +20,3; zuidvlak 1,2 (50 gr.), noordvlak 1,33 (53 gr.) tot de
// goot van de noordbeuk op NAP +7,2.
const RA_V = 1.1, RA_Z = 20.3;
const P_N = plane(0, -1.33, RA_Z + 1.33 * RA_V);
const P_S1 = plane(0, 1.2, RA_Z - 1.2 * RA_V);
// Zuidelijk dak: nok v = -8,3 op NAP +20,35, beide vlakken 1,62 (58 gr.), zuidgoot NAP +12,8.
const RB_V = -8.3, RB_Z = 20.35;
const P_N2 = plane(0, -1.62, RB_Z + 1.62 * RB_V);
const P_S2 = plane(0, 1.62, RB_Z - 1.62 * RB_V);
// Dwarsdak aan de oostkant: nok u = 9,1 op NAP +20,25, schild 1,4 (54 gr.) naar de oostgoot op
// NAP +12,6, westvlak 1,2 tussen de twee nokken.
const RC_U = 9.1, RC_Z = 20.25;
const P_E = plane(-1.4, 0, RC_Z + 1.4 * RC_U);
const P_WC = plane(1.2, 0, RC_Z - 1.2 * RC_U);
// Vlakke kilgoot tussen beide daken op NAP +14,7.
const GUTTER = plane(0, 0, 14.7);

// Voetafdruk zonder steunberen (BAG); aan de westkant tot onder de scheve toren doorgetrokken.
const main = [
  [-14.9, -12.97], [14.03, -12.97], [14.0, 12.1], [3.74, 12.1], [3.74, 10.95], [-13.77, 10.95],
  [-13.77, 5.41], [-14.63, 5.41], [-14.63, 4.89], [-15.63, 4.89], [-15.63, 4.41], [-18.5, 4.41],
  [-18.5, -3.5], [-16.0, -3.5], [-16.0, -4.61], [-14.9, -4.61],
];
const roofA = roofed(main, [P_N, P_S1, P_E]);
const roofB = roofed(rect(-16.0, -12.97, 14.03, -3.5), [P_N2, P_S2, P_E]).subtract(prism(rect(-17, -13.5, -14.9, -4.61), B - 1, 45));
const gutterFill = roofed(main, [P_N, P_S2, P_E, GUTTER]);
const transverse = roofed(rect(3, RB_V, 14.03, RA_V), [P_WC, P_E]);
// Lage aanbouw met plat dak langs de oostelijke noordgevel (3D BAG: NAP +7,1..7,3).
const leanTo = prism(rect(3.74, 10.5, 14.0, 12.1), B, h(7.25));
// Opgemetselde topgevels 0,35 m boven het dakvlak: west van het zuiddak en west van de noordbeuk.
const gableB = roofed(rect(-14.9, -12.97, -14.4, -4.61), raise([P_N2, P_S2], 0.35));
const gableA = roofed(rect(-13.77, 4.41, -13.27, 10.95), raise([P_N], 0.35));

// ---------- steunberen en lisenen ----------
// Brede lisenen in de oostgevel (BAG: 0,55 m diep), tot onder de goot.
const lisenen = [[-12.97, -8.44], [-4.94, -2.07], [4.11, 7.1]].map(([v0, v1]) => prism(rect(13.9, v0, 14.58, v1), B, h(12.2)));
// Diagonale steunbeer op de zuidwesthoek: top van NAP +13,3 aan de muur tot +4,8 aan de voet.
const swPoly = [[-14.9, -12.7], [-17.07, -14.79], [-16.51, -15.56], [-13.81, -12.97]];
const swButtress = hull([...ring(swPoly, B), ...ring([swPoly[0], swPoly[3]], h(13.3)), ...ring([swPoly[1], swPoly[2]], h(4.8))]);
// Diagonale steunbeer op de noordoosthoek, tot de goot van de aanbouw.
const nePoly = [[12.81, 12.1], [14.11, 13.04], [14.9, 11.96], [13.99, 11.3]];
const neButtress = hull([...ring(nePoly, B), ...ring([nePoly[0], nePoly[3]], h(7.0)), ...ring([nePoly[1], nePoly[2]], h(3.6))]);
// Hoekpijler noordwest en lisene in de noordgevel van de aanbouw.
const nwPier = prism(rect(-13.79, 10.8, -12.85, 11.59), B, h(6.9));
const nPier = prism(rect(3.73, 12.0, 5.11, 12.84), B, h(6.9));

// ---------- toren ----------
// Voet volgens de BAG (7,64 x 7,91 m), 0,3 m terugwijkend tot de voet van de topgevels op
// NAP +26,3; de romp helt 0,0731 m per m naar het westen (-u). Het ruitdak staat te lood:
// topgevels tot NAP +31,6, spits NAP +35,9 (AHN).
const T = { u0: -23.27, u1: -15.63, v0: -3.5, v1: 4.41 };
const TC = [(T.u0 + T.u1) / 2, (T.v0 + T.v1) / 2];
const BATTER = 0.3;
const LEAN = -2.61 / 35.7;
const ZF = h(26.3);
const ZA = h(31.6);
const ZP = h(35.9);
const topRect = rect(T.u0 + BATTER, T.v0 + BATTER, T.u1 - BATTER, T.v1 - BATTER);
let shaft = hull([...ring(rect(T.u0, T.v0, T.u1, T.v1), B), ...ring(topRect, ZF)]);
// Blinde nissen in de romp, vóór het scheefzetten; gevelvlak op de halve hoogte van de nis.
const inset = (z) => (BATTER * z) / ZF;
const tCuts = [];
const faceAt = (side, s, z) => {
  const i = inset(z);
  if (side === "W") return [T.u0 + i, s, 180];
  if (side === "N") return [s, T.v1 - i, 90];
  if (side === "S") return [s, T.v0 + i, -90];
  return [T.u1 - i, s, 0];
};
const tNiche = (side, s, w, z0, z1, d = 0.35) => {
  const [u, v, phi] = faceAt(side, s, (z0 + z1) / 2);
  tCuts.push(niche(u, v, phi, w, z0, z1, d));
};
// Westgevel: spitsboogdeur in het midden.
tNiche("W", TC[1], 1.5, h(0.75), h(4.6), 0.4);
// Noordgevel: twee dichtgezette bogen boven elkaar (resten van het westwerk).
tNiche("N", TC[0] + 0.3, 2.4, h(0.9), h(4.4), 0.3);
tNiche("N", TC[0] + 0.3, 2.4, h(5.4), h(10.4), 0.3);
// Zuidgevel: smal venster laag in de romp.
tNiche("S", TC[0] + 1.2, 0.6, h(6.0), h(8.0), 0.3);
// Middengeleding: smal venster; daarboven twee lange vensters; bovenin twee galmgatparen per zijde.
for (const side of ["N", "W", "S"]) {
  const c = side === "W" ? TC[1] : TC[0];
  tNiche(side, c, 0.7, h(17.0), h(19.2), 0.3);
  tNiche(side, c, 1.5, h(20.6), h(23.4), 0.3);
}
for (const side of ["N", "W", "S", "E"]) {
  const c = side === "W" || side === "E" ? TC[1] : TC[0];
  for (const o of [-1.55, 1.55]) tNiche(side, c + o, 1.2, h(24.0), h(26.0), 0.3);
}
shaft = shaft.subtract(union(tCuts));
const shear = (m) => m.transform([1, 0, 0, 0, 0, 1, 0, 0, LEAN, 0, 1, 0, -LEAN * B, 0, 0, 1]);
const leanShaft = shear(shaft);
// Ruitdak op de verschoven top: vier topgevels (verticale driehoeken) en vier ruitvlakken.
const dx = LEAN * (ZF - B);
const top = topRect.map(([u, v]) => [u + dx, v]);
const [a0, a1] = [top[0][0], top[1][0]];
const [b0, b1] = [top[0][1], top[2][1]];
const mu = (a0 + a1) / 2, mv = (b0 + b1) / 2;
const helm = hull([
  ...ring(top, ZF - 0.05),
  [a0, mv, ZA], [a1, mv, ZA], [mu, b0, ZA], [mu, b1, ZA],
  [mu, mv, ZP],
]);
// Bol en windwijzerstang als kort staafje van 0,9 m.
const finial = prism(rect(mu - 0.45, mv - 0.45, mu + 0.45, mv + 0.45), ZP - 1.0, ZP + 0.9);

let solid = union([
  roofA, roofB, gutterFill, transverse, leanTo, gableB, gableA,
  ...lisenen, swButtress, neButtress, nwPier, nPier,
  leanShaft, helm, finial,
]);

// ---------- vensters en deuren in de kerk ----------
const cuts = [];
const SW = -12.97, NW = 10.95, EW = 14.03;
// Zuidgevel: vier hoge spitsboogvensters; ingang onder het westelijke en een deur onder het oostelijke.
for (const u of [-10.3, -2.6, 4.4, 10.6]) cuts.push(niche(u, SW, -90, 2.2, h(4.4), h(11.6)));
cuts.push(niche(-10.3, SW, -90, 1.4, h(1.3), h(3.9), 0.45), niche(10.6, SW, -90, 1.2, h(1.3), h(3.7)));
// Oostgevel: vensters tussen de lisenen, deur en rondboogvenster in het noordelijke vak.
cuts.push(niche(EW, -6.7, 0, 1.5, h(4.5), h(11.0)), niche(EW, 1.0, 0, 1.6, h(4.5), h(11.0)));
cuts.push(niche(EW, 9.2, 0, 1.2, h(1.3), h(3.8)), niche(EW, 9.2, 0, 0.7, h(4.6), h(6.0), 0.3));
// Noordbeuk: zes spitsboogvensters en -deuren; aanbouw: één groot venster.
for (const u of [-11.4, -8.7, -6.0, -3.3, -0.6, 2.1]) cuts.push(niche(u, NW, 90, 1.2, h(1.8), h(6.5)));
cuts.push(niche(9.0, 12.1, 90, 1.8, h(2.6), h(6.8)));
// Westgevel van de noordbeuk: klein venster.
cuts.push(niche(-13.77, 8.2, 180, 0.9, h(2.5), h(5.6), 0.3));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,5..1 m buiten de muren.
const groundSamplePoints = [
  [-10, 11.8], [-4, 11.8], [2, 11.8], [9, 12.9],
  [-10, -13.8], [-2, -13.8], [6, -13.8], [12, -13.8],
  [-24.0, 0.5], [-14.6, 8], [15.3, -6], [15.3, 2],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Walfriduskerk Bedum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0005100000001562"],
    description:
      "Tweebeukige gotische hallenkerk op een romaanse kruiskerk met twee evenwijdige zadeldaken, een schilddak aan de oostkant en een romaanse westtoren die 2,61 m naar het westen helt, met ruitdak; oorsprong midden in het schip, +X naar het oosten, maaiveld NAP +0,35 m onder z = 0.",
    realWorld: {
      groundNapM: 0.75,
      northRoofRidgeNapM: 20.3,
      northAisleEaveNapM: 7.2,
      southRoofRidgeNapM: 20.35,
      southEaveNapM: 12.8,
      gutterNapM: 14.7,
      eastHipEaveNapM: 12.6,
      towerGableFootNapM: 26.3,
      towerGableApexNapM: 31.6,
      towerPeakNapM: 35.9,
      towerLeanM: 2.61,
      towerBaseM: [7.64, 7.91],
      lengthM: 38.2,
      widthM: 24.0,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Walfriduskerk_(Bedum)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8728",
      "https://archimon.nl/groningen/bedumherv.html",
      "https://www.dutchnews.nl/2008/09/europes_most_leaning_tower_is/",
      "https://commons.wikimedia.org/wiki/File:Bedum_-_Walfriduskerk_-_voor_rechts.jpg",
      "https://commons.wikimedia.org/wiki/File:Bedum_-_Walfriduskerk_-_voor_links.jpg",
      "https://commons.wikimedia.org/wiki/File:Bedum_-_Walfriduskerk_-_schuin_van_achteren.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuidoostgevel_-_Bedum_-_20400611_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noordgevel_-_Bedum_-_20400604_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Walfriduskerk,_Bedum,_Groningen,_22_Augustus_2022_-_01.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000001562",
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
