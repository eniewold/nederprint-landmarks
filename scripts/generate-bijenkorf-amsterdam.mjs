// De Bijenkorf aan de Dam. Lokaal +X naar de Warmoesstraat, +Y naar Beursplein.
// Maten in meters, boven het Damrak-maaiveld (NAP +1,30 m).
import { box, dome, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "bijenkorf-amsterdam";
const BASE = -0.5;
const GROUND_NAP = 1.3;
const ORIGIN = [121386.49, 487384.63];
const AXIS = [0.7655, -0.6435];
const BAG_ID = "NL.IMBAG.Pand.0363100012168052";
const FOOTPRINT = [
  [0, 0], [26.76, 0.08], [26.67, 12.92], [39.08, 12.99],
  [38.76, 62.03], [36.56, 61.98], [36.79, 73.37], [39.26, 111.58],
  [0.19, 111.68], [0.16, 85.11], [1.67, 85.10], [0.79, 48.34],
  [1.33, 47.01], [1.49, 26.65], [-0.06, 26.64],
];
const EAVE = 21.6;
const TURRET_TOP = 45.05;
const MIDDLE = 56.15;

const wall = (x0, x1, y0, y1, top) => box(x0, y0, BASE, x1, y1, top);
const loft = ([x0, x1, y0, y1], z0, [a0, a1, b0, b1], z1) =>
  hull([...ring3(rect(x0, y0, x1, y1), z0), ...ring3(rect(a0, b0, a1, b1), z1)]);

function gableAlongY([x0, x1, y0, y1], eave, ridge, ridgeX) {
  return hull([
    ...ring3(rect(x0, y0, x1, y1), BASE),
    ...ring3(rect(x0, y0, x1, y1), eave),
    [ridgeX, y0, ridge], [ridgeX, y1, ridge],
  ]);
}

function gableAlongX([x0, x1, y0, y1], eave, ridge) {
  const centre = (y0 + y1) / 2;
  return hull([
    ...ring3(rect(x0, y0, x1, y1), BASE),
    ...ring3(rect(x0, y0, x1, y1), eave),
    [x0, centre, ridge], [x1, centre, ridge],
  ]);
}

// Beide hoekkappen zijn afgeknotte schilddaken met een knik bij de dakvoet.
// De brede, lage voet bevat de attiek; boven de knik blijft het dak steil.
function pavilion(south) {
  const ends = south ? [0.05, 26.7] : [85.05, 111.67];
  const [y0, y1] = ends;
  const outer = [0.08, 26.77, y0, y1];
  const knee = [2.4, 24.9, y0 + 2.45, y1 - 2.4];
  const crown = south ? [10.9, 18.3, 8.65, 17.45] : [10.65, 17.65, 93.8, 102.2];
  return [
    wall(-0.15, 26.8, y0 - 0.1, y1 + 0.1, EAVE),
    loft(outer, EAVE - 0.02, knee, 24.25),
    loft(knee, 24.23, crown, south ? 35.9 : 35.6),
  ];
}

const mass = [
  prism(FOOTPRINT, BASE, 16.65),
  ...pavilion(true), ...pavilion(false),
  wall(0.7, 26.85, 25.85, 85.8, 24.95),
  loft([0.7, 12.1, 25.85, 85.8], 22.0, [7.6, 9.4, 25.85, 85.8], 29.08),
  wall(9.25, 26.7, 27.1, 85.4, 25.25),
  wall(21.3, 26.7, 47.1, 64.25, 28.7),
  wall(26.0, 39.4, 12.85, 112.0, 21.9),
  gableAlongY([26.4, 38.8, 25.75, 65.2], 21.82, 24.22, 32.2),
  wall(24.4, 39.4, 65.0, 70.7, 27.45),
  wall(14.55, 39.4, 70.5, 85.45, 24.83),
  gableAlongX([18.2, 39.4, 70.75, 85.58], 24.8, 27.8),
  wall(32.4, 39.4, 87.6, 92.4, 23.8),
  wall(31.3, 37.9, 98.0, 106.3, 23.95),
];

// De glazen straat en bijbehorende opstanden zijn deel van het warenhuis.
// De los geregistreerde parkeergarage aan de Warmoesstraat blijft PDOK.
const roofFurniture = [
  [12.6, 19.65, 25.1, 29.2, 28.8], [12.7, 16.7, 32.2, 37.85, 29.15],
  [12.4, 17.0, 39.85, 43.8, 29.45], [12.25, 18.25, 53.1, 57.8, 29.3],
  [12.0, 17.25, 60.5, 63.95, 29.3], [12.6, 16.9, 68.9, 72.7, 28.7],
  [12.2, 16.8, 79.9, 83.3, 28.65], [28.85, 34.0, 14.4, 16.7, 23.4],
];
for (const [x0, x1, y0, y1, z] of roofFurniture) mass.push(wall(x0, x1, y0, y1, z));

// Stevige, gesloten luchtkanalen met steunende kroonlijst, op beide paviljoens.
const ducts = [
  [10.85, 9.25, 38.0], [17.9, 9.35, 38.75], [10.85, 17.0, 38.3], [17.9, 17.1, 38.6],
  [10.85, 94.35, 37.95], [17.35, 94.4, 38.45], [10.85, 102.0, 38.0], [17.35, 102.15, 39.4],
];
for (const [x, y, top] of ducts) {
  mass.push(
    wall(x - 0.66, x + 0.66, y - 0.66, y + 0.66, top - 0.6),
    loft([x - 0.66, x + 0.66, y - 0.66, y + 0.66], top - 0.72,
      [x - 0.98, x + 0.98, y - 0.98, y + 0.98], top - 0.25),
    box(x - 0.98, y - 0.98, top - 0.25, x + 0.98, y + 0.98, top),
  );
}
for (const [x, y, z] of [[8.9, 31.7, 31.0], [8.9, 44.1, 31.05], [8.9, 67.7, 31.1], [8.9, 80.4, 31.0]]) {
  mass.push(wall(x - 0.62, x + 0.62, y - 0.72, y + 0.72, z));
}

// Oriënteer geveldetails in een lokaal vlak met de binnenzijde links van de rand.
function face(a, b) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / len;
  const dy = (b[1] - a[1]) / len;
  return {
    len,
    at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z],
  };
}

const features = [];
const cuts = [];
function relief(f, s0, s1, bottom, top, depth, support = depth + 0.46) {
  const profile = [[s0, bottom], [s1, bottom], [s0, top], [s1, top]];
  features.push(hull([
    ...profile.map(([s, z]) => f.at(s, z, 0.35)),
    ...profile.map(([s, z]) => f.at(s, z === bottom ? z + support : z, -depth)),
  ]));
}
function cavity(f, points, depth) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + 0.95, -0.86)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.1), depth)),
  ]));
}

function window(f, centre, w, low, high, arched = false, depth = 0.36) {
  const r = w / 2;
  const outline = [[centre - r, low], [centre + r, low]];
  if (arched) {
    const rise = Math.min(r, (high - low) * 0.46);
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * i / 8;
      outline.push([centre + r * Math.cos(t), high - rise + rise * Math.sin(t)]);
    }
  } else {
    outline.push([centre + r, high], [centre - r, high]);
  }
  cavity(f, outline, depth);
}

function oculus(f, s, z, radius) {
  cavity(f, Array.from({ length: 20 }, (_, i) => {
    const a = i * Math.PI / 10;
    return [s + radius * Math.cos(a), z + radius * Math.sin(a)];
  }), 0.31);
}

const dam = face([0.08, 0], [26.7, 0.08]);
const beursplein = face([26.7, 111.6], [0.18, 111.68]);
const damrakZuid = face([-0.055, 26.64], [0, 0]);
const damrakNoord = face([0.19, 111.68], [0.16, 85.11]);
const damrakVleugel = face([1.66, 85.10], [1.46, 26.65]);

function storefront(f, bays, { ornate = false, pavilionTop = false, entrances = [] } = {}) {
  const step = f.len / bays;
  for (let i = 0; i < bays; i++) {
    const centre = (i + 0.5) * step;
    const enter = entrances.includes(i);
    window(f, centre, step * (enter ? 0.73 : 0.8), enter ? 0.02 : 0.78, enter ? 5.65 : 5.45, enter, enter ? 0.61 : 0.42);
    for (const [low, high] of [[7.25, 10.83], [11.84, 15.18], [16.12, 19.25]]) {
      for (const offset of [-0.20, 0.20]) window(f, centre + offset * step, step * 0.30, low, high);
    }
    const width = ornate ? 0.87 : 0.65;
    relief(f, i * step - width / 2, i * step + width / 2, 6.28, 20.25, ornate ? 0.48 : 0.26);
    if (pavilionTop && Math.abs(i - (bays - 1) / 2) <= 1) {
      for (const offset of [-0.20, 0.20]) window(f, centre + offset * step, step * 0.29, 22.12, 25.2);
    }
  }
  relief(f, 0.10, f.len - 0.10, 5.72, 6.62, 0.31);
  relief(f, 0.10, f.len - 0.10, 19.62, 21.58, ornate ? 0.65 : 0.40);
  relief(f, 0.20, f.len - 0.20, 0.1, 0.70, 0.24);
}

for (const f of [dam, beursplein, damrakZuid, damrakNoord]) {
  storefront(f, 5, { ornate: true, pavilionTop: true, entrances: f === dam || f === beursplein ? [2] : [] });
}
storefront(damrakVleugel, 11, { entrances: [4, 5, 6] });

function pediment(f, s, width, eave, rise, depth) {
  const arch = Array.from({ length: 17 }, (_, i) => {
    const u = (i - 8) / 8;
    return [s + u * width / 2, eave + rise * Math.sqrt(1 - u * u)];
  });
  features.push(hull([
    f.at(s - width / 2, eave - 6, 0), f.at(s + width / 2, eave - 6, 0),
    f.at(s - width / 2, eave - 6, depth), f.at(s + width / 2, eave - 6, depth),
    ...arch.map(([u, z]) => f.at(u, z, 0)),
    ...arch.map(([u, z]) => f.at(u, z, depth)),
  ]));
  relief(f, s - width / 2, s + width / 2, eave - 0.62, eave + 0.18, 0.32);
  oculus(f, s, eave + rise * 0.52, 0.96);
  for (const sign of [-1, 1]) {
    const edge = s + sign * (width / 2 + 0.83);
    relief(f, edge - 0.49, edge + 0.49, eave - 5.85, eave + 0.65, 0.29);
  }
}

for (const f of [dam, beursplein, damrakZuid, damrakNoord]) {
  pediment(f, f.len / 2, 16.15, 26.15, 3.09, 6.35);
}
pediment(damrakVleugel, 85.1 - MIDDLE, 15.65, 25.85, 3.35, 6.65);
for (const s of [85.1 - 31.55, 85.1 - 37.25, 85.1 - 43.05, 85.1 - 69.25, 85.1 - 75.0, 85.1 - 80.8]) {
  // Dakkapel op het steile westvlak met eigen klein zadeldak en raam.
  const y = 85.1 - s;
  mass.push(gableAlongX([3.55, 8.85, y - 1.13, y + 1.13], 26.7, 28.45));
  window(face([3.55, y + 1.14], [3.55, y - 1.14]), 1.14, 1.25, 24.8, 27.15, true);
}

function roofHatch(x, y, top) {
  const span = 1.45;
  mass.push(gableAlongX([x - 0.6, x + 1.13, y - span / 2, y + span / 2], top - 1.2, top));
}
for (const y of [6.8, 11.15, 15.55, 19.9, 91.8, 96.2, 100.6, 105]) {
  roofHatch(7.85, y, 34.15);
  roofHatch(21.0, y, 32.65);
}
for (const [y, direction] of [[5.05, 1], [106.25, -1]]) {
  for (const x of [7.3, 11.0, 14.75, 18.45, 22.1]) {
    const front = direction === 1 ? y : y - 1.65;
    mass.push(gableAlongY([x - 0.71, x + 0.71, front, front + 1.65], 30.15, 31.85, x));
  }
}

// Vierkante toren, opengewerkte bovenbouw als blinde galmnissen en ronde kap.
const tx = 6.88;
const ty = MIDDLE;
const towerBox = (r) => [tx - r, tx + r, ty - r, ty + r];
const towerBody = towerBox(3.42);
const towerTop = towerBox(2.42);
mass.push(
  wall(...towerBody, 34.64),
  loft(towerBody, 34.46, towerBox(3.77), 34.91),
  box(tx - 3.77, ty - 3.77, 34.91, tx + 3.77, ty + 3.77, 35.48),
  loft(towerBox(3.77), 35.35, towerTop, 36.83),
  wall(...towerTop, 41.0),
  loft(towerTop, 40.64, towerBox(2.71), 41.05),
  loft(towerBox(2.71), 41.05, towerBox(2.42), 41.63),
  dome([tx, ty], [[2.34, 41.52], [2.29, 42.24], [2.1, 43.03],
    [1.72, 43.73], [1.18, 44.32], [0.62, 44.72], [0.40, TURRET_TOP]], 32),
);
for (const r of [2.42, 3.42]) {
  const corners = rect(tx - r, ty - r, tx + r, ty + r);
  for (let i = 0; i < corners.length; i++) {
    const f = face(corners[i], corners[(i + 1) % corners.length]);
    if (r < 3) {
      window(f, r, 2.22, 37.03, 40.57, true, 0.58);
    } else {
      window(f, r, 1.68, 30.22, 33.65, true);
    }
  }
}

// Latere aansluitingen aan Beursplein en de knikken langs de oostgevel.
const northAddition = face([39.24, 111.59], [26.7, 111.62]);
storefront(northAddition, 3);
const rearFaces = [
  [[26.67, 0.08], [26.67, 12.92], 3],
  [[26.67, 12.92], [39.08, 12.99], 3],
  [[39.08, 12.99], [38.76, 62.03], 11],
  [[36.56, 61.98], [36.79, 73.37], 3],
  [[36.79, 73.37], [39.26, 111.58], 8],
];
for (const [a, b, bays] of rearFaces) {
  const f = face(a, b);
  for (let i = 0; i < bays; i++) {
    const s = f.len * (i + 0.5) / bays;
    for (const [low, high] of [[2.45, 5.95], [8.08, 10.65], [13.03, 16.48], [18.12, 20.35]]) {
      window(f, s, f.len / bays * 0.64, low, high, false, 0.27);
    }
    if (i % 2 === 0) relief(f, s - .32, s + .32, 5.62, 19.85, 0.24);
  }
}

const outline = prism(FOOTPRINT, BASE, 46);
const body = union(mass).intersect(outline);
const solid = union([body, ...features]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  console.error(JSON.stringify([solid.status(), solid.decompose().map(part => [part.volume(), part.boundingBox()])]));
  throw new Error("De Bijenkorf moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "De Bijenkorf Amsterdam",
  nodes: [["building:Warenhuis", solid]],
  base: BASE,
  catalog: {
    name: "De Bijenkorf",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.12, // Laagste PDOK-sample, ellipsoïdisch.
    groundSamplePoints: [[-3.1, 7], [-3.1, 58], [-3.1, 105], [13, -3.2]],
    replacesBuildings: [BAG_ID],
    description: "De oorsprong op straatniveau ligt op de hoek Dam en Damrak. +X wijst naar de Warmoesstraat, +Y langs het Damrak naar het Beursplein.",
    realWorld: { groundNapM: GROUND_NAP, damrakLengthM: 111.68, damWidthM: 26.76, domeTopM: TURRET_TOP },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518426",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6847",
      "https://www.cultureelerfgoeddebijenkorf.nl/architectuur/bouwfasesamsterdam",
      "https://www.amsterdamopdekaart.nl/1850-1940/Dam/De_Bijenkorf",
      "https://commons.wikimedia.org/wiki/Category:Bijenkorf_Amsterdam",
      "https://www.hotels.com/go/netherlands/de-bijenkorf-amsterdam",
      "https://www.arrivalguides.com/en/Travelguide/AMSTERDAM/shopping/de-bijenkorf-614",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168052",
    ],
  },
});
