import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.828;
const topNap = 21.47;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [6.209,-4.775], [8.59,-4.538], [8.87,-5.885], [13.887,-5.213],
  [13.972,-6.036], [11.637,-6.328], [13.323,-15.952], [17.651,-14.657],
  [16.315,-6.63], [16.88,-6.464], [16.705,-4.352], [22.821,-2.558],
  [21.975,0.354], [23.027,0.763], [20.625,8.234], [13.327,6.85],
  [11.938,14.119], [8.158,13.432], [8.504,11.097], [-18.407,7.205],
  [-19.731,7.063], [-18.447,0.396], [-21.565,-0.32], [-20.299,-5.836],
  [-20.136,-7.798], [-23.034,-8.633], [-21.442,-15.952], [-18.242,-15.41],
  [-19.11,-10.885], [-13.014,-9.738], [-4.68,-7.779], [-5.002,-6.279],
  [2.328,-5.38],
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

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}

const rotateToBag=(part)=>part.rotate([0,0,8.4]);
const hall=roof(rect(-11.78,-3.64,15.83,9.83),16.23,rect(-8.65,1.66,10.68,5.10),topNap);
const westWing=roof(rect(-18.69,-.74,-8.59,9.88),16.15,rect(-15.53,3.06,-9.82,4.05),20.38);
const northWing=prism(rect(9.99,9.41,14.00,12.28),base,z(9.79));
const offices=[
 prism([[-24.16,-12.71],[-20.27,-12.70],[-20.43,-7.89],[-14.28,-7.73],[-6.02,-6.65],
 [-6.01,3.08],[-21.45,2.89],[-21.12,-2.78],[-24.03,-5.11]],base,z(4.82)),
 prism(rect(-21.46,-6.88,-6.05,2.93),base,z(6.47)),
 prism(rect(-18.55,7.09,-11.80,9.94),base,z(6.40)),
 prism(rect(-11.32,-7.16,10.62,-3.24),base,z(5.77)),
 prism(rect(9.65,-8.52,16.37,-3.20),base,z(9.85)),
 prism(rect(15.10,-4.18,22.96,5.21),base,z(6.83)),
 prism(rect(15.48,-6.83,22.30,-3.37),base,z(8.86)),
];
const streetHouse=[
 roof([[10.74,-17.81],[15.38,-17.14],[15.82,-7.20],[10.61,-7.84]],14.28,
  rect(11.25,-15.63,14.99,-10.68),16.43),
 roof(rect(-15.36,-7.78,-5.71,-5.93),9.54,rect(-10.38,-6.84,-5.76,-6.05),16.05),
 roof(rect(20.64,3.76,22.07,5.15),10.35,rect(20.81,4.16,22.01,4.52),11.42),
];
const cuts=[
 ...[-7.41,-2.63,2.15,6.94,11.72].map(x=>squareNiche([x,-3.61],0,1.49,8.11,14.99,.63)),
 ...[-8.10,-3.18,1.72,6.64].map(x=>squareNiche([x,9.81],180,1.44,8.08,14.58,.56)),
 roundArch([15.49,.62],90,1.54,4.04,8.41,.61),
 roundArch([15.38,2.90],90,1.75,9.87,14.80,.59),
 squareNiche([12.93,-17.43],4,1.04,3.10,6.67,.67),
 ...[11.79,14.20].flatMap(x=>[7.94,11.21].map(h=>squareNiche([x,-17.66+(x-11.79)*.145],8,1.03,h,h+2.20,.54))),
 ...[-21.12,-16.03,-10.62,-5.38,-.16,5.27].map(x=>squareNiche([x,x<-6?-6.65:-5.62],0,1.03,3.09,4.83,.44)),
];
const church=finish(footprint,[hall,westWing,northWing,...offices,...streetHouse].map(rotateToBag),cuts.map(rotateToBag));

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "kerk-van-de-hh-jacobus-en-augustinus-s-gravenhage",
  base,
  nodes,
  catalog: {
    name: "Kerk van de H.H. Jacobus en Augustinus",
    origin: [80879.76,455129.546],
    xAxis: [0.9652361996,0.261379186],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0518100000307537"],
    description: "Oud-katholieke schuilkerk aan de Juffrouw Idastraat met een afgewolfde kerkzaal, lagere doorgangen en een smalle straatvleugel.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 21.606,
      modelRidgeNapM: topNap,
      modelHeightM: 18.642,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000307537",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/17604",
      "https://monumentenzorgdenhaag.nl/monumenten/juffrouw-idastraat-7-en-7a",
      "https://denhaag.com/nl/oud-katholieke-schuilkerk-van-de-hh-jacobus-en-augustinus-0",
      "https://www.haagsorgelkontakt.nl/locatie/id/9/oud-katholieke-kerk/",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1",
    ],
  },
});
