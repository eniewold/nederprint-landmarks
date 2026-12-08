import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'olv-onbevlekt-ontvangen-elandstraatkerk-s-gravenhage';
const origin = [80103, 455095];
const angle = 34.23 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.24;
const base = -.60;
const bag = 'NL.IMBAG.Pand.0518100000216352';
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


const naveFaces = [[1.434,.002,40.226],[-1.432,-.003,24.063]];
const nave = roofed(rectangle(-11.82,.58,-23.9,35.42),naveFaces);
const choir = roofed([[-11.83,-20.71],[.59,-20.72],[.57,-25.72],[-1.86,-28.43],
  [-4.18,-29.46],[-7.04,-29.47],[-9.81,-28.37],[-11.81,-25.79]],
  [...naveFaces,[-.622,1.327,59.517],[.799,1.250,65.759],[-.029,1.357,63.06]]);
const cross = roofed([[-25.05,-6.92],[-22.50,-9.95],[11.28,-9.58],[14.68,-7.12],
  [14.93,-3.93],[14.65,-.76],[11.73,2.50],[-22.15,2.55],[-25.09,.12],[-26.05,-3.69]],
  [[-.003,1.43,37.31],[-.011,-1.427,27.007],[1.447,.507,63.121],[1.162,-.871,52.203],
  [-1.472,-.015,44.992],[-1.001,-1.056,37.083],[-1.063,1.109,45.739]]);
const aisles = [
  roofed(rectangle(-17.40,-11.02,2.53,30.01),[[.557,-.001,24.82]]),
  roofed(rectangle(.24,6.16,2.65,29.92),[[-.538,-.003,18.561]]),
  roofed(rectangle(-20.45,-16.97,7.68,24.07),[[.528,.002,19.214]]),
  roofed(rectangle(6.03,9.23,7.81,24.01),[[-.573,-.002,13.697]]),
  roofed(rectangle(-20.48,-11.57,2.24,8.24),[[-.004,-.585,19.666]]),
  roofed(rectangle(.49,9.24,2.22,8.27),[[.016,-.569,19.647]]),
  roofed(rectangle(-17.35,-11.47,-21.24,-9.64),[[.566,-.013,24.694]]),
  roofed(rectangle(-.05,6.58,-21.21,-9.53),[[-.555,-.008,18.413]]),
  roofed(rectangle(-23.19,-11.27,-15.60,-9.22),[[-.002,.572,23.782]]),
  roofed(rectangle(.46,11.79,-15.34,-9.32),[[.013,.591,23.933]]),
];
const ambulatory = [
  roofed([[-29.28,-3.26],[-27.75,-8.74],[-23.05,-12.53],[-20.97,-11.13],[-20.91,4.52],
    [-22.08,7.76],[-23.29,7.75],[-23.29,4.75],[-27.31,2.09],[-28.22,-.58]],
  [[.510,-.189,28.109],[.206,-.503,20.904],[.363,.282,26.229],[.213,.455,24.318]]),
  roofed([[9.13,-13.02],[11.80,-12.40],[16.69,-8.70],[18.19,-3.97],[16.65,1.51],
    [12.20,4.77],[12.15,7.77],[8.95,7.87]],
  [[-.513,.211,23.925],[-.556,-.228,23.121],[-.227,-.504,18.841],[-.214,.499,22.325]]),
  roofed([[-17.63,-20.81],[3.16,-21.20],[3.00,-26.80],[1.48,-28.88],[-.02,-30.95],
    [-3.19,-32.13],[-5.48,-32.74],[-7.86,-32.24],[-10.97,-30.87],[-14.39,-26.24],
    [-14.45,-24.68],[-17.59,-24.64]],
  [[.204,.378,22.177],[-.158,.516,24.285],[-.435,.236,15.739],[.514,.046,16.829]]),
];
const frontChapels = [
  roofed([[-23.94,26.39],[-22.73,24.42],[-20.75,23.41],[-17.16,23.76],
    [-16.95,28.87],[-20.76,29.45],[-22.72,28.45]],
  [[.015,1.658,-23.434],[.001,-1.763,67.004],[1.676,-.647,71.599],[1.634,1.209,22.294]]),
  roofed([[6.02,23.76],[9.55,23.44],[11.50,24.46],[12.63,26.43],[11.53,28.42],
    [9.56,29.58],[5.87,29.00]],
  [[-.009,1.698,-24.482],[-.018,-1.718,65.928],[-1.774,.717,17.814],[-1.691,-.984,62.218]]),
  roofed(rectangle(-20.57,-17.07,29.11,33.13),[[.551,.101,14.968]]),
  roofed(rectangle(5.77,9.33,29.12,33.12),[[-.588,.106,8.784]]),
  roofed(rectangle(-20.45,-16.97,23.76,30.08),[[.528,.002,19.214]]),
  roofed(rectangle(6.03,9.23,23.78,30.06),[[-.573,-.002,13.697]]),
];
const annexes = [
  roofed(rectangle(-22.64,-17.16,-22.89,-14.13),[[.583,.008,18.632]]),
  roofed(rectangle(-21.31,-17.28,-23.61,-19.76),[[.013,.938,27.13]]),
  roofed(rectangle(5.20,18.72,-27.14,-19.95),[[-.005,-.996,-10.441],[.001,.961,35.199]]),
  roofed(rectangle(12.96,18.70,-37.31,-24.06),[[-.972,-.003,27.801],[1.000,-.002,-2.967]]),
  roofed(rectangle(9.68,13.96,-29.41,-26.46),[[.547,-.16,.629],[-.755,.044,21.606]]),
  roofed(rectangle(6.10,9.39,-20.18,-15.16),[[-.49,.004,11.619]]),
];
const facadeGable = roofed(rectangle(-10.67,-.56,34.41,35.51),
  [[1.45,0,41.823],[-1.45,0,25.457]]);

function tower(x0,x1,y0,y1,peakX,peakY,peakNap,clock) {
  const centreX = (x0+x1)/2;
  const centreY = (y0+y1)/2;
  const outline = rectangle(x0,x1,y0,y1);
  const shaft = prism(outline,base,height(36.75));
  const fleche = hull([
    ...ring3(octagon(centreX,centreY,3.06,1.30),height(35.80)),
    ...ring3(octagon(centreX+.009,centreY-.013,2.24,.963),height(43.89)),
    ...ring3(octagon(centreX-.011,centreY+.007,1.82,.777),height(51.45)),
    [peakX,peakY,height(peakNap)],
  ]);
  const faces = [
    [facade([x1,y1],[x0,y1]),x1-x0],[facade([x0,y0],[x1,y0]),x1-x0],
    [facade([x0,y1],[x0,y0]),y1-y0],[facade([x1,y0],[x1,y1]),y1-y0],
  ];
  const pieces = [shaft,fleche];
  const recesses = [];
  for (const [index,[face,length]] of faces.entries()) {
    const middle = length/2;
    const point = (u,d,z) => [...face(middle+u,d),height(z)];
    pieces.push(hull([
      point(-3.15,-1.34,36.03),point(3.14,-1.34,36.03),
      point(-3.16,-.024,36.03),point(3.16,-.026,36.03),
      point(.012,-.039,44.12),point(-.012,-1.21,44.06),
    ]));
    for (const offset of [-1.66,0,1.66]) {
      recesses.push(pointed(face,middle+offset,1.06,26.80,32.95,34.53,.61));
    }
    const sill = index === 0 ? 13.30 : 14.19;
    const inward = index === 3 && clock || index === 2 && !clock;
    const offsets = index === 0 ? [-1.55,0,1.55] : [-1.25,1.25];
    if (!inward) {
      for (const offset of offsets) {
        recesses.push(pointed(face,middle+offset,1.08,sill,21.02,22.94,.39));
      }
    }
    if (index === 0) {
      for (const offset of offsets) {
        recesses.push(pointed(face,middle+offset,1.04,3.98,10.35,12.41,.42));
        recesses.push(pointed(face,middle+offset,.93,24.10,25.39,26.42,.32));
      }
    }
    if (clock && index === 0) {
      recesses.push(oculus(face,middle,40.44,1.03,.22));
    } else {
      recesses.push(pointed(face,middle,1.39,37.74,40.65,41.70,.30));
    }
    pieces.push(hull([
      point(-.57,-1.46,47.02),point(.57,-1.46,47.02),
      point(-.51,-.82,47.68),point(.51,-.82,47.68),
      point(-.51,-.82,48.45),point(.51,-.82,48.45),
      point(.012,-.84,49.57),point(.015,-1.57,49.80),
    ]));
  }
  return {pieces,recesses};
}

const towers = [
  tower(-17.24,-10.59,29.52,36.04,-13.92,32.82,71.20,true),
  tower(-.63,5.98,29.55,36.06,2.68,32.76,71.14,false),
];

function turret(x,y,r,foot,walk,cap,tip) {
  return hull([
    ...ring3(octagon(x,y,r),height(foot)),
    ...ring3(octagon(x+.008,y-.011,r-.016),height(walk)),
    ...ring3(octagon(x-.009,y-.003,r*.79),height(cap)),
    [x+.015,y-.013,height(tip)],
  ]);
}
const turrets = [
  turret(-5.57,-3.62,1.59,28.10,36.35,38.52,50.85),
  turret(10.07,-13.20,1.31,13.69,22.18,23.12,31.54),
  turret(-21.14,-13.74,1.34,13.72,22.39,23.23,31.76),
];

function pier(from,to,width,topInner,topOuter) {
  const dx = to[0]-from[0];
  const dy = to[1]-from[1];
  const length = Math.hypot(dx,dy);
  const px = dy*width/(2*length);
  const py = -dx*width/(2*length);
  const p = [[from[0]+px,from[1]+py],[from[0]-px,from[1]-py],
    [to[0]-px,to[1]-py],[to[0]+px,to[1]+py]];
  return hull([...ring3(p,base),...ring3(p.slice(0,2),height(topInner)),
    ...ring3(p.slice(2),height(topOuter))]);
}

const piers = [];
for (const y of [8.14,12.69,17.92,23.14]) {
  piers.push(pier([-16.94,y],[-20.66,y],.93,15.72,10.26),
    pier([5.92,y],[9.54,y],.93,15.52,10.29));
}
for (const [a,b,z0,z1] of [
  [[-23.35,-8.70],[-25.51,-11.33],23.5,15.11],
  [[-25.22,-4.20],[-28.92,-6.59],21.6,13.07],
  [[-25.06,-2.61],[-28.92,-.61],21.91,13.03],
  [[-22.80,.70],[-25.71,4.10],24.01,15.28],
  [[12.72,-8.23],[14.67,-11.26],24.11,14.95],
  [[14.10,-4.73],[17.86,-6.55],22.12,13.26],
  [[14.08,-2.89],[17.83,-.59],21.93,13.06],
  [[12.28,.71],[14.52,4.07],24.07,15.07],
  [[-10.52,-26.07],[-12.67,-28.76],21.17,12.42],
  [[-7.15,-28.37],[-8.26,-31.75],20.23,11.46],
  [[-4.20,-28.17],[-3.34,-31.99],20.36,11.50],
  [[-.62,-26.30],[1.84,-28.63],21.13,12.34],
]) piers.push(pier(a,b,.99,z0,z1));

const front = facade([-.56,35.51],[-10.67,35.51]);
const windows = [
  pointed(front,5.08,4.48,1.44,6.21,8.35,.61),
  pointed(front,5.08,7.37,17.92,21.92,25.56,.25),
  oculus(front,5.08,21.23,2.50,.65),
  pointed(front,5.08,1.45,26.84,30.40,31.90,.43),
];
for (const offset of [-2.22,2.22]) {
  windows.push(pointed(front,5.08+offset,1.20,11.31,15.95,17.41,.45));
}
for (const [face,positions] of [
  [facade([.58,2.60],[.58,29.52]),[3.07,8.22,13.43,18.48,23.59]],
  [facade([-11.82,29.53],[-11.82,2.57]),[3.72,8.68,13.78,19.04,24.17]],
]) {
  for (const pos of positions) for (const offset of [-.80,.80]) {
    windows.push(pointed(face,pos+offset,1.09,19.44,21.16,22.58,.44));
  }
}
for (const [face,positions] of [
  [facade([9.23,7.82],[9.23,23.98]),[2.62,7.26,12.41]],
  [facade([-20.45,23.96],[-20.45,7.85]),[3.02,8.22,13.45]],
]) {
  for (const pos of positions) windows.push(pointed(face,pos,1.63,3.86,6.02,7.41,.45));
}
for (const [start,end] of [
  [[14.68,-7.12],[14.93,-3.93]],[[14.93,-3.93],[14.65,-.76]],
  [[-26.05,-3.69],[-25.05,-6.92]],[[-25.09,.12],[-26.05,-3.69]],
  [[-9.81,-28.37],[-7.04,-29.47]],[[-7.04,-29.47],[-4.18,-29.46]],
  [[-4.18,-29.46],[-1.86,-28.43]],
]) {
  const centre = Math.hypot(end[0]-start[0],end[1]-start[1])/2;
  for (const shift of [-.53,.53]) {
    windows.push(pointed(facade(start,end),centre+shift,.72,15.11,19.45,20.72,.35));
  }
}
for (const [start,end] of [
  [[-29.28,-3.26],[-27.75,-8.74]],[[-28.22,-.58],[-29.28,-3.26]],
  [[16.69,-8.70],[18.19,-3.97]],[[18.19,-3.97],[16.65,1.51]],
  [[-10.97,-30.87],[-7.86,-32.24]],[[-7.86,-32.24],[-5.48,-32.74]],
  [[-5.48,-32.74],[-3.19,-32.13]],[[-3.19,-32.13],[-.02,-30.95]],
  [[-23.94,26.39],[-22.73,24.42]],[[-22.72,28.45],[-23.94,26.39]],
  [[11.50,24.46],[12.63,26.43]],[[12.63,26.43],[11.53,28.42]],
]) {
  const centre = Math.hypot(end[0]-start[0],end[1]-start[1])/2;
  windows.push(pointed(facade(start,end),centre,1.16,3.48,6.44,7.70,.31));
}
const portalRoof = roofed(rectangle(-8.67,-2.61,35.31,35.69),
  [[1.12,0,16.33],[-1.12,0,3.70]]);
const portal = pointed(facade([-2.61,35.69],[-8.67,35.69]),3.03,4.45,1.44,6.19,8.32,.90);

const masses = [nave,choir,cross,...aisles,...ambulatory,...frontChapels,...annexes,
  facadeGable,...towers.flatMap(tower => tower.pieces),...turrets,...piers,portalRoof];
const shell = union(masses);
const building = shell.subtract(union([...windows,portal,...towers.flatMap(tower => tower.recesses)]));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: "O.L.V. Onbevlekt Ontvangen / Elandstraatkerk ('s-Gravenhage)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25,24],[-22,34],[-12,38],[-4,39],[3,40],[9,37],
      [15,30],[14,15],[20,5],[21,-8],[13,-16],[11,-32],[8,-35],[-6,-35],
      [-18,-27],[-25,-22],[-31,-8],[-31,-1],[-28,8],[-24,16]],
    replacesBuildings: [bag],
    description: 'Neogotische kruisbasiliek met twee westtorens, een vieringtoren en drie polygonale koorsluitingen.',
    realWorld: {
      address: 'Elandstraat 194, Den Haag', firstUseYear: 1892, bagRegisteredYear: 1892,
      bagFootprintM2: 2339.1, groundNapM: groundNap, ridgeNapM: 32.16,
      nearWestSpirePeakAhn5NapM: 70.726, westSpirePeakNapM: 71.20,
      nearEastSpirePeakAhn5NapM: 69.628, eastSpirePeakNapM: 71.14,
      nearCrossingSpirePeakAhn5NapM: 50.573, crossingSpirePeakNapM: 50.85,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/17509',
      'https://www.monumentenzorgdenhaag.nl/monumenten/elandstraat-194',
      'https://www.openmonumentendag.nl/monument/elandstraatkerk-o-l-vrouw-onbevlekt-ontvangen/',
      'https://commons.wikimedia.org/wiki/Category:Elandstraatkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000216352',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
