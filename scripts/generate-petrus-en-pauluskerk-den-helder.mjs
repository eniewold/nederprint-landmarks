import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.397;
const topNap = 27.68;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.012,4.253], [0.032,18.682], [-4.537,18.657], [-4.474,15.848],
  [-14.658,15.911], [-14.725,17.551], [-16.392,18.898], [-18.66,18.864],
  [-20.332,17.198], [-20.241,10.549], [-18.25,10.576], [-18.158,3.932],
  [-15.041,3.93], [-15.014,3.506], [-14.922,3.506], [-14.902,2.525],
  [-14.95,2.521], [-14.945,2.433], [-15.055,2.428], [-15.047,2.025],
  [-14.953,2.024], [-14.932,0.696], [-15.055,0.692], [-15.048,0.286],
  [-14.936,0.292], [-14.936,0.187], [-14.885,0.188], [-14.884,-0.784],
  [-14.961,-0.785], [-14.974,-1.667], [-15.087,-1.671], [-15.109,-1.837],
  [-15.287,-1.859], [-15.292,-2.581], [-15.07,-2.597], [-15.081,-2.793],
  [-14.959,-2.798], [-14.909,-4.822], [-15.06,-4.812], [-15.065,-4.993],
  [-15.246,-5.006], [-15.244,-5.748], [-15.067,-5.753], [-15.054,-5.943],
  [-14.936,-5.934], [-14.919,-6.823], [-14.81,-6.821], [-14.812,-6.961],
  [-14.764,-6.96], [-14.756,-7.961], [-14.807,-7.96], [-14.805,-8.061],
  [-14.945,-8.062], [-14.943,-8.482], [-14.804,-8.481], [-14.794,-9.631],
  [-14.934,-9.631], [-14.932,-10.052], [-14.792,-10.051], [-14.792,-10.151],
  [-14.742,-10.15], [-14.735,-11.13], [-14.854,-11.133], [-14.849,-11.822],
  [-14.884,-11.823], [-14.883,-11.945], [-12.43,-11.923], [-12.38,-13.649],
  [-8.943,-13.646], [-8.95,-11.89], [3.416,-11.773], [3.496,-13.649],
  [11.952,-13.645], [11.852,-12.285], [12.607,-12.258], [12.593,-11.605],
  [24.788,-11.548], [29.082,-5.722], [29.326,-5.428], [28.722,-4.982],
  [19.261,-5.048], [19.204,4.42],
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

const nave = roof(rect(-15.27,-12.04,19.42,4.52),9.16,rect(-15.11,-3.93,19.38,-3.60),18.18);
const front = tiers([
  [.25,rect(-15.10,-11.99,-13.6,4.43)],[10.61,rect(-15.11,-11.99,-13.6,4.43)],
  [13.35,rect(-15.19,-10.65,-13.56,2.88)],[16.65,rect(-15.22,-8.11,-13.38,.68)],
  [19.42,rect(-15.32,-6.34,-12.84,-1.30)],
]);
const bell = [
  prism(rect(-14.35,-6.38,-9.43,-1.05),z(14.20),z(21.86)),
  tiers([[21.67,rect(-14.35,-6.38,-9.43,-1.05)],[22.33,circle([-12.03,-3.74],1.91,8,Math.PI/8)]]),
  radial([-12.03,-3.74],8,[[22.16,1.91],[24.46,1.91],[24.77,1.93],[25.56,1.08],[26.12,.67],[27.06,.50],[topNap,.35]],Math.PI/8),
];
const rearAnnex = prism([[18.64,-11.63],[24.83,-11.61],[29.44,-5.43],[28.79,-4.95],[18.66,-4.90]],base,z(4.86));
const corridor = prism(rect(-4.65,4.16,.10,18.75),base,z(4.50));
const presbytery = [
  roof(rect(-18.29,3.83,-4.32,16.08),9.20,rect(-15.35,9.12,-6.72,10.31),13.11),
  roof(rect(-20.40,10.47,-13.83,17.90),9.42,rect(-17.86,13.07,-15.10,15.08),13.55),
  roof([[-18.79,18.95],[-16.40,19.01],[-14.64,17.65],[-14.65,15.26],[-18.92,15.29]],9.18,
    circle([-17.11,17.05],.32,6),12.83),
  roof(rect(-13.0,12.37,-11.02,14.18),11.72,rect(-12.72,13.16,-11.19,13.54),13.11),
  roof(rect(-8.26,12.66,-6.46,14.40),11.37,rect(-8.04,13.24,-6.62,13.55),12.69),
];
const bays = [
  roof(rect(-12.55,-13.75,-8.88,-11.63),5.36,rect(-12.49,-12.58,-8.93,-11.80),5.78),
  roof(rect(3.35,-13.72,11.97,-11.59),6.02,rect(3.49,-11.96,11.89,-11.68),6.37),
];
const cuts = [
  roundArch([-15.06,-3.75],-90,2.03,.53,5.75,.73),
  ...[-8.75,1.30].flatMap(y=>[
    squareNiche([-15.00,y],-90,1.28,.59,3.94,.69),
    roundArch([-15.04,y],-90,1.54,4.68,8.11,.57),
  ]),
  rose([-15.12,-3.76],-90,.97,10.81,.59),
  roundArch([-15.24,-3.76],-90,1.72,14.67,16.31,.54),
  ...[-8.67,-3.57,1.61,6.70,11.75,16.51].flatMap(x=>[
    roundArch([x,-11.87],0,1.32,4.78,8.85,.58),
    ...(x>-6 ? [roundArch([x,4.35],180,1.32,4.58,8.83,.56)] : []),
  ]),
  ...[-9.55,-6.95,-.58,2.14].map(y=>roundArch([19.20,y],90,1.14,6.37,11.87,.59)),
  squareNiche([19.20,-3.77],90,1.16,13.10,15.20,.53),
  ...[-16.76,-12.73,-8.56,-6.08].flatMap(x=>[2.26,6.45].map(nap=>
    squareNiche([x,x < -15 ? 18.82 : 15.89],180,.98,nap,nap+1.79,.58))),
  ...[6.20,9.10,12.20].flatMap(y=>[1.80,5.0].map(nap=>
    squareNiche([y>11 ? -20.27 : -18.24,y],-90,1.06,nap,nap+1.78,.53))),
  ...[0,45,90,135,180,225,270,315].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return roundArch([-12.03+1.71*Math.cos(angle),-3.74+1.71*Math.sin(angle)],a,.83,22.64,24.38,.58);
  }),
];
const church = finish(footprint,[nave,front,...bell,rearAnnex,corridor,...presbytery,...bays],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "petrus-en-pauluskerk-den-helder",
  base,
  nodes,
  catalog: {
    name: "Petrus en Pauluskerk",
    origin: [112820.437,553009.08],
    xAxis: [0.1786914377,-0.9839051632],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0400100000030242"],
    description: "Waterstaatskerk met ingezwenkte voorgevel, achtzijdige dakruiter en aangebouwde pastorie met samengestelde kap.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 27.595,
      estimatedSpireNapM: topNap,
      modelHeightM: 27.283,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0400100000030242",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21388",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/21388",
      "https://www.denhelder.nl/dsresource?objectid=f4e40c13-f4fb-4e40-accd-270c8ec45071&type=pdf#page=31",
      "https://www.mariasterrederzee-denhelder.nl/wp-content/uploads/2019/09/20190925-Brochure-Petrus-en-Pauluskerk-Totaal.pdf#page=3",
      "https://visitkopvanholland.nl/locaties/heilige-petrus-en-pauluskerk/",
      "https://commons.wikimedia.org/wiki/Category:Petrus_en_Pauluskerk_(Den_Helder)",
    ],
  },
});
