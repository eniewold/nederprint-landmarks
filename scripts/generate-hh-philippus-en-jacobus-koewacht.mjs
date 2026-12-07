import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hh-philippus-en-jacobus-koewacht';
const origin = [56448,360709];
const angle = 59.05 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.514;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[.001,1.442,18.855],[.002,-1.435,26.994]];
function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(40)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = true) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!arched && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-20.25,-6.49],[14.5,-6.41],[14.31,9.78],[-19.96,9.79]],mainPlanes);
const northAisle = withRoof([[-19.23,7.40],[10.12,7.45],[10.11,16.9],[-19.07,16.97]], [
  [-.004,-.677,21.282],[.054,-.646,20.68],
]);
const southAisle = withRoof([[-18.93,-11.37],[10.14,-11.27],[10.11,-1.63],[-18.93,-1.74]],
  [[0,.713,17.694]]);
const westPortal = withRoof(rect(-20.37,-8.99,-17.74,9.78), [
  [.0,.97,19.97],[.0,-1.44,26.94],
]);
const northEntrance = withRoof([[-20.50,13.15],[-20.42,11.37],[-19.16,9.79],[-17.42,10.03],[-17.49,16.96],[-19.07,16.97],[-19.07,14.7]],
  [[.38,-.466,22.254],[.548,.169,17.532],[.039,-.58,17.026]]);
const southEntrance = withRoof(rect(-20.25,-11.33,-16.73,-6.37), [[-.022,.767,14.602],[.704,-.013,22.524]]);
const chapels = [
  withRoof([[-17.52,-11.39],[-8.26,-11.35],[-8.26,-1.72],[-17.52,-1.72]], [[1.306,-.008,32.615],[-1.291,-.017,.054]]),
  withRoof([[-17.53,7.46],[-7.43,7.48],[-7.43,16.87],[-17.53,16.87]], [[1.286,.013,32.287],[-1.315,.016,-.299]]),
  withRoof([[-8.21,-11.39],[1.82,-11.37],[1.82,-2.62],[-8.21,-2.62]], [[1.33,-.003,20.871],[-1.347,-.023,11.685]]),
  withRoof([[-8.12,7.51],[1.88,7.51],[1.88,16.87],[-8.12,16.87]], [[1.302,.017,20.552],[-1.336,.018,11.585]]),
  withRoof([[.92,-11.36],[10.13,-11.27],[10.13,-2.12],[.92,-2.12]], [[1.325,-.013,8.622],[-1.285,-.009,23.699]]),
  withRoof([[.99,7.47],[10.99,7.68],[11.00,16.88],[.99,16.87]], [[1.311,.022,8.513],[-1.306,.017,23.671]]),
];
const choir = withRoof([[13.25,-2.30],[18.88,-1.78],[19.44,-1.00],[21.18,1.17],[21.17,4.22],
  [19.48,6.77],[16.04,7.93],[13.2,7.57]], [[-.232,1.41,18.191],[-.283,-1.425,27.116],[-1.299,.605,37.893],[-1.281,-.68,41.366]]);
const sacristy = withRoof([[14.25,-11.36],[21.17,-11.34],[21.14,-3.50],[19.45,-3.50],[19.45,-3.30],[14.25,-3.26]],
  [[1.053,.008,-9.429],[-1.062,-.013,28.87]]);
const lowAnnex = withRoof(rect(10.13,-17.70,15.66,-10.64), [[.003,-.014,6.207]]);
const hallCanopy = withRoof(rect(14.03,-3.57,19.45,-1.37), [[.002,0,6.327]]);
const enclosedServicePassage = withRoof(rect(10.10,-10.85,14.48,-8.65), [[.02,.04,7.74]]);
const smallChapel = withRoof(rect(10.1,-8.88,14.36,-4.65),[[-.162,.763,17.276],[.003,-.955,3.941],[-.691,-.076,18.588]]);

const towerLower = prism(rect(10.94,7.57,16.05,15.06),base,relative(15.27));
const towerUpper = prism(rect(10.97,7.86,16.00,14.99),relative(15.14),relative(30.89));
const towerCrown = hull([
  ...ring3(rect(11.04,7.94,15.93,14.91),relative(29.43)),
  ...ring3(rect(10.81,7.69,16.19,15.23),relative(30.47)),
  ...ring3(rect(10.81,7.69,16.19,15.23),relative(30.90)),
]);
const spire = hull([
  ...ring3(rect(10.83,7.70,16.18,15.21),relative(30.86)),
  ...ring3([[11.02,9.47],[11.81,8.32],[15.18,8.32],[15.87,9.53],
    [15.87,13.66],[15.07,14.47],[11.72,14.47],[11.02,13.66]],relative(32.20)),
  [12.94,12.10,relative(44.61)],
]);
const buttresses = [];
for (const x of [-16.93,-7.79,1.37,5.97]) {
  buttresses.push(withRoof(rect(x-.47,-12.43,x+.47,-11.18), [[0,1.04,22.50]]));
  buttresses.push(withRoof(rect(x-.47,16.74,x+.47,17.88), [[0,-1.04,27.73]]));
}
for (const [x,y,a] of [[17.20,7.57,23],[19.49,6.76,-38],[21.01,4.26,-80],[21.01,1.12,-112]]) {
  buttresses.push(hull([...ring3(rect(-.47,-.39,.47,.42),base),...ring3(rect(-.40,-.28,.40,.34),relative(10.37))])
    .rotate([0,0,a]).translate([x,y,0]));
}
const finial = hull([
  ...ring3(rect(-20.27,2.38,-19.46,3.28),relative(21.55)),
  ...ring3(rect(-20.21,2.46,-19.52,3.21),relative(23.62)),
  [-19.89,2.83,relative(24.18)],
]);

const openings = [recess(-20.37,2.82,0,1,1,0,2.78,2.72,8.11,.58),
  recess(-20.37,2.83,0,1,1,0,4.17,9.39,17.15,.66)];
for (const y of [-3.24,8.13]) openings.push(recess(-20.34,y,0,1,1,0,1.36,6.19,13.29,.44));
for (const x of [-12.49,-3.39,5.76]) {
  const y=-11.37;
  openings.push(recess(x,y,1,0,0,1,2.25,5.71,12.48,.57));
  openings.push(recess(x,16.88,1,0,0,-1,2.21,5.88,12.67,.54));
}
for (const y of [2.67,4.9]) openings.push(recess(21.18,y,0,1,-1,0,.92,6.01,12.16,.43));
openings.push(recess(20.37,.32,.686,.728,-.728,.686,.96,6.01,12.34,.42),
  recess(20.33,5.52,-.57,.82,-.82,-.57,.97,6.02,12.17,.43));
for (const [x,y,tx,ty,ix,iy] of [[10.97,11.47,0,1,1,0],[16,11.44,0,1,-1,0],[13.46,14.99,1,0,0,-1]]) {
  for (const shift of [-.79,.79]) openings.push(recess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,1.02,23.21,29.28,.47));
  openings.push(recess(x,y,tx,ty,ix,iy,.87,10.91,16.12,.43));
}
const clockAngles = Array.from({length:12},(_,i)=>i*Math.PI/6);
openings.push(hull(clockAngles.flatMap(a=>[[-.33,.68],[.35,.03]].map(([depth,r])=>{
  const z=34.42+r*Math.sin(a);
  return [10.83+(z-30.86)*.153+depth,11.85+r*Math.cos(a),relative(z)];
}))));

const detailedChurch = union([nave,northAisle,southAisle,westPortal,northEntrance,southEntrance,...chapels,
  choir,sacristy,lowAnnex,hallCanopy,smallChapel,enclosedServicePassage,towerLower,towerUpper,towerCrown,spire,...buttresses,finial]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'H.H. Philippus en Jacobus (Koewacht)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-21.45,-11.41],[-21.56,-8.48],[-21.61,-4.29],[-21.6,-.18],[-21.56,4.26],[-21.32,8.49],[-21.65,11.45],
    [-21.79,14.00],[-20.24,17.22],[-17.37,19.12],[-12.97,18.98],[-8.30,19.04],[-3.73,18.97],[.99,19.1],
    [5.26,19.12],[9.36,19.1],[12.35,18.39],[12.68,16.27],[16.68,16.13],[17.31,12.62],[17.32,8.67],[20.33,7.67],
    [22.39,5.26],[22.38,.67],[20.63,-1.88],[22.36,-4.4],[22.37,-8.52],[22.38,-12.47],[18.73,-12.53],[16.81,-14.53],
    [16.75,-18.54],[13.47,-18.79],[9.90,-18.74],[8.95,-15.60],[8.59,-13.70],[4.63,-13.56],[.28,-13.65],[-4.27,-13.57],
    [-8.39,-13.64],[-12.84,-12.51],[-16.95,-13.54]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000004840'],
  description:'Neogotische kruiskerk met drie dwarskappen aan weerszijden van het schip, een veelhoekig koor en de hoge vierkante toren aan de koorzijde.',
  realWorld:{address:'Kerkplein 2, Koewacht',architect:'Wolter te Riele',year:1922,groundNapM:groundNap,highestAhn5NapM:44.319,towerSpireNapM:44.61},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=103',
    'https://encyclopedievanzeeland.nl/Koewacht_(koewagt,_Koyewert)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000004840','https://www.ahn.nl/ahn-viewer'],
}});
