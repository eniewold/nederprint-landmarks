import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.707;
const topNap = 26.55;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-15.537,-10.524], [-14.633,-10.484], [-14.772,-9.596], [-11.106,-9.734],
  [-11.113,-10.341], [-9.964,-10.568], [-10.087,-9.777], [-6.552,-9.733],
  [-6.642,-10.456], [-5.608,-10.598], [-5.548,-9.679], [-2.013,-9.634],
  [-2.005,-10.342], [-0.887,-10.369], [-0.912,-9.564], [2.526,-9.535],
  [2.564,-10.44], [3.583,-10.484], [3.642,-9.563], [7.178,-9.519],
  [7.188,-10.227], [8.404,-10.24], [8.281,-9.448], [9.285,-9.394],
  [9.245,-8.49], [8.637,-8.483], [8.654,-5.342], [11.861,-5.147],
  [11.855,-5.755], [12.988,-5.883], [12.88,-5.19], [15.99,-5.011],
  [16.113,-5.801], [17.132,-5.845], [17.107,-5.039], [18.013,-5],
  [20.316,-4.844], [20.34,-5.65], [21.344,-5.595], [21.319,-4.788],
  [22.338,-4.833], [22.313,-4.027], [21.507,-4.051], [21.157,4.7],
  [22.261,4.77], [22.206,5.774], [21.088,5.803], [21.177,6.524],
  [20.076,6.455], [20.199,5.664], [16.761,5.635], [16.723,6.539],
  [15.833,6.401], [15.842,5.694], [13.029,5.561], [12.52,5.582],
  [12.496,6.387], [11.675,6.463], [11.698,5.657], [8.657,5.69],
  [8.549,6.381], [8.124,6.517], [8.226,8.456], [8.674,8.829],
  [8.582,9.422], [7.86,9.512], [7.821,10.417], [6.718,10.346],
  [6.757,9.442], [3.093,9.58], [3.083,10.286], [1.967,10.315],
  [2.187,9.541], [-1.248,9.512], [-1.371,10.301], [-2.306,10.459],
  [-2.267,9.556], [-5.902,9.496], [-5.925,10.302], [-6.944,10.346],
  [-6.921,9.54], [-10.356,9.511], [-10.381,10.317], [-11.498,10.346],
  [-11.475,9.539], [-14.895,9.412], [-14.95,10.416], [-15.969,10.459],
  [-15.998,9.341], [-16.917,9.4], [-16.879,8.496], [-15.973,8.535],
  [-16.06,5.183], [-17.078,5.227], [-17.106,4.108], [-17.501,4.047],
  [-17.431,2.945], [-17.841,2.982], [-17.879,2.572], [-19.195,2.57],
  [-19.284,1.847], [-17.855,1.766], [-17.847,-2.181], [-19.147,-2.282],
  [-19.207,-3.202], [-17.663,-3.365], [-17.676,-4.583], [-16.529,-4.809],
  [-16.467,-5.203], [-16.861,-5.265], [-16.853,-5.973], [-15.948,-5.933],
  [-15.924,-6.739], [-15.727,-6.709], [-15.67,-9.026], [-16.704,-8.885],
  [-16.748,-9.903], [-16.732,-10.002], [-15.547,-9.818],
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

const nave=roof(rect(-16.12,-5.61,8.74,5.78),7.52,rect(-15.51,-.26,8.66,.35),16.75);
const choir=roof(rect(7.23,-5.36,21.58,5.93),7.73,rect(7.25,-.13,21.52,.68),16.76);
const gable=roof(rect(20.37,-5.36,21.59,5.94),7.75,rect(20.40,-.08,21.55,.76),17.22);
const porch=roof(rect(-16.85,-5.84,-11.06,-2.61),8.35,rect(-15.28,-3.78,-11.23,-2.62),12.54);
const aisles=[
 roof(rect(-16.98,-9.91,9.34,-4.58),4.97,rect(-16.94,-5.46,9.29,-4.65),9.70),
 roof(rect(-16.96,5.05,8.73,9.81),4.99,rect(-16.91,5.23,8.69,5.91),9.73),
 ...[-13.55,-8.99,-4.49,.07,4.61].flatMap(x=>[-1,1].map(s=>roof(rect(x-2.20,s<0?-9.95:5.22,x+2.18,s<0?-4.64:9.83),5.03,
   rect(x-.22,s<0?-9.85:5.24,x+.23,s<0?-4.69:9.80),9.87))),
];
const tower=[
 tiers([[-.85,rect(-17.99,-4.19,-11.52,4.29)],[17.71,rect(-17.96,-3.82,-11.55,3.98)],
  [18.39,rect(-18.05,-3.89,-11.52,4.10)],[19.79,rect(-18.05,-3.89,-11.52,4.10)],
  [22.65,rect(-16.91,-2.55,-13.21,2.77)],[topNap,circle([-15.61,.14],.37,8)]]),
];
const buttresses=[
 ...[-15.04,-10.65,-6.10,-1.62,2.99,7.65].flatMap(x=>[-1,1].map(s=>{
 const y=s<0?-9.90:9.86;return tiers([[-.75,rect(x-.53,y-.57,x+.54,y+.57)],[4.32,rect(x-.48,y-.46,x+.49,y+.46)],[6.56,rect(x-.31,y-.26,x+.32,y+.26)]]); })),
 ...[12.41,16.39,20.78].flatMap(x=>[-1,1].map(s=>{
 const y=s<0?-5.34:5.99;return tiers([[-.75,rect(x-.50,y-.49,x+.51,y+.49)],[5.32,rect(x-.44,y-.44,x+.45,y+.44)],[7.38,rect(x-.28,y-.29,x+.29,y+.29)]]); })),
];
const cuts=[
 arch([-17.90,-.02],-90,1.58,-.52,4.49,.64),
 ...[-1.95,1.85].flatMap(y=>[
  arch([-17.92,y],-90,1.04,13.43,18.05,.60),
  arch([-11.53,y],90,1.09,13.43,18.05,.59),
 ]),
 ...[-15.97,-13.61].flatMap(x=>[
  arch([x,-3.79],0,.90,13.42,17.92,.56),
  arch([x,3.99],180,.93,13.42,17.92,.54),
 ]),
 ...[-13.05,-8.53,-3.99,.53,5.09].flatMap(x=>[
  arch([x,-9.60],0,1.52,2.10,7.13,.53),
  arch([x,9.55],180,1.53,2.11,7.15,.54),
 ]),
 ...[10.31,14.31,18.61].flatMap(x=>[
  arch([x,-5.09],0,1.61,2.03,7.01,.54),
  arch([x,5.64],180,1.59,2.05,7.02,.58),
 ]),
 ...[-1.56,1.83].map(y=>arch([21.33,y],90,1.68,2.20,11.50,.61)),
];
const church=finish(footprint,[nave,choir,gable,porch,...aisles,...tower,...buttresses],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-egidius-abbenbroek",
  base,
  nodes,
  catalog: {
    name: "Sint Egidius",
    origin: [76032.271,429501.114],
    xAxis: [0.9881053498,-0.1537784696],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0568100000100181"],
    description: "Dorpskerk met ingebouwde westtoren, steunberen, zijbeuken met dwarsdaken en recht gesloten koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.571,
      estimatedSpireNapM: topNap,
      modelHeightM: 27.257,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100181",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9356",
      "https://www.nissewaardig.nl/voorne/album-abbenbroek/monumenten-abbenbroek",
      "https://www.grootnissewaard.nl/nieuws/algemeen/157650/kerk-abbenbroek-opent-deuren-voor-luisterend-oor",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
    ],
  },
});
