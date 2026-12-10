import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.675;
const topNap = 64.72;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-30.55,5.531], [-32.235,5.4], [-32.268,4.332], [-30.459,2.626], [-30.492,0.275], [-32.284,-1.297],
  [-32.277,-2.744], [-30.564,-2.676], [-30.565,-3.921], [-29.435,-3.913], [-29.42,-2.681], [-27.601,-2.748],
  [-27.641,-3.969], [-27.354,-5.101], [-27.365,-5.457], [-27.173,-5.5], [-27.153,-6.935], [-27.393,-6.982],
  [-27.321,-8.136], [-28.173,-8.119], [-28.162,-8.716], [-27.323,-8.745], [-27.41,-9.397], [-27.22,-9.402],
  [-27.213,-10.211], [-26.615,-10.205], [-26.613,-10.305], [-13.237,-10.547], [-13.234,-11.242], [-11.857,-11.213],
  [-8.525,-11.142], [-8.465,-11.394], [-7.421,-11.399], [-7.431,-11.162], [-3.492,-11.17], [-3.418,-11.397],
  [-2.467,-11.398], [-2.412,-11.152], [1.6,-11.093], [1.638,-11.4], [1.789,-11.4], [2.568,-11.406],
  [2.604,-11.129], [6.847,-11.085], [6.859,-11.403], [7.216,-11.439], [7.184,-13.791], [6.878,-13.765],
  [6.872,-14.604], [7.926,-14.561], [7.977,-14.254], [16.68,-14.248], [16.73,-14.526], [17.2,-14.552],
  [17.214,-14.252], [24.328,-14.234], [24.38,-14.519], [25.242,-14.516], [25.297,-13.675], [25.105,-13.644],
  [25.081,-10.52], [26.057,-10.443], [25.974,-9.672], [25.062,-9.72], [25.035,-9.048], [25.631,-8.402],
  [25.839,-8.533], [26.244,-8.174], [26.033,-7.967], [27.138,-6.677], [27.397,-6.807], [27.67,-6.339],
  [27.316,-6.035], [27.437,-4.963], [27.748,-4.799], [27.343,-4.192], [27.032,-4.37], [26.184,-3.172],
  [27.955,-2.351], [28.153,-2.533], [28.606,-2.108], [28.323,-1.713], [29.638,0.041], [29.947,-0.074],
  [30.253,0.536], [29.93,0.689], [29.872,2.782], [30.222,2.91], [30.006,3.55], [29.719,3.411],
  [28.828,5.332], [29.069,5.672], [28.497,5.979], [28.242,5.702], [26.391,6.86], [26.863,7.769],
  [27.15,7.59], [27.387,8.005], [26.959,8.23], [27.334,9.642], [27.621,9.781], [27.269,10.3],
  [26.96,10.11], [25.526,11.335], [25.691,11.964], [25.226,12.149], [25.073,11.533], [23.009,11.53],
  [23.024,12.582], [22.288,12.552], [22.211,11.53], [17.88,11.527], [17.88,12.541], [16.902,12.54],
  [16.967,11.526], [15.518,11.525], [10.868,11.523], [8.214,11.52], [8.188,12.483], [7.235,12.495],
  [7.259,11.52], [4.237,11.517], [3.003,11.517], [3.002,12.529], [2.025,12.515], [2.001,11.515],
  [-2.269,11.512], [-2.268,12.483], [-3.132,12.5], [-3.168,11.511], [-7.401,11.508], [-7.384,12.392],
  [-8.315,12.457], [-8.378,11.507], [-12.431,11.504], [-12.459,12.494], [-13.195,12.477], [-13.209,12.223],
  [-17.67,12.259], [-17.677,12.424], [-17.996,12.437], [-18.101,14.135], [-23.031,14.153], [-23.034,13.954],
  [-23.059,12.272], [-23.438,12.257], [-23.525,11.25], [-24.616,11.206], [-24.757,11.569], [-25.199,11.488],
  [-25.14,11.274], [-26.059,10.755], [-26.407,10.893], [-26.684,10.488], [-26.508,10.228], [-26.786,9.862],
  [-27.106,9.302], [-27.434,9.569], [-27.672,9.153], [-27.292,8.863], [-27.269,7.975], [-27.638,7.668],
  [-27.345,7.019], [-27.736,6.635], [-27.702,5.48], [-29.433,5.538], [-29.479,7.01], [-30.518,6.943],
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

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
}

const nave = roof(rect(-23.69,-5.80,24.07,6.51),18.80,rect(-23.4,.74,23.58,1.10),25.98);
const transept = roof(rect(6.14,-9.68,17.74,11.05),18.82,rect(11.62,-9.45,12.11,10.96),26.16);
const choir = roof([[18.75,-4.76],[24.65,-3.18],[27.87,-1.80],[29.02,1.02],[27.80,4.0],[24.51,6.17],[18.75,6.14]],
  17.76,rect(19.25,.78,24.22,1.12),25.80);
const sideAisles = [
  roof(rect(-27.35,-10.60,7.23,-4.42),9.48,rect(-27.04,-4.84,7.24,-4.42),13.40),
  roof(rect(-24.13,5.51,7.15,12.55),9.61,rect(-23.99,5.83,7.08,6.17),13.53),
  roof(rect(16.74,-9.55,24.39,-3.67),10.40,rect(17.0,-4.4,23.8,-4.10),13.67),
  roof(rect(16.71,5.89,24.74,11.58),9.85,rect(17.0,6.10,23.75,6.42),13.63),
];
const chapels = [
  roof([[-27.73,6.45],[-24.26,6.22],[-22.67,8.0],[-22.97,10.7],[-24.55,11.54],[-27.64,9.52]],
    7.91,rect(-25.57,8.28,-24.83,8.96),12.69),
  roof([[22.4,-9.76],[25.46,-9.11],[27.76,-6.61],[27.59,-4.34],[24.91,-2.99],[22.19,-3.09]],
    8.86,rect(22.90,-6.97,24.03,-6.24),14.67),
  roof([[22.4,5.75],[26.40,6.82],[27.75,8.26],[27.58,10.05],[25.50,12.18],[22.1,11.55]],
    8.76,rect(22.56,8.55,24.09,9.14),14.52),
];
const annexes = [
  roof(rect(6.78,-14.65,25.39,-8.93),6.70,rect(6.9,-11.91,25.12,-11.45),11.38),
  prism(rect(-14.53,-11.52,7.56,-8.34),base,z(5.09)),
  roof(rect(-23.08,10.48,-17.88,14.18),4.09,rect(-22.85,12.24,-18.04,12.55),6.29),
  roof([[27.67,-2.65],[29.92,-.31],[30.27,.68],[29.91,3.54],[28.51,5.99],[26.25,4.06],[26.21,-.37]],
    7.95,rect(27.5,.48,28.27,1.10),11.55),
];
const tower = tiers([
  [.31,rect(-30.60,-2.82,-23.48,5.72)],
  [13.35,rect(-30.54,-2.75,-23.48,5.65)],
  [25.56,rect(-30.54,-2.72,-23.55,5.52)],
  [26.24,rect(-30.64,-2.79,-23.46,5.63)],
  [27.05,rect(-30.57,-2.72,-23.56,5.55)],
  [36.24,rect(-30.54,-2.44,-23.61,5.10)],
  [37.72,rect(-30.29,-2.23,-23.79,4.87)],
]);
const steeple = radial([-26.92,1.09],8,[[37.10,3.06],[40.42,3.05],[44.17,2.52],[49.61,1.95],[54.62,1.37],
  [61.80,.55],[topNap,.45]],Math.PI/8);
const spireGables = [0,90,180,270].map(deg=>
  roof(rect(-2.01,-3.16,2.01,-2.29),36.94,rect(-.19,-3.02,.19,-2.24),42.0)
    .rotate([0,0,deg]).translate([-26.92,1.09,0]));
const torre = radial([-25.94,5.91],8,[[.31,1.25],[8.14,1.21],[22.06,1.11],[29.18,1.05],[35.32,.46]],Math.PI/8);
const lowerTurret = radial([-25.94,-3.36],8,[[.31,1.27],[11.68,1.25],[19.25,1.05],[23.36,.45]],Math.PI/8);
const portal = roof(rect(-32.35,-1.38,-28.54,4.45),5.87,rect(-31.93,1.45,-28.56,1.77),10.18);
const flèche = radial([11.91,1.02],8,[[24.48,.65],[28.68,.64],[31.16,.45]],Math.PI/8);
const cuts = [
  arch([-32.1,1.55],-90,2.43,.97,5.47,.80),
  rose([-30.53,1.37],-90,1.78,15.92,.82),
  rose([-30.49,1.32],-90,.80,38.04,.47),
  ...[-.47,2.84].map(y=>arch([-30.50,y],-90,1.37,27.50,35.80,.75)),
  ...[-28.46,-25.34].flatMap(x=>[arch([x,-2.56],0,1.45,27.8,35.8,.72),arch([x,5.12],180,1.44,27.8,35.8,.64)]),
  ...[-17.13,-14.43,-9.27,-4.17,1.03,5.73].flatMap((x)=>[
    arch([x,11.52],180,1.55,3.0,8.62,.72),
    arch([x,-5.78],0,1.53,14.75,18.05,.68),
    arch([x,6.43],180,1.53,14.75,18.03,.68),
  ]),
  arch([11.86,-9.58],0,2.79,12.18,22.83,.72),
  arch([11.87,11.0],180,2.78,12.12,22.87,.72),
  arch([28.48,1.02],90,1.65,11.7,17.9,.70),
  arch([26.39,4.76],63,1.50,11.6,17.65,.67),
  arch([26.42,-2.82],123,1.50,11.6,17.64,.67),
];
const church = finish(footprint,[nave,transept,choir,...sideAisles,...chapels,...annexes,tower,steeple,
  ...spireGables,torre,lowerTurret,portal,flèche],cuts);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-martinuskerk-voorburg",
  base,
  nodes,
  catalog: {
    name: "Sint-Martinuskerk",
    origin: [85533.058,454246.803],
    xAxis: [0.5778576244,-0.8161375901],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1916100000100637"],
    description: "Neogotische kruisbasiliek aan het Oosteinde, met een hoge fronttoren, een roosvenster en een veelhoekig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 64.561,
      estimatedSpireNapM: topNap,
      modelHeightM: 64.045,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000100637",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37965",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=43",
      "https://www.mariajozef.nl/geschiedenis/st-martinuskerk/",
      "https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Voorburg)",
      "https://midvliet.nl/actueel/nieuws-uit-voorburg/32366-toren-sint-martinuskerk-ondanks-de-steigers-toch-in-kerstsfeer",
    ],
  },
});
