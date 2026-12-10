import { rect, circle, union, prism, spire, hull, ring3, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  return union([prism(plan, base, eaves + 0.02), loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1))]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.46) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.56)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const slug = "sint-johannes-de-doper-arnhem";
const origin = [191980.94925,444693.42875];
const groundHeight = 27.62;
const footprint = [
  [10.752,-7.558],
  [12.54,-7.557],
  [12.547,-7.09],
  [17.324,-7.158],
  [17.601,-6.766],
  [18.278,-7],
  [18.297,-5.728],
  [27.705,-5.626],
  [27.187,-6.207],
  [27.185,-7.584],
  [28.266,-8.614],
  [29.66,-8.487],
  [30.171,-7.995],
  [30.183,-10.884],
  [29.325,-11.638],
  [29.79,-12.133],
  [30.846,-11.299],
  [36.273,-11.257],
  [36.299,-12.36],
  [36.994,-12.385],
  [37.002,-11.251],
  [42.646,-11.214],
  [43.371,-11.998],
  [43.697,-11.713],
  [43.808,-13.67],
  [45.32,-13.766],
  [45.264,-11.247],
  [53.329,-11.374],
  [53.254,-5.402],
  [49.287,-5.509],
  [51.186,-2.208],
  [49.494,0.622],
  [52.297,3.34],
  [52.247,7.267],
  [49.513,9.778],
  [50.935,12.48],
  [48.995,15.689],
  [42.801,15.753],
  [42.768,17.068],
  [17.039,16.868],
  [17.045,17.467],
  [13.346,17.438],
  [13.328,15.477],
  [11.067,15.499],
  [9.189,12.157],
  [10.783,9.58],
  [6.736,9.583],
  [6.878,-0.067],
  [11.066,0.112],
  [9.6,-2.282],
  [8.62,-2.385],
  [8.626,-2.924],
  [9.605,-2.883],
  [11.152,-5.546],
  [10.751,-6.397],
];

const nave = roofed([[6.73,-.17],[47.62,-.13],[49.5,.57],[52.3,3.34],
  [52.25,7.27],[49.52,9.78],[6.68,9.65]], z(43.03),
  [[6.71,4.87],[48.28,5.08]], z(52.62));
const northAisle = roofed([[9.17,12.12],[11.03,9.35],[49.53,9.4],[50.91,12.42],
  [48.95,15.77],[42.83,15.75],[42.77,17.11],[17.04,17.06],[17.02,15.84],[11.05,15.69]],
  z(42.18), [[12.72,12.37],[47.65,12.46]], z(48.55));
const southAisle = roofed([[9.6,-2.36],[11.0,-5.7],[45.46,-5.82],[49.25,-5.53],
  [51.19,-2.21],[49.66,.25],[9.85,.40]], z(42.08),
  [[12.73,-2.42],[48.42,-2.36]], z(48.53));
const sacristy = roofed([[29.19,-11.10],[30.4,-12.0],[42.9,-11.25],[43.68,-9.6],
  [43.25,-5.28],[29.24,-5.37]], z(42.16), [[30.41,-8.33],[42.39,-8.31]], z(48.49));
const chapel = roofed([[42.74,-11.34],[53.37,-11.39],[53.25,-5.36],[42.88,-5.44]],
  z(32.96), [[44.04,-8.07],[51.57,-8.34]], z(34.15));
const sideAnnex = roofed(rect(10.73,-7.59,18.3,-4.93), z(32.56),
  [[11.75,-5.51],[16.65,-5.57]], z(35.63));

const stairAt = [28.85,-6.95];
const shaft = circle(stairAt,1.58,8,Math.PI/8);
const flared = circle(stairAt,1.7,8,Math.PI/8);
const lantern = circle(stairAt,1.39,8,Math.PI/8);
const stairTower = union([
  prism(shaft,base,19.5), loft(shaft,flared,19.45,20.23), prism(flared,20.23,21.19),
  loft(flared,lantern,21.16,22.07), prism(lantern,22.03,24.98),
  spire(stairAt,1.39,24.95,31.89),
]);
const cuts = [
  niche([6.76,4.74],-90,2.88,0.6,5.99,0.63),
  niche([6.75,4.75],-90,3.32,7.55,17.14,0.63),
  niche([6.79,1.54],-90,1.23,6.85,13.43,0.48),
  niche([6.79,8.05],-90,1.23,6.85,13.43,0.48),
  niche([52.26,5.31],90,1.83,6.65,14.61,0.52),
  niche([36.44,-11.22],0,1.97,5.75,13.78,0.52),
  niche([40.05,-11.22],0,1.99,5.75,13.78,0.52),
  niche([48.25,-11.38],0,1.2,1.01,4.25,0.43),
];
for (const x of [19.63,25.39,31.33,37.25,43.32]) {
  const northWall = x < 42.8 ? 17.02 : 15.75;
  cuts.push(niche([x,northWall],180,1.65,6,13.66,0.52));
}
for (const x of [13.7,20.8,24.5]) {
  const southWall = x < 18.3 ? -5.67 : -5.65;
  cuts.push(niche([x,southWall],0,1.55,6.14,13.56,0.5));
}
for (const [direction, dx, dy] of [[0,0,-1.28],[90,1.28,0],[180,0,1.28],[-90,-1.28,0]]) {
 cuts.push(niche([stairAt[0]+dx,stairAt[1]+dy],direction,.93,22.60,24.62,.31));
}
const church = union([
  union([prism(footprint,base,1.25), nave, northAisle, southAisle, sacristy, chapel, sideAnnex])
    .intersect(prism(footprint,base,27.8)),
  stairTower,
]).subtract(union(cuts)).simplify(0.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Sint-Johannes de Doper Arnhem", origin, xAxis: [0.818,0.575], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0202100000225903"],
  description: "Neogotische driebeukige hallenkerk met uitspringende westelijke tuitgevel, zuidelijke traptoren, sacristie en dagkapel.",
  realWorld: {"rijksmonument":516735,"towerDsmNapM":59.3,"estimatedSpireNapM":59.51},
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/516735",
    "https://commons.wikimedia.org/wiki/File:Exterieur_-_Arnhem_-_20308216_-_RCE.jpg",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000225903",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
