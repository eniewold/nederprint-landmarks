import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.872;
const topNap = 12.34;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.248,0.918], [12.236,9.498], [-8.389,9.486], [-8.366,0.906], [-4.453,0.902], [-4.459,-6.634],
  [-5.977,-6.632], [-8.359,-6.629], [-8.371,-15.029], [-1.751,-15.039], [-1.747,-11.998], [1.875,-12],
  [1.886,0.927],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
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

const hall = roof(rect(-8.45,.84,12.31,9.55),6.60,rect(-8.42,5.12,12.27,5.42),topNap);
const rearWing = roof(rect(-4.52,-12.06,1.94,1.03),6.09,rect(-1.51,-11.97,-1.17,.92),8.93);
const annex = prism(rect(-8.44,-15.10,-1.69,-6.58),base,z(5.36));
const connector = prism(rect(-8.41,-6.72,-4.41,-6.55),base,z(4.31));
const chimneys = [-1.27,-10.04].map(y=>
  prism(rect(-1.64,y-.34,-.99,y+.35),z(8.44),z(9.89)));
const streetWindows = [-.93,2.62,6.22,9.87].map(x=>
  roundArch([x,9.47],180,1.41,3.16,6.07,.62));
const openings = [
  ...streetWindows,
  roundArch([-4.81,9.47],180,1.57,2.35,5.55,.58),
  squareNiche([-4.81,9.47],180,.93,5.75,6.26,.42),
  ...[2.62,6.22,9.83].map(x=>roundArch([x,.92],0,1.33,3.16,5.98,.60)),
  ...[2.99,7.43].map(y=>roundArch([12.24,y],90,1.40,3.19,6.03,.63)),
  ...[-4.87,-8.24,-10.81].map(y=>squareNiche([1.86,y],90,1.18,2.82,4.80,.52)),
  squareNiche([-7.21,-15.02],0,1.01,2.28,4.77,.52),
  squareNiche([-3.37,-15.03],0,1.13,2.91,4.87,.52),
];
const church = finish(footprint,[hall,rearWing,annex,connector,...chimneys],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "doopsgezinde-kerk-damwald",
  base,
  nodes,
  catalog: {
    name: "Doopsgezinde kerk",
    origin: [196213.725,589489.811],
    xAxis: [0.9992152711,0.0396086101],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1891100001636889"],
    description: "Doopsgezinde vermaning aan de Doniawei, met een lang zadeldak, een noordelijke ingang en een haaks aangebouwde vleugel.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 12.27,
      estimatedRidgeNapM: topNap,
      modelHeightM: 10.468,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001636889",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.dbnl.org/tekst/berg229noor03_01/berg229noor03_01_0009.php#p57",
      "https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Damwâld",
      "https://www.dantumadiel.frl/stembureaus",
    ],
  },
});
