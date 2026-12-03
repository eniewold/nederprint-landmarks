// De Doofpot, Zaandam. De achtzijdige centraalbouw uit 1861, de voorbouw en
// het paviljoen uit 2005 volgen de twee BAG-panden en PDOK AHN/luchtfoto.
// De rondboogvensters en de frontons volgen het monumentenregister en foto's.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='het-apostolisch-genootschap-zaandam';
const origin=[116693.36,495460.16];
const angle=10.43*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.29;
const base=-.71;
const z=nap=>nap-groundNap;
const roofPeak=[-.08,.09,21.04];
const finialTip=[-.08,.09,21.91];

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,40));
}
function outward(p,q) {
  const length=Math.hypot(q[0]-p[0],q[1]-p[1]);
  return [(q[1]-p[1])/length,(p[0]-q[0])/length];
}
function edges(outline) {
  return outline.map((p,i)=>{
    const q=outline[(i+1)%outline.length];
    return {p,q,centre:[(p[0]+q[0])/2,(p[1]+q[1])/2],normal:outward(p,q)};
  });
}
function rimPlane({p,normal:[nx,ny]},eave,rise) {
  return [-rise*nx,-rise*ny,eave+rise*(nx*p[0]+ny*p[1])];
}
const gabledX=(ridge,height,s)=>[[s,0,height-s*ridge],[-s,0,height+s*ridge]];

const outerOct=[
  [-10.99,-4.36],[-4.69,-10.65],[4.42,-10.67],[10.78,-4.49],
  [10.72,4.31],[4.37,10.80],[-4.68,10.79],[-10.99,4.51],
];
const upperOct=[
  [-8.34,-3.39],[-3.61,-8.19],[3.22,-8.20],[8.05,-3.50],
  [8.05,3.37],[3.29,8.29],[-3.52,8.28],[-8.34,3.52],
];
const roofRim=upperOct.map(([x,y])=>[.998*x,.998*y]);
const aisle=roofed(outerOct,edges(outerOct).map(e=>rimPlane(e,11.22,.433)));
const lantern=prism(upperOct,base,z(16.99));
const tentRoof=hull([...ring3(roofRim,z(16.96)),[roofPeak[0],roofPeak[1],z(roofPeak[2])]]);
const northFronton=roofed(rect(-4.68,9.60,4.33,11.75),gabledX(-.17,12.76,.340));
const southFronton=roofed(rect(-4.67,-11.76,4.42,-9.60),gabledX(-.13,12.77,.341));

function circle(cx,cy,r,sides=12) {
  return Array.from({length:sides},(_,i)=>{
    const a=2*Math.PI*i/sides;
    return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
  });
}
const finialBase=prism(circle(roofPeak[0],roofPeak[1],.54,8),z(20.37),z(21.28));
const finial=hull([
  ...ring3(circle(roofPeak[0],roofPeak[1],.50,8),z(21.19)),
  [finialTip[0],finialTip[1],z(finialTip[2])],
]);
const chimney=box(-8.57,3.67,z(11.57),-7.54,4.64,z(17.79));

const keeperOutline=[
  [-16.02,-4.34],[-10.85,-4.34],[-10.85,4.28],[-16.02,4.28],
];
const keeperHouse=roofed(keeperOutline,[
  [ .082,.292,10.65],[ .082,-.292,10.68],[.390,0,14.38],
]);
const keeperSteps=[
  box(-16.76,-1.59,base,-15.99,1.56,z(.34)),
  box(-16.57,-1.50,base,-15.99,1.47,z(.56)),
  box(-16.42,-1.44,base,-15.99,1.40,z(.78)),
];

// De moderne vleugel heeft twee afgeronde uiteinden en een smalle lichtstraat.
// De afgeronde rooilijn volgt de BAG-contour met een extra hoek voor elk
// zichtbaar stuk van de gebogen gevel.
const annexOutline=[
  [15.10,-4.66],[15.41,-6.16],[14.47,-6.09],[13.93,-6.82],[13.72,-7.84],
  [13.75,-9.18],[14.06,-10.22],[14.69,-11.24],[15.75,-11.96],[17.31,-12.20],
  [18.65,-11.92],[19.79,-11.13],[20.58,-9.78],[20.87,-7.13],[20.91,-4.20],
  [21.92,-4.15],[22.95,-2.51],[23.43,-1.02],[23.58,.70],[23.48,2.02],
  [23.27,2.96],[22.60,4.65],[21.92,6.49],[22.48,7.60],[22.71,8.35],
  [22.69,9.58],[22.49,10.48],[21.95,11.36],[21.10,11.95],[20.05,12.11],
  [17.71,11.61],[15.55,10.98],[14.81,10.12],[14.59,8.38],[14.72,6.78],
  [15.51,5.54],[15.38,4.21],
];
const annex=roofed(annexOutline,[[-.014,.002,5.346]]);
const corridor=roofed(rect(10.47,-4.53,17.16,4.30),[[.040,-.002,4.972]]);
const skylight=roofed(rect(15.89,-8.12,17.81,8.12),[
  [.16,0,5.79-.16*16.85],[-.16,0,5.79+.16*16.85],
]);
const roofVent=prism(circle(21.72,2.25,.62),z(4.79),z(5.96));

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function pilaster(at,w,reach,foot,head) {
  const points=[at(-w/2,-.19),at(w/2,-.19),at(w/2,reach),at(-w/2,reach)];
  return hull([
    ...ring3(points,z(foot)),
    ...ring3(points,z(head-.57)),
    ...ring3([at(-w/2,-.18),at(w/2,-.18)],z(head)),
  ]);
}
function band(at,width,height,projection) {
  const section=(d,nap)=>ring3([at(-width/2,d),at(width/2,d)],z(nap));
  return hull([
    ...section(-.19,height-.45),...section(projection,height),
    ...section(projection,height+.11),...section(-.19,height+.25),
  ]);
}
function mainFace(e) {
  return face(...e.centre,...e.normal);
}
const aisleEdges=edges(outerOct);
const upperEdges=edges(upperOct);
const aisleFriezes=aisleEdges.flatMap((e,i)=>{
  if (i===1 || i===5) return [];
  const at=mainFace(e);
  const length=Math.hypot(e.q[0]-e.p[0],e.q[1]-e.p[1]);
  const ribs=[-length/2+.63,length/2-.63].map(s=>pilaster((u,d)=>at(u+s,d),.93,.27,groundNap+base,11.26));
  return [band(at,length-.41,10.88,.18),band(at,length-.44,3.56,.16),...ribs];
});
const upperFriezes=upperEdges.flatMap(e=>{
  const at=mainFace(e);
  const length=Math.hypot(e.q[0]-e.p[0],e.q[1]-e.p[1]);
  const ribs=[-length/2+.58,length/2-.58].map(s=>pilaster((u,d)=>at(u+s,d),.91,.25,11.65,16.98));
  return [band(at,length-.36,16.76,.16),...ribs];
});
const keeperCornice=band(face(-16.02,-.03,-1,0),8.09,7.86,.19);
const keeperSill=band(face(-16.02,-.03,-1,0),8.07,3.42,.15);

function recess(at,w,sill,shoulder,crown,depth=.34) {
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [w/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-w/2,sill],[w/2,sill],...arc];
  const section=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.43),...section(.39,.50)]);
}
function pane(at,w,sill,head,depth=.26) {
  const outline=[[-w/2,sill],[w/2,sill],[w/2,head],[-w/2,head]];
  const section=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.35),...section(.36,.44)]);
}

const windows=[];
for(const e of upperEdges) {
  const at=mainFace(e);
  for(const s of [-1.17,0,1.17]) windows.push(recess((u,d)=>at(u+s,d),.91,13.21,14.91,15.48,.33));
}
for(const [i,e] of aisleEdges.entries()) {
  if(i===3 || i===7 || i===1 || i===5) continue;
  const at=mainFace(e);
  windows.push(recess(at,2.13,4.51,8.13,9.35,.39));
  windows.push(recess(at,1.76,.33,2.54,3.14,.42));
  for (const s of [-2.04,2.04]) windows.push(recess((u,d)=>at(s+u,d),.91,1.75,2.68,3.12,.32));
}
for(const at of [face(-.13,-11.76,0,-1),face(-.17,11.75,0,1)]) {
  windows.push(recess(at,2.17,4.68,8.36,9.72,.41));
  windows.push(recess(at,1.77,.34,2.53,3.13,.42));
  for (const s of [-2.17,2.17]) windows.push(recess((u,d)=>at(s+u,d),.98,1.74,2.75,3.23,.32));
}

const keeperFront=face(-16.02,-.03,-1,0);
windows.push(recess(keeperFront,1.55,.59,2.78,3.19,.43));
for (const s of [-2.63,0,2.62]) {
  const at=(u,d)=>keeperFront(s+u,d);
  windows.push(recess(at,1.16,4.51,6.24,6.88,.36));
  if (s!==0) windows.push(recess(at,1.17,.92,2.56,3.16,.33));
}
for(const ny of [-1,1]) {
  windows.push(
    recess(face(-13.78,ny===-1?-4.34:4.28,0,ny),1.25,4.38,6.23,6.86,.34),
    recess(face(-13.78,ny===-1?-4.34:4.28,0,ny),1.22,1.05,2.43,3.05,.34),
  );
}
for(const i of [1,3,5,7,9,13,16,19,23,26,29,31]) {
  const at=mainFace(edges(annexOutline)[i]);
  windows.push(pane(at,.91,.76,3.66,.29));
}
for(const s of [-1.25,0,2.5]) {
  windows.push(pane(face(12.81+s,-4.53,0,-1),1.03,.82,3.66,.29));
  windows.push(pane(face(12.81+s,4.30,0,1),1.03,.82,3.66,.29));
}

const church=union([
  aisle,lantern,tentRoof,northFronton,southFronton,finialBase,finial,chimney,
  keeperHouse,...keeperSteps,annex,corridor,skylight,roofVent,
  ...aisleFriezes,...upperFriezes,keeperCornice,keeperSill,
]).subtract(union(windows));
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const steepFaces=downFaces(church,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Het Apostolisch Genootschap (Zaandam)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-17,0],[-15,-5],[-12,-6],[-9,-7],[-8,-9],[-5,-12.5],[0,-12.7],[5,-12.4],
      [8,-9],[11,-6],[15,-13],[19,-13],[20,13],[15,12],[12,5],[11,6],[8,9],[5,12.5],[0,12.7],[-5,12.4],[-11,6],[-13,5]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000001269','NL.IMBAG.Pand.0479100000046679'],
    description:'De Doofpot, een achtzijdige voormalige doopsgezinde vermaning met kosterswoning en een moderne gebogen oostvleugel.',
    realWorld:{
      nationalMonument:518062,completion:1861,architect:'L.J. Immink',extensionYear:2005,
      groundNapM:groundNap,pavilionEaveNapM:16.99,pavilionRoofTopNapM:roofPeak[2],
      finialTopNapM:finialTip[2],maxMeasuredNapM:22.01,annexRoofNapM:5.09,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518062',
      'https://www.zaans.nl/nl/locaties/3088784125/apostolisch-gemeenschap',
      'https://www.apgen.nl/activiteiten/alle-activiteiten/2026/april/afscheid-gebouw-zaandam/',
      'https://www.fundainbusiness.nl/religieus/verkocht/zaandam/object-89761434-oostzijde-82/',
      'https://commons.wikimedia.org/wiki/File:Zaandam-Oostzijde_82.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001269',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000046679',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
