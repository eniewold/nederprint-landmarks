import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'abdijkerk-loosduinen-s-gravenhage';
const origin = [75957, 452000];
const angle = 1.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.03;
const base = -1.02;
const relative = nap => nap - groundNap;
const roofPlanes = [[.002,-1.317,24.787],[.003,1.311,19.011]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

const towerX=-12.12;
const towerY=1.97;
function octagonal(r,cut) {
  return [[-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],[r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut]]
    .map(([u,v])=>[towerX+u,towerY+v]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}

const nave = roofed([[-10.62,-3.48],[15.87,-3.42],[15.58,6.75],[16.19,7.36],
  [16.12,8.03],[-9.80,7.85],[-10.56,6.34]],roofPlanes);
const choirGable = roofed([[15.22,-3.40],[15.88,-3.38],[15.63,6.78],[16.29,7.52],[16.10,7.90],[15.19,7.86]],
  [[.002,-1.317,24.99],[.003,1.311,19.22]]);
const southAisle = roofed([[-9.86,-6.47],[15.88,-6.47],[15.81,-3.20],[-9.86,-3.22]],[[ -.001,.752,9.641]]);
const southVestibule = roofed([[-14.99,-8.73],[-9.83,-8.78],[-9.19,-.56],[-14.90,-.55]],[
  [1.214,-.014,25.737],[-1.222,.01,-4.363],
]);
const northPorch = roofed([[-9.85,7.62],[-6.23,7.63],[-6.25,9.35],[-9.80,9.34]],[
  [-.054,-1.226,15.526],
]);
const eastPier = taper([[14.10,7.54],[15.55,7.35],[17.31,8.44],[16.13,9.64]],
  [[14.18,7.58],[15.47,7.29],[16.48,7.85],[15.15,8.36]],groundNap+base,12.36);
const mainTower = prism([[-15.04,-.58],[-9.43,-.69],[-9.32,4.76],[-14.63,4.78],[-14.60,.40],[-15.04,.38]],base,relative(20.43));
const westPier = taper(rect(-15.87,3.54,-14.53,4.67),rect(-15.12,3.65,-14.31,4.31),groundNap+base,22.94);
const southTowerPier = taper(rect(-15.77,-.59,-14.36,.40),rect(-15.09,-.45,-14.31,.30),groundNap+base,21.32);
const northTowerPier = taper(rect(-14.53,4.41,-13.41,6.06),rect(-14.25,4.23,-13.55,5.08),groundNap+base,22.77);
const lowerTower = taper(rect(-14.52,-.52,-9.61,4.53),octagonal(2.85,1.37),19.63,25.34);
const lantern = prism(octagonal(2.82,1.37),relative(25.30),relative(29.53));
const crown = taper(octagonal(2.80,1.35),octagonal(2.99,1.43),29.21,29.88);
const bellSkirt = taper(octagonal(2.94,1.40),octagonal(2.29,1.06),29.80,30.82);
const spire = hull([...ring3(octagonal(2.35,1.09),relative(30.70)),[-12.21,2.00,relative(40.13)]]);
const step = prism(rect(-15.05,.86,-14.25,3.21),base,relative(2.21));

const openings = [recess(-14.97,1.99,0,1,1,0,2.18,2.20,6.36,.57),
  recess(-14.67,1.99,0,1,1,0,1.44,12.16,18.19,.47),
  recess(-14.15,-8.76,1,0,0,1,1.23,2.73,5.31,.42)];
const buttresses = [];
for (const x of [-4.38,.55,5.47,10.39]) {
  buttresses.push(taper(rect(x-.53,7.49,x+.53,9.39),rect(x-.43,7.31,x+.43,8.27),groundNap+base,12.63));
}
for (const x of [-7.52,-2.02,2.95,7.91,12.81]) {
  for (const shift of [-.64,.64]) openings.push(recess(x+shift,7.85,1,0,0,-1,.99,9.24,15.49,.47));
  openings.push(recess(x,7.85,1,0,0,-1,1.01,4.65,8.36,.36));
}
for (const x of [-7.03,-2.13,2.80,7.75,12.69]) {
  openings.push(recess(x,-6.47,1,0,0,1,1.35,2.99,5.25,.36));
  openings.push(recess(x,-3.46,1,0,0,1,1.44,8.56,13.43,.43));
}
for (const y of [-.29,2.20,4.60]) openings.push(recess(15.82,y,0,1,-1,0,1.50,7.25,14.07,.46));
for (const [x,y,tx,ty,ix,iy] of [[-14.94,towerY,0,1,1,0],[-9.30,towerY,0,1,-1,0],
  [towerX,4.79,1,0,0,-1],[towerX,-.85,1,0,0,1]]){
  openings.push(recess(x,y,tx,ty,ix,iy,2.04,25.91,29.24,.49));
}
for (const sx of [-1,1]) for (const sy of [-1,1]) {
  const diag=Math.SQRT1_2;
  openings.push(recess(towerX+sx*2.13,towerY+sy*2.13,sy*diag,-sx*diag,-sx*diag,-sy*diag,1.46,25.91,29.24,.41));
}
const detailed = union([nave,choirGable,southAisle,southVestibule,northPorch,eastPier,mainTower,
  westPier,southTowerPier,northTowerPier,lowerTower,lantern,crown,bellSkirt,spire,step,...buttresses]).subtract(union(openings));
const church = new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Abdijkerk Loosduinen ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.72,-.34],[-16.74,.71],[-16.70,2.68],[-16.73,4.17],[-12.64,6.84],
    [-8.98,10.36],[-6.55,10.23],[-3.42,10.41],[1.77,10.28],[7.28,10.27],[11.52,10.27],[15.2,10.36]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000229697'],
  description:'Dertiende-eeuwse abdijkerk met een hoog schip, steunberen, gepaarde lancetvensters, lage zijruimte en achtkante lantaarn met leien naaldspits.',
  realWorld:{address:'Willem III straat 40, Den Haag',monument:18107,construction:'circa 1230',bagFootprintM2:453.77,groundNapM:groundNap,nokNapM:21.9,ahnSpireNapM:39.99},
  sources:['https://www.monumentenzorgdenhaag.nl/monumenten/willem-iii-straat-40',
    'https://www.abdijkerk.info/kerk.htm','https://www.protestantsekerkdenhaag.nl/kerken',
    'https://www.openmonumentendag.nl/wp-content/uploads/2025/08/250538_DSO_OMD_DIGITAAL_Totaal_Boekje_AP_v9t-2-.pdf#page=12',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000229697','https://www.ahn.nl/ahn-viewer'],
}});
