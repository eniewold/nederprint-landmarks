import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.321;
const topNap = 12.73;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-14.566,6.146], [-14.567,-6.096], [8.454,-6.095], [8.454,-6.335],
  [14.475,-6.334], [14.473,6.146],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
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

const hall = roof(rect(-10.22,-6.18,11.44,6.21),8.06,rect(-10.20,-.10,11.44,.09),11.75);
const streetWing = roof(rect(7.92,-6.40,14.55,6.23),9.03,rect(11.42,-3.65,11.59,3.54),topNap);
const rear = [
  prism(rect(-14.65,-6.22,-9.41,6.25),base,z(4.34)),
  roof(rect(-13.27,-2.89,-9.46,3.35),6.95,rect(-9.72,-2.87,-9.54,3.32),8.40),
  roof(rect(-11.82,3.01,-9.42,5.08),4.24,rect(-9.58,3.04,-9.43,5.06),6.90),
];
const mainPortal = prism(rect(13.71,-1.47,14.6,1.53),base,z(4.18));
const recesses = [
  niche([14.47,.05],90,2.38,1.14,3.73,.78,.94,true),
  ...[-4.82,-3.91,-1.21,-.19,.84,3.85,4.76].map(y => niche([14.47,y],90,.58,5.12,8.52,.47,.86,true)),
  ...[-7.58,-4.29,-1.0,2.29,5.56].map(x => niche([x,-6.10],0,.90,4.49,7.44,.42,.70,true)),
  ...[-6.9,-3.65,-.4,2.85,6.10].map(x => niche([x,6.14],180,.69,4.74,7.43,.44,.74,true)),
  niche([-14.58,-3.79],-90,.97,.85,3.12,.52,.78,true),
  ...[-1.88,1.53].map(y=>niche([-13.25,y],-90,.74,4.92,6.50,.39,.78,true)),
];
const church = finish([hall,streetWing,...rear,mainPortal],recesses);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "laurentiuskerk-alkmaar",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Oud-Katholieke Laurentiuskerk",
    origin: [111066.791,516184.155],
    xAxis: [0.55066469,0.83472654],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0361100000014547"],
    description: "Oud-katholieke Laurentiuskerk aan de Nassaulaan 43 in Alkmaar, met schilddak, gemetselde straatgevel en lage achterbouw.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 12.682,
      roofRidgeNapM: topNap,
      modelHeightM: 12.409,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0361100000014547",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.erfgoedalkmaar.nl/monumentenkaart/oud-katholieke-parochiekerk-2/",
      "https://www.erfgoedregistratie.nl/document/689b3f23-8c45-4ccb-a58c-c88cf9063ab6#page=1"
    ],
  },
});
