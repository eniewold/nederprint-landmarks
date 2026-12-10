import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.917;
const topNap = 45.83;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [7.779,15.289], [7.348,15.72], [6.636,15.007], [-0.064,15.003], [-0.953,15.891], [-1.397,15.447],
  [-0.645,14.696], [-0.643,9.81], [-18.165,9.799], [-18.161,4.646], [-18.162,4.517], [-18.27,4.517],
  [-18.27,3.486], [-19.118,3.486], [-19.118,2.764], [-18.146,2.764], [-18.143,-1.116], [-19.071,-1.117],
  [-19.071,-1.683], [-18.149,-1.683], [-18.146,-7.52], [-6.588,-7.514], [-6.583,-15.22], [-6.087,-14.959],
  [-5.981,-15.16], [-2.714,-13.435], [-2.773,-13.171], [-2.415,-12.982], [-2.373,-12.846], [7.102,-12.84],
  [7.101,-11.856], [7.701,-11.856], [7.852,-11.777], [12.182,-11.774], [12.18,-7.524], [11.968,-7.523],
  [11.968,-6.838], [13.678,-6.837], [13.675,-2.971], [14.257,-2.971], [14.257,-3.696], [14.905,-3.695],
  [14.905,-3.041], [15.295,-3.041], [17.937,-3.039], [17.937,-3.714], [18.53,-3.713], [18.528,-2.804],
  [20.277,-2.416], [20.904,-3.042], [21.365,-2.581], [20.849,-2.067], [21.991,-0.272], [22.947,-0.568],
  [23.103,-0.064], [22.301,0.184], [22.299,2.122], [23.192,2.593], [22.915,3.12], [22.16,2.785],
  [21.09,4.422], [21.687,5.106], [21.063,5.503], [20.587,4.756], [18.524,5.394], [18.524,6.456],
  [18.003,6.456], [18.003,5.457], [14.934,5.455], [14.933,6.441], [14.343,6.44], [14.343,5.516],
  [11.154,5.513], [11.153,6.436], [10.581,6.436], [10.582,5.484], [7.137,5.482], [7.131,14.64],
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

const nave = roof(rect(-18.27,-3.64,19.08,6.03),9.45,rect(-18.02,.96,18.85,1.26),15.85);
const choir = roof([[4.06,-3.74],[18.77,-3.44],[20.76,-2.59],[23.28,.21],[23.24,2.75],
  [20.95,4.86],[18.28,5.66],[3.95,6.15]],8.84,rect(4.1,.91,18.65,1.23),15.83);
const transept = roof(rect(-1.26,-12.89,7.32,15.95),9.49,rect(3.05,-12.72,3.42,15.31),15.94);
const chapels = [
  roof(rect(-18.22,-7.63,-8.48,9.84),9.20,rect(-13.44,-7.48,-13.05,9.81),15.81),
  roof(rect(-8.91,-8.05,-.27,9.88),9.29,rect(-4.59,-7.70,-4.18,9.80),15.84),
  roof([[-6.63,-15.23],[-2.40,-13.39],[-2.29,-7.35],[-6.63,-7.35]],8.90,
    [[-4.77,-12.45],[-4.36,-12.24],[-4.13,-8.08],[-4.6,-8.07]],14.08),
];
const annexes = [
  roof(rect(7.10,-11.86,12.26,-7.14),6.24,rect(9.68,-11.63,10.02,-7.18),10.57),
  roof(rect(7.22,-7.21,13.73,-3.01),5.94,rect(7.40,-5.26,13.37,-4.89),7.72),
];
const tower = tiers([
  [1.50,rect(-18.39,-1.91,-12.37,4.27)],
  [9.4,rect(-18.38,-1.87,-12.40,4.25)],
  [18.93,rect(-18.34,-1.85,-12.75,4.18)],
  [21.72,rect(-18.36,-1.87,-12.92,4.10)],
]);
const spire = tiers([
  [21.03,rect(-18.29,-1.68,-13.09,3.94)],
  [24.68,circle([-15.85,1.14],2.70,8,Math.PI/8)],
  [28.85,circle([-15.85,1.14],1.90,8,Math.PI/8)],
  [36.65,circle([-15.85,1.14],1.11,8,Math.PI/8)],
  [topNap,circle([-15.93,1.23],.45,8,Math.PI/8)],
]);
const portal = prism(rect(-19.16,-1.83,-17.68,3.61),base,z(5.34));
const towerNiches = [
  roundArch([-18.37,1.12],-90,1.93,2.42,5.09,.86),
  arch([-18.34,.28],-90,1.23,14.32,19.93,.74),
  arch([-18.34,2.24],-90,1.21,14.32,19.93,.74),
  rose([-18.35,1.25],-90,.78,20.18,.54),
  ...[-16.82,-14.51].flatMap(x=>[
    arch([x,-1.84],0,1.09,15.22,20.05,.57),
    arch([x,4.19],180,1.09,15.22,20.05,.58),
  ]),
];
const churchWindows = [
  arch([3.24,15.02],180,2.78,4.25,13.94,.76),
  arch([3.16,-12.82],0,2.72,4.17,13.90,.76),
  arch([-13.25,9.76],180,2.57,4.32,13.65,.74),
  arch([-4.40,9.76],180,2.54,4.30,13.65,.74),
  arch([-4.53,-14.1],0,1.97,4.10,10.75,.69),
  arch([22.31,1.21],90,1.48,4.36,8.66,.68),
  ...[8.91,12.86,16.58].flatMap(x=>[
    arch([x,5.49],180,1.59,4.21,8.96,.68),
    arch([x,-3.30],0,1.56,4.20,8.91,.69),
  ]),
];
const church = finish(footprint,[nave,choir,transept,...chapels,...annexes,tower,spire,portal],
  [...towerNiches,...churchWindows]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "oude-kerk-voorburg",
  base,
  nodes,
  catalog: {
    name: "Oude Kerk",
    origin: [84851.838,453789.236],
    xAxis: [0.9979156183,0.0645323083],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1916100000099395"],
    description: "Laatgotische Martinikerk met lange westspits, dwarskapellen en een veelhoekige koorsluiting.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 45.783,
      estimatedSpireNapM: topNap,
      modelHeightM: 43.913,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000099395",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37944",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://oudekerkvoorburg.nl/historie-oude-kerk/",
      "https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=49",
      "https://www.hetkrantje-online.nl/nieuws/actueel/151292/klokken-martinuskerk-luiden-s-avonds-en-s-nachts-niet-meer",
    ],
  },
});
