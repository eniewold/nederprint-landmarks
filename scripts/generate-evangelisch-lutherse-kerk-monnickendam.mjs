// Zaalkerk aan het Zuideinde. De lokale x-as loopt van het portaal naar de achterbouw.
import { downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug='evangelisch-lutherse-kerk-monnickendam';
const origin=[131297,496839];
const angle=34.23*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.10;
const base=-.87;
const z=nap=>nap-groundNap;

function roofed(plan,planes,z0=base) {
  let solid=prism(plan,z0,z(19));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const plan=[
  [-8.36,3.49],[-8.28,1.13],[-10.34,1.05],[-10.38,-1.88],[-8.18,-1.85],
  [-8.12,-3.85],[6.04,-3.85],[6.04,-3.62],[10.44,-3.71],[10.56,2.07],
  [6.36,2.06],[6.47,4.09],
];
const footprint=prism(plan,base,z(18));
const south=[-.010,1.372,13.259];
const north=[.040,-1.385,12.658];
const hall=roofed(rect(-8.42,-3.90,6.51,4.18),[south,north]);
const extension=roofed(rect(5.96,-3.78,10.64,2.15),[
  [-.015,-1.322,9.241],[-1.349,.018,20.886],[1.105,.024,-.195],[.010,1.398,11.730],
]);
const porch=roofed(rect(-10.40,-1.90,-8.04,1.15),[
  [.093,1.214,8.192],[.146,-1.402,7.825],
]);
const body=union([hall,extension,porch]).intersect(footprint);

// De twee tuitgevels staan vlak voor de dakvlakken. De bovenste tuit is gemeten in het DSM.
const front0=-8.26;
const frontAt=y=>front0-.031*y;
const frontRibbon=(y0,y1,d0,d1)=>[
  [frontAt(y0)+d0,y0],[frontAt(y1)+d0,y1],
  [frontAt(y1)+d1,y1],[frontAt(y0)+d1,y0],
];
const frontGable=roofed(frontRibbon(-3.85,3.49,-.13,.37),[
  [-.010,1.372,13.355],[.040,-1.385,12.752],
]);
const tuit=prism(frontRibbon(-.72,.24,-.14,.68),z(11.98),z(13.57));
const porchGable=roofed(rect(-10.42,-1.88,-10.07,1.05),[
  [.093,1.214,8.283],[.146,-1.402,7.917],
]);
const porchCap=prism(rect(-10.37,-.82,-9.41,.10),z(6.02),z(7.10));

// Afgeschuinde vensterreliëfs geven de rondbogen ook in het enkelkleurige miniatuur weer.
function recess([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],...Array.from({length:7},(_,i)=>[
    r*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.68*(depth+.22))]);
}

const relief=[
  recess([-10.42,-.42],[-1,0],1.90,2.16,4.55,.91,.48),
  recess([frontAt(-2.51)-.13,-2.51],[-1,-.031],1.34,4.11,7.04,.63,.36),
  recess([frontAt(2.35)-.13,2.35],[-1,-.031],1.34,4.11,7.06,.63,.36),
  recess([frontAt(-.11)-.13,-.11],[-1,-.031],1.48,8.56,10.51,.64,.41),
];

const northWallAt=x=>3.49+(x+8.36)*.60/14.83;
for (const x of [-4.94,-.77,3.42]) {
  relief.push(recess([x,-3.85],[0,-1],1.53,4.33,7.10,.57,.45));
  relief.push(recess([x,northWallAt(x)],[-.0404,1],1.50,4.43,7.12,.60,.46));
}

const model=union([body,frontGable,tuit,porchGable,porchCap]).subtract(union(relief));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==0||parts.length!==1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'Evangelisch-Lutherse Kerk (Monnickendam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-13,-3.3],[-13,-.7],[-13,1.3],[-12,2.4],[-7,5.1],[-3,5.8],[-1,5.9],
      [1,6.1],[3,6.3],[5,6.3],[7,5.3],[9.1,3.2],[11.2,-4.9],[9.5,-5.7],[7.5,-5.7],[5.5,-5.7],
      [3.5,-5.5],[1.5,-5.5],[-.5,-5.3],[-2.5,-5.3],[-4.5,-5.3],[-6.5,-5.2],[-10.8,-2.8]],
    replacesBuildings:['NL.IMBAG.Pand.0852100000010214'],
    description:'Lutherse zaalkerk aan het Zuideinde met tuitgevel, rondboogvensters, uitspringend portaal en lage achterbouw.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:13.06,gableTipNapM:13.57,bagFootprintM2:141.53},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30034',
      'https://www.pgmonnickendam.nl/gebouwen',
      'https://www.markernieuws.com/2024/images/18830_Kerkenvisie_Waterland.pdf#page=64',
      'https://www.luthersekerkmonnickendam.nl/Geschiedenis--.html',
      'https://kerkfotografie.nl/lutherse-kerk-monnickendam/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000010214',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
