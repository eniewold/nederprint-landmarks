import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.571;
const topNap = 14.16;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [8.139,3.228], [-3.534,3.255], [-7.832,3.23], [-7.858,-3.518],
  [-5.423,-3.518], [-5.404,-3.219], [7.748,-3.218],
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

const nave = roof(rect(-7.93,-3.61,6.59,3.33),10.39,rect(-5.65,-.22,4.87,.14),topNap);
const streetFront = [
  prism(rect(5.96,-3.32,8.21,3.34),base,z(12.54)),
  tiers([[11.96,rect(5.96,-3.32,8.21,3.34)],[12.68,rect(5.66,-3.34,8.21,3.35)],
    [13.43,rect(6.18,-3.32,8.21,3.34)],[14.12,rect(6.33,-3.32,8.21,3.34)]]),
  roof(rect(3.43,-3.33,7.86,3.33),11.31,rect(5.19,-.25,7.33,.23),14.06),
];
const westCornice = tiers([[9.84,rect(-7.93,-3.57,-7.10,3.32)],
  [10.26,rect(-7.93,-3.60,-7.07,3.36)],[10.61,rect(-7.93,-3.60,-7.07,3.36)]]);
const roofLights = [-3.88,-.97,1.96].map(x=>
  roof(rect(x-.57,-1.61,x+.57,-.65),12.62,rect(x-.28,-1.41,x+.29,-.55),13.40));
const cuts = [
  roundArch([7.98,-.02],90,1.57,2.58,6.26,.65),
  roundArch([7.98,-.02],90,1.82,7.32,10.80,.62),
  ...[-2.08,2.08].map(y=>roundArch([y<0?7.84:8.04,y],90,1.19,5.55,9.63,.63)),
  ...[-2.50,-.83,.80,2.45].map(y=>squareNiche([7.98+y*.06,y],90,1.15,12.53,13.66,.47)),
  ...[-1.60,1.54].flatMap(y=>[
    roundArch([-7.85,y],-90,1.62,5.42,9.83,.66),
    squareNiche([-7.86,y],-90,1.63,2.62,5.29,.62),
  ]),
];
const church = finish(footprint,[nave,...streetFront,westCornice,...roofLights],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "lutherse-kerk-enkhuizen",
  base,
  nodes,
  catalog: {
    name: "Lutherse Kerk",
    origin: [148729.85,524118.481],
    xAxis: [0.9956437638,0.0932389168],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0388100000229427"],
    description: "Ingebouwde lutherse zaalkerk aan de Breedstraat met mezzanine, schilddak en hoge achtervensters.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 14.561,
      modelRidgeNapM: topNap,
      modelHeightM: 11.589,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0388100000229427",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/14998",
      "https://luthermuseum.nl/luthers/gemeenschap/enkhuizen",
      "https://www.funda.nl/detail/koop/enkhuizen/huis-breedstraat-40/43303552/",
    ],
  },
});
