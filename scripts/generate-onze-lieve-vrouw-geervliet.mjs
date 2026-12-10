import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.064;
const topNap = 37.85;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-20.403,5.706], [-20.353,5.296], [-20.241,-6.908], [-20.142,-6.92],
  [-16.507,-6.864], [-16.563,-9.779], [-15.856,-9.765], [-15.883,-9.157],
  [-12.559,-9.162], [-11.554,-9.185], [-11.527,-9.793], [-10.82,-9.779],
  [-10.86,-9.271], [-7.138,-9.325], [-7.1,-9.833], [-6.405,-9.919],
  [-6.431,-9.311], [-2.81,-9.353], [-2.783,-9.962], [-2.175,-9.935],
  [-2.201,-9.327], [3.939,-9.377], [3.952,-10.084], [4.56,-10.059],
  [4.546,-9.352], [4.956,-9.3], [5.861,-9.311], [7.362,-9.396],
  [7.289,-9.99], [7.897,-9.965], [7.958,-9.469], [10.476,-9.475],
  [10.501,-10.084], [11.009,-10.044], [10.984,-9.437], [14.209,-9.43],
  [14.274,-4.804], [16.68,-4.898], [16.67,-5.804], [21.32,-5.67],
  [21.466,-4.479], [24.676,-2.96], [25.433,-3.355], [25.693,-2.883],
  [24.861,-2.277], [24.916,1.445], [25.782,1.942], [25.347,2.499],
  [24.493,2.1], [21.474,3.782], [21.498,4.787], [20.692,4.784],
  [20.694,3.979], [17.568,3.959], [17.553,4.666], [16.846,4.653],
  [16.849,3.847], [13.424,3.865], [13.411,4.572], [12.505,4.581],
  [12.52,3.875], [9.493,3.844], [9.491,4.65], [8.574,4.561],
  [8.588,3.855], [5.151,3.773], [5.07,7.208], [5.679,7.235],
  [5.676,8.041], [5.069,8.014], [5.062,11.239], [5.46,11.19],
  [5.545,11.886], [4.739,11.884], [4.645,15.221], [5.004,15.68],
  [4.52,15.84], [4.259,15.368], [-2.5,15.293], [-2.848,15.738],
  [-3.083,15.465], [-2.823,15.131], [-2.753,11.596], [-3.46,11.581],
  [-3.421,11.073], [-2.615,11.076], [-2.584,8.049], [-6.516,8.029],
  [-6.517,8.835], [-7.126,8.809], [-7.211,8.114], [-10.945,8.069],
  [-10.859,8.764], [-11.666,8.761], [-11.651,8.054], [-15.893,7.972],
  [-15.895,8.778], [-16.404,8.74], [-16.36,5.812],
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

const nave=roof([[-16.80,-9.41],[1.91,-9.43],[2.14,8.19],[-16.42,8.08]],6.57,
 [[-16.33,-.80],[1.78,-.91],[1.78,-.23],[-16.31,-.15]],16.56);
const transeptNorth=roof([[-2.65,-.95],[5.00,-.95],[4.73,15.46],[-2.84,15.41]],
 10.78,rect(.81,-.65,1.50,15.39),16.70);
const transeptSouth=roof([[-2.68,-9.45],[4.95,-9.45],[4.97,-.45],[-2.57,-.43]],
 10.94,rect(.82,-9.40,1.57,-.55),16.62);
const choir=roof([[1.89,-5.99],[14.23,-4.93],[21.40,-4.84],[24.99,-2.90],[24.99,1.77],[21.43,3.88],[1.93,3.92]],
 10.47,rect(1.95,-1.10,21.14,-.38),16.62);
const lower=roof(rect(4.11,-9.64,14.31,-4.58),5.31,rect(4.29,-5.26,14.24,-4.70),8.94);
const entranceSides=[
 roof(rect(-20.43,-6.94,-16.30,-3.04),3.72,rect(-20.35,-4.21,-16.40,-3.45),9.44),
 roof(rect(-20.45,.83,-16.24,5.83),3.51,rect(-20.39,1.68,-16.37,2.39),10.02),
];
const tower=tiers([[-.06,rect(-20.40,-4.12,-14.88,2.67)],[11.00,rect(-20.32,-4.03,-14.97,2.58)],
 [11.77,rect(-20.38,-4.10,-14.93,2.63)],[17.71,rect(-20.29,-3.97,-15.03,2.48)],
 [18.32,rect(-20.33,-4.03,-14.96,2.53)],[19.67,rect(-19.88,-3.67,-15.59,1.95)],
 [23.65,rect(-19.74,-3.43,-15.71,1.66)],[24.33,circle([-17.96,-.84],2.08,8,Math.PI/8)]]);
const spire=radial([-17.96,-.84],8,[[22.80,1.70],[23.90,1.98],[25.01,1.83],[26.01,1.53],[31.02,.92],[36.52,.47],[topNap,.45]],Math.PI/8);
const buttresses=[
 ...[-16.22,-11.19,-6.76,-2.48,4.22,7.62,10.75].map(x=>tiers([[.01,rect(x-.54,-10.12,x+.54,-8.78)],[5.21,rect(x-.48,-9.99,x+.48,-8.94)],[6.68,rect(x-.37,-9.28,x+.37,-8.94)]])),
 ...[[-16.16,8.27],[-11.26,8.29],[-6.85,8.27],[-3.03,11.32],[5.19,7.67],[5.02,11.51],[4.55,15.15],[-2.76,15.13],[9.03,4.12],[12.97,4.10],[17.18,4.16],[21.06,4.23],[24.95,1.79],[24.93,-2.64]].map(([x,y])=>
  tiers([[.01,rect(x-.61,y-.65,x+.61,y+.65)],[y<8&&x<0?5.52:8.66,rect(x-.52,y-.57,x+.52,y+.57)],[y<8&&x<0?6.75:10.73,rect(x-.29,y-.31,x+.29,y+.31)]])),
];
const cuts=[
 arch([-20.28,-.85],-90,1.90,.27,5.28,.73),
 ...[-14.03,-9.23,-4.80].flatMap((x,i)=>[
  arch([x,8.00],180,1.70,1.96,6.35,.61),
  arch([x,[-9.08,-9.22,-9.30][i]],0,1.70,1.86,6.32,.62),
 ]),
 arch([1.13,15.27],180,2.60,2.84,12.76,.66),
 arch([1.10,-9.29],0,2.43,2.59,12.02,.67),
 ...[7.29,11.14,15.12,19.13].map(x=>arch([x,3.86],180,1.62,3.21,9.77,.57)),
 ...[[24.82,-.48,90],[23.43,2.69,122],[23.52,-3.71,63]].map(([x,y,a])=>arch([x,y],a,1.83,3.68,10.27,.64)),
 ...[[-19.67,-.87,-90],[-15.72,-.87,90],[-17.84,-3.31,0],[-17.84,1.57,180]].flatMap(([x,y,a])=>[
  squareNiche([x,y],a,.84,19.87,21.76,.51),
  rose([x,y],a,.68,22.69,.55),
 ]),
];
const church=finish(footprint,[nave,transeptNorth,transeptSouth,choir,lower,...entranceSides,tower,spire,...buttresses],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "onze-lieve-vrouw-geervliet",
  base,
  nodes,
  catalog: {
    name: "Onze Lieve Vrouwekerk",
    origin: [77305.047,430743.231],
    xAxis: [0.9925295125,0.1220047816],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0568100000100162"],
    description: "Kerk met een brede schipkap, dwarsschip, diep driezijdig koor en westtoren met houten lantaarn en ingesnoerde spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 37.795,
      estimatedSpireNapM: topNap,
      modelHeightM: 37.914,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100162",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9366",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.nissewaardig.nl/putten/album-geervliet/monumenten-geervliet",
      "https://www.openmonumentendag.nl/monument/onze-lieve-vrouwe-kerk-geervliet/",
    ],
  },
});
