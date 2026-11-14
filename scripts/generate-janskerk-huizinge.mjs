// Janskerk (Johannes de Doperkerk) in Huizinge, rijksmonument. Romanogotische eenbeukige kerk van
// omstreeks 1250 met een rondgesloten apsis: de apsis is in zeven smalle vlakken verdeeld door
// lisenen, met een rondboogfries en ronde nissen boven en licht spitsbogige vensters daaronder.
// Het schip heeft vier gewelfde traveeën, buiten gescheiden door brede lisenen; het zadeldak loopt
// over de apsis door in zeven dakvlakken naar één top op het eind van de nok. De lage, ongelede
// toren uit de 14de eeuw staat tegen de westgevel en heeft sinds 1868 een vierzijdige
// piramidespits met een licht uitlopende voet (tot 1848 een zadeldak, daarna kort een dubbele
// koepel). In de 15de eeuw kreeg de zuidmuur gotische spitsboogvensters.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 4,0 graden ten noorden van
// oost (langsgevels in de BAG), +Y (v) naar het noorden; de toren ligt op -X, de apsis op +X.
// z = 0 op NAP +4,2 m, het maaiveld langs schip en apsis (AHN dtm_05m) op de wierde; voor de
// toren loopt het af naar NAP +3,9 m, de vlakke modelvoet ligt op -0,7 m.
//
// Contour uit de BAG (pand 0024100000148157), dakvlakken en hoogtes uit AHN dsm_05m (vlakfit) en
// de 3D BAG, vensters, nissen en deuren geschat uit foto's op Wikimedia Commons (RCE en eigen
// opnames).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "janskerk-huizinge";
const B = -0.7;
const GROUND_NAP = 4.2;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden tussen de langsgevels van het schip, op de grens van de tweede en derde travee.
const ORIGIN = [240633.0, 596189.45];
const AXIS_DEG = 4.0;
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
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Lisene: plat blok van breedte w dat `out` m buiten de gevel steekt, tot hoogte zTop.
const lisene = ([x, y], [ox, oy], w, out, zTop) => {
  const r = w / 2, pts = [];
  for (const a of [-r, r]) for (const d of [-0.2, out]) for (const z of [B, zTop]) pts.push([a, d, z]);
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

// ---------- schip en apsis ----------
// Schip 9,78 m breed (BAG), van de toren (u = -13,77) tot het begin van de apsis (u = 14,3).
// Apsis: halve veelhoek met zeven vlakken rond (14,3; 0), hoekpunten op 5,1 m (BAG: lisenen op
// 12,9, 38,6 en 64,3 graden van de as, muur op het midden van de vlakken 4,95-5,0 m).
// AHN-vlakfit: dakvlakken 1,42 en 1,33 m per m (gemiddeld 53,9 graden), nok NAP +20,16 m midden
// boven het schip, goot op de muurlijn NAP +13,45 m. Het DSM-profiel langs de nok blijft tot
// u = 16,0 op nokhoogte en daalt dan met circa 2 m per m naar de apsis: daar ligt de top van de
// zeven apsisdakvlakken.
const HV = 4.89;
const TOWER_E = -13.77; // westgevel van het schip, tegen de toren
const A0 = 14.3; // middelpunt van de apsis
const AR = 5.1;
const apse = [-3, -2, -1, 1, 2, 3].map((k) => {
  const t = rad((k - Math.sign(k) * 0.5) * (180 / 7));
  return [A0 + AR * Math.cos(t), AR * Math.sin(t)];
});
const wallPoly = [[TOWER_E, -HV], [A0, -HV], ...apse, [A0, HV], [TOWER_E, HV]];
const RIDGE = nap(20.16);
const EAVE = nap(13.45);
const K = (RIDGE - EAVE) / HV;
const APEX = [16.0, 0];
const OVER = 0.4;
const cEdges = edges(wallPoly);
const westIndex = cEdges.length - 1; // laatste ribbe: tegen de toren (geen dakvlak)
// Elk dakvlak gaat door zijn gootlijn (EAVE op de muur) en door de top (RIDGE); voor de
// langsgevels is dat het zadeldak van het schip.
const roofPlanes = cEdges.filter((_, i) => i !== westIndex).map(({ n, d }) => {
  const k = (RIDGE - EAVE) / (d - (n[0] * APEX[0] + n[1] * APEX[1]));
  return [-k * n[0], -k * n[1], EAVE + k * d];
});
const extPoly = offsetPoly(wallPoly, cEdges.map((_, i) => (i === westIndex ? 0 : OVER)));
const FASCIA = EAVE - K * OVER - 0.25; // onderkant van de goot
const walls = prism(wallPoly, B, FASCIA + 0.5);
const roof = roofed(extPoly, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...ring(wallPoly, FASCIA - OVER), ...ring(extPoly, FASCIA + 0.01)]);
// Het zadeldak loopt door tot in de torenspits, zodat de nok daar niet als topgevel eindigt.
const naveWest = roofed(rect(-15.0, -3.9, TOWER_E + 0.1, 3.9), [[0, K, RIDGE], [0, -K, RIDGE]]);
let church = union([walls, roof, kraag, naveWest]);

// Lisenen. Schip: 0,65 m breed en 0,32 m diep (BAG) op de traveegrenzen en de hoeken; apsis:
// 0,45 m breed en 0,25 m diep op de zes hoekpunten. Ze lopen door tot in de kraag onder de goot.
const S = [0, -1], N = [0, 1];
const LTOP = FASCIA - OVER + 0.4;
const parts = [];
for (const u of [-6.15, 0.58, 7.22, 13.9]) for (const [s, o] of [[-1, S], [1, N]]) parts.push(lisene([u, s * HV], o, 0.65, 0.32, LTOP));
for (const [s, o] of [[-1, S], [1, N]]) parts.push(prism(rect(TOWER_E, s < 0 ? -HV - 0.32 : HV - 0.2, -13.12, s < 0 ? -HV + 0.2 : HV + 0.32), B, LTOP));
for (const [x, y] of apse) {
  const l = Math.hypot(x - A0, y);
  parts.push(lisene([x, y], [(x - A0) / l, y / l], 0.45, 0.25, LTOP));
}
church = union([church, ...parts]);

// Gevelindeling (nissen 0,3-0,45 m diep). Traveeën tussen de lisenen: 1 (u -13,1..-6,5),
// 2 (-5,8..0,3), 3 (0,9..6,9), 4 (7,5..13,6).
const cuts = [];
// Zuidgevel: travee 1 de spitsboogingang met een klein venster erboven, travee 2 en 3 gotische
// spitsboogvensters (15de eeuw) met in travee 3 een dichtgezette deur, travee 4 een witte nis,
// het grootste venster en een klein venster eronder.
cuts.push(niche([-9.8, -HV], S, 1.4, 0, 4.4, 0.45));
cuts.push(niche([-9.8, -HV], S, 1.0, 5.6, 7.9));
cuts.push(niche([-2.8, -HV], S, 1.2, 3.2, 8.0));
cuts.push(niche([3.6, -HV], S, 1.4, 3.2, 8.2));
cuts.push(niche([5.6, -HV], S, 1.2, 0, 2.6, 0.4));
cuts.push(niche([8.4, -HV], S, 1.0, 0.4, 3.0));
cuts.push(niche([11.0, -HV], S, 1.8, 4.0, 8.3, 0.4));
cuts.push(niche([11.0, -HV], S, 0.9, 1.6, 3.0));
// Noordgevel: travee 1 een blinde spitsboog bij de toren en de voormalige noordingang met een
// venster erboven, travee 2 tot 4 hoge rondboogvensters, in travee 4 een witte nis.
cuts.push(niche([-11.7, HV], N, 1.2, 0, 3.4));
cuts.push(niche([-8.8, HV], N, 1.8, 0, 4.0, 0.45));
cuts.push(niche([-8.8, HV], N, 1.0, 5.2, 7.8));
cuts.push(niche([-2.8, HV], N, 1.1, 4.8, 8.0));
cuts.push(niche([3.9, HV], N, 1.1, 4.8, 8.0));
cuts.push(niche([10.8, HV], N, 1.2, 4.6, 8.2));
cuts.push(niche([8.6, HV], N, 1.0, 0.4, 2.8));
// Apsis: een licht spitsboogvenster in elk van de zeven vlakken.
for (let i = 1; i <= 7; i++) cuts.push(niche(cEdges[i].mid, cEdges[i].n, 1.1, 3.4, 6.9, 0.4));
church = church.subtract(union(cuts));

// ---------- toren: 7,92 m breed (BAG), ongeleed, piramidespits (1868) ----------
// AHN-vlakfit op de vier dakvlakken: 2,09-2,14 m per m (64,5 graden), top NAP +27,0 m (3D BAG;
// het DSM ziet de dunne top op +26,5). De vlakken lopen tot de muurlijn op NAP +18,6 m; daar
// loopt de voet 0,45 m uit naar een goot op NAP +18,25 m (DSM: vlakke rand op +18,2 m langs de
// zuidkant). De top ligt 0,4 m ten westen van het midden van de BAG-contour, die tot de
// westgevel van het schip doorloopt: de spits staat op het vierkant tot u = -14,2.
const TW = -22.12;
const TEAST = -14.2;
const TH = 3.96;
const TEAVE = nap(18.6);
const TTOP = nap(27.0);
const TCU = (TW + TEAST) / 2;
const tSquare = rect(TW, -TH, TEAST, TH);
const TOVER = 0.45;
const tExt = rect(TW - TOVER, -TH - TOVER, TEAST + TOVER, TH + TOVER);
const TGUTTER = nap(18.25);
const body = prism(tSquare, B, TEAVE + 0.05);
const spire = hull([...ring(tSquare, TEAVE), [TCU, 0, TTOP]]);
const flare = hull([...ring(tExt, TGUTTER - 0.3), ...ring(tExt, TGUTTER), ...ring(tSquare, TEAVE + 0.1)]);
const tKraag = hull([...ring(tSquare, TGUTTER - 0.3 - TOVER), ...ring(tExt, TGUTTER - 0.3 + 0.01)]);
let tower = union([body, spire, flare, tKraag]);
const tc = [];
// Westgevel: kleine deur onderin, een klein spitsboogvenster erboven, het galmgat bovenin.
tc.push(niche([TW, 0], [-1, 0], 1.0, 0, 2.2, 0.45));
tc.push(niche([TW, 0], [-1, 0], 0.9, 2.8, 4.3));
// Galmgaten (rondboog met galmborden) in de west-, noord- en zuidgevel, onder de wijzerplaat.
tc.push(niche([TW, 0], [-1, 0], 1.1, 9.4, 11.8, 0.45));
for (const s of [-1, 1]) tc.push(niche([TCU, s * TH], [0, s], 1.1, 9.4, 11.8, 0.45));
tower = tower.subtract(union(tc));

const solid = union([church, tower]);
{
  const comps = solid.decompose();
  if (comps.length !== 1) throw new Error(`${comps.length} delen`);
  if (solid.genus() !== 0) console.warn(`genus ${solid.genus()}`);
}

// Maaiveldpunten 0,7 m buiten de langsgevels en rond de apsis, op de wierde (AHN NAP +4,2 tot
// +4,4 m). Voor de toren loopt het maaiveld af naar +3,9 m; daar liggen bewust geen punten.
const groundSamplePoints = [
  [-10, -5.6], [-3, -5.6], [4, -5.6], [11, -5.6],
  [-10, 5.6], [-3, 5.6], [4, 5.6], [11, 5.6],
  [20.1, 0], [18.9, -3.7], [18.9, 3.7],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Janskerk Huizinge",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.55,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0024100000148157"],
    description:
      "Oorsprong midden tussen de langsgevels van het schip op NAP +4,2 m, +X langs de nok naar het oosten, toren op -X; eenbeukige romanogotische kerk met lisenen, een rondgesloten apsis in zeven vlakken onder dakvlakken naar één top en een ongelede westtoren met piramidespits; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveBaseM: [28.07, 9.78],
      apseRadiusM: AR,
      naveRidgeNapM: 20.16,
      naveEaveNapM: 13.45,
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      towerBaseM: [8.35, 7.92],
      towerEaveNapM: 18.6,
      towerSpireTopNapM: 27.0,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148157",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://nl.wikipedia.org/wiki/Janskerk_(Huizinge)",
      "https://www.openstreetmap.org/way/50983946",
      "https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Huizinge",
      "https://commons.wikimedia.org/wiki/File:Huizinge_Church.JPG",
      "https://commons.wikimedia.org/wiki/File:Huizinge_-_hervormde_kerk_-_zijaanzicht.jpg",
      "https://commons.wikimedia.org/wiki/File:Huizinge_-_Janskerk_-_koor.jpg",
      "https://commons.wikimedia.org/wiki/File:Huizinge,_Jehannes_de_Dopertsjerke.jpg",
      "https://commons.wikimedia.org/wiki/File:Johannes_de_Doperkerk1_Huizinge.jpg",
      "https://commons.wikimedia.org/wiki/File:Johannes_de_Doperkerk2_Huizinge.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuid-oosten_-_Huizinge_-_20118396_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_met_kerktoren_en_kerkhof_-_Huizinge_-_20364874_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Huizinge_-_20118446_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_vanuit_het_noord-oosten_-_Huizinge_-_20118393_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Voormalige_noord_ingang_-_Huizinge_-_20118435_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Plattegrond_Johannes_de_Doperkerk_Huizinge.jpg",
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
