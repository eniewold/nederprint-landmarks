import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.772;
const topNap = 35.81;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-23.053,-0.401], [-24.104,0.956], [-23.353,1.546], [-22.872,0.972],
  [-21.1,0.892], [-21.105,3.752], [-22.33,3.8], [-22.326,4.526],
  [-21.112,4.569], [-21.129,9.725], [-22.281,9.749], [-22.288,10.503],
  [-21.14,10.509], [-21.148,11.61], [-20.346,11.606], [-20.328,10.571],
  [-15.04,10.546], [-15.054,11.55], [-14.239,11.581], [-14.255,10.543],
  [-8.884,10.495], [-8.894,11.595], [-8.133,11.556], [-8.148,10.516],
  [-2.975,10.542], [-2.946,11.521], [-2.128,11.519], [-2.146,10.51],
  [3.137,10.518], [3.122,11.555], [3.936,11.584], [3.938,10.546],
  [9.382,10.602], [9.392,11.61], [10.251,11.582], [10.274,10.642],
  [11.322,10.698], [11.266,9.812], [10.128,9.84], [10.129,4.556],
  [17.176,4.418], [17.186,6.934], [16.721,7.7], [17.486,8.227],
  [17.952,7.525], [21.236,7.493], [22.33,8.31], [22.754,7.634],
  [21.956,7.102], [21.837,1.923], [23.812,1.236], [24.619,2.084],
  [25.165,1.58], [24.342,0.731], [25.638,-0.633], [26.761,-0.473],
  [26.85,-1.187], [25.716,-1.379], [25.767,-3.607], [26.893,-3.981],
  [26.726,-4.567], [25.817,-4.262], [24.525,-5.761], [25.218,-6.596],
  [24.679,-7.035], [23.956,-6.141], [22.181,-6.784], [22.188,-8.01],
  [21.466,-7.966], [21.446,-6.9], [18.33,-6.94], [18.336,-8.04],
  [17.628,-8.027], [17.623,-6.959], [14.455,-6.973], [14.464,-8.074],
  [13.774,-8.089], [13.743,-6.991], [10.229,-7.014], [10.236,-8.995],
  [11.274,-9.003], [11.27,-9.79], [10.223,-9.783], [10.222,-10.948],
  [9.452,-10.941], [9.442,-9.684], [4.018,-9.642], [4.011,-10.744],
  [3.183,-10.743], [3.196,-9.61], [-1.853,-9.619], [-1.841,-10.751],
  [-2.701,-10.723], [-2.709,-9.623], [-7.777,-9.602], [-7.769,-10.703],
  [-8.626,-10.705], [-8.63,-10.046], [-8.94,-10.082], [-8.906,-13.413],
  [-13.406,-13.392], [-13.403,-10.055], [-13.683,-10.087], [-13.685,-10.749],
  [-14.542,-10.688], [-14.535,-9.65], [-20.099,-9.623], [-20.085,-10.912],
  [-20.922,-10.945], [-20.924,-9.685], [-22.076,-9.659], [-22.061,-9.029],
  [-20.883,-9.02], [-20.878,-5.559], [-22.766,-5.553], [-23.356,-6.031],
  [-24,-5.286], [-22.986,-4.383],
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

const nave=roof(rect(-21.33,-9.76,10.40,1.89),10.10,rect(-20.99,-4.24,10.32,-3.54),18.44);
const northAisle=roof(rect(-21.30,.73,10.33,10.67),9.87,rect(-21.22,5.28,10.29,6.03),17.57);
const choir=roof([[9.20,-7.09],[21.99,-7.02],[24.26,-6.16],[25.85,-4.30],[25.84,-.70],[24.05,1.31],[21.78,2.14],[9.22,2.67]],
 8.53,rect(9.26,-3.21,22.79,-2.54),15.22);
const sacristy=roof(rect(17.06,1.74,22.11,7.65),6.12,rect(19.39,2.05,20.06,7.56),10.32);
const connectors=[
 roof(rect(9.67,1.72,17.29,4.66),3.93,rect(9.75,2.77,17.22,3.36),5.35),
 roof(rect(-13.49,-13.49,-8.84,-9.50),4.61,rect(-11.46,-13.34,-10.82,-9.46),6.25),
];
const tower=tiers([[.72,rect(-23.11,-5.68,-16.87,.98)],[8.39,rect(-23.08,-5.64,-16.94,.96)],
 [8.98,rect(-23.13,-5.68,-16.90,.98)],[15.43,rect(-23.02,-5.57,-17.02,.92)],
 [16.04,rect(-23.06,-5.60,-16.96,.97)],[23.19,rect(-22.98,-5.51,-17.12,.84)],
 [23.86,rect(-23.04,-5.57,-17.07,.91)],[28.93,rect(-22.94,-5.41,-17.21,.77)],
 [29.41,rect(-23.03,-5.50,-17.13,.85)],[30.08,rect(-22.89,-5.36,-17.22,.72)]]);
const lantern=radial([-20.88,-3.01],8,[[29.10,2.16],[30.58,2.15],[32.74,1.73],[33.84,1.64],
 [34.48,1.80],[35.09,1.37],[35.53,.76],[topNap,.45]],Math.PI/8);
const piers=[
 ...[-20.65,-14.13,-8.21,-2.29,3.61,9.82].map(x=>tiers([[.73,rect(x-.56,-10.99,x+.56,-9.04)],
 [8.09,rect(x-.5,-10.64,x+.50,-9.32)],[10.11,rect(x-.32,-9.90,x+.32,-9.49)]])),
 ...[-20.74,-14.66,-8.52,-2.54,3.52,9.82].map(x=>tiers([[.72,rect(x-.55,10.10,x+.55,11.65)],
 [8.07,rect(x-.5,10.23,x+.50,11.47)],[9.98,rect(x-.31,10.36,x+.31,10.88)]])),
 ...[[14.10,-7.63],[18.00,-7.54],[21.81,-7.47],[24.79,-6.34],[26.17,-4.10],[26.17,-.87],[24.55,1.45]].map(([x,y])=>
  tiers([[.72,rect(x-.55,y-.60,x+.55,y+.60)],[6.79,rect(x-.46,y-.51,x+.46,y+.51)],
   [8.47,rect(x-.29,y-.31,x+.29,y+.31)]])),
 ...[[-22.84,-5.40],[-22.89,.55]].map(([x,y])=>
  tiers([[.74,rect(x-1.29,y-.78,x+.90,y+.78)],[12.80,rect(x-1.10,y-.63,x+.83,y+.62)],
   [18.10,rect(x-.53,y-.39,x+.53,y+.39)]])),
];
const cuts=[
 arch([-22.98,-2.35],-90,1.63,.98,6.11,.63),
 ...[-4.22,-2.39,-.55].map(y=>arch([-22.82,y],-90,1.02,24.01,27.98,.54)),
 ...[-21.62,-20.06,-18.42].flatMap(x=>[arch([x,-5.31],0,1.05,24.02,27.97,.50),arch([x,.69],180,1.02,24.02,27.97,.50)]),
 ...[[-22.81,-2.37,-90],[-20.04,-5.30,0],[-20.00,.67,180]].map(([x,y,a])=>rose([x,y],a,.46,29.34,.33)),
 ...[-17.63,-11.30,-5.25,.71,6.46].flatMap((x,i)=>[
  ...(i===1?[]:[arch([x,-9.58],0,2.10,3.07,10.51,.64)]),
  arch([x,10.51],180,2.11,3.21,10.55,.65),
 ]),
 ...[11.53,16.12,20.07,23.12].map(x=>arch([x,-6.94+(x>22?.21:0)],0,1.74,3.34,8.84,.59)),
 ...[[25.68,-2.17,90],[24.97,-5.22,53],[24.69,.13,127]].map(([x,y,a])=>arch([x,y],a,1.53,3.43,8.95,.58)),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return roundArch([-20.88+1.68*Math.cos(t),-3.01+1.68*Math.sin(t)],a,.86,31.54,33.58,.44);}),
];
const church=finish(footprint,[nave,northAisle,choir,sacristy,...connectors,tower,lantern,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-oude-tonge",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk",
    origin: [73786.396,412000.46],
    xAxis: [0.993550286,-0.1133923686],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0580100000240494","NL.IMBAG.Pand.0580100000247875"],
    description: "Laatgotische kerk aan de Kerkring met hoge noordbeuk, lager vijfzijdig koor, sacristie en westtoren met lantaarn.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 36.071,
      estimatedSpireNapM: topNap,
      modelHeightM: 35.038,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000240494",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31708",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31709",
      "https://hervormdoudetonge.nl/kerkgebouw/",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Oude-Tonge)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000247875",
    ],
  },
});
