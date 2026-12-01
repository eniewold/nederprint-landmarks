// Sint-Jacobus de Meerderekerk, Roosteren. Waterstaatskerk uit 1843,
// met ingebouwde vierkante toren, een doorlopend langsdak en een rond
// gesloten koor. Geometrie uit BAG, 3D BAG (CC BY 4.0), AHN en foto's.

import { Manifold, CrossSection, ccw, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "sint-jacobus-de-meerderekerk-roosteren";
const ORIGIN = [185082, 343848];
const ROTATION = 106.94 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 28.67;
const z = nap => nap - GROUND;

// +X richting het koor (NNW), +Y richting de WZW-langsgevel.
const HALL_FRONT = -18.76;
const NORTH_END = 11.17;
const RIDGE_Y = -1.83;
const RIDGE_NAP = 44.36;
const SPIRE_TIP_NAP = 64.05;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(70)));
}

const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const hall = [
  [HALL_FRONT, -9.79], [5.96, -10.02], [5.96, -6.57], [NORTH_END, -6.23],
  [NORTH_END, 3.08], [5.98, 3.08], [5.98, 6.61], [HALL_FRONT, 6.83],
];
const roof = [[-0.0041, -0.7779, 42.9246], [-0.0039, 0.7964, 45.7963], [0.700, 0, 51.49]];
const parts = [
  belowRoof(hall, roof),
  prism(hall, BASE, 0.49),
  // De aanbouwen in de kooroksels hebben eigen lage daken, met
  // aan de westzuidwestzijde twee aaneensluitende platte dakniveaus.
  belowRoof(rect(5.94, -10.04, 11.18, -6.49), [[-0.022, 0.644, 40.578], [-0.655, -0.001, 41.277], [0.62, 0, 30.39]]),
  belowRoof(rect(5.94, 3.03, 11.75, 6.66), [[-0.044, -0.544, 37.836], [-0.598, -0.013, 40.639]]),
  belowRoof(rect(5.97, 6.48, 10.83, 7.87), [[-0.008, -0.011, 32.181]]),
  belowRoof(rect(10.73, 4.78, 17.87, 10.43), [[0, -0.006, 32.963]]),
  belowRoof(rect(11.57, 0.74, 17.84, 4.86), [[0.005, 0.001, 32.278]]),
];

// Het ronde koor gebruikt de gemeten cirkelboog. De licht veranderende
// goothoogte sluit aan op beide langsvlakken van het schip. De aansluiting
// door de lage aanbouw blijft in het geheel doorlopend.
const APSE_CENTRE = [10.531, -1.438];
const APSE_RADIUS = 4.839;
function apsePoint(radius, degrees) {
  const rad = degrees * Math.PI / 180;
  return [APSE_CENTRE[0] + radius * Math.cos(rad), APSE_CENTRE[1] + radius * Math.sin(rad)];
}
function apsePlan(radius) {
  const curve = Array.from({ length: 41 }, (_, i) => apsePoint(radius, -82.4 + (164.8 * i) / 40));
  return [[10.26, curve[0][1]], ...curve, [10.26, curve.at(-1)[1]]];
}
const apse = apsePlan(APSE_RADIUS);
const apseInner = apsePlan(APSE_RADIUS - 0.018);
const apseRim = apsePlan(APSE_RADIUS + 0.17);
const apseEave = z(40.61);
parts.push(
  prism(apse, BASE, apseEave),
  loft(apseInner, apseEave - 0.40, apseRim, apseEave + 0.02),
  hull([...ring3(apse, apseEave - 0.015), [10.90, RIDGE_Y, z(44.33)]]),
  loft(apsePlan(APSE_RADIUS - 0.020), 0.25, apsePlan(APSE_RADIUS + 0.035), 0.44),
);

// De in de foto's herkenbare schoorsteen naast de halfronde kap.
const chimney = rect(10.46, 1.90, 11.47, 2.89);
parts.push(
  prism(chimney, BASE, z(44.52)),
  loft(chimney, z(44.28), rect(10.40, 1.84, 11.53, 2.95), z(44.68)),
);

const tower = { front: -20.01, rear: -12.28, east: -5.70, west: 2.60 };
const tx = (tower.front + tower.rear) / 2;
const ty = (tower.east + tower.west) / 2;
const towerPlan = rect(tower.front, tower.east, tower.rear, tower.west);
parts.push(
  prism(towerPlan, BASE, z(49.91)),
  prism(rect(tower.front - 0.035, tower.east - 0.055, tower.rear, tower.west + 0.055), BASE, 0.52),
  loft(towerPlan, z(44.97), rect(tower.front - 0.13, tower.east - 0.13, tower.rear + 0.13, tower.west + 0.13), z(45.29)),
);

const towerFaces = [
  { x: tower.front, y: ty, inward: 0, span: tower.west - tower.east },
  { x: tower.rear, y: ty, inward: 180, span: tower.west - tower.east },
  { x: tx, y: tower.east, inward: 90, span: tower.rear - tower.front },
  { x: tx, y: tower.west, inward: -90, span: tower.rear - tower.front },
];

// Elke torengevel heeft een gebroken kroonlijst boven een lage
// middengeveltop. De verschillende deelvlakken lopen door naar de
// voet van de leien achtkant, zonder losstaande lijstdelen.
function orient(solid, { x, y, inward }) {
  return solid.rotate([0, 0, inward]).translate([x, y, 0]);
}
function profileAlongX(profile, depth) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1]);
}
for (const face of towerFaces) {
  const h = face.span / 2;
  const line = [
    [-h, z(49.98)], [-0.73 * h, z(49.92)], [-0.53 * h, z(50.14)],
    [0, z(51.40)], [0.53 * h, z(50.14)], [0.73 * h, z(49.92)], [h, z(49.98)],
  ];
  const wallTop = [[-h, z(49.54)], [h, z(49.54)], ...line.slice().reverse()];
  parts.push(orient(profileAlongX(wallTop, 0.52), face));
  for (let i = 0; i + 1 < line.length; i++) {
    const edge = line.slice(i, i + 2);
    const lip = hull(edge.flatMap(([u, height]) => [
      [0.016, u, height - 0.34], [0.29, u, height - 0.34],
      [-0.145, u, height + 0.09], [0.29, u, height + 0.09],
    ]));
    parts.push(orient(lip, face));
  }
}

// Vierkant voetvlak, ingesnoerde achtkantige overgang en een lang
// gemeten spitsvlak. De laatste meters lopen langzaam toe naar een
// uiteinde van 0,9 mm op schaal 1:1000.
const oct = apothem => circle([-16.40, -1.80], apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const spireSlope = 6.39;
const taperStart = 58.50;
const spireRadiusAt = nap => (SPIRE_TIP_NAP - nap) / spireSlope;
const spireProfile = [
  [52.14, 1.91],
  [53.00, spireRadiusAt(53.00)],
  [taperStart, spireRadiusAt(taperStart)],
  [59.50, 0.7305], [60.50, 0.6258], [61.50, 0.5497],
  [62.50, 0.4970], [63.40, 0.4655], [SPIRE_TIP_NAP, 0.4500],
];
parts.push(loft(towerPlan, z(49.82), oct(spireProfile[0][1]), z(spireProfile[0][0])));
for (let i = 1; i < spireProfile.length; i++) {
  const [lowerNap, lowerApothem] = spireProfile[i - 1];
  const [upperNap, upperApothem] = spireProfile[i];
  parts.push(loft(oct(lowerApothem), z(lowerNap), oct(upperApothem), z(upperNap)));
}

// De hardstenen omlijsting van het hoofdportaal blijft één geheel
// met het torenlichaam, ook rond de schuine onderkant van de lijst.
const frontFrame = rect(tower.front - 0.11, ty - 1.48, tower.front + 0.17, ty + 1.48);
parts.push(
  prism(frontFrame, BASE, 3.71),
  loft(frontFrame, 3.48, rect(tower.front - 0.22, ty - 1.57, tower.front + 0.17, ty + 1.57), 3.82),
);

function roundArch(width, floor, spring) {
  const half = width / 2;
  const profile = [[-half, floor], [half, floor]];
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 16;
    profile.push([half * Math.cos(a), spring + half * Math.sin(a)]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.014;
  const incline = 2.18;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const arched = (x, y, inward, width, floor, spring, depth) =>
  recess(roundArch(width, floor, spring), depth, floor + 0.02, x, y, inward);
const oculus = (x, y, inward, height, radius, depth) =>
  recess(circle([0, height], radius, 24), depth, height - radius + 0.014, x, y, inward);

const cuts = [
  recess(rect(-1.04, 0.16, 1.04, 3.21), 0.35, 0.19, tower.front - 0.114, ty, 0),
  arched(tower.front, ty, 0, 2.54, 4.81, 7.22, 0.49),
];
for (const centre of [-7.70, 4.75]) {
  cuts.push(
    arched(HALL_FRONT, centre, 0, 3.42, 0.63, 6.74, 0.13),
    arched(HALL_FRONT, centre, 0, 1.57, 0.17, 2.42, 0.42),
  );
}
for (const face of towerFaces) {
  const radians = face.inward * Math.PI / 180;
  const [cosine, sine] = [Math.cos(radians), Math.sin(radians)];
  for (const offset of [-1.36, 1.36]) {
    const x = face.x - offset * sine;
    const y = face.y + offset * cosine;
    cuts.push(arched(x, y, face.inward, 1.42, z(45.98), z(48.28), 0.42));
  }
  cuts.push(oculus(face.x, face.y, face.inward, z(50.47), 0.46, 0.21));
}

for (const [frontY, backY, inward] of [[-9.79, -10.02, 90], [6.83, 6.61, -90]]) {
  const sign = inward === 90 ? 1 : -1;
  for (const x of [-16.30, -11.35, -6.40, -1.45, 3.50]) {
    const wall = frontY + (backY - frontY) * (x - HALL_FRONT) / (5.96 - HALL_FRONT);
    const face = wall - sign * 0.013;
    cuts.push(arched(x, face, inward, 3.85, 0.60, 6.92, 0.15));
    if (inward === -90 && x === -16.30) {
      cuts.push(oculus(x, wall + sign * 0.131, inward, 6.59, 0.81, 0.39));
      for (const offset of [-0.57, 0.57]) cuts.push(arched(x + offset, wall + sign * 0.131, inward, 0.66, 3.24, 4.59, 0.27));
    } else {
      cuts.push(arched(x, wall + sign * 0.131, inward, 1.79, 2.62, 6.03, 0.39));
    }
  }
}

for (const direction of [-58, 0, 57]) {
  const [x, y] = apsePoint(APSE_RADIUS + 0.015, direction);
  cuts.push(arched(x, y, direction + 180, 1.67, 3.92, 8.67, 0.43));
}
cuts.push(
  recess(rect(-0.49, 0.16, 0.49, 2.53), 0.29, 0.19, 11.18, -8.13, 180),
  recess(rect(-0.63, 0.23, 0.63, 1.79), 0.26, 0.25, 17.84, 3.26, 180),
  recess(rect(-0.74, 1.57, 0.74, 2.63), 0.25, 1.60, 17.87, 7.84, 180),
);

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify(diagnostics));
}
components.forEach(component => component.delete());

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Jacobus de Meerderekerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-22, 0], [-14, -12], [-12, 12], [0, -14], [0, 13], [14, 12]],
    replacesBuildings: ["NL.IMBAG.Pand.1711100000019015"],
    description: "Neoclassicistische kerk uit 1843 met één zadeldak, een rond koor, asymmetrische lage aanbouwen en een ingebouwde vierkante toren met ingesnoerde spits.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE_NAP,
      spireRoofTipNapM: SPIRE_TIP_NAP,
      ahnTowerPeakNapM: 63.22,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/28656",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/roosteren/jacobus-de-meerdere",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000019015",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});
