// Voorgebouw Wolvenplein, Utrecht. Meters in RD, lokaal Z omhoog.
// BAG (Kadaster, PDOK), AHN DSM/DTM en PDOK-luchtfoto. Voor de nokken
// en schilden tevens 3D BAG (3DGI / TU Delft, CC BY 4.0), LoD2.2.
// Het oudere 3D BAG-object omvat ook de cellenvleugels, de BAG van nu niet.
import {
  box, downFaces, hull, place, prism, rect, ring3, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000073654";
const id = "NL.IMBAG.Pand.0344100000073654";
const bag = [
  [137067.166, 456548.908], [137075.626, 456556.672],
  [137059.339, 456574.446], [137050.892, 456566.749],
  [137054.939, 456562.369], [137055.670, 456563.012],
  [137057.731, 456560.752], [137057.793, 456560.684],
  [137058.446, 456559.968], [137060.632, 456557.570],
  [137060.880, 456557.298], [137063.843, 456554.050],
  [137063.142, 456553.387],
];
const origin = [137063.25575, 456561.69375]; // gemiddelde van de vier buitenhoeken
function unit(x, y) {
  const length = Math.hypot(x, y);
  return [x / length, y / length];
}
const xAxis = unit(bag[1][0] - bag[2][0], bag[1][1] - bag[2][1]);
const [c, s] = xAxis;
const foot = bag.map(([x, y]) => {
  const dx = x - origin[0], dy = y - origin[1];
  return [dx * c + dy * s, dy * c - dx * s];
});
const groundNap = 3.99;
const groundOffsetMetres = -0.24;
const z = nap => nap - groundNap - groundOffsetMetres;

// Dezelfde verstekken op alle hoeken van de doorlopende gevelprofielen.
const normals = foot.map(([x, y], i) => {
  const [u, v] = foot[(i + 1) % foot.length];
  return unit(v - y, x - u);
});
const mitres = normals.map(([x, y], i) => {
  const [u, v] = normals[(i + normals.length - 1) % normals.length];
  const d = 1 + x * u + y * v;
  return [(x + u) / d, (y + v) / d];
});
function course(a, b, d0, d1) {
  return prism(foot, a, b).warp(p => {
    const i = foot.findIndex(([x, y]) => Math.hypot(p[0] - x, p[1] - y) < 1e-5);
    const d = p[2] > (a + b) / 2 ? d1 : d0;
    for (let k = 0; k < 2; k++) p[k] = foot[i][k] + d * mitres[i][k];
  });
}
function moulding(profile) {
  return union(profile.slice(1).map(([b, d1], i) => {
    const [a, d0] = profile[i];
    return course(a, b, d0, d1);
  }));
}

// De hoogte van een kap is het minimum van de eigen schuinvlakken.
// Kapdoorsnijdingen ontstaan door vereniging. De kroonlijst begrenst de goten.
function cap(planes) {
  let m = box(-14, -8, 6, 14, 8, 11);
  for (const [a, b, nap] of planes) {
    const n = Math.hypot(a, b, 1);
    m = m.trimByPlane([a / n, b / n, -1 / n], -z(nap) / n);
  }
  return m;
}
function hip(x, ridge, front, rear) {
  return cap([
    [0.56, 0, ridge - 0.56 * x], [-0.56, 0, ridge + 0.56 * x],
    [0, 0.52, ridge - 0.52 * front], [0, -0.53, ridge + 0.53 * rear],
  ]);
}
const ridgeY = -1.67;
const central = cap([
  [0, 0.55, 13.06 - 0.55 * ridgeY], [0, -0.55, 13.06 + 0.55 * ridgeY],
]).intersect(box(-9.09, -6, 6, 9.14, 4, 10));
const roofs = union([
  hip(-9.09, 13.08, -2.22, 2.98), hip(9.14, 13.11, -2.26, 3.08),
  central, cap([[0, -0.022, 10.86]]),
]);
const eaves = moulding([
  [6.49, 0], [6.66, 0.14], [6.83, 0.14], [7.05, 0.32], [10, 0.32],
]).intersect(roofs);
const parts = [
  moulding([
    [0, 0], [0.12, 0], [0.31, 0.15], [0.84, 0.15], [0.94, 0],
    [3.69, 0], [3.86, 0.13], [4.03, 0.13], [4.09, 0], [6.49, 0],
  ]),
  eaves,
];
const cuts = [];

// Elk gevelstelsel kijkt van buiten naar binnen (+y). Alle neggen lopen
// bovenaan schuin dicht, ook bij het bovendorpelvlak van een rondboog.
function facade(a, b) {
  const at = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0];
  const deg = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  const local = m => place(m, { at, deg });
  return { add: m => parts.push(local(m)), cut: m => cuts.push(local(m)) };
}
function ledge(f, x, width, top, depth, thickness) {
  const a = x - width / 2, b = x + width / 2;
  f.add(hull([
    ...ring3(rect(a, 0.025, b, 0.25), top - thickness - depth * 1.3 - 0.05),
    ...ring3(rect(a, -depth, b, 0.25), top - thickness),
    ...ring3(rect(a, -depth, b, 0.25), top),
  ]));
}
// Boog op ellips, begrensd door verticale stijlen. De helling van de
// afschuining is onafhankelijk van de breedte en de pijl van de boog.
function opening(x, width, bottom, top, rise, front, back, bevel) {
  function face(y, h) {
    const pts = [[x - width / 2, y, bottom], [x + width / 2, y, bottom]];
    const count = rise ? 12 : 1;
    for (let i = 0; i <= count; i++) {
      const t = i * Math.PI / count;
      pts.push([x + width / 2 * Math.cos(t), y, h - rise * (1 - Math.sin(t))]);
    }
    return pts;
  }
  return hull([...face(front, top), ...face(back, top - bevel)]);
}
function sash(f, x, w, low, high, rise = 0.16) {
  // Buitenste dagkant en twee dieper liggende velden met vast kalf.
  const rail = low + (high - low) * 0.52;
  f.cut(opening(x, w, low, high + 0.11, rise, -0.09, 0.19, 0.34));
  f.cut(opening(x, w - 0.25, low + 0.13, rail, 0, 0.14, 0.39, 0.30));
  f.cut(opening(x, w - 0.25, rail + 0.12, high - 0.30, rise * 0.7, 0.16, 0.36, 0.24));
  ledge(f, x, w + 0.23, low, 0.17, 0.11);
}

const front = facade(foot[5], foot[11]);
for (const wing of [facade(foot[3], foot[4]), facade(foot[12], foot[0])]) {
  for (const x of [-1.34, 1.34]) {
    sash(wing, x, 1.51, 1.18, 3.48, 0.26);
    sash(wing, x, 1.46, 4.49, 6.44, 0);
  }
}
for (const x of [-4.56, -2.28, 0, 2.28, 4.56]) {
  sash(front, x, x === 0 ? 1.44 : 1.26, 4.52, 6.44, 0);
}
for (const x of [-4.24, 4.24]) sash(front, x, 1.49, 1.18, 3.48, 0.26);

// Terugliggend portaal met boogband, aanzetstenen, sluitsteen en twee
// deurvleugels als verdiept vlak. De drempel blijft boven de printvoet.
front.add(opening(0, 4.55, 0.65, 4.07, 1.49, -0.32, 0.22, 0));
ledge(front, 0, 4.75, 0.89, 0.39, 0.25);
for (const x of [-1.92, 1.92]) ledge(front, x, 1.02, 2.65, 0.45, 0.17);
front.add(hull([
  ...ring3(rect(-0.45, -0.29, 0.45, 0.16), 3.57),
  ...ring3(rect(-0.52, -0.49, 0.52, 0.16), 4.17),
]));
front.cut(opening(0, 3.03, 0.62, 3.95, 1.04, -0.55, 0.12, 0.79));
for (const x of [-0.69, 0.69]) {
  front.cut(opening(x, 1.17, 0.80, 2.51, 0, 0.08, 0.38, 0.36));
}
front.cut(opening(0, 1.92, 2.56, 3.03, 0.22, 0.08, 0.26, 0.22));

for (const side of [facade(foot[2], foot[3]), facade(foot[0], foot[1])]) {
  for (const x of [-3.6, 0, 3.6]) {
    sash(side, x, 1.53, 1.2, 3.44, 0.22);
    sash(side, x, 1.42, 4.49, 6.44, 0);
  }
}
// De lage gang sluit tegen de achterwand aan tot circa 7,7 m NAP.
const rear = facade(foot[1], foot[2]);
for (const x of [-10.37, -7.74, -4.7, -2.35, 0, 2.35, 4.7, 7.74, 10.37]) {
  sash(rear, x, 1.3, 4.6, 6.32, 0);
}

// Lage dwarskappen op de twee buitenste dakschilden. Het DSM toont op
// beide plaatsen een vrijwel even hoge dwarsnok bij y = +0,3 m.
for (const sign of [-1, 1]) {
  const x = sign * 12.12, y = 0.30;
  const inner = sign * 9.01;
  parts.push(hull([
    ...ring3(rect(inner, y - 1.28, x, y + 1.28), 7.24),
    ...ring3(rect(inner, y - 1.28, x, y + 1.28), z(12.54)),
    [inner, y, z(13.01)], [x, y, z(13.01)],
  ]));
  const cheek = facade([x, y - sign], [x, y + sign]);
  cheek.cut(opening(0, 1.48, 7.77, 9.03, 0, -0.07, 0.28, 0.42));
}

// Daklichten op de binnenhellingen. Vlak afgedekt zodat ook de bovenste
// printlaag van elk licht een aaneengesloten vlak van ruim 0,9 mm heeft.
parts.push(box(-8.14, 2.98, 7.30, -6.96, 4.29, z(12.64)));
parts.push(box(-5.77, 0.08, 7.30, -4.67, 1.29, z(12.18)));
// Kleine lokale nokpieken als verdikte, korte schoorsteenblokken.
for (const [x, y, nap] of [[-6.12, -1.67, 13.94], [9.14, 2.45, 13.91], [9.14, -1.53, 13.93]]) {
  parts.push(hull([
    ...ring3(rect(x - 0.54, y - 0.51, x + 0.54, y + 0.51), 8.44),
    ...ring3(rect(x - 0.47, y - 0.46, x + 0.47, y + 0.46), z(nap)),
  ]));
}

const solid = union(parts).subtract(union(cuts)).asOriginal().simplify(0.001);
// Controleer ook de enkelvoudige precisie die de beide bestandsformaten
// gebruiken. Hoeken die daarin samenvallen kunnen een driehoek laten verdwijnen.
const mesh = solid.getMesh();
const positions = new Set();
for (let i = 0; i < mesh.vertProperties.length; i += mesh.numProp) {
  const key = mesh.vertProperties.slice(i, i + 3).join(",");
  if (positions.has(key)) throw new Error(`Samenvallende hoekpunten bij ${key}`);
  positions.add(key);
}
const overhang = downFaces(solid, 0);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0 || overhang.length) {
  throw new Error(JSON.stringify({ status: solid.status(), parts: solid.decompose().length, genus: solid.genus(), overhang }));
}

const sources = [
  "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136977.66,456474.22,137177.66,456674.22,EPSG:28992",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
  "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000073654"
];
await writeLandmark({
  slug, base: 0, title: "Voorgebouw Wolvenplein Utrecht",
  nodes: [["building:Voorgebouw Wolvenplein", solid]],
  catalog: {
    name: "Voorgebouw gevangenis Wolvenplein (Utrecht)",
    origin, xAxis, groundOffsetMetres,
    groundSamplePoints: [[-11, -7.75], [-6, -8.5], [0, -9], [6, -8.5], [11, -7.75]],
    replacesBuildings: [id],
    showcase: { place: "Utrecht", category: "monument", added: "2026-12-16" },
    description: "Voorgebouw van de voormalige gevangenis aan het Wolvenplein. De oorsprong ligt tussen de vier buitenhoeken op straatniveau, met 0,24 m inbedding. +X volgt de achtergevel naar het zuidoosten, +Y wijst naar het gevangenisterrein. Twee vooruitstekende zijvleugels met schilddaken omlijsten het terugliggende portaal. Een langskap en een lager plat dak verbinden de vleugels. De kozijnen en gesloten poort zijn in reliëf benaderd. De overige gevangenisgebouwen, het interieur en fijne roeden ontbreken.",
    realWorld: {
      bouwjaar: 1853, groundNapM: groundNap, footprintM2: 263.86,
      rearWidthM: 24.11, depthM: 11.48, entranceSetbackM: 0.97,
      eavesNapM: 11.38, centreRidgeNapM: 13.06, wingRidgesNapM: [13.08, 13.11],
      flatRoofNapM: 10.77, modelTopNapM: 13.94, heightAboveStreetM: 9.95,
    },
    sources,
  },
});
