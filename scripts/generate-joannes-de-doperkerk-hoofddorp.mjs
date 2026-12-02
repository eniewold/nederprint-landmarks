// Joannes de Doperkerk in Hoofddorp, met de straatvleugel en lagere aanbouwen
// die binnen hetzelfde BAG-pand vallen.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='joannes-de-doperkerk-hoofddorp';
const origin=[107404,480246];
const angle=47.3*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-3.72;
const base=-.65;
const z=nap=>nap-groundNap;
const outline=[
  [15.45,-11.48],[15.44,-13.09],[18.95,-13.09],[18.50,-7.51],[20.28,-5.82],
  [20.28,-2.82],[22.49,-2.82],[22.49,3.16],[3.19,3.63],[3.19,5.59],[-1.77,5.59],
  [-1.77,4.72],[-3.43,4.72],[-3.30,18.52],[-1.80,18.54],[-1.82,21.87],[-7.66,22.10],
  [-7.66,14.15],[-15.84,14.16],[-16.14,3.56],[-14.75,3.56],[-14.76,-1.93],
  [-16.16,-1.93],[-16.17,-6.22],[-14.73,-6.22],[-14.74,-11.68],
];
const footprint=prism(outline,base,z(36));
function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(36))));
}
const nave=roof([-15.0,-11.78,20.78,3.74],[
  [-.003,-.778,8.104],[.004,.779,14.797],[-1.291,-.120,34.299],[-.754,-.752,21.796],
]);
const streetWing=roof([-16.2,3.29,-3.02,14.22],[
  [.66,-.002,16.333],[-.658,-.005,4.831],
]);
const crossGable=roof([-16.20,3.24,-12.67,9.81],[
  [-.045,.858,2.187],[-.054,-.903,13.844],
]);
const annexes=[
  roof([-3.52,3.49,3.25,5.70],[[-.011,.008,-.123]]),
  roof([-8.82,14.03,-1.76,22.22],[[-.026,-.018,-.676]]),
  roof([13.51,-1.22,22.57,3.24],[[-.005,-1.06,5.759],[.008,1.022,2.983]]),
  roof([18.72,-2.96,22.55,-.99],[[-.041,-.039,2.822]]),
  roof([13.76,-13.20,19.04,-8.12],[[.006,-.037,.013]]),
];

const cx=-14.01,cy=-4.10;
const around=(hx,hy,h)=>ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(h));
const shaft=hull([...around(2.16,2.14,groundNap+base),...around(2.15,2.14,11.50)]);
const shaftList=hull([...around(2.07,2.02,9.93),...around(2.34,2.35,10.36),...around(2.31,2.31,10.56)]);
const belfry=prism(rect(cx-2.03,cy-2.04,cx+2.03,cy+2.04),z(10.43),z(16.05));
const faces=[
  hull([...around(2.02,2.03,15.51),[cx-2.02,cy,z(18.64)],[cx+2.02,cy,z(18.64)]]),
  hull([...around(2.03,2.02,15.50),[cx,cy-2.02,z(18.43)],[cx,cy+2.02,z(18.43)]]),
];
const oct=(r,h)=>ring3(Array.from({length:8},(_,i)=>{
 const a=Math.PI/8+i*Math.PI/4;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
}),z(h));
const spire=hull([...oct(2.14,15.20),...oct(2.37,15.65),...oct(1.47,19.58),...oct(.62,23.12),[-13.96,-4.04,z(26.02)]]);

function niche(width,sill,head,rise,depth,project) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const ring=(d,drop)=>outline.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(.62,-.80),...ring(-depth,depth+.22)]);
}
const outward=(x,y,nx,ny)=>(u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
const streetFace=(y,frontX=-16.17)=>outward(frontX,y,-1,0);
const lower=[
  niche(2.42,-3.26,1.44,.95,.58,streetFace(cy)),
  niche(1.08,1.60,4.51,.56,.45,streetFace(cy)),
  ...[-.58,.58].map(d=>niche(.97,5.02,9.41,.57,.45,streetFace(cy+d))),
  niche(1.43,-.44,4.32,.90,.48,streetFace(-9.01,-14.74)),
  niche(1.43,-.45,4.43,.93,.49,streetFace(.81,-14.76)),
  niche(.94,1.77,4.08,.42,.41,streetFace(6.71,-16.13)),
  niche(1.05,-2.48,.65,.36,.38,streetFace(8.13,-16.13)),
  niche(.98,-2.39,.69,.34,.40,streetFace(11.86,-15.99)),
];
const louvreAngles=[[1,0],[-1,0],[0,1],[0,-1]];
const belfryCuts=louvreAngles.flatMap(([nx,ny])=>[-.70,.70].map(t=>{
  const x=cx+nx*2.03-ny*t,y=cy+ny*2.03+nx*t;
  return niche(.99,10.67,15.62,.49,.50,outward(x,y,nx,ny));
}));
const clockCuts=louvreAngles.map(([nx,ny])=>{
  const p=outward(cx+nx*2.03,cy+ny*2.03,nx,ny);
  const ring=(d,drop)=>Array.from({length:20},(_,i)=>{
    const a=i*Math.PI/10;return [...p(.67*Math.cos(a),d),z(16.81+.68*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...ring(.19,-.25),...ring(-.22,.25)]);
});
const naveCuts=[-9.21,-4.57,.14,4.71,9.27,13.02].map(x=>
  niche(1.63,-.23,4.32,.81,.41,outward(x,-11.59,0,-1))
);
const church=union([
  prism(outline,base,z(-1.06)),nave,streetWing,crossGable,...annexes,shaft,shaftList,belfry,...faces,spire,
]).subtract(union([...lower,...belfryCuts,...clockCuts,...naveCuts]));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Joannes de Doperkerk (Hoofddorp)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-18,-9],[-18,-4],[-18,1],[-18,8],[-18,15],[-13,16],[-9,16],[-9,22],
      [0,20],[0,16],[0,8],[5,4.5],[10,4.5],[16,5.5],[24,3],[24,-3],[22,-8],[20,-14],
      [14,-14],[8,-13],[2,-13],[-5,-13],[-12,-13]],
    replacesBuildings:['NL.IMBAG.Pand.0394100000241756'],
    description:'Joannes de Doperkerk met vier gemetselde klokgevels onder de leien torenspits, een lang zadeldak en lagere ruimten aan de Kruisweg.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:11.47,towerTopNapM:26.02,bagFootprintM2:732.91},
    sources:[
      'https://gemeenteraad.haarlemmermeer.nl/Documenten/2013-0025195-compleet-vaststelling-BP-Hoofddorp-Noord.pdf#page=61',
      'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doper_(Hoofddorp)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0394100000241756',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
