import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.012;
const topNap = 33.72;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-13.082,15.252], [-14.637,15.493], [-14.637,-15.483], [-13.223,-15.454],
  [4.632,-14.647], [4.568,-13.922], [6.245,-13.852], [6.278,-14.349],
  [13.665,-14.207], [13.543,-8.022], [13.134,-8.023], [13.165,-6.542],
  [16.6,-6.508], [16.371,7.176], [14.253,7.194], [14.066,13.58],
  [4.305,14.598],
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

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}

const nave=roof(rect(-7.93,-15.31,5.50,15.10),12.65,rect(-2.20,-13.80,-1.46,15.10),23.31);
const gables=[
 roof(rect(-7.86,-15.36,5.68,-13.80),12.68,rect(-2.21,-15.31,-.68,-13.85),23.51),
 roof(rect(-7.88,13.71,5.40,15.20),12.68,rect(-2.39,13.77,-1.44,15.17),23.51),
];
const beurs=roof(rect(-14.72,-15.54,-7.55,15.54),12.11,rect(-11.42,-11.39,-10.80,11.44),18.44);
const back=[
 prism([[3.91,-8.03],[13.28,-8.05],[13.31,-6.59],[16.65,-6.59],[16.45,7.23],[14.35,7.29],
   [14.14,13.75],[4.30,14.68]],base,z(5.58)),
 roof(rect(3.84,7.75,9.43,14.72),7.20,rect(8.81,10.48,9.38,11.80),11.84),
 roof(rect(6.11,-14.53,13.75,-7.75),6.70,rect(9.49,-11.35,11.06,-10.85),9.72),
 ...[-3.34,4.14].map(y=>roof(rect(7.79,y-2.85,16.58,y+2.88),4.77,rect(10.49,y-.23,14.23,y+.23),8.83)),
 prism(rect(3.87,-14.81,6.34,-7.78),base,z(6.12)),
];
const towers=[
 radial([-1.88,-1.66],6,[[19.41,1.54],[23.43,1.50],[26.36,1.48],[27.06,1.61],[29.33,.91],[32.13,.46],[topNap,.35]],Math.PI/8),
 radial([-2.03,12.58],6,[[16.76,1.39],[23.30,1.44],[24.99,1.33],[25.81,1.46],[26.79,.93],[27.64,.42]],Math.PI/8),
];
const cuts=[
 ...[-13.43,-9.61,-5.78,-1.97,1.85,5.67,9.49,13.31].flatMap(y=>[
  roundArch([-14.62,y],-90,2.52,2.07,6.99,1.27),
  roundArch([-14.59,y],-90,1.55,8.39,11.40,.63),
 ]),
 ...[-10.42,-5.68,-.93,3.83,8.60,12.47].map(y=>arch([5.0,y],90,1.65,8.29,12.12,.54)),
 ...[-6.06,-1.87,2.31].flatMap(x=>[
  arch([x,14.75],180,1.43,7.63,12.65,.59),
  arch([x,-14.54],0,1.43,7.63,12.58,.59),
 ]),
 ...[[-1.88,-1.66,24.40,26.12],[-2.03,12.58,23.80,24.85]].flatMap(([x,y,a,b])=>
  [0,90,180,270].map(deg=>{
   const t=(deg-90)*Math.PI/180;
   return roundArch([x+1.37*Math.cos(t),y+1.37*Math.sin(t)],deg,.73,a,b,.47);
  })),
];
const church=finish(footprint,[nave,...gables,beurs,...back,...towers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "gasthuiskerk-zierikzee",
  base,
  nodes,
  catalog: {
    name: "Gasthuiskerk",
    origin: [53555.121,407813.123],
    xAxis: [0.4223535135,0.9064311941],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1676100000454171"],
    description: "Gasthuiskerk aan het Havenplein met de Beursgalerij, acht bogen en twee zeskante daktorentjes.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 33.798,
      estimatedSpireNapM: topNap,
      modelHeightM: 31.708,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000454171",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/40591",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/40592",
      "https://www.zierikzee-monumentenstad.nl/gasthuiskerk",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
    ],
  },
});
