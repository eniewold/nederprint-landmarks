import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.096;
const topNap = 27.5;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-15.791,3.224], [-15.767,7.177], [-11.541,7.151], [-11.54,7.464],
  [-10.83,7.459], [-10.832,7.026], [-7.981,7.009], [-7.98,7.364],
  [-7.293,7.358], [-7.296,6.905], [-4.35,6.886], [-4.348,7.28],
  [-3.796,7.276], [-3.774,6.924], [-3.756,6.924], [-3.601,9.332],
  [-0.934,9.252], [-0.925,7.136], [-0.298,7.132], [-0.301,6.662],
  [2.803,6.644], [2.806,6.974], [3.404,6.97], [3.402,6.569],
  [4.063,6.565], [4.053,5.162], [8.767,5.132], [8.77,5.733],
  [9.298,5.729], [9.293,4.957], [12.68,4.936], [12.683,5.498],
  [13.186,5.496], [13.18,4.645], [14.908,3.571], [15.485,3.931],
  [15.853,3.558], [15.152,3.121], [16.116,1.569], [16.928,1.563],
  [16.925,1.024], [16.243,1.03], [16.23,-1.148], [16.847,-1.151],
  [16.844,-1.819], [16.245,-1.446], [15.107,-3.278], [15.689,-3.64],
  [15.363,-4.168], [14.715,-3.765], [13.576,-4.474], [13.548,-8.955],
  [14.155,-8.959], [13.769,-9.58], [13.459,-9.388], [8.719,-9.358],
  [8.714,-10.187], [8.178,-10.185], [8.183,-9.483], [7.933,-9.481],
  [7.964,-4.758], [3.689,-4.731], [3.683,-5.748], [2.982,-5.745],
  [2.978,-6.325], [2.347,-6.321], [2.353,-5.662], [-0.684,-5.644],
  [-0.687,-6.189], [-1.306,-6.185], [-1.301,-5.528], [-4.301,-5.511],
  [-4.304,-5.952], [-4.843,-5.948], [-4.84,-5.398], [-7.855,-5.379],
  [-7.858,-5.858], [-8.463,-5.855], [-8.458,-5.265], [-11.434,-5.246],
  [-11.437,-5.726], [-11.996,-5.724], [-11.992,-5.131], [-15.085,-5.112],
  [-15.088,-5.644], [-15.653,-5.64], [-15.65,-5.036], [-16.2,-5.032],
  [-16.182,-2.183], [-20.405,-2.157], [-20.371,3.194], [-15.791,3.166],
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

const nave=roof([[-16.22,-5.29],[3.71,-5.81],[3.67,6.88],[-15.81,7.20]],7.93,
 [[-15.57,-.02],[4.02,-.40],[4.02,.24],[-15.57,.60]],16.86);
const choir=roof([[2.98,-4.85],[13.62,-5.41],[15.22,-3.35],[16.29,-1.31],[16.29,1.35],[15.18,3.31],[13.22,4.96],[3.20,5.26]],
 9.47,rect(3.21,-.37,12.83,.24),16.81);
const vestry=roof(rect(7.90,-9.58,13.61,-4.68),5.63,rect(10.56,-9.46,11.18,-4.72),9.36);
const mainPorch=roof(rect(-3.79,6.64,-.90,9.36),3.79,rect(-2.58,6.75,-2.13,9.32),5.03);
const tower=tiers([[.08,rect(-20.45,-2.22,-14.64,3.27)],[9.52,rect(-20.37,-2.17,-14.66,3.20)],
 [10.23,rect(-20.41,-2.22,-14.63,3.23)],[17.98,rect(-20.32,-2.07,-14.69,3.13)],
 [18.62,rect(-20.40,-2.12,-14.62,3.18)],[19.19,circle([-17.52,.46],2.57,8,Math.PI/8)]]);
const spire=radial([-17.52,.46],8,[[18.88,2.52],[20.15,1.75],[23.48,1.12],[26.13,.68],[topNap,.45]],Math.PI/8);
const piers=[
 ...[[-11.15,7.16],[-7.64,7.07],[-4.08,7.01],[3.10,6.68],[-15.37,-5.36],[-11.74,-5.46],[-8.16,-5.54],[-4.56,-5.67],[-1.00,-5.90],[2.65,-6.03]].map(([x,y])=>
  tiers([[.07,rect(x-.49,y-.57,x+.49,y+.57)],[6.26,rect(x-.45,y-.49,x+.45,y+.49)],[8.49,rect(x-.29,y-.28,x+.29,y+.28)]])),
 ...[[9.03,5.30],[12.99,5.07],[15.48,3.56],[16.51,1.27],[16.47,-1.48],[15.30,-3.72]].map(([x,y])=>
  tiers([[.07,rect(x-.51,y-.53,x+.51,y+.53)],[7.51,rect(x-.45,y-.45,x+.45,y+.45)],[9.47,rect(x-.29,y-.29,x+.29,y+.29)]])),
];
const cuts=[
 arch([-20.24,.47],-90,1.52,.19,4.29,.62),
 ...[[-20.25,.48,-90],[-17.54,-2.02,0],[-17.54,3.07,180]].flatMap(([x,y,a])=>[
  arch([x,y],a,1.29,12.01,15.46,.63),
  rose([x,y],a,.55,17.14,.42),
 ]),
 ...[[-13.49,7.06],[-9.46,6.95],[-5.85,6.81],[1.05,6.57]].map(([x,y])=>arch([x,y],180,1.47,2.50,7.40,.56)),
 ...[[-13.64,-5.08],[-9.93,-5.19],[-6.32,-5.33],[-2.71,-5.45],[.80,-5.58]].map(([x,y])=>arch([x,y],0,1.45,2.53,7.54,.56)),
 ...[[6.49,5.04,180],[10.95,4.88,180],[15.50,2.54,110],[16.15,-.06,90],[15.56,-2.55,62]].map(([x,y,a])=>arch([x,y],a,1.25,2.60,9.20,.56)),
 arch([-2.29,9.17],180,1.20,.45,3.55,.55),
];
const church=finish(footprint,[nave,choir,vestry,mainPorch,tower,spire,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-giessenburg",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk",
    origin: [120621.008,429417.171],
    xAxis: [1,0],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0689100000005119","NL.IMBAG.Pand.0689100000005023","NL.IMBAG.Pand.0689100000005120"],
    description: "Eenbeukige kerk aan de Kerkweg met vijfzijdig koor, lage zijaanbouw, toegangsportaal en westtoren met ingesnoerde spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 27.16,
      estimatedSpireNapM: topNap,
      modelHeightM: 27.404,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005119",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16108",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16109",
      "https://commons.wikimedia.org/wiki/File:RM16108_-_Kerk_Giessenburg.jpg",
      "https://geschiedenisalblasserwaard.wordpress.com/2022/03/19/oppassen-aan-de-kerkdeur/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005023",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005120",
    ],
  },
});
