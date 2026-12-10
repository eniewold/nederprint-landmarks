import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 3.482;
const topNap = 33.34;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.283,-2.267], [18.502,-1.83], [18.338,2.031], [18.967,2.417], [18.553,3.079], [17.966,2.72],
  [14.77,4.432], [14.974,5.18], [14.246,5.372], [14.092,4.621], [6.462,4.617], [6.456,7.044],
  [-14.409,7.025], [-14.411,6.574], [-14.341,6.579], [-14.338,1.997], [-15.581,2.006], [-15.635,-1.97],
  [-14.223,-1.991], [-14.312,-6.596], [-14.433,-6.598], [-14.437,-7.219], [-13.976,-7.222], [-13.976,-7.072],
  [6.261,-7.149], [6.251,-7.288], [6.712,-7.291], [6.564,-4.183], [10.462,-4.202], [10.465,-5.004],
  [11.216,-5.008], [11.214,-4.205], [14.261,-4.213], [14.475,-5.011], [15.2,-4.822], [15.003,-4.066],
  [18.131,-2.536], [18.892,-2.961],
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

const nave = roof(rect(-14.54,-4.12,14.98,5.37),9.44,rect(-14.30,-.10,14.62,.24),17.22);
const choir = roof([[6.20,-4.28],[14.28,-4.31],[18.54,-2.38],[19.33,-1.86],[19.10,2.44],[14.44,4.68],[6.21,4.74]],
  9.41,rect(6.36,-.10,14.48,.21),17.22);
const aisles = [
  roof(rect(-14.51,-7.35,6.77,-3.67),8.09,rect(-14.37,-4.08,6.62,-3.72),11.68),
  roof(rect(-14.48,3.84,6.60,7.14),8.41,rect(-14.36,3.94,6.49,4.32),11.96),
];
const tower = tiers([
  [3.13,rect(-15.65,-2.02,-11.54,2.13)],
  [11.77,rect(-15.61,-1.98,-11.55,2.10)],
  [18.75,rect(-15.57,-1.94,-11.67,1.99)],
  [19.62,rect(-15.50,-1.89,-11.75,1.92)],
  [20.34,rect(-15.51,-1.89,-11.76,1.94)],
]);
const spire = tiers([
  [20.19,rect(-15.45,-1.84,-11.81,1.89)],
  [22.69,circle([-13.47,-.00],1.90,8,Math.PI/8)],
  [27.64,circle([-13.43,-.02],1.01,8,Math.PI/8)],
  [32.29,circle([-13.36,.00],.46,8,Math.PI/8)],
  [topNap,circle([-13.36,.00],.45,8,Math.PI/8)],
]);
const openings = [
  roundArch([-15.60,.02],-90,1.64,4.32,8.29,.62),
  ...[-.78,.78].map(y=>arch([-15.52,y],-90,.90,16.12,19.73,.53)),
  ...[-14.43,-12.63].flatMap(x=>[arch([x,-1.90],0,.87,16.11,19.63,.55),arch([x,1.98],180,.87,16.10,19.52,.55)]),
  ...[-10.89,-5.61,-.39,4.10].flatMap(x=>[
    arch([x,-7.08],0,1.46,4.36,8.52,.62),
    arch([x,7.01],180,1.46,4.40,8.66,.62),
  ]),
  arch([9.11,-4.22],0,1.47,4.65,8.75,.65),
  arch([13.0,-4.22],0,1.42,4.68,8.79,.65),
  arch([18.55,.14],90,1.44,4.65,8.81,.59),
  arch([16.47,3.58],61,1.40,4.66,8.74,.62),
  arch([16.62,-3.26],122,1.38,4.63,8.73,.62),
];
const church = finish(footprint,[nave,choir,...aisles,tower,spire],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "catharinakerk-roden",
  base,
  nodes,
  catalog: {
    name: "Catharinakerk",
    origin: [225065.494,572613.083],
    xAxis: [0.9974407829,0.0714974443],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1699100000027840"],
    description: "Romano-gotische kerk aan de Brink met lage zijbeuken, een driezijdig koor en de hoge spits van de ingebouwde westtoren.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 33.199,
      estimatedSpireNapM: topNap,
      modelHeightM: 29.858,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1699100000027840",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32534",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://commons.wikimedia.org/wiki/File:Catharinakerk_Roden.jpg",
      "https://fotografie.gerritveldman.nl/image/880/catharinakerk-roden",
      "https://beleidsradar-backend-application-api-bkg7ffawdhcgepcj.westeurope-01.azurewebsites.net/proxy-pdf/181a1daa-5d1c-40b5-804f-5c71bd9f8974#page=6",
    ],
  },
});
