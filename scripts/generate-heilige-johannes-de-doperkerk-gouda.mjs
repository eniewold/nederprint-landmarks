import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.21;
const topNap = 14.41;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.993,-7.007], [16.821,-6.585], [15.979,6.359], [-15.016,6.359],
  [-14.978,5.845], [-15.409,5.215], [-15.431,4.985], [-17.942,4.819],
  [-17.547,-2.542], [-16.476,-2.433], [-16.444,-2.863], [-16.341,-3.283],
  [-16.264,-3.483], [-16.057,-3.862], [-15.931,-4.037], [-15.637,-4.352],
  [-15.471,-4.49], [-15.104,-4.72], [-14.707,-4.884], [-14.5,-4.941],
  [-14.071,-5.001], [-13.641,-4.985], [-13.583,-6.425], [0.923,-5.704],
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

const churchHall=roof([[-14.28,-.38],[3.75,.10],[4.83,6.42],[-14.86,6.42]],8.67,
 [[-11.84,1.94],[.30,2.48],[.30,3.16],[-11.84,2.62]],13.40);
const eastHip=roof([[-.83,.21],[4.84,.49],[4.84,6.39],[-.83,6.40]],9.19,rect(-.36,2.61,1.47,3.50),14.39);
const streetNorth=roof([[3.50,-2.80],[16.66,-2.59],[16.11,6.41],[4.57,6.40]],10.14,
 [[7.11,1.42],[16.28,1.67],[16.28,2.22],[7.11,2.00]],13.95);
const streetSouth=roof([[3.36,-7.07],[16.88,-6.62],[16.60,-2.55],[3.42,-2.76]],10.14,
 [[5.24,-5.00],[16.69,-4.81],[16.69,-4.27],[5.24,-4.47]],12.77);
const rearHall=prism([[-18.02,-2.58],[-16.41,-2.50],[-16.02,-3.62],[-13.06,-3.63],[-11.92,6.40],[-15.04,6.40],[-15.56,4.91],[-17.97,4.88]],base,z(9.49));
const connectors=[
 roof([[-13.64,-3.65],[-1.40,-3.07],[3.44,-2.81],[3.70,.30],[-13.97,.78]],8.44,
  [[-12.89,-2.61],[1.61,-2.00],[1.61,-1.54],[-12.89,-2.11]],11.17),
 prism([[-16.54,-5.04],[-13.53,-6.47],[-1.17,-5.82],[-1.13,-2.94],[-16.53,-2.19]],base,z(2.94)),
 roof([[.73,-7.10],[3.56,-7.03],[3.69,-2.51],[-1.16,-2.87],[-1.21,-5.81]],4.02,
  rect(.92,-3.99,3.59,-3.24),8.16),
];
const portalFront=tiers([[.03,rect(15.76,-6.73,16.96,-2.62)],[10.23,rect(15.77,-6.73,16.93,-2.62)],
 [11.36,rect(15.79,-6.52,16.88,-2.80)],[12.16,rect(15.87,-6.13,16.85,-3.25)],
 [12.93,rect(16.05,-5.55,16.76,-3.87)]]);
const centralFront=tiers([[.03,rect(15.19,-2.73,16.85,3.81)],[11.27,rect(15.22,-2.69,16.82,3.79)],
 [12.65,rect(15.27,-1.91,16.79,3.02)],[13.93,rect(15.30,.04,16.74,1.18)],[topNap,rect(15.55,.29,16.66,.92)]]);
const rightFront=roof(rect(15.29,3.47,16.40,6.42),10.85,rect(15.32,4.72,16.34,5.32),12.78);
const cuts=[
 squareNiche([16.60,-4.64],94,1.40,.32,4.30,.67),
 roundArch([16.60,-4.61],94,1.79,5.16,10.05,.64),
 ...[-1.83,.55,2.80].flatMap(y=>[
  roundArch([16.43-.066*(y+1.83),y],94,1.02,.37,4.09,.55),
  ...[5.05,8.26].map(z0=>squareNiche([16.43-.066*(y+1.83),y],94,1.04,z0,z0+2.18,.54)),
 ]),
 squareNiche([16.08,5.09],94,1.29,.34,4.02,.57),
 ...[4.16,5.83].map(y=>roundArch([16.06-.068*(y-4.16),y],94,.98,5.20,9.81,.57)),
 ...[.18,2.31].map(y=>roundArch([-17.65-.052*y,y],-86,1.33,4.70,8.88,.55)),
];
const church=finish(footprint,[churchHall,eastHip,streetNorth,streetSouth,rearHall,...connectors,portalFront,centralFront,rightFront],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "heilige-johannes-de-doperkerk-gouda",
  base,
  nodes,
  catalog: {
    name: "Heilige Johannes de Doperkerk",
    origin: [108251.401,447069.497],
    xAxis: [0.7756163682,0.6312046018],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0513100011120479"],
    description: "Oud-katholieke schuilkerk aan de Hoge Gouwe met een woonhuisachtige straatwand, rondboogvenster boven de kerkdeur en zaal achter de voorhuizen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 14.441,
      estimatedSpireNapM: topNap,
      modelHeightM: 14.62,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0513100011120479",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16761",
      "https://www.ahn.nl/ahn-viewer",
      "https://oudkatholiek.nl/kerkplek/gouda/",
      "https://gouda.oudkatholiek.nl/wie-zijn-wij/historie-gouda/groene-hart-archieven/",
      "https://www.goudatijdmachine.nl/omeka/s/data/item/101762",
    ],
  },
});
