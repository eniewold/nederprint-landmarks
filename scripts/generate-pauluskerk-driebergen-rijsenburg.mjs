// Pauluskerk in Driebergen-Rijsenburg. De patronaatszaal en de voormalige
// kosterswoning delen één BAG-plattegrond met hun verbindende portaal.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='pauluskerk-driebergen-rijsenburg';
const origin=[147324,451897];
const angle=-48.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=4.26;
const base=-.52;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(25)));
}
const hall=roofed([
  [-3.61,-1.13],[-2.51,-2.97],[6.76,-3.04],[7.81,-1.77],[7.57,7.44],[6.78,8.35],
  [4.93,8.37],[4.62,8.10],[-2.61,8.72],[-4.40,7.95],[-4.79,7.80],[-4.69,7.07],
  [-3.60,6.87],
],[[1.645,-.004,16.235],[-1.555,.004,19.907],[-.016,-1.57,21.394],[.012,1.547,12.309]]);
const frontHall=roofed([
  [3.67,-1.49],[7.98,-1.72],[9.46,-.86],[9.45,-.73],[12.10,-.73],
  [12.10,6.79],[9.58,6.79],[9.58,7.22],[7.54,7.21],[3.77,3.40],
],[[-.005,1.514,10.481],[-.010,-1.511,19.165]]);
const house=roofed([
  [-2.30,5.86],[4.97,5.20],[5.19,9.82],[5.19,14.79],[-2.29,14.79],[-2.29,9.04],[-2.77,9.04],
],[[1.569,.002,11.82],[-1.531,.017,15.64]]);
const passage=roofed([
  [4.53,7.89],[7.53,7.18],[9.57,7.17],[9.57,9.86],[5.15,9.86],
],[[ -.004,-.011,8.301]]);
const back=roofed([
  [-12.18,-7.12],[-1.54,-7.12],[1.77,-7.65],[1.89,-6.76],[2.61,-7.15],[5.80,-7.67],
  [6.02,-6.65],[6.85,-7.12],[9.40,-7.12],[9.43,-.83],[8.30,-.90],[7.54,-1.47],
  [7.03,-2.69],[-2.45,-2.63],[-3.38,-1.07],[-5.66,-1.01],[-6.49,-.80],[-8.63,.69],[-12.18,.66],
],[[ -.001,.006,7.714]]);
const backWest=roofed([
  [-12.18,.47],[-8.51,.41],[-8.20,4.32],[-8.25,6.37],[-8.45,6.11],
  [-8.45,5.52],[-12.18,5.52],
],[[.010,.013,9.485]]);
const backMiddle=roofed([
  [-8.72,.47],[-8.78,-.42],[-6.11,-1.14],[-5.66,-1.28],[-3.55,-1.31],
  [-3.53,7.13],[-4.71,7.10],[-5.26,7.13],[-8.46,6.46],[-8.35,6.17],
],[[.027,.003,10.439]]);
const backNorth=roofed([
  [-8.45,6.26],[-5.26,6.98],[-4.53,7.07],[-4.22,7.70],[-2.30,8.65],
  [-2.30,9.04],[-8.45,9.04],
],[[ -.004,-.023,7.541]]);
const backVent=roofed([
  [-8.84,-2.52],[-9.67,-3.70],[-9.01,-4.10],[-9.32,-4.84],
  [-7.65,-5.10],[-6.85,-3.09],[-8.33,-2.49],
],[[.034,.019,9.07]]);
const hallDormers=[
  roofed(rect(8.04,.36,10.04,1.36),[[0,0,12.07]]),
  roofed(rect(8.06,4.52,10.06,5.50),[[0,0,12.05]]),
];
const houseDormer=roofed(rect(2.43,10.39,3.54,13.43),[[0,0,11.27]]);
const houseChimney=prism(rect(.72,12.72,1.65,13.65),z(12.60),z(14.55));

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function recess(at,u,width,sill,head,depth) {
  const edges=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const rise=(depth+.36)*.63;
  const row=(d,h)=>edges.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-rise),...row(.36,rise)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.17)]);
}
const front=face(12.10,3.00,1,0);
const houseFront=face(5.19,12.29,1,0);
const porch=face(9.57,8.53,1,0);
const bands=[
  band(front,7.06,8.20,.16),band(front,7.06,8.64,.15),
  band(porch,2.52,7.62,.16),band(porch,2.52,8.04,.15),
  band(houseFront,4.01,7.56,.16),
];
const gableCap=prism(rect(11.14,2.38,12.09,3.33),z(13.81),z(15.20));
const threshold=prism(rect(12.0,1.05,12.49,4.86),base,z(4.83));
const recesses=[
  ...[-1.20,1.20].map(u=>recess(front,u,1.63,4.89,7.34,.66)),
  ...[-.80,.80].map(u=>recess(front,u,.94,9.49,12.33,.46)),
  recess(front,0,.91,12.71,13.85,.36),
  recess(porch,.15,1.36,4.80,6.99,.60),
  recess(houseFront,-.33,1.52,4.95,6.99,.47),
  recess(houseFront,-1.84,.96,5.38,6.81,.36),
  recess(face(3.54,11.91,1,0),0,2.68,10.65,11.17,.35),
  recess(face(9.04,.36,0,-1),0,1.60,11.10,11.79,.30),
  recess(face(9.06,5.50,0,1),0,1.60,11.08,11.77,.30),
  recess(face(9.42,-3.96,1,0),0,1.42,4.80,6.91,.54),
  ...[-3.7,-.95,1.8,4.60,7.30].map(x=>
    recess(face(x,-7.13,0,-1),0,1.31,5.03,6.65,.42)),
  ...[-6.84,-3.91].map(x=>recess(face(x,9.04,0,1),0,1.12,5.34,6.57,.43)),
  recess(face(-12.18,3.57,-1,0),0,1.34,5.39,7.27,.41),
  recess(face(1.37,14.79,0,1),0,1.38,6.11,8.00,.52),
  recess(face(1.37,14.79,0,1),0,1.04,9.68,11.65,.40),
];

const building=union([
  hall,frontHall,house,passage,back,backWest,backMiddle,backNorth,backVent,
  ...hallDormers,houseDormer,houseChimney,gableCap,...bands,threshold,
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
    name:'Pauluskerk (Driebergen-Rijsenburg)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-14.41,-1.74],[-14.41,.80],[-14.40,3.33],[-11.21,7.73],[-10.66,9.71],
      [-9.66,11.25],[-7.13,11.25],[-4.60,11.25],[-4.50,13.68],[-.22,17.00],[2.31,17.00],
      [4.84,17.00],[7.39,14.48],[7.51,12.07],[10.04,12.07],[11.77,11.27],[12.02,8.99],
      [14.30,8.73],[14.30,6.20],[14.30,3.67],[14.30,1.14],[14.30,-1.40],[13.30,-2.93],
      [11.61,-3.78],[11.60,-6.31],[11.59,-8.85],[9.55,-9.34],[7.57,-10.00],[5.22,-9.81],
      [3.25,-10.11],[.75,-9.72],[-1.75,-9.33],[-4.28,-9.33],[-6.81,-9.33],[-9.35,-9.33],[-11.88,-9.33]],
    replacesBuildings:['NL.IMBAG.Pand.1581100000010117'],
  },
  title:'Pauluskerk in Driebergen-Rijsenburg',
});
