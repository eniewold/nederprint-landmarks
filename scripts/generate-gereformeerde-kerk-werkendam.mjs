// Genereert een vereenvoudigd, gesloten 3D-model van de voormalige
// Gereformeerde Kerk aan de Hoogstraat in Werkendam (architect H.J. Tiemens
// Jr., in gebruik 1912/13, in de nacht van 21 op 22 april 1945 opgeblazen).
// Het gebouw bestaat niet meer: op dezelfde plek staat sinds 1956 de
// Maranathakerk. Plaats en plattegrond komen daarom van het kadastrale
// minuutplan van 1948/49 (de omtrek van de verwoeste kerk staat er nog dun
// op), de opstand van ansichtkaarten van voor 1945. Zie de README bij het
// model voor wat gemeten en wat geschat is.
//
// Alle maten zijn meters op ware grootte. Uitvoer: een GLB in meters (Y
// omhoog, één node met de materiaalklasse in de nodenaam) en een binaire STL
// in millimeters op 1:<schaal>.
//
//   node scripts/generate-gereformeerde-kerk-werkendam.mjs            # 1:1000
//   node scripts/generate-gereformeerde-kerk-werkendam.mjs --scale 500
//
// Assenstelsel: oorsprong in het hart van de kerkzaal op maaiveld, X naar het
// oosten, Y naar het noorden (Sasdijk), Z omhoog. De toren met de ingang staat
// op de zuidwesthoek, richting -Y (het steegje naar de Hoogstraat).
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "gereformeerde-kerk-werkendam";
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
// Hart van de kerkzaal. De zaal ligt evenwijdig aan de RD-assen (binnen een
// graad): de noordgevel volgt de perceelsgrens met het buurperceel, de
// westgevel de dunne lijn op het minuutplan.
const ORIGIN = [121021.6, 425221.8];
const X_AXIS = [1, 0];

// ---------- maten ----------
// Kerkzaal: 20 m oost-west en 15 m noord-zuid. De westgevel is de dunne lijn
// op het minuutplan; breedte en diepte volgen uit de foto vanaf de Sasdijk,
// geijkt op de toren (5 m) en het consistorie (4,5 m hoog).
const HW = 10.0; // halve breedte, X
const HD = 7.5; // halve diepte, Y
const EAVE = 9.3; // goot
const RIDGE = 16.1; // nok van het schilddak
const HIP_RUN = 4.5; // schild aan de oost- en westzijde
const MAIN_SLOPE = (RIDGE - EAVE) / HD; // noord- en zuidschild
const HIP_SLOPE = (RIDGE - EAVE) / HIP_RUN;

// Topgevels met een groot rondboogvenster: twee op de noordgevel, twee op de
// westgevel, twee (aangenomen) op de zuidgevel.
const GABLE = { w: 4.7, out: 0.4, spring: 8.3, pitchDeg: 52 };
const GABLE_APEX = GABLE.spring + (GABLE.w / 2) * Math.tan((GABLE.pitchDeg * Math.PI) / 180);
const GABLE_WINDOW = { w: 1.8, sill: 5.7, spring: 8.3 };
const NORTH_GABLES = [-7.6, -1.9];
const WEST_GABLES = [4.85, -4.85];
const SOUTH_GABLES = [-2.4, 2.6];

const CHIMNEY = { x: -4.75, w: 1.0, d: 1.0, top: 15.0 };
const ANNEX = { x0: -5.2, x1: 3.2, depth: 6.0, h: 4.5 }; // consistorie, plat dak
const TURRET = { x: 9.4, y: 8.2, w: 2.8, h: 7.4, apex: 9.2 }; // traptorentje
const BAY = { w: 3.0, out: 1.0, h: 6.6, roof: 7.6 }; // erker westgevel
const DORMER = { w: 1.6, h: 1.0, y: 3.0 }; // driehoekige dakkapelletjes
const NORTH_DORMERS = [-5.4, 1.6];

// Toren op de zuidwesthoek, gelijk met de westgevel.
const TOWER = {
  x: -HW + 2.5,
  y: -HD - 2.3,
  stages: [
    [0, 8.6, 5.0],
    [8.6, 14.0, 4.8],
    [14.0, 19.5, 4.6],
  ],
  shaftTop: 19.5,
  gableRise: 2.7,
  flareTop: 25.5,
  flareApothem: 1.0,
  tip: 37.5,
  tipApothem: 0.45,
};

// ---------- hulpfuncties ----------
const box = (sx, sy, sz, x = 0, y = 0, z = 0) =>
  Manifold.cube([sx, sy, sz], false).translate([x - sx / 2, y - sy / 2, z]);
const union = (parts) => Manifold.union(parts);
// Polygoon (y, z), uitgetrokken langs X van x0 tot x1.
const prismX = (points, x0, x1) =>
  Manifold.extrude(points, x1 - x0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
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
// Blinde nis in een gevel die in het lokale stelsel op y = surface ligt en
// naar +Y kijkt. 0,35 m diep: op 1:1000 een zichtbare uitsparing zonder steun.
const niche = (w, z0, zs, surface, x = 0, depth = 0.35) =>
  prismY(archPoly(w, z0, zs, x), surface - depth, surface + 0.5);
// Zet een onderdeel uit het lokale gevelstelsel (gevel op y = 0, buitenkant
// +Y, x langs de gevel) op een gevel van de zaal.
const onFace = (part, face, along) => {
  if (face === "N") return part.translate([along, HD, 0]);
  if (face === "S") return part.rotate([0, 0, 180]).translate([along, -HD, 0]);
  if (face === "W") return part.rotate([0, 0, 90]).translate([-HW, along, 0]);
  return part.rotate([0, 0, -90]).translate([HW, along, 0]);
};

// ---------- kerkzaal ----------
const hallWalls = box(2 * HW, 2 * HD, EAVE, 0, 0, 0);
// Schilddak: de bolle omhullende van de goot en de nok geeft vier vlakken.
const hallRoof = Manifold.hull([
  [-HW, -HD, EAVE],
  [HW, -HD, EAVE],
  [HW, HD, EAVE],
  [-HW, HD, EAVE],
  [-HW + HIP_RUN, 0, RIDGE],
  [HW - HIP_RUN, 0, RIDGE],
]);

// Topgevel in het lokale gevelstelsel: een risaliet van 0,4 m met een
// zadeldak dat doorloopt tot het in het schilddak verdwijnt.
const gableBay = (roofSlope) => {
  const half = GABLE.w / 2;
  const back = (GABLE_APEX - EAVE) / roofSlope + 0.3;
  const wall = box(GABLE.w, GABLE.out + 1, GABLE.spring, 0, (GABLE.out - 1) / 2, 0);
  const roof = prismY(
    [
      [-half, GABLE.spring],
      [half, GABLE.spring],
      [0, GABLE_APEX],
    ],
    -back,
    GABLE.out,
  );
  return union([wall, roof]).subtract(
    niche(GABLE_WINDOW.w, GABLE_WINDOW.sill, GABLE_WINDOW.spring, GABLE.out),
  );
};
const gables = [
  ...NORTH_GABLES.map((x) => onFace(gableBay(MAIN_SLOPE), "N", x)),
  ...SOUTH_GABLES.map((x) => onFace(gableBay(MAIN_SLOPE), "S", -x)),
  ...WEST_GABLES.map((y) => onFace(gableBay(HIP_SLOPE), "W", y)),
];

// Driehoekige dakkapelletjes halverwege het noord- en zuidschild.
const dormer = () => {
  const base = EAVE + (HD - DORMER.y) * MAIN_SLOPE - 0.2;
  return prismY(
    [
      [-DORMER.w / 2, base],
      [DORMER.w / 2, base],
      [0, base + DORMER.h],
    ],
    DORMER.y - 2.0 - HD,
    DORMER.y - HD,
  );
};
const dormers = NORTH_DORMERS.flatMap((x) => [
  onFace(dormer(), "N", x),
  onFace(dormer(), "S", -x),
]);

// Noordgevel oostelijk van de topgevels: een tweelichtvenster en een hoge
// smalle nis (deur met bovenlicht op de foto).
const northWallNiches = union([
  niche(1.4, 5.5, 8.2, HD, 2.6),
  niche(1.1, 4.1, 7.75, HD, 5.3),
]);

// Schoorsteen tussen de twee noordelijke topgevels, van het maaiveld tot
// boven de nok.
const chimney = union([
  box(CHIMNEY.w + 0.2, CHIMNEY.d + 0.2, 10.0, CHIMNEY.x, HD + CHIMNEY.d / 2 - 0.1, 0),
  box(CHIMNEY.w, CHIMNEY.d, CHIMNEY.top, CHIMNEY.x, HD + CHIMNEY.d / 2 - 0.1, 0),
]);

// Consistorie met plat dak tegen de noordgevel (Sasdijkzijde).
const annex = box(
  ANNEX.x1 - ANNEX.x0,
  ANNEX.depth + 0.5,
  ANNEX.h,
  (ANNEX.x0 + ANNEX.x1) / 2,
  HD + ANNEX.depth / 2 - 0.25,
  0,
).subtract(
  union(
    [-3.0, 1.0].map((x) =>
      box(2.0, 0.8, 2.3, x, HD + ANNEX.depth, 1.3),
    ),
  ),
);

// Traptorentje met tentdak op de noordoosthoek.
const turret = union([
  box(TURRET.w, TURRET.w, TURRET.h, TURRET.x, TURRET.y, 0),
  Manifold.hull([
    ...[-1, 1].flatMap((sx) =>
      [-1, 1].map((sy) => [
        TURRET.x + (sx * TURRET.w) / 2,
        TURRET.y + (sy * TURRET.w) / 2,
        TURRET.h,
      ]),
    ),
    [TURRET.x, TURRET.y, TURRET.apex],
  ]),
]);

// Erker met lessenaarsdak tussen de twee topgevels van de westgevel. Op de
// foto hangt hij op de verdieping; hier staat hij op het maaiveld, zodat hij
// zonder steun printbaar is.
const bay = onFace(
  union([
    box(BAY.w, BAY.out + 0.5, BAY.h, 0, (BAY.out - 0.5) / 2, 0),
    Manifold.hull([
      [-BAY.w / 2, -0.5, BAY.h],
      [BAY.w / 2, -0.5, BAY.h],
      [-BAY.w / 2, BAY.out, BAY.h],
      [BAY.w / 2, BAY.out, BAY.h],
      [-BAY.w / 2, -0.5, BAY.roof],
      [BAY.w / 2, -0.5, BAY.roof],
    ]),
  ]),
  "W",
  0,
);

// ---------- toren ----------
// Vierkante schacht in drie geledingen, vier topgevels (wijzerplaten) en een
// ingesnoerde achtkante naaldspits.
const towerLocal = (() => {
  const shaft = union(
    TOWER.stages.map(([z0, z1, w]) => box(w, w, z1 - z0 + 0.01, 0, 0, z0)),
  );
  const half = TOWER.stages[2][2] / 2;
  const gableTriangle = [
    [-half, TOWER.shaftTop],
    [half, TOWER.shaftTop],
    [0, TOWER.shaftTop + TOWER.gableRise],
  ];
  const crossRoof = union([
    prismX(gableTriangle, -half, half),
    prismY(gableTriangle, -half, half),
  ]);
  const flare = Manifold.hull([
    ...octagon(half - 0.05, TOWER.shaftTop),
    ...octagon(TOWER.flareApothem, TOWER.flareTop),
  ]);
  const needle = Manifold.hull([
    ...octagon(TOWER.flareApothem, TOWER.flareTop),
    ...octagon(TOWER.tipApothem, TOWER.tip),
  ]);
  // Per zijde: twee galmgaten in de bovenste geleding en twee vensters in de
  // middelste, als blinde nissen.
  const faceNiches = (surfaceTop, surfaceMid) =>
    union([
      ...[-0.85, 0.85].map((x) => niche(0.7, 15.2, 17.6, surfaceTop, x)),
      ...[-0.85, 0.85].map((x) => niche(0.6, 10.0, 12.0, surfaceMid, x)),
    ]);
  const niches = union(
    [0, 90, 180, 270].map((deg) =>
      faceNiches(TOWER.stages[2][2] / 2, TOWER.stages[1][2] / 2).rotate([0, 0, deg]),
    ),
  );
  // Ingang met bovenlicht in de zuidzijde.
  const door = niche(1.9, 0, 2.6, TOWER.stages[0][2] / 2, 0, 0.4).rotate([0, 0, 180]);
  return union([shaft, crossRoof, flare, needle]).subtract(union([niches, door]));
})();
const tower = towerLocal.translate([TOWER.x, TOWER.y, 0]);

// ---------- samenstellen ----------
const church = union([
  hallWalls.subtract(northWallNiches),
  hallRoof,
  ...gables,
  ...dormers,
  chimney,
  annex,
  turret,
  bay,
  tower,
]);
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
  `NederPrint Gereformeerde Kerk Werkendam 1:${scale} mm Z-up toren=-Y`,
);
await writeFile(stlFile, buffer);
const bb = church.boundingBox();

await writeFile(
  path.join(outDir, `${SLUG}.json`),
  JSON.stringify(
    {
      name: "Gereformeerde Kerk Werkendam (1913-1945)",
      file: `${SLUG}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      groundOffsetMetres: -0.3,
      description:
        "Verdwenen gebouw: in april 1945 opgeblazen, op dezelfde plek staat sinds 1956 de Maranathakerk (BAG-pand 0870100000023348), die dit model niet vervangt. GLB in meters, Y omhoog volgens glTF; na omzetting naar Z omhoog ligt het hart van de kerkzaal op maaiveld in de oorsprong, X naar het oosten, Y naar het noorden (Sasdijk), toren en ingang op de zuidwesthoek richting -Y. RD = origin + x*xAxis + y*yAxis met yAxis = xAxis 90 graden linksom.",
      printFiles: [`${SLUG}-1-${scale}.stl`],
      buildYear: 1913,
      demolishedYear: 1945,
      realWorld: {
        hallWidthM: 2 * HW,
        hallDepthM: 2 * HD,
        eaveHeightM: EAVE,
        ridgeHeightM: RIDGE,
        gableApexM: +GABLE_APEX.toFixed(2),
        towerWidthM: TOWER.stages[0][2],
        towerShaftM: TOWER.shaftTop,
        spireTipM: TOWER.tip,
        architect: "H.J. Tiemens Jr., Arnhem",
      },
      sources: [
        "https://www.reliwiki.nl/index.php/Werkendam,_Hoogstraat_-_Gereformeerde_Kerk_(1912_-_1945)",
        "https://gereformeerdekerken.info/2020/11/12/de-gereformeerde-kerk-te-werkendam-2/",
        "Kadastraal minuutplan Werkendam sectie O blad 1, dienstjaar 1949 (omtrek van de verwoeste kerk op perceel 2111)",
        "RAF-luchtfoto 4/1698 nr. 3080, 3 februari 1945, schaal 1:7600",
        "Ansichtkaarten 'Sasdijk, Werkendam' en 'Werkendam, Geref. Kerk' (voor 1945)",
        "PDOK BAG en Kadastrale Kaart voor het inpassen van het minuutplan, EPSG:28992",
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
