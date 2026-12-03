import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'sint-bonifatiuskerk-zaandam';
const groundNap = -0.15;
const base = -0.68;
const h = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,z])=>{
    const magnitude = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/magnitude,b/magnitude,-1/magnitude],-h(z)/magnitude);
  },prism(outline,base,40));
}
const roofBox = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const mainRoof = [[0.001,1.204,17.763],[-0.003,-1.204,27.400]];
const northAisle = [[-0.001,-0.664,18.141]];
const southAisle = [[0.004,0.652,12.794]];
const crossRoof = [[1.21,-0.005,14.779],[-1.208,0.003,30.427]];
const easternChancel = [[19.52,-2.14],[23.74,-2.3],[27.73,-1.75],[30.13,0.70],
  [30.11,6.69],[27.13,9.01],[23.28,9.39],[19.63,9.40]];
const rearBlock = [[24.25,-6.73],[35.96,-6.75],[36.08,0.37],[34.55,0.38],[34.55,0.96],
  [36.77,0.93],[36.78,4.58],[34.57,4.61],[34.57,9.31],[24.28,9.73]];
const outerRearWing = [[25.0,9.34],[39.58,8.73],[39.58,10.36],[40.78,10.33],
  [40.80,14.39],[39.58,14.60],[25.06,14.53]];
const presbytery = [[-31.71,-23.13],[-13.73,-23.14],[-13.68,-9.00],[-31.55,-8.89],
  [-31.71,-11.15]];

function pointedCut(x,y,axis,bottom,width,tall,depth = 0.47,shoulder = 1.24) {
  const half = width/2;
  const spring = tall-half*shoulder;
  const outline = [[-half,0],[half,0],[half,spring],[half*0.68,tall-half*0.42],
    [0,tall],[-half*0.68,tall-half*0.42],[-half,spring]];
  const near = outline.map(([a,b])=>[a,b,-0.23]);
  const far = outline.map(([a,b])=>[a*0.91,Math.max(0,b-(depth+0.23)*1.21),depth]);
  return hull([...near,...far]).rotate([90,0,axis]).translate([x,y,h(bottom)]);
}
function roseCut(x,y,axis,bottom,diameter,depth=0.40) {
  const radius = diameter/2;
  const outline=Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [radius*Math.cos(a),radius+radius*Math.sin(a)];
  });
  const near=outline.map(([a,b])=>[a,b,-0.24]);
  const far=outline.map(([a,b])=>[a*0.87,Math.max(0,b-(depth+0.24)*1.22),depth]);
  return hull([...near,...far]).rotate([90,0,axis]).translate([x,y,h(bottom)]);
}
function pier(x,y,axis,projection,top) {
  const lower=rect(-0.49,-0.30,0.49,projection);
  const mid=rect(-0.47,-0.30,0.47,projection*0.67);
  const head=rect(-0.44,-0.30,0.44,projection*0.36);
  return hull([...ring3(lower,base),...ring3(lower,h(3.35)),
    ...ring3(mid,h(6.26)),...ring3(head,h(top))]).rotate([0,0,axis]).translate([x,y,0]);
}
const volumes = [
  roofBox(-21.13,-1.92,25.15,9.52,mainRoof),
  roofBox(-20.58,9.25,25.56,14.63,northAisle),
  roofBox(-25.26,-6.61,25.33,-1.43,southAisle),
  roofed([[-20.42,-8.96],[27.44,-9.0],[27.42,-6.30],[-20.42,-6.30]],[[0,0.034,3.783]]),
  roofBox(0.35,-6.79,12.04,15.39,crossRoof),
  roofed(easternChancel,[...mainRoof,[-0.964,-0.753,48.458],
    [-1.011,0.605,44.131],[-1.148,-0.081,50.010]]),
  roofed(rearBlock,[[-0.006,0.001,5.997]]),
  roofed(outerRearWing,[[-0.003,-1.102,20.892],[-0.002,1.114,-4.943],[-1.057,0.023,46.488]]),
  roofBox(27.27,-8.97,30.16,-6.68,[[0.006,-0.017,4.045]]),
  roofBox(-22.16,-8.98,-19.40,-6.67,[[0.023,0.102,5.622]]),
  roofed(presbytery, [[0.001,0.004,12.951], [1.355,-0.008,52.079], [0.002,-1.348,-2.816]]),
  roofBox(-31.66,-15.19,-13.72,-8.87,[[0.002,-1.348,-2.816],[0.001,1.10,28.27],
    [1.355,-0.008,52.079],[-1.31,0.006,-4.15]]),
  roofed([[-31.45,-8.96],[-33.39,-10.51],[-33.38,-13.38],[-31.60,-15.27],[-30.31,-14.95],[-30.55,-9.01]],
    [[0.90,0.983,53.01],[0.955,-0.972,30.835],[0,0,14.05]]),
  roofBox(-24.44,-27.65,-19.15,-23.04,[[0.002,0.007,4.939]]),
  roofBox(-19.28,-27.04,-13.74,-23.03,[[-0.006,0.016,2.973]]),
  roofBox(-13.81,-19.15,-10.68,-12.97,[[-0.013,0.001,4.554]]),
  roofed([[-29.14,6.92],[-28.92,1.19],[-25.51,1.11],[-25.47,6.96]], [[-0.16,0.89,6.91],[-0.16,-0.89,14.05]]),
  roofed([[-27.06,12.90],[-27.03,10.59],[-25.53,9.20],[-24.51,10.58],[-24.52,12.89],[-25.12,14.64]],
    [[1.25,1.05,27.67],[1.19,-1.10,51.70],[-1.20,0.18,-21.38]]),
];
for (const x of [-18.04,-13.54,-8.90,-4.02,16.91,22.26]) {
  volumes.push(pier(x,14.6,0,0.77,6.39),pier(x,-6.63,180,0.79,7.90));
}
for (const [x0,x1,planes] of [[-25.27,-19.49,[[1.46,0,48.81],[-1.44,0,-16.04]]],
  [0.48,12.04,crossRoof]]) {
  if(x0<0){
    volumes.push(roofBox(x0,9.03,x1,14.65,planes));
    volumes.push(roofBox(x0,-6.78,x1,-1.33,[[1.47,0,49.29],[-1.41,0,-15.54]]));
  } else {
    volumes.push(roofBox(x0,14.94,x1,15.43,planes.map(([a,b,z])=>[a,b,z+0.25])));
  }
}

// Westtoren met twee ongelijke traptorens en vier frontalen bij de naaldspits.
const tx=-22.53, ty=4.03;
const towerRect=(length,width)=>rect(tx-length/2,ty-width/2,tx+length/2,ty+width/2);
const polygon=(x,y,width)=>{
  const radius=width/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,index)=>{
    const angle=Math.PI/8+index*Math.PI/4;
    return [x+radius*Math.cos(angle),y+radius*Math.sin(angle)];
  });
};
const loft=(lower,upper,bottom,top)=>hull([
  ...ring3(lower,h(bottom)),...ring3(upper,h(top)),
]);
volumes.push(
  prism(towerRect(6.85,8.82),base,h(24.67)),
  loft(towerRect(6.80,8.78),towerRect(6.53,8.50),24.52,25.39),
  prism(towerRect(6.51,8.48),h(25.24),h(27.51)),
  loft(towerRect(6.47,8.44),polygon(tx,ty,5.48),27.41,29.24),
  loft(polygon(tx,ty,5.47),polygon(-22.57,4.02,3.91),29.17,34.92),
  loft(polygon(-22.57,4.02,3.92),polygon(-22.62,3.98,2.36),34.82,42.23),
  hull([...ring3(polygon(-22.62,3.98,2.37),h(42.15)),[-22.60,3.92,h(54.98)]]),
);
for (const chamber of [
  {x:-26.23,y:7.17,w:2.91,cap:24.73,tip:34.27},
  {x:-25.52,y:0.21,w:2.64,cap:20.80,tip:27.63},
]) {
  const ring=polygon(chamber.x,chamber.y,chamber.w);
  volumes.push(prism(ring,base,h(chamber.cap)),
    hull([...ring3(ring,h(chamber.cap-0.12)),[chamber.x,chamber.y,h(chamber.tip)]]));
}
for(const [x,y,angle] of [[tx-2.85,ty,90],[tx+2.85,ty,-90],[tx,ty+3.46,0],[tx,ty-3.46,180]]){
  const front=roofBox(-0.72,-0.39,0.72,0.56,[[0.66,0,31.0],[-0.66,0,31.0]]);
  const buttress=front.trimByPlane([0,0,1],h(24.00)).rotate([0,0,angle]).translate([x,y,0]);
  volumes.push(buttress);
}

// Lage, steil aankappende dakkapellen aan beide zijden van de hoofdbeuk.
for (const x of [-17.19,-11.04,-5.24,15.52,20.72]) {
  const near = [[x-0.60,0.99],[x+0.60,0.99],[x+0.58,2.0],[x-0.58,2.0]];
  const far = [[x-0.60,6.04],[x+0.60,6.04],[x+0.58,6.99],[x-0.58,6.99]];
  volumes.push(
    hull([...ring3(near,h(18.46)),[x,1.0,h(21.54)],[x,2.0,h(21.55)]]),
    hull([...ring3(far,h(18.45)),[x,6.04,h(21.54)],[x,6.99,h(21.55)]]),
  );
}
const cuts = [
  pointedCut(-29.03,4.10,90,0.70,2.38,4.51,0.51),
  pointedCut(-25.96,4.06,90,9.32,2.88,6.65,0.57),
  roseCut(-25.97,4.06,90,16.63,2.66,0.55),
  roseCut(6.46,15.43,0,12.84,2.08,0.44),
  roseCut(6.47,-6.81,180,12.84,2.08,0.44),
];
for(const x of [-16.11,-11.17,-6.52,-1.62,15.03,19.41]){
  cuts.push(pointedCut(x,14.62,0,3.20,1.62,4.43),pointedCut(x,-6.66,180,3.38,1.60,4.41));
  cuts.push(pointedCut(x,9.51,0,12.11,1.28,3.02,0.32),pointedCut(x,-1.92,180,12.18,1.28,3.01,0.32));
}
cuts.push(pointedCut(23.08,14.62,0,3.20,1.62,4.43),pointedCut(23.08,-6.66,180,3.38,1.60,4.41));
for(const [x,y,angle] of [[23.87,-1.99,180],[27.36,-1.83,-170],[30.08,2.14,-90],
  [30.12,5.69,-90],[27.65,8.55,-48]]){
  cuts.push(pointedCut(x,y,angle,9.14,1.28,4.84,0.45));
}
for(const [x,y,angle] of [[tx-3.25,ty,90],[tx+3.25,ty,-90],[tx,ty+4.23,0],[tx,ty-4.23,180]]){
  cuts.push(pointedCut(x,y,angle,21.07,1.62,4.11,0.55));
}
for(const [x,y] of [[-31.72,-20.67],[-31.72,-17.30],[-33.39,-11.73]]){
  cuts.push(pointedCut(x,y,90,1.72,1.08,2.47,0.33,0.57));
  cuts.push(pointedCut(x,y,90,5.28,1.11,2.27,0.35,0.60));
}
for(const x of [-28.61,-24.12,-19.70,-15.51]){
  cuts.push(pointedCut(x,-23.13,180,3.04,1.20,2.41,0.31,0.55));
}

let church=union(volumes);
for(const cut of cuts)church=church.subtract(cut);
console.log('Overhang',downFaces(church,base));
if(church.decompose().length!==1)throw new Error('Kerk bestaat uit losse delen');

const angle=29.40*Math.PI/180;
await writeLandmark({
  slug,base,nodes:[['building:kerk-en-pastorie',church]],
  catalog:{
    name:'Sint-Bonifatiuskerk (Zaandam)',
    origin:[116891,495007],
    xAxis:[Math.cos(angle),Math.sin(angle)],
    groundHeight:groundNap,
    groundOffsetMetres:0,
    groundSamplePoints:[[-30.4,2.1],[-29.49,9.1],[-15.1,16.4],[-6.3,16.4],[8.2,16.6],[18.6,16.6],
      [34.5,16.1],[42.15,10.6],[30.65,-10.1],[13.07,-10.1],[-6.69,-10.0],[-34.34,-15.3]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000000407'],
    description:'Neogotische driebeukige kruisbasiliek met westtoren, twee traptorens, roosvensters, koor en de verbonden pastorie en dienstruimten.',
    realWorld:{
      construction:'1899–1900',
      nationalMonuments:[518043,518044],
      monumentComplex:518042,
      bagFootprintM2:1825.45,
      groundNapM:groundNap,
      mainRidgeNapM:22.60,
      highestAhnReturnNapM:54.856,
      modelledSpireTipNapM:54.98,
    },
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Complexen/518042',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518043',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518044',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000407',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
