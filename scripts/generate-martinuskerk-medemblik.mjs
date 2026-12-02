// Martinuskerk in Medemblik: westelijk koor, oostfront, twee ongelijksoortige torens.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='martinuskerk-medemblik';
const origin=[135740,531682];
const angle=11.5877*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.476;
const base=-.84;
const z=nap=>nap-groundNap;
const outline=[[-14.62, 11.47], [-14.64, 10.88], [-19.19, 11.21], [-20.34, 10.24], [-20.81, 10.49], [-21.06, 10.02], [-20.36, 9.63], [-20.42, 8.68], [-25.23, 8.85], [-25.6, -0.16], [-22.99, -0.57], [-22.22, -0.26], [-20.26, -2.53], [-21.09, -3.58], [-21.63, -3.37], [-21.8, -3.82], [-21.18, -4.02], [-21.35, -5.94], [-21.88, -6.14], [-19.78, -7.5], [-20.02, -8.03], [-16.36, -8.07], [-16.45, -8.72], [-15.7, -8.78], [-15.72, -8.11], [-13.71, -8.25], [-13.7, -8.92], [-12.79, -8.85], [-12.72, -8.37], [-4.55, -8.73], [-4.53, -9.46], [0.27, -9.33], [0.3, -11.38], [5.07, -11.69], [5.53, -9.17], [8.18, -9.34], [6.0, -11.05], [6.22, -12.78], [5.86, -13.02], [7.74, -15.3], [20.92, -16.21], [21.32, -8.95], [19.44, -8.73], [19.59, -4.72], [20.18, -4.93], [20.3, -4.12], [19.62, -4.08], [19.72, -1.95], [21.11, -2.05], [21.32, 2.09], [19.82, 2.23], [19.95, 4.56], [20.8, 5.77], [20.02, 7.14], [19.99, 9.28], [20.8, 9.2], [20.88, 9.89], [20.13, 9.95], [20.15, 11.32], [20.76, 11.68], [18.8, 13.14], [19.16, 13.68], [18.46, 14.01], [18.15, 13.44], [16.67, 13.45], [16.41, 14.13], [15.7, 13.88], [15.86, 13.21], [14.16, 11.99], [14.66, 11.7], [14.69, 10.3], [10.71, 10.51], [10.73, 11.03], [9.97, 11.02], [9.95, 10.51], [6.19, 10.56], [6.27, 11.16], [5.58, 11.2], [5.46, 10.69], [1.63, 10.81], [1.72, 11.57], [1.09, 11.67], [-3.62, 11.84], [-3.64, 11.03], [-11.92, 11.36], [-11.89, 12.02], [-12.76, 12.13], [-12.81, 11.36], [-14.62, 11.47]];
const footprint=prism(outline,base,z(30));

function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(30))));
}
const longitudinal=[[.072,1.526,21.065],[-.070,-1.532,23.612]];
const nave=roof([-8.5,-5.58,19.92,7.01],longitudinal);
const choir=roof([-23.41,-5.17,-8.25,7.21],[
  [.089,1.533,21.246],[-.070,-1.532,23.612],[.983,-1.075,40.778],
  [1.128,.968,40.083],[1.384,.013,45.795],
]);
const transept=roof([-14.82,-9.54,-2.61,12.19],[
  [1.54,-.061,34.98],[-1.534,.071,9.59],
]);
const lower=[
  roof([-3.65,-9.95,19.78,-4.58],[[.026,.561,13.201]]),
  roof([-2.81,5.01,18.97,11.91],[[-.026,-.573,14.225]]),
  roof([-17.56,-8.95,-13.45,-4.43],[[-.017,.554,12.424]]),
  roof([-16.94,6.20,-12.76,11.53],[[.008,-.580,14.731]]),
  roof([-22.05,-8.16,-16.57,-2.96],[
    [1.515,-.219,38.916],[-1.927,.092,-22.268],[.128,1.622,23.363],
  ]),
  roof([-21.11,6.50,-15.27,11.34],[
    [1.486,.046,38.154],[-1.912,.119,-22.401],[-.007,-1.651,26.744],
  ]),
  roof([14.16,7.19,20.86,14.17],[
    [1.91,-.158,-18.293],[-1.925,0,46.362],[.391,-1.847,25.491],[-1.255,-1.193,46.989],
  ]),
  roof([15.56,-11.07,19.84,-5.11],[[.504,-.033,1.869]]),
  roof([5.79,-15.48,14.03,-9.00],[
    [.058,.978,19.051],[-.017,-.969,-4.35],[1.342,-.154,-5.623],
  ]),
  roof([-25.65,-.25,-20.71,8.99],[[.005,-.002,5.30],[-.018,-1.13,11.0]]),
  roof([.26,-11.75,5.61,-9.03],[[.002,.157,4.657]]),
  roof([19.58,-2.13,21.4,2.28],[[0,1.18,7.60],[0,-1.18,7.70]]),
];

const tx=17.33,ty=-12.48;
const towerCorners=(hx,hy,h)=>ring3([[tx-hx,ty-hy],[tx+hx,ty-hy],[tx+hx,ty+hy],[tx-hx,ty+hy]],z(h));
const tower=hull([...towerCorners(3.83,3.54,groundNap+base),...towerCorners(3.70,3.47,12.7),
  ...towerCorners(3.63,3.44,31.43)]);
const bands=[10.40,19.18,26.45].map(level=>hull([
  ...towerCorners(3.57,3.39,level-.54),...towerCorners(3.82,3.57,level-.08),
  ...towerCorners(3.75,3.52,level+.14),
]));
const largeSpire=hull([...towerCorners(3.58,3.41,30.05),...towerCorners(2.07,1.95,41.0),
  ...towerCorners(.55,.53,50.4),[17.45,-12.57,z(52.78)]]);
function face(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
const fronts=[[1,0],[0,1],[-1,0],[0,-1]].map(([nx,ny])=>
  face(tx+nx*3.59,ty+ny*3.39,nx,ny));
const wimbergen=fronts.map(at=>{
  const section=d=>[[-2.27,28.27],[2.27,28.27],[1.88,31.08],[0,34.38],[-1.88,31.08]]
    .map(([u,h])=>[...at(u,d),z(h)]);
  return hull([...section(-.69),...section(.046)]);
});

const trX=19.19,trY=5.72;
function circle(radius,h) {
  return ring3(Array.from({length:14},(_,i)=>{
    const a=2*Math.PI*i/14;
    return [trX+radius*Math.cos(a),trY+radius*Math.sin(a)];
  }),z(h));
}
const stair=hull([...circle(1.48,groundNap+base),...circle(1.41,19.14)]);
const stairCone=hull([...circle(1.40,18.85),...circle(1.52,19.06),...circle(.42,23.67),[trX,trY,z(25.24)]]);

function niche(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const contour=[[-x,sill],[x,sill],[x,shoulder],[.56*x,head-.35*(head-shoulder)],
    [0,head],[-.56*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>contour.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.61),...section(-depth,depth+.13)]);
}
function clock(at) {
  const ring=(d,drop)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [...at(1.14*Math.cos(a),d),z(31.87+1.12*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...ring(.52,-.55),...ring(-.20,.31)]);
}
const details=[niche(face(21.33,.06,1,0),1.42,.51,3.36,5.43,.44),
  niche(face(19.72,.05,1,0),2.52,7.43,13.41,17.92,.49)];
for(const at of fronts) {
  for(const u of [-1.22,1.22]) details.push(niche((a,b)=>at(a+u,b),1.36,24.25,28.25,29.73,.63));
  for(const u of [-1.82,0,1.82]) {
    details.push(niche((a,b)=>at(a+u,b),1.19,11.38,16.56,18.13,.37));
    details.push(niche((a,b)=>at(a+u,b),1.19,19.65,22.26,23.71,.32));
  }
  details.push(clock(at));
}
for(const [x,y,nx,ny] of [
  [-11.4,-8.95,0,-1],[-6.3,-8.74,0,-1],[-2.75,-9.06,0,-1],[3.1,-11.6,0,-1],
  [-11.4,11.38,0,1],[-6.2,11.16,0,1],[.0,11.67,0,1],[4.0,10.72,0,1],[8.0,10.59,0,1],[12.1,10.49,0,1],
]) {
  details.push(niche(face(x,y,nx,ny),1.35,3.21,6.12,8.14,.42));
}
const dormers=[];
for(const [x,side] of [[-2.7,-1],[2.12,-1],[7.2,-1],[-2.2,1],[2.4,1],[7.4,1]]) {
  const y=side>0?4.03:-3.67;
  const [a,b,c]=longitudinal[side>0?1:0];
  const eave=a*x+b*y+c;
  const section=(where,change)=>[
    [x-.62,where,z(eave-.85+change)],[x+.62,where,z(eave-.85+change)],
    [x+.62,where,z(eave+.36+change)],[x,where,z(eave+1.50+change)],[x-.62,where,z(eave+.36+change)],
  ];
  dormers.push(hull([...section(y,0),...section(y-1.42*side,.40)]));
}
const church=union([
  prism(outline,base,z(2.63)),nave,choir,transept,...lower,tower,...bands,largeSpire,...wimbergen,stair,stairCone,...dormers,
]).subtract(union(details));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Martinuskerk (Medemblik)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27,-2],[-27,3],[-27,8],[-23,10],[-18,13],[-12,14],[-7,13],[-2,13],
      [3,13],[9,14],[14,15],[19,16],[22,14],[23,11],[23,6],[23,1],[23,-5],[23,-10],[23,-15],
      [20,-17],[16,-17],[11,-17],[7,-16],[4,-13],[0,-13],[-5,-11],[-9,-10],[-14,-10],[-19,-10],[-24,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0420100000001087'],
    description:'Driebeukige neogotische kruiskerk met vijfzijdig koor, vierkante toren met wimbergen en een ronde traptoren aan de Ridderstraat.',
    realWorld:{construction:'1901–1904, Th. Slinger',nationalMonument:502377,groundNapM:groundNap,naveRidgeNapM:22.36,
      towerTipNapM:52.78,roundStairTipNapM:25.24,bagFootprintM2:977.99},
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/502377',
      'https://www.monumenten.nl/monument/502377',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0109.php',
      'https://westfriesgenootschap.nl/informatie/publicaties/weblogs-uit-en-thuis/weblogs-uit-en-thuis-2019',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000001087',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
