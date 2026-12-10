import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -1.561;
const topNap = 30.48;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-18.93,-6.577], [11.593,-6.586], [11.594,-4.784], [16.524,-4.784],
  [20.605,-3.809], [21.986,-0.902], [21.987,1.297], [20.221,4.01],
  [17.627,5.302], [11.405,5.302], [11.405,6.619], [-19.092,6.32],
  [-19.018,2.717], [-19.596,2.697], [-19.596,-2.778], [-18.897,-2.778],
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

const nave=roof(rect(-19.61,-6.61,11.67,6.65),7.99,rect(-15.53,-.42,7.55,.37),15.46);
const choir=roof([[10.97,-4.82],[17.31,-4.78],[20.67,-3.85],[22.02,-1.03],[22.02,1.66],[20.40,4.23],[17.98,5.25],[10.98,5.31]],
 4.25,rect(11.04,-.22,17.92,.49),10.05);
const tower=tiers([[-1.40,rect(-19.64,-3.23,-14.53,2.77)],[14.72,rect(-19.60,-3.03,-14.64,2.55)],
 [16.05,rect(-19.60,-3.03,-14.64,2.55)],[19.17,rect(-19.53,-2.98,-14.73,2.51)],
 [19.89,rect(-19.63,-3.09,-14.63,2.62)],[20.26,circle([-17.28,-.48],2.42,8,Math.PI/8)]]);
const steeple=radial([-17.28,-.48],8,[[19.88,2.37],[21.03,1.65],[25.69,.87],[28.42,.49],[topNap,.35]],Math.PI/8);
const flèche=radial([6.67,.04],8,[[14.0,.76],[17.39,.76],[18.54,.72],[19.59,.34]],Math.PI/8);
const cuts=[
 ...[-13.53,-8.92,-4.32,.37,4.95,9.42].flatMap(x=>[
  roundArch([x,-6.49],0,1.82,1.16,7.19,.57),
  roundArch([x,6.53],180,1.83,1.18,7.25,.57),
 ]),
 ...[[21.60,.22,90],[20.41,-3.59,54],[20.52,3.98,126]].map(([x,y,a])=>roundArch([x,y],a,1.38,.47,4.73,.54)),
 roundArch([-19.51,-.22],-90,1.56,-.58,4.12,.64),
 ...[-1.55,1.05].map(y=>roundArch([-19.50,y],-90,1.15,14.74,18.75,.65)),
 ...[-18.19,-15.92].flatMap(x=>[
  roundArch([x,-2.98],0,1.12,14.44,18.68,.64),
  roundArch([x,2.48],180,1.10,14.44,18.66,.63),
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
  slug: "dorpskerk-berkel-en-rodenrijs",
  base,
  nodes,
  catalog: {
    name: "Dorpskerk",
    origin: [92601.045,445369.52],
    xAxis: [0.9999967307,-0.0025570693],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1621100000003578"],
    description: "Dorpskerk met een brede kap, lager veelhoekig koor, westtoren met naaldspits en een kleine dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 30.138,
      estimatedSpireNapM: topNap,
      modelHeightM: 32.041,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1621100000003578",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9346",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9347",
      "https://commons.wikimedia.org/wiki/File:Exterieur_achter_-_Berkel_-_20033863_-_RCE.jpg",
    ],
  },
});
