import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -1.205;
const topNap = 40.31;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-16.832,-11.174], [-10.133,-13.245], [-9.263,-13.245], [-9.135,-11.112],
  [-4.093,-11.447], [-4.113,-11.795], [-2.662,-11.855], [-2.632,-11.534],
  [1.446,-11.701], [1.465,-12.031], [2.933,-12.099], [2.946,-11.771],
  [7.874,-11.985], [7.848,-12.567], [12.986,-12.769], [13.314,-7.152],
  [16.885,-7.238], [17.191,0.711], [13.518,0.944], [13.552,2.006],
  [12.935,2.047], [13.103,10.46], [11.716,10.517], [11.786,13.212],
  [9.751,13.287], [-3.361,13.194], [-11.749,13.287],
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

const nave=roof([[-15.03,-8.98],[11.93,-10.02],[12.45,3.68],[-14.99,4.28]],17.34,
 [[-14.78,-2.38],[11.76,-3.34],[11.82,-2.67],[-14.76,-1.81]],21.55);
const northAisle=prism([[-13.8,3.72],[8.51,3.45],[8.53,7.18],[-3.14,7.40],[-13.78,7.38]],base,z(10.19));
const southAisle=prism([[-14.47,-11.31],[8.28,-12.08],[8.53,-8.71],[-14.32,-8.38]],base,z(10.18));
const annexes=[
 prism([[-13.75,6.45],[-4.0,6.27],[-3.86,13.34],[-11.83,13.35]],base,z(7.04)),
 prism(rect(-3.65,6.29,13.17,12.50),base,z(6.50)),
 prism(rect(-5.96,7.82,11.28,13.34),base,z(3.08)),
 roof([[-16.88,-11.28],[-9.17,-13.30],[-9.08,-8.83],[-16.06,-8.03]],9.24,
  [[-14.52,-10.02],[-10.29,-10.60],[-10.25,-9.74],[-14.48,-9.28]],12.77),
 prism(rect(-16.29,-8.83,-13.75,-2.08),base,z(3.92)),
];
const westFront=tiers([[-1.19,rect(11.63,-7.27,14.76,.97)],[8.50,rect(11.61,-7.27,14.77,.97)],
 [16.44,rect(11.69,-7.25,14.74,.95)],[18.33,rect(11.76,-6.58,14.78,.38)],
 [19.10,rect(11.86,-4.68,14.74,-1.56)]]);
const portico=tiers([[-1.19,rect(14.20,-7.30,17.20,.94)],[1.04,rect(14.18,-7.29,17.19,.87)],
 [6.63,rect(14.23,-7.21,17.16,.83)],[7.15,rect(14.22,-7.24,17.18,.86)],
 [7.76,rect(14.24,-7.19,17.14,.80)],[8.65,rect(14.88,-4.50,17.03,-1.71)]]);
const shafts=[[-10.02,10.58,40.31],[3.91,10.99,40.25]].flatMap(([y,x,top])=>[
 tiers([[-1.19,rect(x-2.76,y-2.79,x+2.75,y+2.79)],[11.47,rect(x-2.71,y-2.75,x+2.73,y+2.75)],
  [12.26,rect(x-2.77,y-2.85,x+2.81,y+2.81)],[26.88,rect(x-2.35,y-2.34,x+2.40,y+2.34)],
  [27.55,rect(x-2.41,y-2.50,x+2.49,y+2.43)],[28.17,rect(x-2.51,y-2.61,x+2.57,y+2.55)],
  [29.56,rect(x-2.19,y-2.23,x+2.18,y+2.21)],[30.12,rect(x-2.19,y-2.22,x+2.19,y+2.21)],
  [31.60,circle([x,y],1.92,8,Math.PI/8)]]),
 radial([x,y],8,[[30.51,1.82],[32.64,1.74],[33.17,1.64],[33.78,1.53],[34.89,1.48],
  [35.44,1.57],[36.06,1.43],[37.06,1.24],[38.20,.88],[39.20,.51],[top,.45]],Math.PI/8),
]);
const pilasters=[-6.57,-5.49,-.99,.16].map(y=>tiers([[-1.19,rect(16.30,y-.41,17.19,y+.41)],
 [6.44,rect(16.37,y-.34,17.14,y+.34)],[7.12,rect(16.26,y-.46,17.17,y+.46)]]));
const cuts=[
 roundArch([17.02,-3.21],90,2.71,.67,5.99,.77),
 roundArch([14.53,-3.16],90,3.12,9.06,16.22,.71),
 ...[-5.11,-1.21].map(y=>squareNiche([14.54,y],90,.69,9.03,13.80,.49)),
 ...[[-10.02,10.58],[3.91,10.99]].flatMap(([y,x])=>[
  roundArch([x+2.33,y],90,1.34,17.36,26.80,.68),
  roundArch([x-2.27,y],-90,1.21,18.03,26.47,.60),
  roundArch([x,y-2.29],0,1.29,17.57,26.62,.61),
  roundArch([x,y+2.27],180,1.27,17.54,26.62,.61),
  ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return roundArch([x+1.40*Math.cos(t),y+1.40*Math.sin(t)],a,.73,33.02,35.27,.46);}),
 ]),
 ...[-10.90,-6.66,-2.42,1.71,5.89].flatMap(x=>[
  roundArch([x,-9.03-.038*(x+10.9)],0,1.32,12.00,16.80,.52),
  roundArch([x,3.91-.022*(x+10.9)],180,1.35,11.97,16.84,.52),
 ]),
 ...[-6.07,-1.65,2.81,7.21].map(x=>roundArch([x,-11.01-.047*(x+10.47)],0,1.32,4.32,9.49,.55)),
];
const church=finish(footprint,[nave,northAisle,southAisle,...annexes,westFront,portico,...shafts,...pilasters],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "paradijskerk-rotterdam",
  base,
  nodes,
  catalog: {
    name: "Paradijskerk",
    origin: [91985.691,436910.655],
    xAxis: [0.3693047224,-0.9293083568],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0599100000655422"],
    description: "Neobarokke kerk aan de Nieuwe Binnenweg met twee torens met lantaarns en helmdaken rond een centrale portiek.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 40.159,
      estimatedSpireNapM: topNap,
      modelHeightM: 41.515,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000655422",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32801",
      "https://www.ahn.nl/ahn-viewer",
      "https://oudkatholiek.nl/kerkplek/rotterdam/",
      "https://paradijskerk.oudkatholiek.nl/2023/06/05/welkom-in-de-paradijskerk/",
      "https://www.architectuurgids.nl/project/list_projects_of_city/cit_id/242/prj_id/1465",
    ],
  },
});
