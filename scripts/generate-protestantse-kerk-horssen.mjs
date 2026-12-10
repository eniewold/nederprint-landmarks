import { box, circle, hull, prism, ring3, spire, union, writeLandmark } from "./efteling-kit.mjs";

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

const slug = "protestantse-kerk-horssen";
const origin = [170085.696375,429999.25525];
const groundHeight = 7.231;
const footprint = [
  [1.743,-3.734],
  [7.204,-3.733],
  [9.193,-5.452],
  [21.277,-5.447],
  [21.274,2.395],
  [9.387,2.39],
  [7.451,0.815],
  [1.741,0.813],
];

const hall = roofed([[7.17,-3.73],[9.18,-5.45],[21.29,-5.46],[21.28,2.40],
    [9.37,2.38],[7.43,.82]], z(14.00), [[9.52,-1.53],[21.28,-1.54]], z(18.16));
const portico=box(1.69,-3.78,base,7.49,.86,z(11.48));
const finialAt=[20.09,-1.65];
const shaft=circle(finialAt,.69,6,Math.PI/6);
const cap=circle(finialAt,.75,6,Math.PI/6);
const pin=circle(finialAt,.50,6,Math.PI/6);
const turret=union([
  prism(shaft,z(16.6),z(20.24)),
  loft(shaft,cap,z(20.20),z(20.59)),
  loft(cap,pin,z(20.59),z(21.1)),
  spire(finialAt,.50,z(21.09),z(22.85),6,Math.PI/6),
]);
const cuts=[niche([1.74,-1.49],-90,1.23,0.59,3.22,.47), niche([21.28,-1.53],90,1.65,.58,4.14,.58)];
for (const x of [12.43,17.35]) {
  cuts.push(niche([x,-5.44],0,1.12,2.23,6.17,.41));
  cuts.push(niche([x,2.38],180,1.12,2.23,6.17,.41));
}
const church=union([
  union([prism(footprint,base,.86),hall,portico]).intersect(prism(footprint,base,z(19))),
  turret,
]).subtract(union(cuts)).simplify(.001);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Protestantse Kerk Horssen", origin, xAxis: [0.423,0.906], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0225100000001766"],
  description: "Protestants zaalkerkje met driezijdige sluiting, lage aanbouw en zeskantige dakruiter.",
  realWorld: { estimatedSpireNapM: 22.85 },
  sources: [
    "https://www.pkn-bergharen-horssen.nl/media",
    "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/22633",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000001766",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
