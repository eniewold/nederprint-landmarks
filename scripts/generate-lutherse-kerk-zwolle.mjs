// Lutherse kerk in Zwolle aan de Koestraat. Het schilddak van de kerk,
// de voormalige pastorie en het gemeentecentrum vallen onder dezelfde BAG-ID.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='lutherse-kerk-zwolle';
const origin=[202843,502725];
const angle=-30.7*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.65;
const base=-.63;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,25));
}
const hallOutline=[
  [-9.495,-.54],[-9.50,9.36],[5.60,9.38],[5.87,2.95],[6.02,-.16],
  [5.51,-.38],[4.63,-.69],[4.12,-.17],[-1.21,-.23],[-2.94,-.46],[-9.53,-1.34],
];
const hall=roofed(hallOutline,[
  [-.003,1.214,11.77],[.011,-1.215,22.669],[1.678,.012,26.029],[-1.645,-.100,21.527],
]);
const hallWestEave=roofed([
  [-9.50,-.54],[-9.50,9.35],[-8.75,9.35],[-8.60,.55],[-8.59,-.34],
],[[.011,-.015,11.534]]);
const parsonage=roofed([
  [5.09,9.33],[9.70,9.47],[11.03,-.05],[9.29,-.34],[9.18,-.34],
  [8.44,.09],[7.90,.57],[6.78,1.12],[5.89,2.84],
],[[1.453,.162,-.503],[-1.682,-.304,28.479]]);
const parsonageGable=roofed([
  [5.63,9.04],[9.68,9.10],[9.665,9.47],[5.63,9.38],
],[[1.54,.02,-1.22],[-1.47,.05,23.60]]);
const northEastLink=roofed([
  [9.18,-.33],[11.02,-.10],[11.10,-.53],[12.25,-.23],[12.47,-2.20],
  [10.26,-2.21],[9.17,-.94],
],[[.009,-.001,9.309]]);
const southHall=roofed([
  [-2.56,-7.53],[10.02,-7.55],[10.02,-6.79],[10.28,-5.27],[10.39,-3.88],
  [6.65,-3.79],[6.15,-3.61],[6.12,-2.11],[-2.36,-2.31],
],[[.011,1.086,18.816],[-.012,-1.088,7.584]]);
const westAnnex=roofed([
  [-9.675,-.61],[-9.69,-7.88],[-9.46,-7.88],[-9.45,-6.98],[-2.56,-7.01],
  [-2.56,-7.53],[-2.29,-7.53],[-2.25,-2.36],[-2.73,-2.31],[-2.91,-.43],
],[[0,0,8.60]]);
const courtyardLink=roofed([
  [-2.96,-.26],[-1.31,.09],[4.4,.08],[5.90,.02],[6.21,-1.41],[6.28,-3.04],
  [-2.43,-2.51],[-2.74,-2.43],
],[[.012,-.051,6.111]]);
const innerLink=roofed([
  [5.62,-.24],[8.09,.39],[7.36,1.43],[6.06,3.04],[5.63,3.12],
],[[0,0,9.82]]);
const parsonageLink=roofed([
  [5.45,-.41],[6.13,-1.34],[6.16,-2.87],[5.86,-3.72],[6.67,-3.88],[9.86,-3.90],
  [10.45,-2.16],[10.40,-1.83],[9.28,-.35],[8.65,-.03],[8.01,.70],
  [6.97,.23],[6.00,-.12],
],[[0,-.007,11.682]]);
const yardEast=roofed([
  [9.96,-7.52],[13.84,-6.37],[12.68,-3.16],[12.54,-2.05],[10.20,-2.01],
  [9.73,-3.77],[9.90,-4.06],
],[[0,0,5.22]]);
const doorBlock=roofed([
  [10.00,-3.22],[11.57,-3.34],[12.54,-3.15],[12.47,-2.10],[10.39,-1.93],
],[[.012,-.051,6.112]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const front=x=>face(x,9.365,0,1);
const side=y=>face(-9.50,y,-1,0);
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.68),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
const mouldings=[
  band(front(-2.02),14.78,11.12,.34),
  band(side(4.44),9.80,11.12,.32),
  band(side(4.38),9.64,8.82,.16),
  band(front(-7.12),2.79,6.09,.24),
];
const plinth=prism(rect(-8.72,9.20,-5.59,9.76),base,z(3.43));
const portalSurround=[
  prism(rect(-8.33,9.18,-8.05,9.56),z(3.22),z(5.89)),
  prism(rect(-6.19,9.18,-5.91,9.56),z(3.22),z(5.89)),
  hull([...ring3(rect(-7.60,9.20,-6.64,9.46),z(6.54)),
    ...ring3(rect(-7.60,9.20,-6.64,9.53),z(6.80)),...ring3(rect(-7.60,9.20,-6.64,9.53),z(7.43))]),
];
function opening(at,width,sill,shoulder,crown,depth,type='rounded') {
  const rise=crown-shoulder;
  const cap=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+rise*Math.sin(a)];
  }):[[width/2,shoulder],[-width/2,shoulder]];
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const ramp=(depth+.36)*.63;
  const row=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?drop:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const holes=[
  opening(front(-7.12),1.85,3.38,5.63,5.65,.72,'flat'),
  opening(front(-7.13),2.23,6.03,8.75,9.87,.28),
  opening(side(7.23),1.44,3.21,5.09,5.78,.40),
  opening(side(4.35),1.42,3.14,5.07,5.76,.39),
  opening(side(1.50),1.44,3.13,5.00,5.69,.39),
  opening(side(7.23),1.06,6.07,7.35,7.35,.27,'flat'),
  opening(side(4.35),1.06,6.07,7.33,7.33,.27,'flat'),
  opening(side(1.50),1.06,6.02,7.31,7.31,.27,'flat'),
  opening(side(3.99),.94,9.16,10.07,10.07,.39,'flat'),
  opening(front(7.72),1.30,9.32,10.71,10.71,.38,'flat'),
  opening(front(6.68),1.08,6.20,7.84,7.84,.39,'flat'),
  opening(front(8.65),1.05,6.16,7.80,7.80,.39,'flat'),
  opening(front(6.68),1.08,3.39,5.49,5.49,.47,'flat'),
  opening(front(8.65),1.05,3.38,5.49,5.49,.41,'flat'),
  opening(face(-6.48,-7.00,0,-1),1.60,2.69,5.00,5.00,.44,'flat'),
  opening(face(5.07,-7.54,0,-1),1.95,2.70,5.35,5.35,.48,'flat'),
];
for(const x of [-3.61,-.04,3.51]) {
  holes.push(opening(front(x),1.88,5.19,8.69,9.68,.64));
}
const church=union([
  hall,hallWestEave,parsonage,parsonageGable,northEastLink,southHall,westAnnex,
  courtyardLink,innerLink,parsonageLink,yardEast,doorBlock,plinth,...mouldings,...portalSurround,
]).subtract(union(holes));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Lutherse kerk (Zwolle)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-11.90,1.13],[-11.90,3.90],[-11.90,6.66],[-11.90,9.43],[-11.49,11.78],
      [-8.73,11.78],[-5.96,11.78],[-3.20,11.78],[-.43,11.78],[2.33,11.79],[5.09,11.79],
      [7.86,11.87],[10.62,11.95],[15.37,-8.66],[12.62,-8.94],[10.87,-9.97],[8.11,-9.97],
      [5.34,-9.96],[2.58,-9.95],[-.19,-9.94],[-2.95,-9.93],[-5.19,-9.41],[-7.07,-10.30],
      [-9.82,-10.29],[-12.11,-9.81],[-12.10,-7.04],[-12.09,-4.28],[-12.08,-1.51]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000042205'],
  },
  title:'Lutherse kerk in Zwolle',
});
