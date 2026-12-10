import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.82;
const topNap = 19.24;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [8.399,-6.609], [8.399,-4.063], [9.647,-4.063], [9.647,-3.064],
  [13.78,-3.063], [13.779,3.268], [8.345,3.269], [8.345,6.633],
  [-10.856,6.633], [-10.855,3.181], [-11.838,3.181], [-11.839,-3.326],
  [-10.902,-3.327], [-10.902,-6.61],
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

const nave=roof(rect(-10.96,-6.67,8.52,6.69),9.78,rect(-10.92,-.42,8.48,-.10),11.92);
const annex=roof(rect(8.27,-4.12,13.86,3.35),6.66,rect(8.48,-.35,13.82,-.10),8.25);
const facade=roof(rect(-11.92,-3.37,-8.45,3.25),11.31,rect(-11.90,-.55,-8.51,.06),13.74);
const bell=[
 tiers([[10.03,rect(-11.97,-2.62,-8.08,1.96)],[13.02,rect(-11.93,-2.27,-8.11,1.91)],
  [17.83,rect(-11.90,-2.24,-8.13,1.89)],[18.48,rect(-11.99,-2.35,-8.01,2.02)],
  [18.78,rect(-11.79,-2.13,-8.19,1.80)],[topNap,circle([-10.22,-.31],.36,8)]]),
];
const cuts=[
 squareNiche([-11.83,-.06],-90,1.50,.97,4.29,.62),
 roundArch([-11.84,-.06],-90,1.58,4.66,9.39,.60),
 rose([-11.84,-.08],-90,.69,11.06,.51),
 ...[-4.54,4.55].map(y=>squareNiche([-10.88,y],-90,1.10,.98,3.90,.57)),
 ...[-7.66,-3.54,.57,4.83].flatMap(x=>[
  roundArch([x,-6.60],0,1.28,3.42,8.58,.58),
  roundArch([x,6.63],180,1.27,3.42,8.58,.58),
 ]),
 squareNiche([13.77,.12],90,1.36,1.04,4.31,.59),
 ...[-1.95,2.01].map(y=>squareNiche([13.72,y],90,.85,3.66,5.44,.52)),
 ...[[-11.87,-.25,-90],[-8.14,-.25,90],[-10.15,-2.24,0],[-10.15,1.89,180]].map(([x,y,a])=>roundArch([x,y],a,1.17,14.54,17.76,.62)),
];
const church=finish(footprint,[nave,annex,facade,...bell],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "protestantse-kerk-wilhelminadorp",
  base,
  nodes,
  catalog: {
    name: "Protestantse Kerk",
    origin: [51586.323,394512.563],
    xAxis: [0.0471865479,0.9988860945],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0664100000009887"],
    description: "Dorpskerk aan de Brugstraat met een brede zaalkerk, klokkenopbouw en een lagere achteraanbouw.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 19.371,
      estimatedSpireNapM: topNap,
      modelHeightM: 18.42,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0664100000009887",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16409",
      "https://www.dorpskerkwilhelminadorp.nl/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Wilhelminadorp)",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
    ],
  },
});
