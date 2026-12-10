import { writeFile } from "node:fs/promises";
import path from "node:path";
import { circle, flag, hull, prism, rect, ring3, toGlb, union, writeLandmark } from "./efteling-kit.mjs";

const base = -4.2;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  const roof = loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1));
  return union([prism(plan, base, eaves + 0.02), roof]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.48) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.62)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 5.781;
const topNap = 49.02;
const waterLevel = 2.2;
const slug = "sint-catharinakerk-s-hertogenbosch";
// BAG-voetafdruk en samengevoegde BGT-waterdelen, in lokale meters.
const footprint = [
  [35.497, 31.329], [37.144, 36.808], [37.067, 36.931], [36.884, 37.154],
  [36.667, 37.343], [36.547, 37.424], [36.42, 37.494], [36.152, 37.6],
  [35.869, 37.657], [35.581, 37.669], [35.189, 38.825], [29.026, 40.178],
  [26.819, 38.013], [25.88, 38.581], [24.815, 38.849], [24.796, 39.392],
  [23.606, 39.378], [23.589, 39.215], [22.294, 39.226], [22.227, 40.226],
  [16.646, 40.109], [16.649, 39.12], [15.301, 39.082], [15.297, 39.243],
  [14.067, 39.223], [14.048, 38.676], [12.831, 38.576], [11.671, 38.202],
  [11.27, 38.587], [5.513, 36.646], [5.296, 36.049], [4.121, 36.078],
  [2.876, 35.327], [2.39, 33.82], [2.877, 32.437], [3.754, 31.696],
  [3.584, 31.065], [1.868, 31.054], [1.869, 31.175], [1.568, 31.171],
  [1.544, 30.358], [0.985, 30.863], [-0.38, 30.804], [-1.331, 29.995],
  [-1.176, 28.663], [-0.674, 28.272], [-1.571, 28.181], [-1.462, 27.025],
  [-1.351, 27.035], [-1.331, 26.417], [-2.914, 26.324], [-2.572, 18.511],
  [-1.102, 18.546], [-1.08, 17.983], [-1.2, 17.966], [-1.146, 16.781],
  [-0.198, 16.8], [-0.665, 16.265], [-0.575, 14.964], [0.463, 14.086],
  [1.707, 14.149], [2.096, 14.855], [2.247, 14.86], [2.279, 13.919],
  [2.584, 13.905], [2.552, 14.076], [3.607, 14.099], [4.046, 12.904],
  [3.492, 12.687], [4.663, 9.489], [5.158, 9.684], [5.686, 8.462],
  [10.983, 6.735], [11.591, 7.346], [12.87, 7.006], [14.192, 6.954],
  [13.96, 6.235], [15.64, 6.191], [15.633, 6.341], [18.075, 6.348],
  [18.099, 5.582], [21.378, 5.647], [21.385, 6.353], [23.786, 6.482],
  [23.799, 6.382], [25.039, 6.324], [25.013, 6.774], [25.218, 6.758],
  [25.629, 6.781], [26.028, 6.876], [26.219, 6.95], [26.403, 7.04],
  [26.745, 7.268], [26.9, 7.405], [27.17, 7.715], [28.307, 5.582],
  [35.38, 7.018], [36.341, 6.324], [38.299, 6.362], [38.406, 5.588],
  [39.971, 5.823], [39.885, 6.372], [46.437, 6.453], [47.379, 16.115],
  [49.394, 15.009], [50.216, 13.833], [57.013, 18.588], [51.87, 25.855],
  [51.015, 26.063], [51.246, 27.204], [45.063, 28.455],
];
const waterOutline = [
  [42.03, -3.578], [41.606, 0.466], [40.882, 6.387], [40.955, 9.379],
  [41.365, 13.28], [41.637, 15.173], [42.109, 17.288], [43.389, 21.679],
  [45.226, 28.412], [45.061, 28.459], [46.568, 33.473], [47.881, 41.855],
  [48.379, 44.148], [48.6, 47.023], [48.899, 46.73], [49.121, 49.626],
  [53.478, 54.098], [54.648, 52.964], [54.406, 50.673], [54.535, 50.65],
  [53.789, 43.203], [52.834, 42.465], [51.809, 32.75], [50.375, 27.384],
  [47.454, 16.873], [45.976, 6.406], [45.891, 4.593], [45.926, 2.047],
  [46.132, -2.855], [46.382, -6.425], [46.776, -8.316], [48.741, -15.883],
  [50.122, -20.016], [51.152, -25.675], [46.978, -25.948], [44.91, -17.01],
  [43.682, -12.519], [43.127, -9.596], [42.145, -3.606],
];

function rotunda(center, profile, segments = 48) {
  return hull(profile.flatMap(([radius, nap]) => ring3(circle(center, radius, segments, Math.PI / segments), z(nap))));
}

// Het achtzijdige tentdak ligt boven de betonnen binnenkoepel.
const roofOutline = [
  [15.15, 10.06], [24.99, 10.09], [32.89, 17.92], [32.89, 28.1],
  [24.84, 36.15], [15.14, 36.05], [6.76, 27.47], [6.76, 18.86],
];
const roofCrown = roofOutline.map(([x, y]) => [19.65 + (x - 19.65) * .205, 23.08 + (y - 23.08) * .205]);
const drum = prism(roofOutline, base, z(28.55));
const dome = union([
  loft(roofOutline, roofCrown, z(28.46), z(39.89)),
  prism(circle([19.71,23.12], 2.38, 20, Math.PI/20), z(39.25), z(43.86)),
  rotunda([19.71,23.12], [[2.34,43.77], [2.11,44.82], [1.32,46.17], [.68,47.73], [.48,topNap]], 20),
]);
const nave = roofed(rect(-1.48, 15.74, 13.18, 30.25), z(19.14), rect(-.16, 22.33, 12.94, 22.43), z(25.86));
const portal = roofed(rect(-2.95, 18.42, 4.07, 26.48), z(10.24), rect(-1.22, 22.32, 3.91, 22.41), z(14.43));
const frontTurrets = [[.82,15.92], [.45,29.19]].map(center => {
  const shaft = circle(center, 1.65, 20, Math.PI/20);
  return union([
    prism(shaft, base, z(26.65)),
    loft(shaft, circle(center, .47, 20, Math.PI/20), z(26.56), z(30.22)),
  ]);
});
const southWings = [
  roofed(rect(3.43, 6.66, 14.93, 14.37), z(15.27), rect(8.63, 8.44, 8.73, 13.63), z(22.1)),
  roofed(rect(13.9, 5.51, 25.33, 11.48), z(18.14), rect(19.57, 6.4, 19.67, 10.77), z(25.83)),
  roofed(rect(25.64, 5.51, 36.57, 14.09), z(15.6), rect(31.11, 6.86, 31.21, 13.58), z(21.57)),
];
const northWings = [
  roofed(rect(2.31, 29.37, 13.02, 38.67), z(15.66), rect(8.29, 30.45, 8.4, 35.22), z(22.05)),
  roofed(rect(12.54, 34.52, 25.17, 40.3), z(20.3), rect(19.51, 35.27, 19.61, 39.42), z(25.78)),
  roofed(rect(24.31, 32.9, 37.2, 40.3), z(15.73), rect(30.14, 34.16, 30.24, 39.07), z(22.0)),
];
const choirPlan = [[30.58, 16.8], [46.9, 16.55], [49.61, 18.12], [50.45, 21.41], [49.36, 25.87], [46.35, 28.39], [30.59, 29.18]];
const choir = roofed(choirPlan, z(19.83), rect(31.12, 22.76, 47.26, 22.86), z(25.82));
const annexes = [
  prism(rect(47.14, 13.01, 57.12, 28.58), base, z(9.53)),
  prism(rect(35.60, 5.49, 47.78, 17.93), base, z(9.86)),
  roofed(rect(35.87, 7.25, 45.51, 18.05), z(12.97), rect(36.17, 12.18, 45.29, 12.29), z(13.34)),
  roofed(rect(33.05, 28.41, 45.14, 31.57), z(12.64), rect(36.92, 29.09, 44.87, 29.19), z(20.8)),
  roofed(rect(35.51, 32.89, 37.23, 37.74), z(13.04), rect(35.94, 35.77, 36.91, 35.93), z(14.8)),
];
const cuts = [
  ...[[-1,0,-90], [1,0,90], [0,-1,0], [0,1,180]].map(([dx,dy,dir]) => niche([19.71 + 2.34*dx, 23.12 + 2.34*dy], dir, .96, z(40.61), z(43.51), .48)),
  niche([-2.63, 22.48], -90, 2.13, z(6.39), z(10.38), .65),
  ...[[-.61,15.87,-90],[-1.12,29.22,-90]].map(([x,y,d]) => niche([x,y], d, .94, z(23.23), z(26.21), .49)),
  ...[8.26, 18.98, 30.91].map(x => niche([x, x<12?7.3:x<23?6.33:6.16], 0, 1.79, z(9.11), z(16.32), .81)),
  ...[9.13, 19.46, 30.14].map(x => niche([x, x<13?37.7:x<23?40.14:39.59], 180, 1.79, z(8.94), z(15.62), .81)),
  niche([49.99, 22.33], 90, 1.58, z(11.02), z(19.24), .71),
];

// Overkluizing langs de drie BGT-waterdelen. De vijfhoekige doorsnede
// benadert het gewelf met op 1:1000 zelfdragende dakvlakken.
const stations = [
  [3.7, 41.06, 46.03], [6.4, 40.83, 46.05], [9.3, 40.9, 46.46],
  [13.3, 41.30, 47.03], [17.4, 42.07, 47.68], [21.6, 43.30, 48.85],
  [27.7, 44.94, 50.55], [28.4, 45.14, 50.74], [31, 45.75, 51.43],
];
function passageSection([y, left, right], along) {
  return [
    [left, y + along, base - .65], [right, y + along, base - .65],
    [right, y + along, z(3.84)], [(left + right) / 2, y + along, z(7.5)],
    [left, y + along, z(3.84)],
  ];
}
const passage = union(stations.slice(1).map((end, i) =>
  hull([...passageSection(stations[i], -.035), ...passageSection(end, .035)])
));
const church = onFootprint([drum, dome, nave, portal, choir, ...frontTurrets, ...southWings, ...northWings, ...annexes], cuts).subtract(passage);

if (church.status() !== "NoError" || church.decompose().length !== 1) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten`);
}
const building = ["building:kerk", church];
await writeLandmark({
  slug,
  base,
  nodes: [building],
  catalog: {
    "name": "Sint-Catharinakerk",
    "origin": [
      148961.157625,
      410766.54325
    ],
    "xAxis": [
      0.990483,
      -0.1376351
    ],
    "groundHeight": 5.781,
    "groundSamplePoints": [
      [
        -4.7,
        22.4
      ],
      [
        -3.9,
        19.5
      ]
    ],
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0796100000215469"
    ],
    "replacesTerrain": [
      "G0796.340be0895334bf87e0538d1013ac73b0",
      "G0796.340be085e81ebf87e0538d1013ac73b0",
      "G0796.340be08470dfbf87e0538d1013ac73b0"
    ],
    "description": "Neobyzantijnse Sint-Cathrien van Jan Stuyt met brede koepel en lantaarn, twee voorste traptorens en een gotisch koor over de Kerkstroom.",
    "realWorld": {
      "ahnGroundNapM": 5.781,
      "ahnTopNapM": 48.66,
      "modelTopNapM": 49.02,
      "assumedWaterNapM": 2.2
    },
    "sources": [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21692",
      "https://parochiemaria.nl/kerken/cathrien/",
      "https://www.erfgoedshertogenbosch.nl/verhalen/nooit-gebouwd-een-neogotische-sint-cathrien",
      "https://commons.wikimedia.org/wiki/File:Gedeelte_koor_dat_over_de_Binnendieze_is_gebouwd_-_%27s-Hertogenbosch_-_20109731_-_RCE.jpg",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/waterdeel",
      "https://www.denboschpolitiek.nl/documentenonline/Vaarvisie_s-Hertogenbosch.pdf#page=19",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000215469",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0"
    ]
  },
});
const water = prism(waterOutline, z(waterLevel - .4), z(waterLevel));
const outRoot = path.resolve(flag("--out", path.join(import.meta.dirname, "../models")));
await writeFile(
  path.join(outRoot, slug, `${slug}.glb`),
  toGlb([building, ["water:Kerkstroom", water]], `NederPrint generate-${slug}.mjs (manifold-3d)`),
);
