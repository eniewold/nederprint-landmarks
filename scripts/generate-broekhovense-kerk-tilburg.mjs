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

function roundRecess([x, y], direction, radius, centre, depth) {
  const section = [[-radius, centre], [-.72*radius, centre-.63*radius],
    [0, centre-.92*radius], [.72*radius, centre-.63*radius],
    [radius, centre], [0, centre+1.12*radius]];
  return prism(section, -depth, .73).rotate([90, 0, direction]).translate([x, y, 0]);
}

function semicircle(x, y, rx, ry) {
  return Array.from({ length: 19 }, (_, i) => {
    const angle = -Math.PI / 2 + i * Math.PI / 18;
    return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
  });
}

function regularRing(x, y, radius, sides, rotation) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = rotation + 2 * Math.PI * i / sides;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 13.876;
const topNap = 61.51;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [49.744,3.244], [49.725,9.85], [50.477,9.856], [50.911,9.933],
  [51.334,10.053], [51.711,10.199], [52.089,10.388], [52.448,10.615],
  [52.782,10.873], [53.09,11.161], [53.37,11.479], [53.617,11.823],
  [53.823,12.172], [53.995,12.54], [54.137,12.938], [54.24,13.348],
  [54.303,13.761], [54.328,14.252], [54.298,14.723], [54.218,15.188],
  [54.09,15.642], [53.914,16.079], [53.692,16.497], [53.425,16.885],
  [53.121,17.246], [52.777,17.568], [52.402,17.855], [51.997,18.098],
  [51.571,18.298], [51.123,18.449], [50.643,18.555], [50.174,18.608],
  [49.702,18.609], [49.681,20.181], [49.895,20.183], [49.907,21.281],
  [49.687,21.284], [49.692,24.316], [49.902,24.333], [49.905,24.539],
  [52.729,24.533], [52.72,24.656], [54.898,26.845], [54.89,30.054],
  [52.738,32.251], [52.739,32.361], [41.648,32.335], [41.642,32.552],
  [40.564,32.541], [40.562,32.396], [28.451,32.355], [28.441,32.525],
  [27.355,32.522], [27.336,31.452], [27.556,31.453], [27.58,29.077],
  [23.639,29.039], [23.657,27.266], [16.734,27.241], [16.63,27.558],
  [16.478,27.855], [16.28,28.122], [16.044,28.356], [15.744,28.565],
  [15.415,28.719], [15.07,28.812], [14.707,28.845], [14.702,28.949],
  [14.263,28.937], [14.266,28.827], [9.975,28.781], [9.972,28.886],
  [9.418,28.88], [9.424,28.33], [9.534,28.33], [9.568,25.23],
  [9.117,25.226], [9.124,18.227], [3.924,18.224], [3.925,17.575],
  [5.38,17.575], [5.388,10.507], [3.933,10.506], [3.934,9.857],
  [5.39,9.857], [8.856,9.807], [8.921,2.888], [17.12,2.963],
  [17.082,1.07], [17.97,0.161], [20.188,0.155], [20.221,-4.354],
  [21.979,-4.343], [21.979,-4.453], [26.739,-4.454], [26.737,-4.342],
  [28.742,-4.343], [28.741,-4.994], [32.127,-4.994], [32.128,-4.343],
  [37.045,-4.342], [37.046,-4.993], [40.431,-4.994], [40.431,-4.341],
  [41.093,-4.342], [41.092,-6.647], [56.2,-6.647], [56.232,-2.493],
  [58.073,-2.453], [58.088,-0.005], [57.748,0.029], [57.764,-0.117],
  [56.21,-0.104], [56.185,3.292],
];

const nave = roof(rect(8.82,6.43,24.43,21.99),23.67,rect(8.94,13.98,24.34,14.15),32.83);
const shallowAisles = [
  roof(rect(8.84,2.82,24.36,8.42),21.0,rect(9.03,7.33,24.25,7.50),25.89),
  roof(rect(9.05,20.76,23.70,26.08),21.04,rect(9.16,21.22,23.54,21.40),25.78),
  roof(rect(9.44,25.08,16.76,28.98),19.80,rect(9.64,26.72,16.49,26.91),24.38),
];
const portico = roof(rect(3.88,9.81,10.05,18.28),20.80,rect(3.94,13.95,9.97,14.12),26.86);
const mainSquare = octagon(34.47,14.09,12.25,12.12,2.10);
const upperRoof = octagon(34.31,14.20,2.77,2.62,.76);
const central = roof(mainSquare,29.88,upperRoof,42.28);
const lantern = octagon(34.29,14.06,1.97,1.95,.58);
const lanternCrown = octagon(34.30,14.06,1.59,1.52,.46);
const crossingTower = [
  prism(lantern,z(40.60),z(45.44)),
  taper(lantern,lanternCrown,z(45.34),46.14),
  taper(lanternCrown,rect(33.84,13.61,34.75,14.52),z(46.04),48.19),
];
const sideArms = [
  roof(rect(27.29,-5.04,41.66,3.68),24.35,rect(34.49,-4.95,34.66,3.59),32.86),
  roof(rect(27.26,23.56,42.18,32.62),23.97,rect(34.39,23.64,34.56,32.50),32.85),
  roof(rect(39.16,23.91,52.92,32.57),22.10,rect(39.25,28.24,52.67,28.41),27.75),
];
const choir = [
  roof(rect(44.83,6.11,50.75,21.79),23.48,rect(45.01,14.06,50.13,14.24),32.80),
  roof(semicircle(49.65,14.23,4.74,4.48),23.19,rect(49.72,14.14,50.75,14.31),28.49),
  roof(octagon(51.38,28.45,3.63,4.00,2.25),21.83,rect(50.41,28.35,52.60,28.52),26.82),
];
const vestry = [
  roof([[41.02,-4.53],[46.9,-4.61],[48.17,-2.51],[48.22,2.74],[45.98,3.55],[40.8,3.56]],
    22.68,rect(44.11,-2.75,44.27,2.38),27.62),
  roof([[40.98,-6.74],[56.26,-6.74],[56.24,-2.54],[58.11,-2.47],[58.12,.07],[56.25,-.11],[56.23,3.31],[41.07,3.36]],
    19.40,rect(46.66,-2.36,53.95,-2.19),25.16),
  prism(rect(46.08,1.84,53.90,7.18),base,z(23.16)),
];
const towerFoot = rect(20.09,-4.51,28.91,4.38);
const shaft = rect(20.43,-4.11,28.42,3.90);
const belfry = rect(20.52,-3.98,28.30,3.82);
const roofFoot = regularRing(24.43,-.25,3.75,12,Math.PI/12);
const roofCrown = regularRing(24.44,-.23,2.25,12,Math.PI/12);
const bellTower = [
  prism(towerFoot,base,z(45.95)),
  taper(towerFoot,shaft,z(45.85),47.12),
  prism(shaft,z(47.02),z(52.62)),
  taper(shaft,belfry,z(52.53),53.38),
  prism(belfry,z(53.29),z(54.87)),
  taper(roofFoot,roofCrown,z(54.76),58.19),
  taper(roofCrown,rect(23.98,-.71,24.90,.21),z(58.10),topNap),
];
const towerRibs = [[21.05,-3.46],[27.77,-3.46],[21.05,3.29],[27.77,3.29]].map(([x,y]) =>
  taper(rect(x-.47,y-.47,x+.47,y+.47),rect(x-.45,y-.45,x+.46,y+.46),z(54.15),56.03));
const stairTower = roof(octagon(18.86,1.75,1.82,1.71,.69),29.31,rect(18.41,1.30,19.32,2.21),31.16);
const cuts = [
  niche([3.94,14.05],-90,2.10,z(14.33),z(20.39),.72),
  roundRecess([8.87,14.13],-90,1.62,z(28.58),.73),
  ...[-2.35,-.12,2.09].flatMap(y => [
    niche([20.41,y],-90,1.05,z(47.78),z(52.84),.62),
    niche([28.42,y],90,1.05,z(47.78),z(52.84),.62),
  ]),
  ...[21.99,24.43,26.88].flatMap(x => [
    niche([x,-4.08],0,.98,z(47.80),z(52.85),.60),
    niche([x,3.90],180,.98,z(47.80),z(52.85),.60),
  ]),
  niche([20.20,-.20],-90,1.22,z(28.10),z(45.49),.59),
  niche([24.56,-4.35],0,1.18,z(28.10),z(45.49),.61),
  ...[11.08,15.89].flatMap(x => [
    niche([x,6.43],0,1.16,z(25.92),z(29.08),.5),
    niche([x,21.99],180,1.16,z(25.92),z(29.08),.5),
  ]),
  niche([54.31,14.18],90,1.17,z(19.01),z(23.17),.54),
  ...[46.91,50.54,53.67].map(x => niche([x,-6.65],0,1.15,z(16.24),z(19.13),.44)),
];
const church = onFootprint([nave,...shallowAisles,portico,central,...crossingTower,...sideArms,...choir,...vestry,...bellTower,...towerRibs,stairTower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "broekhovense-kerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Broekhovense Kerk",
    "origin": [
      134271.807875,
      395599.315
    ],
    "xAxis": [
      0.9775985,
      0.2104782
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000282944"
    ],
    "description": "Broekhovense Kerk in Tilburg met massale vieringkap en lantaarn, vrij oprijzende klokkentoren, halfronde apsis en tweelaagse sacristie.",
    "realWorld": {
      "ahnGroundNapM": 13.876,
      "ahnTopNapM": 60.83,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 47.634
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000282944",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521033",
      "https://www.monumententilburg.nl/monumenten/broekhovense-kerk/",
      "https://www.bd.nl/tilburg/plan-voor-woningen-voor-jong-en-oud-in-tilburgse-kerk-een-vleugje-koningsoord-naar-broekhoven-halen~a047cbc2/"
    ]
  },
});
