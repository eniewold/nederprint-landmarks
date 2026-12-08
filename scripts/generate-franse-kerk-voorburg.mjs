import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'franse-kerk-voorburg';
const origin = [84745, 453749];
const angle = 33.27 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .70;
const base = -.62;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.1916100000099399';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(23)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

// Flauwe bovenpartij met vier afzonderlijke schuine dakvlakken.
const frontLeft = [12.05,-4.88];
const frontRight = [12.22,6.40];
const nave = roofed([[-9.08,-4.42],frontLeft,frontRight,[-8.95,6.50]],[
  [.005,1.042,13.356],[-.006,-1.108,15.581],[1.109,-.010,18.199],[-1.016,.005,20.338],
  [.006,-.004,12.122],
]);
const rearWing = roofed([[-12.72,-5.16],[-11.67,-6.23],[-9.28,-6.27],[-8.12,-5.14],
  [-8.11,-4.43],[-7.91,-4.41],[-7.91,6.48],[-8.17,6.66],[-8.16,7.15],
  [-9.10,8.12],[-11.53,8.15],[-12.55,7.16]],[[.015,.001,7.57]]);

const front = facade(frontLeft,frontRight);
function frontBay(u0,u1,d0,d1) {
  return [front(u0,d0),front(u1,d0),front(u1,d1),front(u0,d1)];
}
function frontLintel(u0,u1,baseNap,topNap,stick) {
  return hull([
    ...ring3(frontBay(u0+.035,u1-.035,-.24,-.11),height(baseNap)),
    ...ring3(frontBay(u0,u1,-.23,stick),height(topNap-.11)),
    ...ring3(frontBay(u0+.018,u1-.02,-.26,stick-.045),height(topNap)),
  ]);
}
const cornice = frontLintel(.01,11.27,7.66,8.28,.37);
const frontPiers = [
  roofed(frontBay(.16,.88,-.37,.19),[[0,0,8.15]]),
  roofed(frontBay(10.47,11.09,-.37,.21),[[0,0,8.17]]),
  roofed(frontBay(4.06,4.55,-.31,.41),[[0,0,5.08]]),
  roofed(frontBay(6.76,7.25,-.31,.41),[[0,0,5.10]]),
];
const porticoCap = hull([
  ...ring3(frontBay(3.96,7.35,-.19,-.02),height(4.68)),
  ...ring3(frontBay(3.92,7.39,-.19,.43),height(5.15)),
  ...ring3(frontBay(3.94,7.37,-.20,.36),height(5.21)),
  [...front(5.65,-.18),height(5.86)],[...front(5.65,.31),height(5.84)],
]);
const step = hull([
  ...ring3(frontBay(4.28,7.03,-.41,.63),base),
  ...ring3(frontBay(4.32,6.99,-.42,.59),height(.82)),
  ...ring3(frontBay(4.41,6.89,-.40,.35),height(1.05)),
]);

const pierParts = [];
for (const x of [-1.97,2.60,7.14]) {
  pierParts.push(roofed(rectangle(x-.43,x+.45,-4.83,-4.32),[[0,0,8.39]]),
    roofed(rectangle(x-.45,x+.48,6.13,6.55),[[0,0,8.36]]));
}

// De bakstenen kast staat op het voorschild. De houten klokkenstoel heeft
// ondiepe galmgaten zodat de kleine overspanningen steunvrij blijven.
const brickBase = roofed([[8.11,-1.06],[11.68,-1.18],[11.73,2.33],[8.46,2.25]],[
  [.018,-.003,13.17],
],height(7.43));
const towerTop = hull([
  ...ring3(rectangle(8.53,11.58,-.96,2.11),height(13.13)),
  ...ring3(rectangle(8.20,11.86,-1.21,2.43),height(13.60)),
  ...ring3(rectangle(8.25,11.82,-1.16,2.39),height(13.72)),
]);
const shoulder = hull([
  ...ring3(rectangle(8.27,11.80,-1.14,2.37),height(13.68)),
  ...ring3(rectangle(8.82,10.64,.015,1.86),height(14.20)),
]);
const bellBox = roofed(rectangle(8.88,10.58,.015,1.85),[[0,0,16.04]],height(14.08));
function capOutline(x,y,a,b,cut) {
  return [[x-a+cut,y-b],[x+a-cut,y-b],[x+a,y-b+cut],[x+a,y+b-cut],
    [x+a-cut,y+b],[x-a+cut,y+b],[x-a,y+b-cut],[x-a,y-b+cut]];
}
const cap = hull([
  ...ring3(capOutline(9.71,.934,.79,.87,.10),height(15.96)),
  ...ring3(capOutline(9.71,.934,.94,1.01,.12),height(16.29)),
  ...ring3(capOutline(9.70,.942,.79,.90,.15),height(16.70)),
  ...ring3(capOutline(9.69,.95,.56,.58,.13),height(17.02)),
  [9.685,.953,height(17.18)],
]);
const finial = hull([
  ...ring3(rectangle(9.50,9.88,.75,1.15),height(16.99)),
  ...ring3(rectangle(9.58,9.79,.842,1.07),height(17.32)),
  [9.68,.95,height(17.80)],
]);

const details = [];
for (const u of [2.41,3.32,8.00,8.92]) details.push(roundArch(front,u,.77,2.90,6.10,.66,.47));
const entranceFace = facade(front(0,.27),front(1,.27));
details.push(lintel(entranceFace,5.64,1.68,1.03,3.66,.56),
  roundArch(entranceFace,5.64,1.72,3.72,4.00,.60,.34));
const principalSide = facade([-9.08,-4.42],frontLeft);
const oppositeSide = facade(frontRight,[-8.95,6.50]);
for (const [face,positions] of [[principalSide,[2.65,7.08,11.68,16.24,19.05]],
  [oppositeSide,[2.06,5.03,9.57,14.18,18.62]]]) {
  for (const centre of positions) details.push(roundArch(face,centre,1.42,3.00,6.44,.76,.53));
}
const towerFace = facade([11.68,-1.18],[11.73,2.33]);
details.push(lintel(towerFace,1.81,1.08,9.46,11.29,.50));
for (const [a,b] of [
  [[8.88,1.85],[8.88,.015]],[[8.88,.015],[10.58,.015]],
  [[10.58,.015],[10.58,1.85]],[[10.58,1.85],[8.88,1.85]],
]) {
  const centre = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  details.push(roundArch(facade(a,b),centre,.99,14.50,15.15,.45,.42));
}
const rearWall = facade([-12.55,7.16],[-12.72,-5.16]);
for (const u of [2.19,4.59,7.31,9.56]) details.push(lintel(rearWall,u,1.24,2.08,4.36,.40));
const rearNorth = facade([-9.10,8.12],[-11.53,8.15]);
details.push(lintel(rearNorth,1.19,.98,1.53,3.69,.42));
const rearSouth = facade([-11.67,-6.23],[-9.28,-6.27]);
details.push(lintel(rearSouth,1.36,1.03,1.60,3.74,.44));

const solid = union([nave,rearWing,cornice,...frontPiers,porticoCap,step,...pierParts,
  brickBase,towerTop,shoulder,bellBox,cap,finial]);
const building = solid.subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de voorgevel, achteruitbouw en steunvrije klokkenstoel');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Franse Kerk (Voorburg)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[13.53,-4.65],[13.62,-2.16],[13.55,.52],[13.63,3.17],[13.67,5.68],
      [10.26,7.62],[6.79,7.64],[3.56,7.59],[.32,7.89],[-3.13,7.81],[-6.94,8.47],[-9.43,9.05],
      [-12.01,9.06],[-13.73,6.46],[-13.93,3.47],[-13.99,.29],[-14.01,-2.91],[-13.75,-5.41],
      [-11.66,-7.40],[-8.67,-7.17],[-5.19,-5.88],[-1.78,-5.95],[1.81,-6.04],[5.55,-6.01],[9.55,-6.04]],
    replacesBuildings: [bag],
    description: 'Waalse zaalkerk uit 1726 met natuurstenen pilasterportaal, houten klokkenstoel op het voorschild en een lagere achteruitbouw.',
    realWorld: {
      address: 'Franse Kerkstraat 24, Voorburg', bagRegisteredYear: 1726, openedYear: 1726,
      currentUse: 'NGK Voorburg, kerkdiensten en culturele activiteiten', monumentNumber: 37940,
      bagFootprintM2: 284.45, groundNapM: groundNap, ridgeNapM: 12.17,
      topAhn5NapM: 18.878, topAhn4NapM: 17.150, modelTopNapM: 17.80,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/37940',
      'https://www.ngkfransekerk.nl/activiteiten/agenda','https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=37',
      'https://www.openmonumentendag.nl/monument/franse-kerk/',
      'https://commons.wikimedia.org/wiki/Category:Franse_Kerk_(Voorburg)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000099399',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
