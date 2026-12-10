import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.993;
const topNap = 28.34;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.382,0.453], [19.003,1.918], [18.559,3.039], [17.594,4.379],
  [16.639,5.258], [15.781,5.831], [14.433,6.367], [-17.675,6.367],
  [-17.675,2.78], [-18.672,2.78], [-18.67,-2.902], [-17.454,-2.903],
  [-17.453,-6.373], [13.235,-6.371], [14.105,-6.496], [15.217,-6.287],
  [17.435,-4.691], [18.71,-2.757], [19.29,-0.842],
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

const nave=roof(rect(-17.74,-6.52,14.91,6.42),5.24,rect(-17.51,-.22,13.38,.49),13.85);
const choir=roof([[12.96,-6.48],[15.48,-6.15],[17.64,-4.40],[19.41,-.92],[19.36,1.80],[17.18,4.77],[14.83,6.41],[12.99,6.41]],
 5.18,rect(12.99,-.21,13.81,.51),13.81);
const tower=tiers([[-.87,rect(-18.69,-2.81,-13.80,2.83)],[12.02,rect(-18.64,-2.70,-13.83,2.73)],
 [13.28,rect(-18.62,-2.55,-13.86,2.55)],[18.49,rect(-18.62,-2.55,-13.86,2.55)],
 [19.09,rect(-18.67,-2.60,-13.80,2.65)],[19.40,circle([-16.13,.14],2.10,8,Math.PI/8)]]);
const steeple=radial([-16.13,.14],8,[[19.22,2.11],[20.33,1.44],[24.33,.79],[27.49,.43],[topNap,.35]],Math.PI/8);
const flèche=radial([6.57,.14],8,[[12.80,.86],[15.52,.83],[16.27,.68],[16.64,.34]],Math.PI/8);
const cuts=[
 ...[-13.14,-8.47,-3.73,1.10,6.09,10.94].flatMap(x=>[
  roundArch([x,-6.41],0,1.84,.85,5.13,.60),
  roundArch([x,6.31],180,1.84,.85,5.17,.60),
 ]),
 ...[[18.28,-3.19,64],[19.27,.41,90],[18.03,3.28,116]].map(([x,y,a])=>roundArch([x,y],a,1.73,.83,5.18,.59)),
 roundArch([-18.56,.04],-90,1.47,-.28,3.78,.62),
 ...[[-18.51,.05,-90],[-13.93,.05,90],[-16.22,-2.47,0],[-16.22,2.48,180]].flatMap(([x,y,a])=>[
  roundArch([x,y],a,1.09,13.38,16.54,.60),
  rose([x,y],a,.74,17.69,.47),
 ]),
];
const church=finish(footprint,[nave,choir,tower,steeple,flèche],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "dorpskerk-bleiswijk",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [96107.37,447279.794],
    xAxis: [0.9985170318,0.0544402162],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1621100000002294"],
    description: "Dorpskerk met een vijfzijdige koorsluiting, westtoren met een slanke spits en een lage dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 27.885,
      estimatedSpireNapM: topNap,
      modelHeightM: 29.333,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1621100000002294",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9629",
      "https://www.ahn.nl/ahn-viewer",
      "https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Bleiswijk)",
    ],
  },
});
