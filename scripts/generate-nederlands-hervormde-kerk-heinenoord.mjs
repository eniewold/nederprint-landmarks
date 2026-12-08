import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-heinenoord';
const origin = [92024,426702];
const angle = 1.56 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .59;
const base = -.58;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0585100001327807';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(38)));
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


const naveRoof = [[-.023,1.413,2.453],[.026,-1.396,26.570]];
const nave = roofed([[-14.28,3.00],[6.973,3.13],[6.974,14.074],[-14.10,13.964],
  [-14.14,11.42],[-16.30,11.37],[-16.35,5.43],[-14.82,5.52],[-14.08,4.82],[-14.27,4.77]],naveRoof);
const choir = roofed([[6.65,4.87],[17.59,4.862],[20.24,6.31],[20.56,6.92],
  [20.52,9.95],[20.17,10.47],[17.56,12.20],[6.64,12.271]],[
  [-.01,1.694,-1.489],[-.013,-1.655,27.422],[-.775,1.515,12.979],
  [-1.772,-.018,43.663],[-.95,-1.558,42.705],
]);

const hofpoort = roofed([[-7.39,-12.14],[1.63,-12.31],[1.63,-13.42],[9.59,-13.60],
  [9.65,-12.32],[17.87,-12.47],[17.84,-6.28],[12.52,-6.06],[12.54,-4.75],
  [13.27,-4.75],[13.34,.752],[11.46,.78],[11.56,4.97],[6.59,4.98],[6.59,2.54],
  [2.14,2.53],[2.16,.71],[.15,.68],[.02,-5.72],[-7.27,-5.75]],
  [[-.017,-.033,3.494]]);
const vestry = roofed([[6.24,-3.96],[6.66,-5.01],[12.54,-5.01],[13.27,-4.73],
  [13.33,.75],[6.80,.78],[6.24,.44]],[
  [.006,.954,8.154],[-.014,-.976,4.799],[1.356,-.036,-5.087],[-1.45,.025,23.042],
]);
const gableCap = roofed(rectangle(6.56,7.045,8.156,9.19),[[0,0,15.19]],height(11.51));

const wallPiers = [];
for (const x of [-13.48,-9.54,-5.51,-1.43,2.46,6.55]) {
  wallPiers.push(roofed(rectangle(x-.407,x+.405,13.75,14.765),[[0,-.96,6.26+.96*14.15]]));
}
for (const x of [-13.68,-9.61,-5.71,-1.50]) {
  wallPiers.push(roofed(rectangle(x-.385,x+.384,2.26,3.30),[[0,1.13,5.91-1.13*2.75]]));
}
for (const [x0,x1,y0,y1,z] of [
  [10.04,10.73,11.98,12.98,6.25],[13.38,14.05,11.96,12.97,6.29],
  [16.81,17.56,11.95,12.97,6.24],[20.19,21.18,10.03,10.78,6.28],
  [20.11,21.18,5.92,6.91,6.17],[16.75,17.58,4.20,5.07,6.23],
  [13.22,13.95,4.16,5.09,6.16],[-14.63,-13.68,13.41,13.96,6.55],
]) {
  wallPiers.push(roofed(rectangle(x0,x1,y0,y1),[[0,-.61,z+.61*(y0+y1)/2]]));
}

const tower = hull([
  ...ring3(rectangle(-19.365,-14.301,5.615,11.345),base),
  ...ring3(rectangle(-19.841,-14.781,5.486,11.231),height(8.573)),
  ...ring3(rectangle(-20.362,-15.282,5.312,11.095),height(17.43)),
]);
function belfryBand(outline, start, top, lip) {
  const centre = [(outline[0][0]+outline[2][0])/2,(outline[0][1]+outline[2][1])/2];
  const bevel = outline.map(([x,y])=>[x+Math.sign(x-centre[0])*lip,y+Math.sign(y-centre[1])*lip]);
  return hull([...ring3(outline,height(start)),...ring3(bevel,height(top-.115)),
    ...ring3(bevel.map(([x,y])=>[x-.009,y-.011]),height(top))]);
}
const cornices = [
  belfryBand(rectangle(-19.67,-14.71,5.60,11.14),6.87,7.24,.18),
  belfryBand(rectangle(-20.02,-15.12,5.53,11.04),12.40,12.79,.16),
  belfryBand(rectangle(-20.311,-15.31,5.39,10.98),17.02,17.57,.19),
];
const foot = [];
for (const [a,b,x,y] of [
  [[[-20.39,11.66],[-19.36,10.63],[-18.71,11.33],[-19.70,12.34]],[-19.88,11.46],-.60,-.15],
  [[[-20.35,5.49],[-19.36,6.47],[-18.9,5.67],[-19.72,4.86]],[-19.65,5.54],-.56,-.11],
  [[[-14.68,11.33],[-14.27,11.67],[-13.95,12.06],[-13.95,11.04]],[-14.35,11.57],-.49,-.13],
]) {
  foot.push(hull([
    ...ring3(a,base),
    ...ring3(a.map(([u,v])=>[b[0]+(u-b[0])*.65+x,b[1]+(v-b[1])*.60+y]),height(10.03)),
  ]));
}
const belfry = hull([
  ...ring3(rectangle(-19.948,-15.879,6.049,10.422),height(17.35)),
  ...ring3(rectangle(-20.009,-15.935,5.99,10.365),height(20.64)),
]);
const rim = belfryBand(rectangle(-19.99,-15.957,6.02,10.35),20.31,20.91,.182);
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(rectangle(-20.09,-15.85,5.936,10.436),height(20.72)),
  ...ring3(octagon(-18.033,8.16,1.53,.633),height(22.40)),
  ...ring3(octagon(-18.056,8.154,1.11,.459),height(26.56)),
  ...ring3(octagon(-18.079,8.161,.60,.249),height(30.69)),
  [-18.115,8.138,height(35.43)],
]);

const west = facade([-19.57,11.25],[-19.57,5.55]);
const gableWest = facade([-20.017,10.39],[-20.017,6.02]);
const gableNorth = facade([-15.90,10.401],[-19.99,10.401]);
const gableEast = facade([-15.91,6.00],[-15.91,10.39]);
const gableSouth = facade([-19.95,6.01],[-15.92,6.01]);
const windows = [
  pointed(west,2.71,1.64,.89,3.24,4.13,.70),
  pointed(facade([-19.89,11.15],[-19.89,5.44]),2.78,1.03,8.41,11.16,12.18,.37),
  oculus(gableWest,2.20,19.74,.56,.27),
  oculus(gableSouth,2.02,19.73,.55,.27),
];
for (const [face,mid] of [[gableWest,2.18],[gableNorth,2.045],[gableEast,2.19],[gableSouth,2.015]]) {
  for (const shift of [-.61,.61]) {
    windows.push(lintel(face,mid+shift,.72,17.83,19.36,.41));
  }
}
const north = facade([6.972,14.074],[-14.10,13.964]);
const south = facade([-14.28,3.00],[6.973,3.13]);
for (const pos of [2.51,6.43,10.45,14.50,18.57]) {
  windows.push(pointed(north,pos,1.72,2.28,5.11,6.48,.44),
    pointed(south,pos+.19,1.61,2.22,5.11,6.43,.41));
}
for (const [a,b] of [
  [[6.94,4.87],[13.21,4.87]],[[13.75,4.86],[17.58,4.86]],[[17.59,4.862],[20.24,6.31]],
  [[20.56,6.92],[20.52,9.95]],[[20.17,10.47],[17.56,12.20]],[[17.56,12.20],[14.04,12.22]],
  [[13.38,12.24],[10.73,12.24]],[[10.03,12.27],[6.97,12.27]],
]) {
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face = facade(a,b);
  if (mid>2.65) {
    for (const shift of [-1.26,1.26]) windows.push(pointed(face,mid+shift,1.41,2.03,4.77,6.04,.38));
  } else {
    windows.push(pointed(face,mid,1.43,2.03,4.77,6.04,.39));
  }
}

const building = union([nave,choir,hofpoort,vestry,gableCap,...wallPiers,tower,...cornices,
  ...foot,belfry,rim,spire]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Nederlands Hervormde Kerk (Heinenoord)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-22.21,5.32],[-22.43,7.91],[-22.42,10.83],[-20.82,13.72],
      [-16.79,14.32],[-13.18,15.81],[-9.38,15.81],[-5.48,15.81],[-1.44,15.92],
      [2.64,15.96],[6.71,15.99],[10.69,14.52],[14.43,14.48],[18.06,14.17],
      [21.72,11.72],[22.38,8.90],[22.31,5.79],[18.41,4.08],[18.60,-4.38],
      [19.42,-10.07],[15.88,-13.65],[8.49,-14.92],[2.59,-14.83],[-2.81,-13.57],
      [-7.88,-13.15],[-9.67,-4.93],[-13.18,-.21],[-16.29,3.64],[-20.42,2.94]],
    replacesBuildings: [bag],
    description: 'Laatgotische dorpskerk met een eenbeukig schip, driezijdig koor, scheve westtoren en een lage zuidelijke aanbouw.',
    realWorld: {
      address: 'Kerkplein 12, Heinenoord', bagRegisteredYear: 1510,
      bagFootprintM2: 655.32, groundNapM: groundNap, ridgeNapM: 14.69,
      nearSpirePeakAhn5NapM: 35.232, spirePeakNapM: 35.43,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/21350',
      'https://hervormdheinenoord.nl/kerkgebouw/historie/',
      'https://www.openmonumentendag.nl/monument/hervormde-kerk-heinenoord/',
      'https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_te_Heinenoord_met_scheve_toren.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001327807',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
