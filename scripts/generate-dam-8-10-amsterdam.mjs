// Dam 8–10, voormalig Reisbureau der Staatsspoorwegen.
// +X volgt de Dam richting Dam 6, +Y wijst naar de achterkant.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "dam-8-10-amsterdam";
const BASE = -0.5;
const ORIGIN = [121296.85, 487416.329];
const AXIS = [5.505, -2.514].map((v) => v / Math.hypot(5.505, 2.514));
const GROUND_POINTS = [[0.8, -2.3], [3, -2.5], [5.1, -2.1], [-3.1, 3.2]];
const BAG_ID = "NL.IMBAG.Pand.0363100012175388";
const EAVE = 18.94;
const RIDGE = 24.19;
const FOOTPRINT = [
  [-1.91, 6.27], [-1.88, 5.51], [-1.65, 5.30], [-1.56, 2.64], [-1.77, 2.41],
  [-1.75, 1.68], [-1.40, 1.34], [-1.08, 1.35], [-1.01, 1.43], [-0.35, 0.80],
  [-0.43, 0.72], [-0.42, 0.41], [0, 0], [0.57, 0.01], [0.79, 0.23], [3.51, 0.25],
  [3.73, 0.04], [4.30, 0.04], [4.52, 0.26], [4.52, 0.37], [5.44, 0.38],
  [5.44, 0.27], [5.66, 0.06], [6.00, 0.06], [6.05, 0], [5.78, 6.84],
];

const mass = [prism(FOOTPRINT, BASE, EAVE)];
const details = [];
const cuts = [];
const roofBase = [[-1.97, 6.34], [-1.79, 1.55], [-0.04, -0.08], [6.12, -0.08], [5.86, 6.90]];
mass.push(hull([
  ...ring3(roofBase, BASE), ...ring3(roofBase, EAVE - 0.04),
  [2.18, 3.87, RIDGE - 0.07], [3.14, 3.91, RIDGE],
]));

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z] };
}

function recess(f, x, width, lo, hi, depth, reach = 0.76) {
  const a = x - width / 2, b = x + width / 2;
  cuts.push(hull([
    ...rect(a, lo, b, hi + reach * 1.23).map(([s, z]) => f.at(s, z, -reach)),
    ...rect(a, lo, b, hi - depth * 1.23).map(([s, z]) => f.at(s, z, depth)),
  ]));
}

function band(f, a, b, low, high, projection, seat = 0.36) {
  const lift = (projection + seat) * 1.22;
  const inside = Math.min(low, high - lift - 0.07);
  details.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

const dam = face([0.03, 0.26], [5.95, 0.26]);
const corner = face([-1.53, 1.63], [-0.06, 0.25]);
const side = face([-1.85, 6.20], [-1.62, 1.67]);
const rear = face([5.78, 6.84], [-1.91, 6.27]);

// De afgeronde rand van de natuurstenen onderpui loopt door tot de
// smalle schuine hoektravee. Daar zit de toegang tot de winkel.
recess(dam, 2.10, 3.00, 0.36, 3.62, 0.57);
recess(dam, 4.98, 1.01, 0.17, 3.8, 0.67);
recess(corner, 1.02, 0.87, 0.04, 3.59, 0.65);
recess(side, 2.43, 2.82, 0.36, 3.59, 0.64);
for (const f of [dam, corner, side]) {
  const begin = f === dam ? 0.03 : -0.05;
  const end = f === dam ? f.length - 0.03 : f.length + 0.04;
  band(f, begin, end, -0.35, 0.36, 0.19, 0.34);
  band(f, begin, end, 3.69, 4.53, 0.30);
  band(f, begin, end, 17.50, 18.26, 0.23);
  band(f, begin, end, 18.11, 19.17, 0.41, 0.46);
  band(f, begin, end, 18.69, 19.33, 0.33, 0.42);
}

// De Bazels geblokte lisenen en vier vensterregisters. De lichte
// banden en geometrische borstweringen zijn ondiep reliëf in de print.
const floors = [[4.83, 7.08], [8.44, 10.77], [12.10, 14.43], [15.77, 17.85]];
for (const [f, centres, pilasters] of [
  [dam, [1.01, 2.01, 3.01, 4.95], [0.25, 3.96, 5.53]],
  [corner, [corner.length / 2], [0.22, corner.length - 0.25]],
  [side, [0.92, 1.93, 2.90, 3.78], [0.24, 4.24]],
]) {
  for (const x of centres) {
    for (const [index, [lo, hi]] of floors.entries()) {
      recess(f, x, f === corner ? 0.89 : 0.70, lo, hi, 0.44);
      if (index > 0) {
        const panel = lo - 0.82;
        band(f, x - 0.32, x + 0.32, panel - 0.38, panel + 0.35, 0.13, f === corner ? 0.62 : 0.18);
        if (f !== corner) recess(f, x, 0.37, panel - 0.19, panel + 0.27, 0.21, 0.34);
      }
    }
  }
  for (const x of pilasters) {
    band(f, x - 0.17, x + 0.17, 4.35, 18.06, 0.23, 0.45);
    for (let z = 4.79; z < 17.75; z += 0.55) band(f, x - 0.18, x + 0.18, z - 0.37, z + 0.10, 0.30, 0.16);
  }
  for (const z of [7.56, 11.23, 14.87]) {
    band(f, 0.09, f.length - 0.09, z - 0.30, z + 0.40, 0.18, 0.35);
  }
}

// Twee lage dakkapellen aan de Dam, een kapel aan de Eggertstraat
// en een hoger driehoekig dakvenster gericht op de afgesnoten hoek.
function dormer(f, x, w, top, depth, peaked = false) {
  const a = x - w / 2, b = x + w / 2;
  const sill = 19.01, spring = peaked ? top - 0.80 : top - 0.20;
  details.push(hull([
    ...rect(a, sill, b, spring).map(([s, z]) => f.at(s, z, 0.57)),
    ...rect(a, sill, b, spring - 0.10).map(([s, z]) => f.at(s, z, depth)),
    f.at(x, top, 0.57), f.at(x, top - 0.13, depth),
  ]));
  const front = face(f.at(a, 0, 0.57).slice(0, 2), f.at(b, 0, 0.57).slice(0, 2));
  recess(front, front.length / 2, front.length * 0.60, 19.43, spring - 0.05, 0.30, 0.32);
}
dormer(dam, 1.55, 1.22, 21.04, 1.72);
dormer(dam, 3.30, 1.26, 21.13, 1.83);
dormer(corner, 1.02, 1.26, 22.25, 1.76, true);
dormer(side, 2.01, 1.30, 21.30, 1.80);
mass.push(box(3.21, 3.79, BASE, 3.54, 4.14, 24.31));

for (const x of [1.58, 3.75, 5.72]) {
  for (const [lo, hi] of floors) recess(rear, x, 0.72, lo, hi, 0.36);
}

const outline = prism(FOOTPRINT, BASE, 26);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Dam 8–10 moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Dam 8–10, Reisbureau der Staatsspoorwegen",
  nodes: [["building:Reisbureau Dam 8–10", solid]],
  base: BASE,
  catalog: {
    name: "Dam 8–10 (Reisbureau der Staatsspoorwegen)",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 45.23,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Rijksmonument 854, voormalig Reisbureau der Staatsspoorwegen van K.P.C. de Bazel. Afgeschuinde hoek, geblokte lisenen en hoge kap.",
    realWorld: { groundNapM: 2.37, corniceHeightM: EAVE, ridgeHeightM: RIDGE },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/854",
      "https://www.amsterdamopdekaart.nl/1850-1940/Dam/8-10",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=3713",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175388",
    ],
  },
});
