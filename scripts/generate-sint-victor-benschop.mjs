// Sint Victor in Benschop. Kerk, verbindingsgang en pastorie hebben één BAG-ID.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-victor-benschop';
const origin=[127036,446762];
const angle=15.10*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.28;
const base=-.58;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(30)));
}
const nave=roofed([
  [-12.03,-4.27],[18.82,-4.13],[19.9,-4.11],[20.82,-3.51],
  [21.02,4.87],[20.23,5.22],[-12.02,5.23],
],[[.011,-2.121,20.866],[-.011,2.114,20.023],[-1.61,-1.25,50.559],[-1.51,1.37,47.904]]);
const choir=roofed([
  [17.36,-4.09],[20.75,-3.14],[22.31,-1.87],[22.48,-.98],[22.43,1.15],
  [22.34,2.17],[20.77,3.31],[20.99,4.93],[18.35,4.03],
],[[.011,-2.121,20.866],[-.011,2.114,20.023],[-1.61,-1.25,50.559],[-1.51,1.37,47.904]]);
const southAisle=roofed([
  [-10.36,-4.13],[4.92,-3.87],[5.16,-7.3],[-11.46,-7.27],[-11.46,-6.50],
  [-10.25,-6.52],[-10.25,-5.95],[-10.45,-5.93],
],[[-.004,.625,12.058]]);
const northAisle=roofed([
  [-13.89,4.66],[4.79,4.50],[4.58,7.36],[-14.05,7.67],[-14.37,6.97],
],[[.003,-.634,12.373]]);
const southTransept=roofed([
  [4.12,-4.20],[13.74,-3.8],[13.80,-7.60],[11.62,-9.20],[7.28,-9.21],[4.67,-7.64],[4.33,-7.98],
],[[1.693,.035,3.536],[-1.665,-.003,34.072],[.085,1.62,25.39],[1.136,1.094,13.921],[-1.02,1.087,33.25]]);
const northTransept=roofed([
  [4.49,4.62],[13.81,4.03],[13.82,10.22],[12.21,9.4],[11.30,9.41],
  [11.29,8.78],[7.36,8.81],[6.76,9.6],[6.29,9.22],[6.63,8.73],[4.87,7.37],
],[[1.662,-.051,3.889],[-1.698,-.009,34.474],[-.125,-1.653,28.538],
    [.789,-1.167,17.382],[-1.081,-1.049,34.206]]);
const chapel=roofed([
  [-14.74,2.27],[-11.55,3.71],[-11.30,7.50],[-14.01,7.68],[-15.04,8.28],
  [-15.46,7.68],[-14.69,7.22],
],[[2.251,-.003,40.745],[-2.425,.069,-18.949],[.081,-2.683,28.28],[.09,2.66,-.32]]);
const southStair=roofed([
  [-14.14,-3.42],[-12.91,-3.41],[-10.18,-3.17],[-10.27,-5.96],[-13.0,-5.89],[-14.08,-5.01],
],[[-1.07,.114,3.84],[2.015,.009,44.01],[.095,1.69,26.005]]);
const southVestry=roofed([
  [13.21,-5.73],[13.62,-3.93],[17.22,-2.96],[21.16,-4.03],[21.20,-8.13],[14.78,-8.13],[13.54,-7.41],
],[[0,.013,3.56]]);
const northVestry=roofed([
  [13.61,4.6],[15.34,3.87],[17.92,3.83],[20.42,5.05],[20.50,6.72],
  [21.39,7.58],[20.98,8.35],[19.15,9.66],[18.20,9.11],[18.19,8.52],[16.29,8.55],
  [16.31,9.05],[15.58,9.06],[15.17,9.28],[13.53,7.62],
],[[1.475,1.493,-16.487],[1.471,-1.468,2.723],[-1.714,1.035,39.604],
    [-.609,-1.969,40.737],[-2.144,-.042,54.265]]);
const vestryLink=roofed([
  [19.10,7.67],[21.03,7.69],[21.0,8.37],[22.21,10.83],[24.05,11.0],[23.74,13.00],
  [19.59,12.14],[19.74,11.25],[18.82,8.87],
],[[0,.024,3.82]]);

const rectoryOutline=[
  [19.70,11.24],[28.69,11.2],[28.60,13.02],[34.89,13.37],[34.59,19.07],
  [32.42,18.95],[32.02,25.91],[18.88,25.08],[19.17,20.35],[18.22,20.28],[18.50,15.61],
  [19.46,15.66],
];
const rectory=roofed(rectoryOutline,[
  [.001,.003,13.07],[1.559,.094,-22.375],[-1.551,-.092,60.345],
  [-.083,1.538,-8.912],[.082,-1.543,46.132],
]);
const rectoryEastWing=roofed([
  [28.13,13.00],[34.89,13.37],[34.58,19.06],[28.22,18.69],
],[[-.071,1.544,-9.40],[.12,-1.576,34.849],[0,0,13.28]]);
const rectorySouthGable=roofed([
  [23.19,10.88],[28.69,11.20],[28.58,13.04],[27.87,14.55],[23.13,14.27],
],[[1.763,.052,-33.862],[-1.858,-.09,61.537]]);
const rectoryWestGable=roofed([
  [18.22,20.28],[18.49,15.61],[21.89,15.80],[21.77,20.40],
],[[.102,1.48,-16.48],[.114,-1.55,35.88]]);
const rectoryFrontGable=roofed([
  [23.15,25.35],[26.91,25.60],[27.09,22.58],[23.26,22.37],
],[[1.757,.088,-35.13],[-1.726,-.078,57.56]]);
const chapelTowerOutline=octagon(13.81,8.64,1.18,Math.PI/6,6);
const choirStair=prism(chapelTowerOutline,base,z(11.62));

function octagon(x,y,radius,phase=Math.PI/8,count=8) {
  return Array.from({length:count},(_,i)=>{
    const a=phase+i*2*Math.PI/count;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
function taper(x,y,lowR,low,highR,high,phase=Math.PI/8,count=8) {
  return hull([...ring3(octagon(x,y,lowR,phase,count),z(low)),
    ...ring3(octagon(x,y,highR,phase,count),z(high))]);
}
const towerX=-14.45,towerY=.15;
const mainTower=prism(rect(-17.58,-3.57,-11.20,3.86),base,z(26.65));
const shaftTop=taper(towerX,towerY,3.23,26.32,3.59,26.91);
const spireFoot=taper(towerX,towerY,3.54,26.86,2.45,30.50);
const spire=taper(towerX,towerY,2.44,30.46,.49,42.80);
const choirStairRoof=taper(13.81,8.64,1.15,11.48,.54,15.85,Math.PI/6,6);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function opening(at,u,width,sill,knee,tip,depth) {
  const edges=[[-width/2,sill],[width/2,sill],[width/2,knee],[0,tip],[-width/2,knee]];
  const rise=(depth+.36)*.65;
  const row=(d,h)=>edges.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-rise),...row(.36,rise)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.60),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.25)]);
}
const west=face(-17.58,.15,-1,0);
const belfryFaces=[west,face(-14.46,3.86,0,1),face(-14.46,-3.57,0,-1),face(-11.20,.15,1,0)];
const towerMouldings=belfryFaces.flatMap(at=>[band(at,5.86,16.47,.17),band(at,5.92,20.23,.20)]);
const towerFeet=[
  [-17.56,3.23,-1,0,19.1,.98],[-17.56,-3.06,-1,0,19.0,.98],
  [-17.03,3.82,0,1,18.9,.85],[-17.14,-3.52,0,-1,18.5,.83],
  [-11.61,3.78,0,1,21.1,.81],[-11.59,-3.5,0,-1,20.4,.74],
];
const buttresses=[
  [-10.13,-7.25,0,-1,6.79,.81],[-5.0,-7.25,0,-1,6.79,.81],[-.16,-7.25,0,-1,6.71,.69],
  [-10.22,7.54,0,1,6.69,.82],[-5.11,7.34,0,1,6.77,.88],[-.08,7.17,0,1,6.75,.78],
  [7.03,-9.04,-.50,-.866,10.31,.91],[11.85,-9.14,.47,-.883,10.44,.95],
  [6.91,8.83,-.35,.937,10.44,.79],[11.82,9.11,.40,.916,10.46,.66],
  [22.24,-1.48,.98,-.20,10.46,1.00],[22.29,1.72,.97,.242,10.46,.94],
];
function buttress(x,y,nx,ny,height,projection) {
  const at=face(x,y,nx,ny);
  const strip=(d,h)=>ring3([at(-.49,d),at(.49,d)],z(h));
  return hull([...strip(-.31,groundNap+base),...strip(projection,groundNap+base),
    ...strip(projection,height-1.6),...strip(-.20,height)]);
}
const recesses=[
  opening(west,0,2.32,.37,4.28,5.55,.62),
  opening(west,0,2.20,6.10,12.95,15.04,.61),
  ...belfryFaces.flatMap(at=>[-1.22,1.22].flatMap(u=>[
    opening(at,u,1.08,20.94,24.97,25.82,.54),
    opening(at,u,.93,17.15,18.83,19.42,.37),
  ])),
  ...[-7.61,-2.66,2.18].flatMap(x=>[
    opening(face(x,7.39+(x+6)*-.034,0,1),0,1.5,2.1,5.23,6.63,.51),
    opening(face(x,-7.24,0,-1),0,1.5,2.08,5.23,6.66,.51),
    opening(face(x,5.22,0,1),0,1.08,10.21,12.45,13.46,.47),
    opening(face(x,-4.22,0,-1),0,1.08,10.13,12.46,13.48,.47),
  ]),
  opening(face(9.43,-9.2,0,-1),0,2.35,3.66,10.60,12.59,.66),
  opening(face(9.39,8.81,0,1),0,2.29,3.64,10.52,12.49,.62),
  opening(face(22.44,.06,1,0),0,1.54,3.2,9.17,10.65,.53),
  opening(face(21.54,-2.47,.73,-.68),0,1.18,3.21,8.88,10.27,.49),
  opening(face(21.54,2.76,.74,.67),0,1.18,3.20,8.78,10.21,.49),
  opening(face(-13.08,7.58,0,1),0,1.04,2.55,5.05,6.05,.44),
  ...[20.65,23.24,25.07,27.15,29.52].flatMap(x=>[
    opening(face(x,25.12+.061*(x-18.88),0,1),0,1.16,1.29,3.92,4.19,.47),
    opening(face(x,25.12+.061*(x-18.88),0,1),0,1.16,5.03,7.12,7.3,.44),
  ]),
  ...[14.60,17.30].map(y=>opening(face(34.84-(y-13.37)*.052,y,1,0),0,1.15,1.48,4.75,5.04,.46)),
];

const building=union([
  nave,choir,northAisle,southAisle,northTransept,southTransept,chapel,southStair,northVestry,southVestry,
  vestryLink,rectory,rectoryEastWing,rectorySouthGable,rectoryWestGable,rectoryFrontGable,
  choirStair,choirStairRoof,mainTower,shaftTop,spireFoot,spire,...towerMouldings,
  ...[...towerFeet,...buttresses].map(values=>buttress(...values)),
]);
const church=recesses.reduce((mesh,cut)=>mesh.subtract(cut),building);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Sint Victor (Benschop)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-20.73,5.96],[-17.74,8.15],[-11.24,10.60],[-6.55,10.48],[-1.92,10.22],
      [2.74,10.17],[13.92,12.76],[17.49,12.11],[16.28,15.80],[15.98,20.53],[16.71,24.35],
      [18.46,27.28],[23.19,27.58],[27.92,27.87],[34.29,24.99],[35.51,21.33],[36.86,17.81],
      [37.12,13.08],[34.28,11.13],[31,9.57],[26.74,8.89],[25.88,-.10],[24.60,-4.67],
      [23.41,-7.82],[21.18,-10.33],[16.44,-10.33],[13.10,-12.06],[6.22,-12.10],[3.02,-10.77],
      [-.12,-10.14],[-4.76,-10.23],[-9.40,-10.28],[-13.39,-9.43],[-16.20,-6.55],
      [-20.13,-5.75],[-20.72,-1.61],[-20.73,1.22]],
    replacesBuildings:['NL.IMBAG.Pand.0331100000251263'],
  },
  title:'Sint Victor in Benschop',
});
