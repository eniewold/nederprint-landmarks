import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 14.546;
const topNap = 31.88;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-8.629,-2.082], [-5.821,-4.783], [7.923,-4.783], [7.915,4.758],
  [-5.848,4.8], [-8.689,2.017],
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

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const hall = roof([[-8.75,-2.14],[-5.87,-4.88],[8,-4.85],[8,4.84],[-5.9,4.88],[-8.77,2.09]],23.03,
  rect(-5.95,-.09,7.99,.11),26.91);
const front = [
  prism(rect(7.08,-4.83,8.05,4.84),base,z(23.62)),
  tiers([
    [23.40,rect(7.12,-4.38,8.05,4.36)],
    [25.64,rect(7.19,-3.15,8.05,3.17)],
    [27.47,rect(7.24,-2.29,8.05,2.30)],
  ]),
  roof(rect(7.23,-2.36,8.04,2.38),27.45,rect(7.24,-.08,8.04,.10),28.32),
  ...[-4.47,4.43].map(y => prism(rect(7.5,y-.23,8.05,y+.23),base,z(23.63))),
];
const bell = radial([6.91,.05],6,[[24.48,1.12],[27.83,1.12],[28.19,.9],[29.58,.89],
  [30.07,1.04],[30.40,.73],[31.50,.43],[topNap,.35]]);
const windows = [
  niche([7.98,0],90,1.43,15.6,18.65,.74),
  niche([7.98,0],90,2.15,19.65,24.2,.73),
  niche([7.98,0],90,.91,25.25,26.36,.62),
  ...[-3.72,.88,5.48].flatMap(x => [
    niche([x,-4.78],0,1.13,18.47,22.58,.46),
    niche([x,4.78],180,1.13,18.47,22.58,.46),
  ]),
  ...[0,60,120,180,240,300].map(angle=>{
    const a=angle*Math.PI/180;
    return niche([6.91+.79*Math.sin(a),.05-.79*Math.cos(a)],angle,.47,28.41,29.24,.25);
  }),
];
const church = finish([hall,...front,bell],windows);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "koningskerkje-vierlingsbeek",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Koningskerkje",
    origin: [198093.927,400988.324],
    xAxis: [0.02175638,0.9997633],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0756100000003597"],
    description: "Waterstaatskerkje in Vierlingsbeek met gezwenkte straatgevel, zeskantige dakruiter en blinde driezijdige sluiting.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 31.338,
      estimatedSpireNapM: topNap,
      modelHeightM: 17.334,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0756100000003597",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518582",
      "https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk_(Vierlingsbeek)",
      "https://www.monumenten.nl/monument/518582",
      "https://www.visitbrabant.com/en/locations/95173695/koningskerkje-in-vierlingsbeek",
      "https://www.online-begraafplaatsen.nl/begraafplaats/3073/Kerkhof-Koningskerkje-Vierlingsbeek"
    ],
  },
});
