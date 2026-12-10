import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 3.18;
const topNap = 34.79;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-23.894,-3.02], [-22.564,-3.069], [-22.975,-14.105], [-17.136,-14.163],
  [-17.115,-12.004], [-13.833,-12.036], [-13.836,-14.552], [-13.085,-14.554],
  [-13.082,-12.023], [-9.982,-12.026], [-9.984,-14.556], [-9.226,-14.556],
  [-9.222,-12.027], [-6.123,-12.029], [-6.125,-14.559], [-5.366,-14.561],
  [-5.362,-12.03], [-2.054,-12.035], [-2.057,-14.563], [-1.275,-14.566],
  [-1.272,-12.035], [2.025,-12.031], [2.024,-16.54], [24.365,-16.54],
  [24.385,10.77], [33.035,10.763], [33.038,13.973], [24.389,13.977],
  [24.389,14.076], [15.033,14.152], [15.033,14.422], [2.006,14.393],
  [2.015,9.874], [-1.184,9.872], [-1.182,12.411], [-1.952,12.413],
  [-1.955,9.874], [-5.285,9.876], [-5.282,12.415], [-6.033,12.417],
  [-6.035,9.877], [-9.134,9.88], [-9.131,12.421], [-9.862,12.421],
  [-9.864,9.881], [-12.985,9.883], [-12.982,12.423], [-13.732,12.425],
  [-13.735,9.885], [-22.023,9.935], [-22.018,13.795], [-35.394,13.809],
  [-35.393,14.229], [-35.924,14.229], [-35.926,3.87], [-22.307,3.866],
  [-22.414,0.977], [-23.743,1.027], [-23.759,0.608], [-22.429,0.559],
  [-22.548,-2.649], [-23.878,-2.6],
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

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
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

// Op de PDOK-orthofoto van 2026 ligt de nieuwe oranjerie buiten de BAG-contour.
const builtFootprint = [
  ...footprint.slice(0,23),
  [24.365,-15.10],[33.65,-15.10],[34.50,-13.80],[34.50,13.97],
  ...footprint.slice(27),
];
const nave = roof(rect(-18.78,-12.20,19.69,10.19),8.56,rect(-18.64,-1.23,19.66,-.94),21.90);
const rearGable = roof(rect(18.87,-12.15,19.77,10.26),8.71,rect(18.88,-1.24,19.76,-.91),22.12);
const frontTower = [
  tiers([[3.02,rect(-24.13,-5.61,-16.91,3.98)],[16.27,rect(-24.10,-5.53,-16.96,3.84)],
    [21.54,rect(-24.10,-5.12,-17.07,3.19)],[29.24,rect(-24.10,-5.11,-17.08,3.16)]]),
  roof(rect(-24.11,-5.22,-16.99,3.28),29.22,rect(-20.22,-5.19,-19.93,3.26),34.43),
  ...[-5.08,2.52].map(y=>roof(rect(-24.11,y,-17.01,y+.70),29.38,rect(-20.22,y,-19.95,y+.70),topNap)),
];
const apse = roof(rect(18.73,-7.08,24.47,4.59),13.11,rect(19.47,-2.62,21.40,.53),18.96);
const sideRooms = [
  prism(rect(1.95,-16.65,15.10,-11.78),base,z(8.57)),
  prism(rect(15.05,-16.60,22.93,-10.71),base,z(7.43)),
  prism(rect(2.00,9.79,15.15,14.48),base,z(8.57)),
  prism(rect(14.98,9.66,24.44,14.24),base,z(8.12)),
  roof(rect(20.32,-16.62,24.44,-6.34),8.30,rect(21.28,-11.87,23.58,-9.98),11.63),
  roof(rect(-35.99,3.74,-21.98,14.23),10.40,rect(-35.98,8.69,-22.06,9.00),17.64),
  prism(rect(-23.04,-14.24,-17.12,-5.14),base,z(7.89)),
  prism(rect(-22.50,3.63,-17.50,10.01),base,z(8.06)),
  roof(rect(-24.08,-3.39,-22.10,1.26),7.52,rect(-24.06,-1.33,-22.14,-1.04),9.16),
];
const buttresses = [
  ...[-13.48,-9.61,-5.75,-1.67].map(x=>
    roof(rect(x-.47,-14.63,x+.47,-11.93),7.65,rect(x-.45,-12.47,x+.45,-12.17),11.38)),
  ...[-13.36,-9.49,-5.63,-1.58].map(x=>
    roof(rect(x-.46,9.74,x+.46,12.51),7.65,rect(x-.45,10.04,x+.45,10.38),11.38)),
  ...[-1,1].map(side=>roof(rect(13.71,side<0?-14.71:9.33,14.77,side<0?-10.27:12.40),
    10.97,rect(13.92,side<0?-11.68:10.01,14.63,side<0?-10.94:10.82),14.88)),
];
const greenhouse = [
  roof(rect(24.17,-15.19,34.59,14.05),7.58,rect(26.99,-14.27,31.25,13.38),8.92),
  roof(rect(23.43,-11.10,26.01,11.06),7.10,rect(23.64,-10.84,25.55,10.67),8.46),
];
const cuts = [
  arch([-22.50,-.91],-90,2.26,3.02,7.53,.61),
  arch([-22.52,-4.12],-90,1.11,3.47,6.20,.51),
  arch([-22.30,2.42],-90,1.04,4.12,6.98,.52),
  ...[-2.11,.07].flatMap(y=>[
    arch([-22.50,y],-90,1.18,23.33,27.28,.59),
    arch([-17.08,y],90,1.18,23.33,27.28,.59),
  ]),
  arch([-20.35,-5.12],0,1.20,23.24,28.12,.62),
  arch([-20.31,3.16],180,1.18,23.24,28.10,.60),
  rose([-22.50,-1.04],-90,.53,28.61,.41),
  rose([-17.08,-1.04],90,.53,28.61,.41),
  ...[-21.45,-19.65].flatMap(x=>[
    arch([x,-5.37],0,.87,10.72,13.29,.49),
    arch([x,3.36],180,.87,10.76,13.31,.49),
  ]),
  ...[-15.46,-11.53,-7.68,-3.78,.29].flatMap(x=>[-.82,0,.82].flatMap((d,i)=>[
    arch([x+d,-12.04],0,.65,4.87,i===1?8.21:7.96,.47),
    arch([x+d,9.92],180,.65,4.87,i===1?8.21:7.96,.47),
  ])),
  ...[4.66,8.34,11.88].flatMap(x=>[
    squareNiche([x,-16.54],0,1.34,4.41,7.01,.57),
    squareNiche([x,14.42],180,1.33,4.41,7.01,.57),
  ]),
  ...[-11.66,-7.62,-3.60,.45,4.53,8.57,12.14].map(y=>
    roundArch([34.50,y],90,2.50,3.67,7.28,.73)),
  ...[26.0,28.92,31.85].flatMap(x=>[
    roundArch([x,-15.10],0,1.82,3.67,7.28,.67),
    roundArch([x,13.99],180,1.84,3.67,7.28,.64),
  ]),
  ...[-33.11,-29.64,-26.12].map(x=>squareNiche([x,3.87],0,1.30,5.51,9.03,.54)),
];
const church = finish(builtFootprint,[nave,rearGable,...frontTower,apse,...sideRooms,...buttresses,...greenhouse],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "onze-lieve-vrouwe-van-goede-raad-beverwijk",
  base,
  nodes,
  catalog: {
    name: "Onze Lieve Vrouwe van Goede Raad",
    origin: [105301.007,500304.317],
    xAxis: [0.7444037142,0.6677298183],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0375100000017831"],
    description: "Klompenkerk van Kropholler met brede zadeldaktoren, zware steunberen, ondiep koor en de in 2026 toegevoegde oranjerie.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 35.004,
      estimatedSpireNapM: topNap,
      modelHeightM: 31.61,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000017831",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/515946",
      "https://www.beverwijk.nl/monumentenprijs-voor-herbestemming-goede-raadkerk",
      "https://www.ijmuidercourant.nl/regio/ijmond/nieuwe-oranjerie-in-voormalige-goede-raadkerk-in-beverwijk-krijgt-vorm/115286194.html",
      "https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_van_Goede_Raad_(Beverwijk)",
    ],
  },
});
