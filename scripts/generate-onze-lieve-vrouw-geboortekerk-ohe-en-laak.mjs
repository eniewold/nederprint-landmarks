// Onze Lieve Vrouw Geboortekerk, Ohé en Laak (A.C. Bolsius, 1867).
// Maten in meters, in een stelsel langs de nok. Contouren uit PDOK BAG,
// dakvlakken uit 3D BAG (CC BY 4.0) en getoetst aan PDOK AHN en luchtfoto.
// Gevelverdeling en vorm van de spits, kapellen en traptorens uit het
// Rijksmonumentenregister (522190) en foto's. Alle bouwdelen zijn volumina.
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "onze-lieve-vrouw-geboortekerk-ohe-en-laak";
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
const GROUND = 25.92;
const W = 0.62; // hartlijn middenbeuk en koor
const NAVE_HALF_WIDTH = 4.35; // AHN-dwarsprofielen en PDOK-tegel langs het rechte schip
const ROTATION = -29.14 * Math.PI / 180; // gemiddelde richting van de nokvlakken
const ORIGIN = [186298, 347113];
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const TOWER = { x: 3.2, y: W, apothem: 3.95, shoulder: 17.45, point: 30.15 };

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
const circle = (x, y, r) => ring(x, y, r, 40);
const octagon = (x, y, a) => ring(x, y, a / Math.cos(Math.PI / 8), 8, Math.PI / 8);

function turret(x, y, r, eave, peak) {
  const plan = circle(x, y, r);
  return [
    prism(plan, BASE, eave + 0.02),
    loft(plan, eave, [[x, y]], peak),
  ];
}

// Schip, dwarsarmen en rechte koortravee. De hoofdkappen lopen door tot
// in de kruising. De zijbeuken hebben elk een enkel lessenaarsvlak.
const partsOfChurch = [
  gableX(-16.65, 7.6, W - NAVE_HALF_WIDTH, W + NAVE_HALF_WIDTH, W, 14.81, 0.866),
  gableY(-1.06, 7.48, -7.43, 8.53, 3.34, 14.86, 0.888),
  gableX(6.91, 12.35, -3.87, 4.71, W, 14.86, 0.888),
  roofed(rectangle(-16.59, -0.78, -7.09, -3.02), [0, 0.587, 5.72 + 0.587 * 7.09]),
  roofed(rectangle(-16.59, -0.78, 4.52, 8.43), [0, -0.587, 5.73 + 0.587 * 8.43]),
  roofed(rectangle(7.43, 12.15, 4.5, 8.37), [0, -0.582, 5.67 + 0.582 * 8.37]),
];

// Halfronde apsis met halfronde kegel. Het kleine verschil tussen de halve
// breedte en de uitstulping van de BAG-contour volgt uit de elliptische voet.
const apsePlan = Array.from({ length: 33 }, (_, i) => {
  const t = -Math.PI / 2 + i * Math.PI / 32;
  return [12.26 + 2.95 * Math.cos(t), 0.69 + 3.2 * Math.sin(t)];
});
partsOfChurch.push(
  prism(apsePlan, BASE, 11.19),
  loft(apsePlan, 11.17, [[12.26, 0.69]], 14.02),
);

// Westgevel: twee kapellen en terugliggend portaal. Het oksaaltorentje
// vloeit in de kapel aan de zuidkant. De treden delen het grondvlak.
partsOfChurch.push(
  gableX(-20.15, -16.06, -6.94, -1.08, -3.94, 7.10, 0.84),
  gableX(-20.14, -16.05, 2.62, 8.43, 5.52, 6.96, 0.86),
  gableX(-19.56, -16.05, -1.15, 2.66, 0.75, 6.72, 0.95),
  box(-20.39, -19.48, -0.51, 2.03, BASE, 0.16),
  box(-20.04, -19.42, -0.51, 2.03, BASE, 0.31),
  ...turret(-17.82, -1.35, 0.86, 7.73, 9.91),
);

// Zuidelijke sacristie, het gangetje naar de pastorie en het lage achterdeel.
// De pastorie is een zelfstandig BAG-pand. De gang eindigt bij de scheidsmuur.
partsOfChurch.push(
  gableY(6.33, 12.15, -10.14, -3.71, 9.34, 7.68, 0.97),
  roofed([[5.41, -10.0], [6.62, -17.20], [8.52, -16.61], [9.18, -9.83]],
    ...ridgeAlongY(7.69, 4.67, 0.93)),
  roofed(rectangle(8.67, 11.78, -11.28, -9.95), [0, 0.421, 3.16 + 0.421 * 11.28]),
  ...turret(6.09, -2.37, 1.15, 19.06, 20.60),
  ...turret(8.01, -3.76, 1.17, 14.25, 16.20),
  box(11.62, 12.64, -3.95, -2.92, BASE, 10.36),
);

// Voor de kruisingstoren blijft de lantaarn een achtkant. Zijn acht frontalen
// zijn echte topgevels: elke wig tekent een schaduw tegen de schuine spits.
const oct = octagon(TOWER.x, TOWER.y, TOWER.apothem);
const tip = octagon(TOWER.x, TOWER.y, 0.47);
partsOfChurch.push(
  prism(oct, 10.35, TOWER.shoulder + 0.03),
  loft(oct, TOWER.shoulder, tip, TOWER.point),
);
for (let i = 0; i < 8; i++) {
  const width = 1.48;
  const frontal = gableX(2.42, TOWER.apothem, -width, width, 0, 20.29, 1.83)
    .trimByPlane([0, 0, 1], TOWER.shoulder - 0.15);
  partsOfChurch.push(frontal.rotate([0, 0, 45 * i]).translate([TOWER.x, TOWER.y, 0]));
}

// Steunberen onder de kruising en ondiepe lisenen van de drie traveeën.
// Elke uitbouw heeft een schuin bovenvlak en loopt vanaf de grond.
for (const [x0, x1, y0, y1, sign] of [
  [-1.04, 0.11, -7.65, -6.87, -1],
  [-0.82, 0.31, 8.08, 8.82, 1],
]) {
  partsOfChurch.push(roofed(rectangle(x0, x1, y0, y1), [0, -1.04 * sign, 6.8 + 1.04 * sign * (sign > 0 ? y1 : y0)]));
}
// Betonnen schoor voor de zuidelijke transeptgevel. De tweede staander en
// de schuine verbindingsligger zijn op de schuine zuidfoto herkenbaar.
// De ligger ligt tegen de wand; de onderkant haakt er onder 47 graden in.
partsOfChurch.push(roofed(rectangle(4.65, 5.65, -7.76, -7.24), [-0.25, 0, 6.5]));
const beam = roofed(rectangle(-0.88, 5.65, -7.76, -7.27), [-0.25, 0, 6.5]);
const beamBottom = [-0.25, -1.08, 5.58 - 1.08 * 7.43];
const beamNormal = Math.hypot(...beamBottom.slice(0, 2), 1);
partsOfChurch.push(beam.trimByPlane([
  -beamBottom[0] / beamNormal, -beamBottom[1] / beamNormal, 1 / beamNormal,
], beamBottom[2] / beamNormal));

for (const x of [-16.02, -10.82, -5.58]) {
  partsOfChurch.push(
    roofed(rectangle(x - 0.46, x + 0.46, -7.34, -6.87), [0, 1.1, 5.45 + 1.1 * 7.34]),
    roofed(rectangle(x - 0.46, x + 0.46, 8.22, 8.67), [0, -1.1, 5.45 + 1.1 * 8.67]),
  );
}

// Blinde vensternissen. De uitsnede gaat over 0,36 m werkelijk, met een
// spitse kop waar het gevelbeeld dit toelaat. In de ronde rozetten blijven
// alleen de buitenrand en de negge leesbaar op schaal 1:1000.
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
const rose = (x, y, angle, z, radius) => cutInWall(ring(0, z, radius, 32), x, y, angle);
const niches = [];
for (const [lowY, highY, direction] of [[-7.09, W - NAVE_HALF_WIDTH, -90], [8.43, W + NAVE_HALF_WIDTH, 90]]) {
  for (const x of [-13.48, -8.24, -2.98]) {
    niches.push(lancet(x, lowY, direction, 1.37, 2.41, 3.85));
    for (const dx of [-0.91, 0.91]) {
      niches.push(lancet(x + dx, highY, direction, 1.02, 7.53, 9.37));
    }
  }
}
for (const [y, angle] of [[-7.43, -90], [8.53, 90]]) {
  niches.push(rose(3.34, y, angle, 10.78, 1.93));
  for (const x of [1.32, 3.34, 5.36]) niches.push(lancet(x, y, angle, 1.0, 6.6, 8.1));
  niches.push(lancet(-1.06, y < 0 ? -6.05 : 7.15, 180, 1.16, 7.72, 9.48));
}
niches.push(
  rose(-16.65, W, 180, 10.75, 1.94),
  lancet(-19.56, 0.75, 180, 1.62, 0.31, 3.17),
  lancet(-19.56, 0.75, 180, 1.06, 4.27, 4.89),
  lancet(-20.15, -3.94, 180, 1.24, 3.27, 4.67),
  lancet(-20.14, 5.52, 180, 1.24, 3.27, 4.67),
  lancet(10.24, 8.37, 90, 1.34, 2.57, 4.13),
  lancet(10.15, 4.71, 90, 1.22, 7.91, 9.58),
);
for (const x of [9.05, 10.56]) {
  niches.push(cutInWall(rectangle(-0.49, 0.49, 2.42, 4.39), x, -10.14, -90));
}
for (const angle of [-51, 0, 51]) {
  const r = angle * Math.PI / 180;
  const x = 12.26 + 2.95 * Math.cos(r);
  const y = 0.69 + 3.2 * Math.sin(r);
  niches.push(lancet(x, y, angle, 1.24, 4.98, 7.51));
}
for (const angle of [-65, -43, -21, 0, 21, 43, 65]) {
  const r = angle * Math.PI / 180;
  niches.push(lancet(12.26 + 2.95 * Math.cos(r), 0.69 + 3.2 * Math.sin(r), angle, 0.94, 9.46, 10.38, 0.46));
}
for (let i = 0; i < 8; i++) {
  const r = i * Math.PI / 4;
  const x = TOWER.x + TOWER.apothem * Math.cos(r);
  const y = TOWER.y + TOWER.apothem * Math.sin(r);
  if (i !== 7) niches.push(rose(x, y, i * 45, 16.26, 0.68));
  if (i % 2 === 0) niches.push(lancet(x, y, i * 45, 0.98, 17.67, 18.6));
}

// Twee wijzerplaten op de schuine spits; de nissen staan loodrecht op het
// leivlak. Hun diameter en plaatsing zijn uit de foto's geschat.
const clockHeight = 23.55;
const taper = (TOWER.apothem - 0.47) / (TOWER.point - TOWER.shoulder);
const clockRadius = TOWER.apothem - taper * (clockHeight - TOWER.shoulder);
for (const angle of [-90, 0]) {
  const radians = angle * Math.PI / 180;
  const dial = cutInWall(ring(0, 0, 0.52, 28), 0, 0, 0, 0.18)
    .rotate([0, -Math.atan(taper) * 180 / Math.PI, angle])
    .translate([
      TOWER.x + clockRadius * Math.cos(radians),
      TOWER.y + clockRadius * Math.sin(radians),
      clockHeight,
    ]);
  niches.push(dial);
}

const all = Manifold.union(partsOfChurch).subtract(Manifold.union(niches)).simplify(0.001);
const components = all.decompose();
if (all.status() !== "NoError" || components.length !== 1 || all.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder doorgaande openingen vormen.");
}
components.forEach((component) => component.delete());
const parts = [["building:kerk", all]];
const META = {
  name: "Onze Lieve Vrouw Geboortekerk",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundOffsetMetres: 0,
  groundSamplePoints: [[-14, -8.5], [-8, 9.6], [1, 9.7], [14, -5.5]],
  replacesBuildings: ["1641100001079552"],
  description: "Kruisbasiliek met achtzijdige vieringtoren, halfronde apsis, traptorens, sacristie en westkapellen. De RD-X-as volgt de nok naar het zuidoosten.",
  realWorld: { groundNapM: GROUND, naveRidgeM: 14.81, transeptRidgeM: 14.86 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/522190",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001079552",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://www.kerkgebouwen-in-limburg.nl/kerken/ohe-en-laak/ol-vrouw-geboorte",
    "https://commons.wikimedia.org/wiki/File:Oh%C3%A9_en_Laak_(Maasgouw)_kerk_zijaanzicht.JPG",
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
