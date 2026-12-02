import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "oosterkerk-eindhoven";
const origin = [162155, 383458];
const angle = 6.65 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 16.40;
const base = -0.35;
const z = (nap) => nap - groundNap;

// Ieder dakvlak snijdt het eigen muurvolume, in het stelsel van de kerk.
function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(40)));
}
function saddle(axis, center, nap, near, far = near) {
  if (axis === "x") return [[near, 0, nap - near * center], [-far, 0, nap + far * center]];
  return [[0, near, nap - near * center], [0, -far, nap + far * center]];
}

// Hoofdkap met topgevel aan de Fazantlaan. De oostmuur volgt de drie
// inkassingen bij de smalle aanbouw en de voorgevel.
const naveRidge = 29.04;
const nave = roofed([
  [-5.94, -7.18], [3.99, -7.18], [4.57, 9.40], [4.57, 11.82], [4.17, 11.82],
  [4.17, 13.35], [4.42, 13.35], [4.42, 13.98], [1.54, 13.98],
  [1.54, 14.74], [-5.93, 14.74],
], saddle("x", -.99, naveRidge, 1.21, 1.22));
const eastWing = roofed(rect(-1.22, -.33, 8.76, 7.61), saddle("y", 3.80, 29.12, 1.47, 1.50));
const frontWing = roofed([
  [2.41, 7.61], [8.77, 7.61], [8.77, 11.67], [4.57, 11.06], [2.41, 11.06],
], saddle("y", 9.24, 25.69, 1.41, 1.43));
const rearWing = roofed([
  [2.40, -5.06], [8.75, -5.06], [8.76, -.33], [2.40, -.33],
], saddle("y", -2.46, 25.95, 1.39, 1.37));

// Het zuideinde loopt uit in een driezijdig schild. De twee achterliggende
// vlakke daken zijn afzonderlijke aanbouwen met een schuine rooilijn.
const southEnd = [
  [-5.63, -6.99], [3.52, -6.95], [3.18, -9.61], [2.88, -9.61], [.93, -11.06],
  [-2.30, -11.33], [-4.33, -9.70], [-4.34, -8.53], [-5.62, -8.53],
];
const southHip = roofed(southEnd, [
  ...saddle("x", -.99, naveRidge, 1.21, 1.22),
  [.15, 1.29, 38.67], [-.83, .91, 34.94], [1.01, .59, 33.73],
]);
const rearAnnexNap = 24.05;
const rearAnnex = prism([
  [2.99, -3.84], [5.52, -3.82], [6.22, -4.09], [5.81, -7.20],
  [7.14, -7.79], [4.53, -9.61], [3.03, -9.61],
], base, z(rearAnnexNap));
const lowAnnexNap = 19.46;
const lowAnnex = prism([
  [6.19, -4.05], [8.11, -4.67], [8.76, -5.06], [8.75, -6.66],
  [7.14, -7.79], [5.77, -7.20],
], base, z(lowAnnexNap));

// De ingebouwde hoektoren heeft een ondiepe vierkante schacht en zadeldak.
const towerRoofNap = 34.08;
const towerY = 13.65;
const bellTower = roofed(rect(-6.79, 12.43, -3.82, 14.75), saddle("y", towerY, towerRoofNap, 2.21, 2.36));
const pediment = hull([
  ...ring3(rect(-1.50, 14.51, -.51, 14.73), z(28.10)),
  ...ring3(rect(-1.43, 14.55, -.57, 14.85), z(28.51)),
  ...ring3(rect(-1.30, 14.57, -.70, 14.85), z(29.04)),
]);
const westPilaster = hull([
  ...ring3(rect(-5.94, 8.91, -5.60, 9.86), base),
  ...ring3(rect(-6.14, 8.91, -5.60, 9.86), z(17.06)),
  ...ring3(rect(-6.14, 8.91, -5.60, 9.86), z(22.40)),
  ...ring3(rect(-5.84, 8.91, -5.60, 9.86), z(23.05)),
]);
const entrance = union([
  box(-2.51, 14.65, base, .60, 14.93, z(19.72)),
  hull([
    ...ring3(rect(-2.51, 14.65, .60, 14.91), z(19.58)),
    ...ring3(rect(-2.45, 14.65, .54, 15.08), z(19.88)),
    ...ring3(rect(-2.38, 14.65, .47, 14.90), z(20.20)),
  ]),
]);

// De blinde nissen lopen naar binnen af, zodat het plafond 45 graden of
// steiler blijft. Louter decoratieve fijne tralies en de haan blijven weg.
function recess([x, y], [nx, ny], width, foot, apex, depth, crown) {
  const r = width / 2;
  const points = (d, drop) => {
    const contour = [[-r, foot], [r, foot], ...Array.from({ length: 11 }, (_, i) => {
      const a = Math.PI * i / 10;
      return [r * Math.cos(a), apex - crown * (1 - Math.sin(a)) - drop];
    })];
    return contour.map(([offset, nap]) => [x + nx * d - ny * offset, y + ny * d + nx * offset, z(nap)]);
  };
  return hull([...points(.16, -.19), ...points(0, 0), ...points(-depth, 1.2 * depth)]);
}
const north = [0, 1];
const east = [1, 0];
const niches = [
  recess([-.97, 14.93], north, 2.16, 16.62, 19.76, .68, 1.00),
  recess([-2.36, 14.74], north, .91, 20.60, 25.13, .32, .43),
  recess([-.97, 14.74], north, .96, 20.60, 26.10, .35, .46),
  recess([.40, 14.74], north, .91, 20.60, 25.13, .32, .43),
  recess([-.97, 14.74], north, .41, 26.91, 28.12, .23, .18),
  recess([-1.57, 14.74], north, .33, 27.01, 27.70, .20, .14),
  recess([-.37, 14.74], north, .33, 27.01, 27.70, .20, .14),
  recess([7.47, 11.48], [-.143, .990], 1.15, 16.61, 18.59, .32, .42),
  recess([6.46, 11.33], [-.143, .990], .66, 19.30, 20.48, .25, .30),
  recess([7.48, 11.48], [-.143, .990], .66, 19.30, 20.48, .25, .30),
  recess([2.62, 13.98], north, .90, 19.10, 23.45, .29, .45),
  recess([-5.25, 14.75], north, .91, 19.90, 23.25, .31, .45),
  recess([-5.28, 14.75], north, .96, 16.63, 18.42, .38, .44),
];
for (const x of [-6.00, -4.65]) {
  for (const z0 of [28.79, 29.57, 30.35]) {
    niches.push(recess([x, 14.75], north, .75, z0, z0 + .49, .24, .035));
  }
}
for (const [x, normal] of [[-6.79, [-1, 0]], [-3.82, east]]) {
  for (const [i, z0] of [29.56, 30.35, 31.14, 31.93].entries()) {
    niches.push(recess([x, towerY], normal, 1.18 - .14 * i, z0, z0 + .49, .23, .075));
  }
}
for (const [center, top] of [[-2.46, 23.93], [3.80, 26.02], [9.24, 23.84]]) {
  for (const off of [-.80, .80]) {
    niches.push(recess([8.76, center + off], east, .91, 20.35, top, .31, .43));
  }
}
const kerk = union([nave, eastWing, frontWing, rearWing, southHip, rearAnnex, lowAnnex,
  bellTower, pediment, westPilaster, entrance]).subtract(union(niches)).simplify(.003);
const overhangs = downFaces(kerk, base);
if (kerk.status() !== "NoError" || kerk.decompose().length !== 1 || kerk.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${kerk.status()}, ${kerk.decompose().length} delen, genus ${kerk.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0772100000290138";
await writeLandmark({
  slug, base, nodes: [["building:kerk", kerk]],
  catalog: {
    name: "Oosterkerk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-7, 1], [-6, -7], [-2, -12], [10, -5], [10, 2], [6, 13], [1, 15.8], [-5, 15.8]],
    replacesBuildings: [bag],
    description: "Voormalige Oosterkerk aan de Fazantlaan met ingebouwde zadeldaktoren, oostelijke dwarsgevels en een driezijdig dakschild. +X loopt langs de voorgevel naar het oosten.",
    realWorld: { groundNapM: groundNap, naveRidgeNapM: naveRidge, towerRoofRidgeNapM: towerRoofNap, rearAnnexRoofNapM: rearAnnexNap, lowAnnexRoofNapM: lowAnnexNap },
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://zoek.officielebekendmakingen.nl/gmb-2025-514694.html",
      "https://www.eindhoveninbeeld.com/photodetail.php?id=55198",
      "https://www.eindhoveninbeeld.com/photodetail.php?id=27380",
      "https://www.eindhoveninbeeld.com/photodetail.php?id=15380",
      "https://commons.wikimedia.org/wiki/File:Eindhoven_-_Fazantlaan_17_-_Oosterkerk.jpg",
      "https://bhic.nl/ontdekken/verhalen/de-h-antonius-van-paduakerk-in-eindhoven",
      "https://www.thisiseindhoven.com/nl/locaties/trifecta-sport",
    ],
  },
});
