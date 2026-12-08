import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'raamstraatkerk-delft';
const origin = [83993, 446891];
const angle = -55.34 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .14;
const base = -.8;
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

const naveRoof = [[0,.965,23.362],[-.001,-.957,22.558]];
const transeptRoof = [[-.967,.004,22.777],[.958,0,23.217]];
const towerRoof = [[.024,1.698,15.936],[.013,-1.705,52.229]];
const nave = roofed(rect(-14,-9.6,25.21,8.52),naveRoof);
const frontGable = roofed(rect(24.30,-9.67,25.42,8.16),[[0,.965,23.53],[-.001,-.957,22.73]]);
const southTransept = roofed(rect(-9.03,-14.80,9.96,-5.80),transeptRoof);
const northTransept = roofed(rect(-9.11,4.90,9.89,12.78),transeptRoof);
const apseSides = Array.from({length: 10},(_,i) => {
  const bearing = -Math.PI/2 - Math.PI*i/9;
  return [-14.45 + 7.79*Math.cos(bearing), -.13 + 5.85*Math.sin(bearing)];
});
const apseRoofPlanes = Array.from({length: 9},(_,i) => {
  const bearing = -Math.PI/2 - Math.PI*(i+.5)/9;
  const a = -.87*Math.cos(bearing), b = -1.02*Math.sin(bearing);
  return [a,b,18.48 + 14.45*a + .13*b];
});
const apse = roofed([[ -12.82,-5.98],...apseSides,[-12.82,5.72]],apseRoofPlanes);
const annexes = [
  roofed(rect(-19.60,-9.77,-11.72,-5.42),[[0,.80,11.89],[-1.10,0,-8.60]]),
  roofed(rect(-19.56,5.43,-11.75,9.77),[[0,-.87,12.69],[-1.08,0,-8.52]]),
  roofed(rect(-13.89,-11.85,-8.42,-8.96),[[0,.75,17.92],[1.08,0,24.38]]),
  roofed(rect(-13.86,8.09,-8.59,11.79),[[0,-.75,17.46],[1.08,0,24.72]]),
  roofed(rect(9.48,-11.38,14.18,-8.87),[[0,.74,17.57],[-1.10,0,24.17]]),
  roofed(rect(9.55,7.88,14.52,10.38),[[0,-.75,17.7],[-1.10,0,24.70]]),
];
const stairAxis = [23.86,-9.58];
const stairRing = radius => Array.from({length: 16}, (_,i) => {
  const bearing = 2*Math.PI*i/16;
  return [stairAxis[0] + radius*Math.cos(bearing), stairAxis[1] + radius*Math.sin(bearing)];
});
const stairShaft = prism(stairRing(1.59),base,relative(19.03));
const stairCornice = taper(stairRing(1.55),stairRing(1.80),18.62,19.22);
const stairRoof = hull([...ring3(stairRing(1.78),relative(19.20)),[...stairAxis,relative(21.83)]]);
const stationSideWall = roofed(rect(20.64,-11.03,24.07,-8.60),[[.038,.71,16.40]]);
const campanile = roofed(rect(12.80,7.00,20.07,14.12), towerRoof);
const towerGables = [roofed(rect(12.80,7.16,13.55,13.98),[[.024,1.698,16.28],[.013,-1.705,52.57]],relative(26.9)),
  roofed(rect(19.31,7.14,20.07,13.98),[[.024,1.698,16.28],[.013,-1.705,52.57]],relative(26.9))];
const towerCornice = taper(rect(12.84,7.07,20.03,14.05),
  rect(12.70,6.83,20.17,14.31),27.53,28.17);
const pierCap = 10.96;
const buttresses = [];
for (const [x0,x1] of [[-9.17,-8.15],[9.00,10.08]]) {
  buttresses.push(taper(rect(x0,-15.08,x1,-14.03),rect(x0,-14.71,x1,-14.03),groundNap+base,pierCap));
  buttresses.push(taper(rect(x0,12.15,x1,13.14),rect(x0,12.15,x1,12.76),groundNap+base,pierCap));
}

const roseWindow = hull(Array.from({length: 16},(_,i) => {
  const bearing = 2*Math.PI*i/16;
  return [-.23,.42].map(d => [25.42-d,-.45 + 1.88*Math.cos(bearing),
    relative(14.55 + 1.88*Math.sin(bearing) - 1.16*(d+.23))]);
}).flat());
const openings = [roseWindow,
  archedRecess(25.42,-.45,0,1,-1,0,3.13,.08,4.41,.48)];
for (const y of [-6.48,-4.83,3.82,5.47]) {
  openings.push(archedRecess(25.42,y,0,1,-1,0,.98,11.45,17.05,.34));
  openings.push(archedRecess(25.42,y,0,1,-1,0,.98,2.4,8.0,.37));
}
for (const side of [-1,1]) {
  const face = side === -1 ? -14.80 : 12.78;
  for (const [x,head] of [[-3.98,12.28],[-2.2,14.30],[-.32,15.18],[1.55,14.65],[3.39,12.60]]) {
    openings.push(archedRecess(x,face,1,0,0,-side,1.27,5.26,head,.38));
  }
  openings.push(archedRecess(-.3,face,1,0,0,-side,1.2,17.66,20.15,.30));
}
for (const [x,y,tx,ty,ix,iy] of [
  [20.005,10.59,0,1,-1,0],[12.85,10.59,0,1,1,0],
  [16.44,14.12,1,0,0,-1],[16.44,7.02,1,0,0,1],
]) {
  for (const span of [-2.08,0,2.08]) openings.push(archedRecess(
    x+tx*span,y+ty*span,tx,ty,ix,iy,1.34,22.91,27.0,span === 0 ? .43 : .56));
  openings.push(archedRecess(x,y,tx,ty,ix,iy,1.23,17.45,21.63,.37));
}
for (const [x,inside] of [[20.07,-1],[12.80,1]]) {
  openings.push(archedRecess(x,10.59,0,1,inside,0,1.12,29.03,32.8,.34));
  for (const y of [9.18,12.0]) openings.push(archedRecess(x,y,0,1,inside,0,.92,29.07,30.05,.29));
}

const detailed = union([nave, frontGable, southTransept, northTransept, apse, ...annexes,
  stairShaft, stairCornice, stairRoof, stationSideWall, campanile, towerCornice, ...towerGables, ...buttresses]).subtract(union(openings));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Raamstraatkerk (Delft)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[27.1,-5.5],[27.2,-2.5],[27.1,1],[27.15,4],[25.7,10.4],[21.4,15.8],
    [17.6,16.4],[13.2,15.8],[5.3,-16.3],[-1.8,-16.5],[-10.6,-14.8],[-14,-12.6]],
  replacesBuildings:['NL.IMBAG.Pand.0503100000024182'],
  description:'Franciscus en Clarakerk, een kruiskerk met een afgeronde koorabsis, lage aanbouwen en een vierkante klokkentoren met zadeldak naast de ingang.',
  realWorld:{address:'Raamstraat 78, Delft',construction:'1908–1910',bagFootprintM2:1212.142,groundNapM:groundNap,nokNapM:23,ahnTowerNapM:34.91},
  sources:['https://www.openmonumentendagdelft.nl/monumenten/franciscus-en-clarakerk',
    'https://www.rkdelft.nl/parochie/kerken/martha--maria/franciscus-en-clarakerk',
    'https://commons.wikimedia.org/wiki/File:Zuidoostgevel_en_zicht_op_de_kerktoren_-_Delft_-_20334336_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Raamstraatkerk_Delft.jpg',
    'https://commons.wikimedia.org/wiki/File:Delft_-_Raamstraatkerk_1.jpg',
    'https://commons.wikimedia.org/wiki/File:Exterieur,_voorzijde_-_Delft_-_20050031_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000024182',
    'https://www.ahn.nl/ahn-viewer'],
}});
