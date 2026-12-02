import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='protestantse-kerk-egmond-binnen';
const origin=[105748,512313];
const angle=-2.2*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.99;
const base=-.52;
const z=nap=>nap-groundNap;
const outline=[[-7.12,1.78],[-9.32,1.86],[-9.29,-.99],[-7.23,-1.03],[-7.22,-3.71],[9.35,-3.62],[9.32,4.71],[-7.09,4.86]];
const footprint=prism(outline,base,18);
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,18)));
}
const hall=roof([-7.30,-3.77,5.56,4.90],[[.003,1.275,12.458],[-.011,-1.231,13.068]]);
const annex=roof([5.29,-3.67,9.38,4.77],[[-.003,.977,9.229],[-.010,-.960,9.752]]);
const tower=box(-9.30,-1.01,base,-6.86,1.83,z(15.71));
const center=[-8.10,.42];
const ring=(hx,hy,level)=>ring3(rect(center[0]-hx,center[1]-hy,center[0]+hx,center[1]+hy),z(level));
const towerCrown=hull([...ring(1.16,1.34,15.10),...ring(1.29,1.52,15.56),...ring(1.28,1.50,15.73)]);
const needle=hull([...ring(1.25,1.47,15.66),...ring(.91,1.09,16.56),[-8.12,.41,z(19.31)]]);
function gable(p,q,r,other) {
  const edge=(depth)=>[p,q,r].map(([x,y,lev])=>[x+depth*other[0],y+depth*other[1],z(lev)]);
  return hull([...edge(0),...edge(.50)]);
}
const westGable=gable([center[0]-1.20,-.77,15.55],[center[0]-1.29,.42,16.50],[center[0]-1.20,1.62,15.55],[1,0]);
const southGable=gable([-9.27,-1.03,15.55],[center[0],-1.10,16.48],[-6.93,-1.03,15.55],[0,1]);
const northGable=gable([-9.27,1.87,15.55],[center[0],1.96,16.46],[-6.93,1.87,15.55],[0,-1]);

function niche(width,sill,head,rise,depth,project) {
  const w=width/2;
  const path=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face=(d,drop)=>path.map(([u,lev])=>[...project(u,d),z(lev===sill?lev:lev-drop)]);
  return hull([...face(.66,-.83),...face(-depth,depth+.19)]);
}
const front=y=>(u,d)=>[-9.30-d,y+u];
const side=(wall,x,sign)=>(u,d)=>[x+u,wall+sign*d];
const portal=[
  niche(1.44,3.04,5.27,.45,.37,front(.40)),
  niche(1.11,6.16,8.85,.56,.27,front(.40)),
  niche(.99,10.38,11.38,.49,.25,front(.40)),
];
const louvres=[-8.66,-7.48].flatMap(x=>[
  niche(.57,13.38,15.29,.33,.23,side(-1.01,x,-1)),
  niche(.57,13.38,15.29,.33,.23,side(1.83,x,1)),
]);
const naveWindows=[-4.95,-.94,3.15].flatMap(x=>[
  niche(1.36,4.62,7.22,.55,.31,side(-3.67,x,-1)),
  niche(1.36,4.62,7.22,.55,.31,side(4.79,x,1)),
]);
const annexWindows=[
  niche(1.42,3.97,5.59,.18,.25,(u,d)=>[9.34+d,.23+u]),
  niche(1.20,3.92,5.44,.22,.21,side(4.73,7.09,1)),
];
const church=union([hall,annex,tower,towerCrown,needle,westGable,southGable,northGable])
  .subtract(union([...portal,...louvres,...naveWindows,...annexWindows]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten kerkgebouw zonder onbedoelde openingen');
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Protestantse Kerk / Buurkerk (Egmond-Binnen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11,-2],[-11,1],[-9,6],[-4,7],[0,7],[4,7],[9,6],[11,2],[11,-3],[6,-5],[1,-5],[-5,-5]],
    replacesBuildings:['NL.IMBAG.Pand.0373100000014345'],
    description:'Negentiende-eeuwse zaalkerk met westelijke toren en ingesnoerde spits, drie rondboogvensters per lange zijde en een lagere achteraanbouw.',
    realWorld:{naveRidgeMetresAboveNap:12.81,spireMetresAboveNap:19.31,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000014345',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.abdijvanegmond.nl/homepage/over-de-abdij/buurkerk/',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/14591',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Egmond-Binnen',
    ],
  },
});
