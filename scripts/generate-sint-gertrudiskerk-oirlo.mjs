// Sint-Gertrudiskerk, Oirlo. Meters in een stelsel langs de nok. BAG-plan,
// AHN 0,5 m en 3D BAG (CC BY 4.0) bepalen de hoofdmaten. De foto's van
// de Rijksdienst voor het Cultureel Erfgoed en Kerkgebouwen in Limburg
// geven de geleding van de toren, geveltraveeën, steunberen en dakdetails.
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-gertrudiskerk-oirlo";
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
const GROUND = 23.99;
const ORIGIN = [200098, 391521];
const ROTATION = 12.96 * Math.PI / 180;
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const NAVERIDGE = 19.69;
const NAVECENTRE = -1.35;
const NAVE_SOUTH = -7.07;
const NAVE_NORTH = 4.42;
const CHOIRRIDGE = 17.56;
const TOWER = { x: -15.21, y: 0.81, foot: 3.81, shoulder: 26.18, tip: 40.2 };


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

const partsOfChurch = [
  // Het midden en de hoge noordbeuk verschuiven ten opzichte van het koor.
  gableX(-13.04, 9.66, NAVE_SOUTH, NAVE_NORTH, NAVECENTRE, NAVERIDGE, 1.19),
  roofed(rectangle(-15.43, 9.05, -9.61, -6.89), [0, 0.73, 3.81 + 0.73 * 9.61]),
  roofed(rectangle(-15.43, 9.67, 4.2, 10.16), [0, -0.667, 7.40 + 0.667 * 10.16]),
  gableX(8.97, 15.73, -11.60, -5.81, -9.40, 6.26, 0.83),
  roofed(rectangle(8.91, 13.35, -5.90, -3.08), [0, -0.21, 4.65 - 0.21 * 5.90]),
];

// Het middeleeuwse koor en de gemeten dakvlakken. De nok komt uit op het
// oostelijke dakschild. De twee schuine buitenmuren hebben eigen vlakken.
const choirPlan = [[8.9, -3.17], [16.44, -3.17], [19.43, -0.78],
  [19.53, 1.85], [16.82, 4.35], [8.9, 4.35]];
partsOfChurch.push(roofed(
  choirPlan,
  [0, 1.75, CHOIRRIDGE],
  [0, -1.60, CHOIRRIDGE],
  hip(choirPlan[1], choirPlan[2], 10.62, 1.78),
  hip(choirPlan[2], choirPlan[3], 10.76, 2.61),
  hip(choirPlan[3], choirPlan[4], 10.57, 2.08),
));

// De westtoren op het BAG-vierkant. Rechte geledingen houden de muur vlak;
// de twee kroonlijsten krijgen schuine onderkanten en de spits heeft een
// ingesnoerde voet die van het vierkant in acht dakvlakken overgaat.
const { x: tx, y: ty, foot, shoulder, tip: peak } = TOWER;
const towerFoot = square(tx, ty, foot);
partsOfChurch.push(prism(towerFoot, BASE, shoulder + 0.02));
for (const z of [14.10, 25.72]) {
  const crown = square(tx, ty, foot + 0.22);
  partsOfChurch.push(loft(square(tx, ty, foot - 0.04), z - 0.31, crown, z), prism(crown, z - 0.02, z + 0.15));
}
const upperFoot = octagon(tx, ty, 2.64);
const upperSpireZ = 28.30;
partsOfChurch.push(
  loft(towerFoot, shoulder, upperFoot, upperSpireZ + 0.018),
  loft(upperFoot, upperSpireZ, octagon(tx, ty, 0.455), peak),
);

// De zuidelijke traptoren heeft een afgeschuinde hoek en twee afgesneden
// hoeken aan het zadeldak. De noordwestelijke kapel heeft een eigen tentdak.
const stair = [[-15.44, -7.09], [-12.87, -7.09], [-11.31, -5.66],
  [-11.31, -2.91], [-15.44, -2.91]];
partsOfChurch.push(roofed(stair, ...ridgeAlongX(-4.83, 19.39, 1.51),
  [-1.34, 0, 19.39 - 1.34 * 12.65], [1.32, 0, 19.39 + 1.32 * 14.35]));
const chapel = { x: -13.6, y: 9.81, eave: 7.70, tip: 11.64 };
const chapelPlan = square(chapel.x, chapel.y, 2.30);
partsOfChurch.push(prism(chapelPlan, BASE, chapel.eave + 0.02),
  loft(chapelPlan, chapel.eave, square(chapel.x, chapel.y, 0.46), chapel.tip));

// De angelusklokkenmuur met tentdak boven de oostelijke schipgevel.
partsOfChurch.push(
  box(8.56, 9.68, NAVECENTRE - 1.28, NAVECENTRE + 1.28, 17.1, 21.56),
  loft(rectangle(8.56, 9.68, NAVECENTRE - 1.28, NAVECENTRE + 1.28), 21.54,
    [[9.18, NAVECENTRE]], 22.50),
);

// Eikenhouten luikjes onder ieder dakkapelletje. Alle kappen lopen het
// hoofdvlak in. De rechte gemetselde schoorsteen staat zuidelijk op het dak.
const windows = [];
for (const u of [-4.65, 2.03]) {
  partsOfChurch.push(
    gableY(u - 0.65, u + 0.65, -6.02, -4.18, u, 15.65, 0.9),
    gableY(u - 0.65, u + 0.65, 1.75, 3.53, u, 15.65, 0.9),
  );
  windows.push(
    lancet(u, -6.02, -90, 0.92, 14.30, 14.81, 0.30),
    lancet(u, 3.53, 90, 0.92, 14.23, 14.78, 0.30),
  );
}
partsOfChurch.push(box(-8.63, -7.63, -3.58, -2.64, 14.8, 20.48));

function buttress(x, y, angle, width, reach, height) {
  return roofed(rectangle(-0.15, reach, -width / 2, width / 2),
    [-0.60, 0, height]).rotate([0, 0, angle]).translate([x, y, 0]);
}
for (const u of [-4.62, 2.12, 9.32]) {
  partsOfChurch.push(
    buttress(u, NAVE_SOUTH, -90, 0.94, 1.35, 10.50),
    buttress(u, 10.16, 90, 0.94, 0.84, 6.93),
  );
}
for (const [x, y, angle, reach, z] of [
  [9.47, 4.35, 90, 1.18, 9.78], [13.41, 4.35, 90, 1.35, 9.78],
  [17.02, 4.14, 63, 1.30, 9.78], [19.46, 1.76, 23, 1.18, 9.83],
  [19.41, -0.62, -45, 1.36, 9.83], [16.95, -2.91, -49, 1.27, 9.78],
  [13.42, -3.16, -90, 1.29, 9.70],
]) partsOfChurch.push(buttress(x, y, angle, 0.94, reach, z));

// Vensters als blinde nissen. De biforen van Kayser blijven als twee
// segmentbogige banen leesbaar zonder losse prefabkozijnen.
const window = (x, y, a, w, low, high, rise = 0.26) => lancet(x, y, a, w, low, high - rise, rise);
for (const centre of [-8.0, -1.26, 5.62]) {
  for (const d of [-0.69, 0.69]) {
    windows.push(window(centre + d, NAVE_SOUTH, -90, 1.02, 7.0, 10.54));
    windows.push(window(centre + d, 10.16, 90, 1.02, 2.35, 5.68));
  }
}
for (const u of [-9.48, -5.54, -1.58, 2.35, 6.3]) {
  windows.push(window(u, -9.61, -90, 0.94, 1.48, 2.77, 0.21));
}
windows.push(
  window(-12.97, -9.61, -90, 1.26, 0.05, 2.88, 0.26),
  window(8.03, -9.61, -90, 1.16, 0.06, 2.88, 0.26),
  window(-19.02, ty, 180, 2.30, 0.08, 3.28, 0.34),
  lancet(-19.02, ty, 180, 1.12, 4.09, 5.24),
  lancet(-15.43, 6.54, 180, 1.12, 0.14, 2.56),
);
for (const [x, y, angle] of [[-15.90, chapel.y, 180], [chapel.x, 12.11, 90]]) {
  windows.push(cutInWall(rectangle(-0.49, 0.49, 2.43, 5.34), x, y, angle));
  windows.push(cutInWall(ring(0, 5.29, 0.66, 28), x, y, angle));
}
windows.push(cutInWall([[-0.55, 19.93], [0.55, 19.93], [0.55, 20.86],
  [0, 21.24], [-0.55, 20.86]], 9.68, NAVECENTRE, 0, 0.19));
for (const u of [10.26, 12.34, 14.42]) windows.push(window(u, -11.60, -90, 0.97, 1.44, 3.44, 0.24));
for (const v of [-10.05, -8.13]) windows.push(window(15.73, v, 0, 0.98, 1.44, 3.44, 0.24));

for (const [x, y, angle, width] of [
  [11.50, 4.35, 90, 1.66], [15.26, 4.35, 90, 1.66],
  [18.07, 3.20, 51, 1.61], [19.50, 0.57, -2, 1.62], [17.95, -1.96, -51, 1.57],
]) windows.push(lancet(x, y, angle, width, 2.68, 8.53, 1.16));

for (const angle of [90, 180, 270]) {
  const normal = angle * Math.PI / 180;
  for (const lateral of [-1.69, 0, 1.69]) {
    windows.push(window(
      tx + foot * Math.cos(normal) - lateral * Math.sin(normal),
      ty + foot * Math.sin(normal) + lateral * Math.cos(normal),
      angle, 0.94, 15.10, 24.62, 0.16,
    ));
  }
}

// Drie ronde wijzerplaten op de zuid-, west- en noordhelling van de hoofdspits.
const clockZ = 29.10;
const taper = (2.64 - 0.455) / (peak - upperSpireZ);
const clockFace = 2.64 - taper * (clockZ - upperSpireZ);
for (const angle of [-90, 90, 180]) {
  const r = angle * Math.PI / 180;
  windows.push(cutInWall(ring(0, 0, 0.72, 32), 0, 0, 0, 0.18)
    .rotate([0, -Math.atan(taper) * 180 / Math.PI, angle])
    .translate([tx + clockFace * Math.cos(r), ty + clockFace * Math.sin(r), clockZ]));
}

const all = Manifold.union(partsOfChurch).subtract(Manifold.union(windows)).simplify(0.001);
const components = all.decompose();
if (all.status() !== "NoError" || components.length !== 1 || all.genus() !== 0) {
  throw new Error("Oirlo moet één gesloten volume zonder doorgaande openingen vormen.");
}
components.forEach(piece => piece.delete());
const parts = [["building:kerk", all]];
const META = {
  name: "Sint-Gertrudiskerk",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundOffsetMetres: 0,
  groundSamplePoints: [[0, -14], [0, 14], [22, 3], [-23, 2]],
  replacesBuildings: ["0984100000407908"],
  description: "Asymmetrische basiliek met laatgotisch koor, hoge noordelijke en lage zuidelijke zijbeuk, westtoren met naaldspits, doopkapel en sacristie.",
  realWorld: { groundNapM: GROUND, naveRidgeM: NAVERIDGE, choirRidgeM: CHOIRRIDGE },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/37225",
    "https://www.kerkgebouwen-in-limburg.nl/kerken/oirlo/gertrudis",
    "https://commons.wikimedia.org/wiki/Category:Gertrudiskerk_(Oirlo)",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000407908",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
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
