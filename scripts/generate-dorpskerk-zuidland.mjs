import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.014;
const topNap = 36.1;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-9.816,5.756], [-9.847,6.661], [-10.752,6.63], [-10.82,5.711], [-14.158,5.729], [-14.104,6.748],
  [-15.108,6.702], [-15.162,5.684], [-20.833,5.766], [-20.751,6.586], [-21.67,6.654], [-21.724,5.636],
  [-22.742,5.69], [-22.68,3.88], [-23.018,3.426], [-23.571,3.75], [-24.022,3.381], [-24.29,3.139],
  [-23.07,1.7], [-22.946,-1.92], [-22.888,-2.315], [-23.41,-2.897], [-23.832,-3.464], [-22.768,-4.521],
  [-22.68,-5.822], [-21.775,-5.791], [-21.744,-6.696], [-20.725,-6.75], [-20.771,-5.746], [-14.916,-5.7],
  [-14.885,-6.605], [-13.98,-6.574], [-13.912,-5.655], [-10.476,-5.659], [-10.43,-6.662], [-9.525,-6.632],
  [-9.472,-5.613], [-6.544,-5.59], [-6.513,-6.495], [-5.905,-6.508], [-5.87,-8.827], [-5.474,-8.769],
  [-2.745,-8.775], [-2.349,-8.717], [-2.37,-6.497], [-1.776,-6.411], [-1.821,-5.407], [1.022,-5.497],
  [0.954,-6.417], [1.958,-6.371], [1.912,-5.367], [4.84,-5.344], [4.786,-6.363], [5.79,-6.317],
  [5.843,-5.299], [8.756,-5.177], [8.816,-6.28], [9.919,-6.22], [9.932,-5.612], [10.342,-5.653],
  [10.296,-4.649], [12.912,-4.571], [12.958,-5.575], [13.962,-5.53], [13.916,-4.526], [16.646,-4.532],
  [16.691,-5.536], [16.988,-5.492], [17.695,-5.49], [17.635,-4.387], [20.662,-4.35], [20.608,-5.368],
  [21.612,-5.323], [21.666,-4.305], [23.474,-3.536], [24.197,-4.339], [24.931,-3.828], [24.321,-3.109],
  [25.362,-1.239], [26.424,-1.589], [26.704,-0.74], [25.657,-0.488], [25.764,1.548], [26.71,1.99],
  [26.397,2.752], [25.52,2.523], [24.271,4.16], [24.665,4.925], [23.9,5.319], [23.422,4.441],
  [21.412,5.057], [21.366,6.061], [20.56,6.044], [20.606,5.04], [17.693,4.918], [17.618,6.12],
  [16.614,6.075], [16.575,4.958], [13.761,4.85], [13.701,5.953], [12.796,5.922], [12.757,4.805],
  [10.042,4.712], [9.968,5.914], [9.374,5.827], [9.343,6.732], [8.438,6.701], [8.37,5.782],
  [5.626,5.887], [5.596,6.792], [4.691,6.761], [4.637,5.742], [1.794,5.833], [1.778,6.639],
  [0.759,6.693], [0.79,5.788], [-2.038,5.779], [-1.97,6.699], [-3.073,6.639], [-3.042,5.734],
  [-5.885,5.824], [-5.902,6.63], [-6.821,6.698], [-6.889,5.779],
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

const nave = roof(rect(-23.41,-6.78,10.35,6.84),6.15,rect(-22.89,.38,10.27,.70),14.24);
const choir = roof([[8.61,-5.58],[21.52,-4.93],[24.23,-3.81],[26.4,-1.30],[26.39,2.46],[24.35,4.30],[21.41,5.63],[8.60,6.11]],
  6.24,rect(8.82,.47,21.64,.76),14.13);
const porch = roof(rect(-5.94,-8.92,-2.25,-5.14),3.49,rect(-4.33,-8.74,-3.97,-5.17),6.19);
const shaft = tiers([
  [-.34,rect(-23.21,-2.67,-18.21,3.66)],
  [12.42,rect(-23.18,-2.64,-18.22,3.65)],
  [13.03,rect(-23.08,-2.57,-18.36,3.52)],
  [20.06,rect(-23.06,-2.53,-18.44,3.46)],
  [20.42,rect(-23.25,-2.69,-18.31,3.62)],
  [21.37,rect(-23.23,-2.69,-18.31,3.62)],
]);
const braces = [-2.26,3.08].map(y=>tiers([
  [-.33,rect(-24.35,y-.74,-22.53,y+.72)],
  [4.24,rect(-24.10,y-.68,-22.58,y+.70)],
  [12.79,rect(-23.38,y-.45,-22.57,y+.52)],
]));
const spire = radial([-21.05,.90],8,[[21.22,2.28],[23.73,2.08],[25.95,1.61],[27.30,1.23],
  [32.76,.66],[topNap,.45]],Math.PI/8);
const bells = [-1.04,1.60].map(y=>arch([-23.13,y],-90,1.34,15.40,19.40,.63));
const frieze = [-1.77,-.32,1.15,2.56].map(y=>roundArch([-23.21,y],-90,.81,19.68,20.79,.38));
const windows = [-18.04,-12.23,-8.03,-.09,3.32,7.29].flatMap(x=>[
  arch([x,-5.74],0,1.44,1.72,5.89,.71),
  arch([x,5.75],180,1.45,1.68,5.91,.73),
]);
const choirWindows = [
  ...[11.51,15.35,19.07].flatMap(x=>[
    arch([x,-4.55],0,1.41,1.75,5.87,.65),arch([x,4.93],180,1.40,1.78,5.89,.64),
  ]),
  arch([25.62,.65],90,1.42,1.95,5.81,.65),
  arch([24.89,-2.16],123,1.39,1.91,5.85,.64),
  arch([24.88,3.41],57,1.39,1.89,5.85,.64),
];
const cuts = [arch([-23.0,.07],-90,1.50,.50,4.81,.58),
  squareNiche([-22.80,.88],-90,1.46,23.33,25.19,.47),
  arch([-4.12,-8.74],0,1.31,.53,3.13,.53),
  arch([-4.13,5.75],180,1.45,1.68,5.91,.73),
  ...bells,...frieze,...windows,...choirWindows];
const church = finish(footprint,[nave,choir,porch,shaft,...braces,spire],cuts);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "dorpskerk-zuidland",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [77287.783,426579.087],
    xAxis: [0.9895257891,-0.144356201],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0568100000100219"],
    description: "Eenbeukige Bartholomeüskerk met een vijfzijdig koor, een hoge westtoren met boogfries en een slanke spits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 35.948,
      estimatedSpireNapM: topNap,
      modelHeightM: 36.086,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100219",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9414",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://www.kerkeninzuidland.nl/gebouwen/dorpskerk/",
      "https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Zuidland",
      "https://www.grootnissewaard.nl/nieuws/algemeen/174087/monument-van-de-maand-dorpskerk-zuidland",
    ],
  },
});
