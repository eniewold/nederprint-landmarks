import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.375;
const topNap = 11.17;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-2.413,-9.609], [-2.413,-9.709], [9.366,-9.717], [9.4,0.315], [7.544,0.32], [7.578,10.203],
  [-8.542,10.213], [-8.554,-9.605],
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

const meetingHall = prism(rect(-8.62,-9.67,7.64,10.28),base,z(5.08));
const villa = roof([[-3.55,-9.64],[9.43,-9.77],[9.43,.37],[7.58,.38],[7.57,.91],[-3.57,.91]],
  6.11,rect(-2.82,-4.74,9.41,-4.43),topNap);
const dormer = roof(rect(.52,-9.69,6.43,-7.46),7.92,rect(.64,-7.73,6.23,-7.49),8.22);
const awning = tiers([
  [3.58,rect(-8.54,2.70,-7.69,6.15)],
  [3.98,rect(-8.59,2.50,-7.72,6.32)],
  [4.21,rect(-8.59,2.50,-7.72,6.32)],
]);
const streetGlass = [
  ...[-5.43,-4.19,-2.96,-1.72].map(y=>squareNiche([-8.53,y],-90,.93,1.79,4.86,.39)),
  squareNiche([-8.53,4.42],-90,2.54,1.55,3.73,.63),
];
const villaWindows = [
  ...[-1.28,1.03,3.28,5.61,7.88].map(x=>squareNiche([x,-9.68],0,.91,2.31,5.58,.40)),
  ...[1.31,2.72,4.13,5.52].map(x=>squareNiche([x,-9.61],0,.91,6.27,7.69,.38)),
  ...[-7.03,-2.05].map(y=>roundArch([9.39,y],90,.91,2.32,5.86,.42)),
  squareNiche([9.38,-4.57],90,1.26,6.55,9.27,.43),
];
const church = finish(footprint,[meetingHall,villa,dormer,awning],[...streetGlass,...villaWindows]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "koninkrijkszaal-jehova-s-getuigen-meppel",
  base,
  nodes,
  catalog: {
    name: "Koninkrijkszaal van Jehovah’s Getuigen",
    origin: [209703.972,524064.922],
    xAxis: [0.9488760116,-0.3156490369],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0119100000000943"],
    description: "Koninkrijkszaal aan het Jufferenpad, met het zadeldak van villa Avondrood boven de lage bakstenen aanbouw.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 11.171,
      estimatedRidgeNapM: topNap,
      modelHeightM: 9.795,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000000943",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://api1.ibabs.eu/publicdownload.aspx?id=8da4ec12-0a85-43cc-822f-67fc2120fbde&site=Meppel#page=31",
      "https://ontdekmeppel.nl/leven-in-meppel/kerk-zingeving/koninkrijkszaal-van-jehovahs-getuigen/523/",
    ],
  },
});
