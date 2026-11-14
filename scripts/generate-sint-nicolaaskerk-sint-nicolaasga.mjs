// Sint-Nicolaaskerk, Sint Nicolaasga (Kerkstraat 14): neogotische kruisbasiliek van
// J.D. van der Weide uit 1885-1887 (rijksmonument 13252), met westtoren van twee
// geledingen, balustrade, pinakels en achtkantige naaldspits.
//
// Gebouwstelsel: u langs de as naar het koor (15,8 graden linksom van RD-oost, uit de
// nokrichting van 3D BAG en de BAG-gevels), v naar het noorden, z boven het maaiveld op
// NAP +1,25 m (AHN dtm_05m rond de kerk 1,2-1,4). Het model staat met x = u - 8 zodat de
// oorsprong op de viering ligt. Hoogtes uit het AHN-DSM (dsm_05m) en 3D BAG (LoD2.2):
// nok schip, dwarsschip en koor NAP +23,9, goot +16,4, dakhelling 58 graden;
// zijbeuken lessenaarsdak 28 graden met goot +9,0; toren onderste geleding tot +25,0,
// bovenste geleding met balustrade tot +35,5, pinakels +38,7, spits +60,0.
import { union, hull, prism, rect, circle, ccw, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-nicolaaskerk-sint-nicolaasga";
const B = -0.3;
const GROUND_NAP = 1.25;
const ANGLE = (15.8 * Math.PI) / 180;
const SHIFT = 8; // model-x = u - SHIFT (viering)
const origin = [+(179020 + SHIFT * Math.cos(ANGLE)).toFixed(3), +(548540 + SHIFT * Math.sin(ANGLE)).toFixed(3)];
const xAxis = [+Math.cos(ANGLE).toFixed(5), +Math.sin(ANGLE).toFixed(5)];
const z = (nap) => nap - GROUND_NAP;

// ---------- maten (u, v in m; hoogtes als NAP omgerekend) ----------
const NAVE_W = 4.7; // halve breedte schip, dwarsschip en koor (buitenkant goot)
const EAVE = z(16.4);
const RIDGE = z(23.9);
const PITCH = (RIDGE - EAVE) / NAVE_W; // 58 graden
const AISLE_W = 9.7; // buitenmuur zijbeuken en kopgevels dwarsschip
const AISLE_EAVE = z(9.0);
const AISLE_PITCH = Math.tan((28 * Math.PI) / 180);
const WEST = -14.3; // westmuur schip en zijbeuken, oostwand toren
const TRANS = [3.3, 12.7]; // dwarsschip
const CHOIR_END = 20.6; // begin driezijdige koorsluiting
const APSE_U = 24.4;
const APSE_V = 2.6;
const APSE_PITCH = 1.83; // 61 graden op de koorsluiting (3D BAG)
const TOWER = { u0: -22.0, u1: -14.3, w: 3.95, top: z(25.0) };
const BELFRY = { u0: -21.3, u1: -14.8, w: 3.25, top: z(35.5) };
const TC = [(BELFRY.u0 + BELFRY.u1) / 2, 0]; // as van de spits
const SPIRE_APO = 2.85;
const SPIRE_TOP = z(60.0);

// Dak = prisma afgesneden door vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 70) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Dakvlak per rand van een convexe veelhoek (linksom): z <= eave + k * afstand binnenwaarts.
// slopes[i] hoort bij de rand van punt i naar i+1; null = geen dakvlak (muur tegen hoger deel).
const edgePlanes = (poly, eave, slopes) => {
  if (ccw(poly) !== poly) throw new Error("veelhoek niet linksom");
  const planes = [];
  for (let i = 0; i < poly.length; i++) {
    const k = slopes[i];
    if (k == null) continue;
    const [ax, ay] = poly[i];
    const [bx, by] = poly[(i + 1) % poly.length];
    const len = Math.hypot(bx - ax, by - ay);
    const nx = -(by - ay) / len;
    const ny = (bx - ax) / len;
    planes.push([k * nx, k * ny, eave - k * (nx * ax + ny * ay)]);
  }
  return planes;
};
const hipped = (poly, eave, slopes, top) => roofed(poly, edgePlanes(poly, eave, slopes), top);
// Zadeldak langs u met de nok midden tussen v0 en v1.
const gableU = (u0, u1, v0, v1, eave, pitch) => roofed(rect(u0, v0, u1, v1), [[0, pitch, eave - pitch * v0], [0, -pitch, eave + pitch * v1]]);
// Zadeldak langs v met nok op u = (u0+u1)/2.
const gableV = (u0, u1, v0, v1, eave, pitch) => roofed(rect(u0, v0, u1, v1), [[pitch, 0, eave - pitch * u0], [-pitch, 0, eave + pitch * u1]]);

// ---------- schip, dwarsschip en koor ----------
const parts = [];
// Schip en koor als één lang zadeldak met driezijdige sluiting (schild 61 graden).
const mainPoly = [[WEST, -NAVE_W], [CHOIR_END, -NAVE_W], [APSE_U, -APSE_V], [APSE_U, APSE_V], [CHOIR_END, NAVE_W], [WEST, NAVE_W]];
parts.push(hipped(mainPoly, EAVE, [PITCH, APSE_PITCH, APSE_PITCH, APSE_PITCH, PITCH, null], 40));
// Dwarsschip tot de zijbeukmuren, kopgevels recht.
parts.push(gableV(TRANS[0], TRANS[1], -AISLE_W, AISLE_W, EAVE, PITCH));
// Zijbeuken: lessenaarsdak van de goot op de buitenmuur naar de lichtbeuk.
const leanTo = (u0, u1, side) => {
  const v0 = side > 0 ? NAVE_W - 0.2 : -AISLE_W;
  const v1 = side > 0 ? AISLE_W : -NAVE_W + 0.2;
  return roofed(rect(u0, v0, u1, v1), [side > 0 ? [0, -AISLE_PITCH, AISLE_EAVE + AISLE_PITCH * AISLE_W] : [0, AISLE_PITCH, AISLE_EAVE + AISLE_PITCH * AISLE_W]]);
};
parts.push(leanTo(WEST, TRANS[0] + 0.2, 1), leanTo(WEST, TRANS[0] + 0.2, -1));
// Kooromgang/kapellen naast het koor: noord met afgeschuinde oosthoek, zuid recht, schild naar het oosten.
const north = [[TRANS[1] - 0.2, NAVE_W - 0.2], [18.3, NAVE_W - 0.2], [17.9, 8.1], [16.2, 9.2], [TRANS[1] - 0.2, 9.2]];
parts.push(hipped(north, AISLE_EAVE + AISLE_PITCH * 0.5, [null, AISLE_PITCH * 1.6, AISLE_PITCH * 1.6, AISLE_PITCH, null], 20));
const south = [[TRANS[1] - 0.2, -AISLE_W], [18.3, -AISLE_W], [18.3, -NAVE_W + 0.2], [TRANS[1] - 0.2, -NAVE_W + 0.2]];
parts.push(hipped(south, AISLE_EAVE, [AISLE_PITCH, AISLE_PITCH * 1.6, null, null], 20));

// Dakkapellen: vier op elke schiphelling, twee op elke koorhelling.
const dormer = (u, side) => {
  const vf = 3.2;
  const zf = RIDGE - PITCH * vf; // dak bij de voorkant
  const z0 = zf - 0.4;
  const z1 = zf + 1.1;
  const s = side;
  const box = prism(rect(u - 0.6, Math.min(s * 1.6, s * vf), u + 0.6, Math.max(s * 1.6, s * vf)), z0, z1);
  const cap = hull([[u - 0.6, s * vf, z1], [u + 0.6, s * vf, z1], [u, s * vf, z1 + 0.65], [u - 0.6, s * 1.6, z1], [u + 0.6, s * 1.6, z1], [u, s * 1.6, z1 + 0.65]]);
  return union([box, cap]);
};
for (const u of [-11.3, -7.3, -3.3, 0.7, 15.0, 18.0]) parts.push(dormer(u, 1), dormer(u, -1));

// ---------- toren ----------
parts.push(prism(rect(TOWER.u0, -TOWER.w, TOWER.u1, TOWER.w), B, TOWER.top));
parts.push(prism(rect(BELFRY.u0, -BELFRY.w, BELFRY.u1, BELFRY.w), TOWER.top - 0.5, BELFRY.top));
// Haakse steunberen op de westhoeken, versprongen met waterlijsten.
const buttressProfile = (D, zStep, zTop) => [
  [[0, B], [D, B], [D, zStep], [0, zStep + D * 1.2]],
  [[0, B], [D / 2, B], [D / 2, zTop], [0, zTop + 0.6]],
];
// Steunbeer: profiel (diepte d, hoogte z) over breedte w, naar richting `dir` (eenheidsvector) vanaf punt (u, v) op de muur.
const buttress = (u, v, dir, w, profiles) => {
  const [dx, dy] = dir;
  const [tx, ty] = [-dy, dx];
  return union(profiles.map((prof) => hull(prof.flatMap(([d, zz]) => [-w / 2, w / 2].map((s) => [u + dx * (d - 0.05) + tx * s, v + dy * (d - 0.05) + ty * s, zz])))));
};
for (const s of [1, -1]) {
  parts.push(buttress(TOWER.u0, s * 3.5, [-1, 0], 0.9, buttressProfile(0.95, z(13.0), z(22.5))));
  parts.push(buttress(TOWER.u0 + 0.45, s * TOWER.w, [0, s], 0.9, buttressProfile(0.95, z(13.0), z(22.5))));
}
// Pinakels op de hoeken van de klokkengeleding.
for (const su of [-1, 1]) for (const sv of [-1, 1]) {
  const c = [TC[0] + su * (BELFRY.w - 0.45), sv * (BELFRY.w - 0.45)];
  parts.push(prism(rect(c[0] - 0.45, c[1] - 0.45, c[0] + 0.45, c[1] + 0.45), BELFRY.top - 1, BELFRY.top + 0.3));
  parts.push(hull([[c[0] - 0.45, c[1] - 0.45, BELFRY.top + 0.3], [c[0] + 0.45, c[1] - 0.45, BELFRY.top + 0.3], [c[0] + 0.45, c[1] + 0.45, BELFRY.top + 0.3], [c[0] - 0.45, c[1] + 0.45, BELFRY.top + 0.3], [c[0], c[1], z(38.7)]]));
}
// Achtkantige naaldspits (vlakken naar de torengevels).
const spireR = SPIRE_APO / Math.cos(Math.PI / 8);
parts.push(hull([...circle(TC, spireR, 8, Math.PI / 8).map(([x, y]) => [x, y, BELFRY.top - 0.2]), [TC[0], TC[1], SPIRE_TOP]]));
const apoAt = (zz) => (SPIRE_APO * (SPIRE_TOP - zz)) / (SPIRE_TOP - BELFRY.top);
// Grote dakvensters aan de voet van de spits en kleine halverwege, op de vier hoofdvlakken.
const lucarne = (dirDeg, r0, r1, w, z0, z1, zPeak, undercut = 0) => {
  const pts = [];
  for (const r of [r0, r1]) for (const s of [-w / 2, w / 2]) pts.push([r, s, z1]);
  pts.push([r0, 0, zPeak], [r1, 0, zPeak]);
  for (const s of [-w / 2, w / 2]) pts.push([r1, s, z0], [r0, s, z0 - undercut]);
  const a = (dirDeg * Math.PI) / 180;
  return hull(pts.map(([r, s, zz]) => [TC[0] + r * Math.cos(a) - s * Math.sin(a), TC[1] + r * Math.sin(a) + s * Math.cos(a), zz]));
};
const zMid = z(46.6);
for (const d of [0, 90, 180, 270]) {
  parts.push(lucarne(d, 1.2, SPIRE_APO + 0.15, 1.6, BELFRY.top - 0.2, BELFRY.top + 1.9, BELFRY.top + 3.0));
  parts.push(lucarne(d, apoAt(zMid) - 0.6, apoAt(zMid) + 0.5, 0.9, zMid, zMid + 1.2, zMid + 1.8, 1.4));
}
// Ronde traptoren tegen de zuidgevel met achtkantig spits dak.
const turret = [-17.4, -TOWER.w - 1.15];
parts.push(prism(circle(turret, 1.3, 16), B, z(21.2)));
parts.push(hull([...circle(turret, 1.3, 8, Math.PI / 8).map(([x, y]) => [x, y, z(21.2) - 0.1]), [turret[0], turret[1], z(25.5)]]));
// Doopkapel in de noordwesthoek met tentdak.
const bapt = [[-19.9, TOWER.w - 0.2], [WEST + 0.2, TOWER.w - 0.2], [WEST + 0.2, 9.6], [-17.75, 9.6], [-19.9, 7.5]];
parts.push(hipped(bapt, z(8.6), [PITCH, PITCH, PITCH, PITCH, PITCH], 20));

// ---------- aanbouwen zuidzijde ----------
parts.push(prism(rect(-3.1, -14.4, 6.6, -AISLE_W + 0.2), B, z(4.0))); // gang
parts.push(prism(rect(13.9, -14.4, 21.0, -NAVE_W + 0.2), B, z(4.0))); // gang achter het koor
parts.push(gableU(6.5, 14.0, -14.4, -AISLE_W + 0.2, z(7.55) - 2.45, 1.0)); // sacristie, nok NAP +7,55
parts.push(prism(rect(19.2, -6.0, 20.2, -NAVE_W + 0.2), B, z(18.7))); // schoorsteen naast het koor
// Ingangsportaal voor het noordtransept.
parts.push(gableV(5.8, 9.4, AISLE_W - 0.2, 10.5, 3.6, 1.0));

// ---------- steunberen ----------
const step = (D, zTop) => [[[0, B], [D, B], [D, zTop], [0, zTop + D * 1.3]]];
for (const s of [1, -1]) {
  for (const u of [-8.45, -2.6]) parts.push(buttress(u, s * AISLE_W, [0, s], 0.9, step(0.55, z(7.6))));
  for (const u of [TRANS[0] + 0.45, TRANS[1] - 0.45]) parts.push(buttress(u, s * AISLE_W, [0, s], 0.9, step(0.6, z(11.5))));
}
const apseDir = (a, b) => {
  const [x, y] = [a[0] + b[0], a[1] + b[1]];
  const l = Math.hypot(x, y);
  return [x / l, y / l];
};
const nChamfer = (() => {
  const dx = APSE_U - CHOIR_END;
  const dy = APSE_V - NAVE_W;
  const l = Math.hypot(dx, dy);
  return [-dy / l, dx / l];
})();
for (const s of [1, -1]) {
  parts.push(buttress(APSE_U, s * APSE_V, apseDir([1, 0], [nChamfer[0], s * nChamfer[1]]), 0.9, step(0.8, z(12.5))));
  parts.push(buttress(CHOIR_END, s * NAVE_W, apseDir([0, s], [nChamfer[0], s * nChamfer[1]]), 0.9, step(0.8, z(12.5))));
}

let solid = union(parts);

// ---------- vensters en deuren als blinde nissen ----------
// Spitsboognis in een vlak (lokaal x langs de gevel, y de diepte), top steiler dan 50 graden.
const niche = (u, v, w, z0, z1, angle = 0, depth = 0.4) => {
  const r = w / 2;
  const p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - 1.25 * r], [0, z1], [-r, z1 - 1.25 * r]]) for (const d of [-0.15, depth]) p.push([a, d, b]);
  return hull(p).rotate([0, 0, angle]).translate([u, v, 0]);
};
// Roosvenster als ondiepe ronde nis met spitse bovenkant (geen vlak plafond).
const rose = (u, v, r, zc, angle = 0, depth = 0.35) => {
  const p = [];
  for (let k = 0; k < 16; k++) {
    const a = (2 * Math.PI * k) / 16;
    if (Math.sin(a) > 0.6) continue;
    for (const d of [-0.15, depth]) p.push([r * Math.cos(a), d, zc + r * Math.sin(a)]);
  }
  for (const d of [-0.15, depth]) p.push([0, d, zc + r * 1.25]);
  return hull(p).rotate([0, 0, angle]).translate([u, v, 0]);
};
const cuts = [];
const N = 180; // nis in de noordgevel (diepte naar -v)
// Schip: lichtbeukvensters en zijbeukvensters per travee.
for (const u of [-11.4, -5.5, 0.35]) {
  cuts.push(niche(u, NAVE_W - 0.0, 2.0, z(12.3), z(15.9), N), niche(u, -NAVE_W, 2.0, z(12.3), z(15.9)));
  cuts.push(niche(u, AISLE_W, 1.6, z(3.0), z(8.3), N), niche(u, -AISLE_W, 1.6, z(3.0), z(8.3)));
}
// Dwarsschip: roosvenster, twee lancetten en twee blinde spitsbogen in de top, beide kopgevels.
for (const s of [1, -1]) {
  const v = s * AISLE_W;
  const ang = s > 0 ? N : 0;
  cuts.push(rose(8, v, 1.6, z(13.5), ang));
  cuts.push(niche(6.8, v, 1.1, z(7.4), z(11.0), ang), niche(9.2, v, 1.1, z(7.4), z(11.0), ang));
  cuts.push(niche(7.3, v, 0.9, z(16.5), z(20.0), ang), niche(8.7, v, 0.9, z(16.5), z(20.0), ang));
}
cuts.push(niche(7.6, 10.5, 1.4, 0, 2.9, N)); // deur noordportaal
// Koor: lichtbeuk boven de kapellen, hoge lancetten in de sluiting.
for (const s of [1, -1]) cuts.push(niche(15.5, s * NAVE_W, 1.8, z(12.4), z(15.9), s > 0 ? N : 0));
{
  const mids = [[(CHOIR_END + APSE_U) / 2, (NAVE_W + APSE_V) / 2, nChamfer], [APSE_U, 0, [1, 0]], [(CHOIR_END + APSE_U) / 2, -(NAVE_W + APSE_V) / 2, [nChamfer[0], -nChamfer[1]]]];
  for (const [u, v, [nx, ny]] of mids) cuts.push(niche(u, v, 1.3, z(7.0), z(14.8), (Math.atan2(ny, nx) * 180) / Math.PI - 90 - 180));
}
// Toren: westportaal, roosvenster, blinde lancetten van de onderste geleding, galmgaten.
const W = -90;
cuts.push(niche(TOWER.u0, 0, 2.4, 0, z(6.5), W, 0.5));
cuts.push(rose(TOWER.u0, 0, 2.0, z(13.6), W));
for (const k of [-2, -1, 0, 1, 2]) {
  cuts.push(niche(TOWER.u0, k * 1.35, 0.9, z(18.3), z(22.6), W, 0.35));
  cuts.push(niche(TC[0] + k * 1.25, TOWER.w, 0.9, z(18.3), z(22.6), N, 0.35));
  if (Math.abs(TC[0] + k * 1.25 - turret[0]) > 1.6) cuts.push(niche(TC[0] + k * 1.25, -TOWER.w, 0.9, z(18.3), z(22.6), 0, 0.35));
}
for (const k of [-0.75, 0.75]) {
  cuts.push(niche(BELFRY.u0, k, 1.0, z(27.0), z(31.8), W));
  cuts.push(niche(BELFRY.u1, k, 1.0, z(27.0), z(31.8), 90));
  cuts.push(niche(TC[0] + k, BELFRY.w, 1.0, z(27.0), z(31.8), N));
  cuts.push(niche(TC[0] + k, -BELFRY.w, 1.0, z(27.0), z(31.8)));
}
// Zuidbeuk westgevel en doopkapel.
cuts.push(niche(WEST, -7.2, 1.2, z(3.5), z(7.4), W));
cuts.push(niche(-19.9, 6.0, 1.0, z(3.5), z(7.4), W));
cuts.push(niche(-16.8, 9.6, 1.0, z(3.5), z(7.4), N));
solid = solid.subtract(union(cuts)).translate([-SHIFT, 0, 0]);

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

const m = (u, v) => [+(u - SHIFT).toFixed(2), v];
await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Nicolaaskerk Sint Nicolaasga",
    origin,
    xAxis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [m(-23.6, 0), m(-23.6, 4.5), m(-23.6, -4.5), m(-18, 10.4), m(-8, 10.6), m(1, 10.6), m(15, 10.0), m(25.2, 0), m(18, -15.1), m(5, -15.1), m(-17.4, -7.2), m(-21.5, -6)],
    replacesBuildings: ["NL.IMBAG.Pand.0051100001235469"],
    description:
      "Neogotische kruisbasiliek uit 1887 (J.D. van der Weide); oorsprong op de viering, +X langs de as naar het koor (oost-noordoost), +Y naar het noorden. Schip, dwarsschip en koor met zadeldaken van 58 graden en driezijdige koorsluiting, zijbeuken met lessenaarsdaken, westtoren met steunberen, balustrade, vier pinakels en achtkantige naaldspits met dakvensters, traptoren, doopkapel, sacristie en noordportaal; vensters, roosvensters en galmgaten als blinde nissen.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveNapM: 16.4,
      naveRidgeNapM: 23.9,
      aisleEaveNapM: 9.0,
      towerFirstStageNapM: 25.0,
      towerBalustradeNapM: 35.5,
      pinnacleNapM: 38.7,
      spireTopNapM: 60.0,
      lengthM: +(APSE_U - TOWER.u0 + 0.95).toFixed(1),
      widthM: 2 * AISLE_W,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/13252",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001235469",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://commons.wikimedia.org/wiki/File:Sint_Nicolaasga_-_Nicolaaskerk.JPG",
      "https://commons.wikimedia.org/wiki/File:Sint_Nicolaasga,_de_Sint_Nicolaaskerk_RM13252_IMG_2169_2018-04-17_12.45.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_-_Sint_Nicolaasga_-_20163942_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Rijksmonument_Sint_Nicolaaskerk_in_Sint_Nicolaasga,_01-08-1991,_signatuur_67493.jpg",
      "https://commons.wikimedia.org/wiki/File:Sint-Nyk.jpg",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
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
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`),
  j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
