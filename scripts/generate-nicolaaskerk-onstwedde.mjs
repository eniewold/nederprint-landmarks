// Nicolaaskerk Onstwedde (Kerklaan, rijksmonument 34169), hervormde kerk op het kerkhof aan de Kerklaan.
// Gotische zaalkerk van omstreeks 1500, vier traveeën lang en driezijdig gesloten, met steunberen tussen hoge
// spitsboogvensters, een zadeldak dat in het oosten op de sluiting afwalmt, aan de noordzijde een ingangsportaal
// uit 1713 onder een topgevel, aan de zuidoostzijde een lage consistoriekamer met eigen zadeldak en schoorsteen,
// en aan de zuidzijde een laag plat aanbouwsel. In het westen staat de veel oudere, zware bakstenen toren uit het
// midden van de veertiende eeuw (de "Juffertoren", 41,2 m) met een gemetselde spits: een korte, flauwe voet over
// de muurkroon en daarboven een steile spits die van vierkant naar achtkant overgaat. De spits is in het echt
// iets gedraaid; dat is weggelaten.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 18,0 graden ten noorden van oost (de beide
// langsgevels uit de BAG liggen bij deze hoek evenwijdig, binnen 0,05 m; de 3D BAG-dakvlakken hebben hier hun
// nok op v = 0), +Y (v) naar het noorden. z = 0 op NAP +5,35 m, het maaiveld rond de kerk (AHN dtm_05m: 5,0 tot
// 5,4 aan de zuid- en westzijde, 5,6 tot 5,8 aan de noordzijde).
//
// Contouren uit de BAG (langsgevels, steunberen, portaal, consistorie, aanbouw); nokken, dakhellingen, goten,
// de torenromp en de spits uit AHN dsm_05m en de 3D BAG (LoD2.2); vensters, deuren, galmgaten, de wijzerplaat,
// de torenplint, de schoorsteen en het dakluik in het oosten geschat uit RCE-foto's en recente foto's op
// Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "nicolaaskerk-onstwedde";
const B = -0.3; // vlakke onderkant
const GROUND_NAP = 5.35;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok van het schip, ongeveer halverwege tussen toren en koorsluiting.
const ORIGIN = [266178.6, 561687.86];
const AXIS_DEG = 18.0;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c (c in NAP).
const roofed = (body, planes) => {
  let s = body;
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -nap(c) / n);
  }
  return s;
};
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
// Convexe veelhoek (linksom) `d` naar buiten verschoven: snijpunten van de verschoven zijden.
const offsetConvex = (poly, d) => {
  const P = poly.length, lines = [];
  for (let i = 0; i < P; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % P], L = Math.hypot(x1 - x0, y1 - y0);
    const nx = (y1 - y0) / L, ny = -(x1 - x0) / L; // buitennormaal bij linksom
    lines.push([x0 + nx * d, y0 + ny * d, (x1 - x0) / L, (y1 - y0) / L]);
  }
  return lines.map((l, i) => {
    const [ax, ay, adx, ady] = lines[(i + P - 1) % P], [bx, by, bdx, bdy] = l;
    const t = ((bx - ax) * bdy - (by - ay) * bdx) / (adx * bdy - ady * bdx);
    return [ax + adx * t, ay + ady * t];
  });
};
// Dakbody: muren tot boven de nok plus een gootlijst op een kraag van 45 graden, `over` buiten de muren,
// met de onderkant van de kraag op zf (NAP) tegen de muur.
const eavesBody = (poly, over, zf) => {
  const off = offsetConvex(poly, over);
  return union([prism(poly, B, 60), hull([...ring(poly, nap(zf)), ...ring(off, nap(zf) + over), ...ring(off, 60)])]);
};
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel; z0 en z1 boven maaiveld.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Rond venster (wijzerplaat) als nis: een veelhoek met een spitse bovenkant, middelpunt op hoogte zc.
const roundel = ([x, y], [ox, oy], d, zc, depth = 0.3) => {
  const r = d / 2, pts = [];
  for (const [a, z] of [[0, -r], [0.7 * r, -0.7 * r], [r, 0], [0.6 * r, 0.5 * r], [0, 1.1 * r], [-0.6 * r, 0.5 * r], [-r, 0], [-0.7 * r, -0.7 * r]]) for (const e of [-depth, 0.6]) pts.push([a, e, zc + z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Steunbeer vanaf punt p op de muur in richting d (eenheidsvector), L uit de muur, breedte w; de bovenkant
// loopt af van zIn (tegen de muur) naar zOut (buitenkant), beide NAP.
const buttress = ([px, py], [dx, dy], L, w, zIn = 14.4, zOut = 13.0, s0 = -0.3) => {
  const qx = -dy * (w / 2), qy = dx * (w / 2), pts = [];
  for (const [s, zt] of [[s0, nap(zIn) - s0 * (nap(zIn) - nap(zOut)) / L], [L, nap(zOut)]])
    for (const k of [-1, 1]) {
      const x = px + dx * s + qx * k, y = py + dy * s + qy * k;
      pts.push([x, y, B], [x, y, zt]);
    }
  return hull(pts);
};
// Regelmatige veelhoek met `n` zijden en apothema `f` rond c, met vlakke zijden naar de assen.
const flats = (c, f, n = 8) => circle(c, f / Math.cos(Math.PI / n), n, Math.PI / n);

// ---------- maten (meters; hoogtes in NAP uit het AHN, omgerekend met nap()) ----------
// Schip met driezijdige sluiting: langsgevels uit de BAG (v = -5,57 en +5,57, 11,14 m breed); de westgevel zit
// in de toren. De koorsluiting staat in de BAG op u = 16,97; het DSM ziet de goot van de oostzijde pas op
// u = 18,0 (NAP +15,3), dus de oostgevel staat hier op 17,5 met 0,5 m overstek.
const NAVE = [[-15.6, -5.57], [14.4, -5.57], [17.5, -2.4], [17.5, 2.4], [14.4, 5.57], [-15.6, 5.57]];
// Dakvlakken (3D BAG LoD2.2 en AHN): langsvlakken 1,19 m per m (50 graden) met de nok op NAP +21,90; de
// schuine sluitingsvlakken 1,53 m per m (3D BAG), het oostvlak 2,0 m per m (DSM: 19,3 op u = 16, 15,3 op
// u = 18). Goot op NAP +15,27 tegen de langsmuren, gootlijst 0,5 m daarbuiten.
const RIDGE = 21.9;
const NAVE_ROOF = [[0, 1.19, RIDGE], [0, -1.19, RIDGE], [-1.12, 1.06, 37.56], [-1.12, -1.06, 37.56], [-2.0, 0, 51.3]];
const NAVE_EAVE_ZF = 14.0; // onderkant van de gootkraag tegen de muur
// Toren: AHN-omhullende, u -23,75 tot -14,85 en v -4,85 tot 4,65 (8,9 bij 9,5 m); muurkroon NAP +27,6, de
// flauwe voet van de spits steekt 0,25 m over tot NAP +27,8 en loopt op tot NAP +30,6 bij een vierkant van
// 7,2 m; de steile spits (4,5 m per m, DSM) gaat van vierkant naar achtkant en eindigt op NAP +46,8
// (Wikipedia: 41,2 m hoog; het DSM ziet de haan op NAP +49,0).
const TW = { u0: -23.75, u1: -14.85, v0: -4.85, v1: 4.65, top: 27.6, eave: 27.8, over: 0.25 };
const TC = [(TW.u0 + TW.u1) / 2, (TW.v0 + TW.v1) / 2];
const SP = { half: 3.6, base: 30.6, octZ: 36.0, octF: 2.4, tip: 46.8 };
// Portaal (1713) aan de noordzijde: BAG u -7,87 tot -4,01 tot v = 9,27; nok haaks op het schip op NAP +10,5,
// goten NAP +8,4 (DSM), topgevel aan de noordzijde 0,3 m boven het dak.
const PORCH = { u0: -7.87, u1: -4.01, v1: 9.27, ridge: 10.5, slope: 1.1 };
// Consistoriekamer aan de zuidoostzijde: BAG u 10,0 tot 14,5 en v tot -14,27; nok haaks op het schip
// (DSM: NAP +10,75 op u = 12,45, goten 8,2 aan de overstekken), topgevel met schoorsteen aan de zuidzijde.
const SACR = { u0: 10.15, u1: 14.75, v0: -14.27, ridge: 10.75, eave: 8.6, over: 0.35 };
// Laag plat aanbouwsel aan de zuidzijde (BAG en 3D BAG: plat dak op NAP +7,37).
const ANNEX = { u0: -9.0, u1: -2.6, v0: -8.3, top: 7.37 };

const parts = [];
// ---------- schip ----------
parts.push(roofed(eavesBody(NAVE, 0.5, NAVE_EAVE_ZF), NAVE_ROOF));
// Steunberen tussen de traveeën (BAG: plaats, breedte en diepte) en schuin op de hoeken.
for (const [u, w, L] of [[-9.5, 0.9, 1.26], [-2.55, 0.9, 1.0], [3.6, 1.05, 1.18], [9.55, 0.96, 1.28]]) parts.push(buttress([u, -5.57], [0, -1], L, w));
for (const [u, w, L] of [[-9.55, 1.2, 1.25], [-2.7, 0.96, 1.23], [3.78, 0.98, 1.4], [9.55, 1.13, 1.27]]) parts.push(buttress([u, 5.57], [0, 1], L, w));
const unit = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
parts.push(buttress([-16.2, 5.1], unit(-0.5, 0.866), 1.6, 1.0, 14.4, 13.0, -0.8)); // ver de toren en het schip in, zodat de hoek dicht is
parts.push(buttress([-16.2, -5.2], unit(-0.3, -0.954), 1.3, 1.1, 14.4, 13.0, -0.8));
parts.push(buttress([14.0, 5.3], unit(0.45, 0.893), 1.5, 1.1));
parts.push(buttress([17.4, 2.4], unit(0.91, 0.41), 1.2, 1.0));
parts.push(buttress([17.4, -2.4], unit(0.946, -0.32), 1.2, 1.1));
// Dakluik met een eigen zadeldakje op het oostvlak van de sluiting (RCE-foto's; DSM-piek op u = 16,5).
parts.push(hull([
  ...[-0.55, 0.55].flatMap((v) => [[16.9, v, nap(17.0)], [16.9, v, nap(18.4)], [15.9, v, nap(17.0)], [15.9, v, nap(18.4)]]),
  [16.9, 0, nap(18.9)], [15.9, 0, nap(18.9)],
]));

// ---------- toren ----------
{
  const t = rect(TW.u0, TW.v0, TW.u1, TW.v1);
  const o = (d) => rect(TW.u0 - d, TW.v0 - d, TW.u1 + d, TW.v1 + d);
  parts.push(prism(t, B, nap(TW.top)));
  // Plint: de onderste 7,8 m staan 0,2 m dikker, met een afgeschuinde bovenkant (RCE-foto van de westgevel).
  parts.push(prism(o(0.2), B, 7.6));
  parts.push(hull([...ring(o(0.2), 7.6), ...ring(t, 7.8)]));
  // Muurkroon met kraag van 45 graden onder de overstekende voet van de spits.
  parts.push(hull([...ring(t, nap(TW.top) - TW.over), ...ring(o(TW.over), nap(TW.top)), ...ring(o(TW.over), nap(TW.eave))]));
  // Flauwe voet van de spits: van de overstek naar een vierkant van 7,2 m.
  const sq = rect(TC[0] - SP.half, TC[1] - SP.half, TC[0] + SP.half, TC[1] + SP.half);
  parts.push(hull([...ring(o(TW.over), nap(TW.eave)), ...ring(sq, nap(SP.base))]));
  // Steile spits van vierkant naar achtkant (de vierkante zijvlakken lopen door tot de top).
  parts.push(hull([...ring(sq, nap(SP.base) - 0.05), ...ring(flats(TC, SP.octF), nap(SP.octZ)), [TC[0], TC[1], nap(SP.tip)]]));
}

// ---------- portaal ----------
{
  const { u0, u1, v1, ridge, slope } = PORCH, uc = (u0 + u1) / 2, half = (u1 - u0) / 2;
  const planes = [[slope, 0, ridge - slope * uc], [-slope, 0, ridge + slope * uc]];
  const eaveAtWall = ridge - slope * half;
  const poly = rect(u0, 5.3, u1, v1);
  // Gootlijst 0,3 m buiten de zijmuren op een kraag van 45 graden, niet langs de topgevel.
  const off = rect(u0 - 0.3, 5.3, u1 + 0.3, v1 - 0.35);
  const zf = eaveAtWall - 0.3 * slope - 0.15 - 0.3;
  const body = union([prism(poly, B, 60), hull([...ring(rect(u0, 5.3, u1, v1 - 0.35), nap(zf)), ...ring(off, nap(zf) + 0.3), ...ring(off, 60)])]);
  parts.push(roofed(body, planes));
  // Topgevel 0,3 m boven het dak.
  parts.push(roofed(prism(rect(u0, v1 - 0.35, u1, v1), B, 60), raise(planes, 0.3)));
}

// ---------- consistoriekamer ----------
{
  const { u0, u1, v0, ridge, eave, over } = SACR, uc = (u0 + u1) / 2, half = (u1 - u0) / 2;
  const slope = (ridge - eave) / half;
  const planes = [[slope, 0, ridge - slope * uc], [-slope, 0, ridge + slope * uc]];
  const poly = rect(u0, v0, u1, -5.3);
  const zf = eave - over * slope - 0.15 - over;
  const off = rect(u0 - over, v0, u1 + over, -5.3);
  const body = union([prism(poly, B, 60), hull([...ring(poly, nap(zf)), ...ring(off, nap(zf) + over), ...ring(off, 60)])]);
  parts.push(roofed(body, planes));
  // Schoorsteen op de zuidelijke topgevel (foto 2019; DSM NAP +11,2 op de nok).
  parts.push(prism(rect(uc - 0.45, v0 + 0.1, uc + 0.45, v0 + 1.0), nap(9.5), nap(11.7)));
}

// ---------- plat aanbouwsel ----------
parts.push(prism(rect(ANNEX.u0, ANNEX.v0, ANNEX.u1, -5.3), B, nap(ANNEX.top)));

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
// Hoge spitsboogvensters (RCE-foto van de noordgevel: 1,6 m breed, 2,1 tot 7,9 m boven maaiveld).
for (const u of [-12.2, 0.55, 6.65, 11.9]) cuts.push(niche([u, 5.57], [0, 1], 1.6, 2.1, 7.9));
for (const u of [-5.95, 0.5, 6.6]) cuts.push(niche([u, -5.57], [0, -1], 1.6, 2.1, 7.9));
// Eerste travee zuid: dichtgezette spitsboogdeur met het venster erboven.
cuts.push(niche([-12.2, -5.57], [0, -1], 1.6, 3.6, 7.9));
cuts.push(niche([-12.2, -5.57], [0, -1], 1.4, B + 0.3, 3.0, 0.4));
// Koorsluiting: een venster in elk van de drie zijden.
for (const s of [-1, 1]) {
  const p = [15.95, s * 3.985], n = unit(3.17, s * 3.1);
  cuts.push(niche(p, n, 1.4, 2.1, 7.9));
}
cuts.push(niche([17.5, 0], [1, 0], 1.3, 2.1, 7.9));
// Portaal: deur in de topgevel.
cuts.push(niche([(PORCH.u0 + PORCH.u1) / 2, PORCH.v1], [0, 1], 1.1, B + 0.3, 2.4, 0.4));
// Consistoriekamer: deur en venster in de zuidgevel.
cuts.push(niche([11.4, SACR.v0], [0, -1], 1.0, B + 0.3, 2.2, 0.4));
cuts.push(niche([13.5, SACR.v0], [0, -1], 0.9, 0.9, 2.2));
// Toren: galmgaten (1,5 m breed, 14,5 tot 18,3 m) in de west-, noord- en zuidgevel, kleine vensters op 7 tot
// 9 m, een venster laag in de westgevel, de deur in de noordgevel en de wijzerplaat boven het noordelijke galmgat.
const towerFaces = [[[TW.u0, TC[1]], [-1, 0]], [[TC[0], TW.v1], [0, 1]], [[TC[0], TW.v0], [0, -1]]];
for (const [p, n] of towerFaces) {
  cuts.push(niche(p, n, 1.5, 14.5, 18.3, 0.4));
  cuts.push(niche(p, n, 0.7, 7.1, 9.2));
}
cuts.push(niche([TW.u0 - 0.2, TC[1]], [-1, 0], 0.8, 2.3, 5.2));
cuts.push(niche([TC[0] + 1.6, TW.v1 + 0.2], [0, 1], 1.0, B + 0.3, 2.4, 0.4));
cuts.push(roundel([TC[0], TW.v1], [0, 1], 1.5, 20.9));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nicolaaskerk Onstwedde",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.1, // export-check: met -0,3 lag de voet mediaan 0,98 m onder het PDOK-maaiveld (noordzijde 0,4 m hoger dan zuid)
    groundSamplePoints: [
      [-12.2, -6.3], [-5.95, -9.0], [0.5, -6.3], [6.6, -6.3], [12.45, -15.0],
      [-12.2, 6.3], [0.55, 6.3], [6.65, 6.3], [-5.94, 10.0], [11.9, 6.3],
      [-24.5, -0.1], [18.3, 0],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0037100000013689"],
    description: "Oorsprong op de nok van het schip, X langs de nok naar het oosten (18 graden ten noorden van oost); gotische zaalkerk met steunberen, driezijdige sluiting en afgewolfd zadeldak, noordportaal uit 1713, consistoriekamer en plat aanbouwsel aan de zuidzijde, en de veertiende-eeuwse Juffertoren met een gemetselde spits die van vierkant naar achtkant gaat.",
    realWorld: {
      groundNapM: GROUND_NAP, naveRidgeNapM: RIDGE, roofPitchDeg: 50, naveEaveNapM: 15.27,
      naveWidthM: 11.14, naveLengthM: 33.1, towerFootprintM: [8.9, 9.5], towerWallTopNapM: TW.top,
      spireBaseNapM: SP.base, spireTipNapM: SP.tip, towerHeightM: 41.2,
      porchRidgeNapM: PORCH.ridge, consistoryRidgeNapM: SACR.ridge, annexRoofNapM: ANNEX.top,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Nicolaaskerk_(Onstwedde)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34169",
      "https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Onstwedde)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000013689",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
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
