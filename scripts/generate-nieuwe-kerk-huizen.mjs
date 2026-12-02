// Nieuwe Kerk in Huizen. De hoge hallenkap, lagere dwarskappen en
// hoekgeplaatste toren zijn afzonderlijke bouwdelen.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='nieuwe-kerk-huizen';
const origin=[144622,478330];
const angle=-49.5*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=7.34;
const base=-.55;
const z=nap=>nap-groundNap;
const outline=[
  [-2.94,-13.50],[-2.94,-14.39],[-2.28,-14.40],[-2.28,-13.51],[1.72,-13.53],[1.72,-14.42],
  [2.38,-14.43],[2.38,-13.54],[6.09,-13.50],[6.08,-12.83],[5.20,-12.85],[5.16,-9.50],
  [8.32,-9.46],[8.33,-10.35],[8.99,-10.34],[9.04,-6.62],[9.50,-6.18],[13.67,-6.15],
  [13.68,.97],[14.43,.97],[14.43,2.27],[13.55,2.27],[13.56,6.17],[14.37,6.17],
  [14.37,5.82],[17.93,6.17],[17.92,5.82],[21.49,6.16],[21.49,13.60],[18.59,13.61],
  [18.59,13.96],[15.03,13.61],[15.03,13.96],[11.47,13.61],[11.47,12.36],[6.67,12.37],
  [6.67,9.87],[2.37,9.87],[2.37,10.76],[1.71,10.76],[1.71,9.87],[-2.24,9.87],[-2.24,10.76],
  [-2.90,10.76],[-2.90,9.87],[-13.20,9.68],[-13.20,5.92],[-16.15,5.93],[-16.15,6.82],
  [-16.81,6.82],[-16.82,1.77],[-19.82,1.77],[-19.82,1.11],[-16.92,1.11],[-16.92,-4.64],
  [-19.82,-4.64],[-19.82,-5.30],[-16.82,-5.30],[-16.82,-10.35],[-16.16,-10.35],
  [-16.16,-9.46],[-13.23,-9.46],[-13.23,-13.26],
];
const footprint=prism(outline,base,z(47));
function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(47))));
}
const nave=roof([-16.97,-12.30,9.26,8.65],[
  [-.007,-1.227,22.435],[.004,1.227,26.875],
]);
const northArm=roof([-6.08,.40,6.35,10.82],[
  [-1.23,.028,21.523],[1.223,.011,22.251],
]);
const southArm=roof([-6.25,-14.52,5.27,-4.05],[
  [1.204,-.018,22.151],[-1.243,-.030,21.369],
]);
const east=roof([8.89,-6.25,14.51,3.54],[
  [-.014,-1.216,18.449],[-.014,1.22,22.97],
]);
const eastWing=roof([11.20,5.32,21.60,14.06],[
  [.002,-1.199,27.873],[.009,1.219,4.065],
]);
const portals=[
  roof([-13.28,-13.41,-8.51,-9.56],[[1.21,-.018,28.468],[-1.193,.016,2.117]]),
  roof([-13.27,6.60,-8.16,9.77],[[1.191,-.004,28.383],[-1.171,-.035,2.507]]),
  roof([-8.91,7.77,-5.43,9.77],[[-.015,-.05,11.119]]),
  roof([-8.85,-13.52,-5.45,-11.61],[[-.002,.02,10.987]]),
  roof([9.07,2.32,11.66,7.61],[[.025,-.004,11.474]]),
  roof([11.00,2.27,13.62,6.30],[[-.020,-.002,10.989]]),
  roof([-19.90,-9.03,-16.60,1.82],[[.015,-.008,11.507]]),
];
const entrance = prism(rect(-18.93,-4.71,-16.68,1.18),base,z(10.98));

const cx=9.09,cy=9.91;
const towerPlan=rect(6.67,7.46,11.49,12.36);
const tower=prism(towerPlan,base,z(32.64));
const ring=(u,v,h)=>ring3(rect(cx-u,cy-v,cx+u,cy+v),z(h));
const head=hull([...ring(2.23,2.24,32.36),...ring(2.47,2.47,33.18),...ring(2.47,2.48,33.64)]);
const spire=hull([...ring(2.46,2.47,33.55),[9.22,9.92,z(41.08)]]);
const corners=[-1,1].flatMap(a=>[-1,1].map(b=>{
  const x=cx+a*2.35,y=cy+b*2.35;
  const stem=(half,lev)=>ring3(rect(x-half,y-half,x+half,y+half),z(lev));
  return hull([...stem(.33,groundNap+base),...stem(.33,27.32),...stem(.18,28.41)]);
}));

function niche(width,sill,head,rise,depth,project) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],[w,head-rise],[.60*w,head-.44*rise],[0,head],
    [-.60*w,head-.44*rise],[-w,head-rise]];
  const ring=(d,drop)=>outline.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(.62,-.80),...ring(-depth,depth+.22)]);
}
const outward=(x,y,nx,ny)=>(u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
const frontWindows=[-4.39,-3.04,-1.69,-.34,1.01].map((y,i)=>
  niche(.99,12.08,19.93-Math.abs(2-i)*.80,1.12,.43,outward(-16.82,y,-1,0)));
const sideWindows=[-2.85,-1.53,-.23,1.10,2.42].flatMap((x,i)=>[
  niche(.91,12.21,18.94-Math.abs(2-i)*.74,1.05,.44,outward(x,9.87,0,1)),
  niche(.91,12.23,18.96-Math.abs(2-i)*.78,1.03,.43,outward(x,-13.52,0,-1)),
]);
const entryWindows=[
  niche(2.83,7.52,10.43,.37,.51,outward(-18.93,-1.68,-1,0)),
  ...[-6.85,3.44].map(y=>niche(1.05,8.95,12.16,.60,.34,outward(-16.82,y,-1,0))),
  ...[-11.47,-10.42].flatMap(x=>[
    niche(.57,11.92,14.08,.44,.28,outward(x,-13.30,0,-1)),
    niche(.57,11.91,14.10,.44,.29,outward(x,9.68,0,1)),
  ]),
];
const towerWindows=[[cx,12.36,0,1],[11.49,cy,1,0],[6.67,cy,-1,0]].flatMap(p=>[
  niche(1.36,23.04,29.19,.53,.45,outward(...p)),
  niche(.61,16.86,19.49,.46,.32,outward(...p)),
]);
const clocks=[[cx,12.36,0,1],[11.49,cy,1,0]].map(p=>{
  const face=outward(...p);
  const ring=(d,drop)=>Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    return [...face(.78*Math.cos(a),d),z(31.45+.76*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...ring(.43,-.53),...ring(-.21,.23)]);
});
const church=union([
  prism(outline,base,z(9.8)),nave,northArm,southArm,east,eastWing,...portals,entrance,tower,head,spire,...corners,
]).subtract(union([...frontWindows,...sideWindows,...entryWindows,...towerWindows,...clocks]));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Nieuwe Kerk (Huizen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22,-7],[-22,-1],[-22,6],[-18,9],[-14,12],[-8,12],[-4,12],[0,12],
      [5,14],[11,15],[17,15],[23,14],[23,5],[17,3],[15,-4],[10,-12],[4,-16],[-2,-16],
      [-9,-15],[-14,-15],[-18,-12]],
    replacesBuildings:['NL.IMBAG.Pand.0406100000006677'],
    description:'Hervormde Nieuwe Kerk met elkaar kruisende kappen, vijfdelige gevelvensters en een hoekgeplaatste toren met leien tentdak.',
    realWorld:{construction:'1924',groundNapM:groundNap,naveRidgeNapM:24.68,towerTopNapM:41.08,bagFootprintM2:721.28},
    sources:[
      'https://www.huizen.nl/_flysystem/media/gebedshuis-in-beeld-huizen-gecomprimeerd.pdf#page=20',
      'https://www.tgooi.info/huizen/nieuwekerk.php',
      'https://kerkdienstgemist.nl/stations/1603-Nieuwe-Kerk-Huizen/events/live',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0406100000006677',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
