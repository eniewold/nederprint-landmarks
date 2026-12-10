import {
  circle, dome, hull, prism, ring3, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "sint-jan-de-doper-waalwijk";
const base = -0.3;
const origin = [132880.18125, 411243.77225];
const groundHeight = 2.274;
const central = [27.65, 39.05];
const towerCentre = [15.65, 61.82];

const footprint = [
  [0.01, 40.67], [4.35, 38.61], [4.55, 36.04], [0.58, 33.35], [0.59, 33.17],
  [11.47, 28], [17.27, 19.45], [17.36, 18.31], [20.72, 15.41],
  [21.22, 8.91], [22.72, 9.02], [23.43, 0], [38.13, 1.15], [37.51, 9.49],
  [38.99, 9.61], [38.70, 11.15], [40.07, 11.26], [39.71, 15.90],
  [41.26, 16.02], [41.35, 17.63], [38.78, 17.44], [41.07, 20.09],
  [40.96, 21.41], [45.44, 30.81], [55.28, 37.49], [55.26, 37.68],
  [50.92, 39.74], [50.73, 42.27], [54.68, 44.95], [43.78, 50.30],
  [36.87, 60.41], [38.14, 63.29], [36.34, 65.95], [33.09, 66.06],
  [30.08, 62.36], [27.58, 63.55], [28.53, 68.24], [27.78, 68.38],
  [27.05, 63.66], [24.32, 63.45], [22.75, 67.96], [22.29, 68.18],
  [23.75, 63.28], [21.43, 61.7], [17.41, 65.22], [13.33, 64.89],
  [11.56, 61.16], [14.35, 57.04], [9.82, 47.51], [0, 40.84],
];

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function capsule(centre, radius, length, angle) {
  const rad = angle * Math.PI / 180;
  const step = Math.PI / 12;
  return Array.from({ length: 26 }, (_, index) => {
    const right = index < 13;
    const theta = (right ? -Math.PI / 2 + index * step : Math.PI / 2 + (index - 13) * step);
    const x = (right ? 1 : -1) * length / 2 + radius * Math.cos(theta);
    const y = radius * Math.sin(theta);
    return [centre[0] + x * Math.cos(rad) - y * Math.sin(rad),
      centre[1] + x * Math.sin(rad) + y * Math.cos(rad)];
  });
}

// De koperen daken zijn omwentelingsprofielen. De dwarsarmen verlengen
// hetzelfde profiel tussen de twee afgeronde uiteinden.
function cappedVolume({ at, radius, length = 0, angle = 0, eave, peak }) {
  const outline = length === 0 ? circle(at, radius, 24) : capsule(at, radius, length, angle);
  const height = peak - eave;
  const profile = [[1, 0], [0.98, 0.22], [0.86, 0.49], [0.64, 0.72], [0.38, 0.9], [0, 1]];
  const roof = length === 0
    ? dome(at, profile.map(([r, h]) => [r * radius, eave + h * height]), 24)
    : union(profile.slice(1).map(([r, h], i) => loft(
      capsule(at, radius * profile[i][0], length, angle),
      capsule(at, Math.max(r * radius, 0.001), length, angle),
      eave + profile[i][1] * height, eave + h * height,
    )));
  return union([prism(outline, base, eave + 0.02), roof]);
}

const surrounding = [
  { at: [26.1, 54.45], radius: 5.42, length: 4.2, angle: 94, eave: 13.1, peak: 23.8 },
  { at: [29.0, 23.0], radius: 5.58, length: 3.9, angle: 94, eave: 12.35, peak: 20.45 },
  { at: [43.05, 40.45], radius: 4.1, length: 8.9, angle: 6, eave: 10.1, peak: 16.8 },
  { at: [11.2, 37.8], radius: 4.02, length: 8.3, angle: 5, eave: 10.1, peak: 16.73 },
  { at: [25.85, 6.28], radius: 2.95, length: 5.9, angle: 94, eave: 7.65, peak: 11.88 },
  { at: [34.35, 6.42], radius: 2.95, length: 5.9, angle: 94, eave: 7.65, peak: 11.87 },
  { at: [21.0, 23.6], radius: 3.5, length: 3.5, angle: 4, eave: 9.35, peak: 16.72 },
  { at: [37.55, 24.7], radius: 3.52, length: 3.1, angle: 4, eave: 9.35, peak: 16.73 },
  { at: [20.6, 17.9], radius: 2.03, eave: 12.7, peak: 16.98 },
  { at: [20.8, 10.7], radius: 1.85, eave: 13.2, peak: 16.7 },
  { at: [38.55, 11.31], radius: 1.85, eave: 13.2, peak: 16.75 },
  { at: [18.85, 29.7], radius: 3.48, eave: 10.1, peak: 16.4 },
  { at: [37.65, 30.6], radius: 3.46, eave: 10.1, peak: 16.55 },
  { at: [16.95, 52.75], radius: 3.65, eave: 10.1, peak: 16.71 },
  { at: [35.55, 54.75], radius: 3.82, length: 2.4, angle: 5, eave: 9.8, peak: 16.76 },
  { at: [36.45, 47.8], radius: 3.48, eave: 10.1, peak: 16.5 },
  { at: [35.0, 62.71], radius: 2.70, eave: 14.85, peak: 18.0 },
];

const churchWalls = prism(footprint, base, 7.25);
const planMask = prism(footprint, base, 28);
const cappedArms = union(surrounding.map(cappedVolume)).intersect(planMask);

// De hoofdkoepel heeft twaalf dakvelden op een gefacetteerde vensterdrum.
const drumPhase = Math.PI / 12 + 0.08;
const drum = circle(central, 11.05, 12, drumPhase);
const cap = circle(central, 10.65, 12, drumPhase);
const inner = circle(central, 10.36, 12, drumPhase);
const capProfile = [[10.36, 22.25], [10.22, 26.1], [9.50, 29.8], [8.12, 33.4],
  [6.36, 36.6], [4.13, 38.94], [2.4, 40.24], [0.63, 41.16], [0, 41.5]];
const mainDome = union([
  prism(drum, base, 20.12),
  loft(drum, cap, 20, 20.75),
  loft(cap, inner, 20.73, 22.27),
  dome(central, capProfile, 12).translate([-central[0], -central[1], 0])
    .rotate([0, 0, drumPhase * 180 / Math.PI]).translate([...central, 0]),
]);

const phase = -0.20;
const shaft = circle(towerCentre, 4.1, 6, phase);
const bell = circle(towerCentre, 3.05, 6, phase);
const lantern = circle(towerCentre, 2.0, 6, phase);
const tower = union([
  prism(shaft, base, 49.9),
  loft(shaft, bell, 49.86, 52.15),
  prism(bell, 52.13, 57.85),
  loft(bell, lantern, 57.82, 61.1),
  prism(lantern, 61.06, 63.85),
  dome(towerCentre, [[1.73, 63.81], [1.67, 64.7], [1.42, 65.65], [0.86, 66.45], [0, 67]], 18),
]);

function opening(at, angle, width, lo, hi, depth, pointed = true) {
  const half = width / 2;
  const shape = pointed
    ? [[-half, lo], [half, lo], [half, hi - half * 1.2], [0, hi], [-half, hi - half * 1.2]]
    : [[-half, lo], [half, lo], [half, hi], [-half, hi]];
  const cut = pointed ? prism(shape, -depth, 0.62) : hull([
    ...ring3(shape, 0.62),
    ...ring3(shape.map(([x, h]) => [x, h - 1.25 * (depth + 0.62)]), -depth),
  ]);
  return cut.rotate([90, 0, angle]).translate([...at, 0]);
}

const relief = [
  opening([25.9, 63.3], 180, 2.6, 0.68, 5.87, 0.68),
  opening([50.72, 40.97], 90, 2.1, 0.7, 5.3, 0.44),
  opening([4.38, 37.35], -90, 2.1, 0.7, 5.3, 0.44),
];
for (let i = 0; i < 12; i++) {
  const angle = drumPhase + (i + 0.5) * 2 * Math.PI / 12;
  const radius = 11.05 * Math.cos(Math.PI / 12);
  const at = [central[0] + radius * Math.cos(angle), central[1] + radius * Math.sin(angle)];
  if (i !== 2) relief.push(opening(at, angle * 180 / Math.PI + 90, 1.25, 16.2, 19.26, 0.43));
}
for (let i = 0; i < 6; i++) {
  const angle = phase + (i + 0.5) * Math.PI / 3;
  const out = [Math.cos(angle), Math.sin(angle)];
  const azimuth = angle * 180 / Math.PI + 90;
  const at = (radius) => towerCentre.map((coordinate, axis) => coordinate + out[axis] * radius);
  for (const [radius, lo, hi, w] of [[3.55, 34.0, 40.0, 1.43], [2.64, 53.25, 56.75, 1.45]]) {
    relief.push(opening(at(radius), azimuth, w, lo, hi, 0.42, false));
  }
  const clock = [at(3.55)[0], at(3.55)[1], 45.6];
  const clockFace = circle([0, 0], 1.15, 20);
  relief.push(hull([...ring3(clockFace, 0.4),
    ...ring3(clockFace.map(([x, h]) => [x, h - 0.85]), -0.28)])
    .rotate([90, 0, azimuth]).translate(clock));
}

const form = union([churchWalls, cappedArms, mainDome, tower]);
const church = form.subtract(union(relief)).simplify(0.002);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Jan de Doper Waalwijk", origin, xAxis: [1, 0], groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[4.8, 30.7], [51.9, 47.6], [15.5, 65.8], [31, -1.6]],
    replacesBuildings: ["NL.IMBAG.Pand.0867100000014741"],
    description: "Neobyzantijnse centraalbouw met twaalfzijdige hoofdkoepel, koperen nevenkappen en zeszijdige klokkentoren.",
    realWorld: { groundNapM: groundHeight, principalDomeHeightM: 41.5,
      towerHeightM: 67, roofCount: 19, rijksmonument: 444705 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/444705",
      "https://vriendensintjanwaalwijk.nl/hetgebouw",
      "https://www.openmonumentendag.nl/monument/rk-kerk-sint-jan-de-doper/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000014741",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
