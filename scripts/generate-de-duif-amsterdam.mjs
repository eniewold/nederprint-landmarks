import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.448;
const topNap = 28.27;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-24.548,10.449], [-24.556,8.75], [-24.217,8.749], [-24.216,6.19],
  [-24.757,6.189], [-24.755,3.36], [-24.215,3.36], [-24.214,-1.231],
  [-24.754,-1.229], [-24.752,-4.059], [-24.214,-4.059], [-24.212,-6.619],
  [-24.554,-6.62], [-24.552,-7.998], [-24.213,-7.999], [-24.211,-8.239],
  [0.191,-7.896], [0.322,-10.562], [3.925,-10.62], [5.037,-9.801],
  [8.932,-9.868], [9.747,-10.713], [10.978,-10.732], [10.875,-14.603],
  [21.642,-14.67], [21.452,-3.778], [21.552,-3.779], [21.522,6.239],
  [21.413,6.239], [21.418,10.449],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function wallProfile(profile, from, to) {
  return prism(profile.map(([v, nap]) => [v, z(nap)]), from, to).rotate([90,0,90]);
}

function niche([x,y], direction, width, lo, hi, depth, outside = 0.83, square = false) {
  const half = width / 2;
  if (square) {
    // De bovenzijde loopt terug naar binnen om steunvrij te blijven.
    const corners = [-depth,outside].flatMap(d => [
      [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
    ]);
    return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
  }
  const shoulder = z(hi) - 1.15 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, outside).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-24.28,-4.04,21.64,6.63),22.18,rect(-24.18,1.08,21.64,1.28),26.46);
const transept = [
  roof([[-7.63,-5.22],[-4.43,-8.70],[5.87,-8.66],[7.87,-5.21],
    [7.94,7.10],[4.98,10.50],[-4.84,10.52],[-7.69,7.10]],22.18,
    [[1.14,-5.42],[1.35,-5.42],[2.10,7.52],[1.87,7.52]],27.71),
  roof(rect(-2.87,-2.05,6.26,4.31),22.35,rect(1.42,.97,2.56,1.29),27.93),
];
const aisles = [
  roof(rect(-24.80,5.65,11.97,10.55),14.98,rect(-24.60,6.15,11.88,6.36),17.02),
  roof([[-24.82,-8.30],[.17,-8.11],[.65,-8.83],[12.25,-8.01],[12.26,-3.48],[-24.82,-3.48]],
    14.75,rect(-24.65,-4.06,11.89,-3.85),17.0),
  roof(rect(10.31,6.23,21.62,10.55),10.75,rect(10.4,6.46,21.43,6.64),12.90),
];
const annexes = [
  prism(rect(.17,-10.93,12.25,-7.12),base,z(4.22)),
  roof(rect(9.37,-14.82,21.71,-3.56),8.04,rect(11.2,-9.31,20.06,-9.08),9.28),
  roof(rect(19.11,6.47,21.63,9.98),10.83,rect(20.24,7.3,20.48,9.04),12.33),
];
const gable = [
  prism(rect(-24.57,.79,-23.67,1.69),z(26.65),z(topNap)),
  wallProfile([[-8.26,.15],[10.49,.15],[10.49,14.88],[-8.26,14.88]],-24.79,-22.28),
  wallProfile([[-4.98,14.33],[8.02,14.33],[6.58,15.18],[5.98,17.92],[5.98,23.25],[5.50,23.25],
    [1.32,27.50],[-3.73,23.41],[-4.00,23.40],[-4.01,17.95],[-4.54,15.15]],-24.78,-22.95),
  wallProfile([[-3.83,21.45],[5.85,21.45],[5.85,23.61],[1.27,26.98],[-3.83,23.62]],-24.81,-23.99),
  wallProfile([[-8.27,13.55],[10.47,13.55],[10.47,14.88],[-8.27,14.88]],-24.82,-22.78),
  ...[-4.02,-1.58,3.70,5.84].map(y=>prism(rect(-24.81,y-.30,-23.98,y+.30),base,z(13.74))),
  ...[-3.69,-2.59,4.78,5.69].map(y=>prism(rect(-24.75,y-.20,-23.96,y+.20),z(14.55),z(23.05))),
];
const recesses = [
  niche([-24.48,1.19],-90,2.65,1.1,7.44,.69),
  niche([-24.51,1.19],-90,2.65,8.01,10.89,.61),
  niche([-24.51,1.19],-90,3.31,16.08,23.14,.91),
  ...[-6.62,8.38].flatMap(y=>[
    niche([-24.56,y],-90,1.46,1.29,4.88,.75),
    niche([-24.55,y],-90,1.66,6.44,11.62,.76),
  ]),
  ...[-18,-13,-8].flatMap(x=>[
    niche([x,-8.15],0,1.85,8.42,13.83,.51),
    niche([x,10.44],180,1.9,8.42,13.83,.58),
  ]),
  niche([1.13,10.45],180,2.15,16.93,21.45,.64),
  niche([2.07,-8.53],0,2.06,17.20,21.36,.63),
  ...[-12,-8.95,-5.95].map(y=>niche([21.38,y],90,.91,2.99,6.52,.7,.8,true)),
];
const church = finish([nave,...transept,...aisles,...annexes,...gable],recesses);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "de-duif-amsterdam",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "De Duif",
    origin: [121593.019,486044.979],
    xAxis: [0.2773808,-0.96076006],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012171729"],
    description: "De Duif aan de Prinsengracht met een neoclassicistische gevel, brede kruiskap, zijbeuken en lage achterbouw aan de Utrechtsedwarsstraat.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 27.966,
      estimatedTopNapM: topNap,
      modelHeightM: 27.822,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171729",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/4658",
      "https://stadsherstel.nl/monumenten/de-duif/",
      "https://www.archivolt.eu/files/projects/018/amsterdam-de-duif-a4_w.pdf#page=2",
      "https://amsterdamopdekaart.nl/1850-1940/Prinsengracht/De_Duif"
    ],
  },
});
