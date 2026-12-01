// Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk, Ospel. Maten in een
// gebouwstelsel langs de nok. BAG-plan, AHN en 3D BAG (CC BY 4.0) geven de
// hoofdvorm; het Rijksmonumentenregister en foto's van de huidige kerk geven
// de vier torengeledingen, geveltraveeën, traptoren en hoekspitsen.

import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "onze-lieve-vrouw-onbevlekt-ontvangenkerk-ospel";
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 ? (argv[i + 1] ?? fallback) : fallback;
};
const scale = Number(flag("--scale", "1000"));
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
const mmPerMetre = 1000 / scale;
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);
const wasm = await Module();
wasm.setup();
const { Manifold, CrossSection } = wasm;

const BASE = -0.5;
const GROUND = 31.8;
const ORIGIN = [182698, 367724];
const ROTATION = 8.72 * Math.PI / 180;
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const NAVECENTRE = -1.31;
const NAVERIDGE = 18.34;
const CHOIRRIDGE = 18.38;
const TOWER = { x: -19.23, y: -1.31, shoulder: 26.76, tip: 47.34 };

const rectangle = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const box = (x0, x1, y0, y1, lo, hi) =>
  Manifold.cube([x1 - x0, y1 - y0, hi - lo]).translate([x0, y0, lo]);
const prism = (ring, lo, hi) =>
  Manifold.extrude(new CrossSection([ring]), hi - lo).translate([0, 0, lo]);

// Knip het prisma onder één of meer vlakken z = a x + b y + c.
function roofed(ring, ...planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }, prism(ring, BASE, 45));
}
const ridgeAlongX = (y, z, t) => [[0, t, z - t * y], [0, -t, z + t * y]];
const ridgeAlongY = (x, z, t) => [[t, 0, z - t * x], [-t, 0, z + t * x]];
const gableX = (x0, x1, y0, y1, ridge, z, slope) =>
  roofed(rectangle(x0, x1, y0, y1), ...ridgeAlongX(ridge, z, slope));
const gableY = (x0, x1, y0, y1, ridge, z, slope) =>
  roofed(rectangle(x0, x1, y0, y1), ...ridgeAlongY(ridge, z, slope));

function ring(x, y, radius, sides, rotation = 0) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = rotation + i * 2 * Math.PI / sides;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
}
function loft(lower, z0, upper, z1) {
  return Manifold.hull([
    ...lower.map(([x, y]) => [x, y, z0]),
    ...upper.map(([x, y]) => [x, y, z1]),
  ]);
}
function cutInWall(profile, x, y, angle, depth = 0.36) {
  return Manifold.extrude(new CrossSection([profile]), depth + 0.5)
    .rotate([90, 0, 90])
    .translate([-depth, 0, 0])
    .rotate([0, 0, angle])
    .translate([x, y, 0]);
}
function lancet(x, y, angle, width, bottom, spring, tipHeight = 0.78 * width) {
  const half = width / 2;
  return cutInWall([[-half, bottom], [half, bottom], [half, spring],
    [0, spring + tipHeight], [-half, spring]], x, y, angle);
}

// Vlak vanaf een muursegment, oplopend naar binnen. Voor het schilddak
// van het driezijdig gesloten koor.
function hip(p, q, eave, slope) {
  const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const a = -(q[1] - p[1]) * slope / length;
  const b = (q[0] - p[0]) * slope / length;
  return [a, b, eave - a * p[0] - b * p[1]];
}

function square(cx, cy, halfWidth) {
  return rectangle(cx - halfWidth, cx + halfWidth, cy - halfWidth, cy + halfWidth);
}
function octagon(cx, cy, apothem) {
  return ring(cx, cy, apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
}


function hipWing(x0, x1, y0, y1, peakX, peakY, ridge, eave) {
  return roofed(rectangle(x0, x1, y0, y1),
    hip([x0, y0], [x1, y0], eave, (ridge - eave) / (peakY - y0)),
    hip([x1, y0], [x1, y1], eave, (ridge - eave) / (x1 - peakX)),
    hip([x1, y1], [x0, y1], eave, (ridge - eave) / (y1 - peakY)),
    hip([x0, y1], [x0, y0], eave, (ridge - eave) / (peakX - x0)));
}

function archProfile(width, bottom, spring, rise) {
  const half = width / 2;
  const points = [[-half, bottom], [half, bottom], [half, spring]];
  for (let i = 1; i <= 12; i++) {
    const theta = i * Math.PI / 12;
    points.push([half * Math.cos(theta), spring + rise * Math.sin(theta)]);
  }
  return points;
}

const partsOfChurch = [
  // Het middenschip met lichtbeuk en de twee lage zijbeuken.
  gableX(-15.27, 5.53, -5.57, 2.95, NAVECENTRE, NAVERIDGE, 1.31),
  roofed(rectangle(-19.75, 1.25, -10.24, -4.98), [0, 0.562, 12.095]),
  roofed(rectangle(-19.75, 1.22, 2.49, 7.59), [0, -0.566, 10.624]),
  // Hoge oorspronkelijke transeptkappen met topgevels en de verlengingen
  // van 1962–1963, herkenbaar aan hun lagere vierzijdige schilddaken.
  gableY(1.08, 9.69, -9.90, 7.42, 5.39, 18.44, 1.34),
  hipWing(1.09, 9.71, -18.22, -9.83, 5.47, -14.13, 10.62, 6.50),
  hipWing(1.02, 9.66, 7.39, 15.62, 5.41, 11.48, 10.65, 6.43),
  box(-0.49, 1.17, -16.26, -9.92, BASE, 3.23),
  box(-0.58, 1.1, 7.48, 13.70, BASE, 3.25),
];

// Driezijdig koor, met onafhankelijke afsluitvlakken van het dak.
const endOfChoir = [[9.54, -5.51], [16.07, -5.45], [18.12, -3.31],
  [18.38, 0.41], [16.01, 2.86], [9.56, 2.94]];
partsOfChurch.push(
  roofed(endOfChoir,
    ...ridgeAlongX(-1.30, CHOIRRIDGE, 1.31),
    [-0.918, 0.879, 32.452],
    [-1.29, 0.083, 36.559],
    [-0.923, -0.903, 30.208]),
  // Rechthoekige koorzijkapellen en de twee lagere zadeldaken aan het kerkhof.
  roofed(rectangle(9.58, 16.61, -9.60, -4.98), [0.006, 0.584, 12.145]),
  roofed(rectangle(9.54, 16.62, 2.46, 7.75), [0.007, -0.591, 10.721]),
  gableX(16.08, 21.33, -10.35, -4.66, -7.61, 6.60, 1.06),
  gableX(16.08, 21.20, 2.06, 7.77, 5.06, 6.60, 1.07),
  roofed(rectangle(16.55, 21.25, -4.74, 2.11), [0.037, -0.005, 2.698]),
);

// Vier geledingen van de herbouwde westtoren. De afgeschuinde onderkant
// draagt elke uitstekende lijst zonder horizontale overhang.
const { x: tx, y: ty, shoulder, tip } = TOWER;
const courses = [
  { half: 4.57, z: 6.35 },
  { half: 4.47, z: 12.85 },
  { half: 4.39, z: 18.74 },
  { half: 4.28, z: shoulder },
];
let courseBase = BASE;
for (const { half, z } of courses) {
  const crown = square(tx, ty, half + 0.21);
  partsOfChurch.push(prism(square(tx, ty, half), courseBase, z + 0.08),
    loft(square(tx, ty, half - 0.02), z - 0.31, crown, z),
    prism(crown, z - 0.025, z + 0.13));
  courseBase = z - 0.1;
}

// Achtkante leien hoofdspits met vier hoekspitsen uit hetzelfde dakvlak.
// De fijne metalen bekroning is te smal voor 1:1000.
partsOfChurch.push(
  loft(square(tx, ty, 4.47), shoulder, octagon(-19.1, -1.25, 3.42), shoulder + 1.69),
  loft(octagon(-19.1, -1.25, 3.42), shoulder + 1.67,
    [[-19.10, -1.25]], tip),
);
for (const dx of [-3.34, 3.34]) {
  for (const dy of [-3.34, 3.34]) {
    const x = tx + dx, y = ty + dy;
    const capX = x - Math.sign(dx) * 0.18;
    const capY = y - Math.sign(dy) * 0.18;
    const cap = square(capX, capY, 0.46);
    partsOfChurch.push(loft(square(x, y, 0.98), shoulder + 0.02, cap, 32.47),
      loft(cap, 32.45, [[capX, capY]], 34.18));
  }
}

// Veelzijdige traptoren aan de zuidmuur. Smalle sierlijst en eigen leien spits.
const stairX = -19.34, stairY = -5.87;
const stairPlan = [[-20.83, -5.12], [-20.72, -6.45], [-19.90, -7.27],
  [-18.78, -7.27], [-17.96, -6.45], [-17.97, -5.12]];
partsOfChurch.push(prism(stairPlan, BASE, 21.53),
  loft(stairPlan, 21.48, octagon(stairX, stairY - 0.13, 0.46), 27.17));

// De gemetselde lisenen tussen de vensters, met schuine bovenzijde.
function pilaster(x, y, angle, width, reach, height) {
  const planeSlope = 1.28;
  partsOfChurch.push(roofed(rectangle(-0.28, reach, -width / 2, width / 2),
    [-planeSlope, 0, height + planeSlope * reach])
    .rotate([0, 0, angle]).translate([x, y, 0]));
}
for (const u of [-18.77, -14.45, -9.91, -5.39, -0.91]) {
  pilaster(u, -10.21, -90, 0.93, 0.37, 5.61);
  pilaster(u, 7.55, 90, 0.93, 0.37, 5.61);
}
for (const [x, y, face] of [[15.96, -5.45, -65], [18.12, -3.29, -26],
  [18.37, 0.38, 22], [15.99, 2.85, 68]]) {
  pilaster(x - 0.08, y, face, 0.95, 0.38, 10.40);
}

// Dichte toegangstreden aan de noord- en westzijde.
partsOfChurch.push(
  box(-24.13, -23.64, -3.03, 0.42, BASE, 0.15),
  box(-23.90, -23.65, -3.03, 0.42, 0.12, 0.28),
  box(-0.65, 1.13, 13.59, 14.12, BASE, 0.13),
);

const niches = [];
function arch(x, y, angle, width, bottom, spring, rise, depth = 0.34) {
  niches.push(cutInWall(archProfile(width, bottom, spring, rise), x, y, angle, depth));
}
function rose(x, y, angle, z, radius, depth = 0.31) {
  niches.push(cutInWall(ring(0, z, radius, 32), x, y, angle, depth));
}

// Blinde spaarbogen met drie vensterbanen in de zijbeuken en lichtbeuken.
for (const u of [-16.59, -12.17, -7.65, -3.15]) {
  for (const [wall, angle] of [[-10.24, -90], [7.59, 90]]) {
    arch(u, wall, angle, 3.76, 1.88, 4.04, 1.38, 0.14);
    for (const du of [-1.12, 0, 1.12]) {
      arch(u + du, wall, angle, 0.87, 2.31, 4.03 + (du === 0 ? 0.34 : 0), 0.48);
    }
  }
}
for (const u of [-12.24, -7.65, -3.16]) {
  arch(u, -5.57, -90, 1.55, 9.14, 11.61, 0.71);
  arch(u, 2.95, 90, 1.55, 9.14, 11.61, 0.71);
}

// Oorspronkelijke transeptgevels boven de lage daken, met grote rozen.
// Vensters aan de uitbouwen en de afzonderlijke toespringende ingangen.
for (const [y, a] of [[-9.90, -90], [7.42, 90]]) {
  rose(5.39, y, a, 12.39, 1.78);
  for (const u of [3.69, 7.09]) rose(u, y, a, 14.91, 0.48, 0.24);
  rose(5.39, y, a, 16.67, 0.47, 0.24);
  for (const u of [4.88, 5.9]) arch(u, y, a, 0.56, 14.30, 15.68, 0.28, 0.24);
}
for (const [y, a] of [[-18.22, -90], [15.62, 90]]) {
  for (const u of [2.95, 5.37, 7.77]) arch(u, y, a, 1.15, 2.45, 4.35, 0.63);
}
for (const y of [-16.37, -14.18, -12.06, 9.52, 11.66, 13.76]) {
  arch(9.68, y, 0, 1.14, 2.49, 4.33, 0.6);
}
arch(-0.58, 11.65, 180, 1.13, 0.16, 2.19, 0.28);
arch(-0.49, -14.26, 180, 1.13, 0.16, 2.19, 0.28);

// Slanke koorvensters, de lagere brede zijvensters en het achterportaal.
for (const [x, y, angle] of [[12.18, -5.49, -90], [14.68, -5.46, -90],
  [17.12, -4.35, -48], [18.25, -1.43, -4], [17.18, 1.65, 46],
  [14.98, 2.87, 90], [12.55, 2.91, 90]]) {
  arch(x, y, angle, 1.51, 5.98, 10.61, 0.92);
}
for (const x of [11.76, 14.47]) {
  arch(x, -9.60, -90, 1.17, 1.96, 4.36, 0.57);
  arch(x, 7.75, 90, 1.17, 1.96, 4.36, 0.57);
}
for (const [x, y] of [[21.33, -7.61], [21.20, 5.06]]) {
  for (const dy of [-0.59, 0.59]) arch(x, y + dy, 0, 0.85, 1.41, 3.12, 0.43);
}
arch(21.25, -1.23, 0, 1.38, 0.10, 2.38, 0.44);

// Portaal, roos en lancettrits in de lagere westtorengeledingen.
const west = tx - courses[0].half;
niches.push(lancet(west, ty, 180, 3.07, 0.21, 3.37, 1.24));
rose(tx - courses[1].half, ty, 180, 10.02, 1.52, 0.33);
for (const dy of [-1.22, 0, 1.22]) {
  arch(tx - courses[2].half, ty + dy, 180, 0.95, 13.63, 16.53, 0.55);
}
for (const u of [-17.11, -1.91]) {
  arch(u, -10.24, -90, 0.90, 1.45, 2.39, 0.56);
}

// Vier zijden van de belkamer. De traptoren neemt de zuidelijke middenbaan in.
function onTowerWall(angle, cross, draw) {
  const a = angle * Math.PI / 180, half = courses[3].half;
  draw(tx + half * Math.cos(a) - cross * Math.sin(a),
    ty + half * Math.sin(a) + cross * Math.cos(a), angle);
}
for (const angle of [0, 90, 180, 270]) {
  for (const cross of [-2.49, 2.49]) {
    onTowerWall(angle, cross, (x, y, a) => arch(x, y, a, 1.04, 19.17, 24.91, 0.58));
  }
  if (angle !== 270) {
    for (const cross of [-0.64, 0.64]) {
      onTowerWall(angle, cross, (x, y, a) => arch(x, y, a, 0.98, 19.17, 22.52, 0.54));
    }
    onTowerWall(angle, 0, (x, y, a) => rose(x, y, a, 24.32, 0.98, 0.22));
  }
}
for (const height of [8.9, 14.40, 18.38]) {
  arch(stairX, -7.27, -90, 0.76, height, height + 1.04, 0.32, 0.26);
}

const all = Manifold.union(partsOfChurch).subtract(Manifold.union(niches)).simplify(0.001);
const components = all.decompose();
if (all.status() !== "NoError" || components.length !== 1 || all.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder doorgaande openingen vormen.");
}
components.forEach((component) => component.delete());
const parts = [["building:kerk", all]];
const META = {
  name: "Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundOffsetMetres: 0,
  groundSamplePoints: [[-26, 2], [-24, -8], [19, -13], [22.5, 5]],
  replacesBuildings: ["0946100000212534"],
  description: "Driebeukige Cuypersbasiliek met driezijdig koor, verlengde transeptarmen, vierledige westtoren, traptoren en leien naaldspits met vier hoekspitsen.",
  realWorld: { groundNapM: GROUND, naveRidgeM: NAVERIDGE, choirRidgeM: CHOIRRIDGE, spireEaveM: TOWER.shoulder },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/30320",
    "https://parochieospel.nl/historie/",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000212534",
    "https://www.kerkgebouwen-in-limburg.nl/kerken/ospel/ol-vrouw-onbevlekt-ontvangen",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
  ],
};


// ---------- STL-export ----------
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
  const gltfNodes = [];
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
    gltfNodes.push({ name, mesh: meshes.length - 1 });
  }
  const json = Buffer.from(
    JSON.stringify({
      asset: { version: "2.0", generator },
      scene: 0,
      scenes: [{ nodes: gltfNodes.map((_, i) => i) }],
      nodes: gltfNodes,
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
const report = {};
for (const [name, solid] of parts) {
  const bb = solid.boundingBox();
  report[name] = {
    status: solid.status(),
    genus: solid.genus(),
    triangles: solid.numTri(),
    volumeM3: +solid.volume().toFixed(1),
    sizeM: [0, 1, 2].map((i) => +(bb.max[i] - bb.min[i]).toFixed(2)),
    xRange: [+bb.min[0].toFixed(2), +bb.max[0].toFixed(2)],
    yRange: [+bb.min[1].toFixed(2), +bb.max[1].toFixed(2)],
    zRange: [+bb.min[2].toFixed(2), +bb.max[2].toFixed(2)],
  };
}
const glbFile = path.join(outDir, `${SLUG}.glb`);
await writeFile(glbFile, toGlb(parts, `NederPrint generate-${SLUG}.mjs (manifold-3d)`));
report.glb = { file: glbFile, parts: parts.map(([name]) => name) };

const stlFile = path.join(outDir, `${SLUG}-1-${scale}.stl`);
const printSolid = all.translate([0, 0, -BASE]);
const { buffer, triangles } = toStl(printSolid, `NederPrint ${META.name} 1:${scale} mm Z-up`);
await writeFile(stlFile, buffer);
const pbb = printSolid.boundingBox();
report.stl = {
  file: stlFile,
  status: printSolid.status(),
  genus: printSolid.genus(),
  triangles,
  volumeCm3: +((printSolid.volume() * mmPerMetre ** 3) / 1000).toFixed(2),
  sizeMm: [0, 1, 2].map((i) => +((pbb.max[i] - pbb.min[i]) * mmPerMetre).toFixed(1)),
};
const printFiles = [`${SLUG}-1-${scale}.stl`];
const abb = all.boundingBox();
await writeFile(
  path.join(outDir, `${SLUG}.json`),
  JSON.stringify(
    {
      name: META.name,
      file: `${SLUG}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: META.origin,
      xAxis: META.xAxis,
      groundOffsetMetres: META.groundOffsetMetres ?? 0,
      ...(META.groundSamplePoints ? { groundSamplePoints: META.groundSamplePoints } : {}),
      ...(META.replacesBuildings?.length ? { replacesBuildings: META.replacesBuildings.map((id) => `NL.IMBAG.Pand.${id}`) } : {}),
      description: META.description,
      printFiles,
      realWorld: {
        lengthM: +(abb.max[0] - abb.min[0]).toFixed(2),
        widthM: +(abb.max[1] - abb.min[1]).toFixed(2),
        highestPointM: +abb.max[2].toFixed(2),
        ...META.realWorld,
      },
      sources: META.sources,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(report, null, 2));
