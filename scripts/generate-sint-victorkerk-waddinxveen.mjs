import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-victorkerk-waddinxveen';
const origin = [105002,449463];
const angle = 11.57*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.47;
const base = -.72;
const h = nap => nap-groundNap;
const bag = 'NL.IMBAG.Pand.0627100000005986';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,base,h(30)));
}

function facade(start,end) {
  const dx=end[0]-start[0];
  const dy=end[1]-start[1];
  const length=Math.hypot(dx,dy);
  return (u,d) => [start[0]+(u*dx+d*dy)/length,start[1]+(u*dy-d*dx)/length];
}

function opening(face, centre, profile, depth) {
  const [x,y]=face(centre,0);
  const [u,v]=face(centre+1,0);
  const tx=u-x;
  const ty=v-y;
  // De boognis loopt aan de achterkant naar beneden zodat hij steunvrij blijft.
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

// De twee gemeten vlakken overspannen schip en zijbeuken. Achter het
// schip sluiten afzonderlijke schilden aan boven het vijfzijdige koor.
const nave = roofed([[-16.17,-5.62],[-15.82,-5.62],[-15.84,-8.40],
  [2.22,-8.74],[20.01,-8.91],[20.18,7.40],[-2.08,7.49],[-6.83,7.37],
  [-15.91,7.45],[-15.92,3.54],[-16.17,3.54]],[[.001,-.972,13.817],[.001,.975,15.382]]);
const choirOutline = [[-20.60,-2.61],[-17.82,-5.63],[-15.81,-5.59],
  [-15.84,3.72],[-17.86,3.28],[-20.58,.85]];
const choir=roofed(choirOutline,[[.765,.503,26.821],[.854,.029,27.688],
  [.740,-.548,25.657],[.001,-.972,13.817],[.001,.975,15.382]]);
const sacristy=roofed([[-15.48,7.23],[-11.03,7.23],[-11.04,11.44],[-15.45,11.46]],
  [[1.118,.031,21.11],[-1.135,.017,-8.821]]);
const vestry=roofed([[-6.82,7.01],[-2.46,7.04],[-2.48,8.78],[-6.79,8.57]],
  [[-.017,-.681,6.752]]);

function pier(inner,outer,at,width,top,axis) {
  const plan = (edge,w) => axis === 'y'
    ? rectangle(at-w/2,at+w/2,Math.min(inner,edge),Math.max(inner,edge))
    : rectangle(Math.min(inner,edge),Math.max(inner,edge),at-w/2,at+w/2);
  return hull([...ring3(plan(outer,width),base),...ring3(plan(outer,width),h(top-1.08)),
    ...ring3(plan(outer*.35+inner*.65,width*.82),h(top))]);
}
const piers=[];
for (const x of [-1.77,2.22,6.85,11.36,16.18,19.92]) piers.push(pier(6.99,8.51,x,.67,6.73,'y'));
for (const x of [2.36,6.97,11.53,16.09,19.91]) piers.push(pier(-8.20,-9.81,x,.68,6.91,'y'));
for (const y of [-8.67,-5.02,3.72,7.62]) piers.push(pier(19.52,20.72,y,.72,8.12,'x'));

function octagon(radius) {
  return Array.from({length:8},(_,i) => {
    const a=(i-.5)*Math.PI/4;
    return [18.19+radius*Math.cos(a),-.77+radius*Math.sin(a)];
  });
}
function shaftShape(x0,x1,y0,y1,bevel) {
  return [[x1,y0+bevel],[x1,y1-bevel],[x1-bevel,y1],[x0+bevel,y1],
    [x0,y1-bevel],[x0,y0+bevel],[x0+bevel,y0],[x1-bevel,y0]];
}
// Doorlopende gevelvlakken verbinden de drie geledingen, de gemetselde
// kroonlijst en de geknikte voet van de achtkante spits.
const lower = shaftShape(15.38,20.46,-3.49,2.19,.17);
const middle = shaftShape(15.56,20.40,-3.36,2.05,.14);
const upper = shaftShape(15.68,20.30,-3.20,1.84,.12);
const cornice = shaftShape(15.42,20.60,-3.49,2.09,.17);
const profile = [ring3(lower,base),ring3(lower,h(10.80)),
  ring3(middle,h(11.25)),ring3(middle,h(16.60)),
  ring3(upper,h(17.02)),ring3(upper,h(22.17)),
  ring3(cornice,h(22.58)),ring3(cornice,h(22.73)),
  ...[[2.44,23.04],[1.84,24.67],[1.19,30.14],[.57,36.98]]
    .map(([r,z])=>ring3(octagon(r),h(z)))];
const points = [...profile.flat(),[18.19,-.77,base],[18.53,-.48,h(41.55)]];
const lowerCentre = points.length-2;
const upperCentre = points.length-1;
const triangles=[];
for (let row=0; row<profile.length-1; row++) {
  for (let i=0; i<8; i++) {
    const a=8*row+i;
    const b=8*row+(i+1)%8;
    triangles.push(a,b,b+8,a,b+8,a+8);
  }
}
for (let i=0; i<8; i++) {
  const j=(i+1)%8;
  triangles.push(lowerCentre,j,i,lowerCentre-8+i,lowerCentre-8+j,upperCentre);
}
const Mesh = nave.getMesh().constructor;
const tower = new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(triangles),
}));

const details=[];
const northWall=facade([20.18,7.40],[-15.91,7.45]);
const southWall=facade([2.22,-8.74],[20.01,-8.91]);
const southRear=facade([-15.84,-8.40],[2.22,-8.74]);
for (const [face,positions] of [[northWall,[1.95,6.44,11.05,15.77,20.08,24.68,30.64]],
  [southWall,[2.36,6.81,11.37,16.16]],[southRear,[2.24,6.70,11.05,15.78]]]) {
  for (const u of positions) {
    details.push(pointed(face,u,.97,.83,4.52,5.43,.45));
    for (const side of [-.97,.97]) details.push(pointed(face,u+side,.70,.83,3.90,4.76,.39));
  }
}
for (const [a,b] of [[choirOutline[0],choirOutline[1]],[choirOutline[4],choirOutline[5]],
  [choirOutline[5],choirOutline[0]]]) {
  details.push(pointed(facade(a,b),Math.hypot(b[0]-a[0],b[1]-a[1])/2,
    1.33,.81,7.50,8.55,.47));
}
const portal=facade([20.46,-3.49],[20.46,2.19]);
details.push(pointed(portal,2.75,2.05,-1.21,.63,1.80,.65),
  pointed(portal,2.74,2.15,3.74,10.06,11.45,.53));
for (const [a,b] of [
  [[20.30,-3.20],[20.30,1.84]],[[20.30,1.84],[15.68,1.84]],
  [[15.68,1.84],[15.68,-3.20]],[[15.68,-3.20],[20.30,-3.20]],
]) {
  const face=facade(a,b);
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for (const delta of [-.62,.62]) details.push(pointed(face,mid+delta,.85,16.98,19.66,20.12,.46));
  const clock=Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [.63*Math.cos(a),21.28+.63*Math.sin(a)];
  });
  details.push(opening(face,mid,clock,.23));
}

const building = union([nave,choir,sacristy,vestry,tower,...piers]).subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, steunberen en aansluiting bij het koor');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint-Victorkerk (Waddinxveen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[22.01,-7.76],[22.11,-4.88],[22.15,-2.08],[22.16,.83],
      [22.05,3.44],[22.0,6.60],[20.63,9.12],[17.31,9.29],[14.03,8.94],[10.78,9.30],
      [7.03,9.44],[3.57,9.14],[-.08,8.94],[-3.73,9.47],[-7.05,9.24],[-10.12,10.06],
      [-12.24,12.27],[-14.93,12.29],[-16.81,9.04],[-18.90,5.66],[-21.45,2.73],
      [-22.12,.36],[-22.13,-2.48],[-21.31,-4.17],[-19.42,-6.54],[-17.41,-6.58],
      [3.16,-10.52],[7.55,-10.53],[11.28,-10.66],[15.45,-10.57],[18.81,-10.62]],
    replacesBuildings: [bag],
    description: 'Neogotische driebeukige pseudobasiliek van Evert Margry uit 1880, met hoge achtkante torenspits aan de Zuidkade en vijfzijdig koor.',
    realWorld: {
      address:'Zuidkade 175, Waddinxveen',bagRegisteredYear:1880,openedYear:1880,
      architect:'Evert Margry',heritageStatus:'Gemeentelijk monument',municipalMonumentNumber:'17',
      currentUse:'Rooms-katholieke kerk, parochie Sint Jan de Doper',
      bagFootprintM2:650.93,groundNapM:groundNap,ridgeNapM:14.61,
      topAhn5NapM:42.358,topAhn4NapM:38.378,modelTopNapM:41.55,
    },
    sources: ['https://www.waddinxveen.nl/direct-regelen/wonen-verhuizen-en-verbouwen/erfgoed/erfgoed/',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-112031.pdf#page=19',
      'https://www.sintjandd.nl/waddinxveen/',
      'https://www.openmonumentendag.nl/monument/sint-victorkerk-3/',
      'https://www.topos.nl/portfolio/uitbreiding-sint-victorkerk-waddinxveen/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Victorkerk_(Waddinxveen)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0627100000005986',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
