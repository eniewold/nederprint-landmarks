import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.215;
const topNap = 39.73;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.842,1.45], [20.577,1.668], [20.422,2.199], [19.693,1.989],
  [17.118,4.443], [17.56,4.94], [17.154,5.31], [16.643,4.748],
  [12.613,4.822], [12.702,9.697], [13.278,10.225], [12.907,10.63],
  [12.332,10.103], [8.181,10.085], [8.171,12.386], [8.846,13.054],
  [8.386,13.514], [7.714,12.846], [-1.584,12.921], [-2.262,13.587],
  [-2.711,13.13], [-2.044,12.452], [-2.06,10.148], [-2.898,10.155],
  [-2.895,9.511], [-2.056,9.516], [-2.079,7.163], [-5.162,7.155],
  [-5.181,7.925], [-5.783,7.926], [-5.785,7.158], [-8.778,7.15],
  [-8.779,7.923], [-9.377,7.914], [-9.367,7.136], [-12.435,7.166],
  [-12.45,7.952], [-13.036,7.946], [-13.03,7.167], [-15.9,7.216],
  [-15.888,7.985], [-16.482,7.991], [-16.488,7.22], [-19.316,7.24],
  [-20.012,7.862], [-20.405,7.446], [-19.761,6.811], [-19.711,3.17],
  [-20.052,3.43], [-20.762,2.495], [-19.513,1.636], [-19.444,-1.594],
  [-20.62,-2.747], [-19.836,-3.592], [-19.406,-3.277], [-19.336,-6.545],
  [-19.908,-7.245], [-19.465,-7.605], [-18.896,-6.906], [-16.112,-6.923],
  [-16.117,-7.702], [-15.557,-7.707], [-15.552,-6.927], [-12.631,-6.943],
  [-12.637,-7.722], [-12.056,-7.725], [-12.051,-6.945], [-9.272,-6.96],
  [-9.277,-7.742], [-8.736,-7.744], [-8.732,-6.963], [-5.672,-6.98],
  [-5.676,-7.761], [-5.115,-7.764], [-5.112,-6.983], [-2.352,-6.999],
  [-2.366,-9.389], [-3.015,-9.386], [-3.02,-10.035], [-2.369,-10.039],
  [-2.445,-12.589], [-3.061,-13.325], [-2.563,-13.743], [-1.947,-13.004],
  [7.376,-13.002], [7.987,-13.743], [8.489,-13.33], [7.878,-12.588],
  [7.866,-10.27], [12.026,-10.247], [12.549,-10.823], [12.957,-10.454],
  [12.431,-9.876], [12.419,-5.226], [16.469,-5.215], [16.956,-5.786],
  [17.373,-5.429], [16.887,-4.858], [19.651,-2.625], [20.339,-2.871],
  [20.534,-2.321], [19.821,-2.099],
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

const nave=roof(rect(-19.89,-7.10,4.01,7.27),7.15,rect(-18.79,-.08,3.97,.59),16.36);
const transepts=[
 roof(rect(-2.51,-13.09,7.95,.39),9.48,rect(2.63,-13.02,3.34,.30),16.31),
 roof(rect(-2.10,-.05,8.25,13.00),9.49,rect(2.83,-.04,3.53,12.91),16.35),
];
const choir=roof(rect(7.18,-5.29,12.77,4.99),8.08,rect(7.22,-.20,12.73,.41),14.79);
const apse=roof([[12.31,-5.28],[16.51,-5.27],[19.91,-2.31],[19.94,1.86],[16.79,4.77],[12.31,4.88]],
 5.94,rect(12.37,-.31,16.43,.36),12.25);
const annexes=[
 roof(rect(7.73,-10.32,12.52,-4.92),7.44,rect(10.03,-10.26,10.64,-4.99),10.07),
 roof(rect(7.86,4.63,12.77,10.18),7.41,rect(10.08,4.70,10.73,10.07),10.06),
];
const tower=tiers([[.23,rect(-19.75,-2.09,-14.67,3.57)],[10.85,rect(-19.57,-1.97,-14.75,3.56)],
 [11.44,rect(-19.64,-2.04,-14.70,3.63)],[19.47,rect(-19.58,-1.98,-14.77,3.51)],
 [20.07,rect(-19.64,-2.05,-14.70,3.60)],[23.65,rect(-19.56,-1.96,-14.81,3.49)],
 [24.32,rect(-19.65,-2.04,-14.70,3.57)],[24.88,circle([-17.19,.67],2.55,8,Math.PI/8)]]);
const spire=radial([-17.19,.67],8,[[24.06,2.33],[25.14,2.39],[27.39,1.66],[32.21,1.04],[37.31,.60],[topNap,.45]],Math.PI/8);
const piers=[
 ...[-19.17,-15.86,-12.34,-9.01,-5.38].flatMap(x=>[-1,1].map(side=>{
  const y=side>0?7.46:-7.21;
  return tiers([[.20,rect(x-.54,y-.59,x+.54,y+.59)],[6.40,rect(x-.47,y-.50,x+.47,y+.50)],
   [8.19,rect(x-.31,y-.31,x+.31,y+.31)]]);
 })),
 ...[[-2.44,-13.03],[7.87,-13.03],[-2.20,12.92],[8.17,12.92],[-2.53,-9.72],[-2.56,9.85],[12.49,10.06],[12.30,-10.13],[16.91,4.74],[17.06,-5.21],[19.91,1.74],[20.02,-2.55],[-19.85,-2.83],[-20.07,2.67]].map(([x,y])=>
  tiers([[.21,rect(x-.73,y-.72,x+.73,y+.72)],[y<-6||y>6?8.18:5.27,rect(x-.59,y-.57,x+.59,y+.57)],
   [y<-6||y>6?10.33:6.71,rect(x-.34,y-.33,x+.34,y+.33)]])),
];
const cuts=[
 arch([-19.48,.63],-90,1.54,.51,5.78,.61),
 ...[-.81,.64,2.10].map(y=>arch([-19.48,y],-90,.89,19.92,23.66,.57)),
 ...[-18.34,-16.77,-15.45].flatMap(x=>[
  arch([x,-1.89],0,.78,19.96,23.60,.54),arch([x,3.38],180,.78,19.96,23.64,.54),
 ]),
 ...[-17.67,-14.30,-10.69,-7.18,-3.74].flatMap(x=>[
  arch([x,-6.84],0,1.41,2.18,7.18,.58),arch([x,7.10],180,1.42,2.17,7.23,.57),
 ]),
 ...[.16,2.97,5.76].flatMap((x,i)=>[
  arch([x,-12.88],0,i===1?1.81:1.31,2.67,i===1?12.14:9.60,.62),
  arch([x,12.76],180,i===1?1.87:1.31,2.68,i===1?12.17:9.62,.61),
 ]),
 ...[[19.73,-.19,90],[18.57,3.12,129],[18.57,-3.66,52],[14.55,-5.10,0],[14.55,4.68,180]].map(([x,y,a])=>arch([x,y],a,1.22,2.08,5.70,.55)),
];
const church=finish(footprint,[nave,...transepts,choir,apse,...annexes,tower,spire,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-adriaen-janszkerk-rotterdam",
  base,
  nodes,
  catalog: {
    name: "Hervormde Adriaen Janszkerk",
    origin: [97296.825,435012.17],
    xAxis: [0.9997191922,0.0236967666],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0599100000640838"],
    description: "Kerk in Oud-IJsselmonde met een slanke westtorenspits, breed dwarsschip en een lager koor met veelhoekige afsluiting.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 39.581,
      estimatedSpireNapM: topNap,
      modelHeightM: 39.515,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000640838",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32943",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.adriaenjanszkerk.nl/kerkgebouw/historie",
      "https://www.openmonumentendag.nl/monument/adriaen-janszkerk/",
      "https://www.dehavenloods.nl/nieuws/algemeen/53254/prachtige-adriaen-janszkerk-in-ijsselmonde-viert-zijn-575-jar",
    ],
  },
});
