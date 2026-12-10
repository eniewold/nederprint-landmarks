import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 3.503;
const topNap = 33.11;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-17.573,-3.605], [-17.565,-5.006], [-18.964,-5.015], [-18.974,-3.616],
  [-22.674,-3.641], [-22.664,-5.042], [-24.064,-5.051], [-24.074,-3.652],
  [-25.473,-3.662], [-25.485,-2.261], [-24.083,-2.251], [-24.111,1.448],
  [-25.51,1.437], [-25.52,2.838], [-24.12,2.849], [-24.131,4.347],
  [-23.781,4.351], [-23.782,4.614], [-21.284,4.633], [-21.272,3.133],
  [-19.023,3.148], [-19.031,4.549], [-17.633,4.558], [-17.621,3.159],
  [-16.856,3.163], [-16.856,5.767], [-14.953,5.782], [-14.944,7.084],
  [-11.042,7.059], [-11.021,7.51], [-9.821,7.506], [-9.759,6.65],
  [-6.301,6.747], [-6.378,10.607], [-3.373,10.673], [-3.447,12.379],
  [9.033,12.771], [9.254,5.348], [10.005,5.365], [9.921,4.617],
  [11.718,4.486], [11.755,5.335], [12.601,5.248], [12.562,4.348],
  [14.429,3.563], [15.064,4.337], [15.696,3.906], [15.162,3.179],
  [16.31,1.976], [17.228,2.385], [17.544,1.619], [16.829,1.302],
  [16.971,-1.159], [17.71,-1.393], [17.528,-2.085], [16.688,-1.849],
  [15.177,-3.183], [15.599,-3.851], [14.981,-4.225], [14.512,-3.503],
  [12.937,-4.032], [13.052,-4.841], [12.244,-5.004], [12.275,-5.161],
  [12.708,-5.485], [12.77,-6.643], [12.082,-7.586], [10.982,-7.947],
  [10.08,-7.271], [9.587,-7.318], [9.784,-12.936], [-2.82,-12.908],
  [-2.95,-6.727], [-16.856,-6.554], [-16.856,-3.601],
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

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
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

const nave=roof(rect(-12.03,-6.79,4.23,7.14),10.57,rect(-11.89,-.29,4.18,.38),18.86);
const transepts=[
 roof(rect(-3.48,-12.99,9.82,.33),10.70,rect(2.84,-12.91,3.54,.28),18.81),
 roof(rect(-3.49,-.40,9.29,12.83),10.77,rect(2.84,-.35,3.55,12.75),18.83),
];
const choir=roof([[4.04,-5.22],[12.68,-4.66],[15.38,-3.22],[17.04,-1.62],[16.92,1.58],[15.09,3.48],[12.59,4.56],[4.03,4.80]],
 10.37,rect(4.10,-.37,12.91,.37),18.95);
const westLink=prism(rect(-17.10,-6.61,-10.65,7.25),base,z(7.84));
const northPorch=prism(rect(-6.43,6.52,-3.24,10.76),base,z(5.96));
const sideChapel=roof([[9.34,-5.51],[10.23,-7.40],[11.03,-7.99],[12.20,-7.59],[12.82,-6.64],[12.78,-5.40],[11.63,-4.62],[9.40,-4.99]],
 10.12,rect(10.73,-6.21,11.39,-5.28),12.78);
const tower=tiers([[3.02,rect(-24.13,-3.66,-17.61,3.18)],[8.46,rect(-24.14,-3.63,-17.61,3.18)],
 [9.07,rect(-24.08,-3.57,-17.64,3.14)],[17.77,rect(-24.06,-3.54,-17.65,3.13)],
 [18.47,rect(-24.12,-3.64,-17.58,3.24)],[19.71,rect(-24.12,-3.64,-17.58,3.24)],
 [20.29,rect(-24.07,-3.58,-17.62,3.19)],[20.82,circle([-21.02,-.48],2.65,8,Math.PI/8)]]);
const spire=radial([-21.02,-.48],8,[[20.05,2.50],[21.21,2.52],[23.69,2.44],[24.35,2.62],[25.16,2.16],
 [29.34,1.20],[32.31,.55],[topNap,.45]],Math.PI/8);
const flèche=radial([3.17,.03],8,[[18.03,.69],[20.25,.68],[21.05,.59],[21.57,.45]],Math.PI/8);
const piers=[
 ...[[-24.43,-2.91],[-24.46,2.18],[-18.28,-4.23],[-18.39,3.90],[-22.54,-4.26],[-22.62,3.76]].map(([x,y])=>
  tiers([[3.07,rect(x-1.11,y-.81,x+1.12,y+.81)],[12.85,rect(x-.96,y-.68,x+.98,y+.68)],
   [17.91,rect(x-.43,y-.41,x+.50,y+.42)]])),
 ...[[10.1,4.80],[12.19,4.75],[15.06,3.71],[16.97,1.72],[17.09,-1.77],[15.02,-3.71],[12.55,-4.61]].map(([x,y])=>
  tiers([[3.07,rect(x-.54,y-.58,x+.54,y+.58)],[9.35,rect(x-.48,y-.47,x+.48,y+.47)],
   [10.80,rect(x-.32,y-.31,x+.33,y+.32)]])),
];
const cuts=[
 roundArch([-23.97,-.20],-90,1.76,3.16,7.60,.69),
 ...[-1.85,1.43].map(y=>arch([-24.03,y],-90,1.06,10.25,17.64,.63)),
 ...[[-21.08,-3.43,0],[-21.08,3.02,180]].map(([x,y,a])=>arch([x,y],a,1.73,11.01,17.53,.61)),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return rose([-21.02+2.25*Math.cos(t),-.48+2.25*Math.sin(t)],a,.64,22.64,.52);}),
 ...[-8.75,-5.24].map(x=>roundArch([x,-6.60],0,1.61,5.30,10.13,.58)),
 ...[-8.62,-5.16].map(x=>roundArch([x,6.51],180,1.48,5.30,10.11,.57)),
 ...[-.58,3.33,7.12].flatMap((x,i)=>[
  arch([x,-12.80],0,i===1?2.16:1.75,7.30,i===1?16.63:13.33,.68),
  arch([x,12.54],180,i===1?2.20:1.78,7.28,i===1?16.60:13.38,.68),
 ]),
 ...[-.41,7.30].flatMap(x=>[squareNiche([x,-12.73],0,1.35,3.84,6.65,.57),squareNiche([x,12.46],180,1.31,3.84,6.62,.56)]),
 ...[[16.83,.08,90],[15.96,2.47,126],[15.98,-2.66,51],[13.62,3.94,151]].map(([x,y,a])=>arch([x,y],a,1.26,5.44,10.70,.57)),
];
const church=finish(footprint,[nave,...transepts,choir,westLink,northPorch,sideChapel,tower,spire,flèche,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "dorpskerk-ouddorp",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [54895.854,425509.294],
    xAxis: [0.9993766327,0.0353036247],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0511100001944558","NL.IMBAG.Pand.0511100001948125"],
    description: "Laatgotische dorpskerk met breed dwarsschip, veelhoekig koor en een westtoren met een achtkantige bovenbouw en spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 32.958,
      estimatedSpireNapM: topNap,
      modelHeightM: 29.607,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001944558",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16267",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16268",
      "https://www.eilandennieuws.nl/algemeen/algemeen/24051/zomeravondzang-en-matineeconcerten-in-dorpskerk-ouddorp",
      "https://commons.wikimedia.org/wiki/File:Kerk_en_toren_zuidgevel_tussenbouw_-_Ouddorp_-_20178352_-_RCE.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001948125",
    ],
  },
});
