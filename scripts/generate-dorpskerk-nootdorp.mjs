import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -1.389;
const topNap = 24.04;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [6.205,-5.867], [6.207,-3.676], [14.881,-3.654], [14.808,3.974],
  [6.334,3.858], [6.349,6.174], [-9.134,6.228], [-9.156,2.78],
  [-12.943,2.784], [-13.891,3.655], [-14.499,2.962], [-13.645,2.177],
  [-13.632,-1.681], [-14.467,-2.521], [-13.862,-3.113], [-13.087,-2.45],
  [-13.095,-4.87], [-12.556,-5.39], [-9.215,-5.389], [-9.213,-5.867],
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

const nave=roof(rect(-9.28,-5.58,6.39,5.88),5.18,rect(-9.23,-.21,6.33,.42),11.56);
const gable=roof(rect(5.68,-5.89,6.40,6.23),5.48,rect(5.73,-.24,6.38,.47),11.67);
const parsonage=roof(rect(6.01,-3.72,14.95,4.03),3.19,rect(6.36,-.22,11.42,.43),7.13);
const lean=roof([[-14.37,-4.90],[-13.19,-5.44],[-9.09,-5.43],[-9.08,-2.12],[-14.34,-2.23]],
 2.43,rect(-12.79,-2.64,-9.12,-2.16),5.12);
const tower=tiers([[-1.21,rect(-13.71,-2.31,-8.99,2.83)],[4.49,rect(-13.68,-2.27,-9.04,2.78)],
 [5.06,rect(-13.74,-2.33,-8.98,2.85)],[9.10,rect(-13.62,-2.19,-9.06,2.73)],
 [9.67,rect(-13.67,-2.27,-9.00,2.80)],[15.64,rect(-13.59,-2.17,-9.11,2.74)],
 [16.17,rect(-13.68,-2.25,-9.03,2.82)],[16.65,rect(-13.63,-2.21,-9.09,2.77)],
 [22.94,rect(-11.98,-.60,-10.71,.68)],[topNap,rect(-11.80,-.49,-10.90,.42)]]);
const piers=[
 ...[-8.29,-4.96,-1.11,2.79,5.88].flatMap(x=>[-1,1].map(side=>{
  const y=side<0?-5.62:5.94;
  return tiers([[-1.28,rect(x-.48,y-.60,x+.48,y+.60)],[4.22,rect(x-.41,y-.53,x+.43,y+.53)],
   [5.76,rect(x-.31,y-.29,x+.31,y+.29)]]);
 })),
 ...[[-13.83,-2.51],[-13.89,3.11]].map(([x,y])=>tiers([[-1.26,rect(x-.72,y-.67,x+.94,y+.67)],
  [4.52,rect(x-.58,y-.53,x+.78,y+.53)],[7.79,rect(x-.19,y-.30,x+.59,y+.30)]])),
];
const dormers=[-4.77,1.52].flatMap(x=>[
 roof(rect(x-.65,-3.76,x+.65,-1.86),7.78,rect(x-.26,-3.71,x+.27,-1.89),9.55),
 roof(rect(x-.65,2.05,x+.65,3.81),7.74,rect(x-.28,2.08,x+.29,3.77),9.51),
]);
const cuts=[
 arch([-13.49,.25],-90,1.35,-1.05,3.76,.63),
 ...[-.96,1.40].map(y=>arch([-13.49,y],-90,.99,10.44,15.26,.59)),
 ...[-12.27,-10.39].flatMap(x=>[arch([x,-2.10],0,.88,10.46,15.11,.52),arch([x,2.64],180,.88,10.46,15.11,.52)]),
 ...[-6.72,-3.08,.90,4.33].flatMap(x=>[
  arch([x,-5.51],0,1.42,.56,4.91,.54),
  arch([x,5.80],180,1.42,.57,4.90,.53),
 ]),
 rose([6.22,.13],90,.58,8.51,.49),
 ...[-2.06,2.14].map(y=>squareNiche([14.72,y],90,.88,.86,2.89,.50)),
 ...[8.29,11.80].flatMap(x=>[
  squareNiche([x,-3.56],0,.91,.34,2.61,.51),
  squareNiche([x,3.87],180,.91,.34,2.61,.51),
 ]),
];
const church=finish(footprint,[nave,gable,parsonage,lean,tower,...piers,...dormers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "dorpskerk-nootdorp",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [86911.444,450974.415],
    xAxis: [0.9984539604,0.055584971],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1926100000484504"],
    description: "Zaalkerk aan de Dorpsstraat met vier venstertraveeën, lage achterbouw en een westtoren met korte vierzijdige spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 25.185,
      estimatedSpireNapM: topNap,
      modelHeightM: 25.429,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1926100000484504",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30777",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30776",
      "https://www.openmonumentendag.nl/monument/dorpskerk-nootdorp/",
      "https://commons.wikimedia.org/wiki/File:Nootdorp,_de_Dorpskerk_foto7_2012-05-13_12.05.JPG",
    ],
  },
});
