import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.378;
const topNap = 26.18;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-24.14,1.551], [-21.941,1.622], [-21.915,-3.138], [-24.035,-3.188], [-24.008,-4.408], [-21.778,-4.384],
  [-21.768,-5.734], [-20.589,-5.716], [-20.646,-4.357], [-15.669,-4.199], [-15.598,-6.779], [-16.406,-7.63],
  [-15.809,-8.188], [-14.99,-7.325], [-12.623,-7.27], [-12.583,-8.19], [-11.764,-8.158], [-11.805,-7.25],
  [-9.646,-7.167], [-9.605,-8.076], [-8.746,-8.042], [-8.804,-7.064], [-6.595,-6.979], [-6.588,-7.959],
  [-5.719,-7.926], [-5.721,-6.986], [-3.544,-6.861], [-3.522,-7.791], [-2.696,-7.75], [-2.777,-6.813],
  [-1.22,-6.693], [-1.221,-7.222], [-0.361,-7.237], [-0.386,-9.307], [-1.226,-9.292], [-1.227,-10.052],
  [-0.387,-10.05], [-0.326,-12.619], [-0.916,-13.229], [-0.376,-13.75], [0.185,-13.204], [7.064,-13.204],
  [7.622,-13.817], [8.157,-13.331], [7.623,-12.743], [7.756,-10.108], [8.497,-10.106], [8.522,-9.334],
  [7.712,-9.336], [7.688,-7.116], [8.018,-7.109], [8.053,-5.381], [11.015,-5.448], [11.009,-6.209],
  [11.748,-6.218], [11.752,-5.459], [14.742,-5.459], [14.757,-6.259], [15.468,-6.268], [15.422,-5.46],
  [17.565,-4.681], [18.079,-5.384], [18.713,-4.911], [18.149,-4.209], [19.417,-2.375], [20.289,-2.598],
  [20.479,-1.877], [19.684,-1.675], [19.709,0.595], [20.525,0.833], [20.284,1.547], [19.467,1.279],
  [18.229,3.134], [18.773,3.775], [18.226,4.242], [17.688,3.584], [15.612,4.477], [15.644,5.287],
  [15.435,5.296], [15.529,9.145], [8.646,9.359], [8.65,9.58], [7.801,9.621], [7.86,12.12],
  [8.461,12.743], [7.885,13.299], [7.371,12.667], [0.261,12.661], [-0.293,13.281], [-0.872,12.762],
  [-0.307,12.13], [-0.349,9.34], [-1.229,9.328], [-1.232,8.567], [-0.393,8.531], [-0.378,6.532],
  [-2.688,6.497], [-2.752,7.414], [-3.63,7.354], [-3.566,6.436], [-5.702,6.287], [-5.766,7.206],
  [-6.624,7.146], [-6.56,6.227], [-8.736,6.077], [-8.8,6.995], [-9.668,6.934], [-9.604,6.017],
  [-11.73,5.869], [-11.794,6.787], [-12.672,6.726], [-12.608,5.808], [-15.092,5.636], [-15.983,6.332],
  [-16.519,5.647], [-15.605,4.933], [-15.57,2.977], [-20.489,2.888], [-20.576,4.248], [-21.833,4.181],
  [-21.838,2.862], [-24.168,2.82],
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

const nave = roof(rect(-15.94,-8.25,4.2,7.42),5.92,rect(-15.77,-.95,4.08,-.25),14.65);
const transept = roof(rect(-.84,-13.83,8.57,13.31),6.09,rect(3.60,-13.66,3.97,13.13),14.74);
const choir = roof([[3.7,-6.3],[15.47,-5.95],[18.03,-4.67],[20.62,-2.20],[20.66,1.07],[18.29,3.62],
  [15.38,5.38],[3.65,6.38]],6.52,rect(3.87,-.8,15.12,-.30),14.7);
const consistory = roof(rect(8.35,4.90,15.61,9.64),2.72,rect(8.64,7.19,14.98,7.48),5.34);
const link = prism(rect(-21.99,-4.5,-14.9,3.12),base,z(8.23));
const tower = tiers([
  [-.73,rect(-22.19,-4.35,-15.58,2.98)],
  [5.82,rect(-22.20,-4.25,-15.78,2.76)],
  [10.47,rect(-22.10,-4.21,-16.29,2.26)],
  [11.03,rect(-22.15,-4.23,-16.35,2.20)],
  [17.91,rect(-22.17,-4.18,-16.59,1.74)],
  [18.36,rect(-22.19,-4.25,-16.58,1.78)],
]);
const spire = tiers([
  [18.07,rect(-22.09,-4.14,-16.64,1.62)],
  [20.63,rect(-21.31,-3.46,-17.58,.65)],
  [24.51,rect(-20.09,-2.19,-18.80,-.69)],
  [topNap,rect(-19.89,-1.96,-18.99,-1.06)],
]);
const braces = [-3.62,2.25].map(y=>tiers([
  [-.72,rect(-24.20,y-.75,-21.42,y+.72)],
  [3.04,rect(-24.13,y-.72,-21.45,y+.70)],
  [7.6,rect(-23.17,y-.62,-21.53,y+.59)],
  [10.62,rect(-22.17,y-.42,-21.38,y+.41)],
]));
const naveWindows = [-13.84,-10.81,-7.77,-4.72,-1.94].flatMap((x,i)=>[
  arch([x,-7.32+i*.10],0,1.30,1.72,5.63,.65),
  arch([x,5.69+i*.20],180,1.3,1.67,5.58,.69),
]);
const bells = [-2.57,.14].flatMap(y=>[
  arch([-22.12,y],-90,1.16,12.12,17.0,.68),
  arch([-16.60,y],90,1.12,12.13,17.0,.64),
]);
const sideBells = [-20.67,-18.10].flatMap(x=>[
  arch([x,-4.18],0,1.18,12.10,17.03,.68),
  arch([x,1.73],180,1.16,12.08,17.05,.68),
]);
const otherWindows = [
  arch([-22.17,-.87],-90,1.58,.95,5.14,.59),
  arch([3.81,-13.20],0,2.80,1.93,11.29,.70),
  arch([3.85,12.63],180,2.79,1.89,11.34,.70),
  arch([19.65,-.56],90,1.41,2.16,6.05,.71),
  arch([18.70,2.30],54,1.48,2.05,6.00,.68),
  arch([18.66,-3.34],128,1.48,2.09,6.01,.68),
];
const church = finish(footprint,[nave,transept,choir,consistory,link,tower,spire,...braces],
  [...naveWindows,...bells,...sideBells,...otherWindows]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "dorpskerk-spijkenisse",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [81819.345,429634.638],
    xAxis: [0.9990482216,0.0436193874],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0612100000031297"],
    description: "Laatgotische kruiskerk met brede westbeuk, vijfzijdig koor en de verzakte, met zware steunberen versterkte toren.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.004,
      estimatedSpireNapM: topNap,
      modelHeightM: 26.558,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0612100000031297",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34140",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://www.openmonumentendag.nl/monument/dorpskerk-spijkenisse/",
      "https://tijdschriftholland.nl/wp-content/uploads/1972-04-05.pdf#page=69",
    ],
  },
});
