import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 10.209;
const topNap = 43.18;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [3.123,8.104], [3.066,7.336], [-0.017,7.571], [0.06,8.569],
  [0.28,8.554], [0.337,9.322], [-7.207,9.911], [-7.27,9.13],
  [-7.048,9.107], [-7.149,7.969], [-15.498,8.739], [-15.834,5.042],
  [-17.688,4.378], [-18.176,4.975], [-18.601,4.626], [-18.103,4.031],
  [-19.065,2.075], [-19.837,2.173], [-19.902,1.628], [-19.143,1.536],
  [-18.463,-0.505], [-19.009,-1.018], [-18.694,-1.434], [-18.117,-0.922],
  [-16.462,-1.792], [-16.757,-2.023], [-16.988,-2.299], [-17.182,-2.633],
  [-17.304,-2.977], [-17.36,-3.354], [-17.358,-3.667], [-17.274,-4.067],
  [-17.104,-4.475], [-16.913,-4.753], [-16.679,-4.993], [-16.438,-5.177],
  [-16.197,-5.302], [-15.952,-5.398], [-15.692,-5.461], [-15.445,-5.488],
  [-15.865,-10.889], [-11.738,-11.207], [-11.473,-7.548], [-6.452,-7.917],
  [-6.485,-8.345], [-3.111,-8.588], [-3.069,-8.039], [-1.755,-8.13],
  [-1.771,-8.349], [-1.003,-8.405], [-0.946,-7.637], [-1.165,-7.624],
  [-1.093,-6.52], [2.106,-6.753], [6.912,-7.187], [6.579,-11.074],
  [8.45,-11.207], [8.711,-7.337], [9.653,-7.404], [9.602,-8.158],
  [13.955,-8.455], [13.999,-7.681], [14.802,-7.741], [15.123,-7.726],
  [15.377,-7.677], [15.563,-7.617], [15.911,-7.447], [16.22,-7.213],
  [16.357,-7.075], [16.515,-6.87], [16.646,-6.649], [16.725,-6.47],
  [16.787,-6.286], [16.841,-6.034], [17.747,-6.112], [18.438,-5.505],
  [18.5,-4.544], [17.9,-3.871], [17.98,-2.508], [18.868,-2.542],
  [19.114,0.653], [18.251,0.739], [18.332,2.049], [18.876,2.046],
  [19.183,6.254], [18.701,6.322], [18.678,6.847],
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
  const section = [[-half,z(lo)],[half,z(lo)],[half,z(hi)-1.12*half],[0,z(hi)],[-half,z(hi)-1.12*half]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof([[-16.1,-3.56],[19.25,-3.49],[19.25,4.91],[-16.1,4.92]],19.93,
  rect(-15.53,.39,19.22,.58),26.44);
const transept = [
  roof([[-9.12,-8.66],[-.65,-8.69],[-.6,1.3],[-9.16,1.3]],20.54,
    rect(-4.82,-8.67,-4.59,1.29),26.52),
  roof([[-8.37,1.03],[.48,1.03],[.52,10.03],[-8.38,10.03]],20.48,
    rect(-4.81,1.04,-4.58,10.03),26.56),
];
const choir = roof([[-19.97,1.66],[-18.26,-1.30],[-15.72,-2.36],[-6.93,-3.06],
  [-6.76,5.63],[-15.83,5.21],[-18.56,4.82]],19.92,
  rect(-15.50,.29,-7.12,.51),26.18);
const aisles = [
  roof(rect(-1.28,-8.30,16.9,-2.85),15.95,rect(-1.34,-3.60,16.85,-3.38),18.74),
  roof(rect(-.68,3.55,17.90,8.20),15.95,rect(-.69,3.83,18.05,4.02),18.77),
  roof([[-16.01,-11.31],[-11.59,-11.36],[-8.11,-7.86],[-8.11,-2.05],[-15.92,-2.05]],
    16.03,rect(-13.32,-8.06,-13.13,-2.10),18.54),
  roof(rect(-12.27,3.87,-7.03,9.12),16.24,rect(-11.82,5.18,-7.05,5.40),18.83),
  prism(rect(-15.64,4.98,-10.5,8.94),base,z(15.27)),
  prism(rect(6.39,-11.32,8.84,-7.03),base,z(14.37)),
  radial([-15.60,-3.72],12,[[10.0,1.83],[16.19,1.83],[19.82,.47]]),
  radial([15.49,-5.61],12,[[10.0,1.65],[16.51,1.65],[19.47,.45]]),
];
const towerFoot = [[12.82,1.95],[18.54,1.95],[19.26,6.52],[13.17,7.26]];
const towerShaft = [[13.84,2.38],[18.75,2.4],[19.08,6.44],[14.12,6.77]];
const towerEaves = [[13.91,2.49],[18.74,2.49],[18.96,6.44],[14.18,6.64]];
const tower = [
  prism(towerFoot,base,z(26.65)),
  tiers([[26.53,towerFoot],[27.18,towerShaft],[34.68,towerShaft]]),
  tiers([[34.61,towerEaves],[35.46,towerEaves],[39.35,rect(15.28,3.54,17.56,5.35)],
    [40.53,rect(15.88,3.95,17.08,4.97)]]),
  radial([16.53,4.48],12,[[39.60,.53],[40.92,.75],[41.45,.78],[42.05,.53],[topNap,.44]]),
  radial([16.67,-5.16],8,[[10.0,1.48],[24.41,1.48],[25.26,1.54],[26.2,1.15],[27.53,.46]]),
  radial([-4.69,.55],8,[[24.94,.97],[27.19,.97],[27.65,1.04],[29.02,.68],[30.88,.41]]),
  ...[-8.66,-.91].flatMap(x => [-8.05,9.17].map(y =>
    radial([x,y],8,[[10.0,.62],[20.7,.62],[22.08,.41]]))),
];
const facade = roof(rect(17.62,-3.71,19.31,2.21),21.30,
  rect(17.69,-.61,19.3,-.48),27.56);
const windows = [
  niche([18.95,-.74],90,1.66,11.02,15.38,.68),
  niche([18.96,-.66],90,2.72,16.93,24.32,.82),
  ...[3.08,4.39,5.68].map(y => niche([18.88,y],90,.67,30.50,34.02,.52)),
  ...[15.15,16.53,17.92].map(x => niche([x,6.59],180,.69,30.50,34.02,.53)),
  ...[2.26,6.50,10.36,13.63].flatMap(x => [
    niche([x,-7.59-.056*(x-3.5)],-3,1.30,12.88,16.0,.68),
    niche([x,7.91-.075*(x-3.5)],176,1.30,12.88,16.0,.68),
  ]),
  niche([-4.62,-8.48],0,2.82,14.18,20.45,.68),
  niche([-4.62,9.49],180,2.82,14.18,20.45,.68),
  niche([-18.19,.22],-90,1.28,14.88,19.19,.78),
];
const church = finish([nave,...transept,choir,...aisles,...tower,facade],windows);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "onze-lieve-vrouwe-van-goede-raad-veghel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Onze Lieve Vrouwe van Goede Raad",
    origin: [168295.659,405047.765],
    xAxis: [0.93779476,-0.34719013],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0860100001707556"],
    description: "Driebeukige kruiskerk in Mariaheide met asymmetrisch torenfront, lage zijbeuken, vieringruiter en vierzijdig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 42.319,
      estimatedSpireNapM: topNap,
      modelHeightM: 32.971,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001707556",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521250",
      "https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_van_Goede_Raadkerk%2C_Mariaheide",
      "https://www.openmonumentendag.nl/monument/rk-kerk-onze-lieve-vrouw-van-goede-raad/",
      "https://kennis.cultureelerfgoed.nl/index.php/Bestand:Mariaheide,_O.L._Vrouw_van_Goede_Raad.jpeg"
    ],
  },
});
