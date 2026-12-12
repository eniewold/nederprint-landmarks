// Genereert een vereenvoudigd, gesloten 3D-model van de verdwenen korenmolen
// Ken U Zelven in Werkendam (stellingmolen, 1865, op 18 april 1945 opgeblazen;
// nu het Molenplein). De molen staat niet meer en zit dus niet in de BAG, de
// BGT of het AHN. Plaats en plattegrond van de onderbouw komen van het
// kadastrale minuutplan van 1948/49 (de omtrek staat er nog dun op) en van de
// RAF-luchtfoto van 3 februari 1945 (stellingring en wiekenkruis), de opstand
// van drie ansichtkaarten. Zie de README bij het model voor wat gemeten en wat
// geschat is.
//
// Alle maten zijn meters op ware grootte. Uitvoer: een GLB in meters (Y omhoog,
// één node met de materiaalklasse in de nodenaam) en een binaire STL in
// millimeters op 1:<schaal>, met steunvinnen onder de twee lage wiekpunten.
//
//   node scripts/generate-molen-ken-u-zelven-werkendam.mjs            # 1:1000
//   node scripts/generate-molen-ken-u-zelven-werkendam.mjs --scale 500
//
// Assenstelsel: oorsprong in het hart van de onderbouw, X en Y langs de zijden
// van de vierkante onderbouw (X 6,8 graden rechtsom van RD-oost), Z omhoog. De
// inrijdeur zit in de zijde richting -Y (zuidzuidwest). Het maaiveld ligt op
// z = G; de voet steekt G onder het maaiveld (groundOffsetMetres = -G).
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "molen-ken-u-zelven-werkendam";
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
wasm.setCircularSegments(48);

// ---------- plaatsing (RD, EPSG:28992) ----------
// Hart van de dun ingetekende vierkante omtrek op het minuutplan (perceel 267).
// Het hart van de stellingring op de luchtfoto van 3 februari 1945 ligt er
// 2 m naast.
const ORIGIN = [120855.7, 425040.4];
const X_AXIS = [0.99305, -0.11771];

// ---------- maten ----------
const G = 0.3; // maaiveld in modelhoogte
// Onderbouw: vierkant, licht taps. 8,1 m op het minuutplan; de foto vanuit het
// zuidwesten geeft dezelfde maat (voorvlak 6,8 m en zijvlak 4,5 m in aanzicht).
const BASE = { halfFoot: 4.1, halfTop: 3.9, top: 11.2 };
// Ronde bovenromp: 7,5 m op de stelling, 5,6 m onder de kap.
const ROMP = { rStage: 3.75, rTop: 2.8, top: 22.6 };
// Stelling: buitenmaat 13,7 m op de luchtfoto; hoogte 10,8 tot 11,8 m op de
// ansichtkaarten.
const STELLING = { z: 11.2, radius: 6.85, plaat: 0.9, kraagDeg: 50 };
const KAP = { rim: 3.2, top: 26.0 };
// Wiekenkruis: roede 23,9 m in bovenaanzicht op de luchtfoto, 23,4 tot 26,2 m
// op de panoramakaart. Asrichting zoals op 3 februari 1945.
const AS = { z: 24.3, richtingDeg: 161.5 };
const WIEK = { vlucht: 24.8, vlak: 4.0, dikte: 1.0, breedte: 2.4, standDeg: [50, 130, 230, 310] };

// ---------- hulpfuncties (meters) ----------
const deg = Math.PI / 180;
const union = (parts) => Manifold.union(parts);
const hull = (points) => Manifold.hull(points);
const ring = (n, r, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = rot * deg + (2 * Math.PI * i) / n;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
const at = (pts, z) => pts.map(([x, y]) => [x, y, z]);
const frustum = (bottom, z0, top, z1) => hull([...at(bottom, z0), ...at(top, z1)]);
const square = (half) => ring(4, half * Math.SQRT2, 45);
const box = (u0, u1, v0, v1, z0, z1) => {
  const pts = [];
  for (const u of [u0, u1]) for (const v of [v0, v1]) for (const z of [z0, z1]) pts.push([u, v, z]);
  return pts;
};
// Nis met een punt als bovenkant: geen horizontale brug boven de opening.
const nis = (u0, u1, halfW, z0, zSpring, zTop) =>
  hull([...box(u0, u1, -halfW, halfW, z0, zSpring), ...box(u0, u1, -0.01, 0.01, zTop, zTop + 0.01)]);

// ---------- onderbouw en romp ----------
const baseHalfAt = (h) => BASE.halfFoot + ((BASE.halfTop - BASE.halfFoot) * h) / BASE.top;
const rompRadiusAt = (h) =>
  ROMP.rStage + ((ROMP.rTop - ROMP.rStage) * (h - STELLING.z)) / (ROMP.top - STELLING.z);

let body = union([
  frustum(square(BASE.halfFoot), 0, square(BASE.halfTop), G + BASE.top),
  frustum(ring(48, ROMP.rStage), G + BASE.top - 0.01, ring(48, ROMP.rTop), G + ROMP.top),
]);

const cuts = [];
// Inrijdeur met rondboog (2,6 m breed, 4,2 m hoog) en een venster erboven, in
// de zijde richting -Y. De nis is naar +X gebouwd en dan gedraaid.
const DOOR_FACE = 270;
{
  const s = baseHalfAt(2);
  cuts.push(nis(s - 0.45, s + 0.8, 1.3, G - 0.05, G + 3.0, G + 4.2).rotate([0, 0, DOOR_FACE]));
  const w = baseHalfAt(7.2);
  cuts.push(nis(w - 0.4, w + 0.8, 0.5, G + 6.6, G + 7.5, G + 8.2).rotate([0, 0, DOOR_FACE]));
}
// Stellingdeuren en vensters van de bovenromp (plaats schematisch).
for (const [h, hoog, angles] of [
  [STELLING.z + 0.05, 1.9, [225, 45]],
  [15.4, 0.9, [270, 90]],
  [19.2, 0.9, [200, 20]],
]) {
  for (const a of angles) {
    const r = rompRadiusAt(h);
    cuts.push(nis(r - 0.4, r + 0.8, 0.5, G + h, G + h + hoog, G + h + hoog + 0.7).rotate([0, 0, a]));
  }
}
body = body.subtract(union(cuts));

// ---------- stelling ----------
// De schoren onder de stelling als dichte kraag onder 50 graden.
const zPlaat = G + STELLING.z - STELLING.plaat;
const rKraag = BASE.halfTop;
const zKraag = zPlaat - (STELLING.radius - rKraag) * Math.tan(STELLING.kraagDeg * deg);
const stage = union([
  frustum(ring(16, rKraag), zKraag, ring(16, STELLING.radius), zPlaat),
  frustum(ring(16, STELLING.radius), zPlaat, ring(16, STELLING.radius), G + STELLING.z),
]);

// ---------- kap, as, wieken en staart (draaien samen) ----------
const cap = hull([
  ...at(ring(32, ROMP.rTop), G + ROMP.top - 0.4),
  ...at(ring(32, KAP.rim), G + ROMP.top),
  ...at(ring(32, KAP.rim - 0.15), G + ROMP.top + 0.8),
  ...at(ring(32, 2.3), G + 24.5),
  ...at(ring(32, 1.2), G + 25.4),
  ...at(ring(32, 0.45), G + KAP.top),
]);
const R = WIEK.vlucht / 2;
const u0 = WIEK.vlak - WIEK.dikte / 2;
const u1 = WIEK.vlak + WIEK.dikte / 2;
const half = WIEK.breedte / 2;
const arms = [];
const tips = [];
for (const a of WIEK.standDeg) {
  const d = [Math.cos(a * deg), Math.sin(a * deg)];
  const n = [-d[1], d[0]];
  const corners = [
    [-half * n[0], -half * n[1]],
    [half * n[0], half * n[1]],
    [R * d[0] + half * n[0], R * d[1] + half * n[1]],
    [R * d[0] - half * n[0], R * d[1] - half * n[1]],
  ].map(([v, z]) => [v, z + G + AS.z]);
  arms.push(hull(corners.flatMap(([v, z]) => [[u0, v, z], [u1, v, z]])));
  if (d[1] < 0) tips.push({ corners: corners.slice(2), d });
}
// Askop: wig van de romp naar het kruis, onderkant steiler dan 45 graden.
const axle = hull([
  ...box(1.5, 1.6, -0.7, 0.7, G + AS.z - 2.9, G + AS.z + 0.7),
  ...box(u0 - 0.1, u1, -0.7, 0.7, G + AS.z - 0.7, G + AS.z + 0.7),
]);
// Staart met schoren als één balk van de kap naar de stelling.
const tail = hull([
  ...box(-2.8, -1.8, -0.5, 0.5, G + ROMP.top - 1.0, G + ROMP.top),
  ...box(-6.4, -5.4, -0.5, 0.5, G + STELLING.z - 0.2, G + STELLING.z + 0.9),
]);
const turning = union([cap, ...arms, axle, tail]).rotate([0, 0, AS.richtingDeg]);

const model = union([body, stage, turning]);
const parts = [["building:molen", model]];

// Steunvinnen onder de twee lage wiekpunten, alleen in de STL.
const steun = union(
  tips.map(({ corners, d }) => {
    const p = corners.flatMap(([v, z]) => [-0.3, 0.05].map((k) => [v + k * d[0], z + k * d[1]]));
    return hull(p.flatMap(([v, z]) => [[u0, v, z], [u1, v, z], [u0, v, 0], [u1, v, 0]]));
  }),
).rotate([0, 0, AS.richtingDeg]);
const printModel = union([model, steun]);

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
    const bytes = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const padded = Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
    bufferViews.push({ buffer: 0, byteOffset: byteLength, byteLength: bytes.length, target });
    chunks.push(padded);
    byteLength += padded.length;
    return bufferViews.length - 1;
  };
  for (const [name, solid] of namedParts) {
    // Vertexnormalen met scherpe randen boven 40 graden; getMesh() levert ze
    // als properties 3..5.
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
        stride >= 6 ? [v[i * stride + 3], v[i * stride + 5], -v[i * stride + 4]] : [0, 1, 0];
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
      primitives: [{ attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, mode: 4 }],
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

// ---------- controle en uitvoer ----------
for (const [label, s] of [["molen", model], ["print", printModel]]) {
  if (s.status() !== "NoError") throw new Error(`${label}: ${s.status()}`);
  const parts_ = s.decompose().length;
  if (parts_ !== 1) throw new Error(`${label}: ${parts_} losse delen`);
  console.log(
    label,
    JSON.stringify({ genus: s.genus(), triangles: s.numTri(), bounds: s.boundingBox(), volume: +s.volume().toFixed(1) }),
  );
}

await mkdir(outDir, { recursive: true });
await writeFile(
  path.join(outDir, `${SLUG}.glb`),
  toGlb(parts, `NederPrint generate-${SLUG}.mjs (manifold-3d)`),
);
const stlName = `${SLUG}-1-${scale}.stl`;
await writeFile(
  path.join(outDir, stlName),
  toStl(printModel, `NederPrint Ken U Zelven Werkendam 1:${scale} mm Z-up deur=-Y`).buffer,
);
await writeFile(
  path.join(outDir, `${SLUG}.json`),
  JSON.stringify(
    {
      name: "Korenmolen Ken U Zelven Werkendam (1865-1945)",
      file: `${SLUG}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      groundOffsetMetres: -G,
      description:
        "Verdwenen gebouw: stellingmolen, op 18 april 1945 opgeblazen; nu het Molenplein. GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt het hart van de vierkante onderbouw in de oorsprong, X en Y langs de zijden van de onderbouw, de inrijdeur in de zijde richting -Y (zuidzuidwest). Vierkante taps gemetselde onderbouw, stelling met dichte kraag op 11,2 m, ronde bovenromp, kap, staart en verdikte wieken in X-stand; asrichting zoals op de luchtfoto van 3 februari 1945 (westnoordwest). RD = origin + x*xAxis + y*yAxis met yAxis = xAxis 90 graden linksom.",
      printFiles: [stlName],
      buildYear: 1865,
      demolishedYear: 1945,
      realWorld: {
        baseSideM: 2 * BASE.halfFoot,
        stageM: STELLING.z,
        stageDiameterM: 2 * STELLING.radius,
        rompTopM: ROMP.top,
        capM: KAP.top,
        axleM: AS.z,
        flightM: WIEK.vlucht,
      },
      sources: [
        "https://www.molendatabase.nl/molens/ten-bruggencate-nr-01201",
        "Kadastraal minuutplan Werkendam, dienstjaar 1949 (dunne vierkante omtrek op perceel 267)",
        "RAF-luchtfoto 4/1698 nr. 3080, 3 februari 1945 (stellingring en wiekenkruis in bovenaanzicht)",
        "Ansichtkaarten 'Werkendam Panorama', 'Werkendam, Koren Molen' en een foto vanuit het zuidwesten (voor 1945)",
        "PDOK BAG voor het inpassen van minuutplan en luchtfoto, EPSG:28992",
      ],
    },
    null,
    2,
  ),
);
console.log(`geschreven: ${outDir}`);
