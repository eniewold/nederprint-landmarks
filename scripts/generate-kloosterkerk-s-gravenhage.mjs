import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.739;
const topNap = 42;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-21.863,19.151], [-21.861,19.051], [-21.91,19.05], [-21.857,17.212],
  [-21.79,-8.536], [-21.841,-18.606], [-21.649,-18.603], [-21.647,-18.785],
  [-20.739,-18.772], [-20.735,-18.6], [-12.513,-18.565], [-12.513,-18.754],
  [-11.468,-18.756], [-11.47,-18.576], [-4.24,-18.534], [-4.24,-18.723],
  [-3.211,-18.729], [-3.21,-18.548], [4.763,-18.584], [4.766,-18.785],
  [5.778,-18.776], [5.78,-18.614], [17.018,-18.314], [20.531,-18.159],
  [20.533,-18.248], [20.933,-18.235], [20.936,-18.335], [21.466,-18.319],
  [21.467,-18.215], [21.774,-18.214], [24.583,-18.066], [24.587,-18.166],
  [25.111,-18.145], [25.111,-18.032], [25.499,-18.018], [25.372,-11.441],
  [20.694,-11.395], [20.75,-5.691], [20.182,-5.737], [20.166,-4.372],
  [18.073,-4.353], [17.985,0.866], [18.175,-0.532], [19.089,-0.495],
  [19.041,0.936], [21.561,1.797], [22.424,0.588], [23.161,1.149],
  [22.23,2.243], [23.835,4.365], [25.375,3.912], [25.511,4.777],
  [24.123,5.213], [24.155,7.816], [25.496,8.351], [25.267,9.117],
  [23.92,8.664], [22.389,10.852], [23.329,12.028], [22.581,12.586],
  [21.517,11.456], [19.296,12.173], [19.335,17.923], [18.529,17.927],
  [17.331,19.027], [-21.75,19.063], [-21.752,19.152],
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

const main=roof(rect(-21.98,-.78,19.65,13.69),18.44,rect(-21.91,6.20,19.44,6.84),28.83);
const southwest=roof(rect(-21.98,-13.07,5.56,-.52),18.17,rect(-21.91,-6.79,5.52,-6.23),27.61);
const northAisle=roof(rect(-15.53,12.12,19.37,19.14),11.10,rect(-15.44,12.21,19.20,12.79),16.37);
const apse=roof([[16.3,.51],[20.83,1.08],[23.36,3.36],[24.52,5.20],[24.51,8.35],[23.02,10.48],
  [20.44,12.63],[16.29,12.72]],18.48,rect(16.48,6.19,19.19,6.74),28.46);
const chapelRoofs=[[-21.97,-12.20,-16.80],[-12.36,-3.69,-8.13],[-3.72,5.88,.75]].map(([x0,x1,mid])=>
  roof(rect(x0,-18.80,x1,-8.00),19.16,rect(mid-.27,-18.74,mid+.27,-8.13),25.40));
const ends=[
 roof(rect(-21.93,-13.10,-20.56,-.48),18.37,rect(-21.88,-7.00,-20.60,-6.00),28.18),
 roof(rect(-21.97,-.73,-20.53,13.65),18.39,rect(-21.93,6.10,-20.58,6.98),29.07),
];
const adjuncts=[
 prism(rect(-21.99,13.40,-15.10,19.22),base,z(7.57)),
 roof(rect(5.32,-12.97,13.64,-.14),13.19,rect(5.39,-6.64,13.57,-6.06),18.54),
 roof(rect(5.41,-18.69,25.55,-11.32),12.65,rect(7.45,-15.06,22.97,-14.53),17.20),
 roof(rect(13.71,-12.89,20.80,-6.00),12.67,rect(18.47,-12.81,18.86,-6.12),15.39),
 prism(rect(11.22,-6.23,20.27,.96),base,z(7.05)),
];
const buttresses=[
 ...[-21.17,-12.00,-3.73,5.25].map(x=>
  roof(rect(x-.52,-18.88,x+.52,-17.81),17.66,rect(x-.41,-18.61,x+.41,-18.04),20.03)),
 ...[[18.62,0],[22.75,1.05],[24.83,4.35],[24.94,8.59],[22.55,11.86]].map(([x,y])=>
  tiers([[2.58,rect(x-.53,y-.53,x+.53,y+.53)],[15.07,rect(x-.50,y-.49,x+.50,y+.49)],
   [19.10,rect(x-.30,y-.30,x+.30,y+.30)]])),
];
const tower=radial([8.26,6.31],8,[[25.74,1.48],[30.40,1.48],[31.67,1.37],[32.47,1.45],
 [35.34,1.08],[37.22,.72],[40.75,.48],[topNap,.35]],Math.PI/8);
const cuts=[
 ...[-16.82,-8.10,.66].flatMap(x=>[
  arch([x,-18.60],0,4.15,7.17,21.18,.71),
  arch([x,-18.60],0,1.28,2.77,5.77,.56),
 ]),
 ...[-6.65,6.53].map(y=>arch([-21.83,y],-90,3.02,11.38,23.05,.68)),
 arch([-21.88,-6.43],-90,1.28,2.82,5.95,.59),
 ...[-12.78,-7.44,-1.96,3.75,9.40,15.10].map(x=>arch([x,19.02],180,1.54,5.15,10.40,.53)),
 ...[[24.06,6.64,90],[23.31,9.70,123],[21.1,11.55,156],[23.27,3.31,59],[20.8,1.28,23]].map(([x,y,d])=>arch([x,y],d,1.22,8.33,18.12,.52)),
 ...[9.40,13.12,17.00,20.75].flatMap(x=>[5.72,9.16].map(h=>squareNiche([x,-18.38+(x-10)*.02],0,.95,h,h+2.10,.52))),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return arch([8.26+1.24*Math.cos(t),6.31+1.24*Math.sin(t)],a,.68,29.61,32.04,.47);}),
];
const church=finish(footprint,[main,southwest,northAisle,apse,...chapelRoofs,...ends,...adjuncts,...buttresses,tower],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "kloosterkerk-s-gravenhage",
  base,
  nodes,
  catalog: {
    name: "Kloosterkerk",
    origin: [81135.364,455403.127],
    xAxis: [0.8545595009,0.5193535014],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0518100000282034"],
    description: "Voormalige dominicanerkerk met drie kapelgevels aan het Lange Voorhout, veelhoekig koor en slanke dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 43.986,
      estimatedSpireNapM: topNap,
      modelHeightM: 39.261,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000282034",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/17690",
      "https://www.monumentenzorgdenhaag.nl/monumenten/lange-voorhout-2-0",
      "https://www.monumenten.nl/monument/17690",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1",
    ],
  },
});
