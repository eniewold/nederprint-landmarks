import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.124;
const topNap = 90.63;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-37.663,18.414], [-38.192,16.187], [-39.854,15.131], [-40.37,12.806],
  [-39.524,11.477], [-41.856,12.022], [-44.365,1.33], [-41.847,0.742],
  [-42.555,-2.171], [-43.337,-4.282], [-43.475,-4.823], [-43.145,-4.906],
  [-43.307,-5.671], [-43.148,-5.704], [-43.239,-6.077], [-9.992,-14.093],
  [-9.958,-13.955], [-7.133,-14.637], [-7.501,-16.158], [7.645,-20.058],
  [7.987,-18.255], [10.072,-18.732], [10.726,-19.394], [11.943,-19.59],
  [12.33,-19.303], [14.744,-19.955], [15.337,-18.377], [17.367,-15.676],
  [17.229,-15.531], [16.861,-13.104], [20.159,-10.991], [20.483,-10.537],
  [21.608,-5.674], [20.331,-3.364], [26.308,-5.013], [27.97,2.802],
  [29.531,2.476], [29.203,0.848], [30.62,0.622], [30.249,-1.884],
  [29.622,-1.764], [29.358,-2.859], [29.98,-2.931], [29.224,-6.233],
  [46.613,-10.226], [46.639,-10.12], [46.748,-10.133], [46.843,-9.722],
  [46.736,-9.696], [48.34,-3.353], [48.447,-3.38], [49.04,-1.002],
  [48.933,-0.977], [50.093,3.699], [50.209,3.671], [51.308,8.144],
  [50.889,8.247], [50.809,7.918], [34.733,11.897], [34.613,11.486],
  [34.024,9.016], [39.464,7.67], [38.368,3.256], [31.985,4.724],
  [30.492,5.125], [30.445,4.947], [29.204,5.24], [29.63,7.054],
  [32.469,6.386], [33.714,11.693], [30.881,12.382], [31.934,16.919],
  [25.5,18.414], [24.724,15.135], [18.823,6.345], [-0.647,10.962],
  [-0.977,9.572],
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

const rotateToBag=(part)=>part.rotate([0,0,-13.4]);
const nave=roof(rect(-34.61,-9.77,3.19,2.93),18.80,rect(-34.51,-3.71,2.99,-3.04),29.31);
const crossWing=roof(rect(-7.20,-17.07,5.12,10.43),18.71,rect(-1.32,-16.97,-.92,10.39),29.35);
const crossGables=[-1,1].map(s=>roof(rect(-7.27,s<0?-17.42:8.97,5.18,s<0?-15.99:10.46),18.93,
  rect(-1.50,s<0?-17.39:9.03,-.74,s<0?-16.03:10.45),29.77));
const choir=roof([[1.63,-8.24],[16.02,-8.28],[21.03,-6.49],[22.38,-3.77],[22.38,-.46],[19.75,1.77],[16.75,2.43],[1.60,2.97]],
 18.77,rect(3.43,-3.61,16.16,-3.02),27.56);
const aisles=[
 roof(rect(-40.97,-16.05,-4.80,-6.85),11.91,rect(-40.92,-9.20,-4.85,-8.40),15.43),
 roof(rect(-41.05,.85,-3.10,10.02),11.86,rect(-40.99,1.65,-3.13,2.67),15.49),
 roof(rect(3.71,-17.85,17.77,-7.41),12.10,rect(4.10,-11.82,17.50,-10.98),15.70),
 roof(rect(3.50,.33,18.72,7.05),11.26,rect(3.73,1.65,18.53,2.55),15.58),
 ...[-34.82,-29.52,-24.34,-19.23,-14.05,-8.90].flatMap(x=>[-1,1].map(s=>
  roof(rect(x-2.58,s<0?-16.05:2.43,x+2.55,s<0?-8.76:9.78),12.06,
    rect(x-.26,s<0?-15.95:2.51,x+.25,s<0?-8.79:9.75),15.54))),
];
const ancillary=[
 prism(rect(17.02,6.42,30.23,23.96),base,z(4.82)),
 roof(rect(16.40,1.15,27.04,7.07),11.90,rect(16.68,4.62,25.32,5.09),17.03),
 roof(rect(22.39,.92,26.82,5.15),18.71,rect(24.05,2.67,25.09,3.61),29.75),
 roof(rect(29.11,.63,48.08,11.98),13.58,rect(29.29,4.48,47.94,4.94),20.23),
 prism(rect(30.87,8.03,48.10,19.89),base,z(14.44)),
 roof(rect(43.19,11.82,48.11,17.93),11.31,rect(44.81,14.42,47.92,15.10),14.54),
 roof(rect(11.57,-16.12,19.31,-8.72),11.74,rect(16.57,-15.86,17.07,-8.76),16.96),
];
const center=[-38.25,-3.55],[cx,cy]=center;
const tower=[
 tiers([[.91,rect(-43.60,-9.18,-31.97,2.19)],[29.21,rect(-43.57,-9.17,-32.03,2.16)],
   [30.07,rect(-43.60,-9.19,-31.97,2.21)],[43.96,rect(-43.16,-8.81,-33.16,1.42)],
   [44.98,rect(-43.24,-8.87,-33.07,1.47)],[53.26,rect(-42.99,-8.62,-33.36,1.26)],
   [56.84,circle(center,5.21,8,Math.PI/8)]]),
 radial(center,8,[[55.43,5.04],[62.35,4.88],[65.59,4.83],[68.33,4.68],[76.92,2.59],[85.26,1.05],[89.86,.50],[topNap,.36]],Math.PI/8),
 ...[-1,1].flatMap(a=>[-1,1].map(b=>radial([cx+a*3.72,cy+b*3.76],8,[[52.52,.71],[55.83,.77],[59.35,.76],[63.63,.37]],Math.PI/8))),
];
const crossing=radial([-1.07,-3.20],8,[[26.41,1.73],[31.26,1.72],[34.70,1.59],[35.42,1.71],[37.22,1.23],[39.34,.71],[41.38,.36]],Math.PI/8);
const cuts=[
 arch([-43.43,-3.53],-90,3.24,1.20,8.78,.74),
 arch([-43.44,-3.53],-90,2.48,12.41,23.84,.68),
 ...[-6.50,-3.51,-.58].flatMap(y=>[
  arch([-43.02,y],-90,1.37,31.43,43.32,.68),
  arch([-33.10,y],90,1.36,32.14,43.36,.66),
 ]),
 ...[-40.88,-37.72,-34.71].flatMap(x=>[
  arch([x,-8.75],0,1.28,32.06,43.20,.60),
  arch([x,1.42],180,1.29,32.07,43.20,.60),
 ]),
 ...[0,45,90,135,180,225,270,315].map(a=>{const t=(a-90)*Math.PI/180;return arch([cx+4.49*Math.cos(t),cy+4.49*Math.sin(t)],a,1.60,56.94,64.22,.55);}),
 ...[-34.83,-29.54,-24.35,-19.22,-14.03,-8.82].flatMap(x=>[
  arch([x,-15.95],0,1.58,5.33,11.68,.64),
  arch([x,9.10],180,1.60,5.26,11.41,.63),
 ]),
 ...[-5.20,-1.07,2.88].flatMap(x=>[
  arch([x,x<-3.55?-15.99:-17.51],0,1.56,7.18,19.33,.63),
  arch([x,10.43],180,1.58,7.17,19.20,.60),
 ]),
 ...[[21.85,-3.13,90],[20.82,-6.56,60],[20.86,.53,120]].map(([x,y,d])=>arch([x,y],d,1.33,12.26,23.54,.59)),
 ...[34.1,38.2,42.4,46.19].flatMap(x=>[3.44,7.80,11.16].map(h=>squareNiche([x,19.50],180,1.32,h,h+2.14,.51))),
];
const church=finish(footprint,[nave,crossWing,...crossGables,choir,...aisles,...ancillary,...tower,crossing].map(rotateToBag),cuts.map(rotateToBag));

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-jacobus-de-meerderekerk-s-gravenhage",
  base,
  nodes,
  catalog: {
    name: "Sint-Jacobus de Meerderekerk",
    origin: [81100.18,455547.629],
    xAxis: [0.7003222535,0.7138268286],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0518100000222425"],
    description: "Neogotische kruisbasiliek aan de Parkstraat met hoge westtoren, lagere vieringtoren, zijkapellen en aangebouwde volumes.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 89.481,
      estimatedSpireNapM: topNap,
      modelHeightM: 89.506,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000222425",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/17871",
      "https://www.monumentenzorgdenhaag.nl/monumenten/parkstraat-65a",
      "https://www.haagsorgelkontakt.nl/st-jacobuskerk/",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1",
    ],
  },
});
