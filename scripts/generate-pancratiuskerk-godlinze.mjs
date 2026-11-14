// Pancratiuskerk in Godlinze (Stichting Oude Groninger Kerken, rijksmonument 9469). Romanogotische
// eenbeukige kerk van tufsteen en baksteen (12de-13de eeuw) met een koor uit de tweede helft van de
// 15de eeuw dat buiten driezijdig gesloten is. Het schip heeft een zadeldak dat over het koor in
// drie schilden doorloopt naar één top. Tegen de westkant staat de toren (onderbouw circa 1200, na
// de instorting van 1583 herbouwd na 1594) in drie geledingen, met een zadeldak tussen twee
// topgevels (nok oost-west), 28,5 m hoog. De BAG noemt 1886 als bouwjaar; dat is een
// registratiejaar, geen bouwjaar.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok van het schip naar het oosten, 5,8 graden
// ten noorden van oost (langsgevels in de BAG), +Y (v) naar het noorden; de toren ligt op -X.
// z = 0 op NAP +5,75 m, het maaiveld langs de noordgevel (AHN dtm_05m). Het kerkhof loopt af van
// NAP +6,25 m langs de zuidgevel naar +5,3 m voor de toren; de vlakke modelvoet ligt op -1,0 m.
//
// Contour uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit), geledingen, vensters,
// nissen en steunberen geschat uit foto's op Wikimedia Commons (RCE en eigen opnames).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "pancratiuskerk-godlinze";
const B = -1.0;
const GROUND_NAP = 5.75;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden tussen de langsgevels van het schip, ter hoogte van de middelste travee.
const ORIGIN = [249995.02, 599399.3];
const AXIS_DEG = 5.8;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 45) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// Lijnen n·p = d van een convexe veelhoek (tegen de klok in) en de veelhoek van die lijnen,
// elk verschoven met offsets[i] (voor oversteken).
const edges = (poly) => poly.map(([x0, y0], i) => {
  const [x1, y1] = poly[(i + 1) % poly.length];
  const l = Math.hypot(x1 - x0, y1 - y0), n = [(y1 - y0) / l, -(x1 - x0) / l];
  return { n, d: n[0] * x0 + n[1] * y0, mid: [(x0 + x1) / 2, (y0 + y1) / 2], len: l, a: [x0, y0], b: [x1, y1] };
});
const offsetPoly = (poly, offsets) => {
  const E = edges(poly).map((e, i) => ({ ...e, d: e.d + offsets[i] }));
  return E.map((e, i) => {
    const f = E[(i + E.length - 1) % E.length];
    const det = f.n[0] * e.n[1] - f.n[1] * e.n[0];
    return [(f.d * e.n[1] - e.d * f.n[1]) / det, (f.n[0] * e.d - e.n[0] * f.d) / det];
  });
};

// ---------- schip en koor: 9,4 m breed (BAG), koor driezijdig gesloten ----------
// AHN-vlakfit: beide dakvlakken 1,31 m per m (52,6 graden), nok NAP +19,13 m midden boven het
// schip, goot op de muurlijn NAP +12,97 m. Over het koor lopen de schilden naar één top op
// u = 15,9 (DSM-profiel langs de nok: 19,1 tot u = 15,5, dan steil omlaag tot de oostgevel).
const HV = 4.7;
const TOWER_E = -13.1; // oostgevel van de toren
const C0 = 15.6; // begin van de schuine koorzijden
const CE = 18.81; // oostgevel van het koor
const CH = 2.2; // halve breedte van de oostgevel
const wallPoly = [[TOWER_E - 0.1, -HV], [C0, -HV], [CE, -CH], [CE, CH], [C0, HV], [TOWER_E - 0.1, HV]];
const RIDGE = nap(19.13);
const K = 1.31;
const EAVE = RIDGE - K * HV;
const APEX = [15.9, 0];
const OVER = 0.4;
const cEdges = edges(wallPoly);
const westIndex = cEdges.length - 1; // laatste ribbe: in de toren (geen dakvlak)
// Elk dakvlak gaat door zijn gootlijn (EAVE op de muur) en door de top (RIDGE).
const roofPlanes = cEdges.filter((_, i) => i !== westIndex).map(({ n, d }) => {
  const k = (RIDGE - EAVE) / (d - (n[0] * APEX[0] + n[1] * APEX[1]));
  return [-k * n[0], -k * n[1], EAVE + k * d];
});
const extPoly = offsetPoly(wallPoly, cEdges.map((_, i) => (i === westIndex ? 0 : OVER)));
const FASCIA = EAVE - K * OVER - 0.25; // onderkant van de goot
const walls = prism(wallPoly, B, FASCIA + 0.5);
const roof = roofed(extPoly, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...ring(wallPoly, FASCIA - OVER), ...ring(extPoly, FASCIA + 0.01)]);
let church = union([walls, roof, kraag]);

// Steunberen. Zuidwesthoek van het schip: hoge schuine beer (BAG 1,3 m breed, 1,7 m diep aan de
// voet; AHN: tot de goot 0,6 m uit de muur). Noordwesthoek: kleinere beer. Koor: hoekberen op de
// vier knikken, schuin naar buiten (BAG), tot vlak onder de goot met een afgeschuinde kop.
const buttress = ([x, y], [ox, oy], w, outBase, outTop, zTop) => {
  const r = w / 2, pts = [];
  for (const a of [-r, r]) {
    pts.push([a, -0.3, B], [a, outBase, B], [a, outBase, 0.4], [a, -0.3, zTop + outTop]);
    pts.push([a, outTop, zTop], [a, -0.3, zTop]);
  }
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const S = [0, -1], N = [0, 1];
const parts = [];
parts.push(buttress([-11.85, -HV], S, 1.3, 1.6, 0.6, EAVE - 0.9));
parts.push(buttress([-11.75, HV], N, 0.9, 1.0, 0.35, EAVE - 1.2));
const corner = (i) => {
  const e0 = cEdges[i - 1], e1 = cEdges[i];
  const bis = [e0.n[0] + e1.n[0], e0.n[1] + e1.n[1]], l = Math.hypot(...bis);
  return buttress(e1.a, [bis[0] / l, bis[1] / l], 0.9, 1.15, 0.45, EAVE - 0.8);
};
for (const i of [1, 2, 3, 4]) parts.push(corner(i));
church = union([church, ...parts]);

// Gevelindeling (nissen 0,3-0,45 m diep).
const cuts = [];
// Zuidgevel, west naar oost: klein rondboogvenster, hoge spitsboogvensters, klein venster,
// spitsboogvensters en het grote venster in het laatste vak voor het koor.
cuts.push(niche([-10.4, -HV], S, 0.9, 3.4, 5.4));
for (const u of [-7.9, 0.3, 8.5]) cuts.push(niche([u, -HV], S, 1.3, 1.8, 5.4, 0.35));
cuts.push(niche([3.6, -HV], S, 0.9, 2.6, 4.2));
cuts.push(niche([14.0, -HV], S, 1.4, 1.8, 5.6, 0.35));
// Dichtgemetselde zuidingang en blinde bogen in de westelijke helft.
cuts.push(niche([-4.6, -HV], S, 1.5, 0, 3.4));
// Noordgevel: vierkant venster, rondboogvensters, blinde bogen en de oude noordingang.
cuts.push(niche([6.5, HV], N, 0.9, 3.6, 4.6));
for (const u of [2.0, -5.0, -8.6]) cuts.push(niche([u, HV], N, 1.0, 2.6, 5.0, 0.35));
for (const u of [-6.8, 10.5]) cuts.push(niche([u, HV], N, 1.1, 1.0, 4.4));
cuts.push(niche([-11.0, HV], N, 1.2, 0, 2.6, 0.4));
// Koor: groot rondboogvenster in de zuidoostzijde, ingang (1865) met venster erboven in de
// oostgevel, klein rondboogvenster in de noordoostzijde.
cuts.push(niche(cEdges[1].mid, cEdges[1].n, 1.9, 1.7, 5.7, 0.4));
cuts.push(niche(cEdges[2].mid, cEdges[2].n, 1.3, 0, 2.6, 0.45));
cuts.push(niche(cEdges[2].mid, cEdges[2].n, 0.9, 3.6, 5.6));
cuts.push(niche(cEdges[3].mid, cEdges[3].n, 0.9, 2.6, 5.2));
church = church.subtract(union(cuts));

// ---------- toren: 7,9 x 7,9 m (BAG), drie geledingen ----------
// Hoogtes uit foto (zuidgevel, geschaald op de goot uit het AHN): lijst op NAP +15,6 en +21,3 m,
// goot NAP +27,5 m; AHN: nok oost-west op NAP +34,3 m, dakvlakken 1,8 tot 1,9 m per m. De geledingen
// springen elk 0,15 m in (foto en DSM-omhullende 7,3 m breed boven de goot).
const TW = -21.0;
const TH = 3.95;
const T1 = nap(15.6), T2 = nap(21.3), TE = nap(27.5), TR = nap(34.3);
const st = (inset, z0, z1) => prism(rect(TW + inset, -TH + inset, TOWER_E - inset, TH - inset), z0, z1);
const lower = st(0, B, T1);
const middle = st(0.15, T1 - 0.1, T2);
const upper = st(0.3, T2 - 0.1, TE + 0.4);
const UH = TH - 0.3;
const KT = (TR - TE) / UH;
const TOVER = 0.2;
const TFASCIA = TE - KT * TOVER - 0.2;
const tPlanes = [[0, -KT, TE + KT * UH], [0, KT, TE + KT * UH]];
const u0 = TW + 0.3, u1 = TOWER_E - 0.3;
const tRoof = roofed(rect(u0 + 0.5, -UH - TOVER, u1 - 0.5, UH + TOVER), tPlanes).trimByPlane([0, 0, 1], TFASCIA);
const tKraag = hull([...ring(rect(u0, -UH, u1, UH), TFASCIA - TOVER), ...ring(rect(u0, -UH - TOVER, u1, UH + TOVER), TFASCIA + 0.01)]);
// Topgevels west en oost, 0,6 m dik, 0,3 m boven het dak.
const COPING = 0.3;
const tGables = [[u0, u0 + 0.6], [u1 - 0.6, u1]].map(([a, b]) => roofed(rect(a, -UH, b, UH), tPlanes.map(([p, q, c]) => [p, q, c + COPING]), TE));
let tower = union([lower, middle, upper, tRoof, tKraag, ...tGables]);
const tc = [];
const TCU = (TW + TOWER_E) / 2;
// Westgevel: rondboogingang (sinds 1703) met blinde bogen ernaast, daarboven een rij romaanse
// blinde bogen met een klein venster in het midden.
tc.push(niche([TW, 0], [-1, 0], 1.6, 0, 2.9, 0.45));
for (const v of [-2.9, -1.6, 1.6, 2.9]) tc.push(niche([TW, v], [-1, 0], 1.0, 0.3, 3.3));
for (const v of [-2.7, -1.35, 1.35, 2.7]) tc.push(niche([TW, v], [-1, 0], 1.0, 4.4, 8.4));
tc.push(niche([TW, 0], [-1, 0], 0.9, 5.4, 7.6, 0.4));
// Zuid- en noordgevel van de onderste geleding: dezelfde twee rijen blinde bogen.
for (const s of [-1, 1]) {
  for (const u of [-3.0, -1.5, 0, 1.5, 3.0]) tc.push(niche([TCU + u, s * TH], [0, s], 1.0, 0.3, 3.3));
  for (const u of [-2.7, -1.35, 1.35, 2.7]) tc.push(niche([TCU + u, s * TH], [0, s], 1.0, 4.4, 8.4));
  tc.push(niche([TCU, s * TH], [0, s], 0.9, 5.4, 7.6, 0.4));
}
// Middelste geleding: smal venster in het midden van elke vrije gevel.
const M = TH - 0.15;
tc.push(niche([TW + 0.15, 0], [-1, 0], 0.6, T2 - 4.0, T2 - 2.2));
for (const s of [-1, 1]) tc.push(niche([TCU, s * M], [0, s], 0.6, T2 - 4.0, T2 - 2.2));
// Bovenste geleding: twee spitsboogalmgaten per gevel; oostgevel boven het schip.
const UPF = TH - 0.3;
for (const w of [-0.95, 0.95]) {
  tc.push(niche([TW + 0.3, w], [-1, 0], 0.95, T2 + 1.0, T2 + 3.9, 0.4));
  tc.push(niche([TOWER_E - 0.3, w], [1, 0], 0.95, T2 + 1.0, T2 + 3.9, 0.4));
  for (const s of [-1, 1]) tc.push(niche([TCU + w, s * UPF], [0, s], 0.95, T2 + 1.0, T2 + 3.9, 0.4));
}
// Twee kleine vensters boven elkaar in beide topgevels.
for (const [x, nx] of [[u0, -1], [u1, 1]]) {
  tc.push(niche([x, 0], [nx, 0], 0.7, TE + 0.9, TE + 2.3));
  tc.push(niche([x, 0], [nx, 0], 0.6, TE + 3.2, TE + 4.4));
}
tower = tower.subtract(union(tc));

const solid = union([church, tower]);
{
  const comps = solid.decompose();
  if (comps.length !== 1) throw new Error(`${comps.length} delen`);
  if (solid.genus() !== 0) console.warn(`genus ${solid.genus()}`);
}

// Maaiveldpunten 0,8 m buiten de gevels van schip en koor. Voor de toren (NAP +5,3) en langs de
// zuidkant van de toren ligt het kerkhof lager; punten daar zouden het schip laten wegzakken.
const groundSamplePoints = [
  [-9, -5.5], [-1, -5.5], [7, -5.5], [14, -5.5],
  [-9, 5.5], [-1, 5.5], [7, 5.5], [14, 5.5],
  [19.6, 0], [17.6, -4.2], [17.6, 4.2],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Pancratiuskerk Godlinze",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.55,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0010100000014339"],
    description:
      "Oorsprong midden tussen de langsgevels van het schip op NAP +5,75 m, +X langs de nok naar het oosten, toren op -X; eenbeukige romanogotische kerk met driezijdig gesloten koor onder één dak met schilden en de westtoren in drie geledingen met zadeldak tussen topgevels; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      churchBaseM: [31.9, 9.4],
      churchRidgeNapM: 19.13,
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchEaveNapM: +(EAVE + GROUND_NAP).toFixed(2),
      towerBaseM: [7.9, 7.9],
      towerStagesNapM: [15.6, 21.3],
      towerEaveNapM: 27.5,
      towerRidgeNapM: 34.3,
      towerRoofPitchDeg: +((Math.atan(KT) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000014339",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9469",
      "https://nl.wikipedia.org/wiki/Pancratiuskerk_(Godlinze)",
      "https://www.openstreetmap.org/way/48350806",
      "https://commons.wikimedia.org/wiki/Category:Pancratiuskerk_(Godlinze)",
      "https://commons.wikimedia.org/wiki/File:Godlinze_-_hervormde_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Godlinze_-_hervormde_kerk_(2).jpg",
      "https://commons.wikimedia.org/wiki/File:Romanogotische_kerk_van_Godlinze.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDZIJDE_-_Godlinze_-_20315020_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDGEVEL_-_Godlinze_-_20261954_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_WESTZIJDE_EN_NOORDZIJDE_-_Godlinze_-_20315019_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_vanuit_het_westen_-_Godlinze_-_20078710_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_en_toren_op_omgracht_kerkhof_vanuit_het_zuid-oosten_-_Godlinze_-_20078711_-_RCE.jpg",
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
