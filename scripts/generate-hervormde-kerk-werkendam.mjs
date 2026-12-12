// Genereert een vereenvoudigd, gesloten 3D-model van de voormalige Hervormde
// Kerk aan de Kerkstraat in Werkendam: de oude dorpskerk met een toren uit de
// 15e eeuw, meermalen verbouwd, en in de nacht van 21 op 22 april 1945 door de
// Duitse bezetter opgeblazen. Op dezelfde plek staat sinds 1952 de Dorpskerk.
// Het gebouw staat in geen enkele PDOK-bron: de plattegrond komt van het
// kadastrale minuutplan van 1948/49 (de omtrek van de verwoeste kerk staat er
// nog dun op), de opstand van ansichtkaarten van voor 1945. Zie de README bij
// het model voor wat gemeten en wat geschat is.
//
// Alle maten zijn meters op ware grootte. Uitvoer: een GLB in meters (Y
// omhoog, één node met de materiaalklasse in de nodenaam) en een binaire STL
// in millimeters op 1:<schaal>.
//
//   node scripts/generate-hervormde-kerk-werkendam.mjs            # 1:1000
//   node scripts/generate-hervormde-kerk-werkendam.mjs --scale 500
//
// Assenstelsel: oorsprong in het hart van de kruising op maaiveld, X langs de
// nok van het schip naar het oosten (10,5 graden linksom gedraaid in RD), Y
// naar het noorden, Z omhoog. De toren staat aan -X, het transept aan -Y.
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "hervormde-kerk-werkendam";
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const scale = Number(flag("--scale", "1000"));
const outDir = path.join(
  path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))),
  SLUG,
);
const mmPerMetre = 1000 / scale;

const wasm = await Module();
wasm.setup();
const { Manifold } = wasm;

// ---------- plaatsing (RD, EPSG:28992) ----------
// Hart van de kruising van schip en transept. De gevels op het minuutplan
// liggen gemiddeld 10,5 graden linksom gedraaid ten opzichte van de RD-assen
// (negen zijden gemeten: 9,0 tot 12,8 graden).
const ORIGIN = [121166.5, 425075.5];
const AXIS_DEG = 10.5;
const X_AXIS = [
  +Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(5),
  +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(5),
];

// ---------- maten ----------
// Plattegrond van het minuutplan, in het gebouwstelsel afgerond op 5 cm.
const NAVE = { x0: -8.35, x1: 13.55, half: 8.0 }; // schip en koor, 21,9 x 16 m
const NOTCH = { x0: 6.15, y0: 5.1 }; // inspringende noordoosthoek
const TRANSEPT = { half: 5.55, y0: -17.0 }; // zuidtransept, 11,1 x 9 m
const EAVE = 6.6; // goot van schip en transept
const RIDGE = 14.6; // nok van het kruisdak
const EAST_HIP_RUN = 5.5; // schild boven de oostgevel
// Zuidgevel van het transept: afgeknotte top (wolfseind) vanaf 10,2 m.
const TRANSEPT_GABLE = { flat: 10.2, hipRun: 2.5 };

// Toren aan de westkant: 7,6 m vierkant boven een plint.
const TOWER = {
  x: -12.05,
  y: 0.4,
  plinth: { w: 7.9, top: 5.2 },
  w: 7.6,
  shaftTop: 20.5, // omloop met hek
  clock: { w: 5.6, top: 24.8 }, // uurwerkgeleding
  flareTop: 27.0,
  flareApothem: 1.7,
  tip: 34.8,
  tipApothem: 0.45,
};

// Aanbouw tegen de oostgevel (op het minuutplan met een afgeschuinde hoek).
const ANNEX = { x0: 13.3, x1: 17.6, y0: -4.0, y1: 0.6, chamfer: 1.5, eave: 3.2, ridge: 5.2 };

// ---------- hulpfuncties ----------
const box = (sx, sy, sz, x = 0, y = 0, z = 0) =>
  Manifold.cube([sx, sy, sz], false).translate([x - sx / 2, y - sy / 2, z]);
const union = (parts) => Manifold.union(parts);
// Polygoon (x, z), uitgetrokken langs Y van y0 tot y1.
const prismY = (points, y0, y1) =>
  Manifold.extrude(points, y1 - y0).transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, y1, 0, 1]);
const octagon = (apothem, z, x = 0, y = 0) =>
  Array.from({ length: 8 }, (_, k) => {
    const a = ((22.5 + 45 * k) * Math.PI) / 180;
    const r = apothem / Math.cos(Math.PI / 8);
    return [x + r * Math.cos(a), y + r * Math.sin(a), z];
  });
// Rondboogvenster als polygoon (x, z): dagkant w, van z0 tot de geboorte op
// zs, daarboven een halve cirkel.
const archPoly = (w, z0, zs, x = 0, segments = 8) => {
  const r = w / 2;
  const points = [
    [x - r, z0],
    [x + r, z0],
  ];
  for (let k = 0; k <= segments; k++) {
    const a = (Math.PI * k) / segments;
    points.push([x + r * Math.cos(a), zs + r * Math.sin(a)]);
  }
  return points;
};
// Blinde nis in een gevel die op y = surface ligt en naar +Y kijkt. 0,35 m
// diep: op 1:1000 een zichtbare uitsparing zonder steun.
const niche = (w, z0, zs, surface, x = 0, depth = 0.35) =>
  prismY(archPoly(w, z0, zs, x), surface - depth, surface + 0.5);
// Ronde nis (wijzerplaat) in een gevel op y = surface die naar +Y kijkt.
const roundNiche = (r, z, surface, x = 0, depth = 0.3) =>
  prismY(
    Array.from({ length: 16 }, (_, k) => {
      const a = (2 * Math.PI * k) / 16;
      return [x + r * Math.cos(a), z + r * Math.sin(a)];
    }),
    surface - depth,
    surface + 0.5,
  );
// Draait een onderdeel dat naar +Y kijkt naar een andere windrichting.
const facing = (part, side) =>
  part.rotate([0, 0, { N: 0, W: 90, S: 180, E: -90 }[side]]);

// ---------- schip en koor ----------
// Eén zadeldak over de volle breedte met de nok op de as van de toren; aan de
// westkant een topgevel tegen de toren, aan de oostkant een schild.
const naveWalls = box(
  NAVE.x1 - NAVE.x0,
  2 * NAVE.half,
  EAVE,
  (NAVE.x0 + NAVE.x1) / 2,
  0,
  0,
);
const naveRoof = Manifold.hull([
  [NAVE.x0, -NAVE.half, EAVE],
  [NAVE.x0, NAVE.half, EAVE],
  [NAVE.x1, -NAVE.half, EAVE],
  [NAVE.x1, NAVE.half, EAVE],
  [NAVE.x0, 0, RIDGE],
  [NAVE.x1 - EAST_HIP_RUN, 0, RIDGE],
]);
// Zuidgevel oostelijk van het transept: twee rondboogvensters (foto's over de
// kolk). Noordgevel: vier vensters, aangenomen (geen foto van die kant).
const naveNiches = union([
  ...[8.1, 11.2].map((x) => facing(niche(1.4, 2.6, 4.9, NAVE.half, -x), "S")),
  ...[-5.6, -1.9, 1.8].map((x) => niche(1.4, 2.6, 4.9, NAVE.half, x)),
  niche(1.4, 2.6, 4.9, NOTCH.y0, 9.9),
]);
const notch = box(20, 20, 60, NOTCH.x0 + 10, NOTCH.y0 + 10, -1);
const nave = union([naveWalls, naveRoof]).subtract(notch).subtract(naveNiches);

// ---------- zuidtransept ----------
// Zelfde goot en nok als het schip, dus een steiler dak (55 graden). De
// zuidgevel is een afgeknotte topgevel met een wolfseind erboven.
const slopeT = (RIDGE - EAVE) / TRANSEPT.half;
const flatHalf = (RIDGE - TRANSEPT_GABLE.flat) / slopeT;
const transeptWalls = box(
  2 * TRANSEPT.half,
  -TRANSEPT.y0,
  EAVE,
  0,
  TRANSEPT.y0 / 2,
  0,
);
const transeptRoof = Manifold.hull([
  [-TRANSEPT.half, TRANSEPT.y0, EAVE],
  [TRANSEPT.half, TRANSEPT.y0, EAVE],
  [-TRANSEPT.half, 0, EAVE],
  [TRANSEPT.half, 0, EAVE],
  [-flatHalf, TRANSEPT.y0, TRANSEPT_GABLE.flat],
  [flatHalf, TRANSEPT.y0, TRANSEPT_GABLE.flat],
  [0, TRANSEPT.y0 + TRANSEPT_GABLE.hipRun, RIDGE],
  [0, 0, RIDGE],
]);
const transeptNiches = union(
  [-2.6, 2.6].map((x) =>
    facing(niche(1.5, 3.0, 5.6, -TRANSEPT.y0, x), "S"),
  ),
);
const transept = union([transeptWalls, transeptRoof]).subtract(transeptNiches);

// ---------- toren ----------
// Plint, schacht met per zijde één galmgat in een boognis, omloop, een
// teruggelegde uurwerkgeleding en een ingesnoerde achtkante spits.
const towerLocal = (() => {
  const plinth = box(TOWER.plinth.w, TOWER.plinth.w, TOWER.plinth.top);
  const shaft = box(TOWER.w, TOWER.w, TOWER.shaftTop);
  // Kroonlijst onder de omloop: 0,3 m uitkragend op een schuine kraag.
  const half = TOWER.w / 2;
  const square = (h, z) => [
    [-h, -h, z],
    [h, -h, z],
    [h, h, z],
    [-h, h, z],
  ];
  const cornice = Manifold.hull([
    ...square(half, TOWER.shaftTop - 0.6),
    ...square(half + 0.3, TOWER.shaftTop - 0.3),
    ...square(half + 0.3, TOWER.shaftTop),
  ]);
  const clockStage = box(TOWER.clock.w, TOWER.clock.w, TOWER.clock.top - TOWER.shaftTop + 0.1, 0, 0, TOWER.shaftTop - 0.1);
  const clockHalf = TOWER.clock.w / 2;
  // De voet van de spits steekt 0,3 m in de geleding, zodat ze één volume vormen.
  const flare = Manifold.hull([
    ...octagon(clockHalf, TOWER.clock.top - 0.3),
    ...octagon(clockHalf, TOWER.clock.top),
    ...octagon(TOWER.flareApothem, TOWER.flareTop),
  ]);
  const needle = Manifold.hull([
    ...octagon(TOWER.flareApothem, TOWER.flareTop),
    ...octagon(TOWER.tipApothem, TOWER.tip),
  ]);
  const perFace = union(
    ["N", "W", "S", "E"].map((side) =>
      facing(
        union([
          niche(2.6, 11.4, 16.2, half), // galmgat in boognis
          roundNiche(1.0, (TOWER.shaftTop + TOWER.clock.top) / 2 + 0.2, clockHalf), // wijzerplaat
        ]),
        side,
      ),
    ),
  );
  return union([plinth, shaft, cornice, clockStage, flare, needle]).subtract(perFace);
})();
const tower = towerLocal.translate([TOWER.x, TOWER.y, 0]);

// ---------- aanbouw oost ----------
const annexOutline = [
  [ANNEX.x0, ANNEX.y0],
  [ANNEX.x1 - ANNEX.chamfer, ANNEX.y0],
  [ANNEX.x1, ANNEX.y0 + ANNEX.chamfer],
  [ANNEX.x1, ANNEX.y1],
  [ANNEX.x0, ANNEX.y1],
];
const annexMidY = (ANNEX.y0 + ANNEX.y1) / 2;
const annex = union([
  Manifold.extrude(annexOutline, ANNEX.eave),
  Manifold.hull([
    [ANNEX.x0, ANNEX.y0, ANNEX.eave],
    [ANNEX.x1, ANNEX.y0, ANNEX.eave],
    [ANNEX.x1, ANNEX.y1, ANNEX.eave],
    [ANNEX.x0, ANNEX.y1, ANNEX.eave],
    [ANNEX.x0, annexMidY, ANNEX.ridge],
    [ANNEX.x1 - 2.0, annexMidY, ANNEX.ridge],
  ]).intersect(Manifold.extrude(annexOutline, 20)),
]);

// ---------- samenstellen ----------
const church = union([nave, transept, tower, annex]);
// Eén gesloten onderdeel: de export vult dan alleen op wat werkelijk hangt.
const parts = [["building:kerk", church]];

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
const glbFile = path.join(outDir, `${SLUG}.glb`);
await writeFile(
  glbFile,
  toGlb(parts, `NederPrint generate-${SLUG}.mjs (manifold-3d)`),
);

const stlFile = path.join(outDir, `${SLUG}-1-${scale}.stl`);
const { buffer, triangles } = toStl(
  church,
  `NederPrint Hervormde Kerk Werkendam 1:${scale} mm Z-up toren=-X`,
);
await writeFile(stlFile, buffer);
const bb = church.boundingBox();

await writeFile(
  path.join(outDir, `${SLUG}.json`),
  JSON.stringify(
    {
      name: "Hervormde Kerk Werkendam (15e eeuw-1945)",
      file: `${SLUG}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      groundOffsetMetres: -0.3,
      // De Dorpskerk (1952) staat op dezelfde plek. Door demolishedYear staat
      // dit model er alleen bij een peiljaar tot en met 1944, en alleen dan
      // vervangt het de Dorpskerk.
      replacesBuildings: ["NL.IMBAG.Pand.0870100000112796"],
      demolishedYear: 1945,
      description:
        "Verdwenen gebouw: in april 1945 opgeblazen, op dezelfde plek staat sinds 1952 de Dorpskerk. Het model staat alleen op de kaart bij een peiljaar tot en met 1944. GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt het hart van de kruising op maaiveld in de oorsprong, X langs de nok van het schip naar het oosten (10,5 graden linksom in RD), toren aan -X, transept aan -Y. RD = origin + x*xAxis + y*yAxis met yAxis = xAxis 90 graden linksom.",
      printFiles: [`${SLUG}-1-${scale}.stl`],
      realWorld: {
        naveLengthM: +(NAVE.x1 - NAVE.x0).toFixed(2),
        naveWidthM: 2 * NAVE.half,
        transeptWidthM: 2 * TRANSEPT.half,
        eaveHeightM: EAVE,
        ridgeHeightM: RIDGE,
        towerWidthM: TOWER.w,
        towerGalleryM: TOWER.shaftTop,
        spireTipM: TOWER.tip,
      },
      sources: [
        "https://reliwiki.nl/index.php/Werkendam,_Kerkstraat_5_-_Hervormde_Kerk_(15e_-_1945)",
        "Kadastraal minuutplan Werkendam sectie O blad 1, dienstjaar 1949 (omtrek van de verwoeste kerk op perceel 1344)",
        "Ansichtkaarten 'Ned. Herv. Kerk', 'Laantje met Ned. Herv. Kerk', 'Herv. Kerk met Herv. Christ. School' en 'Hervormde Kerk en School' (voor 1945)",
        "PDOK BAG voor het inpassen van het minuutplan, EPSG:28992",
      ],
    },
    null,
    2,
  ),
);

console.log(
  JSON.stringify(
    {
      glb: { file: glbFile, parts: parts.map(([name]) => name) },
      stl: {
        file: stlFile,
        status: church.status(),
        genus: church.genus(),
        components: church.decompose().length,
        triangles,
        volumeM3: +church.volume().toFixed(1),
        sizeM: [0, 1, 2].map((i) => +(bb.max[i] - bb.min[i]).toFixed(2)),
        sizeMm: [0, 1, 2].map((i) => +((bb.max[i] - bb.min[i]) * mmPerMetre).toFixed(1)),
      },
    },
    null,
    2,
  ),
);
