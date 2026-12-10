import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.199;
const topNap = 36.03;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [16.166,6.855], [9.356,6.855], [7.631,6.855], [6.995,6.855], [6.995,12.841], [-0.177,12.841],
  [-0.178,14.185], [-0.875,14.186], [-0.875,15.069], [-5.363,15.069], [-5.363,14.267], [-6.106,14.267],
  [-6.106,12.889], [-13.166,12.889], [-13.166,5.984], [-19.229,5.984], [-19.228,7.25], [-20.407,7.25],
  [-20.408,5.995], [-21.54,5.994], [-21.54,4.614], [-20.081,4.614], [-20.081,0.234], [-21.531,0.234],
  [-21.53,-0.946], [-20.504,-0.946], [-20.505,-2.206], [-20.126,-2.206], [-20.127,-6.633], [-13.081,-6.633],
  [-12.988,-7.179], [6.82,-7.18], [6.82,-6.952], [7.228,-6.952], [7.23,-19.294], [10.195,-21.03],
  [20.548,-3.851], [17.579,-2.088], [15.35,-2.087], [15.315,-1.239], [16.165,-1.238],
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

const hall = roof(rect(-13.27,-7.22,7.20,13.01),12.79,rect(-10.40,-4.58,4.10,9.85),17.24);
const loweredRoofCenter = hull([
  ...ring3(rect(-8.14,-2.43,2.06,7.58),z(13.78)),
  ...ring3(rect(-11.30,-5.49,5.04,10.81),z(18.64)),
]);
const hallRoof = hall.subtract(loweredRoofCenter);
const extension = roof(rect(3.21,-2.57,16.25,6.90),11.62,rect(3.49,1.99,13.26,3.19),17.30);
const southAnnex = roof([[7.20,-19.35],[10.17,-21.09],[20.56,-3.88],[17.46,-1.93],[7.20,-2.19]],
  4.52,[[7.23,-19.20],[7.61,-19.44],[18.07,-2.37],[17.69,-2.14]],8.87);
const link = roof(rect(-20.23,-6.69,-12.75,.41),4.45,rect(-17.75,-6.54,-17.27,.31),9.82);
const northEntrance = roof(rect(-6.07,12.66,-.16,15.12),6.85,rect(-5.71,13.33,-.60,13.73),8.08);
const tower = tiers([
  [-.57,rect(-20.54,-.84,-13.80,5.99)],
  [8.59,rect(-20.51,-.82,-13.84,5.97)],
  [10.33,rect(-20.18,-.64,-14.04,5.66)],
  [18.73,rect(-20.15,-.61,-14.07,5.65)],
  [19.32,rect(-20.51,-.81,-13.81,5.97)],
  [20.02,rect(-20.18,-.65,-14.02,5.66)],
  [25.83,rect(-20.12,-.57,-14.06,5.58)],
  [26.43,rect(-20.41,-.77,-13.82,5.82)],
  [26.89,rect(-20.28,-.69,-14.01,5.72)],
]);
const lantern = radial([-17.16,2.46],8,[[26.25,2.56],[26.93,2.48],[27.77,2.30],[28.80,2.28],[29.26,2.42],[29.51,2.21],
  [30.07,1.77],[31.51,1.74],[31.98,1.91],[32.25,1.66],[32.91,1.48],[33.80,1.14],[34.70,.57],[topNap,.45]],Math.PI/8);
const clockFaces = [0,90,180,270].map(direction=>{
  const angle = (direction-90)*Math.PI/180;
  const center = [-17.16+2.10*Math.cos(angle),2.46+2.10*Math.sin(angle)];
  return rose(center,direction,.59,28.27,.42);
});
const windows = [
  ...clockFaces,
  ...[-10.15,-6.81,-2.85,1.39,4.65].map(x=>roundArch([x,-7.17],0,1.71,2.6,10.41,.63)),
  ...[-10.37,-7.58,1.20,4.39].map(x=>roundArch([x,12.86],180,1.75,2.59,10.44,.63)),
  ...[.52,4.72].map(y=>roundArch([16.04,y],90,1.45,2.59,10.07,.62)),
  arch([-20.16,.87],-90,1.45,20.78,25.42,.54),
  arch([-20.16,3.96],-90,1.45,20.78,25.42,.54),
  roundArch([-17.13,5.61],180,1.66,20.57,24.94,.56),
  roundArch([-17.16,-.60],0,1.66,20.57,24.94,.56),
  roundArch([-3.08,15.04],180,2.30,.65,4.96,.65),
  ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;
    return roundArch([-17.16+1.79*Math.cos(t),2.46+1.79*Math.sin(t)],a,1.05,29.07,31.12,.37);}),
];
const church = finish(footprint,[hallRoof,extension,southAnnex,link,northEntrance,tower,lantern],windows);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "oude-kerk-zoetermeer",
  base,
  nodes,
  catalog: {
    name: "Oude Kerk",
    origin: [93889.71,452375.429],
    xAxis: [0.9999253697,-0.0122170008],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0637100000147658"],
    description: "Classicistische kerkzaal aan de Dorpsstraat met een vierkante toren, getrapte lantaarn en lagere zuidoostelijke aanbouw.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 35.967,
      estimatedSpireNapM: topNap,
      modelHeightM: 36.229,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0637100000147658",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/41023",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.oudekerkgemeente.nl/default.aspx?lIntNavId=11259",
      "https://www.zoetermeeractief.nl/nieuwshome/actueel/22407-herstart-lunchpauzeconcerten-in-oude-kerk",
      "https://www.openmonumentendag.nl/monument/oude-kerk-14/",
    ],
  },
});
