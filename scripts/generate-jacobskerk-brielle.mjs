import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.909;
const topNap = 37.38;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-14.119,-5.014], [10.138,-5.014], [13.227,-4.123], [15.114,-1.682],
  [14.904,1.408], [13.217,3.922], [10.113,4.894], [-2.815,5.199],
  [-13.535,5.067], [-13.57,4.66], [-13.636,4.682],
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

const nave=roof(rect(-14.18,-5.04,10.54,5.22),10.09,rect(-13.78,-.34,10.08,.40),17.66);
const choir=roof([[9.90,-5.04],[12.38,-4.76],[14.50,-3.15],[15.15,-1.61],[15.15,1.44],[14.06,3.76],[11.62,5.11],[9.90,5.12]],
 10.04,rect(9.92,-.27,10.49,.39),17.62);
const tower=tiers([[3.02,rect(-14.09,-2.20,-9.41,1.94)],[17.44,rect(-14.07,-2.13,-9.45,1.91)],
 [18.09,rect(-14.03,-2.12,-9.48,1.90)],[21.86,rect(-14.03,-2.12,-9.48,1.90)],
 [22.45,rect(-14.14,-2.23,-9.37,2.01)],[23.10,rect(-14.12,-2.22,-9.39,1.98)],
 [23.68,circle([-12.30,-.22],1.96,8,Math.PI/8)]]);
const steeple=radial([-12.30,-.22],8,[[23.28,1.89],[24.75,1.79],[25.61,1.65],[29.24,1.07],[33.90,.57],[topNap,.34]],Math.PI/8);
const cuts=[
 arch([-14.08,-.14],-90,1.50,3.20,7.55,.57),
 ...[-6.85,-2.32,2.19,6.76].flatMap(x=>[
  arch([x,-4.92],0,1.31,5.25,9.56,.55),
  arch([x,5.06],180,1.31,5.26,9.60,.54),
 ]),
 ...[[14.86,.02,90],[13.93,-3.37,57],[13.81,3.62,123]].map(([x,y,a])=>arch([x,y],a,1.23,5.22,9.25,.54)),
 ...[[-13.99,-.11,-90],[-9.50,-.11,90],[-11.75,-2.06,0],[-11.75,1.83,180]].map(([x,y,a])=>roundArch([x,y],a,1.11,18.22,21.32,.56)),
];
const church=finish(footprint,[nave,choir,tower,steeple],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "jacobskerk-brielle",
  base,
  nodes,
  catalog: {
    name: "Jacobskerk",
    origin: [70955.179,435784.189],
    xAxis: [0.9804917832,-0.1965600749],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0501100001988312"],
    description: "Jacobskerk met een vijfzijdig koor en een smalle witte toren met een omlopende balkonrand en naaldspits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 37.06,
      estimatedSpireNapM: topNap,
      modelHeightM: 34.471,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0501100001988312",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/10960",
      "https://www.ahn.nl/ahn-viewer",
      "https://commons.wikimedia.org/wiki/Category:Jacobskerk_(Brielle)",
    ],
  },
});
