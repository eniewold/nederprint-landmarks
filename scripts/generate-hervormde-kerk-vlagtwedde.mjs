// Hervormde Kerk Vlagtwedde (Kerkstraat 1), rijksmonument 37466.
// Zaalkerk uit de late 13e eeuw van vijf traveeën, in de eerste helft van de
// 16e eeuw verlengd met een driezijdig gesloten koor; tufsteen/baksteen, in
// 1933 buiten witgepleisterd. Steunberen langs de zuidzijde en op de hoeken
// van het koor, brede schuine hoeksteunberen aan de westgevel. Bakstenen
// westtoren uit 1856 met versnijding, gepleisterde fries en kroonlijst en een
// vierzijdige leien spits met uitzwenkende voet. Aan de noordzijde een
// moderne achtkante aanbouw met plat dak en tentdak, met een gang aan het schip.
//
// Gebouwstelsel (u, v): u langs de nok van west (toren) naar oost (koor),
// v naar links (noord). u = 0 ligt bij de westgevel van het schip zoals de
// BAG-contour die geeft, in RD (270416,0; 561586,3). Hoogtes in meters boven
// NAP +4,9 (maaiveld bij het koor). Pas aan het eind schuift het model naar de
// oorsprong midden in het schip.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-kerk-vlagtwedde";
const B = -0.3; // onderkant
const GROUND_NAP = 4.9;
// Hoofdas uit de BAG-gevels en de nok in het AHN: 11,3° in RD (u-as).
const AXIS = [0.98061, 0.19595];
const BASE_RD = [270416.0, 561586.3];
const CENTER_U = 15; // oorsprong midden in het schip
const ORIGIN = [+(BASE_RD[0] + CENTER_U * AXIS[0]).toFixed(2), +(BASE_RD[1] + CENTER_U * AXIS[1]).toFixed(2)];

const roofed = (poly, planes, z0 = B, z1 = 40) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// ---- schip en koor (BAG-contour, AHN dsm_05m) ----
// Schip u −0,7..29,1, v −4,13..4,34; driezijdige sluiting met oostgevel op
// u = 31,05. Tegen de klok in.
const NAVE = [[-0.7, -4.13], [29.13, -4.13], [31.05, -1.58], [31.05, 1.93], [28.75, 4.34], [-0.7, 4.34]];
// Dakvlakken (AHN-vlakfit over u 2..18): zuid 50,0°, noord 47,4° tot de
// bakgoot op NAP 12,65; nok NAP 17,73 op v = −0,33 (iets ten zuiden van het
// midden, zoals ook de 3D BAG geeft). Sluiting: schilden van 57° (AHN,
// 3D BAG 55°), op de oostgevel op NAP 12,9.
const S_SOUTH = 1.19, S_NORTH = 1.088, S_HIP = 1.55, HIP_WALL = 8.0;
const edges = NAVE.map((p, i) => {
  const q = NAVE[(i + 1) % NAVE.length];
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
  return { p, q, n: [(q[1] - p[1]) / L, -(q[0] - p[0]) / L] };
});
// Vlak dat vanaf de muur (hoogte zw) met helling s naar binnen oploopt.
const wallPlane = ({ p, n }, zw, s) => [-s * n[0], -s * n[1], zw + s * (n[0] * p[0] + n[1] * p[1])];
const roofPlanes = [
  [0, S_SOUTH, 13.22],
  [0, -S_NORTH, 12.47],
  wallPlane(edges[1], HIP_WALL, S_HIP),
  wallPlane(edges[2], HIP_WALL, S_HIP),
  wallPlane(edges[3], HIP_WALL, S_HIP),
];
const RIDGE = 13.22 - S_SOUTH * 0.33; // 12,83 (NAP 17,73)
const naveBody = roofed(NAVE, roofPlanes);

// Overstek van 0,6 m (west: puntgevel zonder overstek) met een onderkant die
// onder 45° van de muur naar de rand loopt, zodat hij zonder steun print.
const OV = [0.6, 0.6, 0.6, 0.6, 0.6, 0];
const lineX = (a, b) => {
  const d1 = [a.q[0] - a.p[0], a.q[1] - a.p[1]], d2 = [b.q[0] - b.p[0], b.q[1] - b.p[1]];
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((b.p[0] - a.p[0]) * d2[1] - (b.p[1] - a.p[1]) * d2[0]) / den;
  return [a.p[0] + t * d1[0], a.p[1] + t * d1[1]];
};
const shifted = edges.map((e, i) => ({ p: [e.p[0] + e.n[0] * OV[i], e.p[1] + e.n[1] * OV[i]], q: [e.q[0] + e.n[0] * OV[i], e.q[1] + e.n[1] * OV[i]] }));
const OUTER = shifted.map((e, i) => lineX(shifted[(i + shifted.length - 1) % shifted.length], e));
const zAtWall = (e) => {
  const m = [(e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2];
  return Math.min(...roofPlanes.map(([a, b, c]) => a * m[0] + b * m[1] + c));
};
const SLOPES = [S_SOUTH, S_HIP, S_HIP, S_HIP, S_NORTH];
let eaves = roofed(OUTER, roofPlanes);
edges.forEach((e, i) => {
  if (!OV[i]) return;
  const zu = zAtWall(e) - SLOPES[i] * OV[i] - 0.5 - OV[i];
  const nn = Math.SQRT2;
  // houd z − (n·q) ≥ zu − n·p, d.w.z. de onderkant stijgt 45° naar buiten
  eaves = eaves.trimByPlane([-e.n[0] / nn, -e.n[1] / nn, 1 / nn], (zu - (e.n[0] * e.p[0] + e.n[1] * e.p[1])) / nn);
});
let body = union([naveBody, eaves]);

// ---- steunberen (BAG-contour) ----
// Steunbeer op een vierhoek [w0, o0, o1, w1] (w op de muur, o buiten): vol tot
// zSet, dan onder 45° versneden tot de helft en een schuine kap tot zTop
// tegen de muur.
const toward = (w, o, f) => [w[0] + (o[0] - w[0]) * f, w[1] + (o[1] - w[1]) * f];
const inset = (w, o, d) => {
  const L = Math.hypot(o[0] - w[0], o[1] - w[1]);
  return [w[0] - ((o[0] - w[0]) / L) * d, w[1] - ((o[1] - w[1]) / L) * d];
};
const buttress = ([w0, o0, o1, w1], zSet, zTop) => {
  const W0 = inset(w0, o0, 0.3), W1 = inset(w1, o1, 0.3);
  const h0 = toward(w0, o0, 0.5), h1 = toward(w1, o1, 0.5);
  const step = Math.max(Math.hypot(o0[0] - h0[0], o0[1] - h0[1]), Math.hypot(o1[0] - h1[0], o1[1] - h1[1]));
  return union([
    prism([W0, o0, o1, W1], B, zSet),
    hull([...ring([W0, o0, o1, W1], zSet - 0.01), ...ring([W0, h0, h1, W1], zSet + step + 0.05)]),
    hull([...ring([W0, h0, h1, W1], zSet + step), ...ring([W0, W1], zTop), ...ring([inset(w0, o0, 0.05), inset(w1, o1, 0.05)], zTop)]),
  ]);
};
// Brede, schuin oplopende hoeksteunbeer aan de westgevel (foto's).
const batter = ([w0, o0, o1, w1], zTop) => {
  const W0 = inset(w0, o0, 0.3), W1 = inset(w1, o1, 0.3);
  return hull([...ring([W0, o0, o1, W1], B), ...ring([W0, o0, o1, W1], 1.2), ...ring([W0, toward(w0, o0, 0.2), toward(w1, o1, 0.2), W1], zTop - 0.4), ...ring([W0, W1], zTop)]);
};
const buttresses = [
  // zuidzijde schip
  buttress([[19.09, -4.13], [19.09, -5.49], [20.06, -5.49], [20.06, -4.13]], 4.9, 7.3),
  buttress([[24.39, -4.13], [24.39, -5.52], [25.36, -5.52], [25.36, -4.13]], 4.9, 7.3),
  // noordzijde schip
  buttress([[25.21, 4.34], [25.21, 5.41], [24.34, 5.41], [24.34, 4.34]], 4.9, 7.0),
  // diagonaal op de hoeken van de sluiting
  buttress([[28.78, -4.13], [29.68, -5.35], [30.24, -4.82], [29.33, -3.87]], 4.9, 7.4),
  buttress([[30.99, -1.66], [31.4, -2.09], [31.97, -1.55], [31.05, -1.19]], 4.9, 7.4),
  buttress([[31.04, 1.37], [31.9, 1.74], [31.36, 2.31], [30.89, 2.1]], 4.9, 7.4),
  buttress([[29.24, 3.83], [29.58, 4.67], [28.69, 5.02], [28.69, 4.34]], 4.9, 7.2),
];
const westButtresses = [
  batter([[-0.7, -3.48], [-2.0, -4.7], [-1.33, -5.41], [0.0, -4.13]], 7.6),
  batter([[0.01, 4.34], [-0.96, 5.36], [-1.67, 4.68], [-0.68, 3.64]], 7.3),
];

// ---- aanbouw: achtkant (BAG) met plat dak en tentdak, gang naar het schip ----
const OCT = [[23.38, 11.21], [25.63, 13.35], [25.63, 16.25], [23.63, 18.35], [20.9, 18.35], [18.81, 16.36], [18.81, 13.56], [20.96, 11.3]];
const OC = [22.22, 14.78];
const grow = (pts, d) => pts.map(([u, v]) => {
  const L = Math.hypot(u - OC[0], v - OC[1]);
  return [u + ((u - OC[0]) / L) * d, v + ((v - OC[1]) / L) * d];
});
const octagon = union([
  prism(OCT, B, 3.5),
  // tentdak: goot NAP 8,7, top NAP 9,8 (AHN); overstek 0,3 m onder 45°
  hull([...ring(OCT, 3.45), ...ring(grow(OCT, 0.3), 3.8), [OC[0], OC[1], 4.9]]),
]);
const corridor = box(20.96, 3.9, B, 23.38, 11.8, 2.9); // gang, plat dak NAP 7,8

// ---- westtoren (1856) ----
// BAG u −4,74..−0,71, v −2,08..2,20. Onderbouw met versnijding op NAP 9,85,
// baksteen tot NAP 17,1, gepleisterde fries tot NAP 17,8, kroonlijst tot
// NAP 18,2, vierzijdige spits tot NAP 23,7 (AHN-piek, 3D BAG 23,77).
const T = { u0: -4.74, u1: -0.5, v0: -2.08, v1: 2.2 };
const TC = [(T.u0 - 0.71) / 2, (T.v0 + T.v1) / 2]; // hart van de toren
const tRect = (d, z) => ring(rect(T.u0 - d, T.v0 - d, T.u1, T.v1 + d), z);
const tower = union([
  hull([...tRect(0.12, B), ...tRect(0.12, 5.05)]), // onderbouw
  hull([...tRect(0.12, 5.04), ...tRect(0, 5.17)]), // versnijding onder 45°
  hull([...tRect(0, 5.1), ...tRect(0, 12.9)]), // baksteen en fries
  hull([...tRect(0.05, 12.2), ...tRect(0.05, 12.9)]), // fries iets vóór de baksteen
  hull([...tRect(0.05, 12.89), ...tRect(0.4, 13.25), ...tRect(0.4, 13.35)]), // kroonlijst
  // spits met uitzwenkende voet
  hull([...tRect(0.4, 13.34), ...tRect(0.05, 13.8)]),
  hull([...tRect(0.05, 13.79), [TC[0], TC[1], 18.8]]),
]);

body = union([body, ...buttresses, ...westButtresses, octagon, corridor, tower]);

// ---- vensters en deuren als blinde nissen ----
// Nis met spitse top (45°) in het vlak (a, z), diepte d langs +y.
const nicheShape = (w, z0, z1, depth) => {
  const r = w / 2, p = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [0, depth]) p.push([a, d, b]);
  return hull(p);
};
const D = 0.7; // 0,3 m vóór de gevel tot 0,4 m erin
// Nis op een muur met buitennormaal n door punt p (op positie langs de muur).
const onWall = (shape, p, n) => {
  const ang = (Math.atan2(n[1], n[0]) * 180) / Math.PI + 90; // +y van de nis wijst naar binnen
  return shape.rotate([0, 0, ang]).translate([p[0] + n[0] * 0.3, p[1] + n[1] * 0.3, 0]);
};
const along = (e, t) => [e.p[0] + (e.q[0] - e.p[0]) * t, e.p[1] + (e.q[1] - e.p[1]) * t];
const south = (u, w, z0, z1) => onWall(nicheShape(w, z0, z1, D), [u, -4.13], [0, -1]);
const north = (u, w, z0, z1) => onWall(nicheShape(w, z0, z1, D), [u, 4.34], [0, 1]);
const cuts = [
  // zuidgevel: vier smalle vensters in het oude schip, twee bredere, twee
  // grote koorvensters tussen de steunberen (foto's 1934, 2006, 2026)
  south(3.0, 0.9, 2.6, 5.6), south(7.0, 0.9, 2.6, 5.6),
  south(11.4, 1.1, 2.4, 6.0), south(15.8, 1.1, 2.4, 6.0),
  south(22.2, 1.5, 2.1, 6.3), south(27.0, 1.5, 2.1, 6.3),
  // noordgevel (geschat, het oude schip zoals de zuidzijde)
  north(3.0, 0.9, 2.6, 5.6), north(7.0, 0.9, 2.6, 5.6),
  north(11.4, 1.1, 2.4, 6.0), north(15.8, 1.1, 2.4, 6.0),
  north(27.0, 1.5, 2.1, 6.3),
  // sluiting: drie koorvensters
  onWall(nicheShape(1.4, 2.1, 6.2, D), along(edges[1], 0.5), edges[1].n),
  onWall(nicheShape(1.4, 2.1, 6.2, D), along(edges[2], 0.5), edges[2].n),
  onWall(nicheShape(1.4, 2.1, 6.2, D), along(edges[3], 0.5), edges[3].n),
  // toren: deur met bovenlicht in de westgevel, gekoppelde vensters en
  // galmgaten op west, zuid en noord
  onWall(nicheShape(1.4, 0.2, 3.6, D + 0.12),[T.u0 - 0.12, TC[1]], [-1, 0]),
  onWall(nicheShape(1.3, 6.3, 7.9, D), [T.u0, TC[1]], [-1, 0]),
  onWall(nicheShape(1.3, 6.3, 7.9, D), [TC[0], T.v0], [0, -1]),
  onWall(nicheShape(1.3, 6.3, 7.9, D), [TC[0], T.v1], [0, 1]),
  onWall(nicheShape(1.0, 9.0, 11.0, D), [T.u0, TC[1]], [-1, 0]),
  onWall(nicheShape(1.0, 9.0, 11.0, D), [TC[0], T.v0], [0, -1]),
  onWall(nicheShape(1.0, 9.0, 11.0, D), [TC[0], T.v1], [0, 1]),
];
let solid = body.subtract(union(cuts));

// Naar het modelstelsel: oorsprong midden in het schip.
solid = solid.translate([-CENTER_U, 0, 0]);
if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,7–0,9 m buiten de gevels (zuid, noord, west voor de toren,
// oost voor het koor), in modelcoördinaten.
const groundSamplePoints = [
  [3, -4.9], [10, -4.9], [16, -4.9], [22.2, -4.9],
  [3, 5.1], [10, 5.1], [17, 5.1], [27, 5.1],
  [-5.6, 0], [31.9, 0.2],
].map(([u, v]) => [+(u - CENTER_U).toFixed(2), v]);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Kerk Vlagtwedde",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0048100000004433"],
    description:
      "Oorsprong midden in het schip op maaiveld, X langs de nok van de toren (west) naar het koor (oost); middeleeuwse zaalkerk met driezijdige sluiting, steunberen en overstek, westtoren uit 1856 met kroonlijst en vierzijdige spits, en een moderne achtkante aanbouw met gang aan de noordzijde.",
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: +(RIDGE + GROUND_NAP).toFixed(2),
      eavesNapM: 12.65,
      roofPitchDeg: [50.0, 47.4],
      hipPitchDeg: 57,
      towerCorniceNapM: 18.2,
      spirePeakNapM: 23.7,
      naveLengthM: 31.75,
      naveWidthM: 8.47,
      built: "laat 13e eeuw, koor 16e eeuw, toren 1856",
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37466",
      "https://www.reliwiki.nl/index.php/Vlagtwedde,_Kerkstraat_1_-_Hervormde_Kerk",
      "https://nl.wikipedia.org/wiki/Kerk_van_Vlagtwedde",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Vlagtwedde)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0048100000004433",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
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
    result.writeFloatLE(input.readFloatLE(off) * scale / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
