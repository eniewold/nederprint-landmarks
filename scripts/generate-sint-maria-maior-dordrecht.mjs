import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.033;
const topNap = 14.31;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [5.14,5.029], [-8.629,5.029], [-12.747,4.988], [-12.913,3.354],
  [-13.051,1.735], [-13.529,1.81], [-14.188,-5.826], [-13.799,-5.84],
  [-13.794,-5.705], [-12.235,-5.821], [-12.244,-6.245], [-11.192,-6.325],
  [-11.184,-5.901], [-7.798,-6.119], [-7.803,-6.502], [-7.295,-6.546],
  [-7.288,-6.123], [-3.905,-6.367], [-3.937,-6.81], [-3.453,-6.844],
  [-3.422,-6.402], [-0.021,-6.671], [-0.045,-7.07], [0.457,-7.13],
  [0.463,-6.706], [1.581,-6.773], [1.545,-7.256], [2.996,-7.362],
  [3.001,-7.128], [4.454,-7.141], [4.899,0.451], [7.937,0.309],
  [7.953,-0.817], [18.489,-0.791], [18.432,4.896],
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

const nave=roof([[-14.22,-5.85],[-11.25,-6.34],[1.73,-6.79],[2.12,-6.60],[2.26,.78],[-10.59,1.82],[-13.55,1.84]],
 10.19,[[-13.86,-2.24],[1.83,-3.26],[2.05,-2.73],[-13.84,-1.68]],13.63);
const front=roof([[-14.22,-5.88],[-13.06,-5.93],[-12.39,1.86],[-13.54,1.86]],12.52,
 [[-13.91,-2.31],[-12.79,-2.37],[-12.75,-1.75],[-13.84,-1.70]],topNap);
const sideRoom=prism([[-13.52,1.47],[-10.46,1.50],[-10.53,5.12],[-12.92,5.08]],base,z(10.31));
const sideRoomRoof=roof(rect(-12.93,3.78,-10.51,5.09),11.53,rect(-12.86,3.80,-10.56,4.23),12.12);
const wing=prism([[-10.70,.84],[1.31,.72],[1.31,5.13],[-10.70,5.14]],base,z(6.76));
const rear=prism(rect(4.44,-.84,18.55,5.14),base,z(8.09));
const transition=roof([[.59,-7.40],[4.54,-7.40],[7.98,5.09],[.56,5.14]],6.81,
 [[1.82,-6.65],[2.08,-6.70],[2.04,4.98],[1.77,5.05]],8.75);
const pilasters=[-5.38,1.22].map(y=>{
 const x=-13.67+.087*y;
 return tiers([[2.04,rect(x-.47,y-.58,x+.31,y+.58)],[11.83,rect(x-.46,y-.55,x+.35,y+.55)],
  [12.42,rect(x-.51,y-.55,x+.44,y+.55)]]);
});
const cuts=[
 squareNiche([-13.85,-1.91],-85,1.51,2.48,6.85,.61),
 roundArch([-13.85,-1.90],-85,3.18,8.05,10.45,.63),
 ...[-10.02,-5.60,-1.63].map((x,i)=>roundArch([x,-5.78-.07*(x+12)],0,1.48,4.72,9.71,.56)),
 ...[7.06,10.46,14.18,17.04].map(x=>squareNiche([x,4.92],180,1.06,4.60,6.43,.52)),
 squareNiche([18.36,2.62],90,1.12,2.45,5.31,.58),
];
const church=finish(footprint,[nave,front,sideRoom,sideRoomRoof,wing,rear,transition,...pilasters],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-maria-maior-dordrecht",
  base,
  nodes,
  catalog: {
    name: "Sint Maria Maior",
    origin: [105620.226,425686.933],
    xAxis: [0.7915021784,-0.6111663453],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0505100000017972"],
    description: "Oud-katholieke zaalkerk achter de Voorstraat, met een neoclassicistische gevel, halfrond bovenlicht en lagere bijgebouwen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 14.279,
      estimatedSpireNapM: topNap,
      modelHeightM: 12.277,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000017972",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/13866",
      "https://www.ahn.nl/ahn-viewer",
      "https://indordrecht.nl/locaties/oud-katholieke-kerk-maria-maior/",
      "https://dordrecht.oudkatholiek.nl/wie-zijn-wij/",
    ],
  },
});
