import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.498;
const topNap = 38.82;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [11.466,7.858], [13.007,7.852], [13.017,10.447], [15.25,10.471],
  [15.284,7.122], [26.058,7.235], [26.113,1.964], [32.23,2.029],
  [32.518,19.317], [22.433,19.573], [22.46,20.633], [19.73,20.704],
  [11.578,20.859], [11.568,20.666], [2.224,20.662], [2.221,20.78],
  [-0.985,20.765], [-1.856,21.114], [-1.952,20.864], [-5.611,20.86],
  [-5.685,21.114], [-6.559,20.771], [-9.72,20.778], [-9.72,21.107],
  [-10.01,21.109], [-10.009,21.327], [-23.318,21.327], [-23.335,17.805],
  [-23.545,17.801], [-23.553,16.925], [-23.333,16.923], [-23.343,13.399],
  [-23.233,13.399], [-23.23,11.863], [-21.435,11.85], [-20.978,11.421],
  [-19.741,11.414], [-19.746,7.215], [-19.856,7.221], [-19.857,6.671],
  [-19.307,6.67], [-19.329,-1.918], [-20.209,-1.92], [-20.207,-2.583],
  [-19.333,-2.584], [-19.346,-11.181], [-19.895,-11.18], [-19.896,-11.723],
  [-17.032,-11.722], [-17.063,-20.413], [-17.613,-20.415], [-17.611,-20.969],
  [-16.734,-20.977], [-16.733,-23.796], [-16.842,-23.792], [-16.853,-24.342],
  [-16.748,-24.343], [-16.75,-27.713], [-13.64,-27.715], [-13.643,-30.095],
  [-9.938,-30.085], [-9.941,-29.424], [2.623,-29.415], [2.623,-29.147],
  [4.35,-29.142], [4.377,-26.446], [6.734,-26.446], [7.923,-24.325],
  [8.332,-24.326], [8.333,-24.436], [8.872,-24.434], [8.872,-24.003],
  [12.572,-23.995], [12.582,-21.12], [8.78,-21.105], [8.81,-12.143],
  [11.393,-12.153],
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

const nave=roof(rect(-12.29,-29.65,4.55,14.26),14.08,rect(-4.19,-29.47,-3.65,14.15),25.72);
const streetFront=roof(rect(-12.44,-29.54,4.51,-27.45),14.15,rect(-4.53,-29.51,-3.38,-27.55),26.06);
const choir=roof([[-12.38,10.45],[-11.47,17.63],[-8.23,20.78],[-3.91,21.13],[.67,20.49],[4.53,17.31],[5.01,10.44]],
  12.90,rect(-4.42,11.68,-3.49,15.22),23.08);
const naves=[
 roof(rect(-19.42,-21.55,-8.12,8.18),10.53,rect(-10.40,-21.54,-8.35,8.14),16.25),
 roof(rect(1.71,-21.44,11.54,7.91),10.49,rect(1.82,-21.40,3.88,7.88),16.31),
 ...[-18.64,-11.66,-6.98,-2.36,2.32].flatMap(y=>[
  roof(rect(-20.24,y-2.28,-9.03,y+2.29),10.77,rect(-19.96,y-.23,-9.08,y+.23),18.65),
  roof(rect(1.19,y-2.28,11.51,y+2.29),10.78,rect(1.26,y-.23,11.47,y+.23),18.66),
 ]),
];
const tower=tiers([[.28,rect(-13.74,-30.18,-9.83,-23.48)],[27.97,rect(-13.74,-30.16,-9.86,-23.42)],
 [28.18,rect(-13.83,-30.12,-9.90,-23.40)],[31.64,rect(-12.02,-30.13,-11.64,-23.40)]]);
const annexes=[
 roof(rect(-23.61,11.77,-9.67,21.42),7.28,rect(-23.55,16.55,-9.75,17.08),11.86),
 prism(rect(-20.82,6.79,-10.22,14.58),base,z(10.64)),
 roof(rect(2.22,13.02,11.65,20.93),7.58,rect(2.33,16.94,11.59,17.46),11.12),
 prism(rect(9.06,7.21,19.65,15.76),base,z(10.76)),
 roof(rect(15.45,7.09,26.14,20.78),9.38,rect(17.37,16.83,25.89,17.61),14.21),
 roof(rect(25.69,4.63,32.61,19.64),10.48,rect(25.88,16.13,32.51,16.61),13.78),
 prism(rect(25.69,1.88,32.49,5.47),base,z(4.87)),
 prism(rect(8.40,-24.52,12.67,-16.10),base,z(5.52)),
 roof(rect(-17.15,-27.78,-13.32,-21.27),4.59,rect(-14.22,-26.44,-13.34,-21.38),6.71),
];
const finial=radial([-3.95,2.20],8,[[22.16,1.31],[27.42,1.32],[29.18,1.17],[30.71,1.14],[31.27,1.20],[33.65,.79],[36.47,.54],[topNap,.35]],Math.PI/8);
const cuts=[
 arch([-4.48,-29.43],0,2.93,1.01,6.60,.71),
 ...[-8.26,-6.84,-1.94,-.52].map(x=>arch([x,-29.43],0,1.01,7.99,12.80,.55)),
 rose([-4.04,-29.46],0,.82,22.17,.54),
 ...[-12.87,-10.79].flatMap(x=>[arch([x,-30.09],0,.86,23.80,27.23,.57)]),
 ...[-28.24,-25.13].map(y=>arch([-13.61,y],-90,1.14,24.0,27.20,.59)),
 ...[-18.54,-11.66,-6.98,-2.36,2.32].flatMap(y=>[
  ...(y===-2.36 ? [] : [arch([-19.32,y],-90,1.71,3.72,12.84,.59)]),
  arch([11.42,y],90,1.69,3.71,12.91,.54),
 ]),
 ...[-7.81,-3.62,.63].map(x=>arch([x,20.45],180,1.36,7.05,14.99,.53)),
 ...[-20.45,-16.41,-12.50].map(x=>arch([x,21.23],180,1.18,2.84,6.46,.52)),
 ...[5.76,9.72,13.43].flatMap(y=>[1.65,5.13].map(h=>squareNiche([32.29+y*.015,y],90,1.17,h,h+2.36,.51))),
];
const church=finish(footprint,[nave,streetFront,choir,...naves,tower,...annexes,finial],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "heilige-martha-kerk-s-gravenhage",
  base,
  nodes,
  catalog: {
    name: "Heilige Martha Kerk",
    origin: [80709.3,453445.056],
    xAxis: [0.8119986794,0.583659271],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0518100000354852"],
    description: "Neogotische hallenkerk met steekkappen, 5/8-koor, zadeldaktoren, een slanke dakruiter en aangebouwde volumes.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 38.789,
      estimatedSpireNapM: topNap,
      modelHeightM: 38.322,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000354852",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/459793",
      "https://www.monumenten.nl/monument/459793",
      "https://gvgeffen.nl/den-haag-st-martha/",
      "https://commons.wikimedia.org/wiki/Category:Marthakerk_(The_Hague)",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1",
    ],
  },
});
