import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='martinuskerk-hempens';
const origin=[185246,576963];
const angle=-11.80*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.94;
const base=-.65;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0080100000377208';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,base,h(24)));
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


function arched(face,centre,width,sill,spring,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:7},(_,i)=>{
    const a=i*Math.PI/6;
    return [r*Math.cos(a),spring+rise*Math.sin(a)];
  });
  return opening(face,centre,[[-r,sill],[r,sill],...arc],depth);
}

const outline=[[-5.44,-4.16],[6.08,-4.14],[8.08,-2.17],[8.09,1.01],
  [6.13,3.00],[-5.30,2.99]];
// Twee langsvlakken en twee gemeten schilden. Het smalle derde schild
// volgt de zichtbare voorzijde van het driezijdige koor.
const nave=roofed(outline,[[-.007,-1.159,8.603],[-.019,1.154,9.964],
  [-1.179,-.282,14.442],[-.856,.766,13.62],[-1.18,.005,14.53]]);
const gableShoulder=roofed([[-5.70,-2.18],[-5.09,-2.18],[-5.09,1.05],[-5.70,1.06]],
  [[.009,1.141,10.06],[.003,-1.154,8.64]]);

function pilaster(face,u,width,depth,top) {
  const shape=(offset,w)=>[
    face(u-w/2,-.18),face(u+w/2,-.18),face(u+w/2,offset),face(u-w/2,offset),
  ];
  return hull([...ring3(shape(depth,width),base),...ring3(shape(depth,width),h(top-.48)),
    ...ring3(shape(depth*.32,width*.95),h(top))]);
}

const south=facade(outline[0],outline[1]);
const north=facade(outline[4],outline[5]);
const pilasters=[];
for(const u of [.37,2.48,5.08,7.77,10.46,11.07]) {
  pilasters.push(pilaster(south,u,.39,.18,5.11));
}
for(const u of [.32,2.57,5.23,7.90,10.60]) {
  pilasters.push(pilaster(north,u,.39,.17,5.07));
}
const northChamfer=facade(outline[3],outline[4]);
const southChamfer=facade(outline[1],outline[2]);
for(const [face,u] of [[northChamfer,.32],[southChamfer,2.43]]) {
  pilasters.push(pilaster(face,u,.38,.16,4.80));
}

function shaftShape(x0,x1,y0,y1,b) {
  return [[x1,y0+b],[x1,y1-b],[x1-b,y1],[x0+b,y1],
    [x0,y1-b],[x0,y0+b],[x0+b,y0],[x1-b,y0]];
}
const centre=[-6.64,-.57];
function octagon(r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i-.5)*Math.PI/4;
    return [centre[0]+r*Math.cos(a),centre[1]+r*Math.sin(a)];
  });
}
// De vierkante westtoren, banden en steile spits delen doorlopende vlakken.
const lower=shaftShape(-8.08,-5.30,-2.20,1.03,.10);
const upper=shaftShape(-8.02,-5.31,-2.16,1.00,.08);
const belt=shaftShape(-8.13,-5.28,-2.27,1.11,.12);
const cap=shaftShape(-8.14,-5.19,-2.28,1.14,.11);
const profile=[ring3(lower,base),ring3(lower,h(4.24)),ring3(belt,h(4.45)),
  ring3(upper,h(4.60)),ring3(upper,h(11.98)),ring3(cap,h(12.26)),
  ring3(cap,h(12.34)),
  ...[[1.46,12.58],[1.37,13.43],[.75,16.91],[.32,19.65]]
    .map(([r,z])=>ring3(octagon(r),h(z)))];
const points=[...profile.flat(),[...centre,base],[-6.43,-.58,h(20.96)]];
const lowerCentre=points.length-2;
const triangles=[];
for(let row=0; row<profile.length-1; row++) {
  for(let i=0; i<8; i++) {
    const a=8*row+i;
    const b=8*row+(i+1)%8;
    triangles.push(a,b,b+8,a,b+8,a+8);
  }
}
for(let i=0; i<8; i++) {
  const j=(i+1)%8;
  triangles.push(lowerCentre,j,i,lowerCentre-8+i,lowerCentre-8+j,lowerCentre+1);
}
const Mesh=nave.getMesh().constructor;
const tower=new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(triangles),
}));

const details=[];
for(const u of [3.83,6.42,9.15]) details.push(arched(south,u,.90,2.23,3.82,.47,.35));
for(const u of [1.50,4.19,7.00,9.60]) details.push(arched(north,u,.90,2.28,3.84,.46,.35));
details.push(arched(south,1.30,1.15,1.43,2.59,.08,.28),
  arched(southChamfer,1.35,.93,2.05,3.71,.46,.35),
  arched(northChamfer,1.39,.93,2.07,3.73,.46,.35),
  arched(facade(outline[2],outline[3]),1.59,.98,2.20,3.68,.46,.36));

const west=facade([-8.08,1.03],[-8.08,-2.20]);
details.push(arched(west,1.64,1.11,1.04,3.14,.52,.45));
function circleNiche(face,centre,z,r,depth) {
  const ring=Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [r*Math.cos(a),z+r*Math.sin(a)];
  });
  return opening(face,centre,ring,depth);
}
for(const [a,b] of [
  [[-8.02,1.00],[-8.02,-2.16]],
  [[-8.02,-2.16],[-5.31,-2.16]],
  [[-5.31,1.00],[-8.02,1.00]],
]) {
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face=facade(a,b);
  details.push(arched(face,mid,.98,7.72,9.06,.53,.42),
    circleNiche(face,mid,10.73,.44,.28));
}
details.push(circleNiche(facade([-8.02,1.00],[-8.02,-2.16]),1.58,5.84,.43,.27));

const building=union([nave,gableShoulder,tower,...pilasters]).subtract(union(details));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, torenbanden en aansluiting van het koor');
}

await writeLandmark({
  slug, base, nodes:[['building:kerk',building]], catalog:{
    name:'Martinuskerk (Hempens)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-8.91,-2.08],[-8.92,-.71],[-8.90,.73],[-7.31,1.82],
      [-5.99,1.87],[-5.82,3.58],[-3.70,3.69],[-1.40,3.72],[.94,3.72],[3.17,3.74],
      [5.50,3.71],[6.91,3.32],[8.39,1.76],[8.88,.17],[8.85,-1.48],[8.37,-2.99],
      [6.67,-4.68],[4.58,-4.91],[2.30,-4.91],[-.03,-4.91],[-2.26,-4.93],
      [-4.54,-4.92],[-6.22,-3.84],[-6.16,-2.78],[-7.34,-2.96]],
    replacesBuildings:[bag],
    description:'Bakstenen dorpskerk aan de Skoalledyk met een driezijdig koor, een vierkante westtoren uit 1872 en een steile naaldspits.',
    realWorld:{
      address:'Skoalledyk 40, Hempens',bagRegisteredYear:1872,towerBuiltYear:1872,
      naveRebuiltPeriod:'1947–1948',currentUse:'Dorpskerk, kerkdiensten, huwelijken en culturele bijeenkomsten',
      bagFootprintM2:100.93,groundNapM:groundNap,ridgeNapM:9.35,
      topAhn5NapM:21.105,topAhn4NapM:19.233,modelTopNapM:20.96,
    },
    sources:['https://hempensteerns.nl/tsjerke/',
      'https://goutum.protestantsekerk.net/default.aspx?lIntNavId=3974',
      'https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01.pdf#page=271',
      'https://leeuwarden.bestuurlijkeinformatie.nl/Document/View/2a5405c1-b2ab-4321-bdcc-36519a6fe592#page=50',
      'https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Hempens)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000377208',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
