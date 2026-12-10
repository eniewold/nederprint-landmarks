import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 3.331;
const topNap = 42.24;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [4.068,10.095], [4.067,9.194], [1.097,9.195], [1.097,9.715],
  [-0.253,9.714], [-0.253,11.063], [-1.053,11.063], [-1.054,9.715],
  [-9.204,9.716], [-9.204,11.066], [-10.004,11.066], [-10.004,9.717],
  [-13.628,9.717], [-14.028,10.411], [-14.721,10.009], [-14.32,9.316],
  [-15.645,7.021], [-16.445,7.021], [-16.444,6.221], [-15.645,6.222],
  [-14.487,4.217], [-16.555,2.149], [-17.802,2.666], [-18.109,1.926],
  [-16.86,1.41], [-16.861,-1.84], [-18.108,-2.357], [-17.801,-3.096],
  [-16.554,-2.579], [-14.483,-4.651], [-15.629,-6.709], [-16.429,-6.71],
  [-16.429,-7.508], [-15.629,-7.508], [-14.307,-9.801], [-14.705,-10.495],
  [-14.012,-10.891], [-13.613,-10.198], [-9.964,-10.189], [-9.96,-11.539],
  [-9.161,-11.537], [-9.163,-10.187], [-1.012,-10.177], [-1.01,-11.527],
  [-0.21,-11.527], [-0.212,-10.177], [1.138,-10.173], [1.137,-9.623],
  [4.237,-9.62], [4.234,-6.439], [4.755,-6.439], [4.754,-5.089],
  [8.503,-5.087], [8.505,-6.437], [9.304,-6.437], [9.304,-5.088],
  [13.055,-5.087], [13.054,-8.637], [12.255,-8.637], [12.254,-9.548],
  [13.155,-9.547], [13.155,-10.347], [13.955,-10.347], [13.954,-9.547],
  [17.323,-9.547], [17.323,-10.347], [18.105,-10.346], [18.103,-9.447],
  [19.004,-9.447], [19.005,-8.666], [18.205,-8.666], [18.205,-5.325],
  [19.005,-5.325], [19.003,-4.536], [18.205,-4.536], [18.205,3.844],
  [19.005,3.844], [19.005,4.644], [18.205,4.644], [18.205,5.443],
  [17.405,5.443], [17.406,4.644], [13.845,4.643], [13.845,6.024],
  [11.965,6.024], [11.965,10.003],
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

const nave=roof(rect(-11.98,-5.22,18.48,5.51),14.11,rect(-11.42,-.57,18.44,-.26),22.54);
const streetGable=roof(rect(17.37,-5.13,18.52,4.77),14.43,rect(17.41,-.89,18.49,.05),23.31);
const crossWing=roof(rect(-10.49,-10.26,1.67,9.81),13.56,rect(-5.27,-10.23,-4.76,9.78),22.52);
const crossEnds=[
  roof(rect(-10.23,-10.23,1.20,-9.41),13.99,rect(-5.39,-10.22,-4.71,-9.43),22.68),
  roof(rect(-10.25,8.94,1.19,9.80),13.99,rect(-5.38,8.96,-4.72,9.79),22.65),
];
const choir=roof([[-12.17,-5.17],[-14.62,-4.69],[-16.84,-2.61],[-16.93,2.18],
  [-14.62,4.28],[-12.11,5.35],[-9.96,5.31],[-9.97,-5.23]],14.28,
  rect(-12.72,-.63,-10.22,-.24),22.49);
const chapels=[
  roof([[-16.55,-7.12],[-14.68,-10.70],[-10.09,-10.29],[-8.75,-9.39],[-8.75,-5.11],[-14.53,-5.0]],
    9.65,rect(-13.08,-7.91,-10.53,-7.00),14.20),
  roof([[-16.50,6.51],[-14.70,10.38],[-10.52,10.20],[-8.74,9.48],[-8.74,4.72],[-13.65,4.55]],
    9.46,rect(-13.33,6.90,-10.97,7.60),14.19),
  prism(rect(-.30,-10.24,4.81,-4.96),base,z(7.10)),
  prism(rect(-.28,5.36,13.89,10.13),base,z(7.26)),
  roof(rect(4.02,8.48,12.05,10.16),9.33,rect(4.10,9.42,11.97,9.74),12.84),
];
const towerCenter=[15.48,-6.99];
const tower=[
  tiers([[3.16,rect(12.19,-9.65,18.33,-4.64)],[20.33,rect(12.24,-9.65,18.33,-4.61)],
    [21.72,rect(12.49,-9.50,18.32,-4.72)],[25.35,rect(12.49,-9.50,18.32,-4.72)],
    [26.31,rect(12.35,-9.62,18.40,-4.60)],[27.58,rect(12.35,-9.62,18.40,-4.60)],
    [29.04,circle(towerCenter,2.53,8,Math.PI/8)]]),
  radial(towerCenter,8,[[28.32,2.51],[30.13,2.29],[31.48,1.78],[topNap-9.0,1.37],
    [topNap-3.20,.69],[topNap,.35]],Math.PI/8),
  ...[13.14,17.84].flatMap(x=>[-9.21,-5.12].map(y=>
    radial([x,y],8,[[24.45,.24],[25.30,.72],[27.97,.72],[30.34,.53],[32.01,.36]],Math.PI/8))),
];
const buttresses=[
  ...[-9.59,-.60].flatMap(x=>[-1,1].map(s=>roof(rect(x-.44,s<0?-11.61:9.43,x+.44,s<0?-9.78:11.13),12.45,
    rect(x-.40,s<0?-10.33:9.67,x+.41,s<0?-9.81:10.20),16.35))),
  ...[5.10,8.91].map(x=>roof(rect(x-.43,-6.49,x+.43,-4.96),12.64,
    rect(x-.39,-5.53,x+.40,-5.03),14.38)),
  ...[-2.65,2.19].map(y=>roof(rect(-18.15,y-.44,-16.37,y+.45),12.68,rect(-16.99,y-.40,-16.40,y+.40),15.81)),
];
const dormers=[-1.09,4.73,9.35,13.49].flatMap(x=>[-1,1].map(s=>
  roof(rect(x-.56,s<0?-3.66:2.27,x+.56,s<0?-2.41:3.58),17.81,
    rect(x-.13,s<0?-3.46:2.31,x+.13,s<0?-2.42:3.44),20.31)));
const cuts=[
  arch([18.21,-.37],90,1.97,3.39,7.18,.60),
  arch([18.21,-.37],90,2.36,8.58,14.95,.62),
  ...[-2.13,1.37].map(y=>arch([18.21,y],90,.91,16.35,18.05,.51)),
  rose([18.21,-.39],90,.61,20.01,.55),
  arch([18.21,-7.30],90,1.11,6.96,13.13,.52),
  rose([18.27,-7.13],90,.59,22.58,.46),
  ...[-8.40,-6.37].flatMap(y=>[
    arch([18.31,y],90,.78,23.44,25.15,.42),
    arch([12.51,y],-90,.78,23.44,25.15,.49),
  ]),
  ...[14.28,16.40].flatMap(x=>[
    arch([x,-9.59],0,.78,23.41,25.16,.45),
    arch([x,-4.66],180,.78,23.43,25.16,.44),
  ]),
  ...[2.32,5.74,9.55,13.06].flatMap(x=>[
    arch([x,-5.09],0,1.19,8.39,13.18,.49),
    arch([x,5.35],180,1.18,8.40,13.18,.64),
  ]),
  ...[-7.61,-4.97,-2.33].flatMap(x=>[
    arch([x,-10.18],0,1.36,7.57,14.96,.55),
    arch([x,9.71],180,1.37,7.54,14.95,.55),
  ]),
  rose([-5.05,-10.18],0,.69,17.08,.56),
  rose([-5.05,9.72],180,.69,17.08,.55),
  arch([-16.86,-.30],-90,1.28,9.02,14.12,.54),
  ...[[ -15.96,-3.39,-46],[-15.98,3.05,-132],[-13.96,-9.84,0],[-13.88,9.73,180]].map(([x,y,a])=>
    arch([x,y],a,1.08,7.38,12.20,.47)),
  ...[2.53,6.10,9.71].map(x=>squareNiche([x,9.86],180,.99,4.50,6.80,.58)),
];
const church=finish(footprint,[nave,streetGable,crossWing,...crossEnds,choir,...chapels,...tower,...buttresses,...dormers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "onze-lieve-vrouw-onbevlekt-ontvangen-wijhe",
  base,
  nodes,
  catalog: {
    name: "Onze Lieve Vrouw Onbevlekt Ontvangen",
    origin: [206205.91,489601.397],
    xAxis: [0.2150173136,-0.9766102369],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1773100000006287"],
    description: "Neogotische kruiskerk met driehoekige topgevels, hoekspitsen, zijkapellen en de na 2011 herbouwde torenspits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 41.691,
      estimatedSpireNapM: topNap,
      modelHeightM: 38.909,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1773100000006287",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521742",
      "https://www.ahn.nl/dataroom",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1",
      "https://kennis.cultureelerfgoed.nl/index.php/Complexen/521741",
      "https://www.openmonumentendag.nl/monument/onze-lieve-vrouw-onbevlekt-ontvangen/",
      "https://www.fundainbusiness.nl/religieus/wijhe/object-89551983-stationsweg-9/",
      "https://www.destentor.nl/olst-wijhe/stationsbuurt-wijhe-teleurgesteld-onzekerheid-groeit-na-mislopen-kerkkoop~a9614269/",
    ],
  },
});
