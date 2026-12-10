import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.274;
const topNap = 31.02;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [21.621,11.202], [16.142,11.21], [16.142,11.511], [11.143,11.512],
  [11.144,11.21], [7.354,11.211], [7.354,11.512], [6.653,11.511],
  [6.653,11.21], [2.949,11.211], [2.948,11.512], [2.246,11.511],
  [2.249,11.212], [-1.486,11.211], [-1.486,11.512], [-2.187,11.512],
  [-2.187,11.21], [-5.883,11.21], [-5.883,11.511], [-6.584,11.511],
  [-6.582,11.211], [-10.275,11.213], [-10.274,11.512], [-10.976,11.51],
  [-10.976,11.212], [-15.808,11.213], [-15.806,11.512], [-16.408,11.512],
  [-16.408,11.271], [-23.498,11.274], [-23.498,11.354], [-23.614,11.353],
  [-23.834,10.899], [-24.148,10.995], [-24.31,11.021], [-24.639,11.03],
  [-24.803,11.012], [-25.121,10.93], [-25.418,10.794], [-25.556,10.705],
  [-25.807,10.492], [-26.014,10.236], [-26.136,10.025], [-26.211,9.851],
  [-26.273,9.646], [-26.313,9.406], [-26.321,9.239], [-26.291,8.901],
  [-26.203,8.591], [-26.068,8.31], [-25.885,8.056], [-25.663,7.839],
  [-25.408,7.662], [-25.617,7.233], [-25.565,7.129], [-25.496,7.167],
  [-23.414,3.041], [-22.949,3.01], [-22.943,1.777], [-22.486,0.851],
  [-20.714,0.832], [-20.707,-2.853], [-20.125,-2.847], [-20.128,-4.069],
  [-16.208,-12.289], [-16.075,-12.341], [-15.834,-12.342], [-15.831,-12.044],
  [-11.018,-12.068], [-11.019,-12.368], [-10.317,-12.373], [-10.316,-12.073],
  [-6.617,-12.091], [-6.617,-12.39], [-5.916,-12.395], [-5.915,-12.095],
  [-2.216,-12.113], [-2.217,-12.413], [-1.517,-12.417], [-1.515,-12.116],
  [2.202,-12.137], [2.2,-12.437], [7.289,-12.464], [7.294,-12.163],
  [11.038,-12.182], [11.037,-12.482], [11.738,-12.487], [11.739,-12.187],
  [15.439,-12.205], [15.437,-12.505], [16.139,-12.51], [16.14,-12.21],
  [20.927,-12.234], [20.926,-12.534], [21.775,-12.54],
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

function niche([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.15 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function roseNiche([x,y], direction, radius, height, depth) {
  const center = z(height);
  const lowerHalf = Array.from({ length: 7 }, (_, index) => {
    const angle = Math.PI + index * Math.PI / 6;
    return [radius * Math.cos(angle), center + radius * Math.sin(angle)];
  });
  const upperHalf = [[radius,center+.14],[.58*radius,center+.6*radius],[0,center+1.24*radius],
    [-.58*radius,center+.6*radius],[-radius,center+.14]];
  return prism([...lowerHalf,...upperHalf], -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof([[-20.31,-9.22],[21.94,-9.15],[21.86,8.70],[-20.37,8.81]],20.85,
  rect(-19.98,-.61,21.87,-.37),25.92);
const aisles = [
  roof(rect(-17.03,7.96,21.79,11.64),10.67,rect(-16.95,8.01,21.73,8.18),13.11),
  roof(rect(-16.56,-12.62,21.86,-8.60),10.52,rect(-16.50,-9.12,21.82,-8.9),13.07),
  ...[[-12.68,-8.82],[7.81,11.59]].map(([lo,hi])=>
    roof(rect(15.27,lo,21.92,hi),15.76,rect(18.6,lo,18.86,hi),17.34)),
];
const westWing = [
  roof([[-25.51,2.64],[-16.1,2.53],[-16.06,11.44],[-24.35,11.41]],21.08,
    rect(-21.11,4.18,-20.71,10.72),23.56),
  prism(rect(-22.51,.83,-19.56,4.23),base,z(14.55)),
  prism(rect(-19.67,-9,-16.13,-5.04),base,z(6.50)),
  roof(rect(-20.75,-3.14,-18.33,-.36),15.72,rect(-19.94,-2.46,-19.75,-.42),20.18),
];
const towerBase = [[-25.49,6.98],[-23.36,2.61],[-18.64,2.72],[-16.36,7.16],[-18.71,11.34],[-23.58,11.36]];
const towerUpper = [[-25.33,7.03],[-23.31,2.74],[-18.74,2.87],[-16.48,7.16],[-18.79,11.23],[-23.50,11.22]];
const tower = [
  prism(towerBase,base,z(18.41)),
  tiers([[18.29,towerBase],[19.08,towerUpper],[28.84,towerUpper],[29.02,towerUpper]]),
  radial([-24.68,9.28],12,[[.05,1.84],[20.58,1.84],[21.04,1.90],[22.60,.53]]),
  radial([-20.78,7.12],8,[[28.75,1.45],[29.72,.8],[30.37,.43]]),
];
const gable = roof(rect(20.64,-9.24,21.9,8.61),20.83,rect(20.7,-.60,21.88,-.36),25.98);
const pinnacles = [
  ...[-15.17,-12.02,-7.22,-2.77,1.62,6.03,10.45,14.81,19.92].flatMap(x=>[
    radial([x,8.23],6,[[10.01,.60],[23.25,.60],[24.03,.64],[26.12,.37]]),
    radial([x,-8.69],6,[[10.02,.66],[22.99,.66],[23.56,.69],[26.45,.38]]),
  ]),
  radial([-16.68,-8.48],8,[[.02,1.0],[23.8,1.0],[25.78,.65],[29.42,.51],[topNap,.40]]),
  radial([21.24,-8.10],8,[[10.0,.95],[23.3,.95],[24.52,.62],[27.16,.41]]),
  radial([21.14,7.72],8,[[10.0,.95],[23.3,.95],[24.54,.63],[26.80,.43]]),
];
const recesses = [
  ...[-14.28,-9.74,-5.31,-.86,3.55,7.94,12.41].flatMap(x=>[
    niche([x,-12.17],0,1.78,3.72,10.23,.54),
    niche([x,11.23],180,1.80,3.72,10.30,.53),
    niche([x,-9.09],0,1.68,15.77,20.13,.53),
    niche([x,8.62],180,1.68,15.77,20.15,.53),
  ]),
  niche([-23.73,9.79],-123,1.9,12.55,17.42,.70),
  niche([-23.67,9.81],-123,1.65,21.36,27.55,.65),
  niche([-24.56,5.08],-58,1.44,20.91,27.41,.63),
  niche([-24.23,6.26],-65,1.65,2.95,8.32,.68),
  roseNiche([21.77,-.44],90,2.20,19.1,.68),
];
const church = finish([nave,...aisles,...westWing,...tower,gable,...pinnacles],recesses);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "dominicuskerk-amsterdam",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Dominicuskerk",
    origin: [121368.218,487795.515],
    xAxis: [0.71379128,0.70035848],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012171033"],
    description: "Dominicuskerk aan de Spuistraat met breed schip, lage zijbeuken, pinakels en de onvoltooide zeszijdige westtoren.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 30.743,
      estimatedTopNapM: topNap,
      modelHeightM: 30.746,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171033",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/5621",
      "https://amsterdamopdekaart.nl/1850-1940/Spuistraat/Dominicuskerk",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/5621",
      "https://amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6020"
    ],
  },
});
