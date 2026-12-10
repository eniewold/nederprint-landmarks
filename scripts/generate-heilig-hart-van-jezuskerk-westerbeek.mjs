import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 22.462;
const topNap = 38.62;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-10.346,7.039], [-10.331,2.809], [-12.36,1.065], [-12.36,-2.035],
  [-10.266,-4.048], [-10.263,-8.166], [-5.6,-8.172], [-5.599,-5.568],
  [-1.871,-5.575], [-1.87,-6.625], [3.021,-6.623], [3.018,-5.636],
  [6.738,-5.641], [6.744,-6.651], [7.01,-6.656], [7.008,-7.932],
  [10.727,-7.935], [10.735,-7.532], [11.123,-6.556], [11.344,-6.707],
  [11.591,-6.805], [11.856,-6.845], [12.123,-6.826], [12.33,-6.768],
  [12.567,-6.645], [12.773,-6.471], [12.936,-6.256], [13.047,-6.007],
  [13.098,-5.743], [13.091,-5.472], [13.021,-5.21], [12.896,-4.972],
  [12.784,-4.831], [12.577,-4.654], [12.338,-4.528], [12.342,-2.385],
  [12.77,-2.39], [12.772,1.158], [12.354,1.16], [12.36,3.913],
  [12.566,3.919], [12.564,4.467], [11.611,4.474], [11.613,5.446],
  [10.993,5.45], [10.997,6.707], [6.9,6.704], [6.894,4.446],
  [2.903,4.447], [2.897,5.426], [-1.851,5.433], [-1.854,4.402],
  [-5.581,4.412], [-5.578,11.145], [-10.473,11.19],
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

function niche([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const section = [[-half,z(lo)],[half,z(lo)],[half,z(hi)-1.12*half],[0,z(hi)],[-half,z(hi)-1.12*half]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function roundNiche([x,y], direction, radius, height, depth) {
  const center = z(height);
  const lowerHalf = Array.from({ length: 7 }, (_, index) => {
    const angle = Math.PI + index * Math.PI / 6;
    return [radius * Math.cos(angle), center + radius * Math.sin(angle)];
  });
  const upperHalf = [[radius,center+.18],[.60*radius,center+.76],[0,center+1.62],
    [-.60*radius,center+.76],[-radius,center+.18]];
  return prism([...lowerHalf,...upperHalf], -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof([[-6.58,-5.81],[12.84,-5.81],[12.84,4.63],[-6.58,4.63]],30.05,
  rect(-6.48,-.77,12.79,-.56),37.62);
const choir = roof([[-12.48,-2.09],[-10.18,-4.16],[-5.79,-4.16],[-5.79,3.02],
  [-10.29,3.02],[-12.48,1.13]],29.66,rect(-9.24,-.76,-5.76,-.57),33.8);
const vestries = [
  prism(rect(-10.59,2.37,-5.49,11.31),base,z(26.5)),
  prism(rect(-10.53,-8.27,-5.45,-3.65),base,z(26.88)),
  roof(rect(6.7,-8.05,10.84,-5.53),25.85,rect(6.71,-5.62,10.82,-5.54),27.32),
  roof(rect(6.81,4.30,11.08,6.81),25.77,rect(6.82,4.36,11.08,4.50),27.28),
  prism(rect(-1.96,-6.73,3.12,-5.47),base,z(26.14)),
  prism(rect(-1.96,4.30,3.04,5.54),base,z(26.14)),
];
const stair = radial([11.88,-5.61],12,[[22.16,1.29],[31.8,1.29],[32.49,1.41],[34.34,1.39],
  [34.85,1.47],[36.16,.65],[37.22,.47],[topNap,.43]]);
const dormers = [3.9,8.0].map(x => roof(rect(x-.65,-3.96,x+.65,-1.89),33.25,
  rect(x-.075,-3.93,x+.075,-1.92),35.2));
const front = roof(rect(11.57,-5.65,12.9,4.02),30.08,rect(11.61,-.77,12.88,-.57),37.60);
const portal = roof(rect(11.62,-2.14,12.87,.76),26.38,rect(11.71,-.79,12.88,-.55),29.47);
const windows = [
  roundNiche([12.77,-.68],90,1.30,31.95,.76),
  niche([12.72,-.68],90,1.75,23.05,26.96,.79),
  ...[-3.81,.61,4.83].flatMap(x => [
    niche([x,-5.66],0,1.62,25.16,29.48,.55),
    niche([x,4.48],180,1.62,25.16,29.48,.55),
  ]),
  niche([-12.29,-.5],-90,1.2,25.96,29.13,.53),
  niche([-11.58,1.87],-136,1.05,25.94,28.89,.5),
  niche([-11.62,-2.68],-45,1.05,25.94,28.89,.5),
  ...[0,90,180,270].map(angle=>{
    const a=angle*Math.PI/180;
    return niche([11.88+1.23*Math.sin(a),-5.61-1.23*Math.cos(a)],angle,.54,32.62,34.01,.36);
  }),
];
const church = finish([nave,choir,...vestries,...dormers,stair,front,portal],windows);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilig-hart-van-jezuskerk-westerbeek",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Heilig Hart van Jezuskerk",
    origin: [188001.658,399384.604],
    xAxis: [0.36135613,-0.93242788],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1702100000000104"],
    description: "Eenbeukige neogotische kerk in Westerbeek met ronde traptoren, roosvenster, driezijdig koor en platte nevenruimten.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 37.648,
      estimatedSpireNapM: topNap,
      modelHeightM: 16.158,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000000104",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519228",
      "https://commons.wikimedia.org/wiki/Category:H._Hart_van_Jezuskerk_(Westerbeek)",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/519228",
      "https://bhic.nl/ontdekken/verhalen/de-h-hartparochie-in-westerbeek"
    ],
  },
});
