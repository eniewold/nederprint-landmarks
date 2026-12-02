import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johannes-de-doper-den-burg';
const origin = [115282,563130];
const heading = -3.0 * Math.PI / 180;
const xAxis = [Math.cos(heading),Math.sin(heading)];
const groundNap = 3.05;
const base = -.60;
const z = nap => nap-groundNap;
const outline = [
  [31.13,7.13],[3.23,6.97],[3.23,9.26],[1.59,9.51],[-19.42,9.28],[-19.32,-2.46],
  [-16.45,-2.45],[-14.09,-4.84],[-14.08,-7.72],[-6.72,-7.73],[-6.71,-10.32],
  [1.72,-10.33],[1.72,-7.91],[30.24,-7.99],[30.23,-8.34],[31.01,-8.34],[31.58,-7.19],
  [31.01,-7.20],[30.99,-5.03],[32.93,-5.01],[32.92,-2.67],[33.49,-2.67],[33.54,1.54],
  [33.02,1.54],[33.03,3.82],[31.13,3.83],[31.13,6.00],[31.71,5.99],[31.71,6.56],[31.13,6.57],
];
const footprint = prism(outline,base,27);
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,27)));
}
const navePlanes=[[.001,.987,18.79],[-.001,-.985,18.04]];
const nave=roof([-13.93,-8.07,31.17,7.16],navePlanes);
const cross=roof([-6.72,-10.34,2.14,9.53],[[.947,0,20.64],[-.943,0,16.18]]);
const choir=roof([-16.56,-7.75,-6.41,7.36],[
  ...navePlanes,[.93,0,29.3],[.75,.54,27.48],[.73,-.56,26.67],
]);
const rearRooms=[
  roof([-19.44,-2.47,-16.22,9.53],[[.157,.002,8.243]]),
  roof([-16.86,2.33,-6.40,9.53],[[-.011,0,7.551]]),
  roof([-14.10,-7.76,-10.43,-4.80],[[-.02,.017,7.448]]),
];
const sideEntries=[
  roof([29.91,1.53,33.10,7.16],[[-.67,-.10,29.1]]),
  roof([29.91,-8.38,33.10,-2.64],[[-.67,.10,29.1]]),
];
const towerFoot=roof([28.50,-2.77,33.56,1.59],[[0,0,24.97]]);
function rectangle(cx,cy,hx,hy,level) {
  return ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(level));
}
const towerTop=hull([
  ...rectangle(31.03,-.52,2.40,1.97,24.25),
  ...rectangle(31.03,-.52,2.64,2.30,24.76),
  ...rectangle(31.03,-.52,2.57,2.24,25.08),
]);
const towerFlare=hull([
  ...rectangle(31.03,-.52,2.57,2.24,25.07),
  ...rectangle(31.05,-.51,2.00,1.74,26.22),
]);
const towerSpire=hull([
  ...rectangle(31.05,-.51,1.98,1.72,26.21),[31.32,-.61,z(31.82)],
]);
const lanternCenter=[-2.40,-.40];
const lanternSupport=prism(circle(lanternCenter,1.18,8,Math.PI/8),z(16.70),z(20.64));
const lanternSpire=hull([
  ...ring3(circle(lanternCenter,1.10,8,Math.PI/8),z(20.53)),
  ...ring3(circle(lanternCenter,1.35,8,Math.PI/8),z(20.90)),
  [...lanternCenter,z(23.55)],
]);

function arch(width,sill,head,rise,depth,project) {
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
  arch(2.34,3.25,8.53,1.09,.49,front(33.53,-.51)),
  arch(1.63,12.78,17.41,.63,.36,front(33.53,-.51)),
  ...[-5.66,4.76].map(y=>arch(2.02,6.56,12.31,.82,.39,front(31.13,y))),
];
const louvres=[-1.11,1.11].flatMap(a=>[
  arch(1.20,19.96,23.15,.62,.34,front(33.53,-.51+a)),
  arch(1.18,19.96,23.15,.62,.34,side(1.54,31.08+a,1)),
  arch(1.18,19.96,23.15,.62,.34,side(-2.67,31.08+a,-1)),
  arch(1.18,19.96,23.15,.62,.34,(u,d)=>[28.5-d,-.51+a+u]),
]);
const naveWindows=[5.33,10.76,16.13,21.46,26.62].flatMap(x=>[
  arch(1.39,5.30,10.20,.72,.36,side(7.05,x,1)),
  arch(1.39,5.30,10.20,.72,.36,side(-7.93,x,-1)),
]);
const transeptWindows=[
  arch(2.46,8.66,14.61,1.23,.37,side(9.43,-2.03,1)),
  arch(2.46,8.66,14.61,1.23,.37,side(-10.33,-2.43,-1)),
];
const clock = arch(.94,23.12,24.21,.48,.27,front(33.53,-.52));
const church=union([
  prism(outline,base,z(4.0)),nave,cross,choir,...rearRooms,...sideEntries,
  towerFoot,towerTop,towerFlare,towerSpire,lanternSupport,lanternSpire,
]).subtract(union([...portal,...louvres,...naveWindows,...transeptWindows,clock]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten kerkgebouw zonder onbedoelde openingen');
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Johannes de Doperkerk (Den Burg)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-21,-1],[-21,6],[-16,11],[-8,11],[1,11],[9,9],[18,10],[28,10],
      [34,5],[35,0],[34,-5],[27,-10],[17,-10],[8,-10],[-3,-12],[-12,-10]],
    replacesBuildings:['NL.IMBAG.Pand.0448100000013684'],
    description:'Neoromaanse kruiskerk met vierkante oosttoren, bescheiden dakruiter en driezijdige koorsluiting.',
    realWorld:{naveRidgeMetresAboveNap:18.43,spireMetresAboveNap:31.82,lanternMetresAboveNap:23.55,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000013684',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=14',
      'https://www.rkparochietexel.nl/de-parochiekerken/',
      'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Den_Burg)',
    ],
  },
});
