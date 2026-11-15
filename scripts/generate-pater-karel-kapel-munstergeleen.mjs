// Pater Karel Kapel in Munstergeleen (Sittard-Geleen): de kapel sinds 1954 in
// de vakwerkschuur van de watermolenhoeve waar Karel Houben (1821) geboren is,
// met het hele BAG-pand 1883100000051685 eromheen (molen- en woonvleugel).
// Gebouwstelsel: x langs de nok van de kapelschuur (noordwaarts, 79,8° in RD),
// y 90° linksom (west); z = 0 op NAP +50,9 m. Dakvlakken als planvergelijkingen
// z = a x + b y + c uit de 3D BAG (LoD2.2) en het AHN4-DSM, geregulariseerd.
import { union, prism, rect, box, hull, writeLandmark, scale, Manifold } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "pater-karel-kapel-munstergeleen";
const B = -0.3;
const O = [187994.5, 331918.5];
const axis = [0.17708, 0.9842];
const TOP = 12;

// z <= a x + b y + c voor elk vlak [a, b, c].
const roofed = (poly, planes) => {
  let s = prism(poly, B, TOP);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Vlak in een gedraaid stelsel: nok door p0 met richting theta (graden),
// t loodrecht erop (west positief), z = z0 + k t.
const tilted = (p0, theta, z0, k) => {
  const r = (theta * Math.PI) / 180;
  const n = [-Math.sin(r), Math.cos(r)];
  return [k * n[0], k * n[1], z0 - k * (n[0] * p0[0] + n[1] * p0[1])];
};

// BAG-contour van pand 1883100000051685 in het gebouwstelsel.
const FP = [[-6.58, 5.24], [-6.71, 2.52], [-10.09, 2.52], [-10.09, -3.31], [-4.09, -3.27], [-4.1, -7.05], [4.08, -7.35],
  [3.99, -4.87], [3.93, -3.45], [10.12, -2.28], [15.65, -2.77], [18.58, -2.98], [19.81, -3.07], [19.04, -5.77],
  [19.17, -5.81], [19.37, -5.18], [25.23, -7.03], [26.91, -0.75], [27.31, 0.73], [24.08, 1.49], [24.24, 2.94],
  [27.46, 2.46], [28.6, 6.97], [25.57, 7.9], [24.57, 8.21], [21.75, 8.74], [17.7, 9.49], [16.54, 4.69],
  [19.95, 3.89], [19.9, 3.69], [19.55, 2.21], [9.18, 2.97], [7.17, 2.95], [7.19, 5.3], [0.07, 5.5], [0.18, 5.2]];
const fpSolid = prism(FP, B - 1, TOP + 1);
const inFp = (s) => s.intersect(fpSolid);

// ---- kapelschuur: zadeldak met wolfseind op de witte zuidgevel ----
const RIDGE = 7.4; // nok NAP +58,3
const chapelE = [0, 1.1, RIDGE + 1.1 * 0.7]; // 48° naar oost
const chapelW = [0, -1, RIDGE - 0.7]; // 45° naar west
const southHip = [1.1, 0, 5.4 + 1.1 * 10.1]; // wolfseind, voet +5,4 op x = -10,1
const chapel = inFp(roofed(rect(-10.2, -3.5, 7.2, 2.5), [chapelE, chapelW, southHip]));
// Westelijke aanbouw onder doorlopend dakschild (35°), met open hoek aan de zuidkant.
const westAisle = roofed([[-10.1, 2.3], [7.2, 2.3], [7.19, 5.3], [0.07, 5.5], [-6.58, 5.24], [-10.1, 5.3]], [[0, -0.69, 4.2 + 0.69 * 2.5]]);
// Open afdak aan de oostkant van de zuidgevel, dakschild loopt door tot +1,85.
const eastAisle = roofed(rect(-10.1, -6.3, -4.0, -3.2), [[0, 0.85, 4.4 + 0.85 * 3.3]]);

// ---- dwarsvleugel met de vakwerkgevel en schuurdeur naar het erf (oost) ----
const crossS = [0.75, 0, RIDGE - 0.75 * 0.4]; // 37° naar zuid, nok op x = 0,4
const crossN = [-0.9, 0, RIDGE + 0.9 * 0.4]; // 42° naar noord
const crossHip = [0, 0.9, 5.7 + 0.9 * 7.3]; // wolfseind, voet +5,7 op de oostgevel
const cross = roofed([[-4.1, -0.7], [-4.1, -7.05], [4.08, -7.35], [3.99, -4.87], [3.93, -3.45], [4.0, -0.7]], [crossS, crossN, crossHip]);

// ---- molen-/woonvleugel naar het noorden (5,4° gedraaid), nok +6,6 ----
const NR = [8, 0.05], NTH = -5.4, NZ = 6.6;
const wingW = tilted(NR, NTH, NZ, -1); // 45° naar west
const wingE = tilted(NR, NTH, NZ, 1); // 45° naar oost
// Noordschild over de hele kop en noordhelling van de oostdwarsvleugel (39,5°).
const northHip = [-0.824, 0.209, 25.73];
const eastS = [0.715, -0.172, -9.91]; // zuidhelling oostdwarsvleugel (35,5°), nok +6,6
const wing = inFp(roofed(rect(4, -3.6, 30, 4.0), [wingW, wingE, northHip]));
const eastWing = inFp(roofed(rect(19, -7.6, 30, -1), [northHip, eastS]));
// Lage westaanbouw met flauw lessenaarsdak (15°) en steile oostkant naar de kilgoot.
const annex = inFp(roofed([[16, 3.0], [20.5, 3.0], [24.2, 2.6], [30, 2.3], [30, 10], [16, 10]], [[-0.024, -0.264, 5.88], [0.335, 1.527, -9.96]]));

// Schoorsteen op de nok bij de overgang naar de molenvleugel.
const chimney = box(6.25, -0.65, 5, 7.15, 0.25, 8.2);

let solid = union([chapel, westAisle, eastAisle, cross, wing, eastWing, annex, chimney]);

// Blinde nissen (0,35 m diep): schuurdeur in de vakwerkgevel, vensters.
const eastWallY = (x) => -7.05 + ((x + 4.1) * (-7.35 + 7.05)) / 8.18;
const niches = [
  box(-3.6, eastWallY(-1.9) - 0.6, 0, -0.2, eastWallY(-1.9) + 0.35, 3.2), // schuurdeur
  box(1.0, eastWallY(1.9) - 0.6, 0.9, 2.2, eastWallY(1.9) + 0.35, 2.1), // venster naast de deur
  ...[-4.5, -1, 2.5].map((x) => {
    const y = x < 0.07 ? 5.24 + ((x + 6.58) * 0.26) / 6.65 : 5.5 - ((x - 0.07) * 0.2) / 7.12;
    return box(x - 0.45, y - 0.35, 0.8, x + 0.45, y + 0.6, 1.8);
  }), // westgevel aanbouw
  ...[12, 15].map((x) => {
    const y = -2.28 + ((x - 10.12) * (-2.98 + 2.28)) / (18.58 - 10.12);
    return box(x - 0.5, y - 0.6, 0.9, x + 0.5, y + 0.35, 2.3);
  }), // oostgevel molenvleugel
];
solid = solid.subtract(union(niches));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
if (process.argv.includes("--dump")) {
  const at = process.argv[process.argv.indexOf("--dump") + 1];
  const mesh = solid.getMesh();
  await writeFile(at, JSON.stringify({ v: Array.from(mesh.vertProperties), n: mesh.numProp, t: Array.from(mesh.triVerts) }));
}

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kapel", solid]],
  catalog: {
    name: "Pater Karel Kapel Munstergeleen",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.55,
    groundSamplePoints: [[-11, -0.5], [-11, 1.5], [-11, 4], [-11, -5], [-7, -7], [-3, 6.2], [4, 6.2], [12, 3.8], [20, 10.3], [29.4, 5.5], [27.9, -1.5]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000051685"],
    description:
      "Kapel in de vakwerkschuur van de watermolenhoeve (kapel sinds 1954) met molen- en woonvleugel; oorsprong in de kapelschuur, x langs de nok noordwaarts, zadeldaken met wolfseinden als vlakken.",
    realWorld: { groundNapM: 50.9, chapelRidgeNapM: 58.3, crossRidgeNapM: 58.3, wingRidgeNapM: 57.5, eastGableHipEaveNapM: 56.6, footprintM2: 352 },
    sources: [
      "https://nl.wikipedia.org/wiki/Pater_Karelkapel",
      "https://www.openstreetmap.org/way/274639079",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000051685",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16044",
      "https://commons.wikimedia.org/wiki/Category:Molen_van_Carolus_Houben",
    ],
  },
});
const i = process.argv.indexOf("--out"),
  root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"),
  dir = path.join(root, slug),
  input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)),
  n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`),
  j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
