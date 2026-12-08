import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'h-teresia-van-avila-s-gravenhage';
const origin = [80868, 454754];
const angle = 115 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.60;
const base = -2.35;
const relative = nap => nap - groundNap;
const roofPlanes = [[.003,.622,21.074],[0,-.627,30.074]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(43)));
}
function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}
function arch(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-r],[.85*r,hi-.49*r],[.52*r,hi-.17*r],[0,hi],
    [-.52*r,hi-.17*r],[-.85*r,hi-.49*r],[-r,hi-r]];
}
function recess(x,y,tx,ty,ix,iy,profile,depth) {
  return hull(profile.flatMap(([u,z],i) =>
    [-.31,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.10*(d+.31))])));
}
function ringHoriz(x,y,r,sides,phase=0) {
  return Array.from({length:sides},(_,i)=>{
    const a=phase+i*2*Math.PI/sides;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}

const hall = roofed([[-25.12,-4.32],[34.30,-4.32],[34.38,18.42],[-25.13,18.44]],
  [...roofPlanes,[.665,-.002,35.099]]);
const face = roofed([[33.76,-4.94],[36.75,-4.87],[36.72,.25],[37.42,.23],[37.56,13.73],[36.98,13.73],
  [36.80,18.95],[34.22,18.96],[33.76,18.39]],[
  [.06,.468,15.54],[.06,-.449,22.94],[0,0,20.87],
]);
const gable = roofed(rect(36.29,.29,37.58,13.69),[[0,.467,17.92],[0,-.467,24.53]]);
const cornice = taper(rect(35.81,.58,37.20,13.36),rect(35.73,.19,37.62,13.79),16.85,17.49);
const southPastoryWing = roofed([[-39.49,-10.56],[-23.66,-10.60],[-23.65,-4.23],[-24.99,-2.91],[-39.56,-2.86]],
  [[-.003,.011,13.986]]);
const linkWing = roofed([[-25.15,-3.04],[-23.64,-3.08],[-23.85,-10.64],[-15.99,-10.64],[-16.11,-4.03],[-16.01,-2.93]],
  [[-.011,.019,13.419]]);
const sidePastory = roofed([[-23.91,-26.59],[-15.32,-26.94],[-15.88,-10.47],[-23.77,-10.48],
  [-23.90,-16.70],[-20.30,-16.91],[-20.31,-19.34],[-23.88,-19.30]],[
  [-.504,0,.57],[.502,.006,19.732],[.453,-.343,10.06],
]);
const rearRoofLights = [4.1,10.72].map(y=>
  roofed(rect(-24.63,y-1.10,-22.63,y+1.12),[[.098,-.002,22.781]],relative(18.28)));
const baseTower = taper(rect(30.31,3.64,34.08,10.44),rect(31.03,4.14,35.94,9.79),21.57,26.83);
const clockFoot = taper(rect(30.66,4.20,34.10,9.70),rect(30.44,3.87,36.01,10.10),22.05,24.40);
const towerClock = prism(rect(30.47,3.90,35.98,10.07),relative(24.391),relative(30.36));
const clockCoping = taper(rect(30.59,4.04,35.84,9.95),rect(30.29,3.70,36.16,10.29),29.44,30.52);
const belfry = prism(rect(30.60,4.15,35.97,9.75),relative(30.20),relative(34.56));
const belfryCrown = taper(rect(30.73,4.24,35.84,9.61),rect(30.39,3.89,36.14,9.98),33.92,34.68);
const belfryCap = roofed(rect(30.45,3.97,36.09,9.93),[
  [.356,-.376,26.978],[.30,.294,23.874],[-.407,-.351,52.296],[-.314,.315,44.276],
],relative(34.59));
const crossPlinth = taper(rect(33.05,6.51,33.92,7.44),rect(33.26,6.75,33.65,7.17),35.62,37.24);
const frontStep = prism(rect(37.22,4.09,38.04,9.76),base,relative(2.91));
const pilasters = [1.01,3.49,10.49,13.07].map(y=>
  roofed(rect(36.97,y-.41,37.71,y+.41),[[0,0,17.42]]));
const halfColumns = [3.8,10.2].map(y=>
  prism(ringHoriz(37.43,y,.47,10,Math.PI/10),base,relative(16.93)));

const openings = [recess(37.56,6.98,0,1,-1,0,arch(3.21,2.88,8.35),.78),
  recess(37.55,6.98,0,1,-1,0,arch(2.44,8.74,13.69),.55),
  recess(37.51,2.20,0,1,-1,0,arch(1.46,7.58,13.43),.52),
  recess(37.55,11.81,0,1,-1,0,arch(1.45,7.58,13.43),.50),
  recess(35.98,6.97,0,1,-1,0,arch(1.63,26.08,28.28),.53),
];
for (const x of [-18.16,-11.65,-5.22,1.30,7.84,14.31,20.81,27.34]) {
  openings.push(recess(x,18.44,1,0,0,-1,arch(2.69,8.14,16.78),.63));
  openings.push(recess(x,-4.31,1,0,0,1,arch(2.62,8.34,16.73),.52));
}
for (const [x,y,tx,ty,ix,iy] of [[35.97,6.95,0,1,-1,0],[30.60,6.95,0,1,1,0],
  [33.29,9.75,1,0,0,-1],[33.29,4.15,1,0,0,1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,arch(2.06,30.80,34.27),.56));
}
for (const y of [2.41,6.99,11.55]) openings.push(recess(-25.10,y,0,1,1,0,arch(1.96,9.44,15.71),.37));

const detailed = union([hall,face,gable,cornice,southPastoryWing,linkWing,sidePastory,baseTower,clockFoot,towerClock,
  clockCoping,belfry,belfryCrown,belfryCap,crossPlinth,frontStep,...rearRoofLights,...pilasters,...halfColumns]).subtract(union(openings));
const church = new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"H. Teresia van Avila ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[38.57,1.28],[38.65,3.70],[38.53,5.72],[38.63,8.12],[38.57,10.56],[38.64,12.76]],
  replacesBuildings:['NL.IMBAG.Pand.0518100001746013'],
  description:'Neoclassicistische hallenkerk met fronton, pilasters, ronde bogen, klokkentoren aan het Westeinde en de aan de achterzijde geregistreerde lagere vleugels.',
  realWorld:{address:'Westeinde 12A, Den Haag',monument:17651,construction:'1839–1841',bagYear:1754,architect:'Tieleman Franciscus Suys',
    bagFootprintM2:1709.24,groundNapM:groundNap,nokNapM:25.6,ahnApexNapM:37.297},
  sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/17651',
    'https://www.monumentenzorgdenhaag.nl/monumenten/westeinde-12a-laan-117-119-231-tm-245',
    'https://denhaag.com/nl/teresia-van-avilakerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100001746013','https://www.ahn.nl/ahn-viewer'],
}});
