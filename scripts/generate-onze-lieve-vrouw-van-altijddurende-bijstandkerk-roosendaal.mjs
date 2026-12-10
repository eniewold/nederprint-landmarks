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
    const angle = Math.PI / 2 + i * Math.PI / 18;
    return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
  });
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 2.333;
const topNap = 32.57;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [73.082,-1.262], [53.571,0.746], [52.838,2.189], [53.638,2.107],
  [53.972,5.346], [38.886,6.898], [38.683,4.943], [19.688,6.898],
  [19.573,5.784], [17.05,5.987], [16.596,1.368], [19.064,1.124],
  [18.926,-0.057], [18.621,-0.018], [18.328,-0.035], [18.006,-0.122],
  [17.754,-0.246], [17.519,-0.423], [17.305,-0.661], [17.15,-0.925],
  [17.052,-1.202], [17.008,-1.466], [17.011,-1.733], [17.056,-1.982],
  [17.128,-2.197], [17.284,-2.478], [17.502,-2.73], [17.768,-2.93],
  [17.933,-3.017], [18.096,-3.079], [18.044,-3.519], [17.625,-3.51],
  [17.142,-3.552], [16.767,-3.629], [16.367,-3.751], [16.015,-3.897],
  [15.617,-4.115], [15.33,-4.311], [14.983,-4.601], [14.672,-4.926],
  [14.437,-5.229], [14.216,-5.584], [14.032,-5.959], [13.888,-6.349],
  [13.778,-6.788], [13.72,-7.201], [13.705,-7.583], [13.722,-7.93],
  [13.783,-8.344], [13.886,-8.748], [14.002,-9.076], [14.148,-9.391],
  [14.301,-9.665], [14.538,-10.008], [14.76,-10.274], [15.031,-10.546],
  [15.243,-10.725], [15.555,-10.948], [15.886,-11.139], [16.232,-11.299],
  [16.56,-11.416], [16.862,-11.496], [17.24,-11.562], [17.224,-11.92],
  [16.895,-12.007], [16.646,-12.128], [16.424,-12.293], [16.204,-12.535],
  [16.084,-12.727], [15.99,-12.947], [15.936,-13.153], [15.909,-13.442],
  [15.941,-13.754], [16.021,-14.02], [16.149,-14.267], [16.334,-14.504],
  [16.543,-14.686], [16.802,-14.839], [17.076,-14.935], [17.363,-14.978],
  [17.292,-15.689], [10.511,-15.021], [9.362,-26.663], [24.187,-28.127],
  [25.015,-19.768], [33.874,-20.642], [33.691,-22.491], [42.347,-23.346],
  [42.53,-21.499], [46.608,-21.901], [46.345,-24.75], [46.356,-25.07],
  [46.383,-25.276], [46.447,-25.543], [46.513,-25.739], [46.694,-26.109],
  [46.873,-26.374], [47.102,-26.632], [47.403,-26.882], [47.735,-27.082],
  [48.032,-27.206], [48.407,-27.307], [48.75,-27.347], [49.093,-27.337],
  [49.478,-27.272], [49.826,-27.156], [50.155,-26.991], [50.455,-26.781],
  [50.69,-26.564], [50.948,-26.241], [51.151,-25.883], [51.293,-25.494],
  [51.363,-25.135], [51.826,-20.574], [68.014,-22.241], [68.161,-20.831],
  [71.689,-21.193], [71.789,-20.235], [72.388,-20.297], [72.684,-17.418],
  [74.005,-17.555], [74.906,-8.793], [73.586,-8.658], [73.873,-5.869],
  [73.327,-5.812], [73.412,-4.975], [72.71,-4.903],
];

const lean = .103;
const station = (x,y) => [x,y-lean*(x-39)];
const strip = (x,y,X,Y) => rect(x,y,X,Y).map(([p,q]) => station(p,q));
const nave = roof(strip(39.41,-15.99,74.98,-3.85),13.75,strip(39.49,-9.94,74.85,-9.76),19.46);
const aisles = [
  roof(strip(39.62,-20.47,73.73,-14.77),9.25,strip(39.73,-15.20,73.61,-15.04),11.42),
  roof(strip(39.57,-5.24,73.20,2.27),9.43,strip(39.72,-4.70,73.04,-4.53),11.43),
  prism([[53.25,-3.0],[73.15,-3.14],[73.15,-1.23],[53.59,.77]],base,z(6.1)),
  prism([[51.55,-22.29],[68.08,-22.33],[68.27,-18.96],[51.41,-18.87]],base,z(6.13)),
];
const crossing = [
  roof(octagon(38.91,-9.88,5.81,5.17,1.86),21.39,rect(38.68,-10.07,39.17,-9.57),24.71),
  roof([[32.89,-17.07],[33.31,-13.21],[43.03,-12.97],[43.33,-18.53],[37.99,-19.05]],
    14.29,rect(38.40,-18.32,38.56,-13.29),19.47),
  roof([[34.92,-6.14],[44.87,-6.48],[45.32,-1.78],[39.34,-.99],[35.5,-1.51]],
    14.32,rect(39.23,-5.98,39.40,-1.74),19.47),
];
const choir = [
  roof([[17.55,-11.70],[35.79,-13.74],[36.47,-5.08],[35.63,-3.63],[17.65,-3.42]],
    14.17,rect(18.07,-7.72,35.68,-7.54),19.42),
  roof(semicircle(18.19,-7.57,4.53,4.16),14.08,rect(17.45,-7.64,18.13,-7.47),17.71),
  roof(semicircle(18.23,-1.55,1.26,1.72),8.02,rect(17.60,-1.72,18.17,-1.43),10.44),
  roof(semicircle(17.62,-13.42,1.78,1.73),8.04,rect(17.11,-13.54,17.56,-13.30),10.48),
];
const connectedVolumes = [
  roof([[16.54,1.0],[29.88,.18],[30.35,6.98],[16.65,6.04]],13.24,
    [[17.86,3.70],[29.71,2.96],[29.72,3.15],[17.88,3.88]],17.19),
  roof([[17.95,-3.30],[31.57,-4.94],[31.79,3.00],[17.25,4.03]],9.57,
    [[18.18,-.21],[31.41,-1.22],[31.41,-1.06],[18.18,-.05]],12.65),
  roof([[29.62,1.61],[46.81,.70],[47.34,6.48],[30.09,6.58]],10.04,
    [[29.85,4.52],[46.92,3.22],[46.94,3.42],[29.86,4.71]],11.78),
  roof([[38.62,4.14],[46.07,3.49],[46.66,6.45],[38.83,6.97]],13.69,
    rect(39.01,5.58,45.68,5.74),15.73),
  roof([[43.29,-3.24],[52.65,-2.61],[53.89,2.31],[49.81,5.96],[45.44,4.08]],
    9.21,rect(46.35,-.28,52.44,-.11),11.40),
  prism([[46.43,.57],[53.53,-.01],[54.08,5.34],[46.86,6.09]],base,z(7.54)),
  prism([[9.30,-26.74],[18.75,-27.72],[20.33,-15.38],[10.49,-14.93]],base,z(6.28)),
  roof([[18.48,-27.97],[24.23,-28.19],[25.13,-19.66],[19.65,-17.65]],9.17,
    [[21.41,-27.80],[22.20,-18.70],[22.37,-18.72],[21.60,-27.83]],11.84),
  roof([[17.48,-16.91],[34.29,-21.03],[34.54,-13.92],[17.47,-11.60]],9.14,
    [[18.25,-14.41],[33.44,-16.47],[33.45,-16.30],[18.25,-14.24]],11.40),
  roof([[33.76,-22.58],[42.43,-23.37],[43.58,-16.74],[34.2,-16.72]],5.71,
    rect(34.85,-19.37,42.44,-19.18),9.77),
  roof([[42.30,-21.57],[56.91,-22.35],[57.38,-17.89],[42.51,-15.82]],8.89,
    [[42.55,-17.75],[56.94,-19.41],[56.96,-19.23],[42.57,-17.58]],11.33),
  roof([[46.31,-24.99],[46.41,-26.33],[47.77,-27.41],[50.18,-27.16],[51.41,-25.69],[52.06,-17.12],[46.98,-16.73]],
    9.33,[[48.58,-24.77],[49.29,-17.2],[49.47,-17.21],[48.76,-24.78]],11.54),
];
const drum = octagon(38.93,-9.86,4.91,4.76,1.45);
const domeBase = octagon(38.93,-9.86,4.25,4.14,1.22);
const domeShoulder = octagon(38.94,-9.85,2.44,2.36,.74);
const dome = [
  prism(drum,z(17.08),z(24.88)),
  taper(drum,domeBase,z(24.79),25.58),
  taper(domeBase,domeShoulder,z(25.49),29.25),
  taper(domeShoulder,rect(38.53,-10.29,39.44,-9.38),z(29.16),topNap),
];
const northFront = [[73.64,-17.63],[74.17,-17.69],[75.01,-8.73],[74.03,-8.67]];
const facade = roof([...northFront, [70.71,-8.43],[69.85,-17.24]],15.05,
  [[70.22,-12.97],[74.52,-13.38],[74.54,-13.2],[70.24,-12.80]],20.33);
const towers = [[71.08,-18.21,32.37],[72.16,-7.79,32.27]].flatMap(([x,y,top]) => {
  const lower = rect(x-1.94,y-1.94,x+1.94,y+1.94);
  const mid = rect(x-1.60,y-1.61,x+1.60,y+1.61);
  const upper = octagon(x,y,1.38,1.39,.42);
  return [
    prism(lower,base,z(20.20)),
    taper(lower,mid,z(20.13),21.10),
    prism(mid,z(21.03),z(24.58)),
    taper(mid,upper,z(24.50),25.28),
    taper(upper,rect(x-.45,y-.45,x+.46,y+.46),z(25.19),top),
  ];
});
const cuts = [
  niche([74.49,-13.21],84,2.40,z(2.98),z(8.43),.78),
  roundRecess([74.46,-13.24],84,1.26,z(14.46),.59),
  ...[-15.17,-14.21,-13.21,-12.21,-11.22].map(y =>
    niche([74.46+.103*(y+13.24),y],84,.61,z(10.27),z(11.98),.50)),
  ...[[71.08,-18.21],[72.16,-7.79]].flatMap(([x,y]) => [
    niche([x+1.94,y],90,1.10,z(15.03),z(18.97),.52),
    niche([x+1.60,y],90,1.03,z(21.58),z(24.37),.50),
    niche([x,y-1.59],0,.93,z(21.58),z(24.37),.50),
    niche([x,y+1.59],180,.93,z(21.58),z(24.37),.50),
  ]),
  ...[47.5,53.01,59.37,64.68].flatMap(x => [
    niche(station(x,-15.99),-6,1.10,z(11.54),z(13.45),.60),
    niche(station(x,-3.85),174,1.10,z(11.54),z(13.45),.60),
  ]),
  ...[[38.93,-5.10,180],[38.93,-14.61,0],[43.82,-9.86,90],[34.03,-9.86,-90]].map(([x,y,angle]) =>
    roundRecess([x,y],angle,.73,z(23.15),.53)),
  niche([13.73,-7.55],-90,1.12,z(10.32),z(13.28),.48),
];
const church = onFootprint([nave,...aisles,...crossing,...choir,...connectedVolumes,...dome,facade,...towers],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "onze-lieve-vrouw-van-altijddurende-bijstandkerk-roosendaal",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Onze-Lieve-Vrouw van Altijddurende Bijstandkerk",
    "origin": [
      90015.037,
      394230.22225
    ],
    "xAxis": [
      0.3312993,
      0.9435257
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1674100000956136"
    ],
    "description": "Onze-Lieve-Vrouw van Altijddurende Bijstandkerk aan de Kade in Roosendaal met twee fronttorens, octogonale vieringtoren, halfrond koor en het verbonden achterliggende bouwvolume.",
    "realWorld": {
      "ahnGroundNapM": 2.333,
      "ahnTopNapM": 31.47,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 30.237
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100000956136",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/517267",
      "https://www.openmonumentendag.nl/monument/o-l-vrouwekerk/",
      "https://www.inroosendaal.nl/locaties/onze-lieve-vrouwekerk",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/vieringtoren-van-de-onze-lieve-vrouw-van-altijddurende-bijstandkerk/",
      "https://www.internetbode.nl/roosendaal/agenda/2024/10/19/lezing-paterskerk-150-jaar-427996"
    ]
  },
});
