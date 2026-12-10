import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.229;
const topNap = 18.4;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [1.718,-6.437], [1.716,-5.736], [2.923,-4.551], [3.793,-4.549], [3.791,-4.046], [3.318,-4.047],
  [3.314,-2.005], [3.856,-2.004], [3.854,-1.467], [3.217,-1.469], [3.21,1.324], [3.819,1.325],
  [3.817,1.8], [3.219,1.8], [3.211,5.187], [3.808,5.188], [3.806,5.7], [3.296,5.698],
  [3.294,6.272], [2.906,6.271], [2.908,5.678], [-2.898,5.664], [-2.899,6.241], [-3.31,6.239],
  [-3.309,5.787], [-3.804,5.787], [-3.802,5.244], [-3.24,5.245], [-3.254,1.693], [-3.767,1.695],
  [-3.768,1.275], [-3.215,1.273], [-3.226,-1.504], [-3.734,-1.501], [-3.736,-2.049], [-3.225,-2.051],
  [-3.234,-4.279], [-3.646,-4.277], [-3.648,-4.815], [-2.943,-4.817], [-1.553,-5.949], [-1.555,-6.601],
  [-1.034,-6.603], [-1.033,-6.139], [1.236,-6.149], [1.237,-6.438],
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

const nave = roof(rect(-3.88,-4.82,3.91,6.31),7.27,rect(-.20,-4.36,.16,6.28),11.70);
const apse = roof([[-3.73,-4.28],[-1.62,-6.61],[1.75,-6.46],[3.82,-4.29],[3.81,-2.99],[-3.73,-2.99]],
  7.07,rect(-.13,-4.34,.16,-3.04),11.48);
const front = roof(rect(-3.39,5.24,3.42,6.30),7.38,rect(-.16,5.69,.19,6.28),12.24);
const pinnacles = [-3.21,3.23].flatMap(x=>[
  tiers([[-.12,rect(x-.57,5.16,x+.55,6.32)],[7.54,rect(x-.53,5.23,x+.51,6.28)],
    [8.14,rect(x-.46,5.42,x+.46,6.23)],[8.49,rect(x-.40,5.48,x+.40,6.18)]]),
  radial([x,5.75],4,[[8.06,.31],[8.49,.60],[9.68,.45]],Math.PI/4),
]);
const sidePiers = [-1.74,1.55].flatMap(y=>
  [-3.52,3.55].map(x=>tiers([[-.13,rect(x-.33,y-.34,x+.32,y+.34)],[6.79,rect(x-.31,y-.32,x+.30,y+.31)],
    [7.57,rect(x-.24,y-.24,x+.23,y+.23)]])));
const turret = radial([.20,-.26],4,[[9.85,.58],[10.49,1.16],[13.84,1.07],[14.26,1.12],[14.77,1.01],
  [17.71,.49],[topNap,.45]]);
const portalAndWindow = [
  arch([.02,5.73],180,1.59,.91,3.65,.56),
  arch([.02,5.72],180,2.04,3.78,9.84,.70),
  ...[-2.98,-.10,3.48].flatMap(y=>[
    arch([-3.24,y],-90,1.05,2.55,6.55,.49),
    arch([3.23,y],90,1.05,2.55,6.55,.49),
  ]),
  arch([.04,-6.17],0,1.08,2.71,6.52,.52),
  ...[45,135,225,315].map(a=>{const t=(a-90)*Math.PI/180;
    return arch([.20+.73*Math.cos(t),-.26+.73*Math.sin(t)],a,.68,12.00,13.84,.32);}),
];
const church = finish(footprint,[nave,apse,front,...pinnacles,...sidePiers,turret],portalAndWindow);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "rk-kapel-harlingen",
  base,
  nodes,
  catalog: {
    name: "Rooms-Katholieke kerkhofkapel",
    origin: [157877.441,576150.104],
    xAxis: [0.1736481777,0.984807753],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0072100000291844"],
    description: "Neogotische begraafplaatskapel bij de Paul Krugerstraat, met spitsboogvensters, hoekpinakels en een gedraaide dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 18.318,
      estimatedSpireNapM: topNap,
      modelHeightM: 18.171,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0072100000291844",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://cuatro.sim-cdn.nl/harlingen/uploads/kerkenvisie_gemeente_harlingen_3_0.pdf?cb=xBTf9UAD#page=68",
      "https://www.harlingen.nl/monumentenkaart",
    ],
  },
});
