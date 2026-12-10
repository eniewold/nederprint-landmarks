import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.248;
const topNap = 21.03;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [16.32,2.002], [12.981,4.107], [-11.718,3.828], [-11.762,1.993],
  [-16.85,2.215], [-17.142,-3.255], [-11.899,-3.523], [-11.906,-3.787],
  [12.982,-3.787], [16.241,-1.971],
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

const nave=roof([[-12.47,-3.83],[13.17,-3.83],[13.17,4.17],[-12.44,3.98]],6.29,
 rect(-12.28,-.43,12.85,.22),12.83);
const choir=roof([[11.88,-3.84],[13.11,-3.84],[16.36,-1.99],[16.37,2.03],[13.00,4.17],[11.87,4.15]],
 6.24,rect(11.98,-.40,13.07,.23),12.80);
const towerPlan=[[-17.18,-3.27],[-11.83,-3.56],[-11.59,1.99],[-16.87,2.23]];
const tower=tiers([[-.24,towerPlan],[5.87,towerPlan],[6.36,[[-17.15,-3.23],[-11.88,-3.52],[-11.63,1.96],[-16.85,2.19]]],
 [13.65,[[-17.13,-3.21],[-11.91,-3.48],[-11.66,1.94],[-16.81,2.16]]],
 [14.08,towerPlan],
 [topNap,rect(-14.76,-1.12,-13.85,-.21)]]);
const cuts=[
 roundArch([-16.92,-.52],-87,1.39,.09,3.97,.59),
 ...[-2.15,-.54,1.04].map(y=>roundArch([-16.90+.054*(y+.54),y],-87,.85,8.05,13.29,.50)),
 ...[-15.98,-14.45,-12.91].flatMap(x=>[
  roundArch([x,-3.21-.051*(x+16)],-3,.86,8.19,13.33,.50),
  roundArch([x,2.13-.048*(x+16)],177,.85,8.22,13.34,.50),
 ]),
 ...[-9.40,-4.75,.16,4.98,9.78].flatMap(x=>[
  roundArch([x,-3.68],0,1.10,2.20,6.90,.57),
  roundArch([x,3.81+.011*(x+9.4)],180,1.10,2.19,6.94,.57),
 ]),
 ...[[16.14,-.96,90],[16.14,.90,90],[14.67,-2.86,60],[14.55,3.06,122]].map(([x,y,a])=>roundArch([x,y],a,1.05,2.36,6.14,.53)),
];
const church=finish(footprint,[nave,choir,tower],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-maasdam",
  base,
  nodes,
  catalog: {
    name: "Nederlands Hervormde Kerk Sint Anthoniepolder",
    origin: [96004.095,423528.914],
    xAxis: [0.9999999604,-0.00028126],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0585100001328420"],
    description: "Laatgotische polderkerk aan de Polderdijk met eenbeukig schip, driezijdig koor en westtoren met hoge rondboognissen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 20.863,
      estimatedSpireNapM: topNap,
      modelHeightM: 21.278,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001328420",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/26546",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.hervormdsintanthoniepolder.nl/wie-zijn-wij/kerkenraad/",
      "https://www.hetkompasonline.nl/nieuws/algemeen/155037/sint-anthoniepolder-overleefde-de-sint-elisabethsvloed",
    ],
  },
});
