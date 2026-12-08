import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'remonstrantse-kerk-dordrecht';
const origin = [105551,424918];
const angle = -86.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .86;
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


const hallPlan = [[-14.14,-6.91],[-9.73,-6.97],[-9.41,-7.35],[-5.48,-7.07],
  [-1.57,-7.25],[6.10,-7.52],[6.51,-6.55],[6.31,7.53],[-1.53,7.57],
  [-9.79,7.57],[-13.86,7.94],[-13.87,4.27]];
const hallRoof = [[-.002,.978,16.166],[.002,-.99,17.011]];
const hall = roofed(hallPlan,hallRoof);
const clockRoof = [[-.13,-1.763,19.357],[-.059,1.758,19.054]];
const towerPlan = [[-17.18,-1.56],[-12.78,-1.55],[-12.82,2.44],[-17.13,2.44]];
const tower = roofed(towerPlan,clockRoof);
const belfryCap = taper(rect(-17.16,-1.53,-12.84,2.42),
  rect(-17.40,-1.77,-12.60,2.66),16.33,16.84);
const frontTowerGable = roofed(rect(-17.42,-1.67,-16.46,2.64),
  [[-.13,-1.763,19.65],[-.059,1.758,19.26]]);
const leftFrontBay = roofed([[-17.18,-3.98],[-13.55,-4.05],[-13.45,-1.40],[-17.16,-1.40]],
  [[-.057,1.004,10.87]]);
const rightFrontBay = roofed([[-17.13,2.29],[-13.55,2.25],[-13.84,4.3],[-17.13,4.51]],
  [[-.081,-1.016,11.281]]);
const entrance = roofed(rect(-17.49,-1.31,-16.70,2.01),[[0,1.04,6.22],[0,-1.04,6.98]]);
const house = roofed([[5.83,-5.96],[11.54,-6.04],[11.52,6.32],[5.91,6.42]],
  [[-.955,0,20.365],[-.008,.929,14.786],[.935,-.005,5.47],[-.004,-.98,15.8]]);
const houseBack = roofed([[11.35,-6.05],[15.60,-6.12],[15.69,6.25],[11.35,6.32]],
  [[.016,.008,4.982]]);
const dormers = [-7.77,.04].flatMap(x => [
  roofed(rect(x-.72,-3.37,x+.72,-2.05),[[1.11,0,14.68-1.11*x],[-1.11,0,14.68+1.11*x]],relative(11.9)),
  roofed(rect(x-.72,2.88,x+.72,4.32),[[1.11,0,14.62-1.11*x],[-1.11,0,14.62+1.11*x]],relative(11.9)),
]);
const parapet = [];
for (const x of [-17.15,-12.88]) for (const y of [-1.40,2.31]) {
  const corner = rect(x-.40,y-.46,x+.40,y+.46);
  const capOutline = rect(x-.35,y-.42,x+.35,y+.42);
  const rootX = x < -15 ? -16.98 : -13.13;
  const rootY = y < 0 ? -1.15 : 2.03;
  const rootOutline = rect(rootX-.17,rootY-.17,rootX+.17,rootY+.17);
  const shoulder = rect(x-.425,y-.485,x+.425,y+.485);
  parapet.push(taper(rootOutline,shoulder,14.33,15.25),prism(corner,relative(15.23),relative(17.23)),
    taper(corner,capOutline,17.19,17.60));
}
const piers = [];
const cuts = [archedRecess(-17.49,.34,0,1,1,0,2.08,1.01,5.71,.48),
  archedRecess(-17.18,-2.89,0,1,1,0,1.14,1.04,4.07,.36),
  archedRecess(-17.13,3.45,0,1,1,0,1.05,3.21,6.18,.36),
  archedRecess(-17.42,.4,0,1,1,0,1.02,17.38,19.82,.31),
  archedRecess(-17.42,.35,0,1,1,0,1.12,8.48,11.30,.42)];
for (const y of [-.36,1.18]) {
  cuts.push(archedRecess(-17.42,y,0,1,1,0,1.06,12.25,15.63,.43));
}
for (const side of [-1,1]) {
  const edge = side === -1 ? -7.08 : 7.60;
  for (const x of [-10.58,-6.90,-3.29,.34,3.94]) {
    const y = edge + (side === -1 && x > 0 ? -.18 : 0);
    cuts.push(archedRecess(x,y,1,0,0,-side,1.54,x < -10 ? 4.65 : 3.2,
      x < -10 ? 6.36 : 8.53,.61));
  }
  for (const x of [-9.37,-5.52,-1.57,2.15,6.05]) {
    const outside = side === -1 ? -7.47 - (x > 0 ? .08 : 0) : 7.96;
    const inside = edge-side*.53;
    piers.push(taper(rect(x-.50,Math.min(outside,inside),x+.50,Math.max(outside,inside)),
      rect(x-.50,Math.min(outside-side*.24,inside),x+.50,Math.max(outside-side*.24,inside)),
      groundNap+base,8.72));
  }
  const towerSide = side === -1 ? -1.55 : 2.44;
  for (const x of [-15.95,-14.35]) {
    cuts.push(archedRecess(x,towerSide,1,0,0,-side,1.01,12.39,15.59,.48));
  }
}
const detailed = union([hall,tower,frontTowerGable,belfryCap,leftFrontBay,rightFrontBay,
  entrance,house,houseBack,...dormers,...parapet,...piers]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Remonstrantse kerk (Dordrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19.8,-6.95],[-19.8,-5],[-19.8,-2.5],[-19.8,.4],[-19.8,3.3],[-19.60,6.6],
    [-13.70,-8.70],[-7.35,-8.82],[-2.40,-8.88],[2.25,-8.8],[5.85,-8.78],[-10,9.3]],
  replacesBuildings:['NL.IMBAG.Pand.0505100000016511'],
  description:'Remonstrantse zaalkerk van Hendrik Adriaan Reus, met aflopende zijtraveeën, verjongende klokkentoren onder zadeldak, rondboogvensters en aangebouwde kosterswoning.',
  realWorld:{address:'Cornelis de Wittstraat 28, Dordrecht',monument:522349,construction:'1900–1901',bagFootprintM2:440.71,groundNapM:groundNap,nokNapM:16.59,ahnTowerNapM:20.44},
  sources:['https://www.monumenten.nl/monument/522349',
    'https://dordrecht.remonstranten.nl/remonstrantse-kerk-interieur/',
    'https://commons.wikimedia.org/wiki/File:Zuid-west_gevel_-_Dordrecht_-_20061417_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Remonstrantse_Kerk_-_Cornelis_de_Wittstraat_28,_Dordrecht.JPG',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000016511',
    'https://www.ahn.nl/ahn-viewer'],
}});
