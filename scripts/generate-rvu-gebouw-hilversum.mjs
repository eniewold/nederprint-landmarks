// Genereert een vereenvoudigd, gesloten 3D-model van het RVU-gebouw in
// Hilversum (Wim T. Schippersplein 7, Media Park; MVRDV, 1994-1997). Alle
// maten zijn meters op ware grootte.
//
//   node scripts/generate-rvu-gebouw-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-rvu-gebouw-hilversum.mjs --scale 500
//
// Het gebouw is één lange doos van cortenstaal, 80,1 x 15,8 m, die als een
// schacht in de flank van de heuvel is geschoven. Het dak is één hellend
// grasvlak (1,6 graden) dat aan het zuideinde gelijk ligt met de heuvelkruin
// en naar het noorden 2,2 m stijgt, terwijl het maaiveld daar 5,7 m zakt:
// - het zuidelijke deel ligt in een sleuf in de helling, met aan weerszijden
//   een verdiepte strook waarlangs de cortengevel één verdieping vrij staat;
// - het noordelijke deel (vanaf circa 51 m) zweeft op slanke kolommen boven een
//   verdiept lavaveld, met een glazen kopgevel over de volle hoogte;
// - een openbaar pad loopt over het dak, daalt halverwege in een sleuf van 2 m
//   breed met een trap door het gebouw af naar de entree (bordes) en komt
//   onder het zwevende deel uit.
//
// Gebouwstelsel (s, t): oorsprong midden op het zuideinde, s langs de as naar
// het noordnoordoosten (73,73 graden in RD, gemeten aan de dakranden in het
// AHN; de BAG-rechthoek ligt op 74,42), t haaks daarop naar het
// oostzuidoosten. Modelstelsel: oorsprong midden in de voetafdruk, +X = +s
// (naar het zwevende kopeind), +Y = -t (naar het westnoordwesten), Z omhoog
// met z = 0 op het lavaveld onder het kopeind (NAP +14,40 m).
//
// Bronnen: BAG-pand 0402100001617926 (voetafdruk), AHN DSM/DTM 0,5 m (PDOK
// WCS) in het gebouwstelsel uitgelezen voor het dakvlak, de dakranden, de
// trapsleuf, het daklicht en het maaiveld langs de voet, de PDOK-luchtfoto
// (Actueel_orthoHR) voor het pad, de trap, het daklicht en de lichtkoepels, het
// PDOK-terrein voor het niveau onder het gebouw, BGT voor het aansluitende
// voetpad, en beschrijvingen en foto's (alleen als referentie) voor de
// kolommen, de onderkant, de glazen kopgevel en de vensters.
import { Manifold, CrossSection, ccw, prism, rect, circle, union, check, downFaces, toStl, scale, flag } from "./efteling-kit.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "rvu-gebouw-hilversum";
const SOUTH_MID = [140053.372, 471785.061]; // midden van het zuideinde (RD)
const AXIS_DEG = 73.73; // lengteas, gemeten aan beide dakranden (AHN)
const S_DIR = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)];

// ---------- plattegrond (m, gebouwstelsel) ----------
const LENGTH = 80.1; // zuideinde tot de glazen kopgevel (BAG 80,13; AHN 80,1)
const HALF = 7.9; // halve breedte: 15,8 m (AHN-dakranden op -7,9 en +7,9)
const SC = LENGTH / 2; // modeloorsprong in het gebouwstelsel
const ORIGIN = [0, 1].map((i) => +(SOUTH_MID[i] + SC * S_DIR[i]).toFixed(2));
const X_AXIS = S_DIR.map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) ----------
const GROUND_NAP = 14.4; // lavaveld onder het zwevende deel (PDOK-terrein 14,37 tot 14,57)
const BASE = -3.0; // onderkant van het model, 3 m onder het lavaveld
const z = (nap) => nap - GROUND_NAP;
// Dakvlak: kleinste-kwadratenvlak door het AHN-DSM (3499 cellen, rms 0,03 m):
// NAP = 20,133 + 0,0279 s, zonder dwarshelling.
const ROOF = { nap0: 20.133, slope: 0.0279 };
const roofZ = (s) => z(ROOF.nap0) + ROOF.slope * s;
const FLOOR_NAP = 17.1; // bordes van de trap = vloer bij de entree (AHN)
const SOFFIT_NAP = 16.6; // onderkant van het zwevende deel (geschat: vloer min 0,5 m)
// Tot hier staat de doos in de helling; daarna zweeft ze. De lijn loopt
// scheef, zoals de hoogtelijn van +16,6 in het terrein: aan de westzijde op
// 49,5 m, aan de oostzijde op 52,5 m.
const LAND = { west: 49.5, east: 52.5 };
const TOP = 40; // bovengrens voor snijblokken

// ---------- trapsleuf ----------
// Sleuf van 2 m breed, 0,2 m west van de as (AHN: bodem van t = -1,1 tot
// +0,6), van de trapkop op het dak (s = 34,2) tot waar de trap onder het
// gebouw uitkomt (s = 54,7). Bovenarm 34,2 -> 44,6 (van het dak naar het
// bordes op +17,1), bordes tot 48,1, benedenarm tot +14,6 op 54,7 (AHN, per
// halve meter). Treden van circa 2,1 x 0,8 m in plaats van de werkelijke.
const SLOT = { t: [-1.2, 0.8], s0: 34.2, s1: 54.7, rim: 0.4 };
const STAIR = { landing: [44.6, 48.1], upperSteps: 5, lowerSteps: 3, footNap: 14.6 };

// ---------- zwevend deel ----------
// Kolommen: in het echt ronde stalen kolommen van circa 0,25 m; hier 1,2 m
// zodat ze op 1:1000 bestaan. Voorste rij onder de glazen kopgevel (foto: op
// 14, 56 en 84 procent van de breedte), daarachter drie paren.
const COLUMN_RADIUS = 0.6;
const COLUMNS = [
  [79.0, 5.7], [79.0, -0.95], [79.0, -5.4],
  [72.5, -5.5], [72.5, 5.5],
  [66.0, -5.5], [66.0, 5.5],
  [59.5, -5.5], [59.5, 5.5],
];

// ---------- gevels ----------
// Smalle verticale vensters in paren langs beide lange gevels: per paar één
// blinde nis. Ritme en maat naar foto's geschat, niet per venster gemeten.
const WINDOW = { first: 10.5, pitch: 4.2, count: 16, width: 1.4, napSill: 17.9, napHead: 19.8, depth: 0.3 };
const TALL_WINDOW = { s: 76.7, width: 1.0, napSill: 18.4, napHead: 21.2, depth: 0.3 }; // hoog venster bij het kopeind
// Glazen kopgevel als nis binnen de cortenrand, met de hoofdverdeling van de
// pui als reliëf: zes velden naast elkaar, een lage en een hoge strook.
const GLASS = { margin: 0.5, depth: 0.4, bays: 6, mullion: 0.35, band: 0.95, transom: 0.3 };

// ---------- dak ----------
const LAYER = 0.5; // dikte van de gras- en padlaag
const RIM = 0.5; // cortenrand rond het gras
const PATH_T = [-1.15, 0.75]; // betonnen pad van 1,9 m in het verlengde van de trap, van het zuideinde tot de trapkop
// Lichtkoepels [s, t, straal, hoogte]: zes grote (1,3 m) en een rij van vier
// kleine langs het pad (luchtfoto; in het echt 1,1 en 0,8 m doorsnee).
const DOMES = [
  [12.64, -2.09, 0.65, 0.4], [14.66, 4.2, 0.65, 0.4], [17.03, 4.16, 0.65, 0.4],
  [29.0, 3.4, 0.65, 0.4], [38.43, -4.18, 0.65, 0.4], [71.98, -4.34, 0.65, 0.4],
  [17.35, -1.85, 0.45, 0.3], [19.77, -1.85, 0.45, 0.3], [22.21, -1.85, 0.45, 0.3], [24.69, -1.85, 0.45, 0.3],
];
const DOME_KERB = 0.05;
// Daklicht met witte opstand bij het kopeind (luchtfoto 1,5 x 5,1 m; AHN:
// opstand 0,5 tot 1,0 m boven het dak, glas zonder meting): opstand van 0,8 m
// met het glas 0,3 m verdiept binnen een rand van 0,35 m.
const WELL = { s: [69.0, 74.1], t: [2.3, 3.9], height: 0.8, frame: 0.35, recess: 0.3 };

// ---------- hulpfuncties: gebouwstelsel -> modelstelsel ----------
const P = (s, t) => [s - SC, -t];
const planRect = (s0, t0, s1, t1) => rect(s0, t0, s1, t1).map(([s, t]) => P(s, t));
const block = (s0, t0, s1, t1, z0, z1) => prism(planRect(s0, t0, s1, t1), z0, z1);
// Prisma dwars op de as: profiel [s, z] in de langsdoorsnede, van t0 tot t1.
const across = (profile, t0, t1) =>
  Manifold.extrude(new CrossSection([ccw(profile)]), t1 - t0)
    .rotate([90, 0, 0])
    .translate([-SC, -t0, 0]);

// ---------- doos ----------
// Langsdoorsnede onder het dakvlak, massief tot de onderkant van het model;
// voorbij de landlijn blijft alleen de doos boven de onderkant (+16,6) over.
const bar = across(
  [
    [0, BASE],
    [LENGTH, BASE],
    [LENGTH, roofZ(LENGTH)],
    [0, roofZ(0)],
  ],
  -HALF,
  HALF,
);
const landSkew = (LAND.east - LAND.west) / (2 * HALF); // de landlijn loopt 1 m buiten de gevels door
const underSpace = prism(
  [P(LAND.west - landSkew, -HALF - 1), P(LENGTH + 1, -HALF - 1), P(LENGTH + 1, HALF + 1), P(LAND.east + landSkew, HALF + 1)],
  BASE - 1,
  z(SOFFIT_NAP),
);
const body = bar.subtract(underSpace);

// ---------- trap ----------
// Trapprofiel als punten [s, z] van de trapkop naar de voet.
const stairLine = [];
{
  const [l0, l1] = STAIR.landing;
  const top = roofZ(SLOT.s0);
  const upTread = (l0 - SLOT.s0) / STAIR.upperSteps;
  const upRise = (top - z(FLOOR_NAP)) / STAIR.upperSteps;
  for (let k = 0; k < STAIR.upperSteps; k++) {
    stairLine.push([SLOT.s0 + upTread * k, top - upRise * (k + 1)], [SLOT.s0 + upTread * (k + 1), top - upRise * (k + 1)]);
  }
  stairLine.push([l1, z(FLOOR_NAP)]);
  const downTread = (SLOT.s1 - l1) / STAIR.lowerSteps;
  const downRise = (z(FLOOR_NAP) - z(STAIR.footNap)) / STAIR.lowerSteps;
  for (let k = 0; k < STAIR.lowerSteps; k++) {
    stairLine.push([l1 + downTread * k, z(FLOOR_NAP) - downRise * (k + 1)], [l1 + downTread * (k + 1), z(FLOOR_NAP) - downRise * (k + 1)]);
  }
}
// Sleuf: alles boven de trap weg, van het dak tot de treden.
const slotCut = across([[SLOT.s0, TOP], ...stairLine, [SLOT.s1, TOP]], SLOT.t[0], SLOT.t[1]);
// De laatste treden staan vrij onder het zwevende deel, als blok tot de voet.
const stairFoot = across(
  [
    [LAND.west, BASE],
    [SLOT.s1, BASE],
    [SLOT.s1, z(STAIR.footNap)],
    [LAND.west, z(STAIR.footNap)],
  ],
  SLOT.t[0],
  SLOT.t[1],
);

// ---------- kolommen ----------
const columns = COLUMNS.map(([s, t]) => prism(circle(P(s, t), COLUMN_RADIUS, 24), BASE, z(SOFFIT_NAP) + 0.3));

// ---------- gevelnissen ----------
const niches = [];
for (const side of [-1, 1]) {
  const t0 = side * (HALF - WINDOW.depth);
  const t1 = side * (HALF + 0.6);
  for (let k = 0; k < WINDOW.count; k++) {
    const c = WINDOW.first + WINDOW.pitch * k;
    niches.push(block(c - WINDOW.width / 2, Math.min(t0, t1), c + WINDOW.width / 2, Math.max(t0, t1), z(WINDOW.napSill), z(WINDOW.napHead)));
  }
  const tt0 = side * (HALF - TALL_WINDOW.depth);
  niches.push(
    block(TALL_WINDOW.s - TALL_WINDOW.width / 2, Math.min(tt0, t1), TALL_WINDOW.s + TALL_WINDOW.width / 2, Math.max(tt0, t1), z(TALL_WINDOW.napSill), z(TALL_WINDOW.napHead)),
  );
}
// Glazen kopgevel: één nis over de volle breedte en hoogte binnen de cortenrand.
{
  const [t0, t1] = [-HALF + GLASS.margin, HALF - GLASS.margin];
  const [z0, z1] = [z(SOFFIT_NAP) + GLASS.margin, roofZ(LENGTH) - GLASS.margin];
  const bay = (t1 - t0 - (GLASS.bays - 1) * GLASS.mullion) / GLASS.bays;
  const rows = [
    [z0, z0 + GLASS.band],
    [z0 + GLASS.band + GLASS.transom, z1 - GLASS.band - GLASS.transom],
    [z1 - GLASS.band, z1],
  ];
  for (let k = 0; k < GLASS.bays; k++) {
    const a = t0 + k * (bay + GLASS.mullion);
    for (const [r0, r1] of rows) niches.push(block(LENGTH - GLASS.depth, a, LENGTH + 0.6, a + bay, r0, r1));
  }
}

// ---------- dakdetails ----------
// Vlak evenwijdig aan het dak, `lift` erboven: alles daaronder blijft.
const underRoof = (solid, lift) => {
  const n = Math.hypot(ROOF.slope, 1);
  // z <= roofZ(s) + lift met s = x + SC
  return solid.trimByPlane([ROOF.slope / n, 0, -1 / n], -(roofZ(SC) + lift) / n);
};
const wellOuter = [WELL.s[0], WELL.t[0], WELL.s[1], WELL.t[1]];
const wellKerb = underRoof(block(...wellOuter, roofZ(WELL.s[0]) - 1, TOP), WELL.height);
// Het glas: alles boven een vlak 0,3 m onder de bovenkant van de opstand weg.
const wellGlass = block(WELL.s[0] + WELL.frame, WELL.t[0] + WELL.frame, WELL.s[1] - WELL.frame, WELL.t[1] - WELL.frame, BASE, TOP).subtract(
  underRoof(block(WELL.s[0] - 1, WELL.t[0] - 1, WELL.s[1] + 1, WELL.t[1] + 1, BASE - 1, TOP + 1), WELL.height - WELL.recess),
);
const domes = DOMES.map(([s, t, r, h]) =>
  Manifold.sphere(1, 32)
    .scale([r, r, h + 0.2])
    .translate([...P(s, t), roofZ(s) - 0.2])
    .intersect(prism(circle(P(s, t), r + 1, 8), roofZ(s) - 0.3, TOP)),
);

// ---------- samenvoegen ----------
const core = union([body.subtract(slotCut), stairFoot]).subtract(union(niches));
const shell = union([core, ...columns]);

// Gras en pad zijn de bovenste 0,5 m van het dak; de doos houdt daaronder op.
// Zo delen de onderdelen geen bovenvlak (geen z-fighting) en tellen de
// volumes op tot het geheel.
const cs = (pts) => new CrossSection([ccw(pts)]);
const roofField = cs(planRect(RIM, -HALF + RIM, LENGTH - RIM, HALF - RIM));
const pathPlan = cs(planRect(0, PATH_T[0], SLOT.s0, PATH_T[1]));
const grassPlan = roofField
  .subtract(cs(planRect(-1, PATH_T[0], SLOT.s0, PATH_T[1])))
  .subtract(cs(planRect(SLOT.s0 - SLOT.rim, SLOT.t[0] - SLOT.rim, SLOT.s1 + SLOT.rim, SLOT.t[1] + SLOT.rim)))
  .subtract(cs(planRect(...wellOuter)))
  .subtract(CrossSection.union(DOMES.map(([s, t, r]) => cs(circle(P(s, t), r + DOME_KERB, 32)))));
// Laag tussen dakvlak - 0,5 m en ruim erboven, dwars over de volle breedte.
const layerCut = across(
  [
    [-1, roofZ(-1) - LAYER],
    [LENGTH + 1, roofZ(LENGTH + 1) - LAYER],
    [LENGTH + 1, TOP],
    [-1, TOP],
  ],
  -HALF - 1,
  HALF + 1,
);
const column = (plan) => Manifold.extrude(plan, TOP - BASE + 2).translate([0, 0, BASE - 1]);
const grassCut = layerCut.intersect(column(grassPlan));
const pathCut = layerCut.intersect(column(pathPlan));
const grass = shell.intersect(grassCut).asOriginal();
const footpath = shell.intersect(pathCut).asOriginal();
const finish = (solid) => union([solid.subtract(grassCut).subtract(pathCut), wellKerb, ...domes]).subtract(wellGlass);
const building = finish(shell).asOriginal();

const nodes = [
  ["building:RVU-gebouw cortenstalen doos met trapsleuf, kolommen en glazen kopgevel", building],
  ["vegetation:grasdak", grass],
  // Het pad over het dak zit niet in de BGT (het pand ligt eronder); de
  // attributen zijn die van het aansluitende voetpad op de heuvelkruin
  // (BGT-wegdeel G0402.ccb242c5b9c14aed8013568729caf5cd).
  ["road:voetpad", footpath, { bgt_functie: "voetpad", bgt_fysiekvoorkomen: "open verharding" }],
];

// ---------- controles ----------
const report = check(nodes, BASE);
const whole = union(nodes.map(([, solid]) => solid));
if (whole.status() !== "NoError") throw new Error(`Geheel kapot: ${whole.status()}`);
const pieces = whole.decompose();
if (pieces.length !== 1) throw new Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
const sum = nodes.reduce((total, [, solid]) => total + solid.volume(), 0);
if (Math.abs(sum - whole.volume()) > 0.5) throw new Error(`Onderdelen overlappen: ${sum.toFixed(2)} tegen ${whole.volume().toFixed(2)} m3`);
console.log("ondervlakken > 10 m2 (gebouw):", JSON.stringify(downFaces(building, BASE).filter((g) => g.area > 10)));

// ---------- printvorm voor de losse STL ----------
// De vlakke onderkant van het zwevende deel print niet zonder steun. In de
// losse STL staat de doos daarom op een teruggelegde voet die onder 45 graden
// uitloopt naar de onderrand, zonder de kolommen: de doos blijft als zwevend
// volume leesbaar. De GLB houdt de open vorm met kolommen; de export van de
// webshop vult zelf op.
const soffit = z(SOFFIT_NAP);
const printFoot = Manifold.hull([
  ...planRect(LAND.west - 0.5, -HALF + soffit, LENGTH - soffit, HALF - soffit).flatMap(([x, y]) => [[x, y, BASE], [x, y, 0]]),
  ...planRect(LAND.west - 0.5, -HALF, LENGTH, HALF).map(([x, y]) => [x, y, soffit + 0.05]),
]).subtract(slotCut);
const printModel = union([finish(core), grass, footpath, printFoot]).asOriginal();
if (printModel.status() !== "NoError" || printModel.decompose().length !== 1) throw new Error("Printvorm kapot");

// ---------- GLB (glTF 2.0, meters, Y omhoog, attributen in extras) ----------
function toGlb(namedParts, generator) {
  const chunks = [];
  let byteLength = 0;
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const gltfNodes = [];
  const pushView = (typedArray, target) => {
    const bytes = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const padded = Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
    bufferViews.push({ buffer: 0, byteOffset: byteLength, byteLength: bytes.length, target });
    chunks.push(padded);
    byteLength += padded.length;
    return bufferViews.length - 1;
  };
  for (const [name, solid, attributes] of namedParts) {
    // Vertexnormalen met scherpe randen boven 40 graden.
    const mesh = solid.calculateNormals(0, 40).getMesh();
    const stride = mesh.numProp;
    const count = mesh.vertProperties.length / stride;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    const v = mesh.vertProperties;
    for (let i = 0; i < count; i++) {
      // Z omhoog (model) naar Y omhoog (glTF): (x, y, z) -> (x, z, -y).
      const p = [v[i * stride], v[i * stride + 2], -v[i * stride + 1]];
      const n = stride >= 6 ? [v[i * stride + 3], v[i * stride + 5], -v[i * stride + 4]] : [0, 1, 0];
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
    meshes.push({ name, primitives: [{ attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, mode: 4 }] });
    gltfNodes.push({ name, mesh: meshes.length - 1, ...(attributes ? { extras: { attributes } } : {}) });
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
  return Buffer.concat([header, chunkHeader(jsonPadded.length, 0x4e4f534a), jsonPadded, chunkHeader(bin.length, 0x004e4942), bin]);
}

// ---------- wegschrijven ----------
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), slug);
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, `${slug}.glb`), toGlb(nodes, `NederPrint generate-${slug}.mjs (manifold-3d)`));

const stlName = `${slug}-1-${scale}.stl`;
{
  const solid = printModel.translate([0, 0, -BASE]);
  const { buffer, triangles } = toStl(solid, `NederPrint RVU-gebouw Hilversum 1:${scale} mm Z-up printvorm`);
  await writeFile(path.join(outDir, stlName), buffer);
  const bb = solid.boundingBox();
  report.stl = {
    file: stlName,
    status: solid.status(),
    genus: solid.genus(),
    triangles,
    volumeCm3: +((solid.volume() / scale ** 3) * 1e6).toFixed(2),
    extraVsModelPct: +((solid.volume() / whole.volume() - 1) * 100).toFixed(2),
    sizeMm: [0, 1, 2].map((i) => +(((bb.max[i] - bb.min[i]) * 1000) / scale).toFixed(1)),
  };
}
report.whole = { genus: whole.genus(), parts: pieces.length, triangles: whole.numTri(), volumeM3: +whole.volume().toFixed(1) };

const gp = (s, t) => P(s, t).map((c) => +c.toFixed(2));
const grassArea = +grassPlan.area().toFixed(0);
await writeFile(
  path.join(outDir, `${slug}.json`),
  JSON.stringify(
    {
      name: "RVU-gebouw",
      file: `${slug}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: ORIGIN,
      xAxis: X_AXIS,
      // 0,1 m omhoog: het dak ligt aan het zuideinde gelijk met de heuvelkruin
      // (PDOK-terrein daar 5,67 tot 5,81 m boven het laagste meetpunt, het dak
      // 5,73 m). Met deze marge dekt het terrein het gras en het pad niet af.
      groundOffsetMetres: 0.1,
      // Het lavaveld onder het zwevende deel (PDOK-terrein 57,55 tot 57,75 m
      // ellipsoïdisch = NAP +14,38 tot +14,58). De sleuf in de helling ligt 3 m
      // hoger en de heuvelkruin 5,7 m: daar wordt niet bemonsterd.
      groundSamplePoints: [gp(62, -4), gp(62, 4), gp(70, -4), gp(70, 4), gp(77, 0)],
      groundHeight: 57.55,
      replacesBuildings: ["NL.IMBAG.Pand.0402100001617926"],
      description:
        "Oorsprong midden in de voetafdruk, z = 0 op het lavaveld onder het zwevende kopeind (NAP +14,40 m), +X op 73,73 graden in RD langs de as naar het noordnoordoosten (het kopeind), +Y naar het westnoordwesten; cortenstalen doos van 80,1 x 15,8 m met één hellend grasdak van NAP +20,13 m aan het zuideinde (gelijk met de heuvelkruin) tot +22,37 m aan het kopeind; tot 49,5 m (west) en 52,5 m (oost) staat de doos in de helling, daarna zweeft ze met de onderkant op +16,6 m op negen kolommen boven het lavaveld, met een glazen kopgevel; op de as een betonnen pad over het dak en vanaf 34,2 m een sleuf van 2 m met de trap naar het bordes (+17,1 m) en verder naar onder het gebouw. Drie nodes: building (de doos), vegetation (het gras, de bovenste 0,5 m van het dak binnen een cortenrand) en road (het pad, met de attributen van het aansluitende BGT-voetpad). Voetafdruk uit de BAG, as, dakvlak, sleuf en trap uit het AHN, pad en lichtkoepels uit de luchtfoto; onderkant, kolommen en vensters geschat.",
      printFiles: [stlName],
      realWorld: {
        groundNapM: GROUND_NAP,
        roofNapM: [ROOF.nap0, +(ROOF.nap0 + ROOF.slope * LENGTH).toFixed(2)],
        roofSlopeDegrees: +((Math.atan(ROOF.slope) * 180) / Math.PI).toFixed(2),
        footprintM: [LENGTH, 2 * HALF],
        axisDegrees: AXIS_DEG,
        floorNapM: FLOOR_NAP,
        soffitNapM: SOFFIT_NAP,
        hoverFromM: [LAND.west, LAND.east],
        heightAboveLavaFieldM: +roofZ(LENGTH).toFixed(2),
        stairSlotM: { width: SLOT.t[1] - SLOT.t[0], from: SLOT.s0, to: SLOT.s1, landing: STAIR.landing },
        columns: COLUMNS.length,
        roofDomes: DOMES.length,
        grassAreaM2: grassArea,
        estimates: [
          "onderkant van het zwevende deel op NAP +16,6 m (vloer +17,1 op het bordes min 0,5 m); het AHN ziet de onderkant niet",
          "begin van het zwevende deel op 49,5 m (west) tot 52,5 m (oost), waar het PDOK-terrein onder de onderkant zakt",
          "kolommen: negen stuks van 1,2 m in plaats van circa 0,25 m, voorste rij naar een foto, de rest als paren om de 6,5 m",
          "vensters: zestien nissen van 1,4 x 1,9 m per lange gevel om de 4,2 m en één hoog venster bij het kopeind, naar foto's en niet per venster gemeten",
          "glazen kopgevel als nissen van 0,4 m diep binnen een cortenrand van 0,5 m: zes velden en drie stroken in plaats van de werkelijke fijnere verdeling",
          "traptreden van circa 2,1 x 0,8 m in plaats van de werkelijke treden; de laatste treden als blok tot de voet",
          "lichtkoepels 1,3 en 0,9 m in plaats van 1,1 en 0,8 m, 0,4 en 0,3 m hoog; de rij van vier kleine 0,25 m verder van het pad dan gemeten",
          "daklicht bij het kopeind: opstand 0,8 m (AHN 0,5 tot 1,0), glas 0,3 m verdiept",
          "gras- en padlaag 0,5 m dik, cortenrand 0,5 m",
        ],
      },
      sources: [
        "PDOK BAG pand 0402100001617926 (1997), BGT (pand G0402.6101dec606f945afb4ffb21e299a141f, voetpad G0402.ccb242c5b9c14aed8013568729caf5cd), Actueel_orthoHR en het PDOK-terrein; 2026-12-06",
        "AHN DSM en DTM 0,5 m via de PDOK-WCS (service.pdok.nl/rws/ahn/wcs/v1_0, dsm_05m en dtm_05m)",
        "https://www.wikidata.org/wiki/Q125679019",
        "https://www.architectuur.org/bouwwerk/362/RVU_gebouw.html (MVRDV 1994-1997, cortenstaal, 76,15 x 15,8 m, pad door het gebouw, lavatuin eronder)",
        "https://www.archiweb.cz/en/b/sidlo-ntr-drive-rvu (beschrijving: één bouwlaag, zwevend boven het lavaveld, entree halverwege de trap)",
        "https://stephenvaradyarchitraveller.com/2016/06/10/hilversum-rvu-tv-offices-netherlands/ (foto's, alleen als visuele referentie voor kolommen, onderkant, kopgevel en vensters)",
      ],
    },
    null,
    2,
  ),
);
console.log(JSON.stringify({ ...report, origin: ORIGIN, xAxis: X_AXIS, grassAreaM2: grassArea }, null, 2));
