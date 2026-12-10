import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.61;
const topNap = 7.38;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.619,3.652], [-3.643,3.646], [-3.644,5.545], [-8.575,5.542], [-8.569,-7.475], [-2.977,-7.472],
  [-2.98,-1.894], [12.616,-1.886],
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

const hall = roof(rect(-3.74,-1.96,12.67,3.70),3.12,rect(-3.65,.53,12.64,.76),6.98);
const front = roof(rect(11.98,-1.96,12.67,3.70),3.25,rect(12.00,.47,12.65,.82),7.21);
const annex = prism(rect(-8.63,-3.04,-3.00,5.61),base,z(3.14));
const rearWing = roof(rect(-8.65,-7.54,-2.91,-2.99),3.00,rect(-8.62,-5.35,-2.96,-5.10),5.69);
const roofDetail = tiers([
  [6.20,rect(-.39,.23,.40,.84)],
  [7.28,rect(-.38,.16,.37,.87)],
  [topNap,rect(-.37,.17,.36,.85)],
]);
const openings = [
  roundArch([12.60,.79],90,1.56,-.11,2.38,.52),
  roundArch([12.60,-.81],90,.87,.58,2.45,.42),
  roundArch([12.60,2.45],90,.87,.58,2.45,.42),
  rose([12.59,.78],90,.60,4.69,.49),
  ...[-1.28,2.18,5.66,9.13].flatMap(x=>[
    roundArch([x,-1.88],0,.91,.73,2.95,.49),
    roundArch([x,3.65],180,.91,.73,2.95,.49),
  ]),
  roundArch([-8.56,-5.18],-90,.97,.18,2.56,.47),
  squareNiche([-8.55,.47],-90,1.09,-.10,2.21,.43),
];
const church = finish(footprint,[hall,front,annex,rearWing,roofDetail],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "rehoboth-bantega",
  base,
  nodes,
  catalog: {
    name: "Rehoboth",
    origin: [182501.741,539795.498],
    xAxis: [0.988756381,0.1495353434],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0082100000156525"],
    description: "Kleine zaalkerk aan de Middenweg, met een steile puntgevel, een zeshoekig zoldervenster en een lage achteraanbouw.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 7.39,
      estimatedRidgeNapM: topNap,
      modelHeightM: 7.99,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0082100000156525",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.bantega.net/agenda/rommelmarkt",
      "https://www.stellingwerven.dds.nl/buurgebieden/bantega/bantega.html",
      "https://www.fryslan.frl/_flysystem/media/Inventarisatierapport%20%27Tink%20om%20e%20tsjerken%27.pdf#page=86",
    ],
  },
});
