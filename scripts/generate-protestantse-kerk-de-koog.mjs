import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.649;
const topNap = 18.9;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-7.473,4.156], [-7.474,-4.156], [6.313,-4.155], [6.312,-1.508],
  [9.246,-1.507], [9.246,1.351], [6.388,1.35], [6.388,4.156],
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

const nave = roof(rect(-7.53,-4.21,6.52,4.22),7.83,rect(-7.52,-.02,6.52,.17),13.58);
const front = roof(rect(5.96,-4.22,6.52,4.22),7.96,rect(5.97,-.16,6.51,.24),13.75);
const rear = roof(rect(-7.55,-4.22,-7.00,4.22),7.95,rect(-7.51,-.14,-7.01,.22),13.67);
const porch = roof(rect(6.11,-1.62,9.32,1.44),5.31,rect(6.10,-.18,9.32,.03),7.07);
const porchGable = roof(rect(8.67,-1.62,9.29,1.44),5.38,rect(8.71,-.40,9.28,.21),7.28);
const bell = [
  prism(rect(3.21,-1.68,6.48,1.78),z(10.73),z(15.91)),
  tiers([[15.45,rect(3.21,-1.68,6.48,1.78)],[16.12,circle([4.75,.02],1.22,8,Math.PI/8)]]),
  radial([4.75,.02],8,[[15.96,1.22],[17.71,1.22],[17.93,1.30],[18.38,.85],[topNap,.35]],Math.PI/8),
];
const cuts = [
  ...[-4.34,-.67,2.77].flatMap(x=>[
    arch([x,-4.16],0,1.25,4.51,7.56,.49),
    arch([x,4.15],180,1.27,4.51,7.57,.49),
  ]),
  ...[-2.65,2.49].map(y=>arch([6.36,y],90,1.12,5.51,8.65,.53)),
  rose([6.38,.08],90,.58,10.31,.47),
  squareNiche([9.24,-.05],90,1.19,2.86,5.09,.65),
  squareNiche([6.36,2.52],90,.83,3.54,4.92,.55),
  squareNiche([6.34,-2.61],90,.83,3.54,4.92,.55),
  squareNiche([6.40,-.12],90,.90,13.89,15.10,.50),
  ...[0,90,180,270].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return arch([4.75+1.18*Math.cos(angle),.02+1.18*Math.sin(angle)],a,.84,16.20,17.64,.52);
  }),
];
const church = finish(footprint,[nave,front,rear,porch,porchGable,...bell],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "protestantse-kerk-de-koog",
  base,
  nodes,
  catalog: {
    name: "Protestantse Kerk",
    origin: [113157.343,568079.741],
    xAxis: [0.9776840608,0.2100806447],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0448100000003774"],
    description: "Zaalkerkje met zadeldak, uitgebouwd voorportaal en een houten klokkentoren met achtzijdige lantaarn.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 18.433,
      estimatedSpireNapM: topNap,
      modelHeightM: 16.251,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000003774",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35230",
      "https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=11",
      "https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0034.php",
      "https://www.texel.net/en/activity/bezoek-kerk-dekoog/",
      "https://onh.nl/verhaal/binnenkijker-huisje-mosk-in-de-koog-op-texel",
    ],
  },
});
