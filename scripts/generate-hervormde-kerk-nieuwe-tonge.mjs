import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.329;
const topNap = 28.73;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-3.65,9.47], [-4.191,10.076], [-3.58,10.621], [-3.014,9.986],
  [4.255,10.029], [4.918,10.621], [5.432,10.047], [4.714,9.402],
  [6.782,9.43], [6.783,9.87], [12.281,9.89], [12.403,5.245],
  [12.049,5.236], [12.07,4.396], [14.506,4.459], [14.485,5.264],
  [15.223,5.284], [15.245,4.406], [17.258,3.612], [17.681,4.225],
  [18.472,3.912], [17.922,3.117], [19.2,1.375], [20.078,1.641],
  [20.1,0.788], [19.39,0.771], [19.447,-1.492], [20.444,-1.884],
  [19.946,-2.605], [19.1,-2.27], [17.843,-4.089], [18.402,-4.85],
  [17.72,-5.351], [17.134,-4.553], [15.184,-5.146], [15.206,-6.054],
  [14.407,-6.074], [14.37,-5.136], [11.863,-5.171], [11.844,-6.114],
  [11.027,-6.093], [11.028,-5.214], [8.595,-5.213], [8.574,-6.124],
  [7.83,-6.127], [7.811,-5.219], [4.401,-5.241], [4.422,-10.635],
  [5.211,-11.568], [4.671,-12.024], [4.007,-11.362], [-3.172,-11.439],
  [-3.902,-12.037], [-4.344,-11.574], [-3.696,-10.921], [-3.719,-6.193],
  [-8.689,-6.218], [-8.685,-7.274], [-9.457,-7.278], [-9.463,-6.204],
  [-14.087,-6.228], [-14.083,-7.32], [-14.903,-7.324], [-14.907,-6.228],
  [-19.379,-6.251], [-19.374,-7.301], [-20.243,-7.316], [-20.216,-6.56],
  [-24.328,-6.553], [-24.351,-7.339], [-25.018,-7.334], [-24.995,-4.699],
  [-25.206,-4.717], [-25.184,-3.366], [-26.565,-3.365], [-26.54,-2.421],
  [-25.491,-2.391], [-25.534,1.151], [-26.632,1.147], [-26.637,1.899],
  [-25.299,1.956], [-25.284,3.181], [-24.464,3.222], [-24.483,2.217],
  [-22.809,2.178], [-22.818,4.185], [-20.543,4.2], [-20.547,4.952],
  [-20.043,4.934], [-20.051,5.969], [-19.15,5.987], [-19.144,4.952],
  [-14.167,4.983], [-14.173,6.042], [-13.332,6.047], [-13.327,5.021],
  [-9.057,5.047], [-9.063,6.064], [-8.118,6.069], [-8.112,5.042],
  [-3.623,5.068],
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

const nave=roof(rect(-19.54,-6.27,5.03,5.14),8.88,rect(-19.40,-.69,4.97,-.04),15.49);
const choir=roof([[3.80,-5.32],[15.25,-5.26],[17.28,-4.66],[19.48,-2.35],[19.53,1.37],[17.69,3.51],[15.29,4.52],[3.78,4.53]],
 8.86,rect(3.84,-.64,15.87,.03),15.43);
const northWing=roof(rect(-3.75,-.53,4.73,10.13),8.94,rect(.10,-.49,.79,10.07),15.53);
const southWing=roof(rect(-3.78,-11.50,4.51,-.21),8.94,rect(.10,-11.42,.77,-.27),15.52);
const vestry=[
 roof(rect(6.11,4.23,12.48,9.94),4.02,rect(7.10,7.36,11.55,8.02),6.64),
 prism(rect(4.21,4.38,7.13,9.48),base,z(3.83)),
];
const westReturns=[
 roof(rect(-25.26,-6.59,-19.05,-2.69),7.64,rect(-25.17,-3.61,-19.13,-3.04),10.02),
 roof(rect(-24.57,1.57,-19.03,4.97),7.67,rect(-24.44,1.96,-19.14,2.57),9.70),
];
const tower=tiers([[.53,rect(-25.38,-4.78,-19.17,3.25)],[5.94,rect(-25.38,-4.75,-19.20,3.19)],
 [6.43,rect(-25.41,-4.79,-19.17,3.22)],[10.23,rect(-25.28,-4.62,-19.33,3.12)],
 [10.80,rect(-25.33,-4.65,-19.26,3.16)],[14.65,rect(-25.24,-4.54,-19.37,3.04)],
 [15.22,rect(-25.26,-4.61,-19.32,3.11)],[19.12,rect(-25.19,-4.49,-19.43,2.97)],
 [19.74,rect(-25.27,-4.55,-19.35,3.04)],[20.67,rect(-25.24,-4.51,-19.39,3.00)]]);
const spire=radial([-23.13,-.45],8,[[19.78,1.77],[21.05,1.77],[22.24,1.56],[25.51,.91],[27.53,.52],[topNap,.45]],Math.PI/8);
const piers=[
 ...[[-13.73,5.37],[-8.60,5.39],[-14.45,-6.65],[-9.05,-6.59],[8.20,-5.62],[11.44,-5.60],[14.81,-5.59],[18.02,-4.69],[19.56,-2.08],[19.52,1.17],[18.04,3.63],[14.85,4.78],
  [-3.61,-11.53],[4.58,-11.52],[-3.52,10.05],[4.80,10.04]].map(([x,y])=>
  tiers([[.29,rect(x-.62,y-.60,x+.62,y+.60)],[6.79,rect(x-.52,y-.50,x+.52,y+.50)],
   [9.10,rect(x-.31,y-.30,x+.31,y+.30)]])),
 ...[[-25.50,-2.81],[-25.50,1.53]].map(([x,y])=>tiers([[.35,rect(x-1.24,y-.52,x+.55,y+.53)],
  [8.14,rect(x-1.05,y-.47,x+.48,y+.48)],[12.15,rect(x-.61,y-.32,x+.39,y+.33)]])),
];
const cuts=[
 arch([-25.27,-.63],-90,1.94,.76,5.42,.66),
 ...[-2.47,1.14].map(y=>arch([-25.11,y],-90,1.17,13.19,17.80,.62)),
 ...[-23.94,-21.05].flatMap(x=>[arch([x,-4.49],0,1.08,13.26,17.71,.56),arch([x,2.95],180,1.08,13.24,17.70,.57)]),
 ...[[-25.10,-.59,-90],[-22.59,-4.48,0],[-22.65,2.95,180]].map(([x,y,a])=>rose([x,y],a,.58,18.75,.49)),
 ...[-16.66,-11.62,-6.49].flatMap(x=>[arch([x,-6.13],0,1.62,2.22,8.30,.60),arch([x,4.95],180,1.60,2.24,8.28,.60)]),
 arch([.45,9.91],180,2.36,2.67,11.23,.65),
 arch([.31,-11.31],0,2.34,2.70,11.34,.65),
 ...[6.22,9.80,13.02,16.33].map(x=>arch([x,-5.05],0,1.49,2.25,8.34,.56)),
 ...[[19.33,-.25,90],[18.14,2.27,120],[18.27,-3.34,65]].map(([x,y,a])=>arch([x,y],a,1.44,2.72,8.32,.56)),
 ...[7.94,10.83].map(x=>squareNiche([x,9.73],180,1.09,1.46,3.63,.57)),
];
const church=finish(footprint,[nave,choir,northWing,southWing,...vestry,...westReturns,tower,spire,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-nieuwe-tonge",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk",
    origin: [70537.839,414607.186],
    xAxis: [0.9960460764,-0.088838132],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0559100000004347","NL.IMBAG.Pand.0559100000008490"],
    description: "Eenbeukige kruiskerk aan de Kerkring met vijfzijdig koor, consistorie en gedrongen westtoren met balustrade en achtzijdige spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 28.379,
      estimatedSpireNapM: topNap,
      modelHeightM: 28.401,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000004347",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/29798",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.openmonumentendag.nl/monument/hervormde-kerk-67/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwe-Tonge",
      "https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0108.php",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000008490",
    ],
  },
});
