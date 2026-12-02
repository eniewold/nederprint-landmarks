// Kudelstaartseweg 245–247. De lokale x-as loopt van de straat naar het koor.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='st-jan-geboortekerk-kudelstaart';
const origin=[111510,472360];
const angle=-22.45*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.87;
const base=-.54;
const z=nap=>nap-groundNap;
const [tx,ty]=[-16.04,11.38];
const apex=[-15.91,11.36,z(31.92)];
const outline=[
  [-14.95,-8.26],[-6.11,-8.25],[-6.17,.83],[2.73,.83],[2.72,2.76],[6.59,2.78],
  [6.65,-2.95],[12.30,-2.87],[12.19,5.31],[12.09,5.32],[12.07,7.93],
  [14.22,9.97],[14.08,12.99],[12.88,14.16],[12.04,14.95],[12.03,17.65],
  [8.01,17.65],[8.01,18.31],[6.91,18.32],[6.91,18.05],[-16.70,18.05],
  [-16.64,13.36],[-18.19,13.37],[-18.37,9.31],[-16.64,9.29],[-16.59,4.51],
  [-14.75,4.52],[-14.84,1.84],[-15.02,1.84],
];

function roofed(plan,planes) {
  let solid=prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
const southPitch=[-.002,.675,4.656];
const northPitch=[.003,-.683,20.133];
const nave=range(-16.75,4.45,7.65,18.19,[southPitch,northPitch]);
const choir=roofed([
  [6.82,4.48],[10.78,4.48],[12.22,7.85],[14.34,9.91],[14.20,13.12],
  [12.10,15.10],[12.11,18.31],[6.82,18.36],
],[southPitch,northPitch,[-.668,.009,19.409],[-.502,-.621,25.214]]);
const vestry=range(6.54,-3.02,12.39,5.87,[[.709,.007,-1.379],[-.700,-.003,12.093]]);
const eastLink=range(7.46,5.04,12.26,9.50,[[.005,.051,3.794]]);
const northLink=range(7.15,14.21,12.17,18.39,[[.004,-.071,5.268]]);
const gallery=range(-15.13,.77,7.21,5.03,[[.002,.024,2.373]]);
const rectory=range(-15.07,-8.33,-6.02,2.15,[
  [.010,-1.002,9.503],[-.003,1.026,15.975],[-.786,-.005,2.617],[.797,.010,19.485],
]);
const neighboringRoofs=union([nave,choir,vestry,eastLink,northLink,gallery,rectory])
  .intersect(prism(outline,base,z(24)));

const square=r=>rect(tx-r,ty-r,tx+r,ty+r);
function octagon(radius) {
  return Array.from({length:8},(_,index)=>{
    const a=(index+.5)*Math.PI/4;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  });
}
function frame(lower,upper,lowerNap,upperNap) {
  return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
}

const tower=prism(rect(-18.28,9.30,-13.80,13.39),base,z(14.55));
const towerCoping=frame(square(1.95),square(2.45),13.97,14.61);
const clockBase=frame(square(2.32),square(2.05),14.49,15.15);
const clockStage=prism(square(2.04),z(14.98),z(16.70));
const belfry=prism(octagon(2.02),z(16.42),z(21.28));
const belfryEaves=frame(octagon(2.02),octagon(2.18),20.96,21.38);
const spireFoot=frame(octagon(2.12),octagon(1.70),21.28,22.80);
const spire=hull([...ring3(octagon(1.73),z(22.68)),apex]);

// Plaatselijke hoekpijlers beëindigen de vierkante klokverdieping.
const turrets=[];
for (const dx of [-1,1]) {
  for (const dy of [-1,1]) {
    const x=tx+dx*1.62, y=ty+dy*1.62;
    const plan=rect(x-.48,y-.48,x+.48,y+.48);
    turrets.push(frame(rect(x-.32,y-.32,x+.32,y+.32),rect(x-.50,y-.50,x+.50,y+.50),15.04,15.46));
    turrets.push(prism(plan,z(15.44),z(16.57)));
    turrets.push(hull([...ring3(plan,z(16.46)),[x,y,z(17.23)]]));
  }
}

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const section=[
    [-width/2,sill],[width/2,sill],
    ...Array.from({length:7},(_,i)=>[
      width/2*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
    ]),
  ];
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,2.02*(depth+.25))]);
}
function pier([x,y],[nx,ny],width,reach,knee,top) {
  return hull([[-.22,base],[reach,base],[reach,z(knee)],[-.19,z(top)]].flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
}
function detail([x,y],[nx,ny],width,height,level,reach) {
  const point=([s,d,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(level+h)];
  const half=width/2;
  return hull([
    [-half,-.24,0],[half,-.24,0],[-half,reach,reach+.24],[half,reach,reach+.24],
    [-half,reach,height],[half,reach,height],[0,-.24,height+.38],
  ].map(point));
}
const architecturalWork=[
  pier([-16.63,4.63],[-.72,-.70],.96,.29,7.26,8.48),
  pier([-16.66,17.86],[-.73,.68],.96,.31,7.23,8.43),
  pier([7.47,4.57],[0,-1],.96,.34,7.95,9.13),
  pier([7.45,18.05],[0,1],.96,.32,7.96,9.12),
];
for (const x of [-11.75,-7.12,-2.52,2.08]) {
  architecturalWork.push(pier([x,4.53],[0,-1],.94,.18,6.99,7.74));
  architecturalWork.push(pier([x,18.04],[0,1],.93,.19,7.01,7.80));
}
architecture();

function architecture() {
  const bump=1.59;
  // Twee kleine schoorstenen staan tegen de flanken van het schilddak.
  architecturalWork.push(prism(rect(-10.31,1.10,-9.41,2.01),z(6.6),z(10.24)));
  architecturalWork.push(prism(rect(-9.45,-6.29,-8.50,-5.34),z(8.35),z(10.18)));
  architecturalWork.push(detail([-13.42,-3.21],[-1,0],1.18,1.56,7.96,.28));
  // Vier dakkapelletjes, tegen de hellende voet vlak onder het middendeel van de spits.
  for (const i of [0,2,4,6]) {
    const a=i*Math.PI/4;
    const nx=Math.cos(a), ny=Math.sin(a);
    architecturalWork.push(detail([tx+nx*(bump-.21),ty+ny*(bump-.21)],[nx,ny],.91,1.09,23.64,.15));
  }
}

const relief=[
  niche([-18.28,11.39],[-1,0],1.88,.18,3.10,.77,.50),
  niche([-18.28,11.38],[-1,0],1.03,5.24,9.40,.49,.43),
  niche([-16.64,7.32],[-1,0],1.74,2.82,5.41,.84,.42),
  niche([-16.69,15.41],[-1,0],1.72,2.84,5.40,.86,.42),
  niche([14.17,11.40],[1,0],1.72,2.48,7.68,.77,.37),
  niche([13.15,13.91],[.69,.72],1.49,2.43,7.50,.72,.36),
  niche([13.06,8.92],[.73,-.69],1.44,2.49,7.44,.72,.36),
  niche([-14.97,-3.39],[-1,0],1.16,.22,2.58,.04,.32),
];
for (const x of [-14.06,-9.51,-4.91,-.31,4.28]) {
  relief.push(niche([x,4.51],[0,-1],1.70,2.71,5.95,.83,.44));
  relief.push(niche([x,18.05],[0,1],1.72,2.58,5.96,.83,.44));
}
for (const y of [-6.38,-3.38,-.36]) {
  relief.push(niche([-14.96,y],[-1,0],1.34,3.95,6.33,.04,.29));
  if (y!==-3.38) relief.push(niche([-14.96,y],[-1,0],1.30,1.12,3.15,.04,.29));
}
for (const x of [-12.12,-8.61]) {
  for (const [sill,top] of [[.98,3.2],[4.07,6.33]]) {
    relief.push(niche([x,-8.25],[0,-1],1.20,sill,top,.04,.29));

  }
}
for (let i=0;i<4;i++) {
  const a=i*Math.PI/2;
  const nx=Math.cos(a), ny=Math.sin(a);
  const position=r=>[tx+nx*r,ty+ny*r];
  // Alleen de vier rechte zijden dragen galmnissen, met gesloten achterwand.
  relief.push(niche(position(2.02*Math.cos(Math.PI/8)),[nx,ny],1.06,16.91,20.04,.55,.44));
  relief.push(niche(position(2.04),[nx,ny],1.28,15.04,15.60,.57,.20));
}
const model=union([neighboringRoofs,tower,towerCoping,clockBase,clockStage,belfry,belfryEaves,
  spireFoot,spire,...turrets,...architecturalWork]).subtract(union(relief));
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
    name:'St. Jan-Geboortekerk (Kudelstaart)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-21,-9],[-21,-5],[-21,0],[-21,4],[-21,8],[-21,13],[-21,17],[-17,20],
      [-13,20],[-9,20],[-5,20],[-1,20],[3,20],[7,20],[11,20],[16,17],[16,13],[16,9],[16,5],
      [16,0],[16,-6],[13,-10],[8,-10],[4,-10],[0,-9],[-4,-8],[-8,-10],[-12,-10],[-17,-10]],
    replacesBuildings:['NL.IMBAG.Pand.0358100019099412'],
    description:'Driebeukige Sint Jan-Geboortekerk met driezijdig koor, half ingebouwde toren met achtkantige lantaarn en verbonden pastorie.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:12.38,towerTipNapM:31.92,bagFootprintM2:598.12},
    sources:[
      'https://www.aalsmeer.nl/bewonersinitiatieven-kudelstaart',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0098.php',
      'https://rkkerkkudelstaart.nl/',
      'https://commons.wikimedia.org/wiki/File:1433_Kudelstaart,_Netherlands_-_panoramio_(2).jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0358100019099412',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
