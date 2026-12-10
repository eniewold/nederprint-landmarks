import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.655;
const topNap = 20.92;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-11.469,4.874], [-14.453,4.387], [-14.436,-5.8], [-6.375,-5.869], [-6.393,-6.576], [-5.19,-6.537],
  [-5.171,-5.83], [0.419,-5.764], [0.431,-10.716], [8.424,-10.713], [8.59,-4.351], [11.7,-4.433],
  [11.675,8.088], [8.423,8.173], [8.468,9.87], [0.688,9.932], [0.618,7.246], [-4.968,7.321],
  [-5.085,5.556], [-5.933,5.578], [-5.952,4.871],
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

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-14.55,-6.02,9.27,5.70),6.58,rect(-8.92,-.55,2.78,-.27),15.01);
const wings = roof(rect(.38,-10.73,8.51,9.96),6.54,rect(4.44,-10.60,4.68,9.84),12.41);
const rearWing = roof(rect(4.25,-4.45,11.75,4.31),6.57,rect(4.39,-.53,8.38,-.29),12.36);
const rearAnnex = roof(rect(8.35,3.66,11.73,8.24),3.64,rect(8.53,3.81,8.80,8.12),5.49);
const northAnnex = prism(rect(-6.07,4.7,.67,7.34),base,z(2.74));
const bellTurret = tiers([
  [11.59,rect(-6.72,-1.65,-4.45,.89)],
  [16.82,rect(-6.66,-1.55,-4.55,.79)],
  [17.34,rect(-6.67,-1.56,-4.55,.81)],
  [17.76,rect(-6.62,-1.48,-4.61,.70)],
]);
const steeple = radial([-5.68,-.36],8,[[17.25,.98],[17.96,1.27],[18.55,.91],[20.49,.47],[topNap,.45]],Math.PI/8);
const turretNiches = [
  arch([-6.62,-.36],-90,1.06,15.47,17.17,.38),
  arch([-4.59,-.36],90,1.06,15.47,17.17,.38),
  arch([-5.65,-1.54],0,1.04,15.47,17.17,.36),
  arch([-5.65,.78],180,1.04,15.47,17.17,.36),
];
const entrances = [
  arch([-14.45,-3.45],-90,1.72,1.76,5.83,.56),
  arch([-14.45,2.27],-90,1.73,1.76,5.83,.56),
  squareNiche([-14.45,-.58],-90,1.85,.89,2.91,.54),
  arch([2.5,-10.68],0,1.51,1.94,5.7,.63),
  arch([6.56,-10.68],0,1.51,1.94,5.7,.63),
  arch([2.57,9.91],180,1.51,1.94,5.7,.61),
  arch([6.48,9.87],180,1.51,1.94,5.7,.61),
];
const sideWindows = [-11.2,-7.8,-3.1].flatMap(x=>[
  arch([x,-5.86],0,1.65,1.91,5.85,.65),
  arch([x,4.89],180,1.57,1.94,5.82,.63),
]);
const church = finish(footprint,[nave,wings,rearWing,rearAnnex,northAnnex,bellTurret,steeple],
  [...turretNiches,...entrances,...sideWindows]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-kerk-stellendam",
  base,
  nodes,
  catalog: {
    name: "Protestantse kerk",
    origin: [61287.148,424985.617],
    xAxis: [0.6883545757,0.725374371],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0511100001944671"],
    description: "Hervormde zaalkerk aan de Bosschieterstraat met een hoog schilddak, houten dakruiter en twee lagere zijvleugels.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 20.81,
      estimatedSpireNapM: topNap,
      modelHeightM: 20.265,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001944671",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16269",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/16269",
      "https://www.gelovenindedelta.nl/kerkplekken/stellendam/",
      "https://www.kerk-en-orgel.nl/record.php?action=display&id=6887",
    ],
  },
});
