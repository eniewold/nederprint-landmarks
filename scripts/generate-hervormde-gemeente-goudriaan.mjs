import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'hervormde-gemeente-goudriaan';
const origin = [120649,435111];
const angle = 12.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .40;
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


const longRoof = [[.025,1.229,11.521],[-.009,-1.368,14.166]];
const nave = roofed([[-13.20,-3.73],[13.31,-3.72],[13.64,5.14],[6.17,5.14],
  [6.16,5.83],[-12.02,5.81],[-12.57,3.98],[-13.20,3.79]],longRoof);
const choir = roofed([[12.31,-3.70],[13.20,-3.69],[17.13,-1.84],[17.13,2.23],[13.53,5.14],[12.35,5.14]],
  [...longRoof,[-1.016,-1.201,27.22],[-.717,1.236,21.49],[-1.482,.096,32.504]]);
const northAnnex = roofed(rect(-2.04,5.06,6.21,6.93),[[.024,-.832,11.375]]);
const southAnnex = roofed(rect(-2.13,-5.45,6.25,-3.49),[[.018,1.19,11.65]]);
const westTower = taper(rect(-15.78,-1.32,-10.71,3.89),rect(-15.60,-1.20,-10.81,3.78),groundNap+base,15.10);
const upperTower = prism(rect(-15.56,-1.17,-10.85,3.75),relative(14.98),relative(17.65));
const cornice = taper(rect(-15.54,-1.15,-10.87,3.73),rect(-15.76,-1.37,-10.63,3.95),17.20,17.74);
const octagonal = (cx,cy,r,cut) => [[-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],
  [r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut]].map(([x,y])=>[cx+x,cy+y]);
const spireShoulder = taper(rect(-15.73,-1.34,-10.66,3.92),octagonal(-13.29,1.24,1.68,.73),17.72,18.42);
const spire = hull([...ring3(octagonal(-13.29,1.24,1.70,.73),relative(18.37)),
  [-13.29,1.24,relative(22.65)]]);
const footPiers = [];
for (const y of [-.95,3.60]) {
  const lower = rect(-16.00,y-.46,-15.24,y+.46);
  const mid = rect(-15.91,y-.42,-15.24,y+.42);
  footPiers.push(taper(lower,mid,groundNap+base,8.75),
    taper(mid,rect(-15.59,y-.38,-15.23,y+.38),8.72,12.41));
}
const sidePiers = [];
const cuts = [archedRecess(-15.74,1.22,0,1,1,0,1.77,.68,3.75,.54),
  archedRecess(-15.72,1.22,0,1,1,0,1.92,4.23,7.15,.42)];
for (const side of [-1,1]){
  const y=side===-1?-3.73:5.81;
  for (const x of [-10.40,-6.50,-2.16,7.63,12.93]) {
    const yy = side>0 && x>6.18 ? 5.14 : y;
    const inside=yy-side*.25, outer=yy+side*.87, cap=yy+side*.27;
    sidePiers.push(taper(rect(x-.47,Math.min(inside,outer),x+.47,Math.max(inside,outer)),
      rect(x-.40,Math.min(inside,cap),x+.40,Math.max(inside,cap)),groundNap+base,5.73));
  }
  for(const x of [-8.52,-4.37,9.81,12.01]){
    const face=side>0&&x>6.18?5.14:y;
    cuts.push(archedRecess(x,face,1,0,0,-side,1.42,2.25,x>6?6.29:5.65,.43));
  }
}
cuts.push(archedRecess(17.13,.37,0,1,-1,0,1.58,2.25,6.51,.49));
for (const [x,y,tx,ty,ix,iy] of [[-15.56,1.29,0,1,1,0],[-10.85,1.29,0,1,-1,0],
  [-13.21,-1.17,1,0,0,1],[-13.21,3.75,1,0,0,-1]]) {
  for(const v of [-1.62,-.54,.54,1.62]) {
    cuts.push(archedRecess(x+v*tx,y+v*ty,tx,ty,ix,iy,.92,14.07,17.31,Math.abs(v)<1?.49:.27));
    cuts.push(archedRecess(x+v*tx,y+v*ty,tx,ty,ix,iy,.92,10.06,13.50,.34));
  }
}
for(const v of [-1.54,0,1.55]) cuts.push(archedRecess(-15.68,1.28+v,0,1,1,0,1.17,7.60,10.22,.31));
const detailed = union([nave,choir,northAnnex,southAnnex,westTower,upperTower,cornice,
  spireShoulder,spire,...footPiers,...sidePiers]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Gemeente Goudriaan',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-1],[-17.76,1],[-17.62,3.55],[-14,-5.22],[-11.3,-5.75],[-7.72,-5.63],
    [-4.02,-5.72],[.6,-7.12],[4.5,-7.04],[9.1,-5.81],[13.0,-5.21],[16.4,-3.98]],
  replacesBuildings:['NL.IMBAG.Pand.0693100000000446'],
  description:'Hervormde kerk aan de Noordzijde in Goudriaan met vijfzijdige koorsluiting, lage zijaanbouwen en bakstenen westtoren met ingesnoerde achtkante leien spits.',
  realWorld:{address:'Noordzijde 17, Goudriaan',monument:17034,bagFootprintM2:306.961,groundNapM:groundNap,nokNapM:12.89,ahnTowerNapM:22.216},
  sources:['https://www.monumenten.nl/monument/17034','https://www.openmonumentendag.nl/monument/hervormde-kerk-24/',
    'https://commons.wikimedia.org/wiki/File:Goudriaan_Hervormde_kerk_(01).JPG',
    'https://commons.wikimedia.org/wiki/File:Goudriaan_Hervormde_kerk_(02).JPG',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0693100000000446','https://www.ahn.nl/ahn-viewer'],
}});
