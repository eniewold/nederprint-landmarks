import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-grote-kerk-sliedrecht';
const origin = [112554, 426127];
const angle = -6.86 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.19;
const base = -1.02;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0610100000003851';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(42)));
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
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}



function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}


// De beide driezijdige sluitingen dragen elk drie dakvlakken. AHN4 en
// AHN5 tonen tussen de steile dakvlakken een brede, bijna vlakke bovenpartij.
const outline = [[-11.08,-3.51],[-5.54,-8.71],[10.31,-8.52],[15.79,-3.20],
  [15.65,5.05],[10.26,10.22],[-5.79,10.17],[-11.29,4.85]];
const nave = roofed(outline,[
  [-.014,1.305,23.327],[0,-1.292,25.282],
  [1.456,.027,28.054],[1.13,1.291,29.149],[1.204,-1.251,31.493],
  [-1.427,-.027,34.50],[-1.206,1.199,34.975],[-1.203,-1.262,37.101],
  [-.012,.094,20.778],[-.012,-.094,20.897],
]);
const north = roofed([[-5.79,8.48],[9.50,8.54],[9.56,16.56],[-5.83,16.46]],[
  [-.579,.002,17.846],[.588,.012,15.128],
]);
const south = roofed([[-1.04,-8.29],[-.85,-16.23],[5.98,-16.14],[5.79,-8.40]],[
  [1.252,.037,8.765],[-1.308,-.032,14.737],
]);
const sideHall = roofed([[-5.85,10.10],[-4.34,10.12],[-4.39,16.49],[-5.83,16.47]],
  [[.461,-.005,9.537]]);
const northFace = facade([9.56,16.56],[-5.83,16.46]);
function northBand(first,last,depth) {
  return [northFace(first,-.29),northFace(last,-.29),northFace(last,depth),northFace(first,depth)];
}
// Doorlopende afgeschuinde lijsten vatten het noordelijke fronton in.
const northFronton = hull([
  ...ring3(northBand(.08,15.29,-.072),height(11.86)),
  ...ring3(northBand(.08,15.28,.45),height(12.58)),
  ...ring3(northBand(.11,15.25,.41),height(12.70)),
  [...northFace(7.36,.40),height(16.80)], [...northFace(7.36,-.26),height(16.78)],
]);
const topOutline = rectangle(-5.71,-4.91,12.93,13.76);
const porchStep = hull([
  ...ring3(northBand(5.96,9.07,.75),base),
  ...ring3(northBand(6.09,8.92,.70),height(1.86)),
  ...ring3(northBand(6.19,8.81,.49),height(2.07)),
]);
const chimney = roofed(topOutline,[[0,0,17.13]]);
const annexChimney = roofed(rectangle(2.38,3.04,-16.10,-15.60),[[0,0,12.25]],height(10.24));
const roofVent = roofed(rectangle(1.76,2.58,.04,.96),[[0,0,21.14]],height(20.37));
const westJoint = roofed([[-11.26,-2.61],[-10.39,-2.55],[-10.42,3.45],[-11.30,3.46]],
  [[0,0,12.42]]);

const towerFoot = [[-15.85,-2.04],[-10.96,-2.08],[-10.94,3.39],[-15.83,3.52]];
const towerUpper = [[-15.73,-1.96],[-10.99,-1.99],[-10.99,3.30],[-15.72,3.42]];
const shaft = hull([...ring3(towerFoot,base),...ring3(towerFoot,height(9.42)),
  ...ring3(towerUpper,height(22.40))]);
function belt(lo,hi,amount) {
  return hull([
    ...ring3(rectangle(-15.71,-11.03,-1.88,3.25),height(lo)),
    ...ring3(rectangle(-15.79-amount,-10.93+amount,-2.02-amount,3.46+amount),height(hi-.13)),
    ...ring3(rectangle(-15.765-amount,-10.957+amount,-1.993-amount,3.435+amount),height(hi)),
  ]);
}
const towerBelts = [belt(10.01,10.58,.04),belt(15.10,15.69,.06),
  belt(19.62,20.14,.055),belt(21.79,22.58,.24)];
const centre = [-13.39,.66];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(octagon(...centre,1.84),height(22.45)),
  ...ring3(octagon(-13.40,.65,1.93),height(22.72)),
  ...ring3(octagon(-13.42,.65,1.26),height(26.56)),
  ...ring3(octagon(-13.43,.65,.59),height(30.42)),
  [-13.43,.65,height(32.16)],
]);
const dormer = hull([
  ...ring3(rectangle(1.87,3.37,-9.07,-6.32),height(10.39)),
  [2.62,-9.07,height(14.03)],[2.65,-6.42,height(14.23)],
  [1.89,-9.05,height(13.13)],[3.36,-9.05,height(13.10)],
]);

const hollows = [];
for (const [a,b,positions] of [
  [[-11.08,-3.51],[-5.54,-8.71],[3.72]],
  [[-5.54,-8.71],[10.31,-8.52],[2.43,12.81]],
  [[10.31,-8.52],[15.79,-3.20],[3.70]],
  [[15.79,-3.20],[15.65,5.05],[4.13]],
  [[15.65,5.05],[10.26,10.22],[3.59]],
  [[-5.79,10.17],[-11.29,4.85],[3.52]],
]) {
  const face = facade(a,b);
  for (const u of positions) hollows.push(roundArch(face,u,2.52,3.80,9.05,1.30,.66));
}
for (const x of [3.19,7.53,11.50]) hollows.push(roundArch(northFace,x,1.79,7.02,11.03,.86,.54));
hollows.push(roundArch(northFace,7.43,1.80,13.07,14.22,.84,.43),
  lintel(northFace,7.44,2.02,2.06,5.11,.48));
for (const x of [3.19,11.50]) hollows.push(roundArch(northFace,x,1.73,3.08,4.35,.72,.48));
const northEast = facade([9.50,8.57],[9.56,16.56]);
for (const u of [2.18,5.80]) hollows.push(roundArch(northEast,u,1.43,3.73,8.12,.73,.41));
const southGable = facade([-.85,-16.23],[5.98,-16.14]);
for (const u of [1.81,5.10]) hollows.push(lintel(southGable,u,1.08,3.20,5.11,.46));
hollows.push(lintel(southGable,3.49,.47,8.06,9.19,.33));

for (const [a,b,mid] of [
  [[-15.79,3.46],[-15.80,-2.01],2.65],
  [[-15.80,-2.01],[-10.99,-2.06],2.42],
  [[-10.99,-2.06],[-10.99,3.33],2.63],
  [[-10.99,3.33],[-15.79,3.46],2.45],
]) {
  const face=facade(a,b);
  hollows.push(oculus(face,mid,20.95,.74,.40));
  for (const shift of [-.54,.56]) {
    hollows.push(roundArch(face,mid+shift,.83,16.01,18.79,.48,.51));
  }
}
const west = facade([-15.85,3.51],[-15.85,-2.04]);
hollows.push(roundArch(west,2.82,1.48,2.60,5.29,.66,.48),
  roundArch(west,2.82,1.27,11.23,13.25,.56,.43));
const towerSouth = facade([-15.84,-2.04],[-11.08,-2.08]);
hollows.push(roundArch(towerSouth,2.30,1.23,5.52,7.70,.57,.45),
  roundArch(towerSouth,2.30,1.20,11.21,13.08,.61,.45));
const dormerFront = facade([1.87,-9.07],[3.37,-9.07]);
hollows.push(lintel(dormerFront,.75,.68,11.95,12.82,.33));

const solid = union([nave,north,south,sideHall,northFronton,porchStep,chimney,annexChimney,roofVent,
  westJoint,shaft,...towerBelts,spire,dormer]);
const building = solid.subtract(union(hollows));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de dakdelen, openingen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Grote Kerk (Sliedrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16.88,-1.31],[-16.91,2.46],[-15.10,4.69],[-12.42,5.94],
      [-9.67,7.57],[-7.73,10.25],[-7.26,13.54],[-6.58,17.73],[-3.13,17.94],
      [1.33,17.96],[5.43,17.97],[9.74,17.98],[10.97,15.34],[10.76,12.49],
      [13.32,9.13],[16.69,5.65],[17.04,2.00],[17.18,-1.78],[15.92,-5.24],
      [12.93,-8.46],[9.83,-9.97],[6.79,-10.88],[7.09,-14.10],[6.89,-17.29],
      [3.32,-17.63],[-.91,-17.60],[-2.08,-14.37],[-2.43,-10.99],[-6.51,-10.04],
      [-9.40,-7.42],[-12.32,-4.00],[-15.01,-3.40]],
    replacesBuildings: [bag],
    description: 'Laat-achttiende-eeuwse Grote Kerk met driezijdige sluitingen aan beide uiteinden, noordelijke uitbouw met fronton en vierkante westtoren met naaldspits.',
    realWorld: {
      address: 'Kerkbuurt 131, Sliedrecht', bagRegisteredYear: 1800, rebuiltYear: 1763,
      towerUpperYear: 1825, monumentNumber: 33790, bagFootprintM2: 622.73, groundNapM: groundNap,
      upperRoofNapM: 20.73, towerCorniceNapM: 22.40, topAhn5NapM: 32.387, topAhn4NapM: 32.146,
      modelTopNapM: 32.16,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/33790',
      'https://www.hervormdsliedrecht.nl/gemeente/gebouwen/grote-kerk/',
      'https://www.historie-sliedrecht.nl/12-toren-hervormde-kerk-kerkbuurt-131-rijksmonument/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Sliedrecht)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0610100000003851',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
