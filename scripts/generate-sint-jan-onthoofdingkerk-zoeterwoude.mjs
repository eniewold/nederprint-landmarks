import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-jan-onthoofdingkerk-zoeterwoude';
const origin=[94460,458222];
const angle=1.70*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.17;
const base=-.71;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0638100000367238';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,base,h(33)));
}

function facade(start,end) {
  const dx=end[0]-start[0];
  const dy=end[1]-start[1];
  const length=Math.hypot(dx,dy);
  return (u,d)=>[start[0]+(u*dx+d*dy)/length,start[1]+(u*dy-d*dx)/length];
}

function opening(face,centre,profile,depth) {
  const [x,y]=face(centre,0);
  const [u,v]=face(centre+1,0);
  const tx=u-x;
  const ty=v-y;
  // De achterkant van een nis loopt naar beneden zodat hij steunvrij blijft.
  return prism(profile.map(([dx,z])=>[dx,h(z)]),-depth,.69).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.22,0, x,y,0,1,
  ]);
}

function pointed(face,centre,width,sill,shoulder,head,depth) {
  const r=width/2;
  const dz=head-shoulder;
  return opening(face,centre,[[-r,sill],[r,sill],[r,shoulder],[.73*r,shoulder+.48*dz],
    [0,head],[-.73*r,shoulder+.48*dz],[-r,shoulder]],depth);
}


// De vijf afzonderlijke dwarskappen volgen de gemeten dakvlakken van het
// herbouwde schip. De voorste kap is korter door de zijtoren en het portaal.
const bays=[
  [[-15.09,-7.24],[-9.32,-7.05],[-9.35,10.64],[-14.93,10.65],
    [1.718,-.001,36.241],[-1.745,-.001,-6.096]],
  [[-9.42,-7.17],[-3.54,-7.58],[-3.49,10.01],[-9.42,10.06],
    [1.741,-.008,26.512],[-1.729,.004,3.993]],
  [[-3.68,-7.62],[2.25,-7.17],[2.22,10.04],[-3.64,9.97],
    [1.745,-.008,16.492],[-1.722,.003,13.953]],
  [[2.10,-7.22],[8.26,-7.52],[8.10,9.86],[2.10,9.96],
    [1.727,-.009,6.512],[-1.727,.002,23.907]],
  [[7.85,-4.75],[13.62,-4.75],[13.62,6.88],[7.81,6.99],
    [1.743,.004,-3.591],[-1.677,-.002,33.271]],
];
const roofs=bays.map(([a,b,c,d,p,q])=>roofed([a,b,c,d],[p,q]));
const southWing=roofed([[-15.10,-7.11],[-1.80,-6.90],[2.22,-7.04],[7.71,-7.40],
  [7.71,-8.49],[7.17,-8.72],[8.08,-12.66],[7.42,-12.66],[7.43,-14.72],[-1.80,-14.81],
  [-1.79,-10.75],[-3.47,-10.72],[-3.50,-12.72],[-15.11,-12.40]],[[.003,.024,3.643]]);
const northWing=roofed([[-9.77,9.53],[7.24,9.51],[7.23,11.06],[8.45,13.33],
  [8.44,15.63],[-9.58,15.56],[-9.61,10.68],[-9.75,10.67]],[[-.001,.019,2.975]]);
const porch=roofed([[13.22,-4.76],[14.05,-4.76],[14.05,-4.32],[15.24,-4.35],
  [15.24,-3.82],[14.67,-3.81],[14.65,7.23],[13.23,7.18]],[[-.017,-.003,10.845]]);
const chapel=roofed([[7.66,-8.48],[10.49,-9.77],[10.47,-10.34],[11.04,-10.32],
  [11.02,-9.75],[13.44,-8.20],[14.12,-8.52],[14.51,-8.12],[14.03,-7.57],
  [14.05,-4.40],[8.16,-4.40]],[
  [-1.928,.194,31.888],[1.044,1.674,9.529],[2.032,.03,-11.711],[-.989,1.661,31.346],
]);
function pier(x,width,front,wall,cap) {
  const shape=(y,w)=>rectangle(x-w/2,x+w/2,Math.min(y,wall),Math.max(y,wall));
  return hull([...ring3(shape(front,width),base),...ring3(shape(front,width),h(cap-2.0)),
    ...ring3(shape(.27*front+.73*wall,width*.86),h(cap))]);
}
const piers=[];
for(const [x,y] of [[-14.61,-7.31],[-9.35,-7.28],[-3.59,-7.81],[2.11,-7.38],[7.55,-7.69]]) {
  piers.push(pier(x,.84,y-.52,y+.73,10.35));
}
for(const [x,y] of [[-14.56,10.58],[-9.41,10.27],[-3.62,10.02],[2.18,10.05]]) {
  piers.push(pier(x,.85,y+.54,y-.67,10.19));
}

function shaftShape(x0,x1,y0,y1,b) {
  return [[x1,y0+b],[x1,y1-b],[x1-b,y1],[x0+b,y1],
    [x0,y1-b],[x0,y0+b],[x0+b,y0],[x1-b,y0]];
}
const centre=[11.02,9.98];
function octagon(r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i-.5)*Math.PI/4;
    return [centre[0]+r*Math.cos(a),centre[1]+r*Math.sin(a)];
  });
}
const foundation=shaftShape(7.11,14.68,6.40,13.33,.26);
const middle=shaftShape(7.42,14.56,6.58,13.31,.27);
const upper=shaftShape(7.49,14.44,6.67,13.28,.25);
const cornice=shaftShape(7.35,14.58,6.55,13.37,.28);
const profile=[ring3(foundation,base),ring3(foundation,h(3.43)),
  ring3(middle,h(3.78)),ring3(middle,h(15.42)),ring3(upper,h(15.78)),
  ring3(upper,h(24.67)),ring3(cornice,h(25.02)),ring3(cornice,h(25.26)),
  ...[[2.47,25.79],[2.28,27.50],[1.61,32.61],[.80,39.66],[.33,43.32],
    [.65,43.84],[.64,44.22],[.35,44.55]]
    .map(([r,z])=>ring3(octagon(r),h(z)))];
const points=[...profile.flat(),[...centre,base],[11.06,9.98,h(44.81)]];
const lowerCentre=points.length-2;
const triangles=[];
for(let row=0; row<profile.length-1; row++) {
  for(let i=0; i<8; i++) {
    const a=row*8+i;
    const b=row*8+(i+1)%8;
    triangles.push(a,b,b+8,a,b+8,a+8);
  }
}
for(let i=0; i<8; i++) {
  const j=(i+1)%8;
  triangles.push(lowerCentre,j,i,lowerCentre-8+i,lowerCentre-8+j,lowerCentre+1);
}
const Mesh=roofs[0].getMesh().constructor;
const tower=new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(triangles),
}));

const details=[];
for(const [n,[a,b,c,d]] of bays.entries()) {
  const northLen=Math.hypot(d[0]-c[0],d[1]-c[1]);
  const southLen=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(n<4) details.push(pointed(facade(c,d),northLen/2,2.28,4.07,9.60,12.11,.57));
  details.push(pointed(facade(a,b),southLen/2,2.21,4.02,9.49,12.00,.57));
}
const front=facade([14.67,-3.81],[14.65,7.23]);
details.push(pointed(front,5.04,4.12,.12,4.81,7.55,.61),
  pointed(front,5.04,2.04,.37,2.94,4.02,.90));
const towerDoor=facade([14.68,6.66],[14.68,13.07]);
details.push(pointed(towerDoor,3.16,1.61,.12,2.92,4.17,.54));

for(const [i,a] of upper.entries()) {
  if(i%2!==0) continue;
  const b=upper[(i+1)%upper.length];
  const face=facade(a,b);
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for(const delta of [-1.47,1.47]) {
    details.push(pointed(face,mid+delta,1.30,17.74,22.72,24.26,.66),
      pointed(face,mid+delta,1.53,7.22,14.38,16.88,.45));
  }
  const clock=Array.from({length:12},(_,k)=>{
    const a=k*Math.PI/6;
    return [.66*Math.cos(a),24.27+.66*Math.sin(a)];
  });
  details.push(opening(face,mid,clock,.23));
}
const rear=facade([-14.93,10.65],[-15.09,-7.24]);
for(const u of [3.68,8.75,13.92]) details.push(pointed(rear,u,1.19,2.35,6.72,7.31,.42));
const northLow=facade([8.44,15.63],[-9.58,15.56]);
for(const u of [2.67,5.22,8.03,10.76,13.32,15.99]) {
  details.push(pointed(northLow,u,1.29,.88,2.26,2.40,.32));
}
const southLow=facade([-15.11,-12.40],[-3.50,-12.72]);
for(const u of [2.21,4.66,7.24,9.87]) details.push(pointed(southLow,u,1.34,.83,2.26,2.39,.33));

const pieces=[...roofs,southWing,northWing,porch,chapel,tower,...piers];
const building=union(pieces).subtract(union(details));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, dwarskappen en de aansluiting van de zijtoren');
}

await writeLandmark({
  slug, base, nodes:[['building:kerk',building]], catalog:{
    name:'Sint-Jan Onthoofdingkerk (Zoeterwoude)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15.95,-11.89],[-15.93,-8.98],[-15.93,-5.84],[-15.87,-2.62],
      [-15.84,.62],[-15.84,3.87],[-15.80,7.05],[-15.61,11.31],[-12.68,11.52],
      [-10.45,12.48],[-10.39,15.60],[-8.37,16.34],[-5.34,16.35],[-2.25,16.37],
      [.89,16.43],[3.96,16.43],[7.39,16.47],[9.20,14.14],[11.75,14.14],[14.43,14.11],
      [15.45,11.89],[15.52,9.15],[15.66,6.04],[15.65,3.03],[15.65,.05],[15.67,-3.33],
      [15.10,-5.48],[15.17,-8.45],[12.32,-10.11],[10.23,-11.08],
      [-2.77,-11.40],[-4.22,-13.45],[-7.46,-13.51],[-10.55,-13.26],[-13.50,-13.24]],
    replacesBuildings:[bag],
    description:'Sint-Jan’s Onthoofding in de Zuidbuurt, herbouwd na de brand van 1964 met vijf dwarskappen en de behouden hoge zijtoren met naaldspits.',
    realWorld:{
      address:'Zuidbuurtseweg 15, Zoeterwoude',bagRegisteredYear:1880,openedYear:1904,
      architects:'Joseph Cuypers en Jan Stuyt',heritageStatus:'Gemeentelijk monument',
      currentUse:'Rooms-katholieke kerk, parochie Heiligen Petrus en Paulus',
      bagFootprintM2:781.11,groundNapM:groundNap,ridgeNapM:15.25,
      topAhn5NapM:45.006,topAhn4NapM:45.66,modelTopNapM:44.81,
    },
    sources:['https://www.rkleiden.nl/st-jans-onthoofding',
      'https://www.openmonumentendag.nl/monument/st-jans-onthoofdingskerk-2/',
      'https://www.zoeterwoude.nl/fileadmin/Zoeterwoude_bestanden/Gemeenteraad_en_bestuur/Besluitenlijst/2026/01_Januari/Besluitenlijst_Collegevergadering_2026.01.13.pdf#page=1',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0189.php',
      'https://commons.wikimedia.org/wiki/Category:Sint_Jan_Onthoofdingkerk,_Zoeterwoude',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0638100000367238',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
