import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.631;
const topNap = 38.04;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-17.41,5.946], [-17.406,5.105], [-17.745,5.104], [-17.749,4.443],
  [-17.691,4.443], [-17.645,-1.573], [-17.64,-5.151], [-17.698,-5.152],
  [-17.696,-5.791], [-17.446,-5.79], [-17.44,-6.029], [-16.351,-5.99],
  [-5.637,-6.244], [0.032,-5.887], [14.823,-4.477], [15.494,-4.391],
  [19.301,-1.923], [19.276,3.445], [14.669,5.95], [3.785,5.538],
  [3.774,5.841], [-16.925,5.098], [-16.932,5.95],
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

const nave=roof([[-17.77,-6.27],[-5.65,-6.28],[4.32,-5.63],[4.30,5.86],[-17.77,5.97]],
 10.02,[[-16.39,-.74],[4.20,-.26],[4.20,.38],[-16.39,-.07]],18.61);
const choir=roof([[3.62,-5.78],[14.88,-4.53],[15.52,-4.44],[19.33,-1.92],[19.31,3.46],[14.69,5.98],[3.62,5.68]],
 10.06,[[3.64,-.22],[14.60,.45],[14.60,1.00],[3.65,.42]],17.96);
const front=tiers([[.52,rect(-17.79,-5.71,-16.18,5.56)],[11.68,rect(-17.78,-5.24,-16.20,5.06)],
 [14.20,rect(-17.76,-4.05,-16.17,3.57)],[16.36,rect(-17.76,-2.62,-16.15,2.18)],
 [17.02,rect(-17.74,-1.99,-16.16,1.34)]]);
const tower=tiers([[13.70,rect(-17.71,-1.97,-14.53,1.33)],[20.84,rect(-17.67,-1.61,-14.82,1.09)],
 [21.54,rect(-17.70,-1.66,-14.79,1.15)],[25.30,rect(-17.66,-1.70,-14.85,1.11)],
 [25.84,rect(-17.69,-1.76,-14.79,1.17)],[26.46,circle([-16.18,-.34],1.70,8,Math.PI/8)]]);
const spire=radial([-16.18,-.34],8,[[24.06,1.28],[25.81,1.58],[27.64,1.32],[31.22,.84],[36.04,.46],[topNap,.45]],Math.PI/8);
const cuts=[
 arch([-17.55,-.34],-90,1.90,.85,5.00,.69),
 ...[-3.34,-.34,2.67].map((y,i)=>arch([-17.54,y],-90,i===1?2.45:1.75,i===1?5.39:3.60,i===1?14.04:12.81,.69)),
 rose([-17.55,-.34],-90,.63,19.50,.49),
 ...[[-17.61,-.32,-90],[-14.99,-.32,90],[-16.18,-1.65,0],[-16.18,1.03,180]].map(([x,y,a])=>arch([x,y],a,1.05,22.17,25.17,.57)),
 ...[-12.02,-7.39,-2.44,2.37,7.23,11.63].map((x,i)=>arch([x,[5.21,5.45,5.59,5.70,5.64,5.81][i]],180,1.54,3.48,10.43,.59)),
 ...[-7.74,-3.45,1.44,6.11,10.84].map((x,i)=>arch([x,[-6.06,-6.03,-5.69,-5.27,-4.78][i]],0,1.39,3.51,10.14,.55)),
 ...[[18.17,-2.46,63],[19.13,.73,90],[18.44,3.67,116]].map(([x,y,a])=>arch([x,y],a,1.35,3.58,10.11,.58)),
];
const church=finish(footprint,[nave,choir,front,tower,spire],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "lutherse-kerk-delft",
  base,
  nodes,
  catalog: {
    name: "Lutherse Kerk",
    origin: [84035.994,447977.508],
    xAxis: [0.9066071089,0.4219757695],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0503100000030646"],
    description: "Voormalige Sint-Joriskapel aan het Noordeinde, met drie hoge vensters in de straatgevel, een klokkentoren met slanke spits en een veelhoekig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 37.816,
      estimatedSpireNapM: topNap,
      modelHeightM: 37.409,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000030646",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11951",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.openmonumentendagdelft.nl/monumenten/lutherse-kerk",
      "https://delftmusicfestival.nl/locatie/lutherse-kerk",
    ],
  },
});
