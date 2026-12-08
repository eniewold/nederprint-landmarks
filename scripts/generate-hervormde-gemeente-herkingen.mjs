import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'hervormde-gemeente-herkingen';
const origin = [65231,414277];
const angle = -36.84 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.53;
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


const frontRoof = [[.002,1.009,13.196],[-.009,-1.083,10.552]];
const rearRoof = [[.003,.888,13.711],[-.003,-.966,9.207]];
const front = roofed([[-12.94,-6.58],[3.33,-6.57],[3.34,4.36],[-5.70,2.96],[-12.94,2.92]],frontRoof);
const rear = roofed(rect(3.21,-6.57,13.49,4.37),rearRoof);
const northWing = roofed([[-7.87,7.11],[-5.71,7.10],[-5.73,-.34],[.87,-.33],
  [.87,9.49],[-7.87,9.34]],[[1.285,.003,17.541],[-1.268,-.006,6.336]]);
const flatAnnex = roofed([[-1.45,5.25],[3.49,5.32],[3.35,12.88],[-.81,12.76],[-.75,11.18],[-1.47,11.14]],
  [[-.004,-.002,4.928]]);
const lowAnnex = roofed(rect(-.60,3.8,3.48,5.58),[[.376,-.043,2.875]]);
const towerBase = taper(rect(-14.94,-3.08,-11.67,-.39),rect(-14.81,-2.93,-11.76,-.55),groundNap+base,7.22);
const tower = taper(rect(-14.79,-2.91,-11.78,-.57),rect(-14.71,-2.80,-11.82,-.63),7.06,14.23);
const ledge = taper(rect(-14.69,-2.77,-11.85,-.66),rect(-14.99,-3.08,-11.56,-.34),13.83,14.43);
const apron = taper(rect(-14.97,-3.06,-11.58,-.36),rect(-14.38,-2.47,-12.17,-.95),14.40,14.91);
const spire = hull([...ring3(rect(-14.36,-2.45,-12.19,-.97),relative(14.86)),
  [-13.70,-1.27,relative(18.14)]]);
const frontSill = prism(rect(-15.06,-2.31,-14.53,-1.05),base,relative(1.75));
const cuts = [archedRecess(-14.89,-1.72,0,1,1,0,1.41,1.65,4.53,.39),
  archedRecess(-14.75,-1.73,0,1,1,0,1.01,8.28,9.30,.27)];
for(const [x,y,tx,ty,ix,iy] of [[-14.72,-1.71,0,1,1,0],[-11.81,-1.71,0,1,-1,0],
  [-13.30,-2.81,1,0,0,1],[-13.30,-.62,1,0,0,-1]]) {
  cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.07,11.51,13.42,.39));
}
for(const x of [-10.54,-7.42,-4.18,-.96,2.53,5.85,9.09,12.03]){
  cuts.push(archedRecess(x,-6.57,1,0,0,1,1.42,2.63,6.78,.44));
}
for(const x of [5.82,9.05,12.00]) {
  cuts.push(archedRecess(x,4.37,1,0,0,-1,1.47,2.63,5.70,.41));
}
for(const y of [5.40,7.53]){
  cuts.push(archedRecess(.87,y,0,1,-1,0,1.25,2.42,6.34,.40));
}
const detailed = union([front,rear,northWing,flatAnnex,lowAnnex,towerBase,tower,ledge,apron,spire,frontSill])
  .subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Gemeente Herkingen',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.72,-4.68],[-17.18,-2.85],[-17.20,-.73],[-16.40,1.26],[-13.38,-7.57],
    [-9.76,-7.81],[-6.12,-7.77],[-2.65,-7.77],[.81,-7.89],[4.42,-7.89],[8.56,-7.84],[12.10,-7.77]],
  replacesBuildings:['NL.IMBAG.Pand.0504100001641070'],
  description:'Hervormde kerk aan de Scharloodijk met smalle vierkante westtoren, vlakke verbreding onder de spits, gekoppelde zadeldaken, noordvleugel en lagere aanbouw.',
  realWorld:{address:'Scharloodijk 33, Herkingen',monument:42004,groundNapM:groundNap,nokNapM:11.96,ahnTowerNapM:18.066,bagFootprintM2:350.593},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/42004','https://herkingen.protestantsekerk.net/geschiedenis/',
    'https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_Herkingen_-_aanzicht.jpg',
    'https://commons.wikimedia.org/wiki/File:Toren_Hervormde_Kerk_Herkingen.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0504100001641070','https://www.ahn.nl/ahn-viewer'],
}});
