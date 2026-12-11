// Beurs van Berlage, Amsterdam. Meters in het gebouwstelsel, Z omhoog.
// X wijst vanaf het Damrak naar de Beursstraat en Y langs de lange gevel.
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "beurs-van-berlage";
const args = process.argv.slice(2);
function flag(name, fallback) {
  const index = args.indexOf(name);
  return index < 0 ? fallback : (args[index + 1] ?? fallback);
}
const scale = Number(flag("--scale", "1000"));
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
const mmPerMetre = 1000 / scale;
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);

const wasm = await Module();
wasm.setup();
const { CrossSection, Manifold } = wasm;
const BASE = -0.5;
const GROUND_NAP = 1.35;
const ORIGIN = [121505.939, 487532.12]; // hoek Damrak/Beursplein
const X_AXIS = [0.792, -0.610]; // loodrecht op de hoofdnokken en de lange Damrakgevel
const BAG_ID = "NL.IMBAG.Pand.0363100012171966";

// BAG-contour met details kleiner dan 0,32 m vereenvoudigd, op u = 0 uitgelijnd.
const FOOTPRINT = [
  [0, 0], [36.62, 0], [36.56, 5.99], [38.51, 19.22], [38.56, 37.97],
  [41.35, 37.98], [44.6, 59.63], [45.74, 60.51], [46.01, 62.29],
  [45.17, 63.46], [52.27, 111.21], [53.27, 111.06], [53.85, 114.97],
  [52.85, 115.12], [53.86, 121.90], [54.03, 133.38], [53.9, 142.09],
  [52.94, 143.02], [50.73, 142.99], [50.68, 141.23], [0, 141.28],
];

const section = (points) => new CrossSection([points], "EvenOdd");
const prism = (points, z0, z1) => section(points).extrude(z1 - z0).translate([0, 0, z0]);
const box = (x0, x1, y0, y1, z0, z1) =>
  Manifold.cube([x1 - x0, y1 - y0, z1 - z0]).translate([x0, y0, z0]);
const walls = (x0, x1, y0, y1, height) => box(x0, x1, y0, y1, BASE, height);
const xy = ([x0, x1, y0, y1], z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const frustum = (lower, z0, upper, z1) => Manifold.hull([...xy(lower, z0), ...xy(upper, z1)]);
const footprint = prism(FOOTPRINT, BASE, 45);

function roofAlongY(x0, x1, y0, y1, eave, ridge, ridgeX = (x0 + x1) / 2) {
  return Manifold.hull([
    ...xy([x0, x1, y0, y1], BASE), ...xy([x0, x1, y0, y1], eave),
    [ridgeX, y0, ridge], [ridgeX, y1, ridge],
  ]);
}

function roofAlongX(x0, x1, y0, y1, eave, ridge) {
  const centre = (y0 + y1) / 2;
  return Manifold.hull([
    ...xy([x0, x1, y0, y1], BASE), ...xy([x0, x1, y0, y1], eave),
    [x0, centre, ridge], [x1, centre, ridge],
  ]);
}

function hip(x0, x1, y0, y1, eave, ridge, inset) {
  const centre = (x0 + x1) / 2;
  return Manifold.hull([
    ...xy([x0, x1, y0, y1], BASE), ...xy([x0, x1, y0, y1], eave),
    [centre, y0 + inset, ridge], [centre, y1 - inset, ridge],
  ]);
}

// Beursplein: middenpuntgevel, lage platte verbindingen en oostelijk hoektorentje.
const beursplein = [
  walls(0, 36.65, 0, 19.3, 15.85),
  roofAlongY(12, 26.4, 0, 20.25, 18.95, 23.12, 19.05),
  hip(30.87, 36.64, 0, 6.7, 18.95, 22.35, 2.8),
  walls(27.5, 38.6, 13.5, 19.5, 20.85),
];

// Het langsdak van de goederenbeurs wordt aan weerszijden gekruist door
// de daken van haar geveltraveeën. De grote lichtvelden volgen het dakvlak.
const goederenbeurs = [roofAlongY(0, 38.65, 18.65, 65.7, 16.25, 28.78, 19.65)];
const goederenTraveeen = [23.9, 31.45, 39, 46.55, 54.1, 61.65];
for (const y of goederenTraveeen) {
  goederenbeurs.push(
    roofAlongX(0, 8.6, y - 2.25, y + 2.25, 16.05, 19.1),
    roofAlongX(30.6, 39.05, y - 2.25, y + 2.25, 15.4, 18.05),
  );
}
for (const [x0, x1] of [[8.9, 18.6], [21.1, 31.15]]) {
  const slope = x0 < 19 ? 12.53 / 19.65 : -12.53 / 19;
  const z = (x) => 28.78 + slope * (x - 19.65);
  goederenbeurs.push(Manifold.hull([
    ...xy([x0, x1, 25.3, 55.8], 18),
    [x0, 25.3, z(x0) + 0.24], [x1, 25.3, z(x1) + 0.24],
    [x0, 55.8, z(x0) + 0.24], [x1, 55.8, z(x1) + 0.24],
  ]));
}

// Damrakingang tussen twee vierkante traptorens. Daarachter het lagere
// lichthof, de glazen lichtstraat en de schuine vleugel aan de Beursstraat.
const damrak = [
  roofAlongY(0, 14.5, 63.25, 88.15, 15.0, 23.55, 4.65),
  roofAlongX(0, 6.8, 72.3, 78.9, 20.1, 23.95),
  walls(13.9, 33.2, 65.45, 87.45, 6.95),
  roofAlongY(22.0, 32.2, 67.7, 86.9, 10.1, 13.45, 27.1),
  walls(8.7, 41.5, 63.75, 68.5, 14.25),
  roofAlongX(26.0, 47.15, 63.55, 72.4, 15.9, 24.9),
];

function diagonalWing(solid) {
  // Eindgevels blijven dwars op het Damrak; de nok volgt de schuine straat.
  return solid.transform([1, 0, 0, 0.149, 1, 0, 0, 0, 1, -0.149 * 69, 0, 0]);
}
damrak.push(diagonalWing(roofAlongY(30.35, 50.1, 68, 87.9, 15.4, 23.65, 40.55)));
damrak.push(diagonalWing(walls(43.2, 53.8, 63.55, 122.2, 14.65)));
damrak.push(walls(36.75, 53.95, 38, 63.65, 3.65));

// Graan- en effectenbeurs: vijf dwarse kappen aan de westzijde en het
// hogere, lange schilddak met lichtvelden aan de oostzijde.
const hallenNoord = [
  hip(0, 9.3, 87, 127.15, 15.95, 20.7, 1.65),
  hip(26.3, 49.45, 86.5, 126.9, 16.4, 24.53, 2.2),
  walls(7.7, 27.7, 86.5, 127, 14.25),
];
for (const [y0, y1, ridge] of [
  [86.35, 93.25, 18.95], [94.1, 100.9, 18.85], [101.75, 108.55, 19.05],
  [109.4, 116.2, 19.45], [117.05, 125.1, 19.88],
]) {
  hallenNoord.push(roofAlongX(7.7, 27.1, y0, y1, 15.6, ridge));
}

const oudebrugsteeg = [
  walls(0, 54.05, 126.8, 143.05, 6.95), // lage afsluiting van het lichthof
  hip(0, 8.65, 124.55, 141.3, 17.65, 24.25, 3.8),
  hip(45.75, 54.05, 126.2, 143.1, 17.7, 24.25, 4.05),
  walls(27.7, 46.4, 126.7, 141.3, 16.15),
  walls(31.2, 45.4, 131.9, 141.35, 18.45),
  roofAlongX(27.7, 31.7, 133.75, 141.3, 18.2, 24.65),
  walls(49.2, 54.05, 120.5, 132, 15.25),
];

function squareTower(rect, crown) {
  const [x0, x1, y0, y1] = rect;
  const rim = [x0 - 0.26, x1 + 0.26, y0 - 0.26, y1 + 0.26];
  const inner = [x0 + 0.95, x1 - 0.95, y0 + 0.95, y1 - 0.95];
  const cornice = frustum(rect, crown - 1.55, rim, crown - 1.18);
  const parapet = box(...rim, crown - 1.18, crown);
  const well = box(...inner, crown - 0.67, crown + 0.1);
  return Manifold.union([walls(...rect, crown - 1.1), cornice, parapet])
    .subtract(well);
}

const klokkentoren = squareTower([0, 8.35, 0, 6.65], 38.9);
const damrakTorens = [[63.7, 69.15], [80.95, 87.58]].map(([y0, y1]) =>
  squareTower([0, 8.95, y0, y1], 25.4));

function ring(x, y, radius, sides) {
  return Array.from({ length: sides }, (_, i) => {
    const a = (i + 0.5) * 2 * Math.PI / sides;
    return [x + radius * Math.cos(a), y + radius * Math.sin(a)];
  });
}

function rimmedTower(x, y, radius, corniceZ, top, sides) {
  const shaft = ring(x, y, radius, sides);
  const rim = ring(x, y, radius + 0.32, sides);
  const cap = ring(x, y, radius - 0.13, sides);
  return Manifold.union([
    prism(shaft, BASE, corniceZ + 0.01),
    Manifold.hull([...shaft.map(([u, v]) => [u, v, corniceZ]),
      ...rim.map(([u, v]) => [u, v, corniceZ + 0.38]),
      ...cap.map(([u, v]) => [u, v, top])]),
  ]);
}
const schoorsteen = rimmedTower(43.55, 61.55, 1.84, 36.05, 37.25, 24);
const beursstraatToren = rimmedTower(45.65, 85.65, 2.85, 32.6, 33.65, 8);

// Geveluitsparingen. Het profiel stopt na een schuine bovenzijde op de
// blinde achterkant, zodat ook een ronde boog geen vlak bruggetje krijgt.
const cuts = [];
function recess(edge, profile, depth) {
  const [ax, ay, bx, by] = edge;
  const length = Math.hypot(bx - ax, by - ay);
  const tangent = [(bx - ax) / length, (by - ay) / length];
  const point = (s, z, inward) => [
    ax + tangent[0] * s - tangent[1] * inward,
    ay + tangent[1] * s + tangent[0] * inward,
    z,
  ];
  const bottom = Math.min(...profile.map(([, z]) => z));
  cuts.push(Manifold.hull([
    ...profile.map(([s, z]) => point(s, z === bottom ? z : z + 0.50, -0.46)),
    ...profile.map(([s, z]) => point(s, z, 0)),
    ...profile.map(([s, z]) => point(s, Math.max(bottom, z - depth * 1.08), depth)),
  ]));
}

function window(edge, centre, width, bottom, top, arch = false, depth = 0.37) {
  const r = width / 2;
  const profile = [[centre - r, bottom], [centre + r, bottom]];
  if (arch) {
    const spring = top - Math.min(r, (top - bottom) * 0.55);
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * i / 8;
      profile.push([centre + r * Math.cos(t), spring + (top - spring) * Math.sin(t)]);
    }
  } else {
    profile.push([centre + r, top], [centre - r, top]);
  }
  recess(edge, profile, depth);
}

function oculus(edge, centre, z, r, verticalScale = 1) {
  const profile = Array.from({ length: 20 }, (_, i) => {
    const a = i * 2 * Math.PI / 20;
    return [centre + r * Math.cos(a), z + r * verticalScale * Math.sin(a)];
  });
  recess(edge, profile, 0.43);
}

const SOUTH = [0, 0, 36.62, 0];
const WEST = [0, 141.28, 0, 0];
const NORTH = [54, 141.27, 0, 141.27];
const westAt = (y) => 141.28 - y;

for (const [x, w] of [[13.4, 4.55], [19.25, 4.75], [25.1, 4.55]]) {
  window(SOUTH, x, w, 0.1, 6.95, true, 0.52);
}
for (const x of [14.1, 15.75, 17.4, 19.05, 20.7, 22.35, 24.0]) {
  for (const z of [11.3, 13.6, 15.9]) window(SOUTH, x, 0.97, z, z + 1.72);
}
oculus(SOUTH, 19.05, 20.65, 1.35);
for (const x of [9.05, 11.25, 28.1, 30.3]) window(SOUTH, x, 1.45, 0.55, 4.6, true);
const towerRing = ring(45.65, 85.65, 2.85, 8);
for (let i = 0; i < towerRing.length; i++) {
  const edge = [...towerRing[i], ...towerRing[(i + 1) % towerRing.length]];
  window(edge, 1.09, 0.93, 28.4, 31.65, true);
}
for (const x of [9.9, 30.0, 33.2]) window(SOUTH, x, 1.45, 8.1, 12.85);

for (const [edge, s] of [[SOUTH, 4.2], [WEST, westAt(3.35)]]) {
  window(edge, s, 4.45, 30.5, 36.45, true, 0.62);
  oculus(edge, s, 27.6, 1.9);
  for (const z of [8.4, 13.6, 19.2]) window(edge, s, 1.05, z, z + 2.15);
}

for (const y of goederenTraveeen) {
  const s = westAt(y);
  window(WEST, s, 1.23, 16.05, 18.05, true);
  for (const z of [2.05, 6.45, 11.35]) {
    for (const offset of [-0.86, 0.86]) window(WEST, s + offset, 1.24, z, z + 2.78);
  }
  const eastX = Math.min(38.56, 36.56 + (y - 5.99) * 0.147);
  if (y < 38) {
    const edge = [eastX, y - 2.2, eastX, y + 2.2];
    for (const z of [2.15, 7.5, 12.3]) window(edge, 2.2, 1.75, z, z + 2.25, z > 10);
  }
}

for (const y of [66.4, 84.2]) {
  oculus(WEST, westAt(y), 20.8, 1.62, 1.25);
  for (const z of [2.65, 6.55, 11, 15.7]) window(WEST, westAt(y), 1.32, z, z + 2.35);
}
for (const [y, w] of [[70.8, 3.35], [74.75, 2.15], [78.95, 3.35]]) {
  window(WEST, westAt(y), w, 0, 6.1, true, 0.49);
  for (const z of [8, 13.55]) {
    for (const offset of [-1.12, 0, 1.12]) window(WEST, westAt(y) + offset, 0.84, z, z + 3.2);
  }
}
window(WEST, westAt(75.6), 1.18, 19.45, 22.1, true);

for (const y of [90.15, 97.7, 105.25, 112.8, 120.35, 127.9, 135.45]) {
  const s = westAt(y);
  for (const z of [2.5, 7.0, 11.7]) {
    for (const d of [-0.84, 0.84]) window(WEST, s + d, 1.2, z, z + 2.85, z > 10);
  }
}
for (const [a, b] of [[7, 18], [20, 36], [38, 59], [64, 84], [88, 110], [116, 121]]) {
  const edge = [Math.min(53.8, 36.56 + (a - 5.99) * 0.149), a,
    Math.min(53.8, 36.56 + (b - 5.99) * 0.149), b];
  // Gebruik de werkelijke BAG-schuine zijde voor de lange vleugel na de knik.
  if (a >= 64) {
    edge[0] = 45.17 + (a - 63.46) * 0.1487;
    edge[2] = 45.17 + (b - 63.46) * 0.1487;
  }
  if (a === 38) {
    edge[0] = 41.35;
    edge[2] = 44.6;
  }
  for (let s = 2.4; s < b - a - 0.9; s += 4.3) {
    if (a === 38) {
      window(edge, s, 2.17, 0.3, 2.85, true);
    } else {
      for (const z of [2.3, 6.25, 10.55]) window(edge, s, 1.55, z, z + 2.48, z > 10);
    }
  }
}
for (const x of [3.8, 10.5, 15.2, 19.9, 24.6, 29.5, 35.3, 40.3, 47.5, 51.2]) {
  window(NORTH, 54 - x, 2.35, 0.18, 4.95, true);
  if (x < 7 || x > 28) window(NORTH, 54 - x, 1.35, 10.4, 13.7, true);
}

// De plint op maaiveld verenigt alle bouwdelen tot
// één gesloten gebouw. De GLB volgt de BAG-grens, behalve smalle lijsten.
const plint = prism(FOOTPRINT, BASE, 1.45);
const cornice = (x0, x1, y0, y1, z) => frustum(
  [x0 + 0.23, x1, y0, y1], z - 0.45, [x0, x1, y0, y1], z,
);
const cornices = [
  cornice(-0.2, 1, 6.75, 12.1, 15.65),
  cornice(-0.2, 1, 19.58, 64.85, 16.15),
  cornice(-0.2, 1, 87.62, 139.75, 15.87),
];
for (const [x, y, z] of [[3.5, 101.9, 21.5], [4.4, 117.1, 21.45],
  [8.25, 78.5, 22.5], [14.9, 64.7, 27.2], [40.7, 125.4, 25.25], [48.3, 132.4, 22.45]]) {
  hallenNoord.push(box(x - 0.55, x + 0.55, y - 0.63, y + 0.63, BASE, z));
}

const mass = Manifold.union([plint, ...beursplein, ...goederenbeurs, ...damrak,
  ...hallenNoord, ...oudebrugsteeg]).intersect(footprint);
const solid = Manifold.union([mass, klokkentoren, ...damrakTorens, schoorsteen, beursstraatToren, ...cornices])
  .subtract(Manifold.union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Het beursgebouw moet één gesloten printbaar volume zijn");
}
const parts = [["building:Beursgebouw", solid]];

// STL en GLB volgens het formaat van generate-dam-monument.mjs.
function toStl(manifold, label) {
  const mesh = manifold.getMesh();
  const v = mesh.vertProperties;
  const tri = mesh.triVerts;
  const stride = mesh.numProp;
  const count = tri.length / 3;
  const buffer = Buffer.alloc(84 + count * 50);
  buffer.write(label.slice(0, 79), 0, 80, "ascii");
  buffer.writeUInt32LE(count, 80);
  let offset = 84;
  for (let t = 0; t < count; t++) {
    const p = [0, 1, 2].map((k) => {
      const i = tri[t * 3 + k] * stride;
      return [v[i] * mmPerMetre, v[i + 1] * mmPerMetre, v[i + 2] * mmPerMetre];
    });
    const u = p[1].map((c, i) => c - p[0][i]);
    const w = p[2].map((c, i) => c - p[0][i]);
    const n = [
      u[1] * w[2] - u[2] * w[1],
      u[2] * w[0] - u[0] * w[2],
      u[0] * w[1] - u[1] * w[0],
    ];
    const len = Math.hypot(...n) || 1;
    for (const value of [...n.map((c) => c / len), ...p[0], ...p[1], ...p[2]]) {
      buffer.writeFloatLE(value, offset);
      offset += 4;
    }
    buffer.writeUInt16LE(0, offset);
    offset += 2;
  }
  return { buffer, triangles: count };
}

// ---------- GLB-export (glTF 2.0, meters, Y omhoog) ----------
function toGlb(namedParts, generator) {
  const chunks = [];
  let byteLength = 0;
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const nodes = [];
  const pushView = (typedArray, target) => {
    const bytes = Buffer.from(
      typedArray.buffer,
      typedArray.byteOffset,
      typedArray.byteLength,
    );
    const padded = Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
    bufferViews.push({
      buffer: 0,
      byteOffset: byteLength,
      byteLength: bytes.length,
      target,
    });
    chunks.push(padded);
    byteLength += padded.length;
    return bufferViews.length - 1;
  };
  for (const [name, solid] of namedParts) {
    // Vertexnormalen met scherpe randen boven 40 graden; getMesh() levert ze
    // als properties 3..5, al meegedraaid met de toegepaste transformaties.
    const mesh = solid.calculateNormals(0, 40).getMesh();
    const stride = mesh.numProp;
    const count = mesh.vertProperties.length / stride;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < count; i++) {
      const v = mesh.vertProperties;
      // Z omhoog (model) naar Y omhoog (glTF): (x, y, z) -> (x, z, -y).
      const p = [v[i * stride], v[i * stride + 2], -v[i * stride + 1]];
      const n =
        stride >= 6
          ? [v[i * stride + 3], v[i * stride + 5], -v[i * stride + 4]]
          : [0, 1, 0];
      for (let a = 0; a < 3; a++) {
        positions[i * 3 + a] = p[a];
        normals[i * 3 + a] = n[a];
        min[a] = Math.min(min[a], p[a]);
        max[a] = Math.max(max[a], p[a]);
      }
    }
    const indices = Uint32Array.from(mesh.triVerts);
    const positionView = pushView(positions, 34962);
    const normalView = pushView(normals, 34962);
    const indexView = pushView(indices, 34963);
    accessors.push(
      { bufferView: positionView, componentType: 5126, count, type: "VEC3", min, max },
      { bufferView: normalView, componentType: 5126, count, type: "VEC3" },
      { bufferView: indexView, componentType: 5125, count: indices.length, type: "SCALAR" },
    );
    const base = accessors.length - 3;
    meshes.push({
      name,
      primitives: [
        { attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, mode: 4 },
      ],
    });
    nodes.push({ name, mesh: meshes.length - 1 });
  }
  const json = Buffer.from(
    JSON.stringify({
      asset: { version: "2.0", generator },
      scene: 0,
      scenes: [{ nodes: nodes.map((_, i) => i) }],
      nodes,
      meshes,
      buffers: [{ byteLength }],
      bufferViews,
      accessors,
    }),
  );
  const jsonPadded = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + jsonPadded.length + 8 + bin.length, 8);
  const chunkHeader = (length, type) => {
    const b = Buffer.alloc(8);
    b.writeUInt32LE(length, 0);
    b.writeUInt32LE(type, 4);
    return b;
  };
  return Buffer.concat([
    header,
    chunkHeader(jsonPadded.length, 0x4e4f534a),
    jsonPadded,
    chunkHeader(bin.length, 0x004e4942),
    bin,
  ]);
}

await mkdir(outDir, { recursive: true });
const printFile = `${SLUG}-1-${scale}.stl`;
const glbFile = `${SLUG}.glb`;
const { buffer, triangles } = toStl(solid.translate([0, 0, -BASE]), `NederPrint Beurs van Berlage 1:${scale} mm Z-up`);
const item = {
  name: "Beurs van Berlage",
  file: glbFile,
  unitsPerMetre: 1,
  className: "building",
  crs: "EPSG:28992",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundHeight: GROUND_NAP,
  groundSamplePoints: [[-3.5, 10], [-3.5, 69], [-3.5, 128], [18, -3]],
  replacesBuildings: [BAG_ID],
  description: "Oorsprong op pleinniveau op de hoek Damrak en Beursplein. +X wijst naar de Beursstraat, +Y langs het Damrak naar de Oudebrugsteeg.",
  printFiles: [printFile],
  realWorld: { damrakLengthM: 141.28, beurspleinWidthM: 36.62, clockTowerHeightM: 38.9 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/437",
    "https://bonas.nl/archiwijzer/gegevens.php?inr=0058.00053",
    "https://commons.wikimedia.org/wiki/Category:Beurs_van_Berlage",
    "https://www.amsterdamsights.com/attractions/beursvanberlage.html",
    "https://citiesnstories.com/berlage-visit/",
    "https://oudebinnenstad.nl/2021/04/02/och-arme-beursstraat/",
    "https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=Beursplein%201%20Amsterdam",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171966",
  ],
};

await Promise.all([
  writeFile(path.join(outDir, glbFile), toGlb(parts, `NederPrint generate-${SLUG}.mjs (manifold-3d)`)),
  writeFile(path.join(outDir, printFile), buffer),
  writeFile(path.join(outDir, `${SLUG}.json`), JSON.stringify(item, null, 2) + "\n"),
]);

const { min, max } = solid.boundingBox();
console.log(JSON.stringify({
  status: solid.status(),
  genus: solid.genus(),
  triangles,
  volumeCm3: solid.volume() * mmPerMetre ** 3 / 1000,
  sizeMm: max.map((value, i) => (value - min[i]) * mmPerMetre),
  outDir,
}, null, 2));
