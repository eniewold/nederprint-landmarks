import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.162;
const topNap = 26.74;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [8.475,-4.836], [9.106,-4.835], [9.106,-3.66], [10.818,-2.1], [11.499,-2.586], [11.846,-2.099],
  [11.161,-1.547], [11.232,1.668], [11.985,2.308], [11.52,2.816], [10.919,2.322], [9.151,3.564],
  [9.15,4.98], [8.407,4.98], [8.407,3.675], [4.199,3.674], [4.199,5.007], [-9.697,5.005],
  [-9.695,-5.034], [4.406,-5.032], [4.407,-3.614], [8.476,-3.614],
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

const nave = roof(rect(-9.74,-5.08,4.45,5.05),6.48,rect(-9.65,.03,4.43,.34),12.24);
const choir = roof([[3.46,-3.72],[9.09,-3.78],[11.27,-1.85],[11.37,1.82],[9.02,3.79],[3.43,3.84]],
  5.79,rect(3.55,.08,8.26,.39),12.45);
const tower = tiers([
  [.82,rect(-9.72,-.93,-6.61,2.24)],
  [11.11,rect(-9.68,-.93,-6.68,2.23)],
  [12.79,rect(-9.61,-.88,-6.72,2.18)],
  [16.76,rect(-9.59,-.84,-6.73,2.14)],
  [17.41,rect(-9.59,-.84,-6.73,2.14)],
]);
const spire = tiers([
  [17.15,rect(-9.55,-.80,-6.79,2.10)],
  [19.20,circle([-8.12,.80],1.12,8,Math.PI/8)],
  [22.16,circle([-8.12,.83],.74,8,Math.PI/8)],
  [topNap,circle([-8.10,.86],.45,8,Math.PI/8)],
]);
const openings = [
  roundArch([-9.68,.74],-90,1.43,1.72,5.10,.55),
  arch([-9.57,.70],-90,.93,13.43,16.63,.55),
  arch([-8.07,-.82],0,.91,13.47,16.69,.55),
  arch([-8.07,2.13],180,.91,13.47,16.69,.55),
  ...[-6.42,-3.05,.44,3.17].flatMap(x=>[
    arch([x,-5.02],0,1.12,2.43,6.15,.55),
    arch([x,4.99],180,1.13,2.43,6.17,.54),
  ]),
  arch([6.46,-3.62],0,1.09,2.46,5.47,.54),
  arch([6.41,3.68],180,1.10,2.43,5.46,.57),
  arch([11.14,.02],90,1.11,2.43,5.47,.58),
];
const church = finish(footprint,[nave,choir,tower,spire],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "barbarakerk-nijeveen",
  base,
  nodes,
  catalog: {
    name: "Barbarakerk",
    origin: [208381.267,527849.554],
    xAxis: [0.9970527522,-0.0767190281],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0119100000001629"],
    description: "Laatmiddeleeuwse dorpskerk met een brede kap, een deels ingebouwde slanke toren en een veelhoekige koorsluiting.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.596,
      estimatedSpireNapM: topNap,
      modelHeightM: 25.578,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000001629",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30959",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.openmonumentendag.nl/wp-content/uploads/2019/01/Fietsroute-11-september-Monumentendag.indd-3de-opmaak.indd-11-aug.-12.30-1-.pdf#page=11",
      "https://pgnkd.nl/algemeen/over-ons/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nijeveen",
    ],
  },
});
