// Albatroshuis, de voormalige doopsgezinde kerk aan de Abraham Westersstraat A 83 in Nieuwe Pekela (1852,
// jaartal MDCCCLII op het fronton boven de deur). Bakstenen zaalkerk met een ingezwenkte tuitgevel aan de
// straat (zuidoost): zware hoekpilasters met lichte dekstenen als schouders, daartussen ingezwenkte flanken naar
// een smalle hals met een brede lichte deklijst; in het midden een rondboogveld met twee smalle spitsboogvensters,
// links en rechts een groot spitsboogvenster en onderin de deur met een omlijsting en een fronton. De
// zijgevels hebben lisenen met spitsboogvensters ertussen onder een witte gootbak; de achterzijde is driezijdig
// gesloten onder een veelhoekig schild. Achter de kerk staan een laag verbindingsdeel en een lange, lage aanbouw
// met een flauw zadeldak (zelfde BAG-pand), nu het onderkomen van het Groninger Christelijk Mannenkoor Albatros.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar de voorgevel (zuidoost, 40,4 graden onder oost; vlakfit
// van beide dakvlakken in AHN dsm_05m en de BAG-gevels), +Y (v) naar het noordoosten. z = 0 op NAP +2,4 m, het
// maaiveld langs de kerk (AHN dtm_05m 2,3 tot 2,5; bij de aanbouw 2,0 tot 2,2).
//
// Contour uit de BAG, dakvlakken, nok, goten en de hoogte van de deklijst uit AHN dsm_05m (vlakfit per vlak), de
// aanbouw uit de 3D BAG (LoD2.2) en het DSM. Gevelindeling, vensters, deur, fronton, lisenen, de vorm van de
// tuitgevel en de hoogte van de schouders geschat uit twee recente foto's van de voorgevel (Wikimedia Commons,
// Komoot); het DSM is te grof voor de dunne gevelrand.
import { union, hull, prism, rect, ccw, writeLandmark, scale, Manifold, CrossSection } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "albatroshuis-nieuwe-pekela";
const B = -0.5; // vlakke onderkant; het maaiveld bij de aanbouw ligt 0,2 tot 0,4 m lager dan bij de kerk
const GROUND_NAP = 2.4;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van het schip tussen de zijgevels, 0,05 m achter het midden tussen voorgevel en de hoeken van de sluiting.
const ORIGIN = [261500.8, 567623.8];
const AXIS_DEG = -40.4;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 30) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35, flat = false) => {
  const r = w / 2, pts = [];
  const outline = flat ? [[-r, z0], [r, z0], [r, z1], [-r, z1]] : [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]];
  for (const [a, z] of outline) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
// Veelhoek in het (v, z)-vlak, geëxtrudeerd langs u van u0 tot u1.
const profileU = (polyVZ, u0, u1) => prism(polyVZ, u0, u1).rotate([90, 0, 90]);

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
// Schip: zijgevels op v = ±4,2 (BAG -4,17 en 4,22), voorgevel op u = 6,5, de sluiting begint op u = -6,6 en
// de achtergevel ligt op u = -8,95 tussen v = ±1,73.
const W = 4.2, U_FRONT = 6.5, U_APSE = -6.6, U_BACK = -8.95, V_BACK = 1.73;
const NAVE_POLY = [[U_FRONT, -W], [U_FRONT, W], [U_APSE, W], [U_BACK, V_BACK], [U_BACK, -V_BACK], [U_APSE, -W]];
const RIDGE = nap(12.47); // snijlijn van de dakvlakken (vlakfit 45,2 en 45,3 graden)
const EAVE = nap(8.3); // dakvoet op de muur, rondom gelijk
const S_SIDE = (RIDGE - EAVE) / W; // 1,0: 45 graden
const S_BACK = 1.5, S_DIAG = 1.29; // achterschild 56 graden, schuine schilden 51 en 53,5 graden (vlakfit)
const diagPlane = (sv) => {
  // Schuine gevel van (U_APSE, sv*W) naar (U_BACK, sv*V_BACK); vlak stijgt S_DIAG per m naar binnen.
  const du = U_BACK - U_APSE, dv = sv * (V_BACK - W), L = Math.hypot(du, dv);
  let nu = -dv / L, nv = du / L; // normaal op de gevellijn
  if (nu * (0 - U_APSE) + nv * (0 - sv * W) < 0) { nu = -nu; nv = -nv; } // naar binnen
  return [S_DIAG * nu, S_DIAG * nv, EAVE - S_DIAG * (nu * U_APSE + nv * sv * W)];
};
const ROOF_PLANES = [
  [0, -S_SIDE, RIDGE], [0, S_SIDE, RIDGE],
  [S_BACK, 0, EAVE - S_BACK * U_BACK],
  diagPlane(1), diagPlane(-1),
];
const OVER = 0.55; // dakoverstek met gootbak (DSM: dakrand op v = ±4,75)
// Tuitgevel: schouders op NAP +9,8, hals 3,0 m breed, deklijst van NAP +11,3 tot +12,55 (net boven de nok).
const G = { u0: 5.6, shoulder: nap(9.45), shoulderTop: nap(9.8), vIn: 3.4, neck: 1.5, capBottom: nap(11.3), capTop: nap(12.55) };
// Hoekpilasters van de voorgevel: 0,3 m voor de gevel en 0,3 m buiten de zijgevel.
const PIL = { u0: 5.6, u1: U_FRONT + 0.3, v0: G.vIn, v1: W + 0.3 };
// Aanbouw (BAG): u -27,3 tot -10,86, v -3,66 tot 5,2; flauw zadeldak, nok op v = -0,1 op NAP +6,2 (3D BAG en DSM).
const ANNEX = { u0: -27.3, u1: -10.86, v0: -3.66, v1: 5.2, ridgeV: -0.1, ridge: nap(6.2), slope: 0.29 };
// Verbindingsdeel tussen de achtergevel en de aanbouw, plat op NAP +5,8.
const LINK = { u0: -11.0, u1: U_BACK + 0.1, top: nap(5.8) };

const parts = [];
// ---------- schip met schilddak over de driezijdige sluiting ----------
parts.push(roofed(NAVE_POLY, ROOF_PLANES));
// Gootbak en dakoverstek rondom (niet langs de voorgevel): per gevel een lijst op een kraag van 45 graden, langs
// het dakvlak afgesneden zodat de hoeken van het schild netjes aansluiten.
{
  const segs = [
    [[U_FRONT, W], [U_APSE, W]], [[U_APSE, W], [U_BACK, V_BACK]], [[U_BACK, V_BACK], [U_BACK, -V_BACK]],
    [[U_BACK, -V_BACK], [U_APSE, -W]], [[U_APSE, -W], [U_FRONT, -W]],
  ];
  const eaves = [];
  for (const [i, [p, q]] of segs.entries()) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
    let n = [d[1], -d[0]];
    if (n[0] * (p[0] + q[0]) / 2 + n[1] * (p[1] + q[1]) / 2 < 0) n = [-n[0], -n[1]]; // naar buiten
    const s = i === 0 || i === 4 ? S_SIDE : i === 2 ? S_BACK : S_DIAG;
    const zEdge = EAVE - s * OVER, zLow = zEdge - 0.1 - OVER;
    const e0 = i === 0 ? 0 : OVER, e1 = i === 4 ? 0 : OVER; // langs de voorgevel niet verlengen
    const pts = [];
    for (const [pt, ext] of [[p, -e0], [q, e1]]) {
      const b = [pt[0] + d[0] * ext, pt[1] + d[1] * ext];
      const at = (o) => [b[0] + n[0] * o, b[1] + n[1] * o];
      for (const [o, z] of [[-0.3, EAVE + 0.3 * s], [-0.3, zLow], [0, EAVE], [0, zLow], [OVER, zEdge], [OVER, zEdge - 0.1]]) pts.push([...at(o), z]);
    }
    eaves.push(hull(pts));
  }
  // Dakrand: de plattegrond 0,55 m naar buiten verschoven, aan de voorkant afgesneden op de gevel.
  let outer = Manifold.extrude(new CrossSection([ccw(NAVE_POLY)]).offset(OVER, "Miter", 4), 30 - B).translate([0, 0, B]);
  outer = outer.trimByPlane([-1, 0, 0], -U_FRONT);
  for (const [a, b, c] of ROOF_PLANES) { const n = Math.hypot(a, b, 1); outer = outer.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  parts.push(union(eaves).intersect(outer));
}
// ---------- ingezwenkte tuitgevel ----------
{
  // Bovenrand: vanaf de bovenkant van de schoudersteen een ingezwenkte kwartcirkel naar de hals, nooit lager
  // dan 0,4 m boven het dakvlak (de deklijst ligt volgens het DSM maar net boven de nok, dus in het midden volgt
  // de rand het dak).
  const edge = [];
  for (let k = 0; k <= 12; k++) {
    const t = (k / 12) * (Math.PI / 2);
    const v = G.vIn - (G.vIn - G.neck) * Math.sin(t);
    const arc = G.capBottom - (G.capBottom - G.shoulderTop) * Math.cos(t);
    edge.push([v, Math.max(arc, RIDGE - S_SIDE * v + 0.4)]);
  }
  const poly = [[W, B], [W, G.shoulder], ...edge, [G.neck, G.capBottom + 0.05]];
  const full = [...poly, ...poly.slice().reverse().map(([v, z]) => [-v, z])];
  parts.push(profileU(full, G.u0, U_FRONT));
  // Deklijst op de hals: fries en een kroonlijst op een kraag van 45 graden.
  const capIn = rect(G.u0 - 0.05, -G.neck - 0.05, U_FRONT + 0.05, G.neck + 0.05);
  const capOut = rect(G.u0 - 0.25, -G.neck - 0.25, U_FRONT + 0.25, G.neck + 0.25);
  parts.push(prism(capIn, G.capBottom, G.capTop - 0.45));
  parts.push(hull([...ring(capIn, G.capTop - 0.45), ...ring(capOut, G.capTop - 0.25), ...ring(capOut, G.capTop)]));
  // Hoekpilasters met lichte dekstenen als schouders.
  for (const sv of [1, -1]) {
    const pr = [[PIL.u0, sv * PIL.v0], [PIL.u1, sv * PIL.v0], [PIL.u1, sv * PIL.v1], [PIL.u0, sv * PIL.v1]];
    const pw = [[PIL.u0 - 0.1, sv * (PIL.v0 - 0.1)], [PIL.u1 + 0.1, sv * (PIL.v0 - 0.1)], [PIL.u1 + 0.1, sv * (PIL.v1 + 0.1)], [PIL.u0 - 0.1, sv * (PIL.v1 + 0.1)]];
    parts.push(prism(pr, B, G.shoulder));
    parts.push(hull([...ring(pr, G.shoulder), ...ring(pw, G.shoulder + 0.1), ...ring(pw, G.shoulderTop)]));
  }
}
// Deuromlijsting met fronton (jaartal), 0,25 m voor de gevel; komt na het uitsnijden van het rondboogveld.
const portal = [];
{
  const dIn = rect(U_FRONT - 0.32, -1.25, U_FRONT + 0.25, 1.25);
  const dOut = rect(U_FRONT - 0.32, -1.4, U_FRONT + 0.4, 1.4);
  portal.push(prism(dIn, B, 2.6));
  portal.push(hull([...ring(dIn, 2.6), ...ring(dOut, 2.75), [U_FRONT - 0.32, 0, 3.5], [U_FRONT + 0.4, 0, 3.5]]));
}
// ---------- lisenen op de zijgevels ----------
for (const sv of [1, -1]) for (const u of [3.05, -0.05, -3.15, -6.3]) {
  parts.push(prism(rect(u - 0.3, sv * (W - 0.1), u + 0.3, sv * (W + 0.3)), B, EAVE - S_SIDE * OVER - 0.1 - OVER + 0.3));
}
// ---------- verbindingsdeel en aanbouw ----------
parts.push(prism(rect(LINK.u0, -V_BACK, LINK.u1, V_BACK), B, LINK.top));
parts.push(roofed(rect(ANNEX.u0, ANNEX.v0, ANNEX.u1, ANNEX.v1), [
  [0, -ANNEX.slope, ANNEX.ridge + ANNEX.slope * ANNEX.ridgeV], [0, ANNEX.slope, ANNEX.ridge - ANNEX.slope * ANNEX.ridgeV],
]));

let solid = union(parts);

// ---------- nissen ----------
// Voorgevel: rondboogveld (als spitse nis) van de hals tot het maaiveld, 0,3 m diep; daarna de deuromlijsting.
solid = union([solid.subtract(niche([U_FRONT, 0], [1, 0], 2.9, B + 0.4, nap(10.75), 0.3)), ...portal]);
const cuts = [];
// Twee smalle spitsboogvensters in het veld, twee grote ernaast.
for (const v of [-0.62, 0.62]) cuts.push(niche([U_FRONT - 0.3, v], [1, 0], 0.7, nap(7.0), nap(9.45), 0.3));
for (const v of [-2.45, 2.45]) cuts.push(niche([U_FRONT, v], [1, 0], 1.25, nap(4.0), nap(6.8), 0.35));
// Deur in de omlijsting.
cuts.push(niche([U_FRONT + 0.25, 0], [1, 0], 1.4, B + 0.4, nap(4.7), 0.3, true));
// Zijgevels: vier spitsboogvensters tussen de lisenen.
for (const sv of [1, -1]) for (const u of [4.5, 1.5, -1.6, -4.72]) cuts.push(niche([u, sv * W], [0, sv], 1.1, nap(3.9), nap(6.9), 0.35));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Albatroshuis Nieuwe Pekela",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.65,
    groundSamplePoints: [
      [-5.5, 5.0], [-1.5, 5.0], [2.0, 5.0], [5.5, 5.0],
      [-5.5, -5.0], [-1.5, -5.0], [2.0, -5.0], [5.5, -5.0],
      [7.3, -2.5], [7.3, 2.5],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0765100000001752"],
    description: "Oorsprong midden in het schip, X langs de nok naar de voorgevel aan de straat (zuidoost, 40,4 graden onder oost); voormalige doopsgezinde zaalkerk uit 1852 met ingezwenkte tuitgevel, hoekpilasters met schouderstenen, deklijst, rondboogveld, spitsboogvensters en deuromlijsting met fronton, lisenen op de zijgevels, driezijdige sluiting onder een schild, en een lage aanbouw met verbindingsdeel.",
    realWorld: {
      groundNapM: GROUND_NAP, eaveNapM: 8.3, ridgeNapM: 12.47, roofPitchDeg: 45, apseRoofPitchDeg: [56, 51, 53.5],
      naveLengthM: 15.45, naveWidthM: 8.4, gableShoulderNapM: 9.8, gableCapNapM: [11.3, 12.55], gableNeckWidthM: 3.0,
      annexPlanM: [16.45, 8.86], annexRidgeNapM: 6.2, annexEaveNapM: [5.15, 4.7], linkRoofNapM: 5.8, buildYear: 1852,
    },
    sources: [
      "https://www.openstreetmap.org/way/285650131",
      "https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0081.php",
      "https://commons.wikimedia.org/wiki/File:Nieuwe_Pekela_-_doopsgezinde_kerk.jpg",
      "https://www.komoot.com/highlight/6272066",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000001752",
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
