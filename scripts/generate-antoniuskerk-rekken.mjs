// Antoniuskerk Rekken (Lindevoort 20): zaalkerk van 1889-1890 (architect
// Witkamp, Groenlo) na de blikseminslag van 1889, met een driezijdig gesloten
// consistorie aan de oostkant onder een driezijdig leien schild, tegen de
// bakstenen westtoren van circa 1655 die de brand doorstond (rijksmonumenten
// 509419 en 14620). Het schip heeft een gepleisterde plint, een uitgemetselde
// gootlijst en acht traveeën met lisenen en rondboogvensters per zijde; de
// zuidingang zit in de vierde travee, de oostingang in de consistorie. De toren
// heeft drie geledingen met versnijdingen, een rondboogdeur in het westen,
// gekoppelde galmgaten en een tentdak. Tegen de noordgevel staat sinds
// 2023-2024 een lage aanbouw met plat dak en een glasstrook langs de kerk
// (luchtfoto's 2023, 2024 en 2026; niet in het AHN). Alles is één BAG-pand
// (1859100000802825).
//
// Gebouwstelsel: u loopt langs de as van toren naar koor (2,7 graden rechtsom
// van RD-oost, uit de nok en de langsgevels in BAG en 3D BAG), v naar het
// noorden. Hoogtes in meters boven NAP +27,15 (AHN dtm_05m rondom de kerk
// 26,9-27,4; zuidkant iets lager dan de noordkant).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "antoniuskerk-rekken";
const B = -0.3;
const GROUND_NAP = 27.15;
const O = [246585, 457022];
const DEG = -2.7;
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const at = (poly, z) => poly.map(([u, v]) => [u, v, z]);
// Convexe veelhoek (linksom) met elke zijde d[i] naar buiten verschoven.
const offsetPoly = (poly, d) => {
  const lines = poly.map((p, i) => {
    const q = poly[(i + 1) % poly.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l];
    return { p: [p[0] + n[0] * d[i], p[1] + n[1] * d[i]], dir: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] };
  });
  return lines.map((L, i) => {
    const P = lines[(i + lines.length - 1) % lines.length];
    const den = P.dir[0] * L.dir[1] - P.dir[1] * L.dir[0];
    const t = ((L.p[0] - P.p[0]) * L.dir[1] - (L.p[1] - P.p[1]) * L.dir[0]) / den;
    return [P.p[0] + P.dir[0] * t, P.p[1] + P.dir[1] * t];
  });
};

// ---------- schip en consistorie (1889) ----------
// BAG: westgevel u = -12,65, zuidmuur v = -5,14, noordmuur v = 5,02; de
// consistorie begint op u = 13,86 / 13,82 en sluit met twee schuine zijden
// (45 graden) op een oostgevel u = 16,72 van v = -2,19 tot 2,22.
// Nok op v = -0,06 op 12,60 (3D BAG NAP +39,85, AHN 39,8), langsdakvlakken
// helling 1,21 (50,4 graden, 3D BAG 50,2-50,4): goot op de muur 6,45 (3D BAG
// 33,5-33,6). Het schild van de consistorie: drie vlakken door de goot op
// dezelfde hoogte die in één punt op de nok samenkomen (u = 13,84); dat geeft
// 59,6 graden voor de schuine zijden (3D BAG 59,9 en 60,8) en 65 graden voor
// de oostzijde.
const NW = -12.65, NS = -5.14, NN = 5.02, CS = 13.86, CN = 13.82, AE = 16.72, AS = -2.19, AN = 2.22;
const RV = -0.06, RIDGE = 12.6, SL = 1.21, APEX_U = 13.84;
const EAVE = RIDGE - SL * (RV - NS);
const nave = [[NW, NS], [CS, NS], [AE, AS], [AE, AN], [CN, NN], [NW, NN]];
// Dakvlak door de muur p→q (binnenkant links) op goothoogte, oplopend naar binnen.
const wallPlane = (p, q, slope) => {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l];
  if (slope === undefined) slope = (RIDGE - EAVE) / ((APEX_U - p[0]) * n[0] + (RV - p[1]) * n[1]);
  return [slope * n[0], slope * n[1], EAVE - slope * (n[0] * p[0] + n[1] * p[1])];
};
const planes = [
  wallPlane(nave[0], nave[1], SL), // zuid
  wallPlane(nave[1], nave[2]), // zuidoost
  wallPlane(nave[2], nave[3]), // oost
  wallPlane(nave[3], nave[4]), // noordoost
  wallPlane(nave[4], nave[5], SL), // noord
];
const body = roofed(nave, planes);
// Gootlijst: het leien dak steekt 0,3 m over de uitgemetselde gootlijst; onder
// de dakrand een boeiboord tot 5,65 en een kraag van 53 graden naar de muur.
const OVER = 0.3, ZC = 5.65;
const naveOff = offsetPoly(nave, [OVER, OVER, OVER, OVER, OVER, 0]);
const eaves = union([
  roofed(naveOff, planes).trimByPlane([0, 0, 1], ZC),
  hull([...at(nave, ZC - 0.4), ...at(naveOff, ZC)]),
]);
// Gepleisterde plint tot 0,9 m, 0,12 m uitspringend, schuine bovenkant.
const plinthOff = offsetPoly(nave, [0.12, 0.12, 0.12, 0.12, 0.12, 0.12]);
const plinth = hull([...at(plinthOff, B), ...at(plinthOff, 0.75), ...at(nave, 0.9)]);
// Lisenen tussen de acht traveeën en op de hoeken (register; foto's RCE),
// 0,6 m breed en 0,25 m uitspringend, tot onder de gootlijst.
const BAY = (CS - NW) / 8;
const lisenen = [];
for (let k = 0; k <= 8; k++) {
  const u = NW + k * BAY, u0 = Math.max(NW, u - 0.3), u1 = Math.min(CN, u + 0.3);
  lisenen.push(box(u0, NS - 0.25, B, u1, NS + 0.1, ZC - 0.3), box(u0, NN - 0.1, B, u1, NN + 0.25, ZC - 0.3));
}

// ---------- toren (circa 1655) ----------
// BAG: u = -16,67 tot de westgevel, v = -2,47 tot 2,44. Drie geledingen met
// versnijdingen van 0,15 m op 5,8 en 11,9 (foto's RCE en Commons, geschat),
// galmgeleding tot 13,45, een kraag tot de dakrand op 13,9-14,0 (AHN en 3D BAG
// NAP +41,2-41,5 op de rand) en een tentdak tot 18,45 (3D BAG NAP +45,65,
// AHN 45,6) met vlakken van 64 graden (oost en west) en 61 graden (noord en
// zuid), 3D BAG 60-64. De oostzijde zit in de westgevel van het schip.
const TW = -16.67, TE = -12.43, TS = -2.45, TN = 2.45, L1 = 5.8, L2 = 11.9, TOP = 13.45;
const TAPEX = [-14.55, 0, 18.45], ROOF_EDGE = 13.9, ROOF_TOP = 14.0;
const st = (i) => rect(TW + i, TS + i, TE, TN - i);
const tower = union([
  prism(st(0), B, L1),
  hull([...at(st(0), L1 - 0.01), ...at(st(0.15), L1 + 0.15)]),
  prism(st(0.15), L1, L2),
  hull([...at(st(0.15), L2 - 0.01), ...at(st(0.3), L2 + 0.15)]),
  prism(st(0.3), L2, TOP),
  // Kraag, boeiboord en tentdak als één convexe vorm.
  hull([...at(st(0.3), TOP), ...at(rect(TW - 0.05, TS - 0.05, TE + 0.05, TN + 0.05), ROOF_EDGE),
    ...at(rect(TW - 0.05, TS - 0.05, TE + 0.05, TN + 0.05), ROOF_TOP), TAPEX]),
]);

// ---------- aanbouw (2023-2024) ----------
// BAG: u = -6,43 tot 11,59, tot v = 11,65 ten noorden van het schip. Plat dak,
// hoogte geschat op 3,4 m (één bouwlaag; de luchtfoto's liggen in de schaduw
// van de kerk). Langs de noordgevel een glasstrook van circa 2,5 m, hier als
// lessenaarsdakje van 3,4 naar 4,2 tegen de muur.
const XW = -6.43, XE = 11.59, XN = 11.65, XH = 3.4, GLASS_V = 7.6, GLASS_H = 4.2;
const annex = union([
  box(XW, NN - 0.1, B, XE, XN, XH),
  roofed(rect(XW + 0.5, NN - 0.1, 9.0, GLASS_V), [[0, -(GLASS_H - XH) / (GLASS_V - NN), GLASS_H + ((GLASS_H - XH) / (GLASS_V - NN)) * NN]]),
]);

let solid = union([body, eaves, plinth, ...lisenen, tower]);

// ---------- vensters en deuren als blinde nissen ----------
// Nis met een spitse bovenkant zodat het plafond printbaar is. `out` is de
// richting van de buitennormaal in graden (zuid -90, oost 0, noord 90, west 180).
const niche = ([cu, cv], w, z0, z1, out, depth = 0.35) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.3, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
const S = -90, N = 90, E = 0, W = 180;
const cuts = [];
for (let k = 0; k < 8; k++) {
  const u = NW + (k + 0.5) * BAY;
  // Noord: zeven rondboogvensters en in de oostelijke travee een kleiner blind venster.
  cuts.push(k === 7 ? niche([u, NN], 1.2, 2.4, 4.8, N) : niche([u, NN], 1.5, 1.4, 5.0, N));
  // Zuid: idem, met in de vierde travee de deur en een klein venster erboven.
  if (k === 3) cuts.push(niche([u, NS], 1.7, B, 3.1, S), niche([u, NS], 1.2, 3.6, 5.0, S));
  else cuts.push(niche([u, NS], 1.5, 1.4, 5.0, S));
}
// Consistorie: deur met roosvenster in de oostgevel, laag venster in de schuine zijden.
cuts.push(niche([AE, (AS + AN) / 2], 1.7, B, 3.1, E), niche([AE, (AS + AN) / 2], 1.3, 3.6, 5.0, E));
cuts.push(niche([(CS + AE) / 2, (NS + AS) / 2], 1.2, 1.0, 3.2, -44), niche([(CN + AE) / 2, (NN + AN) / 2], 1.2, 1.0, 3.2, 46));
// Toren: westdeur, twee kleine rondboogvensters in de middengeleding,
// gekoppelde galmgaten in de bovenste geleding (west, noord, zuid).
cuts.push(niche([TW, 0], 1.5, B, 2.9, W), niche([TW + 0.15, 0], 0.6, 6.6, 7.8, W, 0.3), niche([TW + 0.15, 0], 0.6, 9.4, 10.6, W, 0.3));
for (const o of [-0.55, 0.55]) {
  cuts.push(niche([TW + 0.3, o], 0.7, 12.15, 13.3, W));
  cuts.push(niche([TAPEX[0] + o, TN - 0.3], 0.7, 12.15, 13.3, N), niche([TAPEX[0] + o, TS + 0.3], 0.7, 12.15, 13.3, S));
}
solid = solid.subtract(union(cuts));
// Aanbouw na de nissen: van de noordvensters blijft het deel boven de glasstrook zichtbaar.
solid = union([solid, annex]);

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Antoniuskerk Rekken",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-17.4, 0], [-14.6, -3.2], [-14.6, 3.2], [-9, -5.9], [0, -5.9], [9, -5.9], [17.5, 0], [15.8, -4.4], [15.8, 4.4], [-9.5, 5.8], [-2, 12.4], [8, 12.4]],
    replacesBuildings: ["NL.IMBAG.Pand.1859100000802825"],
    description: "Zaalkerk van 1889-1890 met driezijdige consistorie onder een leien schild, gootlijst, plint, lisenen en rondboogvensters, tegen de 17e-eeuwse westtoren met drie geledingen, galmgaten en tentdak, plus de platte aanbouw van 2023-2024 aan de noordkant; X langs de as van toren naar consistorie (2,7 graden rechtsom van RD-oost), oorsprong midden in het schip.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      towerRoofEdgeNapM: +(GROUND_NAP + ROOF_EDGE).toFixed(2),
      towerApexNapM: +(GROUND_NAP + TAPEX[2]).toFixed(2),
      naveM: [+(AE - NW).toFixed(2), +(NN - NS).toFixed(2)],
      towerM: [+(TE - TW).toFixed(2), +(TN - TS).toFixed(2)],
      annexRoofNapM: GROUND_NAP + XH,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Antoniuskerk_(Rekken)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/509419",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/14620",
      "https://commons.wikimedia.org/wiki/Category:Antoniuskerk_(Rekken)",
      "https://commons.wikimedia.org/wiki/File:Rekken,_de_Antoniuskerk_RM14620_foto9_2015-08-22_15.49.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_naar_het_noord-oosten_-_Rekken_-_20185159_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_-_Rekken_-_20185160_-_RCE.jpg",
      "https://www.openstreetmap.org/way/269477042",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000802825",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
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
