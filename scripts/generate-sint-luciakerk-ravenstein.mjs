import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function taper(lower, upper, low, highNap) {
  return loft(lower, upper, low, z(highNap));
}

function niche([x, y], direction, width, lo, hi, depth = 0.48) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.62)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

function octagon(x, y, rx, ry, cut) {
  return [
    [x - rx + cut, y - ry], [x + rx - cut, y - ry],
    [x + rx, y - ry + cut], [x + rx, y + ry - cut],
    [x + rx - cut, y + ry], [x - rx + cut, y + ry],
    [x - rx, y + ry - cut], [x - rx, y - ry + cut],
  ];
}

function radialTower(x, y, levels, sides) {
  function circle(radius) {
    return Array.from({ length: sides }, (_, i) => {
      const angle = 2 * Math.PI * i / sides;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
  }

  return union(levels.slice(1).map(([high, topRadius], i) => {
    const [low, baseRadius] = levels[i];
    return taper(circle(baseRadius), circle(topRadius), z(low), high);
  }));
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 9.001;
const topNap = 39.46;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [32.53,7.94], [18.662,6.745], [18.743,5.714], [15.352,5.446],
  [15.114,8.443], [10.342,8.065], [10.649,4.177], [9.63,4.095],
  [10.16,-4.225], [9.63,-4.267], [9.717,-11.907], [9.688,-12.424],
  [14.792,-13.554], [19.149,-13.074], [21.352,-14.907], [36.074,-13.443],
  [37.834,-11.132], [36.336,3.361], [34.023,5.222], [32.756,5.058],
];

const hall = [[21.32,-14.98],[36.12,-13.50],[37.88,-11.13],[36.39,3.41],[34.06,5.28],[19.51,3.99],[17.61,1.87],[19.13,-13.16]];
const breakLine = octagon(27.61,-5.00,6.82,6.66,2.18);
const crown = octagon(27.47,-5.11,2.47,2.45,.76);
const mansard = [
  prism(hall,base,z(20.80)),
  taper(hall,breakLine,z(20.70),26.24),
  taper(breakLine,crown,z(26.18),30.68),
];
const choirPlan = [[10.14,-9.19],[15.39,-11.48],[19.42,-12.00],[22.08,-7.8],[21.39,1.82],[15.57,3.36],[10.06,1.37]];
const choir = roof(choirPlan,20.82,[[12.60,-6.51],[20.7,-5.72],[20.68,-5.54],[12.58,-6.34]],25.87);
const annexes = [
  roof([[9.54,-13.02],[14.78,-13.62],[19.45,-13.12],[19.22,-9.87],[14.52,-8.70],[9.60,-6.85]],
    12.57,rect(12.13,-10.82,18.52,-10.67),15.95),
  roof(rect(11.15,-4.18,17.89,2.98),12.77,rect(13.18,-3.86,13.38,2.83),16.18),
  roof([[9.59,3.68],[12.79,2.14],[16.04,4.18],[15.19,8.49],[10.27,8.15]],17.18,
    [[12.15,5.34],[14.32,5.54],[14.30,5.69],[12.13,5.48]],19.92),
  prism(rect(14.82,2.47,19.71,5.80),base,z(16.53)),
  prism([[18.56,4.00],[26.58,4.72],[26.52,7.50],[18.53,6.84]],base,z(18.45)),
  prism([[25.69,4.72],[32.91,5.05],[32.59,8.02],[25.60,7.41]],base,z(13.93)),
];
const towerBase = octagon(11.92,-6.30,2.28,2.77,.76);
const towerUpper = octagon(11.94,-6.31,2.21,2.36,.74);
const bellTower = [
  prism(towerBase,base,z(25.63)),
  taper(towerBase,towerUpper,z(25.55),26.07),
  prism(towerUpper,z(25.99),z(28.84)),
];
const lantern = (x,y,levels) => radialTower(x,y,levels,16);
const lanterns = [
  lantern(11.94,-6.32,[
    [28.63,1.88],[29.47,1.74],[32.00,1.73],[32.53,1.72],
    [33.31,1.68],[34.12,1.47],[34.92,1.18],[36.24,1.01],[37.43,.74],[topNap,.46],
  ]),
  lantern(27.49,-5.08,[
    [30.07,2.02],[30.99,1.81],[33.68,1.80],[34.22,1.79],
    [35.02,1.58],[36.02,1.28],[36.89,.94],[37.74,.65],[38.44,.46],
  ]),
];
const cuts = [
  niche([9.67,-6.23],-90,1.05,z(20.85),z(25.06),.55),
  ...[[11.94,-6.32,1.72,29.79,31.76],[27.49,-5.08,1.79,31.16,33.47]].flatMap(([x,y,r,b,t]) =>
    [[x-r,y,-90],[x+r,y,90],[x,y-r,0],[x,y+r,180]]
      .map(([px,py,angle])=>niche([px,py],angle,1.06,z(b),z(t),.45))),
  ...[24.08,28.60,33.13].map(x => niche([x,-14.94+.10*(x-21.32)],6,1.77,z(12.86),z(19.46),.59)),
  ...[-8.75,-4.62,-.43].map(y => niche([37.60-.101*(y+8.75),y],84,1.71,z(12.79),z(19.39),.58)),
  niche([20.09,-13.98],-40,1.01,z(12.25),z(16.03),.55),
  niche([35.63,-12.83],40,.99,z(12.30),z(16.02),.55),
  niche([11.77,8.20],185,1.22,z(9.67),z(14.51),.55),
];
const church = onFootprint([...mansard,choir,...annexes,...bellTower,...lanterns],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-luciakerk-ravenstein",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Luciakerk",
    "origin": [
      173193.41675,
      423158.74275
    ],
    "xAxis": [
      0.6149336,
      0.7885789
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0828100001486274"
    ],
    "description": "Sint-Luciakerk in Ravenstein met afgesnoten hoeken, een barok mansardedak, twee klokvormige lantaarnkappen en lage aanbouwen naast het koor.",
    "realWorld": {
      "ahnGroundNapM": 9.001,
      "ahnTopNapM": 38.54,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 30.459
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001486274",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32337",
      "https://luciakerk.nl/historie-herbestemming/",
      "https://www.arenalokaal.nl/nieuws/ravenstein/47261/beslag-loterijfonds-op-sint-luciakerk-in-ravenstein",
      "https://www.arenalokaal.nl/nieuws/nieuws/40830/st-luciakerk-ravenstein-van-gebedshuis-tot-multifunctioneel-centrum"
    ]
  },
});
