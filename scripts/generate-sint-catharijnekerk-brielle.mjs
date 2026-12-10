import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.49;
const topNap = 65.76;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-26.627,-6.063], [-25.264,-6.064], [-25.266,-15.378], [-26.629,-15.377],
  [-26.627,-16.375], [-25.265,-16.374], [-25.267,-18.131], [-19.162,-18.131],
  [-19.162,-16.36], [-15.077,-16.361], [-15.078,-18.132], [-14.176,-18.133],
  [-14.175,-16.36], [-10.173,-16.362], [-10.174,-18.133], [-2.84,-18.133],
  [-2.84,-16.361], [2.593,-16.363], [2.595,-18.134], [3.572,-18.135],
  [3.571,-16.362], [8.715,-16.363], [8.715,-18.136], [9.445,-18.136],
  [9.445,-24.485], [13.736,-24.486], [13.735,-25.253], [22.091,-25.253],
  [22.092,-23.659], [23.315,-23.66], [23.315,-13.96], [23.088,-13.96],
  [23.089,-12.64], [24.593,-12.64], [24.593,-8.849], [23.176,-8.849],
  [23.175,-7.032], [24.036,-6.068], [24.036,-5.72], [23.177,-4.806],
  [23.177,7.763], [24.037,8.521], [24.037,8.99], [23.177,9.843],
  [23.178,11.211], [24.497,11.212], [24.498,15.183], [23.128,15.184],
  [23.129,16.242], [23.497,16.243], [23.499,23.338], [21.729,23.339],
  [21.728,19.206], [16.082,19.207], [16.082,20.884], [15.186,20.883],
  [15.186,19.206], [10.058,19.207], [10.059,20.884], [8.979,20.885],
  [8.979,19.208], [3.717,19.208], [3.717,20.885], [2.65,20.885],
  [2.649,19.208], [-2.64,19.208], [-2.639,20.885], [-3.674,20.886],
  [-3.674,19.209], [-9.049,19.208], [-9.049,20.885], [-10.031,20.887],
  [-10.03,19.21], [-14.016,19.21], [-14.017,20.887], [-14.948,20.886],
  [-14.947,19.209], [-19.041,19.211], [-19.04,20.888], [-20.101,20.887],
  [-20.1,19.21], [-24.147,19.212], [-24.148,20.889], [-25.262,20.887],
  [-25.262,19.21], [-26.624,19.212], [-26.624,18.254], [-25.261,18.254],
  [-25.264,8.754], [-26.626,8.753], [-26.626,6.748], [-26.241,6.748],
  [-25.557,5.426], [-25.264,5.426], [-25.265,-4.22], [-26.627,-4.219],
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

const nave=roof(rect(-11.60,-6.72,24.63,9.66),28.51,rect(-11.45,1.01,24.57,1.66),41.95);
const aisleSouth=roof(rect(-25.61,-16.53,24.52,-5.47),13.85,rect(-25.55,-13.14,24.42,-12.49),19.71);
const aisleNorth=roof(rect(-25.52,8.68,24.63,19.34),14.64,rect(-25.43,13.24,24.55,13.89),19.82);
const southAnnex=[
 roof(rect(9.41,-24.29,14.14,-15.53),7.48,rect(11.23,-24.25,11.78,-17.24),11.04),
 roof(rect(13.71,-25.34,23.89,-16.32),7.66,rect(17.02,-21.59,21.14,-20.97),10.74),
 roof(rect(21.28,-22.99,24.68,-16.28),9.35,rect(23.02,-22.84,23.50,-16.41),13.82),
];
const tower=tiers([[1.46,rect(-26.58,-5.43,-10.73,8.63)],[10.44,rect(-26.53,-5.26,-10.80,8.52)],
 [26.41,rect(-26.14,-5.02,-10.97,8.25)],[28.30,rect(-26.07,-4.88,-11.03,8.10)],
 [42.80,rect(-25.89,-4.84,-11.14,8.01)],[44.13,rect(-25.95,-4.91,-11.12,8.12)],
 [56.94,rect(-25.83,-4.73,-11.18,7.97)],[58.33,rect(-25.93,-4.84,-11.10,8.08)],
 [59.10,rect(-25.84,-4.75,-11.18,8.00)]]);
const cap=radial([-17.51,1.68],8,[[56.57,5.41],[59.25,5.40],[60.12,5.31],[63.37,.78],[topNap,.35]],Math.PI/8);
const piers=[
 ...[-24.62,-19.55,-14.43,-9.48,-3.1,3.18,9.53,15.74,23.62].map(x=>
  tiers([[1.65,rect(x-.57,18.24,x+.58,23.36)],[12.4,rect(x-.55,18.31,x+.53,22.86)],
   [16.66,rect(x-.44,18.47,x+.48,19.53)]])),
 ...[-24.72,-20.27,-14.66,-10.35,-6.48,1.75,9.13,23.77].map(x=>
  tiers([[1.65,rect(x-.55,-18.80,x+.57,-15.71)],[13.29,rect(x-.51,-18.41,x+.50,-15.86)],
   [16.69,rect(x-.32,-16.76,x+.37,-16.15)]])),
 ...[[-25.05,-5.47],[-25.05,8.41],[-11.90,-5.33],[-11.90,8.30]].map(([x,y])=>
  tiers([[1.57,rect(x-1.42,y-1.17,x+1.42,y+1.17)],[22.93,rect(x-1.23,y-1.07,x+1.25,y+1.07)],
   [42.47,rect(x-1.02,y-.95,x+1.04,y+.97)],[57.82,rect(x-.87,y-.77,x+.89,y+.81)],[59.35,rect(x-.81,y-.75,x+.84,y+.79)]])),
];
const cuts=[
 arch([-26.44,1.55],-90,3.37,1.95,10.40,.89),
 arch([-26.37,1.55],-90,2.96,12.03,24.50,.77),
 ...[-2.58,1.58,4.84].flatMap(y=>[
  arch([-25.78,y],-90,2.06,30.50,41.08,.72),
  arch([-25.78,y],-90,2.07,45.21,56.72,.76),
 ]),
 ...[-22.61,-18.61,-14.60].flatMap(x=>[
  arch([x,-4.64],0,2.05,45.80,56.63,.75),
  arch([x,7.89],180,2.05,45.80,56.63,.75),
 ]),
 ...[-1.91,1.80,5.12].map(y=>arch([-11.20,y],90,1.94,45.87,56.63,.73)),
 ...[-22.14,-17.03,-12.09,-6.34,.04,6.33,12.60,18.97].map(x=>arch([x,19.16],180,2.37,4.34,13.99,.70)),
 ...[-22.24,-17.61,-12.14,-8.22,-3.02,4.88,17.61].map(x=>arch([x,-16.41],0,2.38,4.35,13.24,.67)),
 ...[-7.14,-1.55,4.46,10.25,16.74,21.02].flatMap(x=>[
  arch([x,-6.59],0,2.37,19.80,27.47,.60),
  arch([x,9.49],180,2.34,19.85,27.48,.61),
 ]),
 arch([23.07,1.42],90,4.95,8.81,29.52,.73),
 ...[-11.41,13.38].map(y=>arch([24.17,y],90,2.41,4.40,14.64,.66)),
];
const church=finish(footprint,[nave,aisleSouth,aisleNorth,...southAnnex,tower,cap,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-catharijnekerk-brielle",
  base,
  nodes,
  catalog: {
    name: "Sint-Catharijnekerk",
    origin: [70715.754,435611.954],
    xAxis: [0.9999791192,-0.0064622873],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0501100001987956"],
    description: "Brielse Dom met monumentale westtoren, vlakke torenrand rond het lage kapdak, hoge middenbeuk en twee lage zijbeuken.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 65.764,
      estimatedSpireNapM: topNap,
      modelHeightM: 64.27,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0501100001987956",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/10646",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.brielsedom.nl/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Catharijnekerk_(Brielle)",
    ],
  },
});
