// Voormalige Hervormde kerk in Oterleek, ontwerp J. Molenaar uit 1925.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-oterleek';
const origin=[117629,516742];
const angle=-3.32*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.05;
const base=-.49;
const z=nap=>nap-groundNap;
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },box(x0,y0,base,x1,y1,z(23)));
}
const nave=roof([-10.10,-3.90,4.87,4.24],[
  [.002,1.718,11.037],[-.003,-1.699,11.533],
]);
const choir=roof([4.76,-3.16,5.90,3.47],[
  [-.318,1.686,8.38],[-.318,-1.686,8.869],
]);
const vestry=roof([5.51,-3.14,9.76,3.47],[[-.007,.004,2.532]]);
const tower=box(-9.96,-2.05,base,-6.66,2.37,z(13.71));
const cornice=hull([
  ...ring3([[-9.90,-1.98],[-6.72,-1.98],[-6.72,2.30],[-9.90,2.30]],z(13.49)),
  ...ring3([[-10.19,-2.25],[-6.45,-2.25],[-6.45,2.60],[-10.19,2.60]],z(13.93)),
  ...ring3([[-10.14,-2.19],[-6.50,-2.19],[-6.50,2.54],[-10.14,2.54]],z(14.11)),
]);
const spire=hull([
  ...ring3([[-9.98,-2.04],[-6.65,-2.04],[-6.65,2.40],[-9.98,2.40]],z(14.06)),
  [-8.80,.16,z(18.86)],[-8.23,.16,z(18.71)],
]);

const buttresses=[];
for(const u of [-9.95,-7.51,-5.07,-2.63,-.19,2.25,4.65]) {
  const limits=[u-.29,u+.29];
  buttresses.push(roof([limits[0],-4.52,limits[1],-3.72],[[.002,1.718,11.037]]));
  buttresses.push(roof([limits[0],4.03,limits[1],4.88],[[-.003,-1.699,11.533]]));
}
const portal=hull([
  ...[-10.28,-9.94].flatMap(x=>[
    [x,-1.69,base],[x,1.98,base],[x,-1.69,z(1.76)],[x,1.98,z(1.76)],[x,.15,z(4.44)],
  ]),
  [-10.49,-1.66,z(1.99)],[-10.49,1.96,z(1.99)],[-10.49,.15,z(4.67)],
]);
function fromFace(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function rectangularRecess(at,width,sill,head,depth) {
  const w=width/2;
  const section=(d,drop)=>[
    [...at(-w,d),z(sill)],[...at(w,d),z(sill)],
    [...at(-w,d),z(head-drop)],[...at(w,d),z(head-drop)],
  ];
  return hull([...section(.57,-.61),...section(-depth,depth+.12)]);
}
function clock(at,h,w) {
  const section=(d,drop)=>Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [...at(w*Math.cos(a),d),z(h+w*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...section(.43,-.50),...section(-.22,.30)]);
}
const details=[
  rectangularRecess(fromFace(-10.31,.15,-1,0),1.83,-.93,2.55,.37),
  rectangularRecess(fromFace(9.74,.19,1,0),3.22,.43,1.90,.32),
  rectangularRecess(fromFace(7.85,-3.14,0,-1),1.18,-.97,1.86,.34),
];
for(const x of [-8.75,-6.30,-3.87,-1.41,1.03,3.48]) {
  const w=x<-8?1.12:1.88;
  const sill=x<-8?1.66:1.02;
  details.push(rectangularRecess(fromFace(x,-3.89,0,-1),w,sill,3.42,.39));
  details.push(rectangularRecess(fromFace(x,4.23,0,1),w,sill,3.38,.40));
}
for(const [x,y,nx,ny] of [
  [-9.96,.14,-1,0],[-6.66,.14,1,0],[-8.28,-2.05,0,-1],[-8.28,2.37,0,1],
]) {
  const face=fromFace(x,y,nx,ny);
  details.push(rectangularRecess(face,2.14,12.78,13.43,.30));
  if(ny) details.push(clock(face,11.20,.69));
}
const church=union([nave,choir,vestry,tower,cornice,spire,portal,...buttresses])
  .subtract(union(details));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Hervormde Kerk (Oterleek)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11,-4.9],[-11.3,-1],[-11.3,1.8],[-10.35,5.5],[-7.5,5.8],[-5,5.84],[-2,5.85],
      [1,5.8],[5.3,5.4],[8.6,4.46],[10.61,3.25],[10.6,0],[10.61,-2.8],[7,-4.2],[4,-5.44],[1,-5.46],[-3,-5.49],[-7,-5.5]],
    replacesBuildings:['NL.IMBAG.Pand.0458100000002265'],
    description:'Rechthoekige zaalkerk in de trant van de Amsterdamse School, met regelmatige steunberen, ingebouwde westtoren, scherp zadeldak en lagere oostelijke consistorie.',
    realWorld:{construction:'1925',municipalMonument:'0361080000090740',groundNapM:groundNap,naveRidgeNapM:11.29,
      spireTopNapM:18.86,bagFootprintM2:155.75},
    sources:[
      'https://www.erfgoedregistratie.nl/object/?id=0361080000090740',
      'https://www.erfgoedregistratie.nl/document/b8d24f12-fa04-4001-bffd-7d2189d4dc1e',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000002265',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
