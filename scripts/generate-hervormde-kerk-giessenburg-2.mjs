import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-giessenburg-2';
const origin = [119089,428558];
const angle = 9.56 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.65;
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


const navePlan = [[-16.36,-5.04],[8.52,-5.04],[8.52,7.87],[-15.46,7.86],[-15.58,4.76],[-16.36,3.54]];
const naveRoof = [[-.022,1.402,17.077],[.002,-1.446,21.382]];
const nave = roofed(navePlan,naveRoof);
const eastGable = roofed(rect(7.92,-5.10,8.65,7.94),
  naveRoof.map(([a,b,c])=>[a,b,c+.22]));
const consistory = roofed(rect(8.13,-1.70,16.45,6.71),[[-.006,-1.311,15.759],[.002,1.326,9.298]]);
const towerOutline = [[-22.96,-2.56],[-15.64,-2.56],[-16.13,-1.76],[-16.10,3.83],
  [-15.66,4.99],[-21.62,4.99],[-22.96,4.32]];
const shaft = prism(towerOutline,base,relative(19.46));
const upperOutline = rect(-22.85,-2.45,-16.13,4.44);
const bellStage = prism(upperOutline,relative(19.24),relative(26.38));
const cornice = taper(rect(-22.81,-2.40,-16.17,4.42),rect(-23.02,-2.62,-15.94,4.90),25.75,26.46);
const spire = hull([...ring3(rect(-22.92,-2.54,-16.02,4.82),relative(26.41)),
  [-19.49,1.10,relative(34.85)]]);
const cornerPiers = [];
for (const [x0,y0,dx,dy] of [[-22.95,-2.52,-1,-1],[-22.95,4.47,-1,1],
  [-16.23,-2.46,1,-1],[-16.16,4.48,1,1]]) {
  const shape = (length,width) => [[-.45,-width],[length,-width],[length,width],[-.45,width]]
    .map(([u,v])=>[x0+(dx*u-dy*v)*Math.SQRT1_2,y0+(dy*u+dx*v)*Math.SQRT1_2]);
  const low = shape(2.20,.69), mid = shape(1.63,.60), high = shape(1.12,.51);
  cornerPiers.push(taper(low,mid,groundNap+base,8.83),
    taper(mid,high,8.80,18.75),hull([...ring3(high,relative(18.75)),[x0,y0,relative(21.22)]]));
}
const navePiers = [];
const cuts = [];
for (const side of [-1,1]) {
  const y = side === -1 ? -5.04 : 7.87;
  for (const x of [-14.45,-10.60,-6.69,-2.81,1.09,4.98,8.16]) {
    const y0=y-side*.35, y1=y+side*1.03, y2=y+side*.21;
    navePiers.push(taper(rect(x-.44,Math.min(y0,y1),x+.44,Math.max(y0,y1)),
      rect(x-.40,Math.min(y0,y2),x+.40,Math.max(y0,y2)),groundNap+base,9.55));
  }
  for (const x of [-12.55,-8.70,-4.78,-.91,2.95,6.56]) {
    cuts.push(archedRecess(x,y,1,0,0,-side,1.80,3.58,9.00,.49));
  }
}
for (const [x,y,tx,ty,ix,iy] of [[-22.85,1.14,0,1,1,0],[-16.13,1.14,0,1,-1,0],
  [-19.48,-2.45,1,0,0,1],[-19.48,4.73,1,0,0,-1]]) {
  for (const v of [-1.12,.42]) cuts.push(archedRecess(x+v*tx,y+v*ty,tx,ty,ix,iy,1.36,20.44,25.22,.63));
}
cuts.push(archedRecess(-22.96,1.20,0,1,1,0,1.73,1.66,4.72,.47),
  archedRecess(-22.96,1.20,0,1,1,0,.92,9.89,12.41,.32));
for (const y of [-3.02,6.64]) cuts.push(archedRecess(8.65,y,0,1,-1,0,1.19,3.66,8.53,.39));

const detailed = union([nave,eastGable,consistory,shaft,bellStage,cornice,spire,...cornerPiers,...navePiers])
  .subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Giessen-Oudekerk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.51,-3.83],[-25.74,-.82],[-25.58,2.3],[-25.53,5.74],
    [-13.93,-6.98],[-10.42,-7.07],[-5.66,-7.01],[-.84,-7.03],[4.8,-7.07],[8.2,-6.96],[12.52,-3.35]],
  replacesBuildings:['NL.IMBAG.Pand.0689100000004280','NL.IMBAG.Pand.0689100000004281'],
  description:'Laatgotische zaalkerk aan de Oudkerkseweg, met forse westtoren met vierzijdig tentdak, overhoekse steunberen en aangebouwde consistorie.',
  realWorld:{address:'Oudkerkseweg 22, Giessen-Oudekerk',monuments:[16115,16116],bagFootprintM2:438.10,groundNapM:groundNap,nokNapM:19.36,ahnTowerNapM:35.154},
  sources:['https://www.monumenten.nl/monument/16115','https://monumentenregister.cultureelerfgoed.nl/monumenten/16116',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0038.php',
    'https://commons.wikimedia.org/wiki/File:Giessenburg_-_Oudkerkseweg_22_Nederlands_Hervormde_kerk.JPG',
    'https://commons.wikimedia.org/wiki/File:Giessenburg_16116_-_Oudkerkseweg_bij_22_Kerktoren.JPG',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000004280',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000004281',
    'https://www.ahn.nl/ahn-viewer'],
}});
