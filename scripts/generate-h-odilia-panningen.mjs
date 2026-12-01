// Sint-Odiliakapel, Panningen. De rechthoekige wegkapel is opgebouwd
// uit een gemetseld volume met een zadeldak met donkere dakpannen, een blinde ingangsnis,
// een afzonderlijk halfrond bovenlicht en een betonnen luifel op consoles.
// BAG, AHN en 3D BAG (CC BY 4.0) bepalen de hoofdmaten. De foto's van
// Kerkgebouwen in Limburg bepalen het gevelreliëf.

import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "h-odilia-panningen";
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 ? (argv[i + 1] ?? fallback) : fallback;
};
const requestedScale = flag("--scale", undefined);
const scales = requestedScale === undefined ? [100, 1000] : [Number(requestedScale)];
if (scales.some(scale => !Number.isFinite(scale) || scale <= 0)) throw new Error("Ongeldige printschaal");
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);
const wasm = await Module();
wasm.setup();
const { Manifold, CrossSection } = wasm;


const BASE = -0.5;
const GROUND = 32.59;
const ORIGIN = [197163, 371589];
const ROTATION = 25.05 * Math.PI / 180;
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];

// +X loopt langs de nok vanaf het zuidwestelijke portaal naar de kopgevel.
const FRONT = -1.77;
const REAR = 1.375;
const EDGE_SOUTH = -1.625;
const EDGE_NORTH = 1.066;
const AXIS = (EDGE_SOUTH + EDGE_NORTH) / 2;
const RIDGE = 4.49;
const ROOF_SLOPE = 1.288;

const rectangle = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function prism(plan, lo, hi) {
  return Manifold.extrude(new CrossSection([plan]), hi - lo).translate([0, 0, lo]);
}
function belowPlane(solid, a, b, c) {
  const scale = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / scale, b / scale, -1 / scale], -c / scale);
}
function loft(lower, z0, upper, z1) {
  return Manifold.hull([
    ...lower.map(([x, y]) => [x, y, z0]),
    ...upper.map(([x, y]) => [x, y, z1]),
  ]);
}
const footprint = rectangle(FRONT, REAR, EDGE_SOUTH, EDGE_NORTH);
const leftRoof = belowPlane(prism(footprint, BASE, 5), 0, ROOF_SLOPE, RIDGE - ROOF_SLOPE * AXIS);
const chapel = belowPlane(leftRoof, 0, -ROOF_SLOPE, RIDGE + ROOF_SLOPE * AXIS);
const partsOfChapel = [
  chapel,
  prism(rectangle(FRONT - 0.045, REAR + 0.045, EDGE_SOUTH - 0.04, EDGE_NORTH + 0.04), BASE, 0.19),
  // De onderste trede van de ingang rust over haar volle breedte.
  prism(rectangle(FRONT - 0.25, FRONT + 0.04, AXIS - 0.63, AXIS + 0.63), BASE, 0.12),
];

// Het gootfries heeft een schuine onderkant. Het dak blijft één zadeldak;
// de gevelmotieven van individuele bakstenen blijven onder de printschaal.
for (const edge of [EDGE_SOUTH, EDGE_NORTH]) {
  const normal = Math.sign(edge - AXIS);
  const inward = edge - normal * 0.18;
  const outward = edge + normal * 0.085;
  partsOfChapel.push(loft(
    rectangle(FRONT + 0.035, REAR - 0.035, Math.min(inward, edge), Math.max(inward, edge)),
    2.56,
    rectangle(FRONT + 0.035, REAR - 0.035, Math.min(inward, outward), Math.max(inward, outward)),
    2.73,
  ));
}

// Doorlopende luifel boven de deur. De onderkant gaat geleidelijk van
// de gevel naar de voorrand. Zo steekt alleen een verticale frontband uit.
const canopyWidth = 0.92;
const canopyLip = rectangle(FRONT - 0.28, FRONT + 0.12, AXIS - canopyWidth, AXIS + canopyWidth);
partsOfChapel.push(
  loft(rectangle(FRONT + 0.015, FRONT + 0.20, AXIS - canopyWidth, AXIS + canopyWidth),
    1.83, canopyLip, 2.14),
  prism(canopyLip, 2.14, 2.24),
);

// Twee lokale consoles onder de luifel, steeds vast tegen de gevel.
// Bij de goot zijn de lichte eindstenen aan beide kopgevelhoeken aanwezig.
for (const sign of [-1, 1]) {
  const y = AXIS + sign * 0.73;
  partsOfChapel.push(loft(
    rectangle(FRONT + 0.025, FRONT + 0.13, y - 0.115, y + 0.115), 1.54,
    rectangle(FRONT - 0.22, FRONT + 0.09, y - 0.115, y + 0.115), 2.14,
  ));
  const cornerY = AXIS + sign * 1.18;
  partsOfChapel.push(loft(
    rectangle(FRONT + 0.015, FRONT + 0.20, cornerY - 0.15, cornerY + 0.15), 2.53,
    rectangle(FRONT - 0.075, FRONT + 0.18, cornerY - 0.15, cornerY + 0.15), 2.69,
  ), prism(
    rectangle(FRONT - 0.075, FRONT + 0.18, cornerY - 0.15, cornerY + 0.15),
    2.69, 2.78,
  ));
}

// De poort en het halfronde bovenlicht zijn blinde nissen met een
// achterwaarts afgeschuind plafond in plaats van een vrije overspanning.

function frontRecess(profile, depth, floor) {
  const overlap = 0.005;
  const bevel = 1.8;
  // Het gevelprofiel ligt in (y,z). De extrusie loopt in +X en schuift
  // elke millimeter verder de nis in ook 1,8 mm omlaag.
  return Manifold.extrude(new CrossSection([profile]), depth + overlap)
    .transform([
      0, 1, 0, 0,
      0, 0, 1, 0,
      1, 0, -bevel, 0,
      FRONT - overlap, AXIS, bevel * overlap, 1,
    ])
    .trimByPlane([0, 0, 1], floor);
}
const door = frontRecess(rectangle(-0.45, 0.45, 0.12, 2.11), 0.20, 0.13);

const fanlight = Array.from({ length: 17 }, (_, i) => {
  const angle = Math.PI * i / 16;
  return [0.52 * Math.cos(angle), 2.25 + 0.49 * Math.sin(angle)];
});
const window = frontRecess(fanlight, 0.15, 2.25);

const all = Manifold.union(partsOfChapel).subtract(Manifold.union([door, window])).simplify(0.001);
const components = all.decompose();
if (all.status() !== "NoError" || components.length !== 1 || all.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume zonder doorgaande openingen vormen.");
}
components.forEach((component) => component.delete());
const parts = [["building:kapel", all]];
const META = {
  name: "Sint-Odiliakapel",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundOffsetMetres: 0,
  groundSamplePoints: [[-2.85, -0.1], [2.4, -0.5], [0.1, 2.08], [0.4, -2.35]],
  replacesBuildings: ["1894100000281186"],
  description: "Rechthoekige wegkapel met een zadeldak met donkere dakpannen, halfrond bovenlicht en een betonnen luifel bij de zuidwestelijke ingang.",
  realWorld: { groundNapM: GROUND, footprintLengthM: REAR - FRONT, footprintWidthM: EDGE_NORTH - EDGE_SOUTH, roofRidgeM: RIDGE },
  sources: [
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1894100000281186",
    "https://www.kerkgebouwen-in-limburg.nl/kerken/panningen/odiliakapel-panningen",
    "https://opgoeiegrond.nl/locaties",
    "https://berrynales.blogspot.com/2026/09/nog-even-weg-voor-de-slachting-12-af-en.html",
    "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=51.33204%2C5.99226&heading=195&pitch=7",
    "https://commons.wikimedia.org/wiki/Category:Sint-Odiliakapel_(Panningen)",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
  ],
};


// ---------- STL-export ----------
function toStl(manifold, label, mmPerMetre) {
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

const printSolid = all.translate([0, 0, -BASE]);
const pbb = printSolid.boundingBox();
const printFiles = [];
report.stl = [];
for (const scale of scales) {
  const file = SLUG + "-1-" + scale + ".stl";
  const stlFile = path.join(outDir, file);
  const mmPerMetre = 1000 / scale;
  const { buffer, triangles } = toStl(printSolid, "NederPrint " + META.name + " 1:" + scale + " mm Z-up", mmPerMetre);
  await writeFile(stlFile, buffer);
  printFiles.push(file);
  report.stl.push({
    scale,
    file: stlFile,
    status: printSolid.status(),
    genus: printSolid.genus(),
    triangles,
    volumeCm3: +((printSolid.volume() * mmPerMetre ** 3) / 1000).toFixed(3),
    sizeMm: pbb.max.map((value, axis) => +((value - pbb.min[axis]) * mmPerMetre).toFixed(2)),
  });
}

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
