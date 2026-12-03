// Zuiderkerk in Zwolle; kruisende zadeldaken, houten torenbekroning en consistorie.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='zuiderkerk-zwolle';
const origin=[203071,502453];
const angle=-31.7*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.48;
const base=-.53;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(30)));
}

const mainWall=[
  [-3.23,-7.03],[19.71,-7.11],[20.54,-8.22],[23.10,-7.22],
  [23.10,-3.15],[23.70,-3.15],[23.70,1.96],[23.10,1.96],
  [23.10,5.74],[-3.23,5.74],
];
const churchCross=[
  [-2.04,-15.53],[10.61,-15.53],[10.61,-13.42],[14,-13.42],[14,-10.33],
  [13.77,-7.08],[10.71,-7.05],[10.54,5.48],[14.08,6.83],[14.08,12.12],
  [10.85,12.12],[10.85,14.18],[-1.88,14.18],[-1.88,12.17],[-5.83,12.17],[-5.79,5.47],
  [-3.23,5.47],[-3.14,-7],[-4.93,-10.47],[-4.91,-13.46],[-2.04,-13.46],
];
const main=roofed(mainWall,[[.004,1.211,21.43],[.004,-1.202,19.86]]);
const cross=roofed(churchCross,[[1.212,-.002,15.17],[-1.218,.014,26.06]]);
const westLower=[[ -12.37,-2.36],[-11.46,-2.37],[-11.1,-6.57],[-7.96,-6.68],[-4.81,-6.78],
  [-2.94,-7.29],[-3.19,5.49],[-12.37,5.57]];
const sidehall=roofed(westLower,[[.012,0,6.76]]);
const vestry=roofed(rect(-12.37,5.46,-5.75,12.17),[[0,0,8.19]]);
const house=roofed([
  [-12.215,-15.397],[-5.15,-15.397],[-5.15,-13.47],[-4.60,-13.47],[-4.61,-6.2],
  [-11.11,-6.41],[-12.215,-6.52],
],[[1.183,.001,24.33],[-1.173,.009,3.758]]);
const houseEnd=roofed([
  [-12.20,-6.67],[-11.02,-6.64],[-11.40,-1.72],[-12.20,-1.56],
],[[.035,.014,10.213]]);
const houseLink=roofed([
  [-7.3,-13.46],[-3.87,-13.46],[-3.12,-6.15],[-7.3,-7.18],
],[[0,0,9.41]]);
const dormer=roofed([[-7.37,-12.39],[-4.90,-13.03],[-4.88,-10.31],[-6.74,-10.60]],[[0,-.004,12.28]]);
const northLow=roofed([
  [10.63,5.71],[14.07,5.71],[14.07,12.12],[10.73,12.12],[10.63,12.58],
],[[.025,.009,8.58]]);
const southLow=roofed([
  [10.53,-13.42],[14.0,-13.42],[14.0,-6.92],[10.45,-6.99],
],[[.006,.010,9.03]]);

const towerCentre=[22.085,-9.54];
const octagon=radius=>Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  return [towerCentre[0]+radius*Math.cos(a),towerCentre[1]+radius*Math.sin(a)];
});
const towerOutline=[
  [19.57,-10.57],[21.03,-12.13],[23,-12.13],[24.62,-10.57],[24.62,-8.52],
  [23.14,-6.97],[21.01,-6.96],[19.57,-8.51],
];
const towerMasonry=prism(towerOutline,base,z(19.15));
function towerFrustum(lowRadius,low,highRadius,high) {
  return hull([...ring3(octagon(lowRadius),z(low)),...ring3(octagon(highRadius),z(high))]);
}
const bellBase=towerFrustum(2.44,18.86,2.77,19.35);
const bellSkirt=towerFrustum(2.77,19.35,2.32,20.78);
const belfry=towerFrustum(2.32,20.65,2.14,24.15);
const belfryLedge=towerFrustum(2.14,23.91,2.39,24.28);
const bellRoof=towerFrustum(2.35,24.23,1.94,25.19);
const spireCollar=towerFrustum(1.94,25.12,1.79,25.57);
const spire=towerFrustum(1.79,25.49,.50,34.18);
const threshold=prism(rect(23.02,-2.86,24.01,1.64),base,z(2.54));

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const entrance=face(23.70,-.60,1,0);
const wings=[
  {wall:face(4.44,14.18,0,1),offset:.05},
  {wall:face(4.32,-15.53,0,-1),offset:-.05},
];
function recess(at,u,width,sill,knee,tip,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,knee],[0,tip],[-width/2,knee]];
  const ramp=(depth+.36)*.63;
  const row=(d,h)=>outline.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
function faceBand(at,width,d,h,projection) {
  const row=(delta,nap)=>ring3([at(-width/2,delta+d),at(width/2,delta+d)],z(nap));
  return hull([...row(-.19,h-.56),...row(projection,h),
    ...row(projection,h+.10),...row(-.19,h+.25)]);
}
const doorCasing=union([
  prism(rect(23.55,-2.11,23.92,-1.60),z(2.42),z(6.65)),
  prism(rect(23.55,.40,23.92,.91),z(2.42),z(6.65)),
  faceBand(entrance,3.5,0,6.63,.24),
]);
const buttresses=[
  [-5.13,-13.49,0,-1,7.93],[-7.39,-15.36,0,-1,6.56],
  [15.32,5.69,0,1,11.38],[18.86,5.67,0,1,11.29],[22.64,5.65,0,1,11.26],
  [15.16,-7.06,0,-1,11.28],[18.91,-7.04,0,-1,11.22],
];
function buttress(x,y,nx,ny,height) {
  const at=face(x,y,nx,ny);
  const strip=(d,h)=>ring3([at(-.49,d),at(.49,d)],z(h));
  return hull([...strip(-.29,groundNap+base),...strip(.49,groundNap+base),
    ...strip(.49,height-.78),...strip(-.30,height)]);
}
const openings=[
  recess(entrance,0,2.2,2.62,5.91,6.11,.65),
  recess(entrance,0,2.40,8.13,15.55,16.75,.65),
  ...[-1.98,1.98].map(u=>recess(entrance,u,1.63,8.14,13.21,14.21,.66)),
  ...[-3.34,3.34].map(u=>recess(entrance,u,1.15,8.15,11.18,11.89,.33)),
  ...[-4.68,4.66].map(u=>recess(entrance,u,1.14,3.78,5.32,5.54,.41)),
  ...[17.11,20.74].map(x=>recess(face(x,5.74,0,1),0,1.57,5.75,10.03,11.06,.53)),
  ...[17.10,19.88].map(x=>recess(face(x,-7.10,0,-1),0,1.45,5.76,9.97,10.99,.53)),
  ...wings.flatMap(({wall,offset})=>[-2.58,-1.28,0,1.28,2.58].map(u=>
    recess(wall,u+offset,1.02,6.42,14.50-Math.abs(u)*1.07,15.32-Math.abs(u)*1.07,.59))),
  ...[-10.28,-7.82].map(x=>recess(face(x,12.17,0,1),0,1.21,3.75,5.75,5.79,.43)),
  ...[-10.5,-8.65,-6.90].map(x=>recess(face(x,-15.40,0,-1),0,1.03,4.48,6.33,6.73,.46)),
];
for(let i=0;i<8;i++){
  const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  const at=face(towerCentre[0]+2.11*nx,towerCentre[1]+2.11*ny,nx,ny);
  openings.push(recess(at,0,.94,21.3,23.61,23.93,.48));
}
for(const quadrant of [0,4,6]){
  const a=quadrant*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  const at=face(towerCentre[0]+2.52*nx,towerCentre[1]+2.57*ny,nx,ny);
  openings.push(recess(at,0,.93,6.11,8.76,9.14,.42));
}
const church=union([
  main,cross,sidehall,vestry,house,houseEnd,houseLink,dormer,northLow,southLow,
  towerMasonry,bellBase,bellSkirt,belfry,belfryLedge,bellRoof,spireCollar,spire,
  threshold,doorCasing,...buttresses.map(values=>buttress(...values)),
]).subtract(union(openings));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Zuiderkerk (Zwolle)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-14.58,-.81],[-14.58,2.76],[-14.58,6.33],[-14.58,9.90],[-14.59,13.47],
      [-8.34,14.37],[-4.77,14.37],[-3.21,16.38],[.36,16.38],[3.93,16.38],[7.50,16.38],
      [11.07,16.38],[13.06,14.81],[16.14,14.31],[16.29,10.89],[17.33,8.37],[20.83,8.36],
      [24.40,8.36],[25.34,5.73],[25.92,2.74],[25.92,-.83],[25.92,-4.40],[26.83,-10.35],
      [21.98,-14.33],[18.93,-13.12],[17.36,-10.18],[16.2,-11.87],[16.2,-15.44],
      [12.82,-15.63],[11.35,-17.73],[7.78,-17.73],[4.21,-17.73],[.64,-17.74],
      [-2.93,-17.74],[-6.37,-17.6],[-9.94,-17.6],[-13.51,-17.6]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000005289'],
  },
  title:'Zuiderkerk in Zwolle',
});
