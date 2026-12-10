import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.325;
const topNap = 32.52;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [26.834,-9.351], [26.952,-9.185], [27.058,-9.262], [27.233,-8.926],
  [27.14,-8.628], [28.49,-6.446], [28.534,-6.469], [28.812,-6.408],
  [28.875,-6.304], [28.97,-6.364], [29.246,-5.93], [29.18,-5.888],
  [19.8,-4.33], [20.717,1.183], [19.469,1.392], [20.165,5.584],
  [-0.314,5.512], [0.557,13.953], [-5.35,14.372], [-5.823,9.793],
  [-16.853,10.577], [-17.434,4.954], [-20.487,2.364], [-20.851,-1.162],
  [-19.088,-3.13], [-19.662,-8.695], [-6.228,-9.351], [-5.715,-6.271],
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

const mainHall = roof([[-9.10,-8.15],[20.22,-8.01],[20.34,6.05],[-8.75,6.47]],15.77,
  [[-8.99,.26],[-8.98,.47],[20.32,-1.21],[20.31,-1.42]],19.77);
const choir = roof([[-20.89,-1.18],[-18.79,-3.06],[-12.27,-4.08],[-6.12,-6.95],[-5.58,8.85],
  [-11.11,9.33],[-16.95,5.20],[-20.63,2.63]],15.36,rect(-15.53,.1,-6.1,.38),20.31);
const rearHips = [
  roof([[-14.99,-8.93],[-7.46,-9.45],[-5.51,-6.04],[-5.65,-2.05],[-13.65,-1.82]],11.42,
    rect(-8.88,-4.71,-8.68,.22),20.28),
  roof([[-16.33,4.52],[-5.46,3.90],[-4.74,9.61],[-13.63,10.48]],12.53,
    rect(-9.24,.78,-8.93,8.82),20.59),
  roof(rect(-11.06,5.63,-4.98,10.63),10.85,rect(-9.29,5.71,-9.06,9.93),15.2),
  prism([[-20.99,-3.10],[-14.01,-2.92],[-13.86,7.56],[-18.73,7.75],[-20.98,2.88]],base,z(4.81)),
  prism(rect(-19.89,-9.18,-13.93,-1.06),base,z(10.40)),
  prism(rect(-17.60,6.13,-8.35,10.67),base,z(6.41)),
  prism([[-5.98,5.61],[.64,5.61],[.65,14.48],[-5.48,14.53]],base,z(9.18)),
  roof(rect(-9.86,8.38,-4.95,11.31),17.57,rect(-6.31,9.11,-6.01,10.06),23.51),
];
const ruiter = radial([-8.67,.35],8,[[18.62,1.35],[22.08,1.35],[22.7,1.22],[24.05,1.07],
  [24.60,1.12],[26.10,.88],[28.90,.57],[topNap,.37]],Math.PI/8);
const entryOutline = [[18.78,-9.47],[27.49,-9.47],[29.34,-5.83],[20.09,-4.15],[19.79,-1.58],[18.80,-1.62]];
const passage = prism(entryOutline,base,z(11.4));
const portal = roof([[25.54,-9.34],[27.62,-9.50],[29.40,-5.76],[27.61,-4.84]],11.89,
  [[27.54,-7.96],[28.79,-7.18],[28.67,-7.03],[27.38,-7.77]],14.26);
const cuts = [
  squareNiche([28.03,-7.40],61,2.05,1.38,5.52,.88),
  arch([28.02,-7.40],61,2.37,6.06,11.77,.73),
  arch([27.05,-8.91],61,.54,5.31,8.2,.39),
  arch([28.84,-6.00],61,.54,5.31,8.2,.39),
  ...[-3.0,2.56,8.13,13.68].map(x=>arch([x,5.55],180,1.10,10.02,14.81,.46)),
  arch([-20.75,.35],-90,1.30,8.18,13.97,.55),
  squareNiche([.42,10.2],92,1.14,2.55,5.04,.58),
];
const church = finish(footprint,[mainHall,choir,...rearHips,ruiter,passage,portal],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "de-papegaai-amsterdam",
  base,
  nodes,
  catalog: {
    name: "De Papegaai",
    origin: [121237.801,487149.94],
    xAxis: [0.91127066,0.41180795],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012253747"],
    description: "De Papegaai aan de Kalverstraat met smalle gotische entree, ingebouwde hallenkerk, achtervleugels en dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 32.292,
      estimatedSpireNapM: topNap,
      modelHeightM: 31.195,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253747",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/2147",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=4361",
      "https://amsterdamopdekaart.nl/1850-1940/Kalverstraat/De_Papegaai",
      "https://www.amsterdam.nl/nieuws/erfgoed-week/omd-schuilkerken/"
    ],
  },
});
