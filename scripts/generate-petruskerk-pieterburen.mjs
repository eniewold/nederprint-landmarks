// Petruskerk Pieterburen (Hoofdstraat 74), hervormde kerk op het kerkhof aan de Hoofdstraat, eigendom van de
// Stichting Oude Groninger Kerken; kerk en toren zijn rijksmonument. Gotische bakstenen kerk uit de eerste helft
// van de vijftiende eeuw (BAG: 1425): een schip van vier traveeën onder een zadeldak, een hoger en even breed koor
// met een driezijdige sluiting onder een schilddak, en zware, naar boven verjongende steunberen tussen de
// spitsboogvensters. Begin zeventiende eeuw kwam er een noordelijke dwarsbeuk bij met een zadeldak en een
// topgevel. De losse middeleeuwse toren is begin negentiende eeuw gesloopt; de huidige vierkante toren
// (1805-1808, Goosen Geurt Alberda) staat tegen de westgevel, met lage aanbouwen onder een lessenaarsdak aan beide
// zijden, een balustrade op een kroonlijst en een achtkante dubbele lantaarn met koepeltje, bol en windvaan.
//
// Gebouwstelsel = modelstelsel: +X (u) naar het oosten langs de nok van schip en koor (de nokken liggen in AHN
// dsm_05m binnen 0,1 m op een RD-lijn van y = 602014,5; de langsgevels in de BAG binnen 0,4 graden), +Y (v) naar het
// noorden. z = 0 op NAP +2,35 m: het maaiveld aan de noord- en oostkant (AHN dtm_05m 2,3 tot 2,45); aan de zuidkant
// loopt het kerkhof op tot NAP +2,9.
//
// Contouren uit de BAG; nokken, dakhellingen, goten, de lessenaarsdaken, de torenhoogte en het profiel van de
// lantaarn uit AHN dsm_05m (vlakfits en een radiaal profiel rond het midden van de toren) en de 3D BAG; vensters,
// deuren, de vorm van de steunberen en de verdeling van de lantaarn over de geledingen uit foto's (Wikimedia
// Commons, RCE-opnamen).
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "petruskerk-pieterburen";
const B = -0.3; // vlakke onderkant
const GROUND_NAP = 2.35;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden tussen de langsgevels, ter hoogte van de zuidelijke steunbeer tussen de tweede en derde travee.
const ORIGIN = [225758.0, 602014.4];
const X_AXIS = [1, 0];
const TOP = 40;

// ---------- hulpfuncties ----------
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);
// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = TOP) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Buitennormaal van rand i van een linksom lopende veelhoek.
const normal = (poly, i) => {
  const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % poly.length], l = Math.hypot(x1 - x0, y1 - y0);
  return [(y1 - y0) / l, -(x1 - x0) / l];
};
// Veelhoek met elke rand i `offs[i]` naar buiten verschoven (snijpunten van de verschoven randen).
const offsetPoly = (poly, offs) => poly.map((_, i) => {
  const j = (i + poly.length - 1) % poly.length;
  const [na, nb] = [normal(poly, j), normal(poly, i)];
  const pa = [poly[i][0] + na[0] * offs[j], poly[i][1] + na[1] * offs[j]];
  const pb = [poly[i][0] + nb[0] * offs[i], poly[i][1] + nb[1] * offs[i]];
  const det = na[0] * nb[1] - na[1] * nb[0];
  if (Math.abs(det) < 1e-9) return pb;
  const ca = na[0] * pa[0] + na[1] * pa[1], cb = nb[0] * pb[0] + nb[1] * pb[1];
  return [(ca * nb[1] - cb * na[1]) / det, (na[0] * cb - nb[0] * ca) / det];
});
// Dakvlak van rand i: goot op hoogte `eave` op de muurlijn, stijgend met `slope` naar binnen.
const edgePlane = (poly, i, eave, slope) => {
  const [nx, ny] = normal(poly, i), [qx, qy] = poly[i];
  return [-slope * nx, -slope * ny, eave + slope * (nx * qx + ny * qy)];
};
// Bouwdeel met een convexe plattegrond: muren en dak in één prisma onder de dakvlakken, met een dakoverstek
// van `over` op de gootranden en een kraag van 45 graden eronder. `slopes[i]` is de helling van rand i, of
// null voor een topgevel (geen dakvlak, geen overstek).
const roofedPart = (poly, eave, slopes, over = 0.3) => {
  const planes = slopes.flatMap((s, i) => (s == null ? [] : [edgePlane(poly, i, eave, s)]));
  const body = roofed(poly, planes);
  const outer = offsetPoly(poly, slopes.map((s) => (s == null ? 0 : over)));
  const smax = Math.max(...slopes.filter((s) => s != null));
  const zk = eave - smax * over - 0.15; // onderkant van de goot aan de buitenrand
  const lip = hull([...ring(poly, zk - over - 0.05), ...ring(outer, zk), ...ring(outer, TOP)]).intersect(roofed(outer, planes));
  return { solid: union([body, lip]), planes, poly };
};
// Topgevel: een strook van 0,5 m langs een gevel, 0,3 m boven de dakvlakken.
const gableCoping = (part, band) => roofed(part.poly, raise(part.planes, 0.3)).intersect(prism(band, B, TOP));
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Rechthoekig venster als nis.
const rectNiche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) =>
  prism(rect(-w / 2, -depth, w / 2, 0.6), z0, z1).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
// Steunbeer: voet `depth` diep en `w` breed op [x, y] van de muur met buitennormaal [ox, oy]; de buitenkant
// verjongt tot 0,35 m onder de top, met een schuine afdekking van 0,5 m tegen de muur (foto's).
const buttress = ([x, y], [ox, oy], w, depth, zTop) => {
  const r = w / 2, pts = [];
  for (const a of [-r, r]) pts.push([a, -0.3, B], [a, depth, B], [a, depth, 1.2], [a, 0.35, zTop - 0.5], [a, -0.3, zTop]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Regelmatige veelhoek met `n` zijden en afstand `f` van het midden tot de zijden (vlak naar de assen).
const flats = (c, f, n = 8) => circle(c, f / Math.cos(Math.PI / n), n, Math.PI / n);
const rad = (d) => (d * Math.PI) / 180;


// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
// Langsgevels van schip en koor op RD y = 602009,7 en 602019,1 (BAG): v = ±4,7.
const HW = 4.7;
// Schip tussen de toren (u = -8,6) en het koor (u = 5,5, de sprong in de nok in het DSM); nok NAP +16,95,
// dakvlakken 54,9 graden (1,425 m per m, vlakfit beide zijden, rms 0,06 m).
const NAVE = { u0: -8.6, u1: 5.5, ridge: nap(16.95), slope: 1.425 };
// Koor: nok NAP +19,45 (3D BAG 19,47), goot NAP +11,7 op de muren (DSM-vlakfit zuid 1,61 m per m); driezijdige
// sluiting met de oostwand op u = 15,5 (BAG 225773,52) en de hoeken op u = 12,75; de nok eindigt op u = 11,05,
// zodat het oostvlak 1,74 m per m helt (DSM 1,66 tot 1,8).
const CHOIR = { u0: 5.5, uc: 12.75, ue: 15.5, ve: 1.9, ridge: nap(19.45), eave: nap(11.7), ridgeEnd: 11.05 };
// Dwarsbeuk (begin 17e eeuw): BAG u -2,18 tot 6,67 en tot v = 8,67; nok NAP +17,0 op u = 2,245, 56 graden
// (1,49 m per m), topgevel op het noorden.
const TRANS = { u0: -2.18, u1: 6.67, v1: 8.67, ridge: nap(17.0), slope: 1.49 };
// Toren (1805-1808): BAG/DSM u -14,2 tot -8,6, v -2,85 tot 2,95; plat dak NAP +18,45 (3D BAG), balustrade tot
// NAP +19,35 (DSM-rand 19,2 tot 19,4).
const TOWER = { u0: -14.2, u1: -8.6, v0: -2.85, v1: 2.95, top: nap(18.45), rail: nap(19.35) };
const TC = [(TOWER.u0 + TOWER.u1) / 2, (TOWER.v0 + TOWER.v1) / 2];
// Aanbouwen naast de toren: zuid tot v = -5,7, noord tot v = 4,65 (BAG); lessenaarsdak van NAP +5,7 aan de
// buitenmuur tot NAP +8,9 tegen de toren (DSM).
const LEAN = { s: -5.7, n: 4.65, low: nap(5.7), high: nap(8.9) };

const parts = [];
const cuts = [];
// ---------- schip ----------
const navePoly = rect(NAVE.u0, -HW, NAVE.u1 + 0.3, HW);
const naveEave = NAVE.ridge - NAVE.slope * HW;
const nave = roofedPart(navePoly, naveEave, [NAVE.slope, null, NAVE.slope, null]);
parts.push(nave.solid);

// ---------- dwarsbeuk ----------
const transPoly = rect(TRANS.u0, 0, TRANS.u1, TRANS.v1);
const transHalf = (TRANS.u1 - TRANS.u0) / 2;
const trans = roofedPart(transPoly, TRANS.ridge - TRANS.slope * transHalf, [null, TRANS.slope, null, TRANS.slope]);
parts.push(trans.solid);
parts.push(gableCoping(trans, rect(-30, TRANS.v1 - 0.5, 30, TRANS.v1)));

// ---------- koor ----------
const choirPoly = [[CHOIR.u0, -HW], [CHOIR.uc, -HW], [CHOIR.ue, -CHOIR.ve], [CHOIR.ue, CHOIR.ve], [CHOIR.uc, HW], [CHOIR.u0, HW]];
{
  const rise = CHOIR.ridge - CHOIR.eave;
  // Hellingen zo dat alle vlakken door het eind van de nok gaan.
  const slopeTo = (i) => {
    const [nx, ny] = normal(choirPoly, i), [qx, qy] = choirPoly[i];
    return rise / (nx * (qx - CHOIR.ridgeEnd) + ny * (qy - 0));
  };
  const slopes = [rise / HW, slopeTo(1), slopeTo(2), slopeTo(3), rise / HW, null];
  const choir = roofedPart(choirPoly, CHOIR.eave, slopes);
  parts.push(choir.solid);
  // Westgevel van het koor boven het schip.
  parts.push(gableCoping(choir, rect(CHOIR.u0, -30, CHOIR.u0 + 0.5, 30)));
}

// ---------- toren ----------
{
  const sq = rect(TOWER.u0, TOWER.v0, TOWER.u1, TOWER.v1);
  const wide = offsetPoly(sq, [0.25, 0.25, 0.25, 0.25]);
  parts.push(prism(sq, B, TOWER.top));
  // Kroonlijst op een kraag van 45 graden en een balustrade (dicht, 0,9 m dik) rond het platte dak.
  parts.push(hull([...ring(sq, TOWER.top - 0.55), ...ring(wide, TOWER.top - 0.3), ...ring(wide, TOWER.top)]));
  parts.push(prism(wide, TOWER.top - 0.05, TOWER.rail).subtract(prism(offsetPoly(wide, [-0.9, -0.9, -0.9, -0.9]), TOWER.top, TOP)));
  // Achtkante dubbele lantaarn (radiaal DSM-profiel rond het torenmidden): onderste geleding 3,4 m over de
  // vlakken tot NAP +22,4, lijst tot 4,0 m; bovenste geleding 2,5 m tot NAP +25,8, lijst tot 3,0 m; koepeltje
  // tot NAP +27,5, bol (DSM 29,4 op 0,5-1 m van het midden) en een naald tot NAP +31,3 (DSM-top 31,4).
  const oct = (f, z0, z1) => prism(flats(TC, f / 2), z0, z1);
  const kraag = (f0, f1, z) => hull([...ring(flats(TC, f0 / 2), z - (f1 - f0) / 2 - 0.05), ...ring(flats(TC, f1 / 2), z), ...ring(flats(TC, f1 / 2), z + 0.3)]);
  parts.push(oct(3.4, TOWER.top - 0.05, nap(22.4)));
  parts.push(kraag(3.4, 4.0, nap(22.4)));
  parts.push(oct(2.5, nap(22.6), nap(25.8)));
  parts.push(kraag(2.5, 3.0, nap(25.8)));
  parts.push(hull([...ring(flats(TC, 1.5), nap(26.05)), ...ring(flats(TC, 0.4), nap(27.5))]));
  parts.push(hull([...ring(flats(TC, 0.4), nap(27.45)), ...ring(flats(TC, 0.7), nap(28.25)), ...ring(flats(TC, 0.7), nap(28.9)), ...ring(flats(TC, 0.2), nap(29.6))]));
  parts.push(hull([...ring(flats(TC, 0.25), nap(29.5)), [TC[0], TC[1], nap(31.3)]]));
  // Lage aanbouwen onder een lessenaarsdak.
  const ls = (LEAN.high - LEAN.low) / (TOWER.v0 - LEAN.s), ln = (LEAN.high - LEAN.low) / (LEAN.n - TOWER.v1);
  parts.push(roofed(rect(TOWER.u0, LEAN.s, TOWER.u1 + 0.3, TOWER.v0 + 0.1), [[0, ls, LEAN.low - ls * LEAN.s]]));
  parts.push(roofed(rect(TOWER.u0, TOWER.v1 - 0.1, TOWER.u1 + 0.3, LEAN.n), [[0, -ln, LEAN.low + ln * LEAN.n]]));
}

// ---------- steunberen (BAG-inkepingen en DSM) ----------
const S = [0, -1], N = [0, 1];
const naveTop = naveEave - 0.2, choirTop = CHOIR.eave - 0.4;
// Zuid, schip: tegen de aanbouw (alleen tot de aanbouw ver), dan drie tussen de traveeën.
parts.push(buttress([-7.97, -HW], S, 1.05, 1.03, naveTop));
for (const u of [-4.54, -0.97, 2.43]) parts.push(buttress([u, -HW], S, 0.9, 1.45, naveTop));
// Koor: op de overgang van schip naar koor, één tussen de koortraveeën (zuid en noord) en schuin op de vier
// hoeken van de sluiting.
parts.push(buttress([5.93, -HW], S, 0.9, 1.6, choirTop));
parts.push(buttress([8.84, -HW], S, 0.9, 1.75, choirTop));
parts.push(buttress([9.24, HW], N, 0.8, 1.6, choirTop));
{
  const n1 = normal(choirPoly, 1), n2 = normal(choirPoly, 2), n3 = normal(choirPoly, 3);
  const bis = (a, b) => { const l = Math.hypot(a[0] + b[0], a[1] + b[1]); return [(a[0] + b[0]) / l, (a[1] + b[1]) / l]; };
  parts.push(buttress(choirPoly[1], bis(S, n1), 0.9, 1.6, choirTop));
  parts.push(buttress(choirPoly[2], bis(n1, n2), 0.9, 1.6, choirTop));
  parts.push(buttress(choirPoly[3], bis(n2, n3), 0.9, 1.6, choirTop));
  parts.push(buttress(choirPoly[4], bis(n3, N), 0.9, 1.6, choirTop));
  // Sluiting: spitsboogvensters in de schuine vlakken, in de oostwand een venster boven een deur.
  for (const i of [1, 3]) {
    const [a, b] = [choirPoly[i], choirPoly[i + 1]];
    cuts.push(niche([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], normal(choirPoly, i), 1.5, 3.4, 8.6));
  }
  cuts.push(niche([CHOIR.ue, 0], [1, 0], 1.5, 4.6, 8.6));
  cuts.push(niche([CHOIR.ue, 0], [1, 0], 1.2, 0, 2.8, 0.4));
}

let solid = union(parts);

// ---------- vensters en deuren (foto's) ----------
// Schip zuid: een rechthoekig venster in de westelijke travee, dan drie spitsboogvensters.
cuts.push(rectNiche([-6.25, -HW], S, 1.0, 2.6, 4.4));
for (const u of [-2.75, 0.73, 3.96]) cuts.push(niche([u, -HW], S, 1.3, 2.4, 6.4));
// Koor zuid en noord: twee hoge spitsboogvensters.
for (const u of [7.4, 10.9]) cuts.push(niche([u, -HW], S, 1.7, 3.1, 8.7));
for (const u of [7.75, 11.1]) cuts.push(niche([u, HW], N, 1.6, 3.1, 8.7));
// Schip noord tussen toren en dwarsbeuk: één venster.
cuts.push(niche([-5.4, HW], N, 1.3, 2.4, 6.4));
// Dwarsbeuk: twee vensters en een deur in de noordgevel, één venster in de oost- en westwand.
for (const u of [0.35, 4.15]) cuts.push(niche([u, TRANS.v1], N, 1.3, 2.6, 6.8));
cuts.push(niche([2.25, TRANS.v1], N, 1.2, 0, 2.6, 0.4));
cuts.push(niche([TRANS.u1, 6.7], [1, 0], 1.3, 2.6, 6.6));
cuts.push(niche([TRANS.u0, 6.7], [-1, 0], 1.3, 2.6, 6.6));
// Toren west: ingang met een gedenksteen erboven, twee vensters halverwege; deuren in beide aanbouwen.
cuts.push(niche([TOWER.u0, TC[1]], [-1, 0], 1.6, 0, 3.4, 0.45));
for (const dv of [-1.0, 1.0]) cuts.push(niche([TOWER.u0, TC[1] + dv], [-1, 0], 0.9, 6.0, 8.0));
cuts.push(niche([TOWER.u0, -4.3], [-1, 0], 1.0, 0, 2.4, 0.4));
cuts.push(niche([TOWER.u0, 3.8], [-1, 0], 0.9, 0, 2.3, 0.4));
// Toren: galmgaten (twee per zijde) en een klein venster in de middelste geleding op west, zuid en noord.
for (const [p, n, along] of [[[TOWER.u0, TC[1]], [-1, 0], [0, 1]], [[TC[0], TOWER.v0], S, [1, 0]], [[TC[0], TOWER.v1], N, [1, 0]]]) {
  for (const d of [-1.05, 1.05]) cuts.push(niche([p[0] + along[0] * d, p[1] + along[1] * d], n, 0.95, 12.2, 14.9));
  if (n[0] === 0) cuts.push(niche(p, n, 0.8, 8.4, 9.9));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Petruskerk Pieterburen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-11.4, -6.4], [-6.2, -5.4], [-2.75, -5.4], [0.73, -5.4], [7.4, -5.4],
      [-5.4, 5.4], [-11.4, 5.3], [7.75, 5.4], [11.1, 5.4],
      [-15.0, 0], [16.3, 0], [-2.9, 7.0], [7.4, 7.0],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.1663100000002000"],
    description: "Oorsprong midden tussen de langsgevels, X naar het oosten langs de nokken; gotische kerk met zadeldak op het schip, hoger koor met driezijdige sluiting onder een schilddak, noordelijke dwarsbeuk met topgevel, verjongende steunberen en spitsboogvensters als nissen, en een westtoren (1805-1808) met aanbouwen, balustrade en achtkante dubbele lantaarn.",
    realWorld: {
      groundNapM: GROUND_NAP, naveRidgeNapM: 16.95, navePitchDeg: 54.9, choirRidgeNapM: 19.45, choirEaveNapM: 11.7,
      transeptRidgeNapM: 17.0, transeptPitchDeg: 56.1, towerRoofNapM: 18.45, towerBalustradeNapM: 19.35,
      lanternTopNapM: 25.8, tipNapM: 31.3, lengthM: 29.7, widthM: 9.4, transeptDepthM: 4.0,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Petruskerk_(Pieterburen)",
      "https://commons.wikimedia.org/wiki/Category:Petruskerk_(Pieterburen)",
      "https://www.openstreetmap.org/way/273206352",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000002000",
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
