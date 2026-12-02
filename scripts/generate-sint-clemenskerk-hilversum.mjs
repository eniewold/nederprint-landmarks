// Sint-Clemenskerk in Hilversum. +X loopt vanaf de Bosdrift naar de absis.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-clemenskerk-hilversum';
const origin=[139862,469635];
const angle=10.5*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=10.80;
const base=-.60;
const z=nap=>nap-groundNap;

const outline = [
  [21.78,4.64],[21.47,5.04],[21.13,5.40],[20.75,5.73],[20.33,6.01],[19.89,6.25],
  [19.37,6.46],[19.47,13.52],[14.27,13.62],[14.28,14.31],[13.89,14.32],
  [13.90,14.69],[13.02,14.71],[13.03,15.09],[10.30,15.14],[10.28,14.10],
  [-.72,14.19],[-.73,14.71],[-6.61,14.74],[-6.61,14.20],[-10.75,14.23],
  [-10.75,14.77],[-11.75,14.80],[-11.78,14.21],[-15.74,14.27],[-15.74,14.54],
  [-20.64,14.53],[-20.99,14.45],[-21.27,14.24],[-21.46,13.93],[-21.52,13.58],
  [-21.59,8.83],[-21.42,8.49],[-21.06,8.24],[-21.15,6.59],[-21.38,6.36],
  [-21.40,4.66],[-21.86,4.64],[-21.91,4.01],[-21.17,3.43],[-21.23,.58],
  [-21.99,-.04],[-22.00,-.81],[-21.53,-.82],[-21.56,-2.34],[-21.20,-2.57],
  [-21.17,-4.30],[-21.61,-4.54],[-21.58,-5.96],[-21.14,-5.95],[-21.12,-7.19],
  [-21.01,-7.73],[-20.80,-8.23],[-20.52,-8.73],[-20.00,-9.27],[-19.50,-9.64],
  [-18.97,-9.89],[-18.30,-10.11],[-17.48,-10.25],[-17.18,-10.28],[-17.19,-11.21],
  [-16.14,-11.22],[-16.13,-10.55],[-15.25,-10.56],[-15.30,-15.35],[-13.28,-15.37],
  [-13.24,-12.84],[-3.62,-12.99],[-3.61,-12.51],[11.00,-12.77],[11.00,-10.97],
  [13.48,-11.02],[13.48,-10.78],[14.20,-10.80],[14.20,-10.50],[14.60,-10.51],
  [14.61,-10.02],[22.24,-10.08],[22.25,-4.11],[20.58,-4.07],[20.55,-2.04],
  [20.95,-1.74],[21.31,-1.39],[21.64,-1.01],[21.92,-.59],[22.16,-.15],
  [22.36,.31],[22.50,.79],[22.59,1.29],[22.63,1.79],[22.62,2.30],
  [22.55,2.79],[22.43,3.28],[22.26,3.76],[22.05,4.21],
];
const footprint=prism(outline,base,z(46));

function roofed(plan,planes) {
  let solid=prism(plan,base,z(43));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
const navePlanes=[[.005,1.665,29.160],[-.007,-1.660,35.266]];
const crossingLongPlanes=[[-.014,1.707,33.460],[-.008,-1.712,39.790]];
const crossingShortPlanes=[[1.690,-.012,26.674],[-1.725,.008,46.700]];
const choirPlanes=[[.006,1.665,29.157],[-.003,-1.663,35.264]];
const nave=range(-17.48,-8.35,-1.18,10.36,navePlanes);
const frontage=range(-22.04,-3.22,-17.35,6.82,[[.006,1.679,25.102],[-.007,-1.667,31.209]]);
const crossingLong=range(-1.37,-6.47,13.22,9.30,crossingLongPlanes);
const crossingShort=range(-1.68,-6.52,14.18,9.24,crossingShortPlanes);
const northArm=range(-2.39,8.84,16.20,15.28,[[1.672,-.013,22.509],[-1.665,.025,41.837]]);
const southArm=range(-2.34,-10.62,12.94,-5.18,[[1.663,-.010,22.474],[-1.673,-.015,41.966]]);
const southLean=range(-3.74,-12.91,14.72,-10.36,[[-.019,1.245,29.24]]);
const choir=range(13.13,-6.57,17.55,9.90,choirPlanes);
const northAisle=range(-17.46,8.61,-1.20,14.89,[[-.007,-1.593,39.723]]);
const southAisle=range(-17.50,-11.32,-2.06,-6.10,[[.007,1.470,32.768]]);
const northEntry=range(-21.61,6.37,-17.29,10.33,[[.557,.009,28.710]]);
const southEntry=range(-21.65,-6.54,-17.34,-3.09,[[.550,-.008,28.647]]);

const hippedAisleBays=[];
for(const [x,top] of [[-13.77,21.32],[-8.83,21.44],[-3.91,21.53]]) {
  hippedAisleBays.push(
    range(x-3.66,9.83,x+2.60,14.30,[[1.54,0,top-1.54*x],[-1.67,0,top+1.67*x],
      [0,1.79,top-1.79*11.52],[0,-1.59,top+1.59*11.52]]),
    range(x-3.65,-10.72,x+2.61,-6.37,[[1.57,0,top-1.57*x],[-1.67,0,top+1.67*x],
      [0,1.49,top+1.49*6.67],[0,-1.80,top-1.80*6.67]]),
  );
}
const maryChapel=range(-21.63,9.58,-17.08,14.62,[
  [1.685,-.005,50.774],[-1.764,.020,-14.065],[.094,1.623,2.040],[-.001,-1.689,38.721],
]);
const smallDoor=range(-15.35,-15.42,-13.21,-10.65,[[.003,-.010,14.122]]);
const northAnnex=range(14.03,9.41,19.51,13.68,[
  [-1.763,-.001,47.825],[-.019,-1.741,37.244],[-.045,1.668,-1.857],[1.40,0,-5.86],
]);
const sacristy=range(15.94,-10.11,22.29,-3.94,[
  [.014,1.541,31.201],[-1.550,.022,50.522],[1.533,-.046,-9.696],[-.008,-1.422,10.192],
]);
const eastLinks=[
  range(12.74,-11.03,14.62,-5.40,[[-.842,.007,31.368]]),
  range(13.91,-10.55,17.58,-4.04,[[-.003,.011,15.606]]),
  range(16.13,-5.08,20.60,-1.96,[[.008,-.021,15.56]]),
  range(17.27,6.36,19.51,9.74,[[.009,.026,12.91]]),
  range(14.05,9.63,16.26,10.62,[[-.038,.003,15.474]]),
];

const apseCentre=[17.77,1.86];
const apseWall=prism(circle(apseCentre,4.99,48),base,z(19.33));
const apseFlare=hull([
  ...ring3(circle(apseCentre,4.72,48),z(18.57)),
  ...ring3(circle(apseCentre,5.07,48),z(19.28)),
  ...ring3(circle(apseCentre,4.59,48),z(20.20)),
]);
const apseCone=hull([
  ...ring3(circle(apseCentre,4.65,48),z(20.02)),
  ...ring3(circle([17.90,1.84],.75,48),z(26.16)),
  [17.90,1.84,z(27.42)],
]);
const baptistery=[
  prism(circle([-17.65,-6.65],3.54,36),base,z(15.04)),
  hull([
    ...ring3(circle([-17.65,-6.65],3.53,36),z(14.91)),
    ...ring3(circle([-17.64,-6.65],2.75,36),z(15.74)),
    ...ring3(circle([-17.60,-6.62],1.45,36),z(16.32)),
    [-17.56,-6.61,z(16.53)],
  ]),
];

const shell=union([nave,frontage,crossingLong,crossingShort,northArm,southArm,southLean,choir,
  northAisle,southAisle,northEntry,southEntry,...hippedAisleBays,maryChapel,smallDoor,northAnnex,
  sacristy,...eastLinks,apseWall,...baptistery]).intersect(footprint);

// Het kegeldak en de luifel steken zichtbaar buiten het metselwerk.
const apseAboveWall=union([apseFlare,apseCone]).intersect(prism([
  [16.43,-3.40],[21.61,-3.40],[23.10,-1.13],[23.10,4.80],
  [20.94,6.93],[16.43,6.93],
],z(18.54),z(28.05)));
const porticoCurve = Array.from({length:13},(_,i)=>{
  const t=i*Math.PI/12;
  return [1.87+2.72*Math.cos(t),z(15.55+1.91*Math.sin(t))];
});
const canopy=hull([
  ...ring3(rect(-20.98,-.81,-20.56,4.56),z(13.34)),
  ...[-22.55,-20.75].flatMap(x=>porticoCurve.map(([y,h])=>[x,y,h])),
]);

const [tx,ty]=[5.90,1.82];
const bellBody=prism(rect(tx-1.47,ty-1.49,tx+1.47,ty+1.49),z(31.50),z(40.10));
const bellSoffit=hull([
  ...ring3(rect(tx-1.43,ty-1.45,tx+1.43,ty+1.45),z(39.66)),
  ...ring3(rect(tx-1.64,ty-1.65,tx+1.64,ty+1.65),z(40.17)),
  ...ring3(rect(tx-1.57,ty-1.58,tx+1.57,ty+1.58),z(40.47)),
  ...ring3(rect(tx-1.22,ty-1.20,tx+1.22,ty+1.20),z(41.04)),
  ...ring3(rect(tx-.71,ty-.69,tx+.71,ty+.69),z(41.47)),
]);
const bellTip=hull([
  ...ring3(rect(tx-.74,ty-.72,tx+.74,ty+.72),z(41.40)),
  ...ring3(rect(tx-.27,ty-.26,tx+.27,ty+.26),z(41.92)),
  [tx,ty,z(42.35)],
]);

function windowNiche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  for(let i=1;i<6;i++) {
    const t=i*Math.PI/6;
    section.push([r*Math.cos(t),spring+rise*Math.sin(t)]);
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0))]);
  return hull([...ring(.23,0),...ring(-depth,2.15*(depth+.23))]);
}

function oculus([x,y],r,nap) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,24).map(([s,h])=>[x-d,y+s,z(h)]);
  return hull([...ring(.23,r,0),...ring(-.32,.93*r,1.13)]);
}

function opening([dx,dy]) {
  const profile=[[-.56,37.32],[.56,37.32],[.56,38.38],[.43,38.67],[0,39.57],
    [-.43,38.67],[-.56,38.38]];
  return hull([-1.85,1.85].flatMap(d=>profile.map(([s,h])=>
    [tx+dx*d-dy*s,ty+dy*d+dx*s,z(h)])));
}

function dormer([x,y],[nx,ny],span,frontNap,peakNap) {
  const w=span/2;
  const polygon=[[-w,frontNap-1.14],[w,frontNap-1.14],[w,peakNap-.50],[0,peakNap],[-w,peakNap-.50]];
  const ring=(d,offset)=>polygon.map(([s,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(h+offset)]);
  return hull([...ring(.15,0),...ring(-1.15,.45)]);
}

const dormers=[];
for(const x of [-13.70,-8.84,-3.97]) {
  dormers.push(
    dormer([x,7.71],[0,1],.97,22.38,24.07),
    dormer([x,-4.09],[0,-1],.97,22.27,23.96),
  );
}
for(const y of [-3.88,7.55]) {
  dormers.push(
    dormer([2.79,y],[-1,0],.98,30.77,32.16),
    dormer([9.11,y],[1,0],.98,30.77,32.16),
  );
}
for(const s of [-1,0,1]) {
  const a=s*.58;
  dormers.push(dormer([17.86+2.31*Math.cos(a),1.85+2.31*Math.sin(a)],
    [Math.cos(a),Math.sin(a)],.91,23.19,24.57));
}
dormers.push(dormer([19.75,-8.50],[0,-1],.97,18.19,19.64));

const details=[
  oculus([-21.29,1.88],1.67,21.18),
  windowNiche([-21.29,1.88],[-1,0],2.84,11.02,14.32,.97,.49),
  windowNiche([-21.23,-4.97],[-1,0],1.50,10.95,13.21,.56,.47),
  windowNiche([-21.24,7.54],[-1,0],1.52,10.94,13.25,.58,.47),
  ...[.52,1.86,3.20].map(y=>
    windowNiche([17.55,y],[1,0],.91,26.82,y===1.86?29.26:28.58,.46,.39)),
  ...[.89,1.88,2.87].map(y=>
    windowNiche([-21.31,y],[-1,0],.63,23.89,y===1.88?25.62:25.04,.34,.34)),
  ...[-.65,.58,1.82,3.06,4.30].map(y=>
    windowNiche([13.22,y],[1,0],.90,31.93-Math.abs(y-1.82)*.39,
      34.93-Math.abs(y-1.82)*1.13,.45,.37)),
  ...[[-1, -10.61],[1,14.13]].flatMap(([sign,y])=>[1.87,3.89,5.90,7.91,9.94].map(x=>
    windowNiche([x,y],[0,sign],1.35,19.04,28.04-Math.abs(x-5.90)*1.73,.74,.43))),
  ...[-14.64,-12.60,-9.70,-7.68,-4.79,-2.84].flatMap(x=>[
    windowNiche([x,x>-6.61?14.73:14.22],[0,1],1.03,13.15,15.69,.55,.44),
    windowNiche([x,-11.32],[0,-1],1.03,13.27,15.95,.55,.44),
  ]),
  ...[-8.65,-6.88].map(y=>windowNiche([22.24,y],[1,0],1.02,11.94,14.13,.42,.38)),
  ...[17.45,19.67].map(x=>windowNiche([x,-10.04],[0,-1],.92,12.04,14.16,.43,.38)),
  windowNiche([-21.51,12.08],[-1,0],1.09,10.89,13.07,.59,.37),
  opening([1,0]),opening([0,1]),
];

for(const a of [-1.35,-.99,-.64,-.29,.06,.41,.76,1.11,1.43]) {
  const dir=[Math.cos(a),Math.sin(a)];
  details.push(windowNiche([apseCentre[0]+4.83*dir[0],apseCentre[1]+4.79*dir[1]],dir,
    1.06,14.03,17.00,.58,.49));
}

const model=union([shell,apseAboveWall,canopy,bellBody,bellSoffit,bellTip,...dormers])
  .subtract(union(details));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==3||parts.length!==1) {
  throw new Error('Verwacht één volume met vier galmopeningen: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'Sint-Clemenskerk (Hilversum)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-25,-8],[-25,-4],[-25,0],[-25,4],[-25,8],[-24,13],[-22,16],[-16,18],
      [-10,18],[-5,18],[0,17],[5,18],[10,18],[14,18],[18,16],[22,14],[25,10],[25,5],[25,0],
      [25,-5],[25,-10],[20,-13],[15,-14],[10,-15],[5,-15],[0,-15],[-6,-15],[-17,-15]],
    replacesBuildings:['NL.IMBAG.Pand.0402100001485697'],
    description:'Neoromaanse en neobyzantijnse pseudobasiliek met getrapte zadeldaken, open houten vieringtoren, halfronde absis en zijkapellen.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:32.30,crossingRidgeNapM:36.71,
      lanternTipNapM:42.35,bagFootprintM2:1113.26},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/506205',
      'https://www.boei.nl/projecten/van-dreiging-tot-sloop-naar-trampolinepark/',
      'https://dudokarchitectuurcentrum.nl/andere-werken/clemenskerk-1914-1922-j-w-a-van-gils/',
      'https://vandeburgtenstrooij.nl/herbestemming/herbestemming-clemenskerk-te-hilversum',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001485697',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
