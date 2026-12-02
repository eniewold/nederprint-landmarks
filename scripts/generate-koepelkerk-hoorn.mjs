// Koepelkerk in Hoorn. Lokale +X wijst van het koor naar het Grote Noord.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='koepelkerk-hoorn';
const origin=[132696,516980];
const angle=21.6*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.56;
const base=-.76;
const z=nap=>nap-groundNap;
const outline=[
  [-16.60,22.62],[-28.01,22.94],[-29.67,20.35],[-24.65,10.08],[-19.03,-1.07],[-19.22,-1.16],
  [-18.11,-3.44],[-17.90,-3.37],[-17.66,-4.09],[-17.47,-4.04],[-16.08,-6.93],[-16.19,-7.05],
  [-14.79,-9.82],[-14.92,-9.83],[-13.88,-11.90],[-13.72,-11.89],[-12.68,-14.03],[-12.46,-14.21],
  [12.56,-15.30],[12.49,-16.30],[13.24,-16.34],[13.28,-15.33],[14.10,-15.36],[14.09,-16.47],
  [31.02,-16.65],[29.76,-12.40],[30.20,-12.25],[28.70,-7.59],[26.87,-8.15],[26.41,-6.71],
  [26.65,-6.63],[24.67,-.19],[24.36,-.28],[23.93,1.17],[25.81,1.75],[24.46,6.40],
  [23.98,6.23],[22.86,9.44],[22.67,9.47],[22.56,9.93],[21.53,9.91],[-10.49,10.37],
  [-10.53,11.87],[-12.58,11.90],[-12.56,13.26],[-15.08,13.29],[-15.10,11.94],[-17.00,11.96],
];
const footprint=prism(outline,base,z(47));
function roofed(plan,planes) {
  let solid=prism(plan,base,z(36));
  for(const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
function polygon([x,y],r,count=8,phase=Math.PI/8) {
  return Array.from({length:count},(_,i)=>{
    const a=phase+2*Math.PI*i/count;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
function edging(lower,upper,bottom,lip,top) {
  return hull([...ring3(lower,z(bottom)),...ring3(upper,z(lip)),...ring3(upper,z(top))]);
}

const navePlanes=[[.060,1.166,29.418],[-.054,-1.159,23.248]];
const nave=roofed([[1.25,-13.80],[29.90,-13.80],[27.10,-6.73],[24.00,1.23],
  [25.32,6.48],[1.27,6.48]],navePlanes);
const crossPlanes=[[1.124,-.054,29.945],[-1.139,.043,22.392]];
const northArm=range(-9.45,2.50,4.35,10.64,crossPlanes);
const southArm=range(-10.56,-14.84,2.48,-6.14,crossPlanes);
const crossingBase=range(-9.40,-8.17,3.98,4.86,[[0,0,26.28]]);
const choir=roofed([[-19.20,-.94],[-16.08,-7.18],[-13.88,-10.03],[-8.75,-7.36],
  [-7.01,4.48],[-10.72,6.64],[-15.71,5.25],[-19.35,2.50]],[
  [.965,-.534,36.333],[1.064,.442,39.743],[.219,1.078,30.841],[.140,-1.097,25.405],
  [-.054,-1.159,23.248],[.060,1.166,29.418],
]);
const northAisle=range(2.07,5.90,21.46,10.45,[[.064,1.158,7.873],[-.054,-1.159,23.249]]);
const southAisle=range(1.74,-16.63,25.33,-9.18,[[.060,1.166,29.418],[-.054,-1.164,1.755]]);
const choirRoom=range(-22.12,2.51,-8.25,10.67,[[.047,1.027,9.461],[-.044,-1.017,21.816]]);
const chapelSouth=roofed([[-15.54,-8.31],[-12.55,-14.27],[-9.30,-12.55],[-8.35,-7.59]],[
  [1.102,-.013,27.071],[.304,.930,28.945],[-1.102,0,7.30],
]);
const chapterRoofs=[
  range(-11.04,-13.10,-6.86,-8.26,[[1.18,.02,33.15],[-1.20,.04,11.35],[.01,1.18,35.491]]),
  range(-10.78,4.15,-7.13,9.14,[[1.18,0,32.96],[-1.15,0,12.12],[-.088,-1.176,29.263]]),
];
const chapelWalk=range(-21.61,-1.52,-15.58,4.06,[[-.005,-.005,7.857]]);
const lowerNorthHall=roofed([
  [-29.74,20.37],[-25.69,11.73],[-16.72,11.73],[-16.54,22.68],[-28.02,23.01],
],[
  [1.361,-.805,61.064],[.074,1.721,-14.726],[1.446,.726,32.540],
  [-.016,-1.619,40.825],[-1.596,.076,-23.714],[0,0,6.79],
]);
const northPassage=roofed([[-25.53,11.18],[-15.22,10.06],[-9.77,9.80],[-9.84,12.28],
  [-12.44,12.21],[-12.50,13.35],[-15.15,13.36],[-15.21,12.35],[-24.87,12.39]],
  [[-.006,.043,3.877]]);
const sacristySteps=range(-24.32,7.71,-21.50,10.59,[[-.098,.041,13.287],[1.052,.418,33.356]]);
const northStairs=range(18.47,4.20,23.95,10.28,[
  [2.217,-.114,-27.555],[-1.857,-.597,62.236],[-.069,-2.281,37.773],
]);
const southStairs=range(23.62,-16.75,31.05,-11.72,[
  [1.494,-.430,-28.182],[-1.940,-.601,64.340],[.291,2.960,56.463],
]);

const sideGables=[];
for(const [x,a,b] of [[4.77,-9.33,-6.45],[10.49,-9.65,-6.67],[16.00,-9.86,-7.10],[21.60,-10.02,-7.18]]) {
  sideGables.push(range(x-2.64,a,x+2.63,b,[[1.183,0,22.45-1.183*x],[-1.173,0,22.45+1.173*x],
    [.06,1.166,31.65]]));
}
for(const [x,a,b] of [[5.09,.52,3.79],[10.96,.68,4.46],[16.38,1.25,4.18]]) {
  sideGables.push(range(x-2.52,a,x+2.54,b,[[1.20,0,22.44-1.20*x],[-1.16,0,22.44+1.16*x],
    [-.054,-1.159,26.65]]));
}

const drumCentre=[-3.31,-2.61];
const oct=r=>polygon(drumCentre,r);
const drumTransition=hull([
  ...ring3(rect(-10.13,-9.23,3.61,4.00),z(12.30)),
  ...ring3(oct(6.56),z(27.29)),
]);
const drum=prism(oct(6.56),z(26.92),z(35.58));
const drumCornice=edging(oct(6.53),oct(6.80),34.93,35.48,35.64);
const mainDome=hull([
  ...ring3(oct(6.70),z(35.54)),...ring3(oct(6.51),z(37.19)),
  ...ring3(oct(5.86),z(39.21)),...ring3(oct(4.32),z(41.28)),
  ...ring3(oct(2.02),z(42.67)),
]);
const lanternDrum=prism(oct(1.84),z(42.18),z(45.29));
const lanternCap=hull([
  ...ring3(oct(1.78),z(44.94)),...ring3(oct(1.98),z(45.33)),
  ...ring3(oct(1.68),z(45.77)),...ring3(oct(1.16),z(46.23)),
  [drumCentre[0],drumCentre[1],z(46.64)],
]);

const fx=[.9578,.2874];
const fy=[-fx[1],fx[0]];
const frontCentre=[24.85,-3.78];
const frontAt=([o,t])=>[frontCentre[0]+fx[0]*o+fy[0]*t,frontCentre[1]+fx[1]*o+fy[1]*t];
const frontRect=(o0,t0,o1,t1)=>rect(o0,t0,o1,t1).map(frontAt);
const facade=hull([
  ...ring3(frontRect(-2.28,-7.19,.66,7.26),base),
  ...ring3(frontRect(-2.28,-7.19,.66,7.26),z(17.36)),
  [...frontAt([-2.28,.08]),z(25.44)],[...frontAt([.66,.08]),z(25.16)],
]);
const portal=edging(frontRect(.29,-2.23,1.35,2.24),frontRect(.35,-2.48,1.65,2.48),
  4.10,4.69,5.08);
const portalFeet=prism(frontRect(.26,-2.28,1.40,2.30),base,z(4.83));
const tympanum=hull([
  ...ring3(frontRect(.27,-2.40,1.57,2.42),z(4.87)),
  ...[.27,1.57].flatMap(o=>[
    [...frontAt([o,-1.75]),z(5.66)],[...frontAt([o,.01]),z(6.11)],[...frontAt([o,1.75]),z(5.66)],
  ]),
]);

const caps=[];
const towers=[];
const details=[];
const towerCentres=[[22.96,3.58],[27.15,-10.56]];
const towerPhase=Math.atan2(fx[1],fx[0])+Math.PI/8;
for(const c of towerCentres) {
  const ring=r=>polygon(c,r,8,towerPhase);
  const corners=rect(-2.63,-2.63,2.63,2.63).map(([o,t])=>[
    c[0]+fx[0]*o+fy[0]*t,c[1]+fx[1]*o+fy[1]*t,
  ]);
  towers.push(hull([
    ...ring3(corners,base),...ring3(corners,z(17.60)),...ring3(ring(2.79),z(21.85)),
  ]));
  const l=r=>polygon(c,r,8,towerPhase);
  towers.push(prism(l(2.35),z(19.88),z(29.59)));
  caps.push(
    edging(ring(2.19),ring(2.88),20.50,21.81,22.08),
    edging(l(2.30),l(2.53),28.96,29.49,29.71),
    hull([
      ...ring3(l(2.51),z(29.57)),...ring3(l(2.27),z(30.76)),
      ...ring3(l(1.71),z(31.82)),...ring3(l(.75),z(32.66)),[...c,z(33.18)],
    ]),
  );
  for(const turn of [-1,0,1]) {
    const a=Math.atan2(fx[1],fx[0])+turn*Math.PI/4;
    const n=[Math.cos(a),Math.sin(a)];
    details.push(windowNiche([c[0]+2.17*n[0],c[1]+2.17*n[1]],n,1.12,23.14,27.64,.62,.40));
  }
  const front=[c[0]+2.63*fx[0],c[1]+2.63*fx[1]];
  details.push(
    windowNiche(front,fx,1.36,1.35,4.78,.42,.49),
    windowNiche(front,fx,1.82,7.24,14.20,.88,.48),
    oculus([c[0]+2.33*fx[0],c[1]+2.33*fx[1]],fx,.62,17.89),
  );
}
const rearStairCentre=[-13.59,-8.30];
const rearStair=prism(polygon(rearStairCentre,1.55),base,z(12.43));
const rearStairCap=hull([
  ...ring3(polygon(rearStairCentre,1.43),z(12.04)),
  ...ring3(polygon(rearStairCentre,1.56),z(12.43)),
  ...ring3(polygon(rearStairCentre,1.18),z(13.71)),[...rearStairCentre,z(15.10)],
]);
const shell=union([nave,northArm,southArm,crossingBase,choir,northAisle,southAisle,choirRoom,
  chapelSouth,...chapterRoofs,chapelWalk,lowerNorthHall,northPassage,sacristySteps,
  northStairs,southStairs,...sideGables,facade,...towers,rearStair]).intersect(footprint);

function windowNiche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  for(let i=1;i<6;i++) {
    const t=i*Math.PI/6;
    section.push([r*Math.cos(t),spring+rise*Math.sin(t)]);
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,2.15*(depth+.25))]);
}
function oculus([x,y],[nx,ny],r,nap) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,22)
    .map(([s,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...ring(.25,r,0),...ring(-.34,.93*r,1.26)]);
}
function lanternOpening(a) {
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const profile=[[-.48,42.89],[.48,42.89],[.48,43.76],[.32,44.10],
    [0,44.82],[-.32,44.10],[-.48,43.76]];
  return hull([-2.12,2.12].flatMap(d=>profile.map(([s,h])=>[
    drumCentre[0]+nx*d-ny*s,drumCentre[1]+ny*d+nx*s,z(h),
  ])));
}
function domeWindow(a) {
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const facadePoints=[[-.67,36.75],[.67,36.75],[.67,38.69],[.43,39.17],
    [0,39.37],[-.43,39.17],[-.67,38.69]];
  const ring=(d,drop)=>facadePoints.map(([s,h])=>[
    drumCentre[0]+nx*d-ny*s,drumCentre[1]+ny*d+nx*s,z(h+drop),
  ]);
  return hull([...ring(5.87,0),...ring(4.85,.30)]);
}

const domeDormers=[];
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const n=[Math.cos(a),Math.sin(a)];
  details.push(windowNiche(
    [drumCentre[0]+6.04*n[0],drumCentre[1]+6.04*n[1]],n,2.65,27.54,32.78,1.26,.48,
  ));
  domeDormers.push(domeWindow(a));
  if(i%2===0 && i<4) details.push(lanternOpening(a));
  if(i%2===1) {
    details.push(windowNiche([drumCentre[0]+1.70*n[0],drumCentre[1]+1.70*n[1]],n,
      .91,42.89,44.10,.36,.15));
  }
}
details.push(
  windowNiche(frontAt([1.62,0]),fx,3.18,.94,4.92,1.02,1.18),
  windowNiche(frontAt([.64,.03]),fx,4.26,7.16,16.78,2.02,.58),
  ...[-4.3,4.3].map(t=>windowNiche(frontAt([.64,t]),fx,1.25,9.23,15.46,.75,.47)),
  ...[-5.75,-3.41,-.94].map(y=>windowNiche([-19.04-.504*(y+1.07),y],[-.893,-.449],
    1.23,7.65,16.12,.93,.59)),
  ...[-5.57,-3.43,-1.28].flatMap(x=>[
    windowNiche([x,-14.21-.0437*(x+12.46)],[0,-1],1.27,6.44,18.05+(x>-4.5&&x<-2.9?1.17:0),.95,.49),
    windowNiche([x,10.28],[0,1],1.27,6.58,18.07+(x>-4.5&&x<-2.9?1.17:0),.95,.49),
  ]),
  ...[4.97,10.41,16.05,21.30].flatMap(x=>[
    windowNiche([x,x>14?-16.59:-14.21-.0437*(x+12.46)],[0,-1],1.32,3.27,8.52,.62,.43),
    windowNiche([x,10.17-.014*x],[0,1],1.32,3.33,8.55,.62,.43),
  ]),
);

const model=union([shell,drumTransition,drum,drumCornice,mainDome,lanternDrum,lanternCap,
  ...domeDormers,...caps,rearStairCap,portalFeet,portal,tympanum]).subtract(union(details));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==3||parts.length!==1) {
  throw new Error('Verwacht één volume met vier open lantaarnvelden: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'Koepelkerk (Hoorn)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-30,17],[-31,18],[-28,13],[-26,9],[-24,6],[-22,2],[-21,-1],[-20,-4],
      [-18,-7],[-17,-10],[-15,-13],[-12,-16],[-5,-17],[0,-17],[5,-17],[10,-17],[32,-16],
      [32,-13],[31,-11],[30,-7],[28,-3],[27,1],[26,5],[25,8],[23,11],[22,13],[-14,15],
      [-13,21],[-16,24],[-20,25],[-25,25],[-30,23]],
    replacesBuildings:['NL.IMBAG.Pand.0405100000532425'],
    description:'Driebeukige neorenaissancistische kruisbasiliek met schuine straatgevel, twee fronttorens en de grote achtzijdige vieringkoepel met open lantaarn.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:26.40,lanternTipNapM:46.64,
      frontTowerTipNapM:33.18,bagFootprintM2:1295.55},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/333537',
      'https://www.koepelkerkhoorn.nl/',
      'https://www.openmonumentendag.nl/monument/koepelkerk-3/',
      'https://onh.nl/verhaal/st-cyriacus-en-franciscuskerk-koepelkerk-in-hoorn',
      'https://commons.wikimedia.org/wiki/File:Hoorn_Koepelkerk_016.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000532425',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
