import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug='zwarte-kerkje-zuidschermer';
const groundNap=-3.02;
const base=-0.59;
const h=nap=>nap-groundNap;
function roofed(plan,planes){
  return planes.reduce((mesh,[a,b,z])=>{
    const magnitude=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/magnitude,b/magnitude,-1/magnitude],-h(z)/magnitude);
  },prism(plan,base,24));
}
function recess({x,y,bearing,sill,width,tall,depth,arched=false}){
  const half=width/2;
  const outline=arched?[
    [-half,0],[half,0],[half,tall-half],[half*.68,tall-half*.28],[0,tall],
    [-half*.68,tall-half*.28],[-half,tall-half],
  ]:[[-half,0],[half,0],[half,tall],[-half,tall]];
  const near=outline.map(([u,v])=>[u,v,-0.22]);
  const far=outline.map(([u,v])=>[u*.92,Math.max(0,v-(0.22+depth)*1.20),depth]);
  return hull([...near,...far]).rotate([90,0,bearing]).translate([x,y,h(sill)]);
}
const churchPlan=[[-3.45,-7.38],[9.96,-7.47],[9.92,7.15],[-3.43,7.19]];
const schoolPlan=[[-10.13,-5.80],[-4.71,-5.90],[-4.71,7.20],[-10.13,7.23]];
const hipPlanes=[[1.230,.001,5.345],[.0,1.248,9.801],[-.006,-1.141,9.694],[-1.238,.019,13.618]];
const schoolPlanes=[[1.172,-.003,11.716],[-1.122,.008,-5.874]];
const glebeWing=rect(-4.81,-4.12,-3.22,7.21);

const pieces=[
  roofed(churchPlan,hipPlanes),
  roofed(schoolPlan,schoolPlanes),
  roofed(glebeWing,[[0,.013,.73]]),
  roofed(rect(2.03,7.05,4.90,8.72),[[1.05,0,-1.17],[-1.05,0,6.11]]),
];
for (const [a,b] of [[-5.86,-4.94],[6.36,7.23]]){
  pieces.push(
    roofed(rect(-9.96,a,-4.87,b),schoolPlanes.map(([x,y,z])=>[x,y,z+.23])),
    box(-8.04,a,h(1.40),-7.12,b,h(3.41)),
  );
}

const tx=3.46;
const ty=-0.10;
const square=(width)=>rect(tx-width/2,ty-width/2,tx+width/2,ty+width/2);
const octagonal=(width)=>{
  const radius=width/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,index)=>{
    const angle=Math.PI/8+index*Math.PI/4;
    return [tx+radius*Math.cos(angle),ty+radius*Math.sin(angle)];
  });
};
const loft=(lower,upper,bottom,top)=>hull([
  ...ring3(lower,h(bottom)),...ring3(upper,h(top)),
]);
pieces.push(
  prism(square(1.67),h(7.92),h(11.57)),
  loft(square(1.65),square(1.82),11.40,11.63),
  loft(square(1.79),octagonal(1.02),11.62,12.12),
  hull([...ring3(octagonal(1.04),h(12.06)),[3.48,-0.12,h(14.32)]]),
);

const openings=[
  {x:3.47,y:8.72,bearing:0,sill:-2.73,width:1.04,tall:2.28,depth:.33,arched:true},
  {x:-4.10,y:7.21,bearing:0,sill:-2.77,width:1.01,tall:2.14,depth:.30},
  {x:-8.81,y:7.23,bearing:0,sill:-2.22,width:.98,tall:1.71,depth:.28},
  {x:-6.03,y:7.21,bearing:0,sill:-2.22,width:.98,tall:1.71,depth:.28},
  {x:-8.84,y:-5.82,bearing:180,sill:-2.22,width:.98,tall:1.66,depth:.30},
  {x:-6.00,y:-5.88,bearing:180,sill:-2.22,width:.98,tall:1.66,depth:.30},
];
for(const x of [-.88,7.34]){
  openings.push(
    {x,y:7.17,bearing:0,sill:-1.80,width:1.07,tall:1.96,depth:.36,arched:true},
    {x,y:-7.42,bearing:180,sill:-1.80,width:1.07,tall:1.96,depth:.36,arched:true},
  );
}
for(const y of [-4.78,4.73]){
  openings.push({x:9.94,y,bearing:-90,sill:-1.77,width:1.12,tall:2.01,depth:.35,arched:true});
}
for(const y of [-4.12,-1.95,.31,2.52,4.80]){
  openings.push({x:-10.13,y,bearing:90,sill:-2.05,width:.92,tall:1.71,depth:.32});
}
for(const [x,y,bearing] of [[tx-.835,ty,90],[tx+.835,ty,-90],[tx,ty+.835,0],[tx,ty-.835,180]]){
  openings.push({x,y,bearing,sill:10.08,width:.91,tall:1.31,depth:.32,arched:true});
}
let church=union(pieces);
for(const opening of openings)church=church.subtract(recess(opening));

console.log('Overhang',downFaces(church,base));
if(church.decompose().length!==1)throw new Error('Kerk bestaat uit losse delen');

const angle=70.97*Math.PI/180;
await writeLandmark({
  slug,base,nodes:[['building:kerk-en-school',church]],
  catalog:{
    name:'Zwarte Kerkje (Zuidschermer)',
    origin:[113846,510912],
    xAxis:[Math.cos(angle),Math.sin(angle)],
    groundHeight:groundNap,
    groundOffsetMetres:0,
    groundSamplePoints:[[-11.3,-4.8],[-11.2,5.8],[-6.3,-6.8],[-6.8,8.09],[-.37,-8.31],
      [-.51,8.42],[6.83,-8.30],[7.87,8.06],[10.98,-6.0],[10.9,6.1]],
    replacesBuildings:['NL.IMBAG.Pand.0458100000002020'],
    description:'Stolpkerk met vierzijdige kap, houten dakruiter en verbonden achttiende-eeuws schoolgebouw met twee tuitgevels.',
    realWorld:{
      originalChurchCirca:1665,
      schoolConstruction:1790,
      masonryRebuilding:1834,
      schoolNationalMonument:389142,
      bagFootprintM2:284.97,
      groundNapM:groundNap,
      mainRoofNapM:9.47,
      highestAhnReturnNapM:14.137,
      modelledSpireTipNapM:14.32,
    },
    sources:[
      'https://www.erfgoedalkmaar.nl/monumentenkaart/zwarte-kerkje/',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/7090',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/389142',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000002020',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
