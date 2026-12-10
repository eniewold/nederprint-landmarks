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

const slug = "kerkje-van-persingen";
const origin = [191534.4055,428178.46775];
const groundHeight = 13.428;
const footprint = [
  [22.567,12.865],
  [18.9,15.272],
  [4.698,15.338],
  [4.686,12.521],
  [0.023,12.542],
  [0,7.693],
  [4.662,7.672],
  [4.654,5.573],
  [11.505,5.542],
  [11.556,1.025],
  [11.167,0.426],
  [11.598,0.028],
  [12.036,0.565],
  [15.596,0.562],
  [16.056,0],
  [16.471,0.396],
  [16.07,0.971],
  [16.089,5.521],
  [19.344,5.506],
  [22.544,7.985],
];

const nave=roofed(rect(4.44,5.54,12.45,15.36),z(19.91),
  [[4.39,10.59],[12.43,10.60]],z(27.06));
const choir=roofed([[11.91,5.54],[19.33,5.48],[22.56,7.96],[22.57,12.87],
  [18.91,15.29],[11.9,15.36]],z(20.99),[[11.89,10.61],[19.13,10.56]],z(29.03));
const entry=roofed(rect(11.19,-.02,16.48,5.83),z(18.66),
  [[13.84,.49],[13.84,5.84]],z(22.11));

const towerAt=[2.34,10.19];
const shaft=[[.02,7.69],[4.69,7.63],[4.74,12.50],[.045,12.56]];
const step=[[.09,7.79],[4.58,7.75],[4.66,12.41],[.12,12.47]];
const oct=circle(towerAt,2.37,8,Math.PI/8);
const shoulder=circle(towerAt,1.39,8,Math.PI/8);
const tower=union([
  prism(shaft,base,z(21.61)),loft(shaft,step,z(21.58),z(22.28)),
  prism(step,z(22.26),z(27.98)),loft(step,oct,z(27.98),z(29.1)),
  loft(oct,shoulder,z(29.10),z(33.27)),spire(towerAt,1.39,z(33.25),z(38.72)),
]);
const cuts=[
  niche([.04,10.19],-90,1.40,.75,3.92,.51),
  niche([13.84,.55],0,1.54,.70,3.87,.49),
  niche([22.56,10.45],90,1.55,3.22,7.66,.48),
  niche([21.14,6.62],48,1.45,3.20,7.3,.52),
  niche([21.18,13.91],134,1.40,3.21,7.31,.53),
  niche([7.04,5.55],0,1.52,2.42,6.36,.51),
  niche([9.84,5.55],0,1.42,2.45,6.32,.51),
  niche([7.05,15.32],180,1.54,2.44,6.36,.54),
  niche([9.80,15.32],180,1.43,2.43,6.3,.56),
  niche([15.25,15.32],180,1.50,3.12,7.51,.51),
];
for(const [x,y,a] of [[.11,10.13,-90],[4.62,10.08,90],[2.25,7.76,0],[2.44,12.45,180]]){
  const t=a*Math.PI/180;
  for(const d of [-.73,.73]) cuts.push(niche([x+d*Math.cos(t),y+d*Math.sin(t)],a,.94,z(24.52),z(27.24),.4));
}
const church=union([
  union([prism(footprint,base,.94),nave,choir,entry]).intersect(prism(footprint,base,z(30))),
  tower,
]).subtract(union(cuts)).simplify(.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Kerkje van Persingen", origin, xAxis: [1,0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0282100000001189"],
  description: "Laatgotische zaalkerk met twee traveeën, hoger vijfzijdig koor, zuidportaal en afzonderlijk uitgelijnde westtoren.",
  realWorld: { estimatedSpireNapM: 38.72 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/35825",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/35826",
    "https://kerkjepersingen.nl/het-kerkje/",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0282100000001189",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
