import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-brandwijk';
const origin = [115520,433624];
const angle = 9.46 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .15;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const spireNap = 21.82;
const navePlanes = [[.004,1.130,9.870],[.017,-1.211,14.224]];
// De rechthoekige zaal heeft een doorgaand zadeldak achter de westelijke puntgevel.
const nave = fromPlanes([[-10.40,-3.34],[9.055,-3.40],[9.10,6.85],[-10.40,6.85]],navePlanes);
const gable = fromPlanes(rect(8.82,-3.37,9.135,6.85),[
  [.004,1.142,9.958],[.017,-1.219,14.348],
]);
const gableFin = loft([[11.26,rect(8.93,1.46,9.10,2.13)],
  [12.10,rect(8.93,1.46,9.24,2.13)],[12.35,rect(8.96,1.51,9.19,2.10)]]);

// De lage achterbouw en haakse zuidvleugel hebben een gezamenlijke aflopende kap.
const rearWing = fromPlanes([[8.98,-3.40],[11.94,-3.43],[12.20,6.85],[8.93,6.85]],
  [[-1.272,-.033,17.158]]);
const southWing = fromPlanes([[4.35,-8.68],[11.26,-8.68],[11.40,-3.42],
  [9.05,-3.40],[9.02,-3.27],[4.35,-3.31]],
  [[-1.272,-.033,17.158],[1.194,.048,-1.320]]);

// De vier topgevels dragen de uit vier brede voeten naar een naald toelopende spits.
const towerX = -9.34;
const towerY = 1.99;
const towerOutline = rect(-10.40,.73,-8.29,3.25);
const shaft = prism(towerOutline,z(9.92),z(15.10));
const towerTopWest = fromPlanes(rect(-10.40,.76,-9.27,3.23),
  [[0,1.37,13.88],[0,-1.37,19.36]]);
const towerTopEast = fromPlanes(rect(-9.45,.757,-8.292,3.23),
  [[0,1.35,13.91],[0,-1.36,19.32]]);
const towerTopSouth = fromPlanes(rect(-10.41,.74,-8.30,2.03),
  [[1.63,0,31.70],[-1.60,0,1.49]]);
const towerTopNorth = fromPlanes(rect(-10.41,1.94,-8.30,3.247),
  [[1.63,0,31.70],[-1.60,0,1.49]]);
function octagon(radius) {
  const corner = radius*(Math.sqrt(2)-1);
  return [[towerX-radius,towerY-corner],[towerX-corner,towerY-radius],
    [towerX+corner,towerY-radius],[towerX+radius,towerY-corner],
    [towerX+radius,towerY+corner],[towerX+corner,towerY+radius],
    [towerX-corner,towerY+radius],[towerX-radius,towerY+corner]];
}
const spire = loft([[14.80,octagon(.95)],[16.27,octagon(.93)],
  [17.36,octagon(.66)],[20.75,octagon(.24)],[spireNap,[[-9.46,2.03]]]]);

function pilaster([x,y],[nx,ny],width,depth,top) {
  const face = (along,reach) => [x+nx*reach-ny*along,y+ny*reach+nx*along];
  return prism([face(-width/2,-.37),face(width/2,-.37),face(width/2,depth),
    face(-width/2,depth)],base,z(top));
}
const pilasters = [];
for (const x of [-9.79,-5.70,-1.56,2.53,6.17]) {
  pilasters.push(pilaster([x,-3.36],[0,-1],.91,.17,5.75));
  pilasters.push(pilaster([x,6.85],[0,1],.91,.17,5.79));
}
const stoop = loft([
  [base+groundNap,rect(-11.15,-3.21,-10.25,6.72)],
  [.21,rect(-11.15,-3.21,-10.25,6.72)],
  [.43,rect(-10.92,-3.21,-10.25,6.72)],
]);

const cuts = [
  roman([-10.40,-1.62],[-1,0],1.16,.41,2.85,.092,.40),
  roman([-10.40,4.89],[-1,0],1.16,.41,2.85,.092,.40),
  roman([-10.40,1.83],[-1,0],.99,9.63,10.82,.095,.33),
  roman([9.135,1.48],[1,0],1.02,8.35,10.31,.10,.30),
  roman([4.35,-6.50],[-1,0],1.18,.19,2.72,.09,.26),
  roman([7.92,-8.68],[0,-1],1.29,.94,2.56,.09,.33),
  roman([11.99,1.38],[1,0],1.22,.64,2.29,.10,.28),
];
for (const x of [-7.93,-3.78,.41,4.32]) {
  cuts.push(roman([x,-3.36],[0,-1],1.72,1.74,4.55,.76,.42));
  cuts.push(roman([x,6.85],[0,1],1.72,1.74,4.55,.76,.42));
}
cuts.push(roman([7.91,6.85],[0,1],1.54,1.90,4.57,.78,.36));
for (const [p,n] of [
  [[-10.40,1.99],[-1,0]],[[-8.29,1.99],[1,0]],
  [[-9.34,.74],[0,-1]],[[-9.34,3.247],[0,1]],
]) cuts.push(opening(p,n,1.32,12.48,14.10,15.10,.42));

const clockFaces = [];
for (const [y,n] of [[.735,[0,-1]],[3.25,[0,1]]]) {
  const point = [towerX,y];
  const dial = Array.from({length:16},(_,i) => {
    const a=i*Math.PI/8;
    return [.595*Math.cos(a),11.87+.595*Math.sin(a)];
  });
  const rim = dial.map(([x,h]) => [.83*x,12.02+.83*(h-11.87)]);
  clockFaces.push(hull([...reliefProfile(point,n,dial,-.110),...reliefProfile(point,n,rim,.091)]));
}

const church = union([nave,gable,gableFin,rearWing,southWing,shaft,towerTopWest,
  towerTopEast,towerTopSouth,towerTopNorth,spire,stoop,...pilasters,...clockFaces])
  .subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlands Hervormde Kerk Brandwijk (Brandwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12.0,-2.8],[-12.0,-.3],[-12.0,2.2],[-12.0,4.7],[-12.0,7.2],
    [-9.2,8.1],[-6.7,8.1],[-4.2,8.1],[-1.7,8.1],[.8,8.1],[3.3,8.1],[5.8,8.1],[8.3,8.1],
    [10.8,8.1],[13.2,6.3],[13.2,3.8],[13.2,1.3],[13.2,-1.2],[-8.8,-4.75],
    [-6.3,-4.75],[-3.8,-4.75],[-1.3,-4.75],[1.2,-4.75]],
  replacesBuildings:['NL.IMBAG.Pand.0693100000002232'],
  description:'Eenbeukige dorpskerk uit 1824 met twee entrees in de westgevel, een houten dakruiter en een haakse achtervleugel.',
  realWorld:{address:'Brandwijksedijk 19, Brandwijk',builtYearBAG:1824,contractor:'W. van der Wiel',
    heritageStatus:'Gemeentelijk monument',bagFootprintM2:266.4,groundNapM:groundNap,naveRidgeNapM:12.06,
    highestAHN5NapM:23.419,spireApexNapM:spireNap},
  sources:['https://hervormdbrandwijk.nl/kerk/historie/',
    'https://www.molenlanden.nl/sites/default/files/2021-12/2021%20Monumentenregister%20def.%20dec%20-%20Molenlanden.pdf#page=2',
    'https://www.rd.nl/artikel/1078303-hervormd-brandwijk-was-in-de-vorige-eeuw-getuige-van-een-opwekking',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Brandwijk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0693100000002232',
    'https://www.ahn.nl/ahn-viewer'],
}});
