import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'julianakerk-s-gravenhage';
const origin = [79965,453503];
const angle = -28.35 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .93;
const base = -.54;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0518100000247485';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(64)));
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

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

const westArm = roofed([[-11.53,-7.85],[-2.90,-7.85],[-2.90,9.73],[-7.65,9.68],
  [-7.65,9.60],[-11.34,9.60],[-11.53,7.18]],
  [[-.018,.563,17.184],[-.026,-.569,18.118]]);
const eastArm = roofed([[13.75,-7.67],[22.48,-7.67],[22.47,-5.47],[24.05,-5.47],
  [24.07,7.34],[22.48,7.34],[22.47,9.58],[18.80,9.58],[18.80,9.78],[13.75,9.78]],
  [[.035,.575,16.671],[.037,-.565,17.550]]);
const northArm = roofed([[-3.06,8.48],[14.20,8.48],[14.20,21.55],[-3.06,21.55]],
  [[.573,.013,14.428],[-.577,.013,20.895]]);
const southArm = roofed([[-3.14,-15.92],[14.17,-15.97],[14.15,-7.64],[-3.33,-7.64]],
  [[.559,-.018,14.392],[-.577,-.025,20.764]]);

const centreBlock = roofed([[-3.81,-7.82],[15.11,-7.76],[15.11,8.17],[14.35,9.38],
  [-3.61,9.42]], [[0,-.018,22.94]]);
const roofFoot = rectangle(-1.64,12.85,-6.49,8.12);
const centreRoof = roofed(roofFoot,[[.580,.005,25.290],[-.570,.005,31.707],
  [-.003,.590,28.136],[.002,-.584,29.086]],height(22.46));
const roofOrnament = hull([
  ...ring3(rectangle(4.99,5.93,.44,1.39),height(28.07)),
  ...ring3(rectangle(5.17,5.78,.65,1.24),height(29.20)),
  [5.47,.96,height(29.79)],
]);

const westPortal = roofed([[-15.35,-7.63],[-11.31,-7.69],[-11.24,7.31],[-15.75,7.36],
  [-15.75,6.59],[-15.35,6.58]], [[.001,-.001,8.489]]);
const eastPortal = roofed([[22.23,-5.48],[26.90,-5.47],[26.90,-4.69],[26.47,-4.68],
  [26.47,6.52],[26.91,6.53],[26.91,7.30],[22.24,7.34]], [[.027,.001,7.750]]);
const northPortal = roofed([[-.83,21.40],[11.96,21.40],[11.96,25.95],[11.18,25.96],
  [11.18,25.53],[-.03,25.54],[-.04,25.97],[-.81,25.97]], [[.001,-.001,8.488]]);
const westNorth = roofed([[-7.69,9.03],[-2.91,8.93],[-3.03,14.20],[-7.68,14.21]],
  [[-.001,.018,8.293]]);
const eastNorth = roofed([[14.03,9.15],[18.81,9.39],[18.81,14.23],[14.15,14.23]],
  [[.019,.010,8.038]]);
const southLink = roofed([[-14.45,-16.29],[-3.02,-16.06],[-3.02,-7.70],[-14,-7.73]],
  [[-.003,.008,7.555]]);
const kosterij = roofed([[-25.68,-11.67],[-23.61,-7.67],[-14.98,-7.64],
  [-13.98,-7.81],[-14.94,-17.26]], [[-.007,-.008,8.282]]);
const sideLobby = roofed([[-15.37,-7.85],[-11.20,-7.83],[-11.24,-5.48],[-15.36,-5.48]],
  [[.028,-.022,4.929]]);
const towerVestibule = roofed([[-3.16,-15.72],[-3.01,-23.40],[2.31,-26.17],[2.32,-22.46],
  [4.15,-22.44],[4.12,-15.71]], [[.013,.002,5.474]]);

const towerX = 5.79;
const towerY = -19.12;
const shaftOutline = rectangle(2.46,9.16,-22.41,-15.84);
const tower = prism(shaftOutline,base,height(46.80));
const towerTopOutline = rectangle(3.63,7.95,-21.24,-16.96);
const shoulder = hull([
  ...ring3(rectangle(2.472,9.139,-22.388,-15.877),height(46.24)),
  ...ring3(rectangle(2.685,8.917,-22.18,-16.10),height(47.20)),
  ...ring3(rectangle(3.654,7.931,-21.215,-16.981),height(48.28)),
]);
const belfry = prism(towerTopOutline,height(46.89),height(54.32));
const cap = hull([
  ...ring3(rectangle(3.664,7.916,-21.203,-16.996),height(53.88)),
  ...ring3(rectangle(3.505,8.087,-21.397,-16.816),height(54.31)),
  ...ring3(rectangle(3.519,8.071,-21.386,-16.827),height(54.48)),
  [towerX,towerY,height(59.82)],
]);

function faceStrip(face,from,to,inside,outside) {
  return [face(from,inside),face(to,inside),face(to,outside),face(from,outside)];
}
function band(face,from,to,lower,outer,upper,projection) {
  return hull([
    ...ring3(faceStrip(face,from,to,-.31,-.057),height(lower)),
    ...ring3(faceStrip(face,from+.007,to-.011,-.302,projection),height(outer)),
    ...ring3(faceStrip(face,from+.016,to-.017,-.29,projection-.014),height(upper)),
  ]);
}

const towers = shaftOutline.map((point,i)=>facade(point,shaftOutline[(i+1)%shaftOutline.length]));
const upperFaces = towerTopOutline.map((point,i)=>facade(point,towerTopOutline[(i+1)%towerTopOutline.length]));
const brackets = [];
const recesses = [];
for (const [i,face] of towers.entries()) {
  const centre = i%2===0 ? 3.35 : 3.285;
  const disk = Array.from({length:16},(_,j)=>{
    const a=j*Math.PI/8;
    return [1.01*Math.cos(a),39.04+1.01*Math.sin(a),j>0&&j<8];
  });
  recesses.push(opening(face,centre,disk,.34));
  recesses.push(lintel(face,centre,2.50,41.05,46.13,.91));
  recesses.push(lintel(face,centre,.57,19.34,22.23,.32));
  recesses.push(lintel(face,centre,.56,27.29,29.54,.32));
  const balcony = (width,inset,outer)=>faceStrip(face,centre-width/2,centre+width/2,inset,outer);
  brackets.push(hull([
    ...ring3(balcony(.91,-.30,-.063),height(32.16)),
    ...ring3(balcony(2.66,-.32,.81),height(36.57)),
    ...ring3(balcony(2.61,-.32,.77),height(37.25)),
  ]));
  const upper = upperFaces[i];
  const upperCentre = i%2===0 ? 2.16 : 2.14;
  recesses.push(lintel(upper,upperCentre,1.81,47.41,49.71,.56));
  for (const offset of [-.54,.54]) {
    recesses.push(lintel(upper,upperCentre+offset,.58,50.34,51.58,.29));
  }
}

const facadeBands = [];
const pilasters = [];
const gables = [
  {face:facade([-11.53,7.27],[-11.53,-7.70]),middle:6.42,portal:
    facade([-15.35,6.59],[-15.35,-7.63]),portalMid:6.20},
  {face:facade([24.05,-5.46],[24.07,7.33]),middle:6.27,portal:
    facade([26.47,-4.68],[26.47,6.52]),portalMid:5.60},
  {face:facade([14.20,21.55],[-3.06,21.55]),middle:8.57,portal:
    facade([11.18,25.54],[-.03,25.54]),portalMid:5.60},
];
for (const {face,middle,portal,portalMid} of gables) {
  for (const offset of [-4.02,-2.62,-1.23,.20,1.65,3.10,4.55]) {
    recesses.push(lintel(face,middle+offset,.87,8.88,12.59,.48));
  }
  for (const offset of [-3.82,-2.41,-1.24,.05,1.40,2.75,4.03]) {
    recesses.push(lintel(portal,portalMid+offset,.81,4.78,6.85,.41));
  }
  recesses.push(lintel(portal,portalMid,2.52,1.02,4.12,.54));
  const lo = -.55;
  const hi = .55;
  recesses.push(opening(face,middle,[[lo,14.61],[0,14.08],[hi,14.61],[0,15.10,true]],.26));
  facadeBands.push(band(portal,1.02,2*portalMid-.89,6.67,7.09,7.34,.24));
  for (const offset of [-4.55,-1.80,1.12,3.85]) {
    const pos = middle+offset;
    pilasters.push(hull([
      ...ring3(faceStrip(face,pos-.29,pos+.29,-.29,.21),height(8.09)),
      ...ring3(faceStrip(face,pos-.29,pos+.29,-.29,.21),height(12.44)),
      ...ring3(faceStrip(face,pos-.31,pos+.31,-.29,.075),height(13.14)),
    ]));
  }
}

const clerestory = [
  [facade([-3.78,8.30],[-3.78,-7.70]),15.10],
  [facade([15.11,-7.37],[15.11,8.07]),14.50],
  [facade([-3.26,-7.81],[14.96,-7.76]),17.08],
  [facade([14.19,9.43],[-3.61,9.41]),16.68],
];
for (const [face,length] of clerestory) {
  for (let i=0;i<8;i++) {
    recesses.push(lintel(face,1.56+i*(length-2.22)/7,.88,18.69,22.25,.44));
  }
}
const sideFacades = [
  [facade([-10.98,-7.85],[-3.34,-7.85]),[1.20,2.72,4.30,5.83]],
  [facade([21.65,9.58],[15.17,9.58]),[.95,2.39,3.82,5.19]],
  [facade([-3.06,20.64],[-3.06,14.23]),[1.24,2.62,4.07,5.38]],
  [facade([14.20,14.28],[14.20,20.65]),[.97,2.48,3.91,5.25]],
  [facade([14.17,-15.17],[14.15,-8.66]),[1.23,2.71,4.16,5.60]],
];
for (const [i,[face,centres]] of sideFacades.entries()) {
  for (const centre of centres) {
    recesses.push(lintel(face,centre,.99,8.57,11.86,.42));
    if (i > 1) recesses.push(lintel(face,centre,.84,2.49,4.39,.32));
  }
}
const houseFace = facade([-25.68,-11.67],[-14.94,-17.26]);
for (const centre of [2.28,4.66,6.88,9.12]) {
  recesses.push(lintel(houseFace,centre,1.16,2.32,4.14,.42));
  recesses.push(lintel(houseFace,centre,1.15,5.31,7.32,.44));
}

const bayPiers = [];
for (const [x0,x1,y0,y1,top] of [
  [-11.34,-10.56,9.28,10.45,12.64],[-3.93,-3.04,17.08,17.87,12.71],
  [-3.93,-3.05,20.74,21.55,13.07],[14.18,15.09,17.09,17.86,12.82],
  [14.19,15.09,20.75,21.52,13.19],[14.08,15.03,-15.97,-15.18,12.85],
  [14.09,15.03,-12.31,-11.54,12.70],[14.09,15.07,-8.59,-7.71,12.62],
  [18.01,18.8,-8.55,-7.49,12.78],[21.69,22.48,-8.58,-7.52,13.21],
  [21.68,22.48,9.37,10.43,12.83],
]) {
  bayPiers.push(roofed(rectangle(x0,x1,y0,y1),[[0,0,top]]));
}

const building = union([westArm,eastArm,northArm,southArm,centreBlock,centreRoof,roofOrnament,westPortal,
  eastPortal,northPortal,westNorth,eastNorth,southLink,kosterij,sideLobby,towerVestibule,
  tower,shoulder,belfry,cap,...brackets,...facadeBands,...pilasters,...bayPiers]).subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: "Julianakerk ('s-Gravenhage)", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-17.26,-4.77],[-16.97,.25],[-17.18,5.22],[-10.35,11.69],[-7.95,16.66],
      [-5.47,21.09],[-2.57,25.24],[2.16,27.21],[9.67,27.39],[13.66,24.49],
      [20.79,12.88],[24.02,9.30],[28.10,4.63],[28.14,-.17],[27.83,-5.49],
      [11.46,-18.48],[8.49,-23.74],[4.24,-25.83]],
    replacesBuildings: [bag],
    description: 'Kruiskerk van Gijs van Hoogevest met vier zadeldaken, een hoge viering onder een tentdak en een slanke zuidelijke toren met klokbalkons.',
    realWorld: {
      address: 'Schalk Burgerstraat 217, Den Haag', architect: 'Gijs van Hoogevest',
      municipalMonument: '0518/WN712', construction: '1924–1926', bagFootprintM2: 1406.54,
      groundNapM:groundNap, crossingRoofNapM:28.53, highestAhn5ReturnNapM:59.711, spirePeakNapM:59.82,
    },
    sources: ['https://monumentenzorgdenhaag.nl/monumenten/schalk-burgerstraat-217219-paardenbergstraat-1-kempstraat-124',
      'https://stadshersteldenhaag.nl/location/julianakerk/',
      'https://commons.wikimedia.org/wiki/Category:Julianakerk,_Transvaalkwartier,_The_Hague',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000247485',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
