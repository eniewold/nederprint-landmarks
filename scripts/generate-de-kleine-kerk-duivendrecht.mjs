import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='de-kleine-kerk-duivendrecht';
const origin=[124560,482604];
const angle=-2.6*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.41;
const base=-.55;
const z=nap=>nap-groundNap;
const outline=[
  [4.87,5.62],[4.86,6.08],[4.26,6.09],[4.27,5.58],[.85,5.59],[.85,6.12],
  [.20,6.13],[.21,5.54],[-3.31,5.55],[-3.32,6.08],[-3.87,6.08],[-3.87,5.56],
  [-8.04,5.83],[-7.68,2.16],[-10.24,2.39],[-9.99,-1.16],[-10.31,-1.16],
  [-10.31,-1.84],[-7.79,-1.56],[-8.12,-5.33],[-7.44,-4.98],[-4.02,-4.99],
  [-4.02,-5.51],[-3.38,-5.51],[-3.39,-4.99],[.01,-5.01],[.01,-5.54],
  [.61,-5.54],[.60,-5.06],[4.21,-5.08],[4.22,-5.56],[4.79,-5.56],[4.79,-5.02],
  [13.91,-5.28],[13.75,7.92],[8.31,7.86],[8.34,5.66],
];
const envelope=prism(outline,base,16.7);
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },envelope.intersect(box(x0,y0,base-.12,x1,y1,16.5)));
}
const hall=roof([-8.2,-5.62,9.06,5.68],[[.001,1.318,12.139],[.003,-1.314,12.815]]);
const porch=roof([-10.33,-1.85,-7.75,2.44],[[.041,1.337,7.251],[.023,-1.278,7.703]]);
const annex=roof([8.30,-5.41,13.93,7.94],[[-.021,.001,2.314]]);
const northBay=roof([8.14,5.58,9.14,7.90],[[0,0,2.13]]);
const buttresses=[-3.63,.43,4.52].flatMap(x=>[
  hull([...ring3(rect(x-.28,5.25,x+.28,6.12),base),
    ...ring3(rect(x-.28,5.25,x+.28,6.12),z(4.12)),
    ...ring3(rect(x-.28,5.23,x+.28,5.59),z(5.77))]),
  hull([...ring3(rect(x-.25,-5.55,x+.25,-4.73),base),
    ...ring3(rect(x-.25,-5.55,x+.25,-4.73),z(4.16)),
    ...ring3(rect(x-.25,-5.14,x+.25,-4.73),z(5.77))]),
]);
const frontPiers=[
  box(-8.20,5.17,base,-7.40,6.02,z(6.72)),
  box(-8.22,-5.41,base,-7.42,-4.58,z(6.62)),
];
const bellBase=box(-7.35,-.28,z(11.25),-6.02,.76,z(13.13));
const bellRoof=hull([
  ...ring3(rect(-7.31,-.27,-6.04,.76),z(12.88)),
  ...ring3(rect(-7.61,-.53,-5.75,1.02),z(13.25)),[-6.68,.22,z(14.03)],
]);

function window(width,sill,head,depth,project) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,head],[-w,head]];
  const face=(d,drop)=>profile.map(([u,lev])=>[...project(u,d),z(lev===sill?lev:lev-drop)]);
  return hull([...face(.66,-.81),...face(-depth,depth+.19)]);
}
const west=(x,y)=>(u,d)=>[x-d,y+u];
const side=(y,x,sign)=>(u,d)=>[x+u,y+sign*d];
const portal=[
  window(1.63,-1.15,2.33,.36,west(-10.23,.27)),
  window(1.23,1.72,2.95,.28,west(-8.0,3.98)),
  window(1.22,1.72,2.95,.28,west(-8.0,-3.84)),
];
const lateral=[-5.67,-1.59,2.54,6.43].flatMap(x=>[
  window(1.51,.59,4.82,.31,side(5.56,x,1)),
  window(1.51,.59,4.78,.30,side(-5.04,x,-1)),
]);
const diamondOutline=[[-.60,9.64],[0,9.04],[.60,9.64],[0,10.24]];
const diamond=hull([
  ...diamondOutline.map(([y,lev])=>[-8.72,y+.24,z(lev+.92)]),
  ...diamondOutline.map(([y,lev])=>[-7.66,y+.24,z(lev-.28)]),
]);
const bellNiche=window(.64,12.30,13.04,.21,west(-7.35,.24));
const church=union([
  hall,porch,annex,northBay,...buttresses,...frontPiers,bellBase,bellRoof,
]).subtract(union([...portal,...lateral,diamond,bellNiche]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten kerkgebouw zonder onbedoelde openingen');
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'De Kleine Kerk (Duivendrecht)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-12,-2],[-12,2],[-8,8],[-4,8],[1,8],[6,8],[10,9],[15,5],
      [15,-3],[10,-7],[6,-7],[1,-7],[-4,-7],[-9,-7]],
    replacesBuildings:['NL.IMBAG.Pand.0437100000004199'],
    description:'Bakstenen zaalkerk met ruitvenster, inspringende zijvensters, steunberen en dakruiter boven het westelijke puntportaal.',
    realWorld:{naveRidgeMetresAboveNap:12.50,turretMetresAboveNap:14.03,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0437100000004199',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://kerkenco.nl/wp-content/uploads/2022/02/Kerkenvisie-2022.pdf#page=13',
      'https://stichting-oud-duivendrecht.nl/2023/06/gemeentelijk-monument-de-kleine-kerk/',
      'https://www.historischamstelland.nl/ontdekken/monumenten-ouder-amstel/kerken-en-begraafplaatsen/de-kleine-kerk',
    ],
  },
});
