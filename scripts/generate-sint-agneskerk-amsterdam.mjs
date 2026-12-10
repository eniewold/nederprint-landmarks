import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.526;
const topNap = 40.86;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-19.953,11.226], [-26.057,11.202], [-26.055,10.605], [-25.945,10.604],
  [-25.948,6.47], [-26.227,6.469], [-26.227,6.03], [-28.676,6.027],
  [-28.672,2.286], [-28.942,2.289], [-28.944,2.239], [-29.593,2.245],
  [-29.598,1.594], [-28.949,1.589], [-28.972,-1.53], [-29.623,-1.525],
  [-29.628,-2.175], [-28.977,-2.181], [-28.977,-2.231], [-28.666,-2.232],
  [-28.663,-5.982], [-26.23,-5.991], [-26.231,-6.432], [-25.954,-6.432],
  [-25.957,-10.554], [-26.066,-10.554], [-26.063,-11.545], [-25.073,-11.54],
  [-25.073,-11.43], [-21.063,-11.418], [-21.063,-11.527], [-20.316,-11.526],
  [-20.31,-14.29], [-19.031,-15.556], [-17.204,-15.523], [-15.906,-14.27],
  [-15.941,-11.627], [-2.389,-11.58], [-2.392,-15.453], [-0.3,-15.448],
  [-0.3,-15.556], [12.136,-15.538], [12.14,-15.317], [17.467,-15.321],
  [17.459,-14.942], [17.781,-14.943], [17.777,-14.782], [17.996,-14.703],
  [18.2,-14.585], [18.379,-14.435], [18.533,-14.254], [18.597,-14.154],
  [18.697,-13.936], [18.759,-13.704], [18.777,-13.465], [20.247,-13.47],
  [20.248,-13.261], [20.441,-13.235], [20.563,-13.191], [20.676,-13.128],
  [20.775,-13.045], [20.86,-12.946], [20.951,-12.775], [20.996,-12.586],
  [20.996,-12.455], [20.956,-12.261], [20.902,-12.141], [20.783,-11.984],
  [20.627,-11.861], [20.444,-11.787], [20.248,-11.76], [20.25,-11.6],
  [20.538,-11.443], [20.812,-11.263], [21.068,-11.059], [21.308,-10.835],
  [21.527,-10.59], [21.725,-10.329], [21.899,-10.052], [22.051,-9.76],
  [22.176,-9.456], [22.274,-9.145], [22.346,-8.825], [22.391,-8.493],
  [22.409,-8.159], [22.396,-7.826], [22.355,-7.495], [22.284,-7.168],
  [22.185,-6.847], [22.059,-6.539], [21.909,-6.241], [21.73,-5.956],
  [21.529,-5.69], [21.307,-5.441], [23.168,-5.443], [23.209,-3.858],
  [23.569,-3.781], [23.923,-3.673], [24.264,-3.531], [24.591,-3.358],
  [24.901,-3.158], [25.191,-2.928], [25.458,-2.675], [25.701,-2.396],
  [25.896,-2.128], [26.069,-1.845], [26.218,-1.55], [26.341,-1.242],
  [26.439,-0.927], [26.51,-0.602], [26.554,-0.274], [26.572,0.057],
  [26.561,0.387], [26.525,0.752], [26.454,1.109], [26.351,1.461],
  [26.217,1.8], [26.052,2.127], [25.858,2.438], [25.636,2.729],
  [25.399,2.988], [25.141,3.224], [24.861,3.438], [24.565,3.627],
  [24.254,3.789], [23.929,3.922], [23.592,4.027], [23.25,4.101],
  [23.252,5.88], [26.536,5.866], [26.464,14.878], [-0.894,15.001],
  [-0.904,11.185],
];
const towerFootprint = [[-35.2316,-10.0915],[-35.197,-15.5652],[-29.7123,-15.5558],[-29.7456,-10.0816]];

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

function domedApse(center, radius, sides, eaves, top) {
  return radial(center,sides,[[groundHeight+base,radius],[eaves,radius],
    [eaves+.27,radius*.98],[(eaves+top)/2,radius*.72],[top,.56]]);
}

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-26.48,-6.69,23.98,7.11),17.95,rect(-26.41,-.09,23.98,.14),22.03);
const aisles = [
  roof(rect(-26.15,-11.70,13.47,-5.56),8.43,rect(-26.06,-6.54,13.43,-6.37),12.07),
  roof(rect(-26.12,5.75,13.2,11.56),8.65,rect(-26.10,6.53,13.18,6.72),12.09),
];
const transept = [
  roof(rect(-1.83,-12.59,12.95,.35),17.86,rect(5.74,-12.51,6.06,.31),22.07),
  roof(rect(-1.39,-.10,12.91,13.19),18.21,rect(5.75,-.10,6.05,13.14),22.09),
  roof(rect(-2.51,-15.60,12.33,-10.80),8.69,rect(5.87,-15.59,6.1,-10.82),12.05),
];
const choir = [
  domedApse([22.62,.12],4.06,22,13.66,18.13),
  radial([22.99,.13],10,[[16.83,1.08],[21.98,1.08],[22.83,1.16],[24.33,.79],[25.26,.39]]),
  domedApse([19.04,-8.19],3.40,16,6.9,9.23),
  radial([19.22,-11.47],10,[[.25,1.58],[13.2,1.58],[13.87,1.66],[17.84,.39]]),
  roof(rect(12.37,-12.96,19.40,-6.60),11.75,rect(15.71,-9.41,16.18,-9.20),15.57),
  roof(rect(12.42,6.42,21.46,12.29),12.44,rect(15.32,8.52,16.87,8.77),15.62),
  roof(rect(20.9,5.75,26.61,14.98),8.69,rect(24.11,8.12,24.38,12.94),11.40),
];
const lowParts = [
  roof(rect(-29.75,-6.17,-25.90,6.14),5.91,rect(-29.64,-.10,-25.92,.17),9.19),
  roof(rect(-29.77,-2.25,-26.32,2.29),6.02,rect(-29.74,-.08,-26.34,.16),9.33),
  roof(rect(-20.37,-15.60,-15.85,-11.09),5.63,rect(-18.31,-14.10,-18.04,-11.13),8.24),
  roof(rect(-.98,10.73,18.49,15.10),8.31,rect(-.89,12.16,18.42,12.36),11.72),
  prism(rect(-2.52,-15.54,-.27,-11.36),base,z(4.61)),
  roof(rect(11.02,-15.63,19.08,-12.75),6.41,rect(11.03,-13.10,19.05,-12.89),8.86),
];
const churchCuts = [
  ...[-4.31,0,4.35].map(y=>arch([-28.71,y],-90,y===0?2.36:1.55,1.30,y===0?5.58:4.84,.66)),
  ...[-3.14,0,3.10].map(y=>arch([-26.49,y],-90,1.39,10.23,16.8,.72)),
  ...[-21.45,-16.50,-11.55,-6.56].flatMap(x=>[
    arch([x,-11.56],0,1.59,2.82,7.66,.58),
    arch([x,11.13],180,1.58,2.81,7.68,.58),
    arch([x,-6.53],0,1.42,12.29,17.00,.62),
    arch([x,6.96],180,1.42,12.29,17.00,.61),
  ]),
  ...[1.47,5.93,10.44].flatMap(x=>[
    arch([x,-15.50],0,1.71,2.73,8.68,.53),
    arch([x,-12.44],0,1.77,11.56,17.39,.68),
  ]),
  arch([26.51,.1],90,1.70,6.14,12.47,.66),
  arch([25.78,-2.27],52,1.18,7.02,12.29,.58),
  arch([25.52,2.80],128,1.18,7.02,12.29,.58),
];
const church = finish(footprint,[nave,...aisles,...transept,...choir,...lowParts],churchCuts);

const towerCenter = [-32.48,-12.82];
const towerFoot = rect(-35.25,-15.59,-29.68,-10.05);
const shaft = rect(-34.81,-15.18,-30.12,-10.45);
const belfry = rect(-34.80,-15.16,-30.15,-10.47);
const towerMass = tiers([
  [groundHeight + base,towerFoot],[25.75,shaft],[34.11,shaft],
  [34.66,belfry],[36.55,belfry],[39.96,rect(-32.97,-13.31,-31.99,-12.33)],
  [topNap,rect(-32.94,-13.28,-32.02,-12.36)],
]);
const towerCuts = [0,90,180,270].flatMap(direction => {
  const angle=direction*Math.PI/180;
  const outer=[towerCenter[0]+2.40*Math.sin(angle),towerCenter[1]-2.40*Math.cos(angle)];
  return [
    ...[7.94,15.23,22.53].map(h=>arch(outer,direction,.73,h,h+2.30,.64)),
    ...[-1.28,0,1.28].map(offset=>arch([outer[0]+offset*Math.cos(angle),outer[1]+offset*Math.sin(angle)],
      direction,.76,33.18,36.03,.62)),
    rose(outer,direction,.89,30.77,.51),
  ];
});
const tower = finish(towerFootprint,[towerMass],towerCuts);

const nodes = [["building:kerk", church], ["building:toren", tower]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-agneskerk-amsterdam",
  base,
  nodes,
  catalog: {
    name: "Sint-Agneskerk",
    origin: [118950.128,484841.428],
    xAxis: [0.92140508,0.38860349],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012166358","NL.IMBAG.Pand.0363100012197426"],
    description: "Neoromaanse kruisbasiliek met rond koor en vrijstaande vierkante klokkentoren aan de Amstelveenseweg.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 40.478,
      estimatedSpireNapM: topNap,
      modelHeightM: 40.334,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012166358",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012197426",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/505910",
      "https://amsterdamopdekaart.nl/1850-1940/Amstelveenseweg/Agneskerk",
      "https://deanderekaart.amsterdam/en/map/AGN01-st-agnes-ciborium"
    ],
  },
});
