import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='evangelisch-lutherse-kerk-haarlem';
const origin=[103538,488710];
const angle=-27.9*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.08;
const base=-.52;
const z=nap=>nap-groundNap;
const outline=[
  [9.83,6.20],[9.60,7.38],[-8.93,7.52],[-9.81,-5.23],[-9.17,-5.26],[-9.36,-7.75],
  [9.48,-7.10],[9.81,-5.91],[10.89,-5.87],[10.83,-3.62],[9.43,-3.23],[9.56,-1.52],
  [13.25,-1.59],[13.30,-.88],[12.90,-.84],[13.25,1.60],[9.27,1.71],[9.27,3.88],
  [10.83,3.82],[10.86,4.39],[10.80,6.24],
];
const footprint=prism(outline,base,24);
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,24)));
}
const hall=roof([-9.91,-8.0,9.34,7.62],[[.004,.002,13.483],[-.01,-1.461,18.375],[-.04,1.487,19.28]]);
const facade=roof([8.91,-7.20,9.86,7.47],[[.01,1.18,16.02],[-.01,-1.20,16.55]]);
const sideEntrances=[
  roof([9.34,-5.99,10.96,-3.34],[[0,1.07,9.55],[0,-1.07,-.24]]),
  roof([9.15,3.72,10.99,6.31],[[0,1.06,5.13],[0,-1.05,15.77]]),
];
const towerFoot=roof([9.11,-1.64,13.42,1.76],[[0,0,16.97]]);
const shoulderCenter=[11.64,.07];
const ring=(hx,hy,level)=>ring3(rect(shoulderCenter[0]-hx,shoulderCenter[1]-hy,
  shoulderCenter[0]+hx,shoulderCenter[1]+hy),z(level));
const cornice=hull([...ring(1.17,1.20,16.12),...ring(1.86,1.83,16.96),...ring(1.74,1.76,17.13)]);
const spire=hull([...ring(1.74,1.75,17.10),[11.78,.10,z(22.54)]]);
const frontPilasters=[-6.57,-3.43,3.52,6.59].map(y=>{
  const high=Math.abs(y)>6?10.16:13.33;
  return hull([...ring3(rect(8.99,y-.23,9.88,y+.23),base),
    ...ring3(rect(9.03,y-.25,9.96,y+.25),z(high-.4)),...ring3(rect(9.19,y-.11,9.63,y+.11),z(high))]);
});
const frontCanopy=hull([
  ...ring3(rect(12.49,-1.12,12.85,1.15),z(3.39)),
  [13.37,-1.13,z(3.96)],[13.37,1.15,z(3.96)],
  [13.02,.04,z(6.32)],[13.37,.04,z(6.04)],
]);

function cut(width,sill,head,rise,depth,project) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face=(d,drop)=>outline.map(([u,lev])=>[...project(u,d),z(lev===sill?lev:lev-drop)]);
  return hull([...face(.66,-.83),...face(-depth,depth+.19)]);
}
const front=(x,y)=>(u,d)=>[x+d,y+u];
const side=(y,x,sign)=>(u,d)=>[x+u,y+sign*d];
const portal=[
  cut(1.69,1.26,4.14,.91,.46,front(13.23,.07)),
  cut(1.14,5.05,11.44,.68,.39,front(13.20,.04)),
  cut(.93,11.99,12.91,.46,.30,front(13.20,.04)),
  ...[-4.67,4.96].map(y=>cut(1.16,1.22,4.12,.60,.37,front(10.82,y))),
];
const facadeWindows=[-5.73,-2.61,2.60,5.76].map(y=>cut(1.13,4.73,9.57,.67,.40,front(9.65,y)));
const naveWindows=[-6.29,-3.02,.52,3.74,6.78].flatMap(x=>[
  cut(1.18,3.57,7.93,.72,.36,side(7.43,x,1)),
  cut(1.19,3.56,8.29,.71,.37,side(-7.38,x,-1)),
]);
const louvres=[-.73,.07,.87].flatMap(y=>[
  cut(.36,14.4,16.16,.22,.21,front(13.20,y)),
  cut(.35,14.4,16.18,.22,.21,side(1.62,11.58+y,1)),
  cut(.35,14.4,16.18,.22,.21,side(-1.54,11.58+y,-1)),
]);
const dormer=hull([
  ...ring3(rect(12.65,-.39,12.98,.49),z(18.14)),
  [12.41,.03,z(19.22)],[12.83,.03,z(19.10)],
]);
const church=union([
  prism(outline,base,z(3.05)),hall,facade,...sideEntrances,towerFoot,cornice,spire,...frontPilasters,frontCanopy,dormer,
]).subtract(union([...portal,...facadeWindows,...naveWindows,...louvres]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),parts:church.decompose().map(x=>[x.volume(),x.genus(),x.boundingBox()]),genus:church.genus()}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Evangelisch-Lutherse Kerk (Haarlem)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11,-6],[-11,3],[-7,-9],[-3,-9],[2,-9],[6,-9],[11,-8],
      [15,-3],[15,1],[13,5],[9,9],[3,9],[-3,9],[-8,9]],
    replacesBuildings:['NL.IMBAG.Pand.0392100000037311'],
    description:'Zeventiende-eeuwse zaalkerk met afgeplatte kap en een neogotisch front met drie portalen en hoge vierkante geveltoren.',
    realWorld:{naveRidgeMetresAboveNap:13.53,towerShoulderMetresAboveNap:17.1,spireMetresAboveNap:22.54,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000037311',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://luthersekerkhaarlem.nl/gebouw/kerkgebouw/',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/19834',
      'https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk,_Haarlem',
    ],
  },
});
