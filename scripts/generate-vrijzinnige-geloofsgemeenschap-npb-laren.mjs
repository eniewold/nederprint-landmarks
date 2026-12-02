// Het voormalige muziekgebouw in Laren met kruisende rieten kappen.
import { box, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug='vrijzinnige-geloofsgemeenschap-npb-laren';
const origin=[143479,474006];
const angle=80.5*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=8.67;
const base=-.48;
const z=nap=>nap-groundNap;
const outline=[
  [.17,3.78],[-7.60,3.11],[-8.08,-.33],[-7.53,-.78],[-7.46,-2.14],
  [.08,-2.74],[.08,-5.42],[6.77,-5.42],[6.77,-2.62],[7.47,-2.62],
  [7.47,3.96],[6.52,3.96],[6.52,6.79],[.13,6.80],
];
const footprint=prism(outline,base,z(20));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(20))));
}
const longitudinal=roof([-7.8,-2.86,7.53,4.14],[
  [0,1.237,15.46],[.012,-1.25,17.13],[1.061,-.19,16.94],
]);
const transverse=roof([-.03,-5.51,6.87,6.90],[
  [1.244,.019,12.308],[-1.218,-.014,20.18],[-.018,1.529,20.32],[.037,-1.593,22.805],
]);
const rearWing=roof([-8.15,-3.04,-2.75,4.14],[
  [.054,.613,12.787],[.055,-.613,13.548],[1.144,.002,20.005],
]);
function facade(x,y,nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
function recess(at,w,sill,shoulder,head,depth) {
  const shape=[[-w/2,sill],[w/2,sill],[w/2,shoulder],
    ...Array.from({length:7},(_,i)=>{
      const a=(i+1)*Math.PI/8;
      return [w/2*Math.cos(a),shoulder+(head-shoulder)*Math.sin(a)];
    }),[-w/2,shoulder]];
  const section=(d,drop)=>shape.map(([u,h],i)=>[...at(u,d),z(h-(i>1?drop:0))]);
  return hull([...section(.55,-.56),...section(-depth,depth+.07)]);
}
const front=facade(7.47,.73,1,0);
const panes=[
  recess(front,2.50,9.52,11.44,12.68,.37),
  recess(front,.90,13.49,14.04,14.59,.18),
  recess(facade(-7.61,1.73,-1,0),1.72,9.62,10.72,11.05,.26),
  ...[-3.63,2.53].map((x,i)=>recess(
    facade(x,i===0?3.46:6.80,0,1),1.61,9.70,10.69,11.06,.24,
  )),
  ...[-4.53,2.45].map((x,i)=>recess(
    facade(x,i===0?-2.39:-5.42,0,-1),1.62,9.68,10.64,11.03,.25,
  )),
  recess(facade(6.76,-4.07,1,0),1.31,9.65,10.42,10.89,.25),
  recess(facade(6.51,5.30,1,0),1.32,9.57,10.46,10.88,.26),
];
const bellHood=hull([
  [7.34,.10,z(13.72)],[7.34,1.36,z(13.72)],[7.83,.13,z(14.24)],[7.83,1.33,z(14.24)],
  [7.35,.72,z(15.13)],[7.70,.72,z(14.91)],
]);
const house=union([prism(outline,base,z(10.21)),longitudinal,transverse,rearWing,bellHood]).subtract(union(panes));
const parts=house.decompose();
if(house.status()!=='NoError'||parts.length!==1||house.genus()!==0) {
  throw new Error(JSON.stringify({g:house.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(house,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',house]],
  catalog:{
    name:'Vrijzinnige Geloofsgemeenschap NPB (Laren)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10,-1],[-9,-4],[-7,-4],[-5,-4],[-2,-4],[-1,-6],[2,-7],
      [5,-6.8],[8,-6.2],[9,-4],[9,-1],[9,2],[9,5],[8,6.9],[6,8],[3,8.2],[0,8],
      [-1,6],[-4,5],[-7,4.7],[-9,4],[-9,2.2]],
    replacesBuildings:['NL.IMBAG.Pand.0417100000007845'],
    description:'Het voormalige muziekgebouw aan de Velthuijsenlaan met kruisende rieten zadeldaken, een laag schilddak en een breed rondboogvenster onder een gevelklokje.',
    realWorld:{construction:'1917, H.C. Elzinga; kerkgebruik vanaf 1926',municipalMonument:'G-1008354500',
      groundNapM:groundNap,naveRoofRidgeNapM:16.29},
    sources:[
      'https://npb-larenblaricumweesp.org/Laren/',
      'https://www.monumenten.nl/monument/g-1008354500',
      'https://www.routeyou.com/nl-nl/location/view/48685516',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0417100000007845',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
