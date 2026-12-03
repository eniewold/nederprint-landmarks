// Sint Maartenskerk aan de Kerkelaan, Zwaag. De dakvlakken zijn uit 3DBAG
// en AHN afgeleid. Steunberen, portalen en torennissen volgen de opmeting
// van Van den Berg en schuine gevelbeelden.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-maartenskerk-zwaag';
const origin = [133337,519773.6];
const angle = 6.43*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .40;
const base = -.72;
const z = nap => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,40));
}
const naveOutline = [[-13.77,-5.75],[6.88,-5.60],[6.84,5.86],[-13.93,5.72]];
const nave = roofed(naveOutline,[[ -.006,1.345,15.123],[-.006,-1.379,15.864]]);
const choirOutline = [[6.66,-4.69],[14.93,-4.72],[18.33,-2.27],[18.42,2.18],
  [18.31,2.79],[14.89,4.87],[14.07,5.00],[6.68,4.99]];
const choir = roofed(choirOutline,[
  [-.004,1.345,14.188],[.053,-1.294,13.857],[-.695,1.232,23.816],
  [-1.311,-.027,32.819],[-.509,-1.236,21.582],
]);

const towerBase = [[-19.11,2.71],[-18.98,-3.0],[-13.62,-2.93],[-13.91,2.91]];
const tx=-16.44, ty=-.13;
const inset = (outline,amount) => outline.map(([x,y])=>[
  tx+(x-tx)*amount, ty+(y-ty)*amount,
]);
const towerMiddle = inset(towerBase,.986);
const towerTop = inset(towerBase,.976);
const footing = prism(towerBase,base,z(7.10));
const middle = prism(towerMiddle,z(6.91),z(14.55));
const bellStory = prism(towerTop,z(14.39),z(22.24));
function crownBand(outline,level,reach) {
  return hull([
    ...ring3(inset(outline,.987),z(level-reach*4.9)),
    ...ring3(inset(outline,1+reach),z(level)),
    ...ring3(inset(outline,1+reach),z(level+.075)),
  ]);
}
const towerCornices = [
  crownBand(towerBase,6.90,.039),
  crownBand(towerMiddle,14.42,.046),
  crownBand(towerTop,22.17,.071),
];

const octagon = (cx,cy,across) => {
  const r=across/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,i) => [
    cx+r*Math.cos((2*i+1)*Math.PI/8), cy+r*Math.sin((2*i+1)*Math.PI/8),
  ]);
};
const spireCentre = [-16.33,-.37];
const spirePoint = [-16.53,-.37,z(36.94)];
const spire = hull([
  ...ring3(octagon(...spireCentre,4.27),z(22.16)),
  spirePoint,
]);

const face = (x,y,nx,ny) => (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
function edgeAt(p,q,t) {
  const v=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...v);
  return face(p[0]+t*v[0],p[1]+t*v[1],v[1]/l,-v[0]/l);
}
const shift=(at,offset)=>(u,d)=>at(u+offset,d);

function buttress(at,width,reach,top) {
  const course = (h,out,shorter=0) => {
    const w=width/2-shorter;
    return ring3([at(-w,-.28),at(w,-.28),at(w,out),at(-w,out)],z(h));
  };
  const lower = hull([...course(groundNap+base,reach),...course(2.58,reach),
    ...course(2.90,reach-.17)]);
  const upper = hull([...course(2.73,reach-.18,.015),...course(top-.63,reach-.18,.015),
    ...course(top+.09,.02,.08)]);
  return lower.add(upper);
}
const naveNorth=(x)=>face(x,5.81+.0067*x,-.0067,1);
const naveSouth=(x)=>face(x,-5.65+.007*x,.007,-1);
const choirNorth=(x)=>face(x,5.00,0,1);
const choirSouth=(x)=>face(x,-4.71,0,-1);
const supports=[];
for(const [x,w,d,h] of [[-13.63,.98,1.06,6.84],[-9.83,.91,.94,6.18],[-6.22,.91,.91,6.19],
  [-2.57,.96,.96,6.14],[2.04,.91,.95,6.03],[6.64,.96,.99,6.30]]) {
  supports.push(buttress(naveNorth(x),w,d,h));
}
for(const [x,w,d,h] of [[-13.27,.97,.72,6.70],[-9.53,.91,.77,6.20],[-6.02,.92,.79,6.27],
  [-2.40,.91,.88,6.22],[2.24,.93,.84,6.18],[6.96,.97,.98,6.31]]) {
  supports.push(buttress(naveSouth(x),w,d,h));
}
for(const [x,side,reach,top] of [[10.49,1,.76,6.15],[14.43,1,.74,6.42],[10.78,-1,.76,6.13],[14.78,-1,.80,6.38]]) {
  supports.push(buttress((side>0?choirNorth:choirSouth)(x),.91,reach,top));
}
supports.push(
  buttress(face(-14.02,5.55,-.695,.719),.94,1.04,6.76),
  buttress(face(18.34,-2.10,.80,-.60),.93,.96,6.77),
  buttress(face(18.32,2.72,.79,.614),.92,.88,6.74),
);

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const ridge = type==='pointed' ? [
    [width/2,shoulder],[.36*width,shoulder+.42*(crown-shoulder)],
    [.19*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.19*width,shoulder+.76*(crown-shoulder)],[-.36*width,shoulder+.42*(crown-shoulder)],
    [-width/2,shoulder],
  ] : Array.from({length:9},(_,i) => {
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...ridge];
  const section=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.64),...section(.39,.59)]);
}
function pane(at,width,sill,head,depth) {
  const shape=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const section=(d,rise)=>shape.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.52),...section(.35,.52)]);
}
function disk(at,r,height,foot,head) {
  const ring=(d)=>Array.from({length:16},(_,i) => {
    const a=i*Math.PI/8;
    return [...at(r*Math.cos(a),d),z(height+r*Math.sin(a)-Math.max(0,head-d)*.09)];
  });
  return hull([...ring(foot),...ring(head)]);
}
function lintel(at,width,level,reach) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,level-.38),...row(reach,level),
    ...row(reach,level+.10),...row(-.19,level+.21)]);
}

const cutouts=[];
const naveBays=[-11.65,-8.05,-4.40,-.16,4.47];
for(const [i,x] of naveBays.entries()) {
  const foot=i===2?3.29:2.70;
  cutouts.push(arch(naveNorth(x),i===2?1.34:1.55,foot,6.20,7.00,i===2?.37:.53));
  cutouts.push(arch(naveSouth(x),i===2?1.27:1.51,foot,5.96,6.78,i===2?.29:.48));
}
const northPortal = box(-5.13,5.70,base,-3.74,6.04,z(3.43));
cutouts.push(
  arch(face(-4.42,6.04,0,1),.98,.43,2.05,2.62,.49,'rounded'),
  arch(naveSouth(-4.40),1.20,.73,1.99,2.68,.22),
);
for(const x of [8.82,12.58]) {
  cutouts.push(arch(choirNorth(x),1.58,2.62,6.02,7.13,.53));
  cutouts.push(arch(choirSouth(x),1.52,2.69,5.89,6.90,.49));
}
for(const [i,t] of [[1,.49],[2,.45],[4,.49]]) {
  cutouts.push(arch(edgeAt(choirOutline[i],choirOutline[(i+1)%choirOutline.length],t),
    i===2?1.47:1.32,2.65,5.97,7.10,i===1?.28:.49));
}

const towerWest = edgeAt(towerBase[0],towerBase[1],.5);
cutouts.push(
  arch(towerWest,2.13,.42,3.80,5.03,.30),
  arch(towerWest,1.13,.42,2.40,2.62,.59,'rounded'),
  arch(towerWest,1.14,3.06,3.52,4.16,.52,'rounded'),
);
const clocks=[];
for(const i of [0,1,2,3]) {
  if(i!==2) {
    const mid=edgeAt(towerMiddle[i],towerMiddle[(i+1)%4],.5);
    for(const u of [-1.27,0,1.27]) cutouts.push(pane(shift(mid,u),.69,8.52,13.47,.38));
  }
  const upper=edgeAt(towerTop[i],towerTop[(i+1)%4],.5);
  cutouts.push(arch(upper,3.18,15.02,19.65,20.80,.36,'rounded'));
  for(const u of [-.70,.70]) cutouts.push(arch(shift(upper,u),.84,16.00,19.11,19.94,.76,'rounded'));
  if(i===0 || i===1) clocks.push(disk(upper,.66,21.05,-.21,.12));
}
const church = union([nave,choir,footing,middle,bellStory,spire,...towerCornices,
  ...supports,northPortal,...clocks,lintel(towerWest,1.40,2.64,.13)]).subtract(union(cutouts));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes:[['building:kerk',church]],
  catalog:{
    name:'Sint Maartenskerk (Zwaag)', origin, xAxis, groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-20.6,0],[-19.8,4.4],[-16.4,4.5],[-13,7.7],[-10,7.7],
      [-7,7.6],[-4,7.8],[-1,7.7],[2.5,7.8],[5.3,7.8],[8,6.3],[11,6.8],[14,6.8],
      [17,5.9],[19.9,3.4],[19.7,.2],[19.9,-2.8],[16.4,-5.4],[12,-6.0],[8,-6.8],
      [4,-7.2],[0,-7.1],[-4,-7.0],[-8,-7.0],[-12.5,-7.3],[-16.1,-4.7],[-19.3,-4.4]],
    replacesBuildings:['NL.IMBAG.Pand.0405100000526803'],
  },
  title:'Sint Maartenskerk in Zwaag',
});
