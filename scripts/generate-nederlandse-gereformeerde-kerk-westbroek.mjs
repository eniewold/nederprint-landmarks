import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-gereformeerde-kerk-westbroek';
const origin = [136599,462943];
const angle = 52.56 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .755;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(20)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, round = false) {
  const r = width / 2;
  const contour = round
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!round && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-9.75,-5.45],[8.42,-5.38],[8.37,5.47],[-9.70,5.23]],
  [[0,.9,11.876],[0,-.909,11.803]]);
const vestibule = withRoof([[-11.97,-2.36],[-9.48,-2.35],[-9.49,2.06],[-11.95,2.05]],
  [[.593,-.007,11.203]]);
const consistory = withRoof([[-3.23,4.90],[8.40,5.05],[8.37,8.96],[-3.2,9.02]],
  [[-.002,-.038,6.977]]);
const connectingVolume = withRoof([[6.26,8.73],[8.38,8.73],[8.37,11],[6.26,11]],
  [[.012,-.036,3.10]]);
const pilasters = [[-5.24,-4.30],[4.30,5.23]].map(([lo,hi]) =>
  withRoof(rect(-9.96,lo,-9.35,hi),[[.43,0,10.03]]));

const openings = [recess(-11.96,-.15,0,1,1,0,2.15,.84,3.19,.47)];
for (const y of [-3.34,3.16]) openings.push(recess(-9.75,y,0,1,1,0,1.04,2.31,5.18,.40));
for (const x of [-5.24,-.56,4.03]) {
  const southY = -5.45 + .07*(x+9.75)/18.17;
  openings.push(recess(x,southY,1,0,0,1,1.17,2.37,5.77,.48,true));
}
openings.push(recess(7.44,-5.38,1,0,0,1,1.01,1.05,3.54,.46));
for (const x of [-1.22,1.91,5.05]) {
  openings.push(recess(x,8.99,1,0,0,-1,.91,4.45,5.92,.38));
  openings.push(recess(x,8.99,1,0,0,-1,.95,1.23,3.03,.41));
}
openings.push(recess(-3.23,7.23,0,1,1,0,1.37,1.05,3.48,.44),
  recess(-3.22,7.26,0,1,1,0,1.40,3.92,6.25,.42));

const detailedChurch = union([nave,vestibule,consistory,connectingVolume,...pilasters]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().length}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Nederlandse Gereformeerde Kerk (Westbroek)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-13.43,-2.81],[-13.43,-.1],[-13.43,2.72],[-11.28,5.9],[-8.23,6.65],
    [-4.18,7.05],[-4.22,9.97],[-1.88,10.45],[1.27,10.42],[4.84,10.68],[5.49,12.04],[8.71,12.11],
    [9.56,9.98],[9.67,6.97],[9.71,3.7],[9.71,.16],[9.73,-3.93],[8.35,-6.69],[4.42,-6.74],
    [.8,-6.72],[-2.63,-6.73],[-6.03,-6.68],[-9.8,-6.71],[-11.08,-5.30]],
  replacesBuildings:['NL.IMBAG.Pand.0310100000681005'],
  description:'Neoromaanse zaalkerk zonder toren met een voorportaal aan de Kerkdijk en een lagere, vlak afgedekte consistorie.',
  realWorld:{address:'Kerkdijk 60, Westbroek',year:1903,groundNapM:groundNap,naveRidgeNapM:11.84,highestAhnNapM:12.071},
  sources:['https://ngk.nl/kerken/ngk-westbroek/',
    'https://www.onlinemuseumdebilt.nl/de-nederlands-gereformeerde-kerk-in-westbroek-is-gebouwd-op-een-boerderij/',
    'https://commons.wikimedia.org/wiki/File:Westbroek_Ned._Geref._Kerk.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0310100000681005','https://www.ahn.nl/ahn-viewer'],
}});
