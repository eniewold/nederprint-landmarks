import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 7.815;
const topNap = 37.94;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-20.813,-10.113], [-20.747,-7.063], [-18.744,-7.108], [-18.447,8.501],
  [-15.331,8.391], [-15.357,8.939], [-2.848,8.676], [-2.841,8.939],
  [6.387,8.745], [6.38,8.495], [18.908,8.23], [18.837,4.777],
  [19.915,4.755], [19.715,-4.787], [18.624,-4.763], [18.546,-8.482],
  [6.199,-8.232], [6.191,-8.632], [-3.175,-8.442], [-3.169,-8.082],
  [-15.069,-7.841], [-15.109,-10.2119], [-8.4522,-10.3273], [-8.7282,-21.9892],
  [-21.6188,-21.7079], [-21.6368,-20.7796], [-24.2334,-20.6946], [-24.1222,-17.2693],
  [-21.1311,-17.3252], [-21.0069,-10.3459], [-20.8169,-10.3501], [-20.8129,-10.113],
  [-20.6916,-10.1152],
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

const nave = roof(rect(-16.15,-5.89,19.30,5.47),22.83,rect(-15.53,-.01,19.29,.49),25.96);
const aisles = [
  roof(rect(-15.59,-8.87,18.99,-4.47),15.80,rect(-15.44,-4.93,18.82,-4.52),17.81),
  roof(rect(-15.55,4.56,18.99,9.06),15.79,rect(-15.46,4.61,18.88,5.06),17.79),
];
const crossing = roof(rect(-3.42,-8.82,6.58,9.03),22.97,rect(1.13,-8.79,1.62,9.00),26.34);
const northAnnex = roof(rect(-18.78,-7.38,-14.99,8.54),11.80,rect(-15.64,-7.38,-15.10,8.52),15.32);
const connector = roof(rect(-20.87,-10.36,-14.86,-7.01),11.61,rect(-20.74,-8.67,-15.1,-8.16),13.40);
const presbytery = [
  roof([[-21.70,-21.78],[-8.75,-22.06],[-8.39,-10.25],[-21.10,-10.06]],16.90,
    rect(-15.49,-21.74,-14.91,-10.25),19.87),
  prism(rect(-24.31,-20.85,-20.98,-17.05),base,z(12.23)),
];
const facade = [
  roof(rect(18.49,-4.91,19.40,4.91),23.31,rect(18.58,-.34,19.39,.39),26.40),
  ...[-3.70,-1.83,1.82,3.67].flatMap(y=>[
    radial([19.65,y],10,[[7.60,.52],[9.18,.52],[10.12,.43],[15.05,.40],[15.57,.51],[16.18,.56]]),
    radial([19.65,y],10,[[16.00,.47],[17.00,.42],[21.77,.35],[22.35,.47],[22.95,.49]]),
  ]),
  ...[16.01,22.94].map(h=>tiers([[h-.72,rect(19.11,-4.90,19.39,4.89)],
    [h+.14,rect(19.11,-4.94,20.01,4.95)],[h+.51,rect(19.04,-4.94,20.01,4.95)]])),
];
const dome = [
  radial([1.51,.19],8,[[22.77,4.53],[25.58,4.57],[29.35,4.53],[30.54,4.76],
    [31.33,4.61],[33.05,3.53],[34.66,2.06],[35.62,1.03],[35.98,.93],
    [36.72,.92],[37.31,.73],[topNap,.47]],Math.PI/8),
  ...[0,1,2,3,4,5,6,7].map(i=>{
    const angle = Math.PI*i/4+Math.PI/8;
    const x = 1.51+4.13*Math.cos(angle), y=.19+4.13*Math.sin(angle);
    return radial([x,y],8,[[24.48,.13],[25.17,.61],[29.11,.61],[30.17,.54],[31.95,.35]],Math.PI/8);
  }),
];
const cuts = [
  roundArch([19.37,.02],90,2.37,8.15,14.86,.62),
  roundArch([19.37,.02],90,2.01,17.26,21.63,.65),
  ...[-2.65,2.64].map(y=>squareNiche([19.38,y],90,.67,11.38,14.18,.48)),
  ...[-13.0,-9.23,-5.41,1.52,8.56,12.32,16.17].flatMap((x,i)=>[
    roundArch([x,i===3?-8.55:i<3?-8.02:-8.32],0,1.35,10.33,15.45,.58),
    roundArch([x,i===3?8.85:i<3?8.79:8.36],180,1.35,10.35,15.44,.59),
  ]),
  ...[-12.75,-8.89,-4.84,8.61,12.49,16.34].flatMap(x=>[
    rose([x,-5.89],0,.69,20.50,.52),
    rose([x,5.47],180,.69,20.48,.53),
  ]),
  ...[-.82,1.32,3.51].flatMap((x,i)=>[
    roundArch([x,-8.57],0,1.16,18.06,i===1?23.03:21.93,.62),
    roundArch([x,8.85],180,1.16,18.06,i===1?23.03:21.93,.62),
  ]),
  ...[-5.21,-1.95,1.18,4.85].map(y=>squareNiche([-18.62+y*.019,y],-90,1.21,9.23,11.63,.62)),
  ...[-19.43,-16.01,-12.42].flatMap(y=>[9.46,13.0].map(h=>
    roundArch([-8.56-(y+15)*.024,y],90,1.21,h,h+2.18,.52))),
  ...[-20.04,-16.07,-12.0].flatMap(x=>[9.34,13.0].map(h=>
    squareNiche([x,-21.82],0,1.13,h,h+2.12,.55))),
  ...[0,45,90,135,180,225,270,315].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return rose([1.51+4.17*Math.cos(angle),.19+4.17*Math.sin(angle)],a,.91,28.30,.64);
  }),
];
const church=finish(footprint,[nave,...aisles,crossing,northAnnex,connector,...presbytery,...facade,...dome],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-vitus-hilversum",
  base,
  nodes,
  catalog: {
    name: "Sint Vitus",
    origin: [140473.968,471089.973],
    xAxis: [0.0377120206,-0.9992886487],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001493261","NL.IMBAG.Pand.0402100001522895"],
    description: "Oud-katholieke Sint Vitus aan het Melkpad met neobarok zuilenfront, achtzijdige vieringkoepel, sacristie en aangebouwde pastorie.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 37.298,
      estimatedSpireNapM: topNap,
      modelHeightM: 30.125,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001493261",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522722",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/522722",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522723",
      "https://www.dudokarchitectuurcentrum.nl/andere-werken/oud-katholieke-kerk-st-vitus-1889-p-a-weeldenburg/",
      "https://albertusperk.nl/eigenperk-artikelen/1989.4%20St%20Vitus%20Melkpad.pdf#page=7",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001522895",
    ],
  },
});
