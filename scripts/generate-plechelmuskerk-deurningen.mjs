// St. Plechelmuskerk, Deurningen. De eenbeukige kruiskerk is opgebouwd uit
// het schip, het dwarsschip, de koorsluiting, de kapellen en de torens.
// Dakvlakken en torenmaten volgen BAG, 3DBAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='plechelmuskerk-deurningen';
const origin=[253978.6,480189.7];
const angle=-7.32*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=20.70;
const base=-.70;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,65));
}
const nave=roofed([
  [-20.05,-2.14],[-18.64,-2.14],[-18.62,-3.96],[-5.62,-3.97],
  [-5.62,-4.44],[9.29,-4.44],[9.37,10.34],[-20.11,10.39],
],[[0,1.237,35.278],[0,-1.23,42.878]]);
const crossingOutline=[[-5.86,-8.46],[4.72,-8.46],[4.74,14.84],[-6.06,14.83]];
const crossing=roofed(crossingOutline,[
  [1.65,.016,40.410],[-1.668,-.026,37.860],[0,-1.913,58.327],[.009,1.929,46.702],
]);

const roofJunction=roofed([
  [8.78,-4.42],[14.58,-4.47],[16.02,2.88],[15.72,7.90],[13.17,10.32],[8.78,10.31],
],[[0,1.237,35.278],[0,-1.230,42.878],[-.813,-.494,47.480],[-.778,.519,43.993]]);
const choirOutline=[
  [8.52,-4.48],[15.4,-4.48],[17.31,-2.76],[18.15,-.38],[21.60,.14],[21.61,5.19],
  [21.27,5.65],[18.08,6.99],[18.04,8.91],[17.77,9.23],[14.5,10.28],[9.19,10.34],
];
const choir=roofed(choirOutline,[
  [-.049,1.886,32.112],[-.007,-1.832,42.691],[-.762,1.799,45.012],[-1.794,-.016,68.597],
]);
const northChapel=roofed([
  [11.77,5.77],[16.4,5.66],[18.07,6.99],[18.04,8.91],[17.77,9.24],
  [14.50,10.26],[13.93,10.31],[12.10,9.7],
],[[1.355,.224,10.97],[-1.357,.205,52.895],[-.513,-1.507,52.919],[-.084,1.094,26.461]]);
const southChapel=roofed([
  [11.65,-4.56],[16.08,-4.56],[18.14,-4.76],[18.43,-2.55],[17.95,-.47],[12.4,.15],
],[[1.445,0,11.13],[-1.228,-.148,52.097],[-.487,1.528,43.324],[.094,-1.416,30.202]]);
const eastLink=roofed(rect(17.91,-5.09,21.68,.74),[[.003,0,24.654]]);

const northernPorch=roofed([
  [4.42,10.08],[9.32,10.08],[9.30,13.94],[4.70,13.95],
],[[.005,.009,23.256]]);
const northAisle=roofed(rect(-18.19,9.94,-5.63,11.31),[[-.009,-.895,33.15]]);
const southernLink=roofed([
  [-.25,-14.82],[11.81,-14.67],[11.78,-9.41],[13.46,-9.43],[13.46,-4.32],
  [4.54,-4.32],[4.68,-8.14],[-.25,-8.19],
],[[.001,.009,23.947]]);
const annex=roofed(rect(-3.28,-24.60,13.53,-14.63),[
  [0,1.036,49.508],[-.002,-1.028,8.754],[1.667,.017,30.150],[-1.867,-.001,48.768],
]);
const sacristy=roofed([
  [10.55,-9.46],[17.23,-9.45],[17.24,-5.10],[15.65,-4.43],[10.13,-4.43],
],[[ -.004,1.201,35.833],[.008,-1.216,18.246]]);

const chimney=prism(rect(20.24,.24,21.18,1.16),z(27.30),z(34.48));

const towerOutline=[
  [-22.38,-.20],[-16.09,-.22],[-15.98,6.61],[-22.38,6.61],
];
const tower=prism(towerOutline,base,z(46.80));
const oct=(cx,cy,r)=>Array.from({length:8},(_,i)=>{
  const t=(2*i+1)*Math.PI/8;
  return [cx+r*Math.cos(t),cy+r*Math.sin(t)];
});
const roofBoot=rect(-22.49,-.30,-15.89,6.72);
const spireShoulder=oct(-19.13,3.08,2.55);
const spireSkirt=hull([
  ...ring3(rect(-22.19,.02,-16.13,6.39),z(45.46)),...ring3(roofBoot,z(46.45)),
  ...ring3(spireShoulder,z(50.72)),
]);
const spirePoint=[-19.07,3.13,z(67.52)];
const spire=hull([...ring3(spireShoulder,z(50.69)),spirePoint]);
const stairOutline=[
  [-20.31,-.27],[-20.31,-1.55],[-19.74,-2.12],[-18.65,-2.12],
  [-18.03,-1.55],[-18.04,.23],[-19.85,.24],
];
const stair=prism(stairOutline,base,z(32.83));
const stairRoof=hull([...ring3(stairOutline,z(32.78)),[-19.16,-.81,z(36.16)]]);
const nwOutline=[
  [-22.50,8.57],[-22.11,6.37],[-20.16,6.31],[-18.55,7.17],[-18.57,10.16],
  [-20.67,10.55],[-21.08,10.38],[-22.40,9.02],
];
const nwChapel=roofed(nwOutline,[
  [-.284,-1.51,35.51],[1.272,-1.105,64.155],[1.69,.45,60.288],[1.427,.013,57.171],
]);
const lanternCentre=[9.27,3.00];
const lantern=prism(oct(...lanternCentre,.91),z(34.85),z(41.55));
const flècheSkirt=hull([...ring3(oct(...lanternCentre,.89),z(41.35)),...ring3(oct(...lanternCentre,.65),z(43.20))]);
const flèchePoint=[9.31,3.03,z(51.34)];
const flèche=hull([...ring3(oct(...lanternCentre,.645),z(43.18)),flèchePoint]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const naveSouth=x=>face(x,-3.966,0,-1);
const naveNorth=x=>face(x,10.37,0,1);
const faceSouth=x=>face(x,-8.46,0,-1);
const faceNorth=x=>face(x,14.84,0,1);
const towerWest=face(-22.38,3.18,-1,0);
const towerEast=face(-15.98,3.18,1,0);

function buttress(at,w,d,top) {
  const row=(distance,level,inset=0)=>{
    const a=w/2-inset;
    return ring3([at(-a,-.25),at(a,-.25),at(a,distance),at(-a,distance)],z(level));
  };
  return hull([...row(d,groundNap+base),...row(d,23.52),...row(d-.14,23.93)])
    .add(hull([...row(d-.15,23.80,.015),...row(d-.15,top-.69,.015),...row(.04,top,.09)]));
}
const buttresses=[];
for(const [x,h,d] of [[-16.04,28.59,1.20],[-10.50,28.31,.96]]) {
  buttresses.push(buttress(naveSouth(x),.90,d,h),buttress(naveNorth(x),.91,d,h));
}
for(const [x,d,h] of [[-5.73,.80,29.3],[-.68,.63,29.35],[4.37,.64,28.99]]) {
  buttresses.push(buttress(faceSouth(x),.91,d,h),buttress(faceNorth(x),.91,d,h));
}
buttresses.push(
  buttress(face(14.20,10.23,0,1),.93,1.17,29.45),
  buttress(face(18.01,8.91,.73,.68),.92,.94,29.44),
  buttress(face(21.54,5.16,.85,.53),.95,.92,29.57),
  buttress(face(21.60,.92,.89,-.46),.93,.89,28.73),
);
function band(at,w,h,d) {
  const row=(offset,level)=>ring3([at(-w/2,offset),at(w/2,offset)],z(level));
  return hull([...row(-.19,h-.47),...row(d,h),...row(d,h+.10),...row(-.19,h+.22)]);
}
const bands=[band(towerWest,6.43,35.35,.20),band(towerWest,6.43,23.86,.20)];
function clock(at,grade) {
  const ring=(depth,rise)=>Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    const dy=.78*Math.sin(a);
    return [...at(.78*Math.cos(a),depth-grade*dy),z(48.55+dy+rise)];
  });
  return hull([...ring(-.32,-.17),...ring(.11,.49)]);
}
const clocks=[
  clock(face(-22.13,3.15,-1,0),.186),
  clock(face(-19.13,.14,0,-1),.260),
  clock(face(-19.13,6.20,0,1),.230),
];

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const ridge=type==='pointed'?[
    [width/2,shoulder],[.36*width,shoulder+.42*(crown-shoulder)],
    [.19*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.19*width,shoulder+.76*(crown-shoulder)],[-.36*width,shoulder+.42*(crown-shoulder)],
    [-width/2,shoulder],
  ]:Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...ridge];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.63),...row(.39,.60)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.55),...row(.37,.56)]);
}

const holes=[];
for(const x of [-18.20,-13.21,-8.26]) {
  holes.push(arch(naveSouth(x),1.85,23.92,27.32,29.38,.54),
    arch(naveNorth(x),1.84,24.18,27.32,29.32,.53));
}
for(const x of [-3.21,1.90]) {
  for(const at of [faceSouth(x),faceNorth(x)]) {
    holes.push(arch(at,2.15,23.89,28.31,30.04,.56));
  }
}
for(const [i,t] of [[4,.43],[6,.45],[8,.43]]) {
  holes.push(arch(edgeAt(choirOutline[i],choirOutline[i+1],t),
    i===4?1.38:1.55,24.25,28.26,30.31,.49));
}
for(const x of [-.70,3.38,7.14,10.70]) {
  holes.push(pane(face(x,-24.60,0,-1),1.19,21.65,23.54,.35));
}
for(const x of [-3.28,13.53]) {
  const nx=x<0?-1:1;
  for(const y of [-21.89,-17.35]) holes.push(pane(face(x,y,nx,0),1.25,21.61,23.54,.33));
}
holes.push(arch(towerWest,1.93,26.05,31.42,34.45,.64),
  arch(towerWest,1.62,20.78,22.58,23.56,.64,'rounded'),
  arch(face(-19.33,-2.12,0,-1),.57,24.31,30.42,31.76,.36));
for(const [i,at] of [towerWest,face(-19.25,-.2,0,-1),towerEast,face(-19.25,6.61,0,1)].entries()) {
  for(const u of [-1.34,1.34]) {
    const archFace=shift(at,u);
    holes.push(arch(archFace,1.55,39.12,44.01,45.48,.46),
      arch(archFace,.94,39.54,43.28,44.61,.71));
    if(i!==2) holes.push(arch(archFace,1.36,35.60,38.17,39.04,.39));
  }
}
for(const [x,y,nx,ny] of [
  [9.27,2.16,0,-1],[9.27,3.84,0,1],[8.43,3.00,-1,0],[10.11,3.00,1,0],
]) {
  holes.push(arch(face(x,y,nx,ny),.62,39.48,40.52,41.28,.32,'rounded'));
}

const church=union([
  nave,crossing,roofJunction,choir,northChapel,southChapel,eastLink,northernPorch,northAisle,
  southernLink,annex,sacristy,chimney,tower,spireSkirt,spire,stair,stairRoof,nwChapel,
  lantern,flècheSkirt,flèche,...buttresses,...bands,...clocks,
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
    name:'Plechelmuskerk (Deurningen)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-24,-2],[-24,2],[-24,6],[-23.8,10.3],[-21,12.0],
      [-18,12.7],[-13,12.8],[-8,13.2],[-6,16.3],[-1,16.6],[4,16.6],[7,15.2],
      [10.5,13.2],[15.2,12.5],[19.2,10.6],[22.7,7.3],[23.6,4],[23.6,.4],[23,-3.8],
      [19.9,-6.3],[18.4,-10.7],[15.1,-11.8],[14.9,-17],[14.9,-22.3],[12,-25.9],
      [6,-26.0],[-.2,-26.0],[-4.8,-25.7],[-5.0,-20],[-4.7,-15],[-3.5,-11],
      [-7.3,-9.4],[-8.3,-5.6],[-13.2,-5.6],[-18,-5.5],[-21.6,-4.0]],
    replacesBuildings:['NL.IMBAG.Pand.1774100000241600'],
  },
  title:'Plechelmuskerk in Deurningen',
});
