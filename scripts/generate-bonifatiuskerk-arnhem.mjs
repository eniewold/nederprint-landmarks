import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 10.857;
const topNap = 34.6;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [11.523,3.69], [-6.252,3.687], [-6.252,4.841], [-10.897,4.84], [-10.897,2.5], [-11.724,2.5],
  [-11.723,-3.028], [-6.475,-3.027], [-6.476,-4.137], [11.525,-4.134],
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

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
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

const nave = roof(rect(-6.53,-4.19,11.60,3.74),20.03,rect(-6.46,-.37,11.56,-.13),23.23);
const endGable = roof(rect(10.73,-4.16,11.57,3.73),20.11,rect(10.78,-.39,11.56,-.11),23.45);
const tower = tiers([
  [10.52,rect(-11.77,-3.07,-6.42,2.55)],
  [15.59,rect(-11.72,-3.04,-6.46,2.51)],
  [15.99,rect(-11.58,-2.92,-6.59,2.42)],
  [19.08,rect(-11.58,-2.91,-6.60,2.42)],
  [19.64,rect(-11.43,-2.79,-6.75,2.31)],
  [22.55,rect(-11.41,-2.78,-6.76,2.30)],
  [23.09,rect(-11.47,-2.82,-6.72,2.34)],
]);
const spire = tiers([
  [22.94,rect(-11.38,-2.75,-6.80,2.26)],
  [25.68,circle([-8.99,-.26],1.97,8,Math.PI/8)],
  [28.81,circle([-8.79,-.23],1.28,8,Math.PI/8)],
  [32.41,circle([-8.55,-.18],.65,8,Math.PI/8)],
  [topNap,circle([-8.46,-.16],.45,8,Math.PI/8)],
]);
const sideRoom = roof(rect(-10.94,2.37,-6.18,4.91),12.87,rect(-10.82,2.51,-6.22,2.76),14.69);
const openings = [
  arch([-11.67,-.29],-90,1.78,11.67,15.78,.64),
  arch([-11.48,-.25],-90,1.15,19.65,22.17,.59),
  arch([-9.05,-2.77],0,1.10,19.67,22.16,.58),
  arch([-9.05,2.33],180,1.10,19.66,22.16,.58),
  ...[-3.94,.71,5.28,9.43].flatMap(x=>[
    arch([x,-4.13],0,1.44,13.69,19.14,.61),
    arch([x,3.67],180,1.44,13.66,19.13,.61),
  ]),
  arch([11.52,-.22],90,1.83,14.18,21.21,.60),
  roundArch([-10.89,3.74],-90,.95,11.22,13.30,.52),
];
const church = finish(footprint,[nave,endGable,tower,spire,sideRoom],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "bonifatiuskerk-arnhem",
  base,
  nodes,
  catalog: {
    name: "Bonifatiuskerk",
    origin: [189383.773,441521.4],
    xAxis: [0.9762960071,0.2164396139],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0202100000219986"],
    description: "Witgepleisterde zaalkerk in Elden met een rechtgesloten schip en een middeleeuwse westtoren met steile spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 33.704,
      estimatedSpireNapM: topNap,
      modelHeightM: 23.743,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000219986",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8385",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://gemeentederankarnhem.nl/elden/kerkgebouw/historie-bonifatiuskerk/",
      "https://www.eldenonline.nl/wp-content/uploads/2024/05/Toelichting-beschermd-dorpsgezicht-Elden.pdf#page=21",
      "https://commons.wikimedia.org/wiki/Category:Bonifatiuskerk,_Arnhem",
    ],
  },
});
