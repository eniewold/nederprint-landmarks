import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.236;
const topNap = 49.8;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [9.374,-16.14], [9.424,-14.951], [12.496,-15.01], [12.455,-15.96],
  [13.484,-16.005], [13.526,-15.063], [16.644,-15.206], [16.603,-16.137],
  [17.654,-16.182], [17.692,-15.25], [20.7,-15.357], [20.66,-16.309],
  [21.739,-16.353], [21.774,-15.493], [25.916,-13.374], [26.989,-14.139],
  [27.601,-13.051], [26.555,-12.415], [26.852,-8.244], [28.09,-7.537],
  [27.49,-6.472], [26.676,-6.876], [26.749,-5.671], [27.02,-5.444],
  [27.052,-4.996], [29.042,-2.86], [29.461,-2.88], [29.738,-2.603],
  [29.758,-2.175], [29.534,-1.856], [29.555,0.966], [29.931,1.269],
  [29.951,1.666], [29.645,1.98], [29.286,1.997], [27.392,4.268],
  [27.41,4.675], [27.097,5.009], [26.648,5.029], [26.333,4.704],
  [23.352,4.847], [23.378,9.112], [23.777,9.111], [23.783,10.08],
  [23.443,10.085], [23.466,11.255], [22.416,11.274], [22.393,10.103],
  [19.474,10.162], [19.64,14.79], [20.219,15.21], [19.629,15.78],
  [19.03,15.299], [15.416,15.397], [15.434,16.046], [14.674,16.075],
  [14.654,15.417], [11.112,15.511], [11.428,15.833], [10.643,16.656],
  [9.757,15.823], [1.602,16.024], [0.727,16.919], [-0.126,16.134],
  [0.71,15.3], [0.637,10.47], [-4.056,10.622], [-4.028,11.486],
  [-4.969,11.516], [-4.998,10.654], [-9.426,10.792], [-9.396,11.664],
  [-10.339,11.696], [-10.368,10.833], [-14.775,10.981], [-14.746,11.842],
  [-15.698,11.875], [-15.726,11.002], [-16.013,11.025], [-15.944,15.003],
  [-19.851,15.112], [-19.919,11.123], [-20.195,11.138], [-20.175,12.008],
  [-21.104,12.031], [-21.136,11.161], [-26.015,11.275], [-26.006,12.147],
  [-26.965,12.168], [-26.986,11.309], [-27.282,11.308], [-27.298,11.01],
  [-28.128,11.034], [-28.153,10.182], [-27.322,10.157], [-27.465,6.737],
  [-28.032,6.722], [-27.995,5.438], [-33.61,5.265], [-33.649,6.559],
  [-35.139,6.514], [-35.067,5.223], [-36.357,5.2], [-36.313,3.713],
  [-35.007,3.77], [-34.832,-1.902], [-36.15,-1.918], [-36.108,-3.417],
  [-34.798,-3.394], [-34.755,-4.69], [-33.249,-4.641], [-33.316,-3.335],
  [-27.735,-3.125], [-27.71,-4.453], [-27.161,-4.449], [-27.16,-7.598],
  [-27.959,-7.612], [-27.96,-8.452], [-27.14,-8.463], [-27.146,-8.704],
  [-26.888,-8.724], [-26.902,-9.563], [-25.973,-9.58], [-25.958,-8.76],
  [-21.354,-8.841], [-21.37,-9.66], [-20.45,-9.677], [-20.437,-8.848],
  [-15.962,-8.916], [-15.977,-9.756], [-15.048,-9.772], [-15.033,-8.942],
  [-10.639,-9], [-10.654,-9.85], [-9.735,-9.866], [-9.719,-9.026],
  [-5.336,-9.124], [-5.351,-9.944], [-5.04,-9.949], [-5.22,-14.28],
  [-5.869,-14.253], [-5.896,-14.873], [-1.538,-14.922], [-1.108,-15.91],
  [-0.049,-16.353], [0.989,-15.945], [1.342,-15.149], [8.474,-15.161],
  [8.437,-16.071],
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

function radial(center, sides, levels, phase = 0) {
  return tiers(levels.map(([nap, radius]) => [nap, circle(center, radius, sides, phase)]));
}

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave=roof(rect(-27.46,-5.27,5.55,5.97),17.20,rect(-27.41,.63,5.54,1.05),24.88);
const transept=roof(rect(-.53,-16.53,11.67,16.96),16.33,rect(5.09,-16.49,5.64,16.88),25.18);
const gables=[-1,1].map(s=>roof(rect(-.54,s<0?-16.59:15.10,11.71,s<0?-14.97:16.98),17.07,
  rect(4.91,s<0?-16.56:15.17,5.87,s<0?-15.02:16.94),25.76));
const aisles=[
  roof(rect(-28.19,-9.96,.21,-3.15),8.95,rect(-27.96,-3.81,.16,-3.17),12.97),
  roof(rect(-28.20,5.17,1.16,12.25),8.62,rect(-28.17,5.43,1.12,6.11),13.11),
  roof(rect(-19.89,10.64,-15.88,15.18),5.57,rect(-18.03,10.68,-17.77,15.12),8.49),
  roof(rect(-5.96,-15.26,.19,-4.76),5.53,rect(-3.13,-14.32,-2.81,-4.80),12.73),
];
const choir=roof([[9.81,-5.60],[25.91,-5.76],[29.98,-2.02],[29.98,1.56],[26.94,5.06],[9.81,5.49]],11.13,
  rect(10.49,-.27,26.24,.35),19.12);
const southChoir=roof([[8.99,-16.39],[22.02,-16.40],[26.04,-14.22],[27.58,-12.43],[27.09,-6.84],
 [23.68,-4.06],[8.95,-4.05]],10.14,rect(10.06,-10.07,24.06,-9.52),19.69);
const northChoir=[
  roof(rect(10.24,4.68,23.88,11.41),8.81,rect(10.40,7.57,23.81,8.05),13.71),
  roof(rect(10.30,11.24,20.23,16.14),5.36,rect(10.63,11.26,20.19,11.97),8.99),
];
const tower=[
  tiers([[.05,rect(-35.19,-3.46,-26.67,5.39)],[29.14,rect(-35.18,-3.45,-26.69,5.37)],
    [30.00,rect(-35.28,-3.52,-26.59,5.48)],[38.66,rect(-35.28,-3.52,-26.59,5.48)]]),
  ...[-1,1].flatMap(a=>[-1,1].map(b=>{
    const x=-30.93+a*4.68,y=.95+b*4.57;
    return tiers([[.12,rect(x-1.10,y-1.06,x+1.10,y+1.06)],[28.93,rect(x-.89,y-.91,x+.89,y+.91)],
      [38.20,rect(x-.83,y-.80,x+.83,y+.80)],[39.66,rect(x-.62,y-.61,x+.62,y+.61)]]);
  })),
  radial([-30.76,.97],8,[[37.28,3.55],[38.64,3.49],[45.77,1.07],[48.66,.48],[topNap,.35]],Math.PI/8),
];
const buttresses=[
  ...[-26.47,-20.69,-15.27,-9.92,-4.55].flatMap(x=>[-1,1].map(s=>{
    const y=s<0?-9.22:11.0;
    return tiers([[.1,rect(x-.50,y-.60,x+.50,y+.60)],[7.89,rect(x-.46,y-.56,x+.46,y+.56)],
      [11.33,rect(x-.40,y-.32,x+.40,y+.32)],[13.17,rect(x-.30,y-.26,x+.30,y+.26)]]);
  })),
  ...[[0.19,-15.00],[.73,15.67],[10.61,15.64],[8.93,-15.51],[13.00,-15.49],[17.12,-15.66],[21.21,-15.70],[27.3,-7.12],[29.21,1.6],[27.0,4.46]].map(([x,y])=>
    tiers([[.12,rect(x-.55,y-.56,x+.55,y+.56)],[9.96,rect(x-.45,y-.42,x+.45,y+.42)],
      [13.52,rect(x-.35,y-.32,x+.35,y+.32)]])),
];
const crossingSpire=radial([5.32,.68],8,[[24.06,.68],[26.55,.65],[27.56,.74],[30.94,.37]],Math.PI/8);
const cuts=[
  arch([-34.93,.91],-90,2.38,.26,6.79,.70),
  ...[-32.39,-29.53].flatMap(x=>[
    arch([x,-3.45],0,1.46,30.05,37.22,.72),
    arch([x,5.40],180,1.46,30.05,37.22,.72),
  ]),
  ...[-.58,2.35].flatMap(y=>[
    arch([-35.18,y],-90,1.37,30.18,37.29,.73),
    arch([-26.65,y],90,1.37,30.18,37.29,.70),
  ]),
  ...[-22.6,-17.75,-12.38,-7.0,-2.23].flatMap(x=>[
    ...(x< -4 ? [arch([x,-8.97],0,1.61,3.39,8.59,.66)] : []),
    ...(x===-17.75 ? [] : [arch([x,10.63],180,1.63,3.39,8.60,.67)]),
    arch([x,-5.27],0,1.32,14.05,16.89,.50),
    arch([x,5.97],180,1.32,14.04,16.90,.50),
  ]),
  ...[-1,1].flatMap(s=>[
    arch([5.17,s<0?-15.07:15.92],s<0?0:180,3.39,7.48,18.16,.65),
    arch([5.14,s<0?-15.13:15.96],s<0?0:180,1.68,.37,5.10,.60),
  ]),
  ...[11.03,15.33,19.40].map(x=>arch([x,-15.12],0,1.72,3.20,10.66,.57)),
  ...[[29.55,-.49,90],[27.89,3.61,130],[27.90,-3.65,46],[26.72,-9.3,90],[25.51,-13.49,58]].map(([x,y,a])=>arch([x,y],a,1.66,3.92,10.20,.52)),
];
const church=finish(footprint,[nave,transept,...gables,...aisles,choir,southChoir,...northChoir,...tower,...buttresses,crossingSpire],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "grote-of-onze-lieve-vrouwekerk-tholen",
  base,
  nodes,
  catalog: {
    name: "Grote- of Onze Lieve Vrouwekerk",
    origin: [73980.51,394308.602],
    xAxis: [0.9953752465,0.0960630973],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0716100000247786"],
    description: "Brabants-gotische kruisbasiliek met westtoren, transept, lager koor en gelede zijbeuken.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 49.814,
      estimatedSpireNapM: topNap,
      modelHeightM: 49.564,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000247786",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35344",
      "https://commons.wikimedia.org/wiki/Category:Grote_of_Onze-Lieve-Vrouwekerk_(Tholen)",
      "https://allyourz.nl/ontdek-zeeland/ontdek-tholen-historische-stad-aan-het-water",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
    ],
  },
});
