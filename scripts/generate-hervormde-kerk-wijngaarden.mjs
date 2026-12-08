import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-wijngaarden';
const origin=[112032,428662];
const angle=-.17*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.36;
const base=-.70;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0693100000003764';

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

function pointed(face,centre,width,sill,shoulder,head,depth) {
  const r=width/2;
  const dz=head-shoulder;
  return opening(face,centre,[[-r,sill],[r,sill],[r,shoulder],[.73*r,shoulder+.48*dz],
    [0,head],[-.73*r,shoulder+.48*dz],[-r,shoulder]],depth);
}

const outline=[[-13.22,-4.47],[.53,-4.73],[.65,5.25],[-13.07,5.10]];
const mainPlanes=[[.009,1.322,13.492],[.007,-1.339,14.374]];
const nave=roofed(outline,mainPlanes);
const annexOutline=[[.40,-2.20],[11.67,-2.60],[13.44,-.93],[13.57,2.15],
  [11.95,3.91],[.54,4.32]];
const annex=roofed(annexOutline,[[-.014,-.840,7.243],[.010,.844,6.618],
  [-.825,-.226,15.501],[-.555,.594,12.575]]);

const piers=[];
function pier(x,width,front,wall,cap) {
  const body=(edge,w)=>rectangle(x-w/2,x+w/2,Math.min(edge,wall),Math.max(edge,wall));
  return hull([...ring3(body(front,width),base),...ring3(body(front,width),h(cap-1.10)),
    ...ring3(body(.30*front+.70*wall,width*.89),h(cap))]);
}
// De vier traveeën worden begrensd door gemetselde schoren, waaronder
// hoekberen die gedeeltelijk om de west- en oostgevel heen lopen.
for(const [x,w,front,wall,cap] of [
  [-12.83,.70,-5.20,-4.03,7.21],[-9.66,.68,-5.26,-4.11,7.12],
  [-6.46,.69,-5.31,-4.22,7.08],[-3.23,.67,-5.36,-4.27,7.03],
  [-.12,.87,-5.48,-4.36,6.89],
]) piers.push(pier(x,w,front,wall,cap));
for(const [x,edge] of [[-12.72,5.28],[-9.47,5.34],[-6.27,5.37],[-3.07,5.40],[.19,5.44]]) {
  piers.push(pier(x,.69,edge,4.70,7.48));
}
const westPier=roofed([[-13.91,-4.58],[-12.75,-4.52],[-12.73,-3.65],[-13.86,-3.68]],
  [[.009,1.322,13.492],[.63,0,16.19]]);

function square(cx,cy,r) {
  return rectangle(cx-r,cx+r,cy-r,cy+r);
}
function octagon(cx,cy,r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i-.5)*Math.PI/4;
    return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
  });
}
function bevelSquare(cx,cy,r,b) {
  return [[cx+r,cy-r+b],[cx+r,cy+r-b],[cx+r-b,cy+r],[cx-r+b,cy+r],
    [cx-r,cy+r-b],[cx-r,cy-r+b],[cx-r+b,cy-r],[cx+r-b,cy-r]];
}
const centre=[-11.66,.32];
const clockBase=prism(square(...centre,1.00),h(11.45),h(15.15));
const lanternProfile=[
  ring3(bevelSquare(...centre,.97,.10),h(14.98)),
  ring3(bevelSquare(...centre,.97,.10),h(16.46)),
  ring3(bevelSquare(...centre,1.10,.10),h(16.69)),
  ring3(bevelSquare(...centre,1.12,.10),h(16.76)),
  ring3(octagon(...centre,1.02),h(17.02)),
  ring3(octagon(...centre,.59),h(17.62)),
  ring3(octagon(...centre,.25),h(18.83)),
];
const points=[...lanternProfile.flat(),[...centre,h(14.98)],[-11.71,.32,h(19.33)]];
const lowerCentre=points.length-2;
const triangles=[];
for(let row=0; row<lanternProfile.length-1; row++) {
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
const lantern=new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(triangles),
}));

const details=[];
const south=facade(outline[0],outline[1]);
const north=facade(outline[2],outline[3]);
for(const u of [1.79,4.99,8.20,11.38]) {
  details.push(pointed(south,u,1.65,2.64,5.83,6.88,.48));
}
for(const [u,depth] of [[2.10,.48],[5.29,.48],[8.49,.47],[11.69,.23]]) {
  details.push(pointed(north,u,1.63,2.68,6.01,7.06,depth));
}
details.push(pointed(south,4.88,.93,.12,1.80,1.92,.36));
const west=facade(outline[3],outline[0]);
const east=facade(outline[1],outline[2]);
for(const [face,mid,z,r] of [[west,4.77,9.37,.54],[east,5.0,9.50,.48]]) {
  const round=Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [r*Math.cos(a),z+r*Math.sin(a)];
  });
  details.push(opening(face,mid,round,.32));
}
const clockFace=facade([-12.66,-.68],[-10.66,-.68]);
const dial=Array.from({length:12},(_,i)=>{
  const a=i*Math.PI/6;
  return [.48*Math.cos(a),14.45+.48*Math.sin(a)];
});
details.push(opening(clockFace,1.0,dial,.18));

const lanternOutline=square(...centre,.97);
for(const [i,a] of lanternOutline.entries()) {
  const b=lanternOutline[(i+1)%lanternOutline.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  details.push(pointed(facade(a,b),mid,.89,15.19,15.93,16.26,.50));
}
for(const [i,a] of annexOutline.entries()) {
  if(i===5) continue;
  const b=annexOutline[(i+1)%annexOutline.length];
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const face=facade(a,b);
  for(const u of (length>8 ? [2.41,5.13,7.88] : [length/2])) {
    details.push(pointed(face,u,length>8?1.12:.94,1.00,2.40,2.49,.32));
  }
}

const building=union([nave,annex,westPier,clockBase,lantern,...piers]).subtract(union(details));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, dakruiter en aansluiting op de consistorie');
}

await writeLandmark({
  slug, base, nodes:[['building:kerk',building]], catalog:{
    name:'Hervormde Kerk (Wijngaarden)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14.28,-4.86],[-13.43,-5.86],[-11.92,-5.72],[-9.12,-6.02],
      [-6.04,-6.09],[-2.81,-6.11],[.02,-6.29],[1.13,-2.97],[4.16,-3.10],
      [7.05,-3.20],[10.52,-3.34],[12.35,-3.12],[13.79,-1.62],[14.20,.36],
      [14.25,2.41],[12.48,4.60],[10.07,4.77],[7.09,4.84],[4.09,4.93],
      [1.36,5.24],[-1.42,6.09],[-3.91,6.11],[-6.64,6.00],[-9.75,5.96],[-12.21,5.97]],
    replacesBuildings:[bag],
    description:'Laatgotische dorpskerk met een eenbeukig schip, vier bakstenen traveeën, een vierkante klokkenruiter met spits en een lage oostelijke uitbouw.',
    realWorld:{
      address:'Dorpsstraat 25, Wijngaarden',bagRegisteredYear:1200,monumentNumber:39853,
      currentUse:'Hervormde Gemeente Wijngaarden, Protestantse Kerk in Nederland',
      bagFootprintM2:217.92,groundNapM:groundNap,ridgeNapM:13.96,
      topAhn5NapM:19.452,topAhn4NapM:18.894,modelTopNapM:19.33,annexBuiltYear:2010,
    },
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/39853',
      'https://hervormdwijngaarden.nl/het-gebouw/',
      'https://hervormdwijngaarden.nl/wp-content/uploads/2021/06/Beleidsplan-2021-2025.pdf#page=5',
      'https://binnenwaard.nl/collecties/bewoningsgeschiedenis/details/dorpsstraat-25/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Wijngaarden',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0693100000003764',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
