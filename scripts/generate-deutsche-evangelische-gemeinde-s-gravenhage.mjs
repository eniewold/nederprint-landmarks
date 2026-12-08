import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'deutsche-evangelische-gemeinde-s-gravenhage';
const origin = [81643,455283];
const angle = 25.76 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .83;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(47)));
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

// De met pannen bedekte langskap sluit aan op de gedraaide Bleijenburggevel.
const hall=fromPlanes([[-11.25,-6.02],[15.47,-6.02],[15.47,-5.90],[19.63,-5.90],
  [20.60,-5.82],[17.81,7.79],[6.79,8.00],[-11.04,8.27]],
  [[-.002,.661,17.916],[-.007,-.675,19.057],[.678,-.002,21.281]]);

// De oude pastorie sluit tegen de achterwand aan. De dwarskap
// heeft aan één zijde een schuin schild en een afzonderlijke tuitgevel.
const rectory=fromPlanes([[-18.41,1.94],[-17.85,-3.69],[-13.20,-5.75],[-10.89,-6.02],
  [-10.91,8.27],[-18.38,8.28]],
  [[.910,.009,30.314],[-.877,.009,4.01],[.020,-.887,20.957]]);
const rectoryEnd=fromPlanes([[-19.28,-6.01],[-10.87,-6.02],[-10.94,1.39],
  [-18.39,1.94],[-19.53,1.87]],
  [[-.030,-.844,14.663],[-.019,.695,18.16]]);
const rectoryGable=fromPlanes([[-19.47,-4.58],[-18.86,-4.57],[-19.03,.73],[-19.60,.69]],
  [[-.02,.71,18.45],[-.033,-.85,14.95]]);
const rectoryDormer=fromPlanes(rect(-17.28,3.8,-15.58,5.23),
  [[0,1.04,13.50],[0,-1.04,22.86],[.27,0,22.40]]);

// De neogotische trapgevel is vanaf de straatas opgebouwd.
const theta=11.20*Math.PI/180;
const cs=Math.cos(theta);
const sn=Math.sin(theta);
const frontNormal=[cs,sn];
function face(u,v) {
  return [19.24+cs*u-sn*v,.83+sn*u+cs*v];
}
function streetRect(u0,v0,u1,v1) {
  return rect(u0,v0,u1,v1).map(([u,v])=>face(u,v));
}
const frontProfile=[
  [-6.48,base],[-6.48,z(17.33)],[-5.46,z(17.33)],[-5.46,z(19.46)],
  [-4.37,z(19.46)],[-4.37,z(21.169)],[-3.23,z(21.169)],[-3.23,z(22.92)],
  [-2.15,z(22.92)],[-2.15,z(24.97)],[2.25,z(24.97)],[2.25,z(22.92)],
  [3.29,z(22.92)],[3.29,z(21.169)],[4.43,z(21.169)],[4.43,z(19.46)],
  [5.52,z(19.46)],[5.52,z(17.33)],[6.53,z(17.33)],[6.53,base],
];
const frontSteps=prism(frontProfile,-1.668,.072).rotate([90,0,90])
  .rotate([0,0,11.20]).translate([19.24,.83,0]);

function pointedCap(section,baseNap,shoulder,peak,point,width) {
  return loft([[baseNap,section(width)],[baseNap+.74,section(width)],[shoulder-.24,section(width)],
    [shoulder,section(width+.16)],[shoulder+.56,section(width-.17)],[peak,[point]]]);
}
function facadeFinial(v,width,shoulder,peak,start) {
  const section=w=>streetRect(-.32-w/2,v-w/2,-.32+w/2,v+w/2);
  return pointedCap(section,start,shoulder,peak,face(-.32,v),width);
}
const facadePinnacles=[
  facadeFinial(-6.07,1.08,20.98,24.72,groundNap+base),facadeFinial(6.10,1.10,21.10,24.86,groundNap+base),
  ...[-1,1].flatMap(d=>[[4.88,19.47,21.42],[3.82,21.18,23.01],[2.73,22.95,24.53]]
    .map(([v,h,tip])=>facadeFinial(d*v,.92,h,tip,groundNap+base))),
];
const wimperg=loft([
  [groundNap+base,streetRect(-.28,-1.57,.64,1.57)],
  [4.73,streetRect(-.22,-1.57,.64,1.57)],
  [7.82,[face(-.28,0),face(.38,0)]],
]);

// De vierkante schacht draagt een achthoekige klokkenverdieping.
const towerX=17.08;
const towerY=.48;
function towerAt(u,v) {
  return [towerX+cs*u-sn*v,towerY+sn*u+cs*v];
}
function square(width) {
  return rect(-width/2,-width/2,width/2,width/2).map(([x,y])=>towerAt(x,y));
}
function octagon(width) {
  const radius=width/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return towerAt(radius*Math.cos(a),radius*Math.sin(a));
  });
}
const squareTower=loft([
  [groundNap+base,square(4.53)],[23.74,square(4.53)],[24.06,square(4.89)],[24.34,square(4.89)],
  [24.77,square(4.45)],[25.57,square(4.45)],[25.84,square(4.70)],
  [26.09,square(4.70)],[26.71,octagon(3.69)],
]);
const belfry=loft([
  [26.61,octagon(3.67)],[27.73,octagon(3.64)],[28.01,octagon(3.78)],
  [28.21,octagon(3.78)],[32.60,octagon(3.69)],[32.87,octagon(3.89)],[33.05,octagon(3.89)],
]);
const spire=loft([
  [32.94,octagon(3.85)],[33.44,octagon(3.27)],[34.10,octagon(2.84)],
  [40.90,octagon(.85)],[42.56,[[17.10,.35]]],
]);
const towerPinnacles=[];
for (const x of [-2.10,2.10]) {
  for (const y of [-2.10,2.10]) {
    const section=w=>rect(x-w/2,y-w/2,x+w/2,y+w/2).map(([u,v])=>towerAt(u,v));
    const root=rect(x*.81-.26,y*.81-.26,x*.81+.26,y*.81+.26).map(([u,v])=>towerAt(u,v));
    towerPinnacles.push(loft([[21.96,root],[23.43,section(.95)],[26.51,section(.95)],
      [26.75,section(1.11)],[27.31,section(.78)],[29.52,[towerAt(x,y)]]]));
  }
}
// De gordingen verbinden de kleine gevelpijlers met de belfortwand.
const upperPiers=[];
for (let i=0;i<8;i++) {
  const a=(i+.5)*Math.PI/4;
  const point=towerAt(1.82*Math.cos(a),1.82*Math.sin(a));
  const section=w=>rect(point[0]-w/2,point[1]-w/2,point[0]+w/2,point[1]+w/2);
  upperPiers.push(loft([[26.08,section(.36)],[28.51,section(.76)],[31.28,section(.76)],[32.12,[point]]]));
}

function roundRecess([x,y],normal,width,level,depth) {
  const circle=Array.from({length:18},(_,i) => {
    const a=i*Math.PI/9;
    return [.5*width*Math.cos(a),level+.5*width*Math.sin(a)];
  });
  const shifted=circle.map(([w,h])=>[w,h+1.24*Math.max(0,h-level)]);
  return hull([...reliefProfile([x,y],normal,circle,-depth),
    ...reliefProfile([x,y],normal,shifted,.46)]);
}
const cuts=[
  opening(face(.64,0),frontNormal,1.82,1.01,4.33,5.94,.48),
  opening(face(.074,0),frontNormal,1.85,7.81,13.35,15.01,.50),
  opening(face(.074,-3.76),frontNormal,1.66,2.90,11.38,13.01,.51),
  opening(face(.074,3.79),frontNormal,1.66,2.90,11.38,13.01,.51),
  roundRecess(face(.075,0),frontNormal,2.69,17.61,.39),
];
for (const x of [-4.3,1.65,7.26]) {
  cuts.push(opening([x,8.12],[0,1],1.91,3.40,10.38,12.10,.40));
}
for (const y of [-3.7,-1.82,.15,3.13,5.65]) {
  const wall=y<1.6 ? -19.48 : -18.39;
  cuts.push(opening([wall,y],[-1,0],.89,3.17,4.93,5.10,.31));
  cuts.push(opening([wall,y],[-1,0],.92,7.32,9.12,9.29,.31));
}
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const n=[Math.cos(a+theta),Math.sin(a+theta)];
  const p=towerAt(1.85*Math.cos(a),1.85*Math.sin(a));
  cuts.push(opening(p,n,1.06,28.28,30.57,31.72,.42));
}
for (const n of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const outer=[cs*n[0]-sn*n[1],sn*n[0]+cs*n[1]];
  for (const v of [-1.40,-.7,0,.7,1.4]) {
    const p=towerAt(2.264*n[0]-v*n[1],2.264*n[1]+v*n[0]);
    cuts.push(opening(p,outer,.43,22.10,23.08,23.48,.21));
  }
}

const church=union([hall,rectory,rectoryEnd,rectoryGable,rectoryDormer,
  frontSteps,...facadePinnacles,wimperg,squareTower,belfry,spire,...towerPinnacles,...upperPiers])
  .subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Deutsche Evangelische Gemeinde ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[22.43,-5.56],[22.08,-3.51],[21.69,-1.47],[21.24,.64],[20.80,2.91],[20.38,5.05],
    [20.03,7.33],[24.01,-5.55],[23.59,-3.31],[23.15,-1.06],[22.75,1.11],[22.29,3.38],[21.91,5.50],
    [-21.26,-5.25],[-21.45,-2.17],[-21.24,.66],[-20.91,3.16],[-20.77,5.85],[-20.83,8.50],
    [-18.38,9.98],[-15.46,9.98],[-12.60,10.12]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000207240'],
  description:'Neogotische Duitse Evangelische Kerk uit 1860–1861 met trapgevel, pinakels, achthoekige klokkenverdieping en aangebouwde pastorie.',
  realWorld:{address:"Bleijenburg 5, 's-Gravenhage",builtYearBAG:1861,builtPeriod:'1860–1861',
    architect:'H. Wentzel',rijksmonument:459703,groundNapM:groundNap,naveRidgeNapM:18.60,
    spireApexNapM:42.56,highestAHN5NapM:42.955},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/459703',
    'https://monumentenzorgdenhaag.nl/monumenten/bleijenburg-5?registerblad=1',
    'https://commons.wikimedia.org/wiki/Category:Deutsche_Evangelische_Kirche_(The_Hague)',
    'https://www.openmonumentendag.nl/monument/duits-evangelische-kerk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000207240',
    'https://www.ahn.nl/ahn-viewer'],
}});
