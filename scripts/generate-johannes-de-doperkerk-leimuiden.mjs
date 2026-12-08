import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johannes-de-doperkerk-leimuiden';
const origin = [105959,469440];
const angle = 5.03 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.78;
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




const spireNap=32.24;
// Doorgaande steile kap over de zaal met een driezijdig gesloten koor.
const nave = fromPlanes([[-12.69,-4.218],[13.88,-4.220],[13.88,8.196],[-11.81,8.198],
  [-11.93,6.05],[-14.53,4.69],[-16.15,3.61],[-16.16,.061],[-14.69,-.69],[-12.64,-2.73]],[
  [.004,-1.218,16.67],[.005,1.235,12.217],
]);
const choir = fromPlanes([[13.55,-4.218],[16.118,-4.212],[19.773,-.60],[19.778,4.474],
  [16.1,8.193],[13.545,8.196]],[
  [.004,-1.218,16.67],[.005,1.235,12.217],[-.822,-.87,27.085],[-.866,.875,24.706],[-1.199,.091,30.519],
]);

// De twee uitgebouwde vertrekken flankeren de ingang en dragen veelhoekige schildkappen.
const northRoom = fromPlanes([[-18.015,8.585],[-18.046,5.714],[-16.137,3.645],
  [-10.565,3.65],[-10.563,10.392],[-15.98,10.466]],[
  [1.083,.388,21.179],[.872,-.779,26.359],[-1.071,.512,-7.16],[-1.316,-.004,-9.43],
]);
const southRoom = fromPlanes([[-18.024,-1.405],[-18.048,-4.277],[-16.179,-6.304],
  [-10.763,-6.373],[-10.73,.049],[-16.098,.041]],[
  [1.10,-.445,22.734],[.647,.915,20.234],[-1.103,.507,-6.965],[-1.352,-.039,-11.91],
]);

// Kleine dakkapellen behouden hun dakvlak en voorzijde in het lichtere dakvlak van de zaal.
function dormer(x,y,forward,top,width) {
  const close=y-forward*.46;
  const edge=y+forward*.93;
  const footprint=rect(x-width/2,Math.min(close,edge),x+width/2,Math.max(close,edge));
  return fromPlanes(footprint,[[1.32,0,top-1.32*x],[-1.32,0,top+1.32*x]]);
}
const dormers=[
  dormer(-9.12,-.36,-1,13.12,1.13),dormer(-4.14,-1.39,-1,12.00,1.07),
  dormer(.97,-.34,-1,13.23,1.10),dormer(5.89,-1.51,-1,11.99,1.09),
  dormer(10.86,-.40,-1,13.20,1.09),
  dormer(-9.18,4.09,1,13.13,1.09),dormer(-.31,5.04,1,11.96,1.07),
  dormer(9.56,4.01,1,13.19,1.10),
];

const towerX=-14.27;
const towerY=1.89;
function square(hw,hh,dx=0,dy=0) { return rect(towerX+dx-hw,towerY+dy-hh,towerX+dx+hw,towerY+dy+hh); }
function octagon(radius,dx=0,dy=0) {
  const corner=radius*(Math.sqrt(2)-1);
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([x,y])=>[x+towerX+dx,y+towerY+dy]);
}
const tower = loft([
  [base+groundNap,square(1.975,1.843,.139,-.047)],[11.68,square(1.977,1.841,.139,-.047)],
  [12.10,square(1.959,1.82,.145,-.035)],[20.12,square(1.958,1.819,.145,-.035)],
]);
const shoulder = loft([[11.55,square(1.941,1.802,.150,-.041)],
  [11.99,square(2.119,2.001,.151,-.039)],[12.15,square(2.101,1.979,.154,-.035)]]);
const cornice = loft([[19.89,square(1.949,1.800,.145,-.036)],
  [20.29,square(2.115,1.967,.144,-.036)],[20.48,square(2.108,1.958,.145,-.033)]]);
const spire=loft([[20.35,octagon(1.53,.072,-.009)],[21.56,octagon(1.25,.049,-.031)],
  [24.10,octagon(.850,.009,-.058)],[27.58,octagon(.469,-.022,-.129)],
  [31.25,octagon(.136,-.052,-.15)],[spireNap,[[-14.337,1.728]]]]);

function cornerPinnacle(x,y) {
  const block=(r)=>rect(x-r,y-r,x+r,y+r);
  return loft([[19.74,block(.430)],[20.43,block(.437)],[21.18,block(.372)],[22.08,[[x,y]]]]);
}
const gables = [[-15.62,.540],[-15.62,3.126],[-12.66,.541],[-12.66,3.127]]
  .map(([x,y])=>cornerPinnacle(x,y));

function buttress([x,y],[nx,ny],width,depth,top) {
  const shape=(w,d)=>[[-w/2,-.41],[w/2,-.41],[w/2,d],[-w/2,d]]
    .map(([along,reach])=>[x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,shape(width,depth)],[top-1.7,shape(width,depth)],
    [top-.62,shape(width*.92,depth*.69)],[top,shape(width*.84,.10)]]);
}
const piers=[
  ...[-10.15,-6.00,-1.79,2.41,6.59,10.77,14.95].map(x=>buttress([x,-4.219],[0,-1],.91,.37,7.36)),
  ...[-10.12,-5.95,-1.75,2.44,6.64,10.82,15.03].map(x=>buttress([x,8.194],[0,1],.91,.37,7.42)),
  buttress([19.386,-.985],[.686,-.727],.95,.43,7.27),
  buttress([19.36,4.899],[.681,.732],.95,.43,7.26),
  buttress([-16.067,.229],[-1,0],.93,.19,11.51),
  buttress([-16.065,3.46],[-1,0],.93,.17,11.54),
];

function roundWindow(point,normal,diameter,level,depth) {
  const shape=Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.95]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  opening([-16.107,1.833],[-1,0],2.20,-.68,2.12,3.25,.56),
  opening([-16.103,1.825],[-1,0],2.21,4.46,8.35,10.40,.53),
  opening([19.775,1.914],[1,0],1.61,1.75,5.22,6.70,.41),
  opening([17.94,-2.433],[.714,-.700],1.72,1.79,5.40,6.80,.43),
  opening([17.93,6.347],[.709,.705],1.74,1.82,5.51,6.81,.44),
];
for (const x of [-8.11,-3.89,.30,4.51,8.69,12.86]) {
  cuts.push(opening([x,-4.22],[0,-1],2.02,.92,4.92,6.20,.46));
  cuts.push(opening([x,8.198],[0,1],2.01,.92,4.98,6.23,.46));
}
for (const y of [-3.88,-2.96,-2.03,6.26,7.20,8.14]) {
  cuts.push(roman([-18.029,y],[-1,0],.68,1.12,2.54,.34,.30));
}
for (const x of [-15.58,-14.53,-13.50]) {
  cuts.push(roman([x,10.446],[0,1],.68,1.12,2.53,.34,.31));
  cuts.push(roman([x,-6.325],[0,-1],.68,1.10,2.48,.35,.30));
}
for (const [px,py,nx,ny] of [[-16.084,1.850,-1,0],[-12.178,1.85,1,0],
  [-14.115,.037,0,-1],[-14.113,3.677,0,1]]) {
  cuts.push(roundWindow([px,py],[nx,ny],1.01,14.13,.30));
  for (const shift of [-.51,.50]) cuts.push(opening([px-ny*shift,py+nx*shift],[nx,ny],.82,16.76,18.64,19.34,.40));
}
const church = union([nave,choir,northRoom,southRoom,...dormers,tower,shoulder,cornice,spire,...gables,...piers])
  .subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Johannes de Doperkerk (Leimuiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.2,-4.6],[-20.4,-1.4],[-20.4,1.85],[-20.4,5.2],[-20.2,8.3],[-18.9,10.9],
    [-15.9,12.7],[-12.5,12.7],[-9.2,11],[-5.7,10.6],[-2.2,10.6],[1.5,10.7],[5.3,10.5],[9.2,10.5],
    [13.1,10.5],[16.6,10.5],[18.8,8.7],[21.2,6.2],[21.8,3.5],[21.8,.4],[21.2,-2.0],
    [18.8,-5.2],[16.6,-6.4],[13.3,-6.5],[9.7,-6.5],[6,-6.5],[2.5,-6.6],[-1,-6.7],[-4.7,-6.8],
    [-8.4,-6.8],[-11.9,-8.4],[-15.6,-8.5],[-18.6,-7.9]],
  replacesBuildings:['NL.IMBAG.Pand.1884100000007001'],
  description:'Vroegneogotische zaalkerk met driezijdig koor, twee lage voorvolumes en een half-ingebouwde toren met naaldspits.',
  realWorld:{address:'Willem van der Veldenweg 22, Leimuiden',builtYearBAG:1854,monumentNumber:509921,
    bagFootprintM2:474.4,groundNapM:groundNap,naveRidgeNapM:14.56,highestAHN5NapM:32.231,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/509921',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0087.php',
    'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Leimuiden)',
    'https://www.openmonumentendag.nl/monument/rk-sint-jan-de-doper-kerk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000007001',
    'https://www.ahn.nl/ahn-viewer'],
}});
