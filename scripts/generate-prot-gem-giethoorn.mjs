// Hervormde kerk met vrijstaande klokkenstoel te Giethoorn.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "prot-gem-giethoorn";
const origin = [201533.71, 528257.01];
const angle = 4.46 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.06;
const base = -0.37;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 20));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

const ridge = 12.51;
const apse = [[7.01, -4.66], [9.56, -1.68], [9.47, 2.06], [6.85, 4.66]];
const nave = roofed([[-8.78, -4.66], ...apse, [-8.78, 4.66]], [
  [-0.001, -1.353, 12.444],
  [-0.006, 1.327, 12.574],
  [-1.434, -1.393, 22.633],
  [-1.650, 1.239, 24.175],
  [-2.556, -0.076, 30.696],
]);
const chimneyFoot = rect(-9.24, -0.48, -8.29, 0.43);
const chimney = union([
  loft(rect(-8.77, -0.48, -8.29, 0.43), 11.45, chimneyFoot, 12.06),
  prism(chimneyFoot, z(12.06), z(13.01)),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inProfile = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.47 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.25 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.15)]);
}

function pointedNiche(point, normal, width, sill, head, rise, depth = 0.31) {
  const half = width / 2;
  const spring = head - rise;
  const profile = [
    [-half, sill], [half, sill], [half, spring],
    [0.83 * half, spring + 0.46 * rise], [0.51 * half, spring + 0.76 * rise], [0, head],
    [-0.51 * half, spring + 0.76 * rise], [-0.83 * half, spring + 0.46 * rise], [-half, spring],
  ];
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}
function niche(point, normal, width, sill, head, rise, depth = 0.30) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 10; i++) {
    const t = Math.PI * i / 10;
    profile.push([half * Math.cos(t), head - rise + rise * Math.sin(t)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

const openings = [
  niche([-8.78, 0.24], [-1, 0], 1.53, 1.17, 3.34, 0.42, 0.46),
  niche([-5.13, -4.66], [0, -1], 1.22, 1.08, 3.76, 0.37, 0.44),
];
for (const y of [-3.02, -2.04]) {
  openings.push(pointedNiche([-8.78, y], [-1, 0], 0.73, 1.57, 3.14, 0.38, 0.36));
}
for (const y of [-0.49, 0.43]) {
  openings.push(niche([-8.78, y], [-1, 0], 0.57, 8.67, 10.11, 0.33, 0.31));
}
for (const [y, sign] of [[-4.66, -1], [4.66, 1]]) {
  for (const x of [-6.87, -0.57, 6.05]) {
    openings.push(pointedNiche([x, y], [0, sign], 1.54, 3.82, 6.04, 0.73, 0.42));
  }
}
for (let i = 0; i < apse.length - 1; i++) {
  const [x0, y0] = apse[i];
  const [x1, y1] = apse[i + 1];
  const length = Math.hypot(x1 - x0, y1 - y0);
  const normal = [(y1 - y0) / length, -(x1 - x0) / length];
  openings.push(pointedNiche([(x0 + x1) / 2, (y0 + y1) / 2], normal, 1.47, 3.73, 6.02, 0.73, 0.42));
}
const church = union([nave, chimney]).subtract(union(openings));

// De twee open A-frames staan op afzonderlijke gemetselde poeren.
const legs = [];
for (const x of [-16.11, -14.10]) {
  for (const sign of [-1, 1]) {
    const atGround = -0.20 + sign * 4.13;
    const atRoof = -0.20 + sign * 0.48;
    const foot = rect(x - 0.59, atGround - 0.58, x + 0.59, atGround + 0.58);
    const beam = rect(x - 0.47, atGround - 0.48, x + 0.47, atGround + 0.48);
    const top = rect(x - 0.47, atRoof - 0.49, x + 0.47, atRoof + 0.49);
    legs.push(prism(foot, base, z(1.59)), loft(beam, 1.39, top, 8.58));
  }
  legs.push(prism(rect(x - 0.47, -0.71, x + 0.47, 0.24), base, z(8.81)));
}

// De dwarsregels rusten op de middenstijlen en schuine poten.
const crossbars = [];
for (const x of [-16.11, -14.10]) {
  const section = (y0, y1) => rect(x - 0.46, y0, x + 0.46, y1);
  crossbars.push(
    loft(section(-3.19, -2.88), 3.48, section(-2.45, -1.04), 5.34),
    loft(section(-0.67, 0.23), 4.42, section(-1.07, 0.68), 5.34),
    loft(section(2.40, 2.89), 3.56, section(0.65, 2.15), 5.34),
    prism(section(-2.42, 2.13), z(5.34), z(5.66)),
  );
}

const braceFoot = rect(-11.31, -0.75, -10.38, 0.17);
const braceCap = rect(-14.67, -0.75, -13.74, 0.17);
const shore = union([
  prism(braceFoot, base, z(1.46)),
  loft(braceFoot, 1.27, braceCap, 8.21),
]);

// De onderzijde verbreedt zich vanaf de stijlen naar de dakvoet.
const eave = 9.18;
const hood = [];
for (const [x, x0, x1] of [[-16.11, -16.70, -15.00], [-14.10, -15.03, -13.42]]) {
  hood.push(hull([
    ...ring3(rect(x - 0.46, -0.78, x + 0.46, 0.38), z(7.91)),
    ...ring3(rect(x0, -1.94, x1, 1.55), z(eave)),
    [x0, -0.18, z(11.20)], [x1, -0.18, z(11.20)],
  ]));
}
// De klok steunt op een naar binnen oplopende dwarsverbinding tussen de stijlen.
const bellCentre = [-15.10, -0.22];
const bellRim = circle(bellCentre, 0.66, 12);
const bellShoulder = circle(bellCentre, 0.46, 12);
const bellSupport = [
  loft(rect(-16.52, -0.63, -15.70, 0.17), 6.93, rect(-16.52, -0.91, -15.08, 0.47), 7.72),
  loft(rect(-14.53, -0.63, -13.69, 0.17), 6.93, rect(-15.13, -0.91, -13.69, 0.47), 7.72),
];
const bell = union([
  ...bellSupport,
  loft(bellRim, 7.72, bellShoulder, 8.29),
  prism(bellShoulder, z(8.27), z(9.05)),
]);
const bellFrame = union([...legs, ...crossbars, shore, ...hood, bell]);

const nodes = [["building:kerk", church], ["building:klokkenstoel", bellFrame]];
for (const [name, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1) {
    throw new Error(`${name}: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
  }
  const overhangs = downFaces(solid, base);
  if (overhangs.length) throw new Error(`Overhang bij ${name}: ${JSON.stringify(overhangs)}`);
}
if (church.genus() !== 0 || bellFrame.genus() !== 5) {
  throw new Error(`Onverwachte openingen in kerk of klokkenstoel: ${church.genus()}, ${bellFrame.genus()}.`);
}
if (union(nodes.map(([, solid]) => solid)).decompose().length !== 2) {
  throw new Error("De klokkenstoel moet van de kerk los blijven.");
}

await writeLandmark({
  slug, base, nodes,
  catalog: {
    name: "Prot. Gem. Giethoorn (Giethoorn)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-8.8, -5.7], [-7, 6], [-4, -6], [2, -6], [6, -6], [10.6, 0], [6, 5.7], [0, 5.9], [-18, 4], [-14, -3]],
    replacesBuildings: ["NL.IMBAG.Pand.1708100000029833", "NL.IMBAG.Pand.1708100000029834"],
    description: "Eenbeukige zaalkerk met driezijdig koor en vrijstaande open houten klokkenstoel aan het westen.",
    realWorld: {
      schipnokM: z(ridge), schoorsteenM: z(13.01), klokkenstoelnokM: z(11.20),
      ahnMaaiveldNAP: groundNap,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000029833",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000029834",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/10493",
      "https://giethoorn.protestantsekerk.net/default.aspx?lIntNavId=9722",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Giethoorn)",
    ],
  },
});
