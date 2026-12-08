import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'dorpskerk-heerjansdam';
const origin = [98250,427844];
const angle = -4.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .29;
const base = -.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}


const longRoof = [[0,1.46,23.063],[-.001,-1.471,9.417]];
const nave = roofed([[-13.32,-10.65],[5.01,-10.59],[5.01,1.31],[.59,1.31],[.59,1.78],
  [-12.66,1.27],[-12.68,1.99],[-13.32,2.01]],longRoof);
const naveGable = roofed(rect(4.44,-10.58,5.08,1.37),[[0,1.46,23.26],[-.001,-1.471,9.61]]);
const choir = roofed([[4.72,-9.60],[6.76,-9.60],[6.76,-8.92],[14.60,-8.89],
  [18.06,-6.69],[18.06,-2.61],[14.57,-.43],[8.22,-.25],[4.72,-.26]],
  [[-.077,1.198,18.903],[-.014,-1.135,7.468],[-1.206,.006,29.683],
    [-.619,-1.054,16.376],[-.62,1.030,25.85]]);
const northWing = roofed(rect(-8.63,.37,.14,10.32),[[.68,-.005,12.461],[-.696,-.015,6.857]]);
const smallAnnex = roofed(rect(4.50,-.13,7.84,2.79),[[-.024,-1.6,7.54],[-.059,1.44,3.259]]);
const tower = taper(rect(-17.83,-7.49,-12.97,-1.86),rect(-17.71,-7.29,-13.02,-1.97),groundNap+base,13.07);
const bellRoom = prism(rect(-17.63,-7.24,-13.13,-2.02),relative(12.96),relative(20.37));
const cornice = taper(rect(-17.61,-7.21,-13.16,-2.04),rect(-17.79,-7.39,-12.99,-1.86),20.03,20.53);
const octagonal = (cx,cy,r,cut) => [[-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],
  [r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut]].map(([x,y])=>[cx+x,cy+y]);
const lowerSpire = octagonal(-15.78,-4.82,1.66,.72);
const upperSpire = octagonal(-15.88,-4.92,1.15,.52);
const spireShoulder = taper(lowerSpire,upperSpire,20.51,21.87);
const spire = hull([...ring3(upperSpire,relative(21.86)),[-16.11,-5.04,33.64-groundNap]]);
const towerPiers = [];
for(const y of [-7.48,-1.88]){
  const side=y<-4?-1:1;
  towerPiers.push(taper(rect(-18.88,y-.53,-16.80,y+.53),rect(-18.18,y-.40,-16.89,y+.40),
    groundNap+base,12.92));
  towerPiers.push(taper(rect(-17.76,side<0?-8.55:-2.40,-16.69,side<0?-7.10:-.84),
    rect(-17.60,side<0?-7.79:-2.26,-16.81,side<0?-7.12:-1.55),groundNap+base,12.87));
}
const piers = [];
const cuts = [archedRecess(-17.83,-4.70,0,1,1,0,1.79,.52,4.76,.49),
  archedRecess(-17.74,-4.70,0,1,1,0,2.07,6.71,12.31,.45)];
for(const [x,y,tx,ty,ix,iy] of [[-17.63,-4.65,0,1,1,0],[-13.13,-4.65,0,1,-1,0],
  [-15.38,-7.24,1,0,0,1],[-15.38,-2.02,1,0,0,-1]]){
  cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.27,16.0,19.65,.53));
}
for(const [edge,side,xs,z] of [[-10.61,-1,[-12.8,-8.51,-4.06,.34,4.70],7.66],
  [-8.90,-1,[7.90,11.14,14.31],7.25],[-.30,1,[8.42,11.15,14.33],7.20]]){
  const inner=edge-side*.28, out=edge+side*.82, cap=edge+side*.25;
  for(const x of xs) piers.push(taper(rect(x-.48,Math.min(inner,out),x+.48,Math.max(inner,out)),
    rect(x-.40,Math.min(inner,cap),x+.40,Math.max(inner,cap)),groundNap+base,z));
}
for(const x of [-10.87,-6.21,-1.81,2.70]) cuts.push(archedRecess(x,-10.62,1,0,0,1,1.77,3.16,7.56,.41));
for(const side of [-1,1]) for(const x of [6.25,9.53,12.70]) {
  const edge=side===-1?-8.90:-.27;
  if(side===-1||x>8.3) cuts.push(archedRecess(x,edge,1,0,0,-side,1.31,4.04,7.29,.40));
  if(x>8.3) cuts.push(archedRecess(x,edge,1,0,0,-side,.99,1.85,3.68,.37));
}
for(const x of [-7.05,-4.07,-1.37]) cuts.push(archedRecess(x,10.32,1,0,0,-1,1.09,2.8,6.43,.37));
for(const y of [2.91,5.87,8.48]){
  cuts.push(archedRecess(-8.63,y,0,1,1,0,1.19,2.66,6.37,.37));
  cuts.push(archedRecess(.14,y,0,1,-1,0,1.19,2.66,6.37,.37));
}
cuts.push(archedRecess(18.06,-4.59,0,1,-1,0,1.69,3.53,7.17,.39),
  archedRecess(-4.06,10.32,1,0,0,-1,.91,7.67,8.70,.30));

const detailed = union([nave,naveGable,choir,northWing,smallAnnex,tower,bellRoom,cornice,
  spireShoulder,spire,...towerPiers,...piers]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Heerjansdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.9,-8.57],[-20.8,-5.92],[-20.8,-3.22],[-19.8,-1.10],[-12.2,-12.36],
    [-7.25,-12.44],[-2.82,-12.40],[3.58,-12.36],[8.02,-11.25],[13.2,-11.13],[19.85,-7.31],[19.55,-4.25]],
  replacesBuildings:['NL.IMBAG.Pand.0642100000020564'],
  description:'Dorpskerk aan de Molenweg met westtoren met ranke spits, hoog schip, lagere noordvleugel en een driezijdig gesloten, lager koor.',
  realWorld:{address:'Molenweg 8, Heerjansdam',monument:21214,groundNapM:groundNap,nokNapM:16.27,ahnTowerNapM:33.473,bagFootprintM2:449.007},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/21214','https://www.openmonumentendag.nl/monument/de-dorpskerk/',
    'https://commons.wikimedia.org/wiki/File:Overzicht_toren_-_Heerjansdam_-_20376601_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Overzicht_zuidoost_gevel_-_Heerjansdam_-_20534235_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Overzicht_noordgevel_-_Heerjansdam_-_20534237_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0642100000020564','https://www.ahn.nl/ahn-viewer'],
}});
