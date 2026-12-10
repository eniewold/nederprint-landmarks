import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  const roof = loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1));
  return union([prism(plan, base, eaves + 0.02), roof]);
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

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 9.214;
const topNap = 59.35;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [9.922,3], [10.217,-3.519], [8.497,-3.569], [7.65,-2.769],
  [7.362,-3.096], [8.177,-3.894], [8.344,-7.312], [4.908,-7.453],
  [4.94,-8.007], [4.38,-8.021], [4.396,-9.112], [4.103,-9.149],
  [4.287,-14.181], [4.618,-14.165], [4.656,-15.259], [5.207,-15.249],
  [5.213,-15.791], [8.64,-15.652], [8.739,-19.091], [7.937,-19.96],
  [8.258,-20.26], [14.878,-20.078], [14.856,-19.573], [18.366,-19.431],
  [18.402,-20.336], [19.188,-20.304], [19.159,-19.582], [22.867,-19.431],
  [22.902,-20.307], [23.714,-20.274], [23.683,-19.473], [27.411,-19.323],
  [27.452,-20.342], [28.141,-20.315], [28.101,-19.324], [32.246,-19.327],
  [32.117,-20.035], [32.753,-20.058], [32.759,-20.566], [31.803,-20.988],
  [32.064,-21.48], [33.022,-20.983], [34.599,-21.679], [34.269,-22.326],
  [34.845,-22.601], [35.311,-21.704], [37.316,-21.78], [37.698,-22.454],
  [38.065,-22.164], [37.805,-21.621], [39.044,-21.108], [40.18,-21.353],
  [40.354,-20.75], [39.68,-20.42], [39.662,-20.19], [40.282,-19.959],
  [40.309,-19.223], [41.476,-19.293], [41.421,-21.451], [40.623,-21.752],
  [40.876,-22.447], [42.105,-22.24], [43.086,-23.191], [42.858,-24.531],
  [42.349,-25.248], [42.791,-25.672], [43.513,-24.733], [47.678,-24.839],
  [48.566,-25.558], [49.093,-25.095], [48.136,-24.144], [48.169,-23.281],
  [49.565,-21.935], [50.366,-22.297], [50.666,-21.722], [49.52,-21.094],
  [49.684,-19.423], [51.377,-17.63], [49.73,-16.12], [49.918,-15.823],
  [49.821,-15.693], [51.145,-14.266], [52.172,-14.687], [52.424,-14.062],
  [51.374,-13.588], [51.383,-11.963], [51.597,-11.665], [51.616,-11.158],
  [51.269,-10.915], [51.293,-8.908], [52.355,-8.364], [52.146,-7.823],
  [51.01,-8.289], [49.714,-6.893], [49.847,-6.744], [49.626,-6.532],
  [50.88,-4.927], [49.41,-3.449], [49.33,-1.514], [50.341,-0.967],
  [50.13,-0.503], [49.123,-0.898], [47.846,0.295], [47.877,1.87],
  [48.722,2.676], [48.336,3.25], [47.362,2.347], [43.189,2.249],
  [42.53,2.986], [41.874,2.426], [42.508,1.716], [42.495,-0.013],
  [41.396,-0.861], [40.571,-0.474], [40.262,-1.251], [41.188,-1.667],
  [41.193,-3.572], [40.101,-3.557], [40.039,-2.487], [39.422,-2.667],
  [39.357,-2.359], [40.211,-1.96], [39.899,-1.439], [38.919,-1.836],
  [37.716,-1.332], [38.027,-0.481], [37.456,-0.154], [36.992,-1],
  [34.827,-1.096], [34.382,-0.063], [33.837,-0.348], [34.136,-1.222],
  [33.018,-1.918], [31.866,-1.417], [31.565,-2.016], [32.41,-2.48],
  [32.402,-2.749], [31.827,-2.772], [31.856,-3.454], [27.956,-3.611],
  [27.91,-2.454], [27.061,-2.488], [27.098,-3.422], [23.401,-3.571],
  [23.361,-2.589], [22.62,-2.618], [22.652,-3.431], [18.974,-3.578],
  [18.934,-2.549], [18.147,-2.582], [18.18,-3.421], [14.211,-3.58],
  [14.17,-2.553], [13.81,-2.566], [13.735,-0.727], [15.639,-0.65],
  [15.481,3.25],
];

const nave = roofed(rect(11.37,-15.73,37.04,-6.61),z(22.27),rect(11.47,-11.38,36.98,-11.22),z(29.59));
const aisles = [
  roofed(rect(8.13,-20.4,32.98,-14.78),z(15.43),rect(8.28,-15.02,32.85,-14.86),z(18.86)),
  roofed(rect(8.17,-7.96,32.94,-2.36),z(15.67),rect(8.28,-7.24,32.86,-7.08),z(18.85)),
];
const southTransept = roofed([[31.97,-10.78],[41.45,-10.78],[41.47,-19.47],[38.5,-21.65],[34.44,-21.77],[32.17,-20.37]],
  z(22.66),rect(36.56,-18.95,36.71,-10.69),z(29.85));
const northTransept = roofed([[31.87,-11.12],[41.08,-11.12],[41.14,-3.69],[38.16,-1.62],[34.85,-1.02],[32.25,-2.73]],
  z(22.03),rect(36.49,-10.99,36.64,-3.42),z(29.61));
const choir = roofed([[38.2,-16.31],[46.81,-16.31],[49.61,-14.69],[51.43,-12.07],[51.42,-9.6],[49.3,-7.19],[46.88,-5.27],[38.2,-5.27]],
  z(21.28),rect(38.33,-10.64,47.48,-10.49),z(29.56));
const chapels = [
  roofed(octagon(45.46,-20.56,4.52,4.4,1.3),z(14.55),rect(43.1,-19.76,47.4,-19.61),z(19.2)),
  roofed(octagon(45.79,-.08,4.28,3.38,1.36),z(14.5),rect(43.24,-1.29,47.56,-1.14),z(19.3)),
  roofed(rect(41.07,-17.91,51.57,-13.1),z(15.64),rect(41.17,-16.0,50.57,-15.87),z(19.58)),
  roofed(rect(41.09,-7.69,50.84,-3.11),z(15.56),rect(41.2,-5.07,50.54,-4.94),z(19.28)),
  roofed(rect(49.18,-15.36,52.46,-8.22),z(12.54),rect(49.37,-11.91,51.87,-11.76),z(16.72)),
  roofed(rect(9.77,-3.7,15.72,3.33),z(12.05),rect(11.05,-3.57,11.19,3.22),z(14.61)),
];
const towerBase = rect(4.05,-15.81,13.43,-7.22);
const belfry = rect(4.87,-15.19,12.58,-7.84);
const roofFoot = octagon(8.43,-11.74,3.37,3.23,1.08);
const shoulder = octagon(8.26,-11.76,1.62,1.58,.53);
const westTower = union([
  prism(towerBase,base,z(25.21)),
  loft(towerBase,belfry,z(25.13),z(27.29)),
  prism(belfry,z(27.2),z(40.43)),
  loft(belfry,roofFoot,z(40.32),z(41.28)),
  loft(roofFoot,shoulder,z(41.2),z(48.15)),
  loft(shoulder,rect(7.7,-12.24,8.62,-11.32),z(48.07),z(topNap)),
]);
const lantern = octagon(36.48,-10.65,1.15,1.15,.42);
const thin = octagon(36.48,-10.65,.91,.91,.34);
const dakruiter = union([
  prism(lantern,z(26.99),z(31.67)),
  loft(lantern,thin,z(31.58),z(32.38)),
  prism(thin,z(32.3),z(34.85)),
  loft(thin,rect(36.02,-11.11,36.94,-10.19),z(34.77),z(39.9)),
]);
const cuts = [
  niche([4.21,-11.68],-90,2.38,z(9.61),z(18.28),.75),
  niche([4.27,-11.68],-90,1.81,z(20.21),z(24.67),.65),
  ...[-13.53,-9.96].flatMap(y=>[
    niche([4.87,y],-90,1.35,z(33.18),z(39.08),.56),
    niche([12.58,y],90,1.35,z(33.18),z(39.08),.56),
  ]),
  ...[7.06,10.36].flatMap(x=>[
    niche([x,-15.19],0,1.3,z(33.15),z(39.07),.57),
    niche([x,-7.84],180,1.3,z(33.15),z(39.07),.57),
  ]),
  ...[16.1,20.87,25.39,29.9].flatMap(x=>[
    niche([x,-19.53],0,1.31,z(10.73),z(15.12),.59),
    niche([x,-3.52],180,1.31,z(10.73),z(15.12),.59),
    niche([x,-15.73],0,1.43,z(19.45),z(22.17),.47),
    niche([x,-6.61],180,1.43,z(19.45),z(22.17),.47),
  ]),
  niche([36.3,-21.77],0,2.2,z(12.79),z(23.01),.81),
  niche([36.29,-1.06],180,2.2,z(12.79),z(22.05),.81),
  niche([51.32,-10.72],90,1.34,z(17.72),z(24.48),.75),
  niche([36.48,-11.56],0,.91,z(32.44),z(34.43),.34),
  niche([36.48,-9.74],180,.91,z(32.44),z(34.43),.34),
];
const church = onFootprint([nave,...aisles,southTransept,northTransept,choir,...chapels,westTower,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-willibrorduskerk-heeswijk-dinther",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Willibrorduskerk",
    "origin": [
      160548.132375,
      406981.413
    ],
    "xAxis": [
      0.289394,
      0.9572101
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1721100000003722"
    ],
    "description": "Neogotische Sint-Willibrorduskerk in Heeswijk met westtoren, hoge vieringsspits, dwarsschip en kapellen rond het koor.",
    "realWorld": {
      "ahnGroundNapM": 9.214,
      "ahnTopNapM": 58.74,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 50.136
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000003722",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21277",
      "https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0079.php",
      "https://www.bd.nl/uden-veghel-e-o/liever-een-biertje-dan-een-hostie-toekomst-kerk-heeswijk-boeit-niet-iedereen~a13381c5/",
      "https://www.shaak.eu/onze-projecten/heeswijk/"
    ]
  },
});
