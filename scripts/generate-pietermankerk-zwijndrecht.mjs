import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='pietermankerk-zwijndrecht';
const origin=[102228,426097];
const angle=.66*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.19;
const base=-.68;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0642100000003985';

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


const outline=[[-10.10,-.62],[4.96,-.56],[5.41,-.17],[7.31,1.40],[7.30,4.69],
  [4.32,6.54],[-10.18,6.48]];
// De langskap wordt boven de driezijdige koorsluiting begrensd door drie schilden.
const nave=roofed(outline,[[-.007,1.435,6.031],[-.008,-1.385,14.021],
  [-1.335,.782,13.154],[-.812,-1.213,16.657],[-1.357,-.522,16.913]]);
const annex=roofed([[5.91,-6.85],[9.37,-6.88],[9.42,-1.12],[6.21,-1.13]],
  [[1.105,-.008,-4.075],[-1.102,.013,13.164]]);
const passage=roofed([[5.28,-.37],[6.02,-1.62],[7.83,-1.49],[9.42,-1.20],
  [9.43,.05],[7.48,1.52],[7.15,1.63],[5.40,.01]],[[.012,.015,2.406]]);

function taperPier(face,centre,width,depth,top) {
  const shape=(offset,w)=>[
    face(centre-w/2,-.26),face(centre+w/2,-.26),
    face(centre+w/2,offset),face(centre-w/2,offset),
  ];
  return hull([...ring3(shape(depth,width),base),...ring3(shape(depth,width),h(top-1.10)),
    ...ring3(shape(depth*.34,width*.92),h(top))]);
}

const south=facade(outline[0],outline[1]);
const north=facade(outline[5],outline[6]);
const west=facade(outline[6],outline[0]);
const piers=[];
for(const u of [1.32,4.07,7.23,10.43,13.62]) {
  piers.push(taperPier(south,u,.57,.45,5.08));
}
for(const u of [.31,3.37,6.62,9.87,13.11]) {
  piers.push(taperPier(north,u,.56,.45,5.03));
}
for(const u of [2.28,4.85]) piers.push(taperPier(west,u,.62,.49,4.91));
const northBevel=facade(outline[4],outline[5]);
const southBevel=facade(outline[2],outline[3]);
piers.push(taperPier(northBevel,.38,.54,.35,4.71),taperPier(southBevel,2.24,.54,.35,4.67));

const centre=[-8.84,2.84];
const square=(r)=>rectangle(centre[0]-r,centre[0]+r,centre[1]-r,centre[1]+r);
// De houten galerij, uitkragende leien rand en gebogen voet van de spits
// sluiten aan met één reeks doorlopende vierkante vlakken.
const profile=[
  ring3(square(1.02),h(8.42)),
  ring3(square(1.02),h(10.03)),
  ring3(square(1.08),h(10.23)),
  ring3(square(1.00),h(10.41)),
  ring3(square(1.00),h(12.89)),
  ring3(square(1.16),h(13.13)),
  ring3(square(1.16),h(13.23)),
  ring3(square(.91),h(13.46)),
  ring3(square(.63),h(13.97)),
  ring3(square(.36),h(15.06)),
  ring3(square(.14),h(16.08)),
];
const points=[...profile.flat(),[...centre,h(8.42)],[-8.97,2.85,h(16.59)]];
const lowerCentre=points.length-2;
const triangles=[];
for(let row=0; row<profile.length-1; row++) {
  for(let i=0; i<4; i++) {
    const a=4*row+i;
    const b=4*row+(i+1)%4;
    triangles.push(a,b,b+4,a,b+4,a+4);
  }
}
for(let i=0; i<4; i++) {
  const j=(i+1)%4;
  triangles.push(lowerCentre,j,i,lowerCentre-4+i,lowerCentre-4+j,lowerCentre+1);
}
const Mesh=nave.getMesh().constructor;
const turret=new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(triangles),
}));

const details=[];
for(const u of [5.66,8.86,12.02]) details.push(pointed(south,u,1.20,2.04,3.84,4.52,.40));
for(const [u,depth] of [[1.80,.42],[4.98,.32],[8.29,.40]]) {
  details.push(pointed(north,u,1.19,2.01,3.88,4.48,depth));
}
details.push(pointed(west,3.58,1.22,.13,2.03,2.38,.49),
  pointed(west,3.58,1.21,2.80,3.95,4.58,.44),
  pointed(west,3.58,.81,6.33,8.15,8.77,.28),
  pointed(northBevel,2.11,1.18,1.96,3.80,4.38,.36),
  pointed(facade(outline[3],outline[4]),1.62,1.12,2.10,3.81,4.36,.34),
  pointed(southBevel,1.26,1.16,1.99,3.78,4.33,.38));
const belfry=square(1.00);
for(const [i,a] of belfry.entries()) {
  const b=belfry[(i+1)%belfry.length];
  const u=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const r=.39;
  const profile=[[-r,11.50],[r,11.50],[r,12.51],[-r,12.51]];
  details.push(opening(facade(a,b),u,profile,.37));
}
const annexFront=facade([5.91,-6.85],[9.37,-6.88]);
const annexSide=facade([9.37,-6.88],[9.42,-1.12]);
details.push(pointed(annexFront,1.66,1.05,.81,1.83,1.88,.29),
  pointed(annexSide,2.71,1.04,.81,1.85,1.91,.29));

const building=union([nave,annex,passage,turret,...piers]).subtract(union(details));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, dakruiter en aansluiting op de houten aanbouw');
}

await writeLandmark({
  slug, base, nodes:[['building:kerk',building]], catalog:{
    name:'Pietermankerk (Zwijndrecht)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10.94,-.65],[-10.97,1.36],[-11.00,3.53],[-10.99,5.64],
      [-9.36,7.29],[-6.75,7.32],[-3.97,7.32],[-1.18,7.33],[1.68,7.35],[4.32,7.33],
      [6.24,6.35],[7.83,5.18],[8.07,3.56],[8.15,1.67],[9.92,.51],[10.22,-1.04],
      [10.21,-3.04],[10.18,-5.27],[9.80,-7.59],[7.67,-7.69],[5.52,-7.61],
      [5.08,-5.67],[5.13,-3.49],[4.61,-1.40],[2.43,-1.37],[.02,-1.43],
      [-2.52,-1.46],[-5.16,-1.49],[-7.76,-1.47],[-9.77,-1.48]],
    replacesBuildings:[bag],
    description:'Laatgotisch kerkje van Heer Oudelands Ambacht met een driezijdig koor, een houten westelijke dakruiter en een lage houten aanbouw.',
    realWorld:{
      address:'Burgemeester Pijl Hogeweglaan 1, Zwijndrecht',bagRegisteredYear:1350,
      monumentNumber:41916,currentUse:'Evenementen- en trouwlocatie De Pieterman',
      bagFootprintM2:145.48,groundNapM:groundNap,ridgeNapM:10.17,
      topAhn5NapM:16.703,topAhn4NapM:16.613,modelTopNapM:16.59,
    },
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/41916',
      'https://www.swaen.org/geschiedenis/monumenten/rijksmonumenten/pietermankerk',
      'https://www.swaen.org/geschiedenis/archeologie/pietermankerk',
      'https://www.openmonumentendag.nl/monument/pietermankerk/',
      'https://depieterman.com/',
      'https://commons.wikimedia.org/wiki/Category:Pietermankerk_(Zwijndrecht,_Netherlands)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0642100000003985',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
