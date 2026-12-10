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

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 28.557;
const topNap = 51.06;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [43.467,-2.505], [41.231,-2.373], [40.937,-1.206], [41.394,-0.749],
  [40.991,-0.347], [42.227,0.889], [42.474,0.643], [42.856,1.025],
  [42.496,1.386], [42.86,2.38], [43.308,2.38], [43.308,2.948],
  [42.791,2.949], [42.201,4.335], [42.746,4.569], [42.317,4.998],
  [41.985,4.857], [41.183,5.658], [41.361,6.143], [41.157,6.218],
  [41.156,7.718], [43.489,7.719], [43.486,12.945], [35.035,12.939],
  [35.035,13.226], [32.703,13.224], [32.702,14.241], [29.501,14.238],
  [29.501,13.212], [27.075,13.21], [27.076,11.979], [23.236,11.976],
  [23.24,8.529], [12.614,8.52], [12.614,10.243], [9.587,10.271],
  [9.576,8.084], [9.124,8.092], [9.135,8.774], [8.575,8.774],
  [8.565,8.095], [4.497,8.119], [4.47,4.955], [4.259,4.923],
  [4.225,0.095], [6.428,0.087], [6.441,-1.314], [7.101,-1.999],
  [8.492,-2.004], [8.489,-3.786], [9.061,-3.784], [9.059,-3.107],
  [9.582,-3.111], [9.579,-5.305], [12.676,-5.336], [12.682,-3.779],
  [27.076,-3.837], [27.06,-7.893], [29.574,-7.902], [29.571,-9.02],
  [32.647,-9.033], [32.651,-7.907], [35.149,-7.888], [35.134,-7.707],
  [43.489,-7.67],
];

const nave = roof(rect(8.35,-3.89,39.30,8.69),34.93,rect(8.43,2.35,39.20,2.53),42.74);
const west = [
  roof(rect(4.44,4.08,9.10,8.18),31.88,rect(6.26,4.35,6.42,8.08),34.99),
  roof(rect(6.40,-2.05,9.03,1.54),32.80,rect(7.46,-1.92,7.63,1.45),37.85),
  roof(rect(9.56,8.42,12.67,10.32),31.48,rect(9.79,8.45,12.53,8.62),33.15),
  roof(rect(9.55,-5.37,27.23,-3.56),31.50,rect(9.79,-3.72,27.17,-3.56),33.06),
];
const arms = [
  roof(rect(26.77,2.16,35.42,14.31),33.88,rect(31.06,2.23,31.23,14.22),41.02),
  roof(rect(26.92,-7.98,35.46,2.74),34.03,rect(31.05,-7.93,31.22,2.68),40.94),
  prism(rect(29.48,-9.12,32.74,-7.39),base,z(31.32)),
  prism(rect(23.13,8.30,27.15,12.05),base,z(31.35)),
];
const chancel = roof([[37.81,-2.06],[40.35,-1.79],[42.69,.55],[43.32,2.44],[42.35,4.49],[41.18,5.86],[39.14,6.98],[37.78,6.79]],
  34.35,rect(38.08,2.42,39.85,2.59),39.65);
const vestries = [
  roof(rect(34.85,6.67,43.58,13.05),32.31,rect(35.03,10.14,43.48,10.30),35.77),
  roof(rect(34.59,-7.76,43.56,-2.17),31.46,rect(34.77,-5.24,43.48,-5.07),35.73),
];
const towerFoot = rect(4.19,.04,9.67,5.12);
const towerShaft = rect(4.31,.17,9.35,4.97);
const belfry = rect(4.46,.31,9.22,4.83);
const spire = octagon(6.79,2.59,1.74,1.75,.57);
const tower = [
  prism(towerFoot,base,z(37.51)),
  taper(towerFoot,towerShaft,z(37.42),38.08),
  prism(towerShaft,z(38.0),z(44.90)),
  taper(towerShaft,belfry,z(44.83),45.82),
  prism(belfry,z(45.75),z(46.43)),
  taper(spire,rect(6.31,2.12,7.22,3.03),z(46.35),topNap),
];
const finial = taper(octagon(38.63,2.47,.67,.67,.21),rect(38.17,2.01,39.08,2.92),z(35.9),45.43);
const cuts = [
  niche([4.24,2.56],-90,1.53,z(29.21),z(33.30),.62),
  niche([4.29,2.57],-90,1.13,z(34.18),z(37.43),.53),
  niche([4.32,2.57],-90,1.07,z(38.23),z(41.41),.51),
  ...[1.66,3.43].map(y => niche([4.31,y],-90,.85,z(42.08),z(44.78),.54)),
  ...[5.94,7.64].flatMap(x => [
    niche([x,.17],0,.84,z(42.08),z(44.78),.54),
    niche([x,4.97],180,.84,z(42.08),z(44.78),.54),
  ]),
  ...[14.12,19.01,23.96].flatMap(x => [
    niche([x,-3.82],0,1.32,z(31.15),z(34.63),.56),
    niche([x,8.52],180,1.31,z(31.15),z(34.62),.56),
  ]),
  niche([31.12,14.24],180,1.39,z(34.00),z(38.04),.64),
  niche([31.13,-7.90],0,1.40,z(34.00),z(38.03),.65),
  niche([42.85,2.66],90,1.07,z(33.68),z(37.94),.50),
];
const church = onFootprint([nave,...west,...arms,chancel,...vestries,...tower,finial],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-johannes-onthoofdingkerk-soerendonk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Johannes Onthoofdingkerk",
    "origin": [
      168010.72675,
      368137.90025
    ],
    "xAxis": [
      0.874788,
      0.4845059
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1706100000063450"
    ],
    "description": "Sint-Johannes Onthoofdingkerk in Soerendonk met westtoren, lang schip, dwarsschip, veelhoekig koor en lage aanbouwen aan weerszijden van het koor.",
    "realWorld": {
      "ahnGroundNapM": 28.557,
      "ahnTopNapM": 47.94,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 22.503
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1706100000063450",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/424832",
      "https://www.openmonumentendagcranendonck.nl/rijksmonumenten/gebouwen-rijksmonument/r-k-kerk-h-johannes-de-doper-soerendonk",
      "https://www.bhic.nl/ontdekken/verhalen/de-johannes-onthoofdingkerk-in-soerendonk",
      "https://heemkundekringcranendonck.nl/wp-content/uploads/2021/01/Kerk-st-Johannes-Onthoofding-Soerendonk-def.pdf"
    ]
  },
});
