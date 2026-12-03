// Bethel aan de Landbouwstraat in Schagen: bioscoop uit 1913, vanaf 1923 kerkzaal.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='bethel-schagen';
const origin=[115615,533303];
const angle=88*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.146;
const base=-.27;
const z=nap=>nap-groundNap;
const outline=[
  [19.61,1.03],[18.71,1.03],[18.71,2.75],[8.35,2.77],[-5.39,2.78],
  [-5.35,3.65],[-9.08,3.70],[-7.31,-4.25],[8.36,-4.08],
  [18.77,-4.07],[18.77,-1.94],[19.60,-1.94],
];
const footprint=prism(outline,base,z(11));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(11))));
}
const rear=roof([-9.16,-4.29,-5.27,3.77],[[.194,.031,4.077]]);
const hall=roof([-5.57,-4.27,8.48,2.82],[[.029,-.001,5.949]]);
const front=roof([8.22,-4.12,18.79,2.82],[
  [.031,.004,8.39],[1.927,-.109,-10.918],[.009,2.195,15.71],
  [.003,-2.42,13.703],[-1.353,.006,32.911],
]);
const bay=roof([18.52,-2.01,19.65,1.08],[[-.696,-.078,17.306]]);
function trim([y0,y1],at,low,high) {
  const section=(x,h)=>[[x,y0,z(h)],[x,y1,z(h)]];
  return hull([...section(at-.19,low),...section(at+.15,high-.06),...section(at-.19,high)]);
}
const frontTrim=[
  trim([-4.04,2.72],18.71,6.66,7.23),
  trim([-3.98,2.64],18.68,3.28,3.82),
  trim([-1.91,1.01],19.58,3.27,3.81),
];
const dormers=[-2.27,1.17].map(y=>{
  const section=(x,w,floor,top)=>[[x,y-w,z(floor)],[x,y+w,z(floor)],[x,y-w,z(top)],[x,y+w,z(top)]];
  return hull([...section(18.29,.70,7.71,8.59),...section(17.16,.65,8.08,8.96)]);
});
const vents=[
  box(11.02,-1.02,z(8.53),11.54,-.58,z(9.43)),
  box(13.91,-2.97,z(8.58),14.32,-2.45,z(9.40)),
];
function face(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function niche(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const outline=[[-x,sill],[x,sill],[x,shoulder],[.75*x,head-.17],[0,head],[-.75*x,head-.17],[-x,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.62),...section(-depth,depth+.13)]);
}
const details=[
  niche(face(18.77,-2.93,1,0),1.54,.20,2.42,2.91,.37),
  niche(face(18.71,1.88,1,0),1.25,1.01,2.91,3.06,.31),
  niche(face(19.60,-1.36,1,0),.78,.52,3.08,3.22,.29),
  niche(face(19.61,.14,1,0),.86,1.00,3.05,3.20,.31),
  ...[-2.25,1.03].flatMap(y=>[
    niche(face(18.73,y,1,0),2.52,4.01,5.78,6.31,.16),
    niche(face(18.73,y,1,0),1.46,4.20,5.58,5.94,.39),
  ]),
  ...[-2.27,1.17].map(y=>niche(face(18.30,y,1,0),.94,7.84,8.17,8.42,.25)),
];
for(const x of [-3.88,-1.42,1.06,3.68,6.36]) {
  details.push(niche(face(x,2.78,0,1),.87,2.14,4.25,4.57,.23));
}
const building=union([rear,hall,front,bay,...frontTrim,...dormers,...vents]).subtract(union(details));
const parts=building.decompose();
if(building.status()!=='NoError'||parts.length!==1||building.genus()!==0) {
  throw new Error(JSON.stringify({g:building.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(building,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',building]],
  catalog:{
    name:'Bethel (Schagen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-7.8,-4.75],[-5.6,-4.77],[-1.2,-4.71],[2.65,-4.62],[6.36,-4.58],
      [19.38,-3.39],[20.33,-1.25],[20.36,0],[19.59,2.11],[18.83,3.33],[8.2,3.40],[3.32,3.40],[-2.49,3.39]],
    replacesBuildings:['NL.IMBAG.Pand.0441100000011056','NL.IMBAG.Pand.0441100000011798'],
    description:'Voormalige Schager Bioscoop en huidige Bethelkerk. De geprofileerde straatgevel met twee dakkapellen sluit op de lange, lage achterzaal aan.',
    realWorld:{construction:'1913; in 1923 als evangelisatiegebouw in gebruik',groundNapM:groundNap,streetRoofNapM:8.96,
      rearHallRoofNapM:6.19},
    sources:[
      'https://bethelkerkschagen.nl/over-ons/geschiedenis/',
      'https://monumentenschagen.nl/route/monumenten-2026/',
      'https://gereformeerdekerken.info/2019/09/26/de-gereformeerde-kerk-te-schagen-2/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0441100000011056',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0441100000011798',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
