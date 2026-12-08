import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'vredeskerk-katwijk';
const origin = [87273,468831];
const angle = -17.20 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.10;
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


const longRoof = [[-.971,-.004,21.654],[.982,.011,17.252],[0,0,19.48]];
const churchBays = [
  roofed([[-6.67,-23.42],[9.24,-23.30],[9.22,-11.72],[-9.65,-11.56],[-9.65,-20.47],[-6.67,-20.45]],
    [...longRoof,[-.003,.853,36.659]]),
  roofed(rect(-9.72,-12.15,10.22,-2.27),longRoof),
  roofed(rect(-9.75,-19.98,2.52,-2.75),[[-.014,.983,30.636],[.001,-.974,8.342],[.831,.004,24.81],[0,0,19.48]]),
  roofed(rect(-.30,-12.01,11.44,2.32),[...longRoof,[0,-.827,17.261]]),
];
const northHall = roofed([[-15.04,3.54],[-14.76,10.83],[-13.85,14.97],[-12.71,17.63],
  [-12.10,24.73],[-4.91,23.89],[-6.25,12.84],[1.55,11.98],[1.76,2.12],[-4.21,2.18],[-13.90,1.52]],
  [[.001,0,13.673]]);
const eastHall = roofed([[8.61,-23.30],[15.37,-22.53],[18.34,-21.46],[18.17,-2.32],[10.78,-2.16],
  [9.18,-10.65],[8.61,-10.67]],[[-.006,-.001,13.365]]);
const northEntry = roofed([[-13.94,-2.61],[-9.67,-2.76],[-8.23,-3.06],[2.25,-2.17],[2.26,2.19],
  [-14.86,3.53]],[[.010,.009,9.98]]);
const cornerRooms = [
  roofed(rect(2.07,.62,8.52,2.38),[[-.005,-.277,9.898]]),
  roofed(rect(8.32,-2.23,11.45,2.37),[[.007,.025,9.602]]),
];
const westGable = roofed(rect(-9.77,-19.99,-8.60,-2.71),
  [[-.014,.983,30.636],[.001,-.974,8.342],[.831,.004,25.20],[0,0,19.62]]);
const southGable = roofed(rect(-6.68,-23.63,9.25,-22.55),
  [[-.971,-.004,21.80],[.982,.011,17.39],[-.003,.853,36.88],[0,0,19.59]]);
const cuts = [];
for(const [x,y,tx,ty,ix,iy] of [[-9.77,-11.48,0,1,1,0],[2.42,-23.56,1,0,0,1]]) {
  for(const u of [-2.84,-1.40,0,1.40,2.84]){
    cuts.push(archedRecess(x+tx*u,y+ty*u,tx,ty,ix,iy,1.02,14.25,17.85,.43));
  }
  for(const shift of [-3.6,3.6]) for(const u of [-1.22,0,1.22]){
    const v=shift+u;
    cuts.push(archedRecess(x+tx*v,y+ty*v,tx,ty,ix,iy,.99,9.91,14.22,.44));
    cuts.push(archedRecess(x+tx*v,y+ty*v,tx,ty,ix,iy,.90,7.36,9.23,.37));
  }
}
cuts.push(archedRecess(-9.71,-20.13,0,1,1,0,3.04,6.45,10.87,.53),
  archedRecess(-6.63,-22.06,0,1,1,0,1.47,6.39,8.74,.47),
  archedRecess(-13.94,-.66,0,1,1,0,1.41,6.38,8.93,.44));
const piers = [];
for(const y of [-19.94,-16.71,-12.73,-8.13,-4.10]){
  piers.push(taper(rect(-10.23,y-.46,-9.41,y+.46),rect(-9.82,y-.43,-9.43,y+.43),groundNap+base,10.53));
}
for(const x of [-6.25,-3.54,2.42,8.79]){
  piers.push(taper(rect(x-.45,-24.00,x+.45,-23.05),rect(x-.42,-23.50,x+.42,-23.08),groundNap+base,10.53));
}
const detailed = union([...churchBays,northHall,eastHall,northEntry,...cornerRooms,westGable,southGable,...piers])
  .subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Vredeskerk (Katwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.42,-.49],[-16.9,-4.43],[-12.43,-8.10],[-12.62,-12.1],[-12.57,-16.42],
    [-12.00,-20.50],[-8.58,-24.78],[-3.29,-25.13],[2.65,-25.13],[8.36,-24.94],[13.93,-24.18],[18.38,-23.72]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000103'],
  description:'Vredeskerk van H.J. Jesse met kruisende hoge kappen, twee hoge venstergevels, entree op de hoek en lagere aanbouwen met platte daken.',
  realWorld:{address:'Voorstraat 35, Katwijk aan Zee',designation:'gemeentelijk monument',construction:'1905',
    groundNapM:groundNap,nokNapM:19.48,ahnTopNapM:19.412,bagFootprintM2:953.373},
  sources:['https://www.vredeskerkkatwijk.nl/vredeskerk-monument','https://www.openmonumentendag.nl/monument/gereformeerde-vredeskerk/',
    'https://commons.wikimedia.org/wiki/File:Vredeskerk_(Katwijk)_(1).jpg','https://commons.wikimedia.org/wiki/File:Vredeskerk_(Katwijk)_(2).jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000103','https://www.ahn.nl/ahn-viewer'],
}});
