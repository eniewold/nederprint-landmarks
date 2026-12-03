// Hofkerk in Goor. De westtoren met ingesnoerde spits, het lange schip,
// de noordarm, het rechte koor en beide nevenruimten volgen BAG, 3DBAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hofkerk-goor';
const origin=[236520.2,472249.1];
const angle=-15.43*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=13.18;
const base=-1.05;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const normal=Math.hypot(a,b,1);
    return solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  },prism(outline,base,40));
}

const southRoof=[.020,1.432,31.010];
const eastHip=[-1.548,.022,50.681];
const eastArmRoof=[-1.212,.005,36.097];
const nave=roofed([
  [-10.40,-6.67],[6.36,-6.694],[6.36,6.775],[-9.722,6.78],[-10.40,6.79],
],[southRoof,[-.019,-1.435,31.079],eastArmRoof]);
const choir=roofed([
  [5.66,-6.684],[15.09,-6.70],[18.17,-6.85],[19.18,-6.85],
  [19.19,4.09],[5.66,4.12],
],[southRoof,[-.032,-1.447,27.655],eastHip]);
const transept=roofed([
  [-.52,2.52],[12.487,2.52],[12.49,9.832],[9.65,12.827],
  [2.42,12.835],[-.50,10.12],
],[[1.201,-.044,22.447],eastArmRoof,[.723,-.787,29.847],
  [-.777,-.758,38.406],[-.004,-1.245,37.254]]);
// De westhoek sluit aan op de latere entree van De Klokkenkamp.
const southChapel=roofed([
  [-16.932,-8.284],[-10.74,-9.229],[-9.965,-9.242],[-9.97,-3.65],[-16.933,-3.64],
],[[.016,.659,24.379]]);
const weldamChapel=roofed([
  [-16.918,3.83],[-9.733,3.82],[-9.711,8.231],[-16.913,8.246],
],[[-.009,-1.234,27.847]]);

const towerFoot=[
  [-16.930,-3.915],[-9.734,-3.819],[-9.724,3.942],[-16.920,3.980],
];
const tower=prism(towerFoot,base,z(39.19));
const octagon=(x,y,radiusX,radiusY)=>Array.from({length:8},(_,i)=>{
  const azimuth=(i+.5)*Math.PI/4;
  return [x+radiusX*Math.cos(azimuth),y+radiusY*Math.sin(azimuth)];
});
const neck=octagon(-13.08,.22,2.69,2.62);
const skirt=hull([...ring3(towerFoot,z(38.92)),...ring3(neck,z(42.97))]);
const spirePoint=[-13.11,-.39,z(56.75)];
const spire=hull([...ring3(neck,z(42.85)),spirePoint]);
const portals=[
  roofed([[18.92,-2.62],[21.146,-2.62],[21.146,-.071],[18.92,-.071]],
    [[-.020,.030,17.714]]),
  roofed([[19.08,-2.52],[21.08,-2.52],[21.08,-.18],[19.08,-.18]],
    [[-.10,.72,20.80],[-.10,-.72,18.86]]),
];
for(const y of [-2.36,-.33]) {
  const pillar=rect(20.37,y-.255,21.13,y+.255);
  portals.push(prism(pillar,z(15.96),z(18.14)),
    hull([...ring3(pillar,z(17.99)),[20.77,y,z(19.52)]]));
}

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const south=x=>face(x,-6.678,0,-1);
const north=x=>face(x,6.775,0,1);
const west=face(-16.929,.032,-1,0);
const lowerTowerSides=[west,face(-13.33,-3.87,0,-1),face(-13.32,3.96,0,1)];
const upperTowerSides=[...lowerTowerSides,face(-9.730,.05,1,0)];
const eastPortal=face(21.148,-1.345,1,0);

function buttress(at,width,reach,top) {
  const row=(d,h)=>ring3([at(-width/2,-.25),at(width/2,-.25),at(width/2,d),at(-width/2,d)],z(h));
  return hull([...row(reach,groundNap+base),...row(reach,top-1.35),...row(.04,top)]);
}

function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.39),...row(projection,height),
    ...row(projection,height+.09),...row(-.18,height+.23)]);
}

function arch(at,width,sill,shoulder,crown,depth) {
  const profile=[
    [-width/2,sill],[width/2,sill],[width/2,shoulder],
    [.34*width,shoulder+.44*(crown-shoulder)],[.15*width,shoulder+.76*(crown-shoulder)],
    [0,crown],[-.15*width,shoulder+.76*(crown-shoulder)],
    [-.34*width,shoulder+.44*(crown-shoulder)],[-width/2,shoulder],
  ];
  const row=(d,rise)=>profile.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.54),...row(.36,.60)]);
}

function clockPlaque(at) {
  const row=(depth,radius,rise)=>Array.from({length:16},(_,i)=>{
    const azimuth=i*Math.PI/8;
    const h=radius*Math.sin(azimuth);
    return [...at(radius*Math.cos(azimuth),depth-.50*h),z(40.48+h+rise)];
  });
  return hull([...row(-.48,1.01,-.46),...row(.09,.89,0)]);
}
const clocks=[
  clockPlaque(face(-16.10,.04,-1,0)),
  clockPlaque(face(-10.47,.05,1,0)),
  clockPlaque(face(-13.24,-3.09,0,-1)),
  clockPlaque(face(-13.24,3.44,0,1)),
];
const ornaments=[
  buttress(south(-6.38),.81,.50,19.36),buttress(south(-1.77),.74,.44,18.96),
  band(eastPortal,2.35,17.11,.12),
];
for(const [i,at] of upperTowerSides.entries()) {
  const width=i===0||i===3?7.53:6.96;
  for(const height of [31.03,34.21,38.48]) ornaments.push(band(at,width,height,.14));
}

function dormer(x,y,nap,width,nx=0,ny=-1) {
  const at=face(x,y,nx,ny);
  const a=width/2;
  const outline=[at(-a,.49),at(a,.49),at(a,-.91),at(-a,-.91)];
  const canopy=hull([...ring3(outline,z(nap+.17)),
    [...at(0,.49),z(nap+1.00)],[...at(0,-.91),z(nap+2.42)]]);
  return prism(outline,z(nap-1.08),z(nap+.19)).add(canopy);
}
const dormers=[
  dormer(-6.2,-4.18,24.97,.92),dormer(-2.2,-2.85,26.88,.98),
  dormer(1.65,-4.22,25.08,.96),dormer(9.85,-2.90,27.05,.97),
  dormer(5.85,9.1,25.98,.96,0,1),dormer(16.68,-1.2,24.83,.93,1,0),
];

const holes=[];
for(const [x,width] of [[-8.3,1.6],[-4.53,1.80],[-.04,1.80],[4.4,1.78],[9.18,1.82],[14.68,1.72]]) {
  holes.push(arch(south(x),width,14.61,18.10,20.21,.43));
}
for(const x of [-7.90,-4.16]) holes.push(arch(north(x),1.52,15.10,18.32,20.04,.43));
for(const [x,y,nx,ny] of [
  [.94,11.46,-.682,.731],[3.91,12.831,0,1],[7.95,12.831,0,1],[11.19,11.16,.725,.689],
  [12.49,7.36,1,0],[12.49,5.25,1,0],[16.18,4.095,0,1],
]) holes.push(arch(face(x,y,nx,ny),1.55,14.50,18.61,20.17,.49));

const eastWall=face(19.19,-1.34,1,0);
for(const y of [-3.61,3.53]) holes.push(arch(shift(eastWall,y),1.63,14.71,18.26,20.21,.45));
holes.push(arch(eastPortal,1.30,13.27,16.12,17.04,.44),
  arch(west,1.65,13.24,15.82,17.01,.60),
  arch(face(-16.92,6.05,-1,0),1.21,14.57,16.49,17.47,.39),
  arch(face(-16.93,-6.35,-1,0),1.15,14.68,16.40,17.31,.38));
for(const [i,at] of upperTowerSides.entries()) {
  holes.push(arch(at,1.70,35.04,37.13,38.04,.66),arch(at,1.90,31.76,33.11,33.88,.43));
  if(i<3) holes.push(arch(at,1.93,24.72,28.59,30.42,.50));
}

const church=union([
  nave,choir,transept,southChapel,weldamChapel,tower,skirt,spire,...portals,
  ...dormers,...ornaments,...clocks,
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
    name:'Hofkerk (Goor)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:56.01,
    groundSamplePoints:[[-19.0,-7.7],[-19.0,-3.8],[-19.0,-.4],[-19.0,3.0],[-18.7,7.5],
      [-16.2,9.8],[-12.6,9.8],[-8.6,8.4],[-5.7,8.6],[-2.8,11.9],[1.5,14.3],
      [5.0,14.4],[8.6,14.45],[12.0,13.1],[14.1,10.0],[14.15,6.9],[18.2,5.6],
      [21.75,4.7],[22.8,.0],[21.4,-5.7],[17.7,-8.55],[13.2,-8.65],[8.8,-8.5],
      [4.1,-8.4],[-.6,-8.65],[-4.6,-8.65]],
    replacesBuildings:['NL.IMBAG.Pand.1735100000038497'],
  },
  title:'Hofkerk in Goor',
});
