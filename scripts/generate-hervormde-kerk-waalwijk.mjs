import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.032;
const topNap = 17.89;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-3.273,-4.732], [-3.293,-4.062], [0.037,-3.696], [0.017,-4.226],
  [0.591,-4.173], [0.613,-3.702], [4.084,-3.356], [4.192,-3.769],
  [4.787,-3.417], [6.515,-5.132], [8.825,-4.911], [8.636,-2.947],
  [11.526,-2.667], [11.467,-2.042], [11.366,-2.054], [10.888,2.91],
  [11.039,2.924], [10.987,3.444], [6.389,2.89], [6.336,3.34],
  [5.641,2.992], [3.723,4.917], [3.953,5.228], [3.432,5.634],
  [3.054,4.965], [-0.312,4.558], [-0.39,5.206], [-0.995,5.132],
  [-0.932,4.62], [-4.137,4.233], [-4.204,4.781], [-4.751,4.725],
  [-4.707,4.347], [-8.362,3.981], [-8.551,4.319], [-9.031,4.059],
  [-8.841,3.722], [-10.754,1.391], [-11.133,1.5], [-11.29,0.973],
  [-10.922,0.862], [-10.616,-2.234], [-10.943,-2.412], [-10.694,-2.893],
  [-10.346,-2.712], [-8.016,-4.624], [-8.116,-4.982], [-7.611,-5.132],
  [-7.502,-4.754], [-3.868,-4.393], [-3.823,-4.78],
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

const hall = roof([[-11.04,-2.75],[-8.03,-4.76],[4.19,-3.67],[6.76,-.87],[5.82,3.12],
  [3.25,5.17],[-8.57,4.3],[-11.32,1.40]],9.67,
  [[-7.37,-.34],[2.28,.45],[2.27,.64],[-7.38,-.16]],15.6);
const front = roof([[-10.99,-2.37],[-10.55,-4.06],[-8.17,-4.69],[-8.47,4.30],[-10.78,1.66]],9.54,
  rect(-8.57,-1.03,-8.19,.25),12.78);
const vestry = prism([[4.43,-3.49],[6.49,-5.24],[8.93,-5.03],[8.67,-2.93],[11.62,-2.74],
  [11.11,3.53],[6.11,2.93],[5.25,1.22]],base,z(7.11));
const bell = radial([-4.93,-.16],4,[[13.75,1.0],[15.51,1.0],[15.77,.77],[16.29,.74],
  [16.60,.79],[17.31,.45],[topNap,.39]],Math.PI/4);
const windows = [
  niche([-10.94,-.63],-96,1.46,2.67,6.1,.53),
  ...[-1.28,-.04].map(y => niche([-10.89,y],-96,.79,6.49,9.30,.53)),
  ...[-5.62,-1.7,2.5].flatMap(x => [
    niche([x,-4.63+.09*(x+6)],5,1.77,4.75,8.68,.64),
    niche([x,4.32+.104*(x+6)],185,1.77,4.75,8.68,.59),
  ]),
  niche([11.14,.36],84,1.18,3.37,5.99,.59),
  niche([8.18,-4.78],5,.93,3.5,5.97,.59),
];
const church = finish([hall,front,vestry,bell],windows);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "hervormde-kerk-waalwijk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Hervormde Kerk",
    origin: [134685.943,411764.144],
    xAxis: [0.139885,0.99016776],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0867100000022659"],
    description: "Hervormde kerk aan de Loeffstraat in Baardwijk met langgerekte achtkante zaal, vierzijdige dakruiter en lage consistoriekamer.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 17.302,
      estimatedSpireNapM: topNap,
      modelHeightM: 15.858,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000022659",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521861",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk%2C_Waalwijk",
      "https://www.waalwijk.nl/_flysystem/media/Actualisering%20erfgoedkaart%202011%20-%20Toelichting%20cultuurhistorische_Erfgoedkaart_2011-Toelichting_cultuurhistorische_themakaart.pdf#page=126"
    ],
  },
});
