import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-jozefkerk-nieuw-namen';
const origin = [69488, 367759];
const angle = -5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.94;
const base = -.54;
const bag = 'NL.IMBAG.Pand.0677100000607358';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(48)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function pointed(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r,sill],[r,sill],[r,spring,true],
    [0,tip,true],[-r,spring,true]], depth);
}

function oculus(face, centre, nap, radius, depth) {
  const profile = Array.from({length: 12}, (_, i) => {
    const angle = 2 * Math.PI * i / 12;
    return [radius * Math.cos(angle), nap + radius * Math.sin(angle), i > 0 && i < 6];
  });
  return opening(face, centre, profile, depth);
}

function octagon(cx, cy, r, k = r * .46) {
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}

const nave = roofed([[-7.04,-15.10],[-3.61,-15.05],[-1.60,-17.42],[-1.75,-21.76],
  [-.91,-22.19],[.48,-23.53],[1.24,-24.19],[4.48,-24.18],[5.80,-21.83],
  [5.82,-17.48],[9.11,-15.42],[11.68,-15.10],[11.70,19.41],[4.69,19.96],
  [.44,19.71],[-6.85,19.65]], [[.961,-.006,18.293],[-.964,.006,22.768],
  [.53,1.43,51.25],[-.63,1.40,53.42]]);

function sideGable(x0, x1, y0, y1, ridgeY, ridgeNap, slope) {
  return roofed(rectangle(x0,x1,y0,y1), [
    [0,slope,ridgeNap-slope*ridgeY], [0,-slope,ridgeNap+slope*ridgeY],
  ]);
}

const naveGables = [];
const buttresses = [];
const windows = [];
const sides = [
  { wall: -6.86, inner: -4.43, outer: -7.33, ridges: [-1.08,3.98,8.90,13.93], seams: [1.32,6.39,11.38,16.32], side: -1 },
  { wall: 11.74, inner: 9.40, outer: 12.21, ridges: [-1.21,3.80,8.81,13.78], seams: [1.34,6.35,11.33,16.40], side: 1 },
];
for (const {wall,inner,outer,ridges,seams,side} of sides) {
  const x0 = Math.min(wall,inner);
  const x1 = Math.max(wall,inner);
  for (const y of ridges) {
    naveGables.push(sideGable(x0,x1,y-2.52,y+2.52,y,14.53,1.22));
    const face = side === 1 ? facade([wall,y-2.50],[wall,y+2.50])
      : facade([wall,y+2.50],[wall,y-2.50]);
    windows.push(pointed(face,2.50,1.60,6.45,11.30,13.19,.47));
  }
  for (const y of seams) {
    buttresses.push(roofed(rectangle(Math.min(outer,wall-.24),Math.max(outer,wall+.25),y-.31,y+.31),
      [[-.87*side,0,11.67+.87*side*wall]]));
  }
}

const transepts = [];
for (const [outer,inner,side] of [[-8.42,-.75,-1],[13.17,5.42,1]]) {
  for (const y of [-11.74,-6.86]) {
    const x0 = Math.min(outer,inner);
    const x1 = Math.max(outer,inner);
    transepts.push(sideGable(x0,x1,y-2.49,y+2.46,y,18.18,1.646));
    const face = side === 1 ? facade([outer,y-2.45],[outer,y+2.45])
      : facade([outer,y+2.45],[outer,y-2.45]);
    windows.push(pointed(face,2.45,2.36,6.43,13.33,16.29,.50));
  }
}

const rearWestGable = roofed(rectangle(-6.78,-1.47,-16.24,-12.63),
  [[1.64,0,24.405],[-1.64,0,9.613]]);
const rearEastGable = roofed(rectangle(6.39,11.44,-16.20,-12.67),
  [[1.69,0,2.015],[-1.69,0,32.199]]);
const rearWestAnnex = roofed([[-8.04,-21.79],[-1.61,-21.76],[-1.58,-16.00],
  [-6.65,-15.97],[-7.86,-14.97]], [[.001,.01,8.88]]);
const rearEastAnnex = roofed([[5.50,-19.88],[10.91,-19.86],[10.92,-22.01],
  [13.23,-22.00],[13.19,-14.55],[11.38,-14.55],[10.56,-16.08],[5.65,-16.25]],
  [[.001,.01,8.88]]);
const rearEastHip = roofed([[5.66,-19.70],[10.64,-19.72],[11.07,-17.11],
  [11.18,-16.11],[5.70,-16.10]], [[.877,-.042,2.884],[-.004,-1.043,-8.228],[-.05,.966,28.552]]);
const sidePorch = roofed([[-13.06,14.64],[-11.87,14.64],[-11.87,13.86],[-6.64,13.86],
  [-6.64,19.18],[-13.04,19.20]], [[.007,.005,7.631]]);
const frontChapel = roofed([[6.20,18.48],[10.49,18.48],[10.47,20.94],
  [9.47,22.33],[7.46,22.32],[6.15,21.04]], [[-1.277,-.726,39.355],[.546,-1.296,35.666],
  [1.52,-.30,7.73],[-.40,1.56,-13.02]]);

const towerX = 2.37;
const towerY = 21.60;
const shaftOutline = rectangle(.36,4.76,19.19,24.10);
const shaft = prism(shaftOutline,base,height(29.35));
const towerTop = hull([
  ...ring3(rectangle(.39,4.73,19.22,24.07),height(28.87)),
  ...ring3(rectangle(.16,4.96,19.02,24.27),height(29.19)),
  ...ring3(rectangle(.17,4.95,19.01,24.27),height(29.42)),
  ...ring3(octagon(towerX+.013,towerY-.011,1.63,.69),height(32.03)),
  ...ring3(octagon(towerX,towerY,1.51,.64),height(32.88)),
  [towerX,towerY,height(44.87)],
]);
const runner = hull([
  ...ring3(octagon(2.36,-9.38,1.15,.48),height(19.25)),
  ...ring3(octagon(2.36,-9.38,1.10,.47),height(23.62)),
  ...ring3(octagon(2.37,-9.39,.90,.38),height(24.22)),
  [2.41,-9.38,height(29.54)],
]);

const front = facade([4.76,24.10],[.36,24.10]);
const back = facade([.36,19.19],[4.76,19.19]);
const west = facade([.36,24.10],[.36,19.19]);
const east = facade([4.76,19.19],[4.76,24.10]);
const towerFaces = [[front,4.40],[back,4.40],[west,4.91],[east,4.91]];
const spireDormers = towerFaces.map(([face,length]) => {
  const middle = length/2;
  const point = (u,d,z) => [...face(middle+u,d),height(z)];
  return hull([
    point(-.65,-1.50,30.57),point(.65,-1.50,30.57),
    point(-.55,-.32,31.61),point(.55,-.32,31.61),
    point(-.55,-.32,32.57),point(.55,-.32,32.57),
    point(0,-.32,33.87),point(0,-1.33,33.67),
  ]);
});
const frontPorch = roofed(rectangle(1.17,3.94,23.96,24.43),
  [[2.10,0,5.68],[-2.10,0,16.411]]);
windows.push(
  pointed(facade([3.94,24.43],[1.17,24.43]),1.38,1.46,4.57,7.55,8.72,.57),
  pointed(front,2.20,1.63,10.72,15.10,16.70,.47),
  pointed(facade([.34,19.65],[-6.85,19.65]),3.55,1.15,7.24,10.68,11.86,.42),
  pointed(facade([-6.78,-16.24],[-1.47,-16.24]),2.25,.78,11.12,13.43,14.45,.38),
  pointed(facade([6.39,-16.20],[11.44,-16.20]),2.54,.80,11.25,13.61,14.61,.38),
  pointed(facade([10.47,20.94],[9.47,22.33]),.86,.94,6.36,9.43,10.28,.39),
  pointed(facade([7.46,22.32],[6.15,21.04]),.91,.96,6.35,9.17,10.04,.39),
  pointed(facade([9.47,22.33],[7.46,22.32]),1.00,1.03,6.24,9.34,10.28,.42),
  pointed(facade([5.80,-21.83],[4.48,-24.18]),1.38,1.30,8.07,13.77,15.92,.43),
  pointed(facade([4.48,-24.18],[1.24,-24.19]),1.64,1.58,8.04,14.17,16.39,.49),
  pointed(facade([.48,-23.53],[-.91,-22.19]),1.01,1.02,8.36,13.30,15.51,.41),
);
for (const [face,length] of towerFaces) {
  const middle = length/2;
  for (const offset of [-.65,.65]) {
    windows.push(pointed(face,middle+offset,.93,21.09,24.26,25.09,.63));
  }
  windows.push(oculus(face,middle,27.05,.66,.29));
}
for (const [face,length] of [[front,4.4],[west,4.91],[east,4.91]]) {
  for (const offset of [-1.13,-.39,.39,1.13]) {
    windows.push(pointed(face,length/2+offset,.39,17.90,19.77,20.22,.25));
  }
}
const belt = hull([
  ...ring3(rectangle(.405,4.744,19.211,24.061),height(20.35)),
  ...ring3(rectangle(.245,4.904,19.051,24.221),height(20.66)),
  ...ring3(rectangle(.245,4.904,19.051,24.221),height(20.78)),
]);
const building = union([nave,...naveGables,...transepts,...buttresses,
  rearWestGable,rearEastGable,rearWestAnnex,rearEastAnnex,rearEastHip,sidePorch,
  frontChapel,shaft,towerTop,runner,...spireDormers,frontPorch,belt]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Heilige Jozefkerk (Nieuw Namen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14.34,15.22],[-13.94,19.92],[-8.17,6.20],[-8.83,-5.51],[-9.04,-20.56],
      [-1.80,-23.70],[3.25,-25.72],[13.83,-23.02],[14.20,-12.57],[13.49,5.46],[11.02,23.10],
      [3.65,25.10],[-.52,25.22]],
    replacesBuildings: [bag],
    description: 'Kerk aan de Hulsterloostraat met dwarse steekdaken, een dakruiter en een hoge vierkante voortoren met ingesnoerde spits.',
    realWorld: {
      address: 'Hulsterloostraat 76, Nieuw Namen', firstUseYear: 1860, towerYear: 1912,
      bagRegisteredYear: 1865, bagFootprintM2: 893.5, groundNapM: groundNap,
      ridgeNapM: 20.53, nearSpirePeakAhn5NapM: 44.595, spirePeakNapM: 44.87,
      nearRidgeTurretPeakAhn5NapM: 29.228, ridgeTurretPeakNapM: 29.54,
    },
    sources: ['https://www.zeeland.com/nl-nl/visit/725_nl/h-joseph-rooms-katholieke-kerk',
      'https://kerkfotografie.nl/sint-joseph-nieuw-namen/',
      'https://commons.wikimedia.org/wiki/File:Nieuw-Namen_-_Heilige_Jozefkerk_1.jpg',
      'https://www.online-begraafplaatsen.nl/begraafplaats.asp?bgp=4216&command=showbg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0677100000607358',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
