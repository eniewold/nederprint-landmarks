import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-grootschermer';
const origin=[118660,510686];
const angle=-2.95*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.46;
const base=-1.87;
const z=nap=>nap-groundNap;
const outline=[[9.43,-4.88],[9.43,5.67],[-10.72,5.66],[-10.72,-4.89]];
const navePlanes=[[.029,1.409,14.125],[-.028,-1.382,14.011]];
const hall=navePlanes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(outline,base,16.0));
const tower=box(-10.68,-2.16,z(10.03),-6.82,1.96,z(20.37));
const c=[-8.76,-.10];
function towerRing(hx,hy,level) {
  return ring3(rect(c[0]-hx,c[1]-hy,c[0]+hx,c[1]+hy),z(level));
}
const division=hull([...towerRing(1.87,2.01,16.70),...towerRing(2.03,2.15,16.92),...towerRing(1.98,2.08,17.13)]);
const cornice=hull([...towerRing(1.89,2.03,19.92),...towerRing(2.21,2.28,20.38),...towerRing(2.19,2.25,20.76)]);
const spire=hull([
  ...ring3(circle([-8.83,-.13],1.45,8,Math.PI/8),z(20.57)),
  ...ring3(circle([-8.86,-.13],1.24,8,Math.PI/8),z(21.54)),
  [-8.98,-.10,z(26.87)],
]);
const buttresses=[-6.61,-2.54,1.50,5.51].flatMap(x=>[
  hull([...ring3(rect(x-.28,-5.24,x+.28,-4.75),base),
    ...ring3(rect(x-.28,-5.24,x+.28,-4.75),z(4.38)),
    ...ring3(rect(x-.28,-4.93,x+.28,-4.70),z(7.23))]),
  hull([...ring3(rect(x-.28,5.48,x+.28,5.98),base),
    ...ring3(rect(x-.28,5.48,x+.28,5.98),z(4.36)),
    ...ring3(rect(x-.28,5.430,x+.28,5.72),z(6.38))]),
]);

function niche(width,sill,head,rise,depth,project) {
  const w=width/2;
  const path=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face=(d,drop)=>path.map(([u,lev])=>[...project(u,d),z(lev===sill?lev:lev-drop)]);
  return hull([...face(.66,-.83),...face(-depth,depth+.19)]);
}
const west=(x,y)=>(u,d)=>[x-d,y+u];
const east=(x,y)=>(u,d)=>[x+d,y+u];
const side=(y,x,sign)=>(u,d)=>[x+u,y+sign*d];
const portal=[
  niche(1.43,.34,2.94,.37,.45,west(-10.72,-.06)),
  niche(1.89,3.54,10.45,.89,.41,west(-10.72,-.06)),
  niche(1.13,.37,2.71,.15,.32,side(-4.89,-.42,-1)),
];
const naveWindows=[-8.55,-4.58,-.52,3.65,7.44].flatMap(x=>[
  niche(1.77,3.17,6.99,.70,.40,side(-4.89,x,-1)),
  niche(1.68,3.18,6.32,.68,.39,side(5.67,x,1)),
]);
const louvres=[-1.07,1.07].flatMap(a=>[
  niche(.73,17.24,19.25,.25,.23,west(-10.68,-.10+a)),
  niche(.73,17.19,19.26,.25,.22,east(-6.82,-.10+a)),
  niche(.71,17.26,19.14,.24,.23,side(-2.16,-8.76+a,-1)),
  niche(.71,17.26,19.14,.24,.23,side(1.96,-8.76+a,1)),
]);
const clocks=[
  niche(1.23,18.99,20.21,.56,.20,west(-10.68,-.10)),
  niche(1.49,18.79,20.28,.65,.20,east(-6.82,-.10)),
  niche(1.08,18.99,20.15,.49,.20,side(-2.16,-8.76,-1)),
  niche(1.08,18.99,20.15,.49,.20,side(1.96,-8.76,1)),
];
const church=union([hall,tower,division,cornice,spire,...buttresses])
  .subtract(union([...portal,...naveWindows,...louvres,...clocks]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten kerkgebouw zonder onbedoelde openingen');
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Dorpskerk (Grootschermer)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-9,-7],[-5,-7],[0,-7],[5,-7],[-8,-5.75],[-4,-5.75],[1,-5.75],[-12,-3],[-12,4]],
    replacesBuildings:['NL.IMBAG.Pand.0458100000002139'],
    description:'Rechtgesloten achttiende-eeuwse zaalkerk, met gemetselde westgevel, houten toren, leien naald en vijf rondboogvensters opzij.',
    realWorld:{naveRidgeMetresAboveNap:14.07,spireMetresAboveNap:26.87,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000002139',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.dorpskerkgrootschermer.nl/historie/',
      'https://www.erfgoedalkmaar.nl/monumenten/fotogalerij-dorpskerk-grootschermer/',
      'https://www.erfgoedalkmaar.nl/monumentenkaart/dorpskerk/',
    ],
  },
});
