import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.531;
const topNap = 33.52;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [14.317,7.341], [-15.047,7.341], [-15.047,-7.322], [14.528,-7.322],
  [14.528,-2.701], [16.002,-2.702], [16.003,2.896], [14.317,2.895],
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

const nave = roof(rect(-15.09,-7.36,14.61,7.37),8.43,rect(-15.08,.22,14.60,.53),14.58);
const front = roof(rect(13.83,-7.36,14.63,7.37),8.88,rect(13.85,.05,14.60,.85),15.01);
const rear = roof(rect(-15.09,-7.36,-14.32,7.38),8.64,rect(-15.08,.02,-14.34,.73),14.90);
const tower = [
  prism(rect(10.20,-2.73,16.07,2.94),base,z(16.74)),
  roof(rect(15.01,-1.88,16.05,2.10),16.28,rect(15.03,-.12,16.07,.33),19.21),
  roof(rect(11.45,-2.79,14.82,-2.04),16.33,rect(12.88,-2.77,13.35,-2.07),19.00),
  roof(rect(11.45,2.40,14.82,2.96),16.33,rect(12.88,2.42,13.35,2.94),19.00),
  tiers([[16.61,rect(10.24,-2.61,15.94,2.83)],[18.83,circle([13.14,.20],2.08,8,Math.PI/8)]]),
  radial([13.14,.20],8,[[18.62,2.08],[24.57,2.00],[25.50,2.03],[29.02,1.19],[32.73,.54],[topNap,.44]],Math.PI/8),
];
const corners = [-14.45,13.77].flatMap(x=>[-6.84,6.88].flatMap(y=>[
  prism(rect(x-.53,y-.47,x+.53,y+.47),base,z(8.17)),
  tiers([[8.07,rect(x-.53,y-.47,x+.53,y+.47)],[9.78,rect(x-.33,y-.33,x+.33,y+.33)],
    [10.30,rect(x-.24,y-.24,x+.24,y+.24)]]),
]));
const cuts = [
  ...[-12.52,-7.72,-2.85,2.02,6.88,11.76].flatMap((x,i)=>[
    roundArch([x,-7.32],0,1.90,3.62,7.72,i===5?.22:.58),
    roundArch([x,7.34],180,1.90,3.62,7.72,i===5?.22:.58),
  ]),
  ...[-4.76,4.96].flatMap(y=>[
    roundArch([14.53,y],90,1.72,3.79,7.92,.61),
    ...[-.63,0,.63].map(d=>roundArch([14.53,y+d],90,.52,1.80,3.10,.48)),
  ]),
  roundArch([16.00,.10],90,2.28,-.35,3.73,.81),
  roundArch([16.00,.10],90,2.43,6.05,10.86,.68),
  rose([16.00,.10],90,.65,16.40,.53),
  rose([13.11,-2.71],0,.56,16.32,.48),
  rose([13.11,2.90],180,.56,16.32,.48),
  ...[-1.60,.05,1.71].map(y=>roundArch([16.00,y],90,.67,13.35,15.35,.53)),
  ...[0,45,90,135,180,225,270,315].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return roundArch([13.14+1.88*Math.cos(angle),.20+1.88*Math.sin(angle)],a,.95,20.15,23.75,.55);
  }),
  squareNiche([-15.05,2.05],-90,1.16,-.37,2.96,.68),
  squareNiche([-15.05,4.44],-90,1.06,2.88,5.09,.53),
  squareNiche([-15.05,2.05],-90,1.05,4.91,7.22,.56),
  squareNiche([11.82,-7.32],0,1.47,.72,2.99,.53),
];
const church = finish(footprint,[nave,front,rear,...tower,...corners],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-dirkshorn",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk",
    origin: [113836.685,529299.845],
    xAxis: [0.1729965481,0.9849224306],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0395100000007463"],
    description: "Eclectische zaalkerk met aangezette kopgevels, rondboogvensters en een grotendeels ingebouwde toren met achtzijdige lantaarn en naaldspits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 34.266,
      estimatedSpireNapM: topNap,
      modelHeightM: 34.051,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000007463",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/498906",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Dirkshorn",
      "https://klokkenwiki.nl/Dirkshorn_gem._Schagen_-_Hervormde_Kerk_en_toren.",
    ],
  },
});
