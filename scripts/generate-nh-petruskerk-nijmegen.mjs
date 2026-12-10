import { circle, hull, prism, rect, ring3, spire, union, writeLandmark } from "./efteling-kit.mjs";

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

const slug = "nh-petruskerk-nijmegen";
const origin = [185446.8675,428062.3815];
const groundHeight = 10.093;
const footprint = [
  [0.079,21.112],
  [1.118,20.071],
  [0.789,15.993],
  [0,15.206],
  [0.647,14.558],
  [1.532,15.441],
  [2.86,15.448],
  [2.652,10.747],
  [14.63,10.219],
  [14.396,7.316],
  [12.032,7.687],
  [11.128,1.913],
  [21.638,0.265],
  [21.673,0.492],
  [24.816,0],
  [25.654,5.346],
  [22.324,5.868],
  [22.357,6.069],
  [18.516,6.672],
  [18.94,10.088],
  [18.93,12.76],
  [19.428,12.76],
  [19.537,13.846],
  [22.641,13.842],
  [22.534,12.762],
  [23.308,12.762],
  [23.401,13.7],
  [26.154,13.696],
  [26.66,12.622],
  [27.183,13.045],
  [26.797,13.864],
  [28.972,15.629],
  [29.946,15.228],
  [30.016,15.931],
  [29.191,16.269],
  [28.998,18.719],
  [30.183,19.277],
  [29.881,19.92],
  [29.029,19.519],
  [27.238,21.232],
  [27.334,22.187],
  [26.829,22.394],
  [26.438,21.439],
  [23.297,21.443],
  [23.397,22.461],
  [22.759,22.461],
  [22.719,21.499],
  [19.516,21.601],
  [19.568,22.116],
  [21.365,22.963],
  [21.498,24.293],
  [20.243,25.541],
  [7.242,25.204],
  [3.36,25.411],
  [2.93,24.982],
  [2.743,20.717],
  [1.683,20.711],
  [0.683,21.715],
];

const nave=roofed(rect(2.58,13.67,20.05,21.73),z(16.67),
  [[3.52,18.02],[20.1,17.84]],z(21.23));
const choir=roofed([[19.17,13.84],[26.76,13.72],[29.21,15.92],[29.03,19.19],
  [27.04,21.41],[19.17,21.58]],z(17.24),[[19.23,17.81],[27.06,17.83]],z(24.34));
const northAisle=roofed(rect(2.73,21.17,20.73,25.56),z(12.88),
  [[3.09,21.51],[20.23,21.51]],z(15.47));
const southAisle=roofed(rect(2.59,9.96,19.64,14.73),z(12.63),
  [[2.91,14.49],[19.53,14.45]],z(15.56));
const vestry=roofed([[11.1,1.91],[21.68,.22],[25.69,5.38],[18.54,6.69],[12.03,7.68]],
  z(13.13),[[13.75,4.31],[21.78,3.61]],z(17.47));
const hallway=roofed(rect(14.29,6.0,18.97,12.62),z(12.7),
  [[16.46,7.43],[16.65,11.72]],z(14.43));

const towerAt=[3.78,18.41];
const shaft=rect(1.07,15.13,6.42,21.10);
const upper=rect(1.21,15.31,6.23,20.91);
const oct=circle(towerAt,2.72,8,Math.PI/8);
const knee=circle(towerAt,1.72,8,Math.PI/8);
const tower=union([
  prism(shaft,base,z(23.8)), loft(shaft,upper,z(23.76),z(24.55)),
  prism(upper,z(24.53),z(30.47)), loft(upper,oct,z(30.44),z(31.11)),
  loft(oct,knee,z(31.11),z(33.80)), spire(towerAt,1.72,z(33.78),z(38.88)),
]);
const cuts=[
  niche([1.07,18.1],-90,1.87,.65,4.91,.54),
  niche([1.07,18.2],-90,1.44,6.32,9.16,.47),
  niche([29.07,17.68],90,1.84,4.14,10.92,.58),
  niche([28.21,14.99],43,1.25,4.39,10.54,.48),
  niche([28.61,20.08],136,1.19,4.44,10.55,.50),
];
for(const x of [8.55,12.39,16.40]){
  cuts.push(niche([x,25.30],180,1.14,.65,2.52,.51));
  if (x < 14.1) cuts.push(niche([x,10.51],0,1.12,.65,2.45,.64));
}
for(const x of [21.54,24.87]){
  cuts.push(niche([x,21.49],180,1.61,4.12,11.25,.51));
  cuts.push(niche([x,13.77],0,1.61,4.12,11.25,.51));
}
for(const [x,y,dir] of [[1.21,18.1,-90],[6.23,18.15,90],[3.75,15.31,0],[3.75,20.91,180]]){
  const a=dir*Math.PI/180;
  for(const d of [-.78,.78]) cuts.push(niche([x+d*Math.cos(a),y+d*Math.sin(a)],dir,.96,z(25.31),z(29.19),.41));
}
const mass=union([prism(footprint,base,1.16),nave,choir,northAisle,southAisle,vestry,hallway])
  .intersect(prism(footprint,base,z(25)));
const church=union([mass,tower]).subtract(union(cuts)).simplify(.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Petruskerk Nijmegen-Hees", origin, xAxis: [1,0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0268100000024302"],
  description: "Laatgotische dorpskerk in Hees met verhoogd koor, westtoren, lagere zijbeuken en aangebouwde consistorie.",
  realWorld: { estimatedSpireNapM: 38.88 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/31202",
    "https://www.gelderlander.nl/nijmegen/bach-cantates-nijmegen-houdt-elke-maand-gratis-cantate-uitvoering-in-petruskerk-nijmegen-hees~ac55e8f4/",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000024302",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
