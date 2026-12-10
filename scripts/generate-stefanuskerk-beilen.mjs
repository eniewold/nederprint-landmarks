import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 13.463;
const topNap = 57.02;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [13.742,6.295], [13.746,7.597], [13.059,7.6], [13.055,6.536], [9.454,6.547], [9.457,7.564],
  [8.61,7.566], [8.607,6.533], [5.099,6.544], [5.102,7.591], [4.514,7.594], [4.518,8.982],
  [3.816,8.984], [3.813,8.05], [-1.419,8.067], [-1.416,8.932], [-2.227,8.935], [-2.231,7.958],
  [-7.118,7.973], [-7.115,8.843], [-7.962,8.845], [-7.964,7.994], [-13.746,8.011], [-13.738,8.913],
  [-14.506,8.921], [-14.536,5.689], [-16.65,5.661], [-16.636,4.629], [-19.911,4.586], [-19.831,-1.502],
  [-14.519,-1.521], [-14.535,-6.071], [-13.568,-6.073], [-13.565,-5.027], [-7.874,-5.003], [-7.87,-6.068],
  [-6.993,-6.064], [-6.997,-4.982], [-2.284,-4.961], [-2.279,-6.035], [-1.489,-6.031], [-1.494,-4.99],
  [4.073,-4.966], [4.078,-5.947], [5.839,-5.939], [5.84,-6.139], [5.743,-6.301], [3.985,-8.185],
  [3.814,-12.452], [5.529,-14.271], [9.791,-14.33], [11.612,-12.615], [11.773,-8.383], [9.534,-5.931],
  [9.078,-5.934], [9.062,-3.87], [12.832,-3.842], [12.841,-5.042], [13.44,-5.036], [13.43,-3.729],
  [17.327,-1.085], [17.877,-1.582], [18.212,-1.209], [17.486,-0.555], [17.607,3.844], [18.434,4.574],
  [18.05,5.007], [17.347,4.389],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function tiers(levels) {
  return union(levels.slice(1).map(([high, top], index) => {
    const [low, bottom] = levels[index];
    return hull([...ring3(bottom, Math.max(base, z(low))), ...ring3(top, z(high))]);
  }));
}

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-14.66,-6.14,4.93,9.04),21.33,rect(-14.42,1.69,4.88,1.99),32.45);
const choir = roof([[3.91,-5.12],[13.07,-5.04],[17.45,-1.35],[18.43,.44],[18.46,4.58],[13.56,7.66],[3.91,7.61]],
  22.10,rect(4.10,1.63,13.00,1.93),32.48);
const sideRoom = roof([[5.36,-6.27],[3.82,-8.19],[3.62,-12.61],[5.50,-14.35],[9.84,-14.39],
  [11.69,-12.74],[11.90,-8.34],[9.51,-5.61],[6.02,-5.51]],16.62,rect(7.43,-10.46,7.78,-9.81),20.80);
const connector = prism(rect(5.23,-7.04,9.22,-4.58),base,z(17.02));
const tower = tiers([
  [13.08,rect(-19.98,-1.56,-13.82,4.68)],
  [25.67,rect(-19.94,-1.57,-13.83,4.65)],
  [26.35,rect(-20.01,-1.63,-13.73,4.73)],
  [27.04,rect(-19.93,-1.55,-13.82,4.66)],
  [32.67,rect(-19.92,-1.54,-13.86,4.62)],
  [33.23,rect(-20.01,-1.63,-13.71,4.72)],
  [33.90,rect(-19.93,-1.55,-13.80,4.64)],
  [39.78,rect(-19.93,-1.55,-13.80,4.64)],
  [40.08,rect(-19.92,-1.54,-13.79,4.63)],
]);
const spire = tiers([
  [39.93,rect(-19.88,-1.49,-13.86,4.60)],
  [41.39,circle([-17.03,1.20],3.05,8,Math.PI/8)],
  [45.55,circle([-17.01,1.14],2.08,8,Math.PI/8)],
  [51.23,circle([-17.06,1.11],1.22,8,Math.PI/8)],
  [56.39,circle([-17.03,1.11],.48,8,Math.PI/8)],
  [topNap,circle([-17.03,1.11],.45,8,Math.PI/8)],
]);
const openings = [
  arch([-19.88,1.51],-90,1.43,15.08,19.57,.70),
  arch([-19.91,1.49],-90,1.67,26.80,32.01,.70),
  arch([-19.91,1.49],-90,1.72,34.34,39.14,.73),
  ...[-16.88].flatMap(x=>[
    arch([x,-1.53],0,1.58,34.21,39.08,.72),
    arch([x,4.59],180,1.56,34.26,39.06,.72),
    arch([x,-1.53],0,1.51,26.93,32.01,.72),
    arch([x,4.59],180,1.51,26.89,32.04,.70),
  ]),
  ...[-10.82,-4.69,.99].flatMap(x=>[
    arch([x,-5.02],0,1.65,16.31,21.21,.70),
    arch([x,7.99],180,1.65,16.28,21.24,.70),
  ]),
  arch([11.31,-3.88],0,1.64,16.43,21.43,.70),
  ...[6.91,11.31].map(x=>arch([x,6.53],180,1.64,16.41,21.43,.70)),
  arch([17.49,1.54],90,1.53,16.50,21.33,.68),
];
const church = finish(footprint,[nave,choir,sideRoom,connector,tower,spire],openings);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "stefanuskerk-beilen",
  base,
  nodes,
  catalog: {
    name: "Stefanuskerk",
    origin: [231044.276,541799.682],
    xAxis: [0.9640954042,0.2655561175],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1731100000007846"],
    description: "Gotische eenbeukige kerk met een smaller veelhoekig koor, een westtoren met hoge boognissen en een steile spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 56.911,
      estimatedSpireNapM: topNap,
      modelHeightM: 43.557,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1731100000007846",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8890",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.pgbeilen.nl/locaties/kerkgebouwen/stefanuskerk/",
      "https://www.stefanuskerkbeilen.nl/wp-content/uploads/2019/07/190705-bouwhistorische-verkenning-Stefanuskerk-web.pdf",
    ],
  },
});
