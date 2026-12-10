import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 4.545;
const topNap = 34.21;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [14.309,0.771], [12.817,3.463], [10.456,4.554], [-12.431,5.343], [-12.564,5.237], [-13.149,-4.769],
  [-13.033,-4.903], [10.079,-4.889], [12.618,-3.742], [14.196,-1.537],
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

const nave = roof(rect(-13.19,-4.96,11.67,5.39),10.57,rect(-13.03,-.20,11.32,.19),17.42);
const choir = roof([[9.41,-4.94],[12.66,-3.77],[14.28,-1.53],[14.37,.77],[12.88,3.51],[10.49,4.61],[9.36,4.65]],
  10.74,rect(9.43,-.23,11.22,.19),17.35);
const westBase = roof(rect(-13.22,-4.96,-8.04,5.39),10.59,rect(-13.12,-.17,-8.13,.22),17.39);
const tower = tiers([
  [4.23,rect(-13.09,-2.28,-8.09,2.62)],
  [10.62,rect(-13.04,-2.25,-8.11,2.59)],
  [15.92,rect(-12.98,-2.20,-8.15,2.58)],
  [20.82,rect(-12.92,-2.18,-8.15,2.53)],
  [21.54,rect(-13.08,-2.33,-7.97,2.68)],
  [21.98,rect(-12.98,-2.24,-8.07,2.57)],
]);
const spire = tiers([
  [21.85,rect(-12.92,-2.18,-8.13,2.48)],
  [23.68,circle([-10.35,.17],2.08,8,Math.PI/8)],
  [28.18,circle([-10.26,.15],1.22,8,Math.PI/8)],
  [32.44,circle([-10.19,.13],.57,8,Math.PI/8)],
  [topNap,circle([-10.18,.13],.45,8,Math.PI/8)],
]);
const westTrim = [-1.88,2.28].map(y=>
  tiers([[4.21,rect(-13.24,y-.28,-12.43,y+.28)],[10.62,rect(-13.23,y-.27,-12.45,y+.27)],
    [21.45,rect(-13.23,y-.26,-12.49,y+.26)]]));
const openings = [
  arch([-13.06,.19],-90,1.45,5.16,9.08,.64),
  arch([-13.00,.19],-90,1.14,10.00,12.09,.61),
  arch([-12.94,.19],-90,1.26,13.78,16.56,.64),
  arch([-12.93,.19],-90,1.39,17.74,20.54,.63),
  ...[-9.65,-3.75,2.13,7.50].flatMap((x,i)=>[
    arch([x,-4.87],0,1.33,6.18,10.14,.57),
    arch([x,5.17-i*.18],180,1.31,6.21,10.13,.55),
  ]),
  arch([14.24,-.26],90,1.39,6.38,10.16,.60),
  arch([12.89,3.09],56,1.35,6.39,10.13,.60),
  arch([12.91,-3.42],128,1.34,6.38,10.12,.60),
];
const church = finish(footprint,[nave,choir,westBase,tower,spire,...westTrim],openings);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "johanneskerk-britsum",
  base,
  nodes,
  catalog: {
    name: "Johanneskerk",
    origin: [181599.773,585380.45],
    xAxis: [0.9995065604,0.0314107591],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0081100000002021"],
    description: "Middeleeuwse terpkerk met een brede westpartij, een slanke spits en een veelhoekig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 33.918,
      estimatedSpireNapM: topNap,
      modelHeightM: 29.665,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000002021",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/24525",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://aldefrysketsjerken.nl/britsum",
      "https://commons.wikimedia.org/wiki/Category:Johanneskerk_(Britsum)",
      "https://fstoppers.com/media/810603",
    ],
  },
});
