import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De hoofdvorm volgt BAG en 3DBAG; foto’s geven de profielen van de westgevel en de dakruiter.
// De niveaus van nok en spits zijn gecontroleerd in het AHN.
const slug='hervormde-kerk-oudendijk';
const origin=[126554,512676];
const angle=2.2955*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.689;
const base=-.67;
const z=nap=>nap-groundNap;
const outline=[
  [-13.12,-5.18],[-12.81,-5.18],[-5.21,-5.2],[-.50,-5.18],[6.56,-5.15],[7.18,-5.05],
  [10.08,-4.18],[10.56,-3.88],[12.05,-1.96],[12.30,-1.27],[12.32,1.33],[12.19,1.96],
  [10.64,4.15],[10.36,4.80],[7.44,5.74],[6.92,5.80],[3.29,5.56],[-.42,5.47],[-4.55,5.40],
  [-8.44,5.45],[-12.66,5.57],[-13.13,5.49],[-13.11,1.67],[-13.40,1.71],[-13.54,-1.42],[-13.15,-1.45],
];
const roofPlanes=[
  [-.0512,1.4103,14.6298],[.0358,-1.4453,15.3542],[-1.021,-1.0476,22.1945],
  [-.3456,1.2516,16.034],[-1.2915,.4303,23.1264],[-1.475,.01,26.03],
];
const nave=roofPlanes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(outline,base,z(20)));

function face([x,y],nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));
const wallRing=(project,half,back,front)=>[project(-half,back),project(half,back),project(half,front),project(-half,front)];
function pier(point,[nx,ny],width,reach,knee,top) {
  const project=face(point,nx,ny);
  const plinth=wallRing(project,width/2,-.33,reach);
  const shoulder=wallRing(project,width/2,-.33,.18);
  return loft([[plinth,groundNap+base],[plinth,knee],[shoulder,top]]);
}

const buttresses=[
  ...[-8.72,-4.91,-.86,3.12,6.96].map(x=>pier([x,-5.18],[0,-1],.86,.68,5.55,6.47)),
  ...[[-8.50,5.44],[-4.54,5.42],[-.65,5.47],[3.21,5.57],[7.11,5.77]].map(p=>pier(p,[0,1],.86,.72,5.56,6.43)),
  pier([-13.03,-5.15],[-.71,-.70],.93,.75,5.47,6.42),
  pier([-13.10,5.48],[-.73,.68],.92,.68,5.38,6.28),
  pier([10.25,-4.05],[.45,-.89],.90,.69,5.41,6.39),
  pier([12.18,-1.65],[.85,-.54],.86,.69,5.42,6.45),
  pier([12.25,1.59],[.83,.56],.86,.70,5.46,6.36),
  pier([10.49,4.55],[.43,.90],.86,.68,5.50,6.44),
];

const rectangle=(left,bottom,right,top)=>[[left,bottom],[right,bottom],[right,top],[left,top]];
const westFace=face([-13.22,.13],-1,0);
const entrance=loft([
  [wallRing(westFace,1.62,-.54,.33),groundNap+base],
  [wallRing(westFace,1.62,-.54,.30),9.70],
  [wallRing(westFace,1.14,-.54,.21),12.65],
  [wallRing(westFace,.64,-.51,.19),14.40],
]);
const towerBody=loft([
  [rectangle(-13.17,-1.48,-10.26,1.45),groundNap+base],
  [rectangle(-13.31,-1.90,-10.26,1.21),13.40],
  [rectangle(-13.44,-2.14,-10.25,1.16),19.63],
]);
const towerCap=loft([
  [rectangle(-13.43,-2.13,-10.27,1.14),19.42],
  [rectangle(-13.65,-2.34,-10.05,1.34),19.72],
  [rectangle(-13.65,-2.34,-10.05,1.34),19.94],
]);
const spireCentre=[-11.83,-.63];
const oct = r => circle(spireCentre,r,8,Math.PI/8);
const roofSpire=union([
  loft([[rectangle(-13.62,-2.31,-10.08,1.31),19.88],[oct(1.47),20.80]]),
  loft([[oct(1.47),20.80],[oct(.76),23.31],[oct(.28),26.21],[[spireCentre],27.04]]),
]);
const eastClockFace=face([-10.22,-.51],1,0);
const clockGable=loft([
  [wallRing(eastClockFace,.82,-.67,.05),19.78],
  [wallRing(eastClockFace,.82,-.67,.07),20.65],
  [wallRing(eastClockFace,.48,-.77,.03),21.28],
]);
const dial=face([-10.16,-.51],1,0);
const clockRecess=hull([-.23,.33].flatMap(d=>Array.from({length:12},(_,i)=>{
  const t=i*Math.PI/6;
  return [...dial(.58*Math.cos(t),d),z(20.49+.56*Math.sin(t)+Math.max(0,Math.sin(t))*d*1.22)];
})));

function niche(project,width,sill,shoulder,head,depth=.46,outside=.48,pointed=true) {
  const w=width/2;
  const bend=pointed?.57:.84;
  const shape=[[-w,sill],[w,sill],[w,shoulder],[bend*w,head-.39*(head-shoulder)],
    [0,head],[-bend*w,head-.39*(head-shoulder)],[-w,shoulder]];
  return hull([-depth,outside].flatMap(d=>shape.map(([u,h],i)=>[
    ...project(u,d),z(h+(i>=2?1.19*d:0)),
  ])));
}

function edge([a,b]) {
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
  return face([(a[0]+b[0])/2,(a[1]+b[1])/2],dy/l,-dx/l);
}

const cuts=[clockRecess];
for (const x of [-6.83,-2.91,1.15,5.02]) {
  cuts.push(niche(face([x,-5.17],0,-1),1.69,2.52,5.55,6.63,.43));
  cuts.push(niche(face([x,5.48+(x+1)*.016],0,1),1.61,2.50,5.54,6.58,.44));
}
cuts.push(
  niche(face([-10.89,-5.17],0,-1),1.09,2.58,4.06,4.26,.36),
  niche(face([-10.87,5.51],0,1),.98,2.35,3.74,4.02,.37),
  niche(face([-13.56,.13],-1,0),1.73,-.10,2.12,3.02,.53,.42,false),
  niche(face([-13.55,.13],-1,0),1.43,3.54,7.44,7.60,.31),
  niche(face([-13.43,.13],-1,0),1.49,8.35,10.72,12.28,.32),
);
const choirFacets=[
  [[7.18,-5.05],[10.08,-4.18]],[[10.56,-3.88],[12.05,-1.96]],
  [[12.30,-1.27],[12.32,1.33]],[[12.19,1.96],[10.64,4.15]],[[10.36,4.80],[7.44,5.74]],
];
for (const facet of choirFacets) cuts.push(niche(edge(facet),1.68,2.51,5.38,6.62,.26));
cuts.push(niche(edge(choirFacets[0]),1.26,-.32,1.62,2.36,.40,.48,false));
cuts.push(niche(edge(choirFacets[3]),1.15,-.36,1.62,2.30,.40,.48,false));
cuts.push(niche(edge(choirFacets[2]),1.01,2.89,4.23,4.42,.42));
for (const [x,y,nx,ny] of [
  [-13.41,-.49,-1,0],[-10.25,-.49,1,0],[-11.83,-2.04,0,-1],[-11.83,1.17,0,1],
]) {
  for (const shift of [-.70,.70]) {
    const recess=face([x-ny*shift,y+nx*shift],nx,ny);
    cuts.push(niche(recess,.93,16.19,ny===-1?17.95:18.25,ny===-1?18.40:18.77,ny===-1?.20:.49,.54,false));
  }
}

const silhouette=union([nave,...buttresses,entrance,towerBody,towerCap,roofSpire,clockGable]);
const landmark=silhouette.subtract(union(cuts));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Hervormde kerk (Oudendijk)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints:[[-14.6,-4],[-14.5,0],[-14.5,3],[-13,7.1],[-10,7.2],[-6,7.2],[-2,7.2],[2,7.35],
      [6,7.35],[9,6.75],[12,5.7],[13.8,3],[14,0],[13.7,-3],[11.3,-5.9],[8,-6.7],[4,-6.7],
      [0,-6.7],[-4,-6.7],[-8,-6.7],[-12,-6.7]],
    replacesBuildings:['NL.IMBAG.Pand.1598100000001230'],
    description:'Gotiserende zaalkerk met vijfzijdig koor, steunberen, een gelede westgevel en een houten dakruiter met wijzergevel.',
    realWorld:{
      nationalMonuments:[38771,38772], construction:'1648–1649', bagFootprintM2:266.88,
      groundNapM:groundNap, churchRoofRidgeNapM:15.04, roofTurretTipNapM:27.04, ahnHighestTurretReturnNapM:29.086,
    },
    sources:[
      'https://www.monumenten.nl/monument/38771',
      'https://www.monumenten.nl/monument/38772',
      'https://kerkoudendijk.nl/historie-kerk-oudendijk/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Oudendijk,_Koggenland)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000001230',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
