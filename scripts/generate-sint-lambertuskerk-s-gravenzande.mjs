import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.564;
const topNap = 16.3;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.381,-3.176], [12.38,2.645], [8.879,2.646], [8.878,3.54],
  [-11.863,3.54], [-11.863,-3.464], [8.923,-3.464], [8.923,-3.178],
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

const nave=roof(rect(-11.89,-3.52,8.94,3.57),6.43,rect(-11.87,-.16,8.30,.39),10.67);
const consistorie=roof(rect(8.67,-3.24,12.41,2.71),3.37,rect(9.30,-.34,11.05,.28),6.57);
const bell=radial([-10.73,.12],8,[[8.68,.99],[10.99,.99],[12.47,.96],[12.91,.73],
 [13.49,.62],[14.85,.40],[topNap,.34]],Math.PI/8);
const cuts=[
 roundArch([-11.79,.02],-90,1.68,.80,4.47,.61),
 rose([-11.75,.05],-90,.46,7.22,.55),
 ...[-1.68,1.77].map(y=>roundArch([-11.79,y],-90,.53,4.57,5.98,.49)),
 ...[-5.47,-1.94,1.64,5.33].flatMap(x=>[
  roundArch([x,-3.42],0,.97,2.72,5.63,.54),
  roundArch([x,3.45],180,.98,2.72,5.63,.54),
 ]),
 ...[-1.93,1.54].map(y=>squareNiche([12.31,y],90,.72,1.80,3.10,.51)),
 squareNiche([12.30,-.25],90,.83,.80,2.74,.50),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return squareNiche([-10.73+.90*Math.cos(t),.12+.90*Math.sin(t)],a,.61,11.33,12.26,.39);}),
];
const church=finish(footprint,[nave,consistorie,bell],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-lambertuskerk-s-gravenzande",
  base,
  nodes,
  catalog: {
    name: "Sint-Lambertuskerk",
    origin: [72466.021,444059.806],
    xAxis: [0.3412978489,0.9399552002],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1783100000005681"],
    description: "Neogotisch kerkje aan de Maasdijk met een achtzijdige dakruiter, roosvenster en lage consistorie.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 14.81,
      estimatedSpireNapM: topNap,
      modelHeightM: 15.736,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000005681",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/527866",
      "https://www.ahn.nl/ahn-viewer",
      "https://commons.wikimedia.org/wiki/File%3ALambertus_Kerk%2C_%27s-Gravenzande_%282%29.JPG",
      "https://www.openmonumentendag.nl/monument/sint-lambertuskerk-10/",
    ],
  },
});
