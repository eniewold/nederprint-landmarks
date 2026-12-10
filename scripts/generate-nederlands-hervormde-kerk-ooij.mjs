import { circle, hull, prism, rect, ring3, spire, union, writeLandmark } from "./efteling-kit.mjs";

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

const slug = "nederlands-hervormde-kerk-ooij";
const origin = [192224.52775,430155.703];
const groundHeight = 12.206;
const footprint = [
  [1.075,12.169],
  [0.432,12.217],
  [0,6.461],
  [5.55,6.045],
  [5.632,1.464],
  [20.059,0.638],
  [20.037,0.188],
  [24.083,0],
  [24.292,4.445],
  [27.487,4.295],
  [30.078,6.177],
  [30.26,10.071],
  [27.857,12.187],
  [24.661,12.336],
  [24.862,16.631],
  [20.815,16.82],
  [20.794,16.372],
  [6.549,16.787],
  [6.536,16.537],
  [1.127,16.547],
];

const parish = roofed([[5.35,1.47],[20.5,.57],[21.43,16.79],[6.30,16.69]],
  z(20.99),[[5.88,8.42],[19.08,8.42]],z(26.27));
const rearHalf=roofed([[1.1,11.2],[15.11,11.29],[20.88,16.78],[1.13,16.6]],
  z(19.45),[[5.92,11.31],[15.34,11.43]],z(26.28));
const chapel=roofed([[20.35,4.19],[27.49,4.29],[30.08,6.17],[30.27,10.09],
  [27.84,12.22],[20.38,12.34]],z(18.59),[[21.27,8.39],[27.39,8.46]],z(22.15));
const sideCaps=[
  roofed(rect(20.04,.02,24.31,4.48),z(16.88),[[20.88,2.25],[23.36,2.13]],z(18.36)),
  roofed(rect(20.68,12.15,24.9,16.82),z(16.92),[[21.09,14.21],[24.46,14.28]],z(18.43)),
];
const towerAt=[3.00,9.21];
const shaft=[[0.06,6.47],[5.98,6.06],[6.19,11.91],[.44,12.24]];
const upper=[[.18,6.61],[5.85,6.17],[6.08,11.77],[.54,12.06]];
const neck=circle(towerAt,2.87,8,Math.PI/8);
const knee=circle(towerAt,1.63,8,Math.PI/8);
const tower=union([
  prism(shaft,base,z(18.78)),loft(shaft,upper,z(18.71),z(19.56)),
  prism(upper,z(19.54),z(30.56)),loft(upper,neck,z(30.51),z(31.79)),
  loft(neck,knee,z(31.79),z(34.15)),spire(towerAt,1.63,z(34.14),z(38.38)),
]);
const cuts=[
  niche([.25,8.78],-90,1.32,.56,3.72,.49),
  niche([.25,8.84],-90,.97,z(21.30),z(23.75),.43),
  niche([29.99,8.2],90,1.27,z(14.62),z(17.89),.55),
  niche([27.05,4.30],0,1.08,z(14.51),z(17.76),.45),
  niche([27.23,12.19],180,1.08,z(14.51),z(17.76),.45),
];
for(const x of [7.28,10.24,13.40,16.45,19.01]){
  cuts.push(niche([x,1.38-.056*(x-7.28)],-3,.98,1.19,3.16,.58));
  cuts.push(niche([x,1.38-.056*(x-7.28)],-3,.98,4.24,6.25,.55));
}
for(const [x,y,a] of [[.35,9.29,-86],[5.95,9.02,94],[3.04,6.37,-4],[3.25,11.91,176]]){
  const t=a*Math.PI/180;
  for(const d of [-.78,.78]) cuts.push(niche([x+d*Math.cos(t),y+d*Math.sin(t)],a,.99,z(25.83),z(29.92),.51));
}
const mass=union([prism(footprint,base,1.02),parish,rearHalf,chapel,...sideCaps])
  .intersect(prism(footprint,base,z(28)));
const church=union([mass,tower]).subtract(union(cuts)).simplify(.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Voormalige Hervormde kerk Ooij", origin, xAxis: [1,0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0282100000008350"],
  description: "Middeleeuwse westtoren, tot pastorie verbouwd schip en het lage oostelijke zaalkerkje met driezijdige sluiting.",
  realWorld: { estimatedSpireNapM: 38.38 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/35819",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/35820",
    "https://www.dbnl.org/tekst/schu211rijk01_01/schu211rijk01_01_0013.php",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0282100000008350",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
