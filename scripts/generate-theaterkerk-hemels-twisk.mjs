// Theaterkerk Hemels, Twisk. BAG en AHN in RD, met de nok als lokale +X-as.
// Schip en koor bestaan uit prisma's onder dakvlakken. 3D BAG (CC BY 4.0)
// en AHN 0,5 m leveren goot- en nokhoogtes; details zijn afgelezen op foto's.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "theaterkerk-hemels-twisk";
const base = 0;
const origin = [132913, 528528];
const angle = 7.77151 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.66;
const highEaves = 6.69;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -c / length);
  }, prism(outline, base, 50));
}

function gable(y, ridge, south, north) {
  return [[0, south, ridge - south * y], [0, -north, ridge + north * y]];
}

const westNave = roofed(rect(-17.92, -4.69, -6.94, 5.02), gable(0.13, 12.77, 1.33, 1.26));
const choirOutline = [[12.94, -4.69], [15.65, -3.32], [16.91, -1.31], [16.88, 1.82], [15.91, 3.64], [12.94, 5.25]];
const eastNaveOutline = [[-7.02, -4.69], ...choirOutline, [-7.02, 5.12]];
const eastRoof = gable(0.21, 14.30, 1.55, 1.51);
const choirPlanes = choirOutline.slice(0, -1).map(([x, y], i) => {
  const [nextX, nextY] = choirOutline[i + 1];
  const normal = [y - nextY, nextX - x];
  const rise = (14.30 - highEaves) / (normal[0] * (12.95 - x) + normal[1] * (0.21 - y));
  return [normal[0] * rise, normal[1] * rise, highEaves - rise * (normal[0] * x + normal[1] * y)];
});
const eastNave = roofed(eastNaveOutline, [...eastRoof, ...choirPlanes]);
const portal = roofed([[16.60, -1.33], [19.98, -1.02], [19.98, 1.42], [16.60, 1.79]], gable(0.19, 3.65, 1.06, 1.03));

// De lokale x-as van een geveldetail loopt langs de muur, +y uit de muur.
function recess(anchor, yaw, width, sill, spring, tip, depth = 0.36) {
  const half = width / 2;
  const outer = [[-half, sill], [half, sill], [half, spring], [0, tip], [-half, spring]];
  const innerTip = tip - depth * 1.45;
  const innerSpring = spring - depth * 1.12;
  const inner = [[-half, sill], [half, sill], [half, innerSpring], [0, innerTip], [-half, innerSpring]];
  return hull([...inner.map(([s, z]) => [s, -depth, z]), ...outer.map(([s, z]) => [s, 0, z]),
    ...outer.map(([s, z]) => [s, 0.16, z + 0.24])]).rotate([0, 0, yaw]).translate([...anchor, 0]);
}

function roundRecess([x, y], yaw, radius, height, depth) {
  function profile(outward, lift) {
    return Array.from({ length: 16 }, (_, i) => {
      const a = i * Math.PI / 8;
      return [radius * Math.cos(a), outward, height + lift + radius * Math.sin(a)];
    });
  }
  return hull([...profile(-depth, -1.45 * depth), ...profile(0.18, 0.27)])
    .rotate([0, 0, yaw]).translate([x, y, 0]);
}

function buttress(anchor, yaw, reach, shoulder) {
  const width = 0.93;
  const side = [[-0.18, 0], [reach, 0], [reach, shoulder - reach], [0.14, shoulder], [-0.18, shoulder]];
  return hull(side.flatMap(([y, z]) => [[-width / 2, y, z], [width / 2, y, z]]))
    .rotate([0, 0, yaw]).translate([...anchor, 0]);
}

const southBays = [-12.15, -5.85, 0.25, 5.15, 9.2];
const northBays = [-11.88, -6.00, 0.61, 5.28, 9.35];
const choirCorners = [
  [[12.93, -4.69], 194, 0.91],
  [[15.65, -3.32], 220, 0.89],
  [[16.91, -1.31], 249, 0.90],
  [[16.88, 1.82], 296, 0.90],
  [[15.91, 3.64], 332, 1.40],
  [[12.94, 5.25], -14, 0.93],
];
const churchButtresses = [
  ...southBays.map(x => buttress([x, -4.69], 180, 0.91, x < -7 ? 5.42 : 6.11)),
  ...northBays.map(x => buttress([x, 5.08 + 0.005 * x], 0, 1.01, x < -7 ? 5.20 : 6.10)),
  ...choirCorners.map(([anchor, yaw, reach]) => buttress(anchor, yaw, reach, 6.16)),
];

const westRoomWindows = [];
for (const [y, yaw] of [[-4.69, 180], [5.02, 0]]) {
  for (const x of [-16.30, -13.69, -10.52, -8.73]) {
    westRoomWindows.push(recess([x, y], yaw, 1.12, x === -8.73 ? 0.30 : 1.06, 2.71, 2.98));
  }
  for (const x of [-14.45, -10.55, -8.83]) {
    westRoomWindows.push(recess([x, y], yaw, 1.10, 4.02, 5.57, 5.87));
  }
}
const churchWindows = [
  ...westRoomWindows,
  ...[[-3.05, 0], [2.67, 1], [7.17, 1], [11.03, 1]].flatMap(([x, tall]) => [
    recess([x, -4.69], 180, 1.62, tall ? 1.83 : 2.16, 5.17, 6.22),
    recess([x + 0.16, 5.17], 0, 1.68, 1.84, 5.17, 6.22),
  ]),
  ...choirOutline.slice(0, -1).map(([x, y], i) => {
    const [nextX, nextY] = choirOutline[i + 1];
    const yaw = 180 + Math.atan2(nextY - y, nextX - x) * 180 / Math.PI;
    return recess([(x + nextX) / 2 - 0.015, (y + nextY) / 2], yaw, i === 2 ? 1.75 : 1.39, i === 2 ? 3.72 : 2.06, 5.29, 6.32);
  }),
  recess([18.80, 1.58], -6.7, 1.02, 0.10, 2.10, 2.55),
];

const towerCentre = [-20.67, 0.15];
const towerFoot = rect(-23.45, -2.86, -17.78, 3.14);
const middleStage = rect(-23.32, -2.71, -17.92, 3.00);
const belfry = rect(-23.16, -2.57, -18.05, 2.85);
const towerTop = 22.06;
const spireCentre = [-20.96, -0.02];
const spireHeight = 38.70;
const octagon = (centre, acrossX, acrossY) => {
  const [x, y] = centre, u = acrossX / 2, v = acrossY / 2, t = Math.SQRT2 - 1;
  return [[x - t * u, y - v], [x + t * u, y - v], [x + u, y - t * v], [x + u, y + t * v],
    [x + t * u, y + v], [x - t * u, y + v], [x - u, y + t * v], [x - u, y - t * v]];
};
const towerSpire = hull([...ring3(octagon(spireCentre, 4.44, 4.21), 21.84), [...spireCentre, spireHeight]]);
const towerPlinth = hull([...ring3(rect(-23.56, -2.98, -17.74, 3.26), base), ...ring3(towerFoot, 1.24)]);
const parapetOutline = rect(-23.28, -2.68, -17.93, 2.96);
const parapet = prism(parapetOutline, 21.94, 23.00)
  .subtract(prism(rect(-22.87, -2.28, -18.36, 2.56), 22.24, 23.05));
// De gemetselde borstwering krijgt blinde vakjes met een stijgende kap.
const towerSides = [
  [[towerCentre[0], -2.68], 180],
  [[towerCentre[0], 2.96], 0],
  [[-23.28, towerCentre[1]], 90],
  [[-17.93, towerCentre[1]], -90],
];
const parapetRecesses = towerSides.flatMap(([[x, y], yaw]) =>
  [-1.76, -0.88, 0, 0.88, 1.76].map(offset => {
    const angle = yaw * Math.PI / 180;
    return recess([x + offset * Math.cos(angle), y + offset * Math.sin(angle)], yaw, 0.55, 22.36, 22.63, 22.83, 0.17);
  }),
);
const towerBands = [
  hull([...ring3(towerFoot, 8.44), ...ring3(middleStage, 8.70)]),
  hull([...ring3(middleStage, 15.18), ...ring3(belfry, 15.45)]),
];
const tower = union([
  towerPlinth, prism(towerFoot, 0, 8.46), prism(middleStage, 8.68, 15.21),
  prism(belfry, 15.43, towerTop), ...towerBands, towerSpire,
  hull([...ring3(belfry, 21.70), ...ring3(parapetOutline, 21.94)]), parapet,
]);

const towerNiches = [];
for (const [side, [anchor, yaw]] of towerSides.entries()) {
  const r = yaw * Math.PI / 180;
  const at = (offset, radial) => [
    anchor[0] + offset * Math.cos(r) - radial * Math.sin(r),
    anchor[1] + offset * Math.sin(r) + radial * Math.cos(r),
  ];
  for (const offset of [-1.12, 1.12]) {
    towerNiches.push(recess(at(offset, side < 2 ? 0.14 : 0.17), yaw, 1.28, 15.55, 19.15, 20.48, 0.31));
    towerNiches.push(recess(at(offset, side < 2 ? 0.07 : 0.08), yaw, 1.04, 8.78, 13.11, 14.54, 0.32));
    towerNiches.push(recess(at(offset, -0.04), yaw, 0.72, 17.64, 18.72, 19.23, 0.40));
  }
}
towerNiches.push(
  recess([-23.46, 0.11], 90, 2.02, 0.18, 4.04, 5.48, 0.36),
  roundRecess([-23.44, 0.13], 90, 0.58, 4.23, 0.45),
);
for (const [[x, y], yaw] of [
  [[towerCentre[0], -2.57], 180],
  [[towerCentre[0], 2.85], 0],
  [[-23.16, towerCentre[1]], 90],
  [[-18.05, towerCentre[1]], -90],
]) {
  towerNiches.push(roundRecess([x, y], yaw, 0.69, 20.49, 0.18));
}
const churchSolid = union([westNave, eastNave, portal, ...churchButtresses, tower])
  .subtract(union([...churchWindows, ...towerNiches, ...parapetRecesses]));

if (churchSolid.status() !== "NoError" || churchSolid.decompose().length !== 1 || churchSolid.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder losse delen zijn.");
}
const overhangs = downFaces(churchSolid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:theaterkerk", churchSolid]],
  catalog: {
    name: "Theaterkerk Hemels (Twisk)",
    origin, xAxis, groundOffsetMetres: 0, groundHeight: groundNap,
    groundSamplePoints: [[-23, -3.3], [-20.5, 3.8], [-10, 5.75], [-10, -5.7], [1, -5.9], [1, 6.45]],
    replacesBuildings: ["NL.IMBAG.Pand.0420100000001077", "NL.IMBAG.Pand.0420100000015411"],
    description: "De lokale +X-as volgt de nok richting het vijfzijdige koor, met de gemetselde torenspits aan de westzijde en het koorportaal aan de Dorpsweg.",
    realWorld: { westelijkeNokM: 12.77, oostelijkeNokM: 14.30, torenspitsM: spireHeight, ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000001077",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000015411",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30714",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30715",
      "https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0026.php",
      "https://theaterkerkhemels.nl/historie/",
      "https://commons.wikimedia.org/wiki/Category:Hemels_Theaterchurch",
    ],
  },
});
