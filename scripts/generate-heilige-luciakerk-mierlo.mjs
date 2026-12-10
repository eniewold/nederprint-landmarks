import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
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

function octagon(x, y, rx, ry, cut) {
  return [
    [x - rx + cut, y - ry], [x + rx - cut, y - ry],
    [x + rx, y - ry + cut], [x + rx, y + ry - cut],
    [x + rx - cut, y + ry], [x - rx + cut, y + ry],
    [x - rx, y + ry - cut], [x - rx, y - ry + cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 21.881;
const topNap = 65.52;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.503,18.326], [7.873,18.116], [7.118,18.907], [6.366,18.1],
  [7.195,17.309], [7.365,12.293], [4.161,12.143], [3.159,13.137],
  [2.287,12.16], [3.299,11.174], [3.575,5.948], [2.575,4.921],
  [3.47,4.102], [4.512,5.213], [7.693,5.295], [7.854,0.037],
  [7.063,-0.745], [7.872,-1.481], [8.616,-0.689], [13.18,-0.465],
  [13.226,-1.486], [14.146,-1.444], [14.1,-0.424], [18.546,-0.221],
  [18.591,-1.239], [19.49,-1.199], [19.445,-0.18], [23.939,0.025],
  [23.986,-0.993], [24.884,-0.952], [24.837,0.066], [29.199,0.266],
  [29.24,-0.657], [29.452,-0.644], [29.625,-4.397], [34.557,-4.174],
  [34.016,-4.908], [34.707,-5.377], [35.553,-4.128], [43.877,-3.748],
  [44.794,-4.691], [45.454,-3.677], [49.641,-3.486], [51.31,-4.98],
  [50.71,-5.65], [51.105,-6.002], [51.706,-5.332], [53.493,-5.232],
  [53.566,-6.53], [56.961,-6.34], [56.9,-5.26], [57.303,-5.62],
  [57.669,-5.211], [57.02,-4.631], [56.751,0.142], [58.208,1.786],
  [57.901,2.088], [57.569,1.747], [56.04,3.13], [55.389,3.099],
  [55.275,5.126], [56.013,5.459], [55.527,6.621], [57.364,8.583],
  [58.538,8.154], [58.881,9.092], [57.751,9.523], [57.634,12.176],
  [58.746,12.71], [58.287,13.667], [57.171,13.13], [55.217,14.909],
  [55.597,16.043], [54.766,16.357], [54.658,19.649], [55.507,19.7],
  [55.506,20.223], [54.641,20.201], [54.45,24.745], [55.063,25.421],
  [54.67,25.777], [54.02,25.06], [48.934,24.84], [48.893,25.777],
  [48.364,25.759], [48.406,24.818], [44.312,24.641], [43.531,25.321],
  [42.744,24.337], [34.461,23.879], [33.478,24.835], [32.798,24.182],
  [33.275,23.784], [28.554,23.63], [28.728,19.067], [24.16,18.859],
  [24.113,19.903], [23.223,19.847], [23.27,18.818], [18.776,18.614],
  [18.729,19.64], [17.833,19.605], [17.88,18.572], [13.407,18.368],
  [13.359,19.416], [12.454,19.382],
];

const navePlan=[[6.9,3.54],[39.88,4.87],[39.87,16.58],[6.88,15.57]];
const nave=roofed(navePlan,z(37.39),[[7.11,9.12],[39.79,10.38],[39.79,10.53],[7.11,9.26]],z(43.86));
const aisles=[
  roofed([[7.3,-1.55],[34.39,.19],[34.29,5.6],[7.31,5.29]],z(30.42),
    [[7.71,4.01],[34.18,4.65],[34.18,4.8],[7.71,4.15]],z(34.42)),
  roofed([[6.27,13.29],[31.5,14.2],[32.31,20.44],[6.52,19.51]],z(30.34),
    [[6.5,14.59],[31.25,15.27],[31.25,15.42],[6.5,14.74]],z(34.39)),
];
const sideGables=[10.92,16.37,21.79,27.17].flatMap((x,i)=>{
  const southY=-.65+.24*i, northY=18.45+.22*i;
  const south=rect(x-1.42,southY,x+1.42,3.49);
  const north=rect(x-1.42,15.03,x+1.42,northY);
  return [
    hull([...ring3(south,base),...ring3(south,z(30.16)),...ring3(rect(x-.07,southY,x+.07,3.49),z(34.39))]),
    hull([...ring3(north,base),...ring3(north,z(30.11)),...ring3(rect(x-.07,15.03,x+.07,northY),z(34.36))]),
  ];
});
const southTransept=roofed(rect(33.96,-5.43,45.68,10.83),z(37.58),rect(39.66,-5.4,39.82,10.8),z(43.75));
const northTransept=roofed(rect(31.78,10.33,44.55,25.34),z(37.62),rect(39.07,10.43,39.23,25.33),z(44.14));
const choirPlan=[[40.1,4.24],[53.72,4.79],[55.67,6.69],[57.82,8.76],[57.75,12.31],[55.38,14.95],[53.69,16.01],[40.1,16.04]];
const choir=roofed(choirPlan,z(37.11),rect(40.21,10.46,55.01,10.62),z(43.79));
const annexes=[
  prism([[28.53,19.47],[34.33,19.5],[33.97,24.85],[28.51,24.81]],base,z(25.47)),
  prism(rect(42.83,19.67,55.59,25.83),base,z(26.29)),
  roofed(rect(44.48,14.73,55.73,20.21),z(27.27),rect(44.84,16.16,55.62,16.3),z(31.42)),
  roofed(rect(44.37,.68,56.02,6.48),z(27.16),rect(44.61,4.79,55.93,4.93),z(34.62)),
  prism(rect(48.82,-6.59,57.72,1.39),base,z(26.31)),
  prism(rect(29.21,-4.47,35.63,1.04),base,z(25.58)),
];
const towerFoot=rect(2.23,4.02,10.44,13.21);
const shaft=rect(3.43,5.14,10.39,12.41);
const belfry=rect(3.48,5.26,10.31,12.3);
const foot=octagon(6.91,8.81,3.04,3.19,.94);
const shoulder=octagon(7.03,9.12,1.47,1.52,.46);
const westTower=union([
  prism(towerFoot,base,z(37.01)),
  loft(towerFoot,shaft,z(36.93),z(40.25)),
  prism(shaft,z(40.17),z(47.74)),
  loft(shaft,belfry,z(47.66),z(48.5)),
  prism(belfry,z(48.42),z(50.83)),
  loft(belfry,foot,z(50.75),z(51.42)),
  loft(foot,shoulder,z(51.33),z(56.65)),
  loft(shoulder,rect(6.62,9.16,7.54,10.08),z(56.57),z(topNap)),
  loft(belfry,rect(3.57,8.7,10.23,8.85),z(50.67),z(55.76)),
  loft(belfry,rect(6.82,5.33,6.96,12.22),z(50.67),z(55.76)),
]);
const pinnacles=[[4.24,6.03],[4.28,11.57],[9.48,6.03],[9.48,11.57]].map(([x,y])=>{
  const plan=octagon(x,y,.72,.72,.25);
  return union([prism(plan,z(49.5),z(53.41)),
    loft(plan,rect(x-.46,y-.46,x+.46,y+.46),z(53.33),z(57.34))]);
});
const lantern=octagon(39.23,10.17,1.40,1.37,.46);
const dakruiter=union([
  prism(lantern,z(40.35),z(47.0)),
  loft(lantern,rect(38.77,9.71,39.69,10.63),z(46.91),z(51.05)),
]);
const cuts=[
  niche([3.43,8.78],-90,2.1,z(22.19),z(29.42),.7),
  niche([3.43,8.79],-90,1.52,z(32.34),z(35.62),.65),
  ...[7.16,10.42].map(y=>niche([3.47,y],-90,1.18,z(45.46),z(51.35),.54)),
  ...[5.9,8.34].flatMap(x=>[
    niche([x,5.27],0,1.15,z(45.48),z(51.23),.53),
    niche([x,12.29],180,1.15,z(45.48),z(51.23),.53),
  ]),
  ...[10.64,16.34,21.72,27.12].flatMap((x,i)=>[
    niche([x,-.55+.24*i],0,1.36,z(25.22),z(31.71),.61),
    niche([x,18.42+.23*i],180,1.37,z(25.24),z(31.71),.61),
  ]),
  niche([39.74,-3.95],0,2.13,z(30.04),z(40.18),.65),
  niche([39.1,24.06],180,2.07,z(30.04),z(40.02),.67),
  niche([57.6,10.96],90,1.36,z(28.57),z(37.24),.56),
  ...[47.21,50.4,53.01].map(x=>niche([x,24.97],180,1.04,z(23.01),z(24.93),.58)),
  niche([39.23,8.81],0,1.0,z(44.45),z(46.85),.39),
];
const church=onFootprint([nave,...aisles,...sideGables,southTransept,northTransept,choir,...annexes,westTower,...pinnacles,dakruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-luciakerk-mierlo",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Heilige Luciakerk",
    "origin": [
      171010.07325,
      383300.484
    ],
    "xAxis": [
      0.9827662,
      0.1848528
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1771100000016890"
    ],
    "description": "Heilige Luciakerk in Mierlo, een neogotische kruisbasiliek met westtoren, regelmatig herhaalde zijbeukkappen, vieringruiter en noordelijke sacristie.",
    "realWorld": {
      "ahnGroundNapM": 21.881,
      "ahnTopNapM": 64.62,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 43.639
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1771100000016890",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/513690",
      "https://www.bhic.nl/ontdekken/verhalen/de-h-luciakerk-in-mierlo",
      "https://monumenten-mierlo6.webnode.nl/products/sint-luciakerk/"
    ]
  },
});
