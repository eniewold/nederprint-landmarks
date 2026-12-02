// Hervormde Kerk, Hensbroek. De westtoren staat grotendeels in het schip.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-hensbroek';
const origin=[120899,519070];
const angle=-7.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.58;
const base=-.66;
const z=nap=>nap-groundNap;
const outline=[[-14.01,-5.87],[9.74,-5.79],[10.76,-5.60],[13.20,-4.50],
  [14.00,-3.91],[15.41,-1.57],[15.73,-.67],[15.71,1.94],[15.42,2.90],[14.04,4.94],
  [13.24,5.52],[10.80,6.62],[9.78,6.81],[-13.99,6.85]];
function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },prism(outline,base,z(44)));
}
const nave=roof(outline,[
  [.011,-1.453,18.754],[-.005,1.504,17.369],[-1.673,-.09,34.702],
  [-1.036,-1.214,28.988],[-1.222,1.075,29.573],
]);
const towerCore=rect(-14.18,-1.93,-9.62,2.95);
const towerFront=rect(-14.78,-1.92,-13.80,2.94);
const tower=union([prism(towerCore,base,z(22.98)),prism(towerFront,base,z(22.89))]);
const cx=-12.23,cy=.49;
const square=(hx,hy,h)=>ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(h));
const chamfered=(r,cut,h)=>ring3([
  [-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],
  [r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut],
].map(([x,y])=>[cx+x,cy+y]),z(h));

const ledge=hull([
  ...square(2.36,2.31,22.43),...square(2.71,2.63,22.96),...square(2.64,2.57,23.14),
]);
const spireFoot=hull([...square(2.62,2.53,23.07),...chamfered(1.97,.45,24.09)]);
const spire=hull([
  ...chamfered(1.99,.46,24.04),...chamfered(1.55,.37,26.06),
  ...chamfered(.83,.22,31.12),[-12.12,.39,z(36.69)],
]);

const north=[-9.72,-5.66,-1.64,2.39,6.32,10.26].map((x,i)=>[x,i===5?6.78:6.84,0,1]);
const south=[-9.75,-5.71,-1.69,2.35,6.30,10.25].map((x,i)=>[x,i===5?-5.75:-5.85,0,-1]);
const choir=[
  [13.58,5.32,.62,.785],[15.63,2.45,.95,.30],[15.64,-1.10,.95,-.31],[13.58,-4.16,.61,-.79],
];
function buttress([x,y,nx,ny]) {
  const shape=(d,w)=>[
    [x-.28*nx-w*ny,y-.28*ny+w*nx],[x+d*nx-w*ny,y+d*ny+w*nx],
    [x+d*nx+w*ny,y+d*ny-w*nx],[x-.28*nx+w*ny,y-.28*ny-w*nx],
  ];
  return hull([...ring3(shape(1.04,.49),base),...ring3(shape(.99,.48),z(2.53)),
    ...ring3(shape(.72,.45),z(5.47)),...ring3(shape(.23,.41),z(7.79))]);
}
function niche(width,sill,head,rise,depth,project) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const ring=(d,drop)=>outline.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(.52,-.65),...ring(-depth,depth+.20)]);
}
const outward=(x,y,nx,ny)=>(u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
const windows=[-11.74,-7.72,-3.70,.30,4.34,8.29].flatMap(x=>[
  niche(1.86,2.20,6.52,.88,.40,outward(x,6.83,0,1)),
  niche(1.90,2.09,6.37,.91,.39,outward(x,-5.84,0,-1)),
]);
const choirWindows=[
  [11.99,6.05,.42,.908],[14.71,3.98,.823,.568],[15.71,.66,1,0],
  [14.71,-2.72,.84,-.54],[11.98,-5.02,.41,-.911],
].map(p=>niche(1.75,2.20,6.48,.93,.35,outward(...p)));
const towerCuts=[
  niche(3.82,1.05,22.14,.90,.28,outward(-14.77,.53,-1,0)),
  niche(2.41,7.44,13.43,1.08,.40,outward(-14.77,.53,-1,0)),
  niche(2.29,1.08,4.99,1.09,.42,outward(-14.77,.53,-1,0)),
  ...[-1,1].flatMap(sign=>[-.60,.60].map(u=>
    niche(.75,18.89,21.82,.48,.43,outward(-12.15+u,sign>0?2.95:-1.93,0,sign)))),
  ...[-.65,.65].map(u=>niche(.78,18.80,21.74,.44,.49,outward(-14.78,.53+u,-1,0))),
];
const church=union([nave,tower,ledge,spireFoot,spire,...[...north,...south,...choir].map(buttress)])
  .subtract(union([...windows,...choirWindows,...towerCuts]));
const parts=church.decompose();
if (church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Hervormde Kerk (Hensbroek)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17,-1],[-17,4],[-14,-8],[-14,8],[-10,-8],[-10,9],[-6,-8],[-6,9],
      [-2,-8],[-2,9],[2,-8],[2,9],[6,-8],[6,9],[10,-8],[10,9],[14,-7],[15,7],[17,3],[17,-3]],
    replacesBuildings:['NL.IMBAG.Pand.1598100000015712'],
    description:'Eenbeukige laatgotische Hensbroeker Kerk, met rondboogvensters, vijfzijdig koor en grotendeels ingebouwde westtoren met ingesnoerde spits.',
    realWorld:{construction:'1657–1658',groundNapM:groundNap,naveRidgeNapM:18.1,towerTopNapM:36.69,bagFootprintM2:379.40},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31216',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31217',
      'https://hensbroekerkerk.nl/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Hensbroek',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000015712',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
