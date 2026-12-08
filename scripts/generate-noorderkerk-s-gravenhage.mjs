import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'noorderkerk-s-gravenhage';
const origin = [79594,455592];
const angle = -52.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.76;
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

// De lange kerkzaal en de korte straatarm vormen samen een T.
const hall=fromPlanes([[-11.26,-12.78],[5.87,-12.97],[5.80,9.78],[3.00,9.89],
  [2.28,10.64],[-11.29,10.48]],
  [[.998,.006,22.035],[-1.004,-.004,18.116]]);
const frontHall=fromPlanes([[-2.15,-7.56],[5.81,-7.48],[11.55,-7.55],
  [11.53,-3.18],[11.54,-1.37],[11.39,4.77],[5.67,4.73],[-2.15,4.65]],
  [[.027,-1.284,18.148],[.014,1.275,21.811]]);

// De hoge toren heeft vier gemetselde topgevels. Hun hellingen
// dragen de ruitvormige vlakken van de spits.
const highOutline=[[5.64,4.73],[9.90,4.71],[11.42,4.77],[11.38,5.50],
  [11.60,5.52],[11.57,10.45],[10.34,10.59],[9.11,10.59],[6.92,10.53],
  [6.91,9.77],[5.63,9.77]];
const highTower=fromPlanes(highOutline,[
  [1.732,-1.654,28.27],[-1.659,1.751,32.39],
  [-1.686,-1.685,59.86],[1.617,1.636,3.33],
]);
// Bij de lage toren ligt een korte schildkap terug achter de daklijst.
const lowTower=fromPlanes([[6.98,-12.98],[11.70,-13.04],[11.68,-8.84],
  [11.53,-8.81],[11.50,-8.09],[9.23,-8.17],[9.23,-8.36],[6.90,-8.51]],
  [[-.014,1.207,33.001],[1.144,.011,9.423],[-1.184,-.014,30.709],[.002,-1.18,7.37]]);
const lowLink=fromPlanes([[5.71,-12.97],[7.09,-12.99],[6.95,-8.51],[9.24,-8.36],
  [9.24,-7.39],[5.71,-7.41]],[[0,.003,12.389]]);
const highLink=fromPlanes([[5.63,4.67],[7.64,4.72],[8.46,6.01],[7.43,8.39],
  [5.66,8.88]],[[.007,.028,12.109]]);

// De aangesloten woning en de tussenruimten zijn onderdeel van hetzelfde BAG-pand.
const house=fromPlanes([[2.20,9.76],[6.91,9.59],[8.26,10.16],[11.38,10.44],
  [11.32,17.88],[-3.22,17.91],[-2.41,15.10],[-2.59,13.07],[.81,12.71]],
  [[.050,-.002,13.264],[-2.685,-.004,41.558]]);
const serviceTop=fromPlanes([[-5.91,10.30],[-2.97,10.17],[2.38,10.59],[1.02,12.79],
  [-4.47,13.24],[-5.91,13.01],[-5.94,11.29]], [[-.006,-.158,15.858]]);
const serviceLow=fromPlanes([[-5.86,12.81],[-4.40,13.12],[-2.52,12.97],[-2.34,15.04],
  [-3.21,17.94],[-6.06,17.95]], [[.014,-.023,6.959]]);
const serviceFar=fromPlanes([[-10.83,10.46],[-5.85,10.29],[-5.86,17.95],
  [-10.19,17.91],[-10.12,16.80],[-10.82,16.34]], [[.014,-.018,5.398]]);
const rearLink=fromPlanes([[-13.49,-12.77],[-11.04,-12.78],[-11.18,-6.14],
  [-11.29,-6.17],[-11.29,-8.23],[-13.43,-8.36]],[[.034,.002,4.626]]);
const rearRoom=fromPlanes(rect(-15.47,-12.74,-13.38,-5.85),[[.017,-.006,3.945]]);

function roundRecess([x,y],normal,width,level,depth) {
  const ring=Array.from({length:20},(_,i) => {
    const a=i*Math.PI/10;
    return [.5*width*Math.cos(a),level+.5*width*Math.sin(a)];
  });
  const shifted=ring.map(([w,h])=>[w,h+1.30*Math.max(0,h-level)]);
  return hull([...reliefProfile([x,y],normal,ring,-depth),
    ...reliefProfile([x,y],normal,shifted,.40)]);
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

// Het uitkragende portaal en de stenen lijsten zijn steunvrij afgeschuind.
const entry=loft([
  [groundNap+base,rect(11.25,-3.29,12.10,.42)],
  [5.87,rect(11.23,-3.29,12.10,.42)],
  [9.88,[[11.23,-1.43],[12.10,-1.43]]],
]);
const steps=prism(rect(11.22,-2.81,12.26,-.04),base,z(2.21));
function streetCornice(x,y0,y1,top) {
  return loft([
    [top-.43,rect(x-.39,y0,x-.11,y1)],
    [top-.12,rect(x-.39,y0,x+.14,y1)],
    [top,rect(x-.39,y0,x+.14,y1)],
  ]);
}
const bands=[
  streetCornice(11.56,5.55,10.41,21.21),
  streetCornice(11.62,-12.94,-8.92,17.11),
  streetCornice(11.56,5.61,10.37,5.28),
  streetCornice(11.62,-12.93,-8.90,5.28),
  streetCornice(11.31,10.77,17.85,11.11),
];
function dormer(y) {
  return fromPlanes(rect(9.46,y-.82,10.92,y+.82),
    [[0,.82,13.35-.82*y],[0,-.82,13.35+.82*y]]);
}
const dormers=[dormer(12.52),dormer(15.91)];

const cuts=[
  roman([12.1,-1.43],[1,0],2.08,2.13,5.08,1.04,.50),
  roundRecess([11.54,-1.42],[1,0],4.15,13.15,.42),
  roman([11.53,-5.03],[1,0],2.44,3.45,9.32,1.08,.44),
  roman([11.48,2.46],[1,0],2.44,3.45,9.32,1.08,.44),
  roman([11.69,-10.93],[1,0],1.90,1.91,4.03,1.00,.44),
  roman([11.68,-10.87],[1,0],1.88,6.04,11.55,1.06,.40),
  roman([11.56,7.94],[1,0],1.91,1.91,4.04,1.00,.42),
  roman([11.57,7.90],[1,0],1.90,6.13,13.52,1.03,.43),
  roundRecess([11.58,7.90],[1,0],1.52,17.61,.39),
];
for (const [x,y,nx,ny] of [
  [11.57,7.92,1,0],[5.63,7.91,-1,0],[8.74,10.57,0,1],[9.04,4.73,0,-1],
]) {
  for (const [shift,h] of [[-1.11,24.53],[0,25.88],[1.11,24.53]]) {
    cuts.push(roman([x-ny*shift,y+nx*shift],[nx,ny],.82,22.16,h-.55,.55,.42));
  }
}
for (const [x,y,nx,ny] of [
  [11.69,-10.86,1,0],[6.95,-10.95,-1,0],[9.10,-12.99,0,-1],[10.20,-8.58,0,1],
]) {
  for (const shift of [-1.27,-.55,.55,1.27]) {
    cuts.push(roman([x-ny*shift,y+nx*shift],[nx,ny],.47,14.22,16.31,.45,.32));
  }
}
for (const y of [-7.8,-3.0,1.85,6.68]) {
  for (const shift of [-.74,0,.74]) {
    cuts.push(roman([-11.29,y+shift],[-1,0],.57,4.31,9.01+(shift===0?.37:0),.32,.30));
  }
}
for (const y of [12.10,13.57,15.18,16.84]) {
  cuts.push(roman([11.33,y],[1,0],.92,2.75,5.98,.16,.34));
  cuts.push(roman([11.33,y],[1,0],.92,7.15,9.84,.16,.34));
}
for (const y of [12.52,15.91]) cuts.push(roman([10.92,y],[1,0],1.10,11.89,12.79,.15,.25));

const church=union([hall,frontHall,highTower,lowTower,lowLink,highLink,house,serviceTop,
  serviceLow,serviceFar,rearLink,rearRoom,entry,steps,...bands,...dormers])
  .subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Noorderkerk ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[13.63,-12.87],[13.66,-10.56],[13.62,-8.37],[13.57,-6.11],[13.59,-3.91],
    [13.66,-1.61],[13.62,.72],[13.60,2.97],[13.55,5.20],[13.57,7.44],[13.58,9.60],
    [13.53,11.96],[13.48,14.21],[13.45,16.52],[15.18,-10.92],[15.04,-6.25],[15.09,-1.78],
    [15.10,2.73],[15.08,7.26],[14.98,12.01],[14.92,16.61],[-13.49,10.06],[-13.41,7.35],
    [-13.48,2.27],[-13.72,-2.62],[-16.82,-7.03],[-16.94,-11.65]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000281033'],
  description:'Neoromaanse kerk uit 1906 met T-vormige kap, een roosvenster, ongelijke geveltorens en de aangebouwde woning.',
  realWorld:{address:"Schuytstraat 9 en 11, 's-Gravenhage",builtYearBAG:1906,
    architect:'J.C. Wentink',heritageStatus:'Gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:20.21,
    spireApexNapM:31.05,highestAHN5NapM:31.402},
  sources:['https://www.monumentenzorgdenhaag.nl/monumenten/schuytstraat-9-en-11',
    'https://noorderkerkdenhaag.nl/geschiedenis/',
    'https://haagsorgelkontakt.nl/kerk/noorderkerk/',
    'https://gereformeerdekerken.info/2026/10/16/120-jaar-noorderkerk-in-den-haag/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000281033',
    'https://www.ahn.nl/ahn-viewer'],
}});
