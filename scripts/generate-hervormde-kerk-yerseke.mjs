import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.278;
const topNap = 31.15;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [10.644,14.793], [9.723,14.909], [9.628,14.242], [7.735,13.781],
  [7.278,14.455], [6.488,13.914], [6.949,13.235], [5.005,11.682],
  [4.267,12.595], [3.266,11.781], [4.027,10.841], [2.176,9.331],
  [1.511,10.151], [0.471,9.303], [1.037,8.603], [-1.553,6.492],
  [-3.728,9.246], [-2.76,10.018], [-3.564,11.033], [-4.437,10.339],
  [-6.708,13.218], [-5.963,13.808], [-6.507,14.497], [-7.23,13.925],
  [-7.942,14.826], [-8.64,14.27], [-7.982,13.438], [-14.078,8.603],
  [-14.719,9.413], [-15.363,8.903], [-14.73,8.103], [-15.552,7.452],
  [-15.024,6.786], [-14.226,7.418], [-11.885,4.463], [-12.684,3.83],
  [-12.48,3.572], [-15.67,1.046], [-16.235,1.759], [-16.887,1.243],
  [-16.228,0.411], [-16.934,-0.147], [-16.425,-0.789], [-15.72,-0.231],
  [-13.354,-3.218], [-14.059,-3.777], [-13.551,-4.419], [-12.845,-3.861],
  [-11.356,-5.742], [-14.475,-8.212], [-11.992,-11.348], [-8.872,-8.878],
  [-7.382,-10.76], [-8.087,-11.319], [-7.579,-11.961], [-6.873,-11.402],
  [-4.507,-14.39], [-5.213,-14.949], [-4.705,-15.591], [-3.999,-15.032],
  [-3.34,-15.864], [-2.689,-15.348], [-3.254,-14.634], [-0.064,-12.107],
  [0.141,-12.366], [0.94,-11.733], [3.189,-14.573], [2.39,-15.206],
  [2.911,-15.864], [3.71,-15.231], [4.102,-15.726], [4.595,-15.333],
  [4.365,-15.045], [10.629,-10.044], [11.029,-10.548], [11.926,-9.833],
  [11.567,-9.382], [12.063,-8.984], [10.074,-6.476], [12.624,-4.439],
  [13.581,-4.292], [13.75,-3.708], [13.161,-3.542], [13.742,-3.085],
  [11.263,0.065], [13.2,1.591], [11.799,3.38], [13.795,4.954],
  [14.324,4.275], [15.115,4.9], [14.376,5.851], [14.751,7.441],
  [15.985,7.378], [16.038,8.219], [14.969,8.273], [14.7,10.111],
  [15.609,10.655], [15.216,11.326], [14.542,10.92], [12.832,12.6],
  [13.6,13.7], [12.968,14.138], [12.56,13.554], [10.501,13.802],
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

const rotateToBag=(part)=>part.rotate([0,0,39]);
const nave=roof(rect(-12.65,-5.59,14.17,6.13),11.78,rect(-12.60,.54,14.11,.94),22.98);
const choir=roof([[11.00,-5.43],[14.79,-4.93],[17.47,-3.43],[18.32,-1.30],[18.46,2.38],[16.82,4.45],[14.46,6.04],[11.00,6.10]],11.24,
  rect(11.62,.50,13.50,1.01),22.89);
const crossWing=roof(rect(-6.77,-14.86,3.83,15.85),11.82,rect(-1.96,-14.84,-1.51,15.80),22.68);
const gables=[-1,1].map(s=>roof(rect(-6.83,s<0?-14.82:14.48,3.88,s<0?-13.50:15.78),12.36,
  rect(-2.10,s<0?-14.81:14.52,-1.41,s<0?-13.53:15.77),23.16));
const annexes=[
  roof(rect(-13.33,-9.39,-6.31,9.20),8.93,rect(-7.21,-9.36,-6.36,9.17),11.89),
  roof(rect(-13.34,6.73,-6.32,10.83),8.81,rect(-12.92,6.78,-6.36,7.36),11.74),
  roof(rect(-16.55,-1.36,-12.21,2.84),6.70,rect(-16.49,.62,-12.26,1.14),9.12),
  roof(rect(3.50,-11.43,8.82,-4.14),8.70,rect(3.56,-8.72,8.57,-7.96),12.25),
  prism(rect(8.63,-7.11,11.35,-4.12),base,z(5.82)),
];
const buttresses=[
  ...[[6.88,6.23],[10.59,6.29],[14.22,6.07],[17.02,4.88],[18.53,2.03],[18.32,-.90],[16.99,-3.67],
  [-12.66,9.98],[-12.70,5.44],[-12.77,-4.18],[-12.83,-8.76],[-6.20,15.81],[2.85,15.82],[-6.55,-14.02],[2.52,-14.51]].map(([x,y])=>
    tiers([[2.05,rect(x-.46,y-.46,x+.46,y+.46)],[8.01,rect(x-.43,y-.44,x+.43,y+.44)],
      [11.06,rect(x-.29,y-.31,x+.29,y+.31)]])),
];
const lantern=radial([-1.66,.99],8,[[18.88,1.58],[24.00,1.54],[26.31,1.43],[27.21,1.49],
  [27.85,1.23],[28.71,1.32],[29.67,.88],[30.36,.42],[topNap,.36]],Math.PI/8);
const cuts=[
  ...[5.08,8.83,12.54].flatMap(x=>[
    arch([x,6.02],180,1.48,4.91,11.19,.54),
    ...(x<10?[]:[arch([x,-4.86],0,1.46,5.13,11.29,.52)]),
  ]),
  ...[[18.13,.14,90],[17.68,3.37,129],[16.62,4.57,144],[16.89,-3.38,53]].map(([x,y,a])=>arch([x,y],a,1.25,5.20,10.76,.56)),
  ...[-4.74,-1.50,1.70].flatMap(x=>[
    arch([x,-14.45],0,1.35,5.20,12.15,.59),
    arch([x,15.52],180,1.35,5.20,12.11,.60),
  ]),
  ...[-6.92,-2.63,5.76,9.42].map(y=>arch([-12.44,y],-90,1.31,4.48,10.31,.53)),
  arch([-16.42,.73],-90,1.14,2.50,5.98,.59),
  ...[0,45,90,135,180,225,270,315].map(a=>{
    const t=(a-90)*Math.PI/180;
    return roundArch([-1.66+1.33*Math.cos(t),.99+1.33*Math.sin(t)],a,.70,24.54,26.49,.46);
  }),
];
const church=finish(footprint,[nave,choir,crossWing,...gables,...annexes,...buttresses,lantern].map(rotateToBag),cuts.map(rotateToBag));

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-yerseke",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk (Sint-Odulphuskerk)",
    origin: [62096.931,390111.728],
    xAxis: [0.783964728,-0.6208053682],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0703100000030883"],
    description: "Gotische kerk met dwarsarmen, veelhoekig koor, sacristie en een bekroonde dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 31.037,
      estimatedSpireNapM: topNap,
      modelHeightM: 28.872,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000030883",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32427",
      "https://commons.wikimedia.org/wiki/Category:Odulphuskerk_(Yerseke)",
      "https://www.monumenten.nl/monument/32427",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
    ],
  },
});
