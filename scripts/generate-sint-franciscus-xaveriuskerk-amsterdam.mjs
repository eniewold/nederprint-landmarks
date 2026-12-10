import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.895;
const topNap = 51.98;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [13.486,-4.896], [27.318,-4.494], [27.423,-4.441], [27.408,-3.893],
  [27.301,-3.899], [27.185,-0.958], [27.3,-0.959], [27.27,-0.299],
  [26.838,-0.315], [26.702,3.528], [26.799,3.532], [27.045,3.862],
  [27.029,4.001], [26.781,4.286], [26.675,4.28], [26.54,8.152],
  [26.981,8.161], [26.958,8.829], [26.845,8.829], [26.742,11.773],
  [26.857,11.772], [26.833,12.323], [22.637,12.267], [22.54,11.757],
  [16.895,11.58], [13.118,11.378], [5.589,11.126], [3.82,11.021],
  [3.705,13.29], [3.596,14.18], [-5.292,13.891], [-13.923,13.476],
  [-14.947,13.572], [-15.223,13.753], [-15.849,13.204], [-18.212,13.415],
  [-18.727,14.18], [-19.329,13.777], [-18.803,13.233], [-19.79,11.49],
  [-20.616,11.545], [-20.7,11.1], [-19.956,10.781], [-20.317,9.297],
  [-20.587,8.604], [-20.975,8.019], [-21.274,7.834], [-22.183,7.381],
  [-22.168,6.771], [-24.393,5.749], [-24.978,6.253], [-25.264,6.024],
  [-24.835,5.362], [-25.996,3.772], [-26.519,3.865], [-26.669,3.692],
  [-27.139,3.629], [-27.202,3.245], [-26.395,3.09], [-26.344,0.352],
  [-27.119,-0.02], [-27.036,-0.44], [-26.168,-0.247], [-24.641,-2.088],
  [-25.026,-2.831], [-24.675,-3.081], [-24.136,-2.384], [-21.838,-2.918],
  [-21.53,-3.899], [-21.01,-3.966], [-20.345,-4.174], [-20.405,-4.558],
  [-19.637,-4.682], [-19.448,-6.857], [-19.99,-7.347], [-19.782,-7.664],
  [-19.136,-7.339], [-17.397,-8.86], [-17.688,-9.676], [-17.339,-9.869],
  [-16.88,-9.144], [-14.494,-9.207], [-14.414,-9.766], [-12.881,-9.845],
  [-12.708,-17.675], [-4.61,-17.642], [9.423,-17.436], [9.029,-5.042],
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

const nave = roof([[-9.38,-4.95],[26.85,-4.65],[26.79,11.37],[-8.75,11.54]],22.31,
    [[-9.17,2.92],[-9.15,3.15],[26.44,3.59],[26.42,3.79]],34.46);
const transept = [
  roof([[-17.63,-9.81],[-.83,-7.76],[-.51,2.80],[-17.29,2.82]],20.36,
    rect(-8.99,-9.56,-8.74,2.68),34.43),
  roof([[-17.43,2.74],[-.62,2.66],[-.27,13.72],[-17.4,13.96]],21.46,
    rect(-8.91,2.80,-8.68,13.39),34.47),
];
const choir = roof([[-26.50,-.76],[-26.52,3.47],[-24.52,5.55],[-21.38,7.12],[-17.61,9.2],
  [-8.32,9.25],[-8.41,-4.90],[-22.13,-2.89],[-24.41,-2.71]],22.40,
  [[-23.5,1.82],[-23.44,2.08],[-8.22,2.99],[-8.23,2.77]],34.42);
const lowerWings = [
  roof(rect(-.19,-5.77,27.47,1.06),15.17,rect(.03,.78,27.37,.99),19.91),
  roof(rect(-.61,7.03,26.99,12.45),15.07,rect(-.4,7.49,26.91,7.69),19.33),
  roof([[-20.65,-4.26],[-18.64,-8.00],[-15.17,-9.95],[-11.8,-7.49],[-12.56,-3.22],[-17.82,-2.56]],14.15,
    rect(-17.56,-6.39,-17.35,-4.05),21.22),
  roof([[-20.77,9.30],[-19.82,12.00],[-18.48,14.33],[-14.99,13.80],[-13.49,10.14],[-16.11,7.20]],13.93,
    rect(-17.55,9.37,-17.32,11.59),21.30),
  roof([[-12.86,-17.80],[9.50,-17.63],[9.42,-8.51],[-12.95,-8.73]],11.27,
    rect(-12.82,-13.31,9.43,-13.06),15.42),
  prism(rect(-12.82,-9.59,-.02,-7.2),base,z(9.74)),
  roof(rect(-14.18,11.61,-4.82,14.14),9.31,rect(-14.16,11.64,-4.85,11.87),9.73),
  roof(rect(-4.4,9.46,1.72,13.12),15.19,rect(-1.59,10.3,-1.37,11.90),20.01),
  prism(rect(-2.25,11.10,3.86,14.34),base,z(4.6)),
  prism(rect(.03,-9.33,10.45,-4.72),base,z(4.85)),
];
const towers = [[25.18,-2.27],[24.79,10.23]].flatMap(([x,y],i) => [
  radial([x,y],8,[[.64,2.34],[22.68,2.34],[23.43,2.21],[33.5,2.21],[34.6,2.14],
    [36.73,1.99],[37.32,2.13]],Math.PI/8),
  radial([x,y],8,[[35.65,1.93],[39.12,1.72],[43.99,1.16],[48.83,.64],[i===1?topNap:topNap-.42,.43]],Math.PI/8),
  ...[-45,45,135,225].map(angle=>{
    const a=angle*Math.PI/180;
    return radial([x+1.23*Math.cos(a),y+1.23*Math.sin(a)],6,[[34.71,.56],[36.2,.56],[38.63,.37]]);
  }),
]);
const pilasters = [1.01,6.83,12.61,18.26,23.25].flatMap(x=>[
  roof(rect(x-.37,-5.27,x+.37,-4.27),19.80,rect(x-.34,-4.65,x+.34,-4.41),22.0),
  roof(rect(x-.37,10.63,x+.37,11.66),20.03,rect(x-.34,10.71,x+.34,10.96),22.02),
]);
const face = roof([[25.28,-1.69],[27.49,-1.69],[26.9,9.48],[24.64,9.48]],27.45,
  [[25.20,3.77],[27.18,3.79],[27.17,4.04],[25.21,4.02]],36.84);
const cuts = [
  ...[1.57,6.13].flatMap(y => [
    arch([26.94-.032*(y-3.85),y],88,3.13,1.36,11.70,.96),
    arch([26.94-.032*(y-3.85),y],88,3.03,14.95,26.06,.95),
  ]),
  ...[-2.28,10.06].flatMap(y=>[
    arch([26.95-.032*(y-3.85),y],88,1.20,1.40,8.47,.61),
    arch([26.95-.032*(y-3.85),y],88,1.15,16.86,22.89,.59),
    arch([26.67-.032*(y-3.85),y],88,.70,29.03,35.88,.69),
  ]),
  arch([26.94,3.84],88,1.31,27.19,33.96,.79),
  ...[3.88,9.82,15.36,20.78].flatMap(x=>[
    arch([x,-4.86],0,1.58,17.04,21.92,.55),
    arch([x,11.36],180,1.58,18.05,21.98,.63),
  ]),
  arch([-26.39,1.42],-90,1.47,16.12,23.12,.66),
  arch([-18.40,-8.11],-42,1.56,8.37,13.36,.63),
  arch([-19.29,11.16],-125,1.54,8.29,13.39,.64),
  ...[-9.36,-4.69,.14,4.83].map(x=>squareNiche([x,-17.57],0,1.13,5.83,10.54,.50)),
];
const church = finish(footprint,[nave,...transept,choir,...lowerWings,...towers,...pilasters,face],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-franciscus-xaveriuskerk-amsterdam",
  base,
  nodes,
  catalog: {
    name: "De Krijtberg (Sint-Franciscus Xaveriuskerk)",
    origin: [121005.163,486769.856],
    xAxis: [0.78587822,0.61838129],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012185920"],
    description: "De Krijtberg aan het Singel met twee slanke torens, vier spitsboogportalen en een vijfzijdig koor met schuine kapellen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 51.457,
      estimatedSpireNapM: topNap,
      modelHeightM: 51.085,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012185920",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/5399",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=2382",
      "https://amsterdamopdekaart.nl/1850-1940/Singel/De_Krijtberg",
      "https://arcam.nl/architectuur-gids/de-krijtberg/"
    ],
  },
});
