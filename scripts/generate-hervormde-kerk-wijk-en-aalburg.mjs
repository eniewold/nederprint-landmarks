import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 3.597;
const topNap = 55.78;
const z = (nap) => nap - groundHeight;

// Gezamenlijke BAG-contour van kerk en toren, in het lokale assenstelsel.
const footprint = [
  [-15.149,4.618], [-15.195,7.819], [7.185,8.164], [7.237,5.234],
  [16.272,5.307], [16.778,6.401], [17.369,6.143], [16.991,5.245],
  [19.391,2.693], [20.337,3.065], [20.57,2.449], [19.6,2.042],
  [19.578,-1.456], [20.48,-1.814], [20.265,-2.405], [19.339,-2.027],
  [16.876,-4.608], [17.319,-5.494], [16.694,-5.808], [16.256,-4.847],
  [12.62,-4.82], [12.629,-5.799], [11.95,-5.806], [11.958,-4.827],
  [7.122,-4.729], [7.177,-7.574], [-13.46,-7.527], [-20.502,-7.574],
  [-20.525,-4.223], [-23,-4.2635],
  [-23.1418,4.488], [-22.4474,4.4773], [-22.4507,5.3046], [-22.4288,5.5659],
  [-22.3624,5.8205], [-22.2527,6.0583], [-22.1057,6.2742], [-21.9237,6.4633],
  [-21.7122,6.6163], [-21.4764,6.7318], [-21.2258,6.8051], [-20.9637,6.8355],
  [-20.7035,6.8198], [-20.4479,6.7613], [-20.2072,6.6584], [-19.9866,6.5167],
  [-19.7938,6.3404], [-19.6342,6.1331], [-19.5122,5.9004], [-19.4316,5.6519],
  [-19.3948,5.392], [-19.3414,4.4774], [-15.1493,4.6176], [-14.73927,4.61038],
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

function niche([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.15 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-15.27,-7.70,7.26,8.35),11.47,rect(-15.24,-3.04,7.21,3.56),19.09);
const northSlope = roof(rect(-15.19,3.1,7.23,8.34),11.47,rect(-15.18,3.31,7.22,3.52),19.11);
const southSlope = roof(rect(-15.19,-7.70,7.23,-2.61),11.46,rect(-15.18,-3.00,7.23,-2.75),19.07);
const choir = roof([[6.73,-5.24],[16.49,-5.42],[19.63,-2.49],[20.67,-1.62],[20.63,2.52],
  [17.02,5.87],[6.68,5.58]],9.45,rect(6.76,.10,16.18,.34),15.89);
const porch = [
  roof(rect(-20.58,-7.78,-14.51,-4.11),8.28,rect(-18.78,-7.66,-18.54,-4.16),12.69),
  prism(rect(-20.55,-7.72,-19.35,-4.02),base,z(8.13)),
];
const towerFoot = [[-23.18,-4.35],[-14.28,-4.28],[-14.28,4.66],[-23.22,4.55]];
const upperWalls = [[-23.06,-4.29],[-14.32,-4.29],[-14.34,4.61],[-23.10,4.5]];
const tower = [
  prism(towerFoot,base,z(22.27)),
  tiers([[22.12,towerFoot],[22.75,upperWalls],[34.72,upperWalls]]),
  tiers([[34.36,upperWalls],[34.84,upperWalls],[37.96,circle([-17.65,.03],2.20,8,Math.PI/8)]]),
  radial([-17.65,.03],8,[[37.28,2.12],[43.50,1.52],[49.58,.85],[topNap,.44]],Math.PI/8),
  radial([-20.93,5.21],12,[[3.28,1.66],[30.95,1.66],[33.5,.57],[34.9,.45]]),
];
const recesses = [
  ...[-1.96,1.47].map(y=>niche([-23.05,y],-90,1.26,28.55,33.15,.62)),
  ...[-20.97,-17.97].map(x=>niche([x,-4.39],0,1.11,28.6,33.12,.34)),
  niche([-17.7,4.72],180,1.17,28.6,33.12,.40),
  ...[-8.75,-3.65,1.13,5.76].flatMap(x=>[
    niche([x,-7.56],0,1.74,5.71,10.44,.55),
    niche([x,8.02],180,1.74,5.71,10.44,.60),
  ]),
  niche([19.58,.15],90,1.28,5.72,8.78,.55),
  ...[-1.28,1.25].map(y=>niche([-23.12,y],-90,1.12,12.29,20.44,.37)),
  ...[-21.70,-19.1,-16.43].map(x=>niche([x,-4.24],0,1.02,11.02,21.09,.35)),
  niche([-23.02,.08],-90,1.55,4.01,8.28,.6),
];
const church = finish([nave,northSlope,southSlope,choir,...porch,...tower],recesses);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "hervormde-kerk-wijk-en-aalburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Hervormde Kerk Wijk",
    origin: [137342.132,419079.637],
    xAxis: [0.99163824,0.12904881],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0738100000005013","NL.IMBAG.Pand.0738100000000226"],
    description: "Hervormde kerk aan de Grote Kerkstraat met een hoog westelijk torenlichaam, een achtzijdige leien spits en een laag vijfzijdig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 55.492,
      estimatedSpireNapM: topNap,
      modelHeightM: 52.183,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000005013",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000000226",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/6803",
      "https://hervormdwijk.nl/wie-zijn-wij/gebouwen/kerk/",
      "https://oomeraamsdonk.nl/portfolio-items/restauratie-nh-kerk-te-wijk-en-aalburg/",
      "https://www.ad.nl/rivierenland/groeten-uit-wijk-en-aalburg-het-brabantse-dorpje-waar-je-nog-stokvis-kunt-kopen~a8cfc5cc/",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Wijk,_Aalburg)"
    ],
  },
});
