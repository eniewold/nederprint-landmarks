import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'nh-kerk-hoogblokland';
const origin = [126587,431782];
const angle = 6.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.94;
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


const longRoof = [[.001,1.053,14.377],[.003,-1.045,16.418]];
const footprint = [[-14.23,-5.30],[12.66,-5.32],[16.33,-1.58],[16.33,3.40],[12.57,7.08],[-14.22,7.10]];
const hall = roofed(footprint,[...longRoof,[-1.136,-.957,30.71],[-1.066,1.061,28.09],[-1.703,.17,36.826]]);
const westGable = roofed(rect(-14.33,-5.28,-13.46,7.09),[[.001,1.053,14.52],[.003,-1.045,16.55]]);
const tower = taper(rect(-13.91,-1.72,-8.70,3.57),rect(-13.75,-1.60,-8.80,3.45),groundNap+base,21.42);
const cornice = taper(rect(-13.72,-1.57,-8.83,3.41),rect(-13.94,-1.81,-8.60,3.63),21.04,21.72);
const solidParapet = taper(rect(-13.87,-1.73,-8.67,3.56),rect(-13.68,-1.55,-8.86,3.38),21.68,22.64);
const points = (r) => Array.from({length:6},(_,i) => {
  const b=i*Math.PI/3;
  return [-11.23+r*Math.cos(b),.94+r*Math.sin(b)];
});
const spire = hull([...ring3(points(1.75),relative(22.58)),[-11.23,.94,relative(30.89)]]);
const cornerPiers = [];
for (const x of [-13.19,-9.38]) for (const y of [-1.10,2.88]) {
  const bottom=rect(x-.48,y-.48,x+.48,y+.48);
  cornerPiers.push(prism(bottom,relative(21.86),relative(22.95)),
    hull([...ring3(bottom,relative(22.93)),[x,y,relative(24.14)]]));
}
const pilasters = [];
for(const [y,side] of [[-5.31,-1],[7.09,1]]) {
  for(const x of [-13.43,-9.56,-5.58,-1.65,2.33,6.32,10.38,12.48]){
    const inner=y-side*.31, outer=y+side*.24;
    pilasters.push(taper(rect(x-.47,Math.min(inner,outer),x+.47,Math.max(inner,outer)),
      rect(x-.40,Math.min(inner,outer),x+.40,Math.max(inner,outer)),groundNap+base,8.48));
  }
}
const cuts = [archedRecess(-14.33,.79,0,1,1,0,1.83,2.04,5.24,.47),
  archedRecess(-14.33,.79,0,1,1,0,1.16,9.81,10.96,.29)];
for(const [y,side] of [[-5.31,-1],[7.09,1]]) {
  for(const [x,low] of [[-11.49,6.71],[-7.58,4.87],[-3.61,4.87],[.35,4.87],[4.32,4.87],[8.35,4.87],[11.68,6.71]]) {
    cuts.push(archedRecess(x,y,1,0,0,-side,1.36,low,8.12,.40));
  }
}
for(const [x,y,tx,ty,ix,iy] of [[-13.77,.91,0,1,1,0],[-8.80,.91,0,1,-1,0],
  [-11.25,-1.61,1,0,0,1],[-11.25,3.46,1,0,0,-1]]) {
  for(const u of [-.61,.61]){
    cuts.push(archedRecess(x+tx*u,y+ty*u,tx,ty,ix,iy,.92,17.26,19.24,.42));
    cuts.push(archedRecess(x+tx*u,y+ty*u,tx,ty,ix,iy,.90,13.01,14.72,.34));
  }
  cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.15,19.30,20.47,.29));
}
for(const y of [.91]) cuts.push(archedRecess(16.33,y,0,1,-1,0,1.33,4.89,8.30,.42));
const detailed = union([hall,westGable,tower,cornice,solidParapet,spire,...cornerPiers,...pilasters])
  .subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'NH Kerk (Hoogblokland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.72,-6.25],[-15.87,-3.15],[-15.78,.41],[-15.74,3.92],[-15.31,7.8],
    [-10.91,8.16],[-6.19,8.14],[-1.35,8.15],[4.03,8.14],[8.32,8.12],[13.2,8.11],[16.57,5.39]],
  replacesBuildings:['NL.IMBAG.Pand.0689100000003191'],
  description:'Waterstaatskerk uit 1880–1881 met rondboogvensters, driezijdige consistorieruimte en ingebouwde westtoren met vier hoektorentjes en zeszijdige spits.',
  realWorld:{address:'Dorpsweg 80A, Hoogblokland',monument:366791,construction:'1880–1881',groundNapM:groundNap,nokNapM:15.43,ahnTowerNapM:30.854,bagFootprintM2:365.054},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/366791',
    'https://commons.wikimedia.org/wiki/File:Hoogblokland_RM_NH_Kerk.jpg',
    'https://commons.wikimedia.org/wiki/File:De_Hervormde_kerk_van_Hoogblokland..JPG',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000003191','https://www.ahn.nl/ahn-viewer'],
}});
