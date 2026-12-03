// Sint-Pancratiusbasiliek in Tubbergen. De middeleeuwse toren staat
// tegen de neogotische kerk met afzonderlijke zijbeukkappen en een
// driezijdig koor. Dakvlakken zijn uit BAG, LoD2.2 en AHN afgeleid.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-pancratius-basiliek-tubbergen';
const origin=[249929,492057];
const angle=.36*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=22.54;
const base=-.67;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,46));
}
const nave=roofed(rect(-14.21,-4.32,8.48,3.83),[
  [-.014,-1.691,41.267],[.013,1.686,42.155],
]);
const northAisle=roofed([
  [-12.22,3.64],[4.53,3.68],[4.49,8.62],[-2.98,8.47],[-12.02,8.40],
],[
  [.011,1.657,28.849],[-.006,-1.49,47.818],[1.319,.013,51.147],[-1.367,-.005,41.322],
]);
const southAisle=roofed([
  [-12.74,-8.51],[-11.21,-8.78],[-3.24,-8.74],[4.29,-8.82],
  [4.34,-4.14],[-12.89,-4.01],
],[
  [.01,1.562,49.103],[-.013,-1.715,27.66],[1.427,-.035,52.54],[-1.364,.065,41.394],
]);
const transeptRise=[[1.672,-.038,27.765],[-1.57,.044,54.86]];
const northArm=roofed([
  [4.37,3.50],[4.46,8.62],[5.71,10.43],[10.18,10.36],
  [10.98,11.16],[12.25,10.36],[13.17,9.37],[13.15,7.86],[12.07,3.48],
],[...transeptRise,[.400,-1.403,46.657],[-.767,-1.125,54.666]]);
const southArm=roofed([
  [4.13,-8.81],[5.18,-10.52],[5.72,-10.96],[10.34,-11.03],[11.81,-10.94],
  [12.13,-8.70],[12.04,-4.25],[9.85,.30],[4.30,-.69],
],[...transeptRise,[.208,1.504,49.826],[-1.008,.942,56.212]]);
const crossing=roofed(rect(4.31,-4.41,12.10,3.83),transeptRise);
const choirOutline=[
  [7.89,-4.30],[16.27,-4.31],[19.25,-4.58],[20.73,-4.86],
  [22.78,-2.62],[22.75,1.31],[20.69,3.64],[19.68,3.70],[17.31,4.19],[8.65,3.73],
];
const choir=roofed(choirOutline,[
  [.008,1.556,42.201],[-.007,-1.563,41.243],[-1.199,.869,64.016],[-1.268,-.874,64.79],
]);
const chapelNorth=roofed([
  [10.55,3.50],[16.87,3.48],[17.29,4.19],[17.96,5.48],[17.20,7.45],
  [17.19,7.86],[16.59,8.11],[13.15,8.18],[10.59,8.10],
],[[-.020,1.539,30.532],[.004,-1.383,46.507],[-1.522,.847,57.945],[-1.395,-.772,64.988]]);
const chapelSouth=roofed([
  [10.36,-6.27],[11.74,-8.66],[13.12,-9.60],[16.44,-8.98],[16.73,-8.65],
  [18.65,-6.27],[18.37,-5.63],[18.21,-5.53],[18.85,-4.37],[11.97,-4.15],
],[[-.009,1.388,47.725],[.003,-1.583,28.885],[-1.355,.721,64.216],[-1.665,-.897,59.12]]);
const southLink=roofed([
  [10.31,-11.03],[10.79,-11.78],[16.55,-11.84],[16.60,-9.82],[16.76,-8.96],
  [21.31,-8.68],[21.36,-5.50],[20.72,-4.87],[17.88,-4.71],[14.73,-5.16],
  [11.77,-7.40],[11.57,-9.76],
],[[0,0,26.67]]);
const westChapelNorth=roofed([
  [-21.68,4.78],[-15.72,4.73],[-15.63,11.90],[-16.40,12.34],[-21.16,12.39],
  [-21.57,12.08],[-21.62,8.11],
],[[1.732,-.007,69.423],[-1.7,.003,5.02],[-.007,-1.667,52.122]]);
const westChapelSouth=roofed([
  [-21.67,-4.92],[-15.78,-4.85],[-15.78,-8.65],[-18.32,-10.05],[-21.18,-8.95],[-21.66,-8.11],
],[[1.675,.071,68.667],[-1.676,.105,6.538],[-.84,1.687,33.441],[.942,1.714,66.956]]);
const smallWestNorth=roofed([
  [-15.95,4.97],[-13.28,4.88],[-11.92,5.78],[-11.95,8.17],[-12.36,8.41],[-15.62,8.40],
],[[1.781,.158,58.702],[-1.959,.147,6.662],[.067,-2.085,49.958]]);
const smallWestSouth=roofed([
  [-16.07,-5.58],[-12.65,-5.72],[-12.45,-8.54],[-15.28,-8.49],[-16.02,-8.70],
],[[.056,.06,34.31]]);

const westJoins=[
  roofed(rect(-14.11,3.68,-11.99,5.78),[[.006,-.819,44.80]]),
  roofed(rect(-15.87,-5.95,-12.33,-4.03),[[.053,.066,34.41]]),
  roofed(rect(18.56,-5.62,21.06,-4.46),[[0,0,26.67]]),
];
const towerFoot=[
  [-23.88,-5.23],[-13.32,-5.36],[-13.24,5.30],[-23.89,5.05],
];
const towerTop=[
  [-23.72,-5.10],[-13.46,-5.20],[-13.34,5.17],[-23.73,4.93],
];
const towerCentre=[-18.66,-.08];
function oct(width) {
  const r=width/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [towerCentre[0]+r*Math.cos(a),towerCentre[1]+r*Math.sin(a)];
  });
}
function transition(lower,w0,upper,w1) {
  return hull([...ring3(oct(w0),z(lower)),...ring3(oct(w1),z(upper))]);
}
const tower=prism(towerFoot,base,z(46.04));
const towerCapping=[
  hull([...ring3(towerTop,z(45.75)),...ring3(towerFoot,z(46.12)),...ring3(oct(5.08),z(48.53))]),
  transition(48.53,5.08,49.72,3.87),
  transition(49.72,3.87,50.31,3.54),
  transition(50.31,3.54,54.73,3.36),
  transition(54.73,3.36,55.25,3.99),
  transition(55.25,3.99,56.32,2.44),
  hull([...ring3(oct(2.44),z(56.32)),[-18.75,-.13,z(61.08)]]),
];
// Driezijdig traptorentje tegen de zuidelijke stenen torengevel.
const stairFoot=[
  [-21.48,-4.81],[-20.32,-4.89],[-19.08,-5.52],[-18.70,-6.20],
  [-18.71,-7.16],[-20.09,-7.16],[-21.45,-6.36],
];
const stairTower=roofed(stairFoot,[[0,0,43.32],[-.84,1.32,32.24]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.26),at(w/2,-.26),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.10,width),
    ...row(reach*.71,top-.62,width*.91),...row(.06,top,width*.83)]);
}
const piers=[
  [-11.56,-8.60,0,-1,.95,1.48,33.73],[-3.70,-8.76,0,-1,.95,1.40,33.76],
  [-11.57,8.42,0,1,.95,1.31,33.77],[-3.43,8.50,0,1,.95,1.32,33.75],
  [5.50,-10.45,-.66,-.75,.93,1.41,33.22],[5.74,10.39,-.66,.75,.93,1.37,33.89],
  [12.99,9.06,.83,.56,.93,.95,33.94],[16.69,8.02,.66,.75,.93,.95,34.73],
  [20.68,-4.76,.74,-.67,.92,.89,33.56],[22.74,-2.48,1,-.11,.96,.98,33.70],
  [22.72,1.54,1,.11,.96,.91,33.74],[20.67,3.65,.78,.62,.94,1.15,34.02],
  [-21.59,12.11,-.68,.73,.92,.78,31.43],[-15.69,11.96,.68,.73,.91,.75,31.67],
  [-21.65,-8.23,-.76,-.65,.91,.71,31.29],[-18.69,-9.25,0,-1,.92,.87,31.78],
].map(([x,y,nx,ny,w,d,h])=>pier(face(x,y,nx,ny),w,d,h));
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.18,height-.43),...row(projection,height),...row(projection,height+.09),...row(-.18,height+.23)]);
}
const north=x=>face(x,8.46,0,1);
const south=x=>face(x,x<-.2?-8.73:-8.77,0,-1);
const west=face(-23.89,-.06,-1,0);
const southTower=face(-18.46,-5.29,0,-1);
const northTower=face(-18.50,5.15,0,1);
const bands=[
  band(north(-4.18),15.08,26.82,.21),band(south(-4.24),15.89,26.82,.21),
  band(face(-18.55,12.31,0,1),5.45,25.96,.16),band(west,9.85,45.13,.14),
];
const dormers=[
  [-7.56,-8.12,-1],[-.25,-8.11,-1],[-7.50,7.78,1],[-.43,7.71,1],
].map(([x,y,side])=>{
  const inner=y-side*1.67;
  return roofed(rect(x-.65,Math.min(inner,y),x+.65,Math.max(inner,y)),[
    [1.50,0,38.93-1.50*x],[-1.50,0,38.93+1.50*x],
  ]);
});
function arch(at,width,sill,shoulder,crown,depth) {
  const high=crown-shoulder;
  const outline=[[-width/2,sill],[width/2,sill],[width/2,shoulder],
    [.34*width,shoulder+.44*high],[.15*width,shoulder+.76*high],[0,crown],
    [-.15*width,shoulder+.76*high],[-.34*width,shoulder+.44*high],[-width/2,shoulder]];
  const ramp=(depth+.36)*.63;
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const holes=[
  arch(west,3.31,22.80,31.21,34.40,.73),
  arch(west,2.24,22.58,25.81,26.83,.43),
  arch(west,2.65,36.16,40.90,42.66,.46),
  arch(southTower,2.20,36.25,40.92,42.83,.45),
  arch(northTower,2.24,36.23,40.88,42.72,.45),
  arch(face(-19.89,12.35,0,1),1.37,25.76,29.28,30.70,.52),
  arch(face(-17.16,12.33,0,1),1.37,25.78,29.29,30.71,.51),
  arch(face(-19.64,-9.15,-.22,-.98),1.45,25.75,29.50,30.86,.52),
  arch(face(-16.88,-9.24,.32,-.95),1.34,25.70,29.38,30.78,.51),
  arch(face(-14.03,-8.51,0,-1),1.42,22.69,25.24,26.40,.51),
];
for(const x of [-9.51,-5.48,-1.67,2.01]) {
  holes.push(arch(north(x),2.02,26.81,32.27,34.09,.58),
    arch(south(x),2.01,26.86,32.19,34.02,.59));
}
for(const [x,y,nx,ny,w] of [
  [7.26,10.39,0,1,1.99],[10.46,10.65,.62,.78,1.89],
  [7.15,-10.98,0,-1,2.07],[9.96,-10.99,0,-1,1.88],
  [14.89,8.15,0,1,1.86],[16.56,-8.91,.56,-.83,1.76],
]) holes.push(arch(face(x,y,nx,ny),w,26.49,31.65,33.71,.62));
for(const [i,t,w] of [[3,.49,1.89],[4,.49,2.16],[5,.49,1.86]]) {
  holes.push(arch(edgeAt(choirOutline[i],choirOutline[i+1],t),w,26.53,32.09,33.98,.65));
}
const lanternOct=oct(3.43);
for(let i=0;i<lanternOct.length;i++) {
  holes.push(arch(edgeAt(lanternOct[i],lanternOct[(i+1)%lanternOct.length]),.97,50.94,52.74,53.83,.41));
}
const church=union([
  nave,northAisle,southAisle,northArm,southArm,crossing,choir,chapelNorth,chapelSouth,southLink,
  westChapelNorth,westChapelSouth,smallWestNorth,smallWestSouth,...westJoins,tower,...towerCapping,
  stairTower,...piers,...bands,...dormers,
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
    name:'Sint-Pancratius basiliek (Tubbergen)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:65.33,
    groundSamplePoints:[[-26.28,-4.92],[-26.29,.31],[-26.29,5.55],[-24.78,9.42],[-24.06,13.88],
      [-20.57,15.22],[-15.70,15.44],[-11.96,12.35],[-8.25,10.85],[-4.34,12.23],
      [-.41,10.92],[2.70,12.62],[7.18,14.66],[10.71,14.21],[14.30,12.49],[16.59,12.21],
      [20.07,8.39],[23.95,4.92],[25.57,2.75],[26.44,-1.18],[18.88,-14.27],[13.65,-14.21],
      [8.87,-13.41],[5.22,-14.71],[2.49,-11.20],[-1.37,-12.57],[-6.60,-12.52],[-9.17,-12.56],
      [-14.41,-12.50],[-17.61,-12.47],[-21.68,-11.34],[-24.99,-8.35]],
    replacesBuildings:['NL.IMBAG.Pand.0183100000130415'],
  },
  title:'Sint-Pancratiusbasiliek in Tubbergen',
});
