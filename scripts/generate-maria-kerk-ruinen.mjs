import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 9.193;
const topNap = 47.26;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [5.093,-3.314], [5.092,-1.237], [19.077,-1.234], [19.063,-9.983], [26.011,-9.988], [26.043,6.002],
  [8.573,6.002], [8.572,1.792], [5.037,1.792], [5.037,3.765], [5.997,3.77], [5.993,4.68],
  [5.316,4.677], [5.309,6.286], [5.144,6.285], [5.14,7.146], [4.305,7.146], [4.308,6.282],
  [-3.357,6.25], [-3.361,7.147], [-4.397,7.147], [-4.393,6.245], [-11.466,6.216], [-11.514,7.148],
  [-12.567,7.135], [-12.574,6.211], [-20.136,6.179], [-20.896,7.109], [-21.354,7.671], [-22.147,6.896],
  [-21.073,5.737], [-21.072,5.35], [-22.947,5.328], [-22.947,3.651], [-26.677,3.589], [-26.694,-3.368],
  [-21.049,-3.36], [-21.044,-5.275], [-22.128,-6.203], [-21.383,-7.019], [-20.25,-5.984], [-15.958,-6.017],
  [-15.963,-7.123], [-15.082,-7.127], [-15.077,-5.969], [-11.44,-5.986], [-11.445,-7.068], [-10.553,-7.072],
  [-10.547,-5.917], [-6.945,-5.933], [-6.95,-7.112], [-6.07,-7.116], [-6.064,-5.937], [0.324,-5.967],
  [0.319,-7.051], [1.319,-7.056], [1.324,-5.971], [4.097,-5.984], [5.279,-7.66], [6.637,-6.724],
  [5.335,-4.833], [5.336,-4.163], [5.976,-4.162], [5.972,-3.31],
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

const nave = roof(rect(-22.23,-7.27,5.47,7.30),17.08,rect(-22.08,.08,5.30,.37),28.18);
const eastButtresses = [
  tiers([[8.86,rect(4.47,3.44,6.13,7.28)],[16.18,rect(4.58,3.60,5.71,7.02)],[17.71,rect(4.62,4.13,5.48,6.35)]]),
  tiers([[8.86,rect(4.56,-7.82,6.79,-3.69)],[16.25,rect(4.68,-7.41,6.47,-3.74)],[17.72,rect(4.72,-6.61,5.93,-4.02)]]),
];
const westTower = tiers([
  [8.84,rect(-26.75,-3.47,-19.64,3.68)],
  [15.42,rect(-26.71,-3.44,-19.65,3.67)],
  [23.68,rect(-26.56,-3.39,-19.72,3.61)],
  [33.78,rect(-26.51,-3.34,-19.78,3.53)],
  [35.55,rect(-26.49,-3.31,-19.81,3.52)],
]);
const towerRoof = tiers([
  [35.40,rect(-26.47,-3.29,-19.83,3.50)],
  [39.34,circle([-23.35,.17],1.72,8,Math.PI/8)],
]);
const lantern = radial([-23.35,.19],8,[[39.01,1.59],[40.17,1.31],[41.45,1.26],[42.08,1.56],
  [42.80,1.43],[43.65,1.07],[44.52,.55],[45.44,.50],[topNap,.45]],Math.PI/8);
const corridor = prism(rect(4.77,-1.28,10.25,1.83),base,z(12.94));
const flatRoom = prism(rect(8.56,-1.28,20.72,6.06),base,z(12.95));
const crossRoom = roof(rect(19.00,-10.04,26.09,6.05),12.89,rect(22.20,-9.87,22.56,5.89),14.99);
const towerCuts = [
  arch([-26.65,.05],-90,1.85,10.10,16.09,.68),
  rose([-26.49,.11],-90,.98,29.54,.70),
  arch([-26.49,-.80],-90,1.19,31.0,34.60,.55),
  arch([-26.49,1.10],-90,1.18,31.0,34.59,.55),
  arch([-23.13,-3.33],0,1.56,30.89,34.59,.60),
  arch([-23.13,3.51],180,1.56,30.89,34.59,.60),
  ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;
    return arch([-23.35+1.23*Math.cos(t),.19+1.23*Math.sin(t)],a,.71,39.79,41.59,.39);}),
];
const naveWindows = [-17.79,-13.75,-8.75,-4.48,-.77,2.69].flatMap(x=>[
  arch([x,-5.98],0,1.45,12.33,16.63,.68),
  arch([x,6.24],180,1.45,12.34,16.66,.67),
]);
const endWall = [
  arch([5.10,-2.34],90,1.39,13.14,20.72,.59),
  arch([5.10,2.31],90,1.38,13.12,20.70,.57),
  rose([5.12,.11],90,.86,23.42,.53),
];
const pavilionGlass = [
  ...[10.64,12.10,13.56,15.02,16.48,17.94].map(x=>squareNiche([x,-1.23],0,1.06,9.74,12.41,.50)),
  ...[-6.87,-4.51,-2.18,.18,2.52].map(y=>squareNiche([26.02,y],90,1.41,9.81,12.39,.57)),
];
const church = finish(footprint,[nave,...eastButtresses,westTower,towerRoof,lantern,corridor,flatRoom,crossRoom],
  [...towerCuts,...naveWindows,...endWall,...pavilionGlass]);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "maria-kerk-ruinen",
  base,
  nodes,
  catalog: {
    name: "Mariakerk",
    origin: [220738.546,531163.184],
    xAxis: [0.9735789029,0.2283508701],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1690100000010596"],
    description: "Voormalige kloosterkerk aan de Brink met een steile langskap, een toren met lantaarn en het aangebouwde ontmoetingspaviljoen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 47.153,
      estimatedSpireNapM: topNap,
      modelHeightM: 38.067,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1690100000010596",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32969",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.pkn-ruinen.nl/geschiedenis/mariakerk",
      "https://archeologieinruinen.nl/Bouwhistorisch%20onderzoek%20Mariakerk%20Ruinen.pdf",
      "https://de-wolden.nieuws.nl/nieuws/het-gaat-snel-met-de-aanbouw-achter-de-mariakerk-in-ruinen",
      "https://de-wolden.nieuws.nl/nieuws/opening-van-nieuwe-aanbouw-van-mariakerk-in-ruinen",
    ],
  },
});
