import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'catharinakerk-borssele';
const origin = [40125,382894];
const angle = -9.35 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.549;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(30)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = true) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!arched && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-5.37,10.71],[-5.34,-10.21],[5.8,-10.21],[5.81,10.7]], [
  [.713,.005,13.605],[-.733,.002,14.135],
]);
const consistory = withRoof([[-3.83,-20.67],[4.18,-20.69],[4.27,-10.10],[-3.78,-10.10]], [
  [.824,0,9.368],[-.814,.001,9.849],[-.008,1.988,47.293],
]);
const frontBay = withRoof(rect(-2.59,9.37,3.03,11.75), [[.4,.023,13.677],[-.471,.001,14.376]]);
const towerBase = prism(rect(-1.78,8.80,2.25,11.74),relative(12.32),relative(15.48));
const shoulder = hull([
  ...ring3(rect(-1.78,8.80,2.25,11.74),relative(15.43)),
  ...ring3(rect(-.98,9.37,1.26,11.39),relative(17.01)),
]);
const lantern = prism(rect(-.89,9.50,1.15,11.28),relative(16.93),relative(20.27));
const cornice = hull([
  ...ring3(rect(-.89,9.50,1.15,11.28),relative(19.62)),
  ...ring3(rect(-1.12,9.23,1.40,11.53),relative(20.13)),
  ...ring3(rect(-1.12,9.23,1.40,11.53),relative(20.38)),
]);
const spire = hull([
  ...ring3(rect(-1.10,9.25,1.38,11.51),relative(20.33)),
  ...ring3(rect(-.68,9.65,.91,11.09),relative(21.22)),
  [.06,10.40,relative(23.92)],
]);
const chimney = prism(rect(-.01,-9.91,.96,-9.00),relative(12.27),relative(15.21));
const pilasters = [-9.35,-4.88,-.41,4.07,8.55].flatMap(y=>[
  withRoof(rect(-5.65,y-.47,-5.24,y+.47), [[1.12,0,16.0]]),
  withRoof(rect(5.70,y-.47,6.09,y+.47), [[-1.12,0,16.55]]),
]);
const doorCoping = hull([
  ...ring3(rect(-1.33,11.54,1.74,11.73),relative(5.28)),
  ...ring3(rect(-1.37,11.47,1.78,12.12),relative(5.81)),
  ...ring3(rect(-1.37,11.47,1.78,12.12),relative(6.08)),
]);

const openings = [recess(.20,11.75,1,0,0,-1,1.92,2.61,5.46,.65,false),
  recess(.21,11.75,1,0,0,-1,1.76,6.33,10.78,.52),
  recess(.17,11.74,1,0,0,-1,.88,13.48,14.73,.30,false)];
for (const y of [-7.08,-2.62,1.83,6.29]) {
  openings.push(recess(-5.36,y,0,1,1,0,1.57,5.05,9.98,.49));
  openings.push(recess(5.81,y,0,1,-1,0,1.57,5.05,9.98,.50));
}
for (const [x,y,tx,ty,ix,iy] of [[-.89,10.39,0,1,1,0],[1.15,10.39,0,1,-1,0],
  [.13,11.28,1,0,0,-1],[.13,9.5,1,0,0,1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,.92,17.89,19.94,.37));
}
for (const y of [-18.13,-16.24,-14.37]) {
  openings.push(recess(-3.80,y,0,1,1,0,.92,3.64,5.48,.33,false));
}
openings.push(recess(-3.80,-12.24,0,1,1,0,.88,2.6,5.56,.36,false));

const detailedChurch = union([nave,consistory,frontBay,towerBase,shoulder,lantern,cornice,spire,chimney,doorCoping,
  ...pilasters]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Catharinakerk (Borssele)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-6.72,-9.70],[-6.72,-6.14],[-6.72,-2.22],[-6.73,1.76],[-6.73,5.74],[-6.69,9.72],[-5.89,11.85],
    [-3.02,13.07],[.22,13.08],[3.47,13.07],[6.62,11.27],[7.09,8.14],[7.09,4.13],[7.08,.17],[7.08,-3.82],
    [7.07,-7.77],[6.86,-10.54],[5.59,-12.83],[5.59,-16.72],[5.54,-20.88],[4.15,-21.89],[.28,-21.95],
    [-3.66,-21.87],[-5.20,-20.96],[-5.22,-16.64],[-5.22,-12.63]],
  replacesBuildings:["NL.IMBAG.Pand.0654100000041935","NL.IMBAG.Pand.0654100000041921"],
  description:'Waterstaatskerk met vier rondboogvensters per flank, vierkante houten lantaarn boven het portaal en een lagere achteraanbouw met schildkap.',
  realWorld:{address:'Plein 66, Borssele',architect:'A. de Muijnck',constructionYears:[1846,1851],groundNapM:groundNap,highestAhnNapM:23.917},
  sources:['https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=80',
    'https://omgevingsvisie.borsele.nl/ontwikkelperspectief-dorpen/borssele/detail','https://www.hervormd-borssele.nl/',
    'https://www.hkdebevelanden.nl/','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000041935',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000041921','https://www.ahn.nl/ahn-viewer'],
}});
