import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De grondcontour en de afzonderlijke dakvlakken volgen BAG, 3DBAG en AHN.
// De geleding van de toren, traptoren en gevels volgt de maatvoering van de parochie en foto’s.
const slug='christoforuskerk-schagen';
const origin=[115450,533449];
const angle=-70.7678*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.523;
const base=-.70;
const z=nap=>nap-groundNap;
const outline=[
  [3.49,-9.99],[3.48,-19.65],[12.74,-19.69],[12.78,-10.12],[15.43,-10.15],[17.27,-8.85],
  [17.28,-7.73],[20.34,-7.76],[20.30,-10.92],[28.14,-10.91],[28,-5.31],[20.87,-5.43],
  [20.18,-4.20],[21.93,-2.08],[21.86,.77],[19.86,3.95],[17.63,4.58],[17.53,5.30],
  [17.13,5.40],[17.16,7.95],[15.75,9.39],[15.76,10.20],[13.01,10.13],[12.95,13.80],
  [3.94,14.34],[3.93,10.76],[-22.27,10.81],[-23.14,11.04],[-26.04,11.07],[-28.39,8.94],
  [-28.49,6.06],[-26.61,4.09],[-29.89,4.23],[-29.83,-2.98],[-25.75,-3.08],[-25.71,-4.80],
  [-24.64,-5.59],[-22.92,-5.68],[-22.73,-9.59],
];
const footprint=prism(outline,base,z(30));

function covered([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(30))));
}

const roofs=[
  // Middenschip en vijfzijdige koorsluiting. De goten volgen de regionale dakmetingen.
  covered([-23.20,-5.19,8.48,6.12], [[.0266,1.487,24.836],[-.0235,-1.4871,25.6006]]),
  covered([7.98,-6.49,22.03,6.05], [[-.0215,1.5332,25.3624],[-.0288,-1.5563,25.7532],
    [-1.3003,.0769,46.1753],[-1.3081,.8601,47.4119],[-1.2794,-.9924,46.9718]]),
  // Rechte topgevels aan beide einden van de kruisbeuk.
  covered([3.38,-14.06,15.46,.26], [[1.6945,-.0189,11.0737],[-1.7343,-.0017,39.6136]]),
  covered([3.18,-.21,15.39,14.46], [[1.7022,-.0253,11.0024],[-1.7197,.032,39.5048]]),
  // Lessenaarsdaken boven de zijbeuken.
  covered([-24.12,-10.04,4.41,-4.19], [[.0104,.6613,16.4902]]),
  covered([-24.12,4.67,4.41,11.15], [[-.0096,-.6572,16.7243]]),
  // Doopkapel naast de toren en beide lagere oostkapellen.
  covered([-28.55,3.67,-22.77,11.15], [[.1029,1.8839,3.9214],[-.0237,-1.4875,25.5975],
    [1.1344,-1.0833,51.3063],[1.4636,.185,49.7072],[.7481,1.375,23.0367],[-1.8568,-.5443,-26.3178]]),
  covered([12.83,4.55,17.83,10.29], [[-.3427,-1.1115,25.7538],[-1.1497,.0531,29.0367],[1.28,-.04,-4.61]]),
  covered([12.88,-10.28,18.16,-5.27], [[-.5348,1.0833,28.1273],[-1.0467,.0273,27.8191],[1.28,0,-4.05]]),
  // Sacristie, schakeldeel en de platte uitbouw tegen de zuidelijke dwarsarm.
  covered([19.71,-11.03,28.21,-5.20], [[-.0184,-1.5439,-1.4297],[.0164,1.4507,19.7695],
    [-1.7203,-.0054,54.0714],[1.6911,-.0192,-28.429]]),
  covered([17.15,-7.86,20.44,-4.31], [[-.0006,.0256,3.9201]]),
  covered([3.45,-19.76,12.88,-13.93], [[-.002,.0253,4.8897]]),
];

function face([x,y],nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));
const rect=([x,y],hx,hy)=>[[x-hx,y-hy],[x+hx,y-hy],[x+hx,y+hy],[x-hx,y+hy]];
const squareStage=(centre,sections)=>loft(sections.map(([rx,ry,height])=>[rect(centre,rx,ry),height]));
const wallRing=(p,width,back,out)=>[p(-width/2,back),p(width/2,back),p(width/2,out),p(-width/2,out)];
function wallLoft(p,sections) {
  return loft(sections.map(([w,back,out,height])=>[wallRing(p,w,back,out),height]));
}
function steepRoof(centre,sections) {
  const ring=r=>r?circle(centre,r,8,Math.PI/8):[centre];
  return union(sections.slice(1).map(([r1,z1],i)=>loft([[ring(sections[i][0]),sections[i][1]],[ring(r1),z1]])));
}

const tower=[-26.16,.60];
const towerCore=[
  squareStage(tower,[[3.64,3.56,groundNap+base],[3.64,3.56,13.22],[3.53,3.45,16.76]]),
  squareStage(tower,[[3.53,3.45,16.70],[3.45,3.38,24.73]]),
  squareStage(tower,[[3.45,3.38,24.68],[3.45,3.38,33.64]]),
  squareStage(tower,[[3.48,3.40,16.27],[3.62,3.54,16.47],[3.62,3.54,16.68],[3.52,3.44,16.89]]),
  squareStage(tower,[[3.38,3.32,24.29],[3.60,3.55,24.59],[3.60,3.55,24.84],[3.44,3.38,25.03]]),
  squareStage(tower,[[3.39,3.32,33.17],[3.72,3.67,33.64],[3.73,3.67,33.91]]),
];

const spireCentre=[-26.23,1.14];
const spire=[
  loft([[rect(tower,3.71,3.64),33.82],[circle(spireCentre,2.95,8,Math.PI/8),37.42]]),
  steepRoof(spireCentre,[[2.95,37.42],[2.12,44.80],[1.54,49.75],[.69,55.70],[0,58.62]]),
];

function buttress(p,width,depth,knee,top) {
  return wallLoft(p,[[width,-.34,depth,groundNap+base],[width,-.34,depth,knee],[width*.91,-.30,.04,top]]);
}
const piers=[];
for (const x of [-21.12,-16.37,-11.61,-6.88,-2.04,2.89]) {
  const taper=(x+22.73)*.011;
  piers.push(buttress(face([x,-9.59-taper],0,-1),.93,.48,6.08,8.91),
    buttress(face([x,10.79],0,1),.93,.47,6.55,9.13));
}
for (const [p,n] of [
  [[4.07,13.90],[0,1]],[[12.80,13.81],[0,1]],
  [[4.04,-14.0],[0,-1]],[[12.68,-14.0],[0,-1]],
]) {
  piers.push(buttress(face(p,...n),1.13,.52,11.88,16.10));
}
for (const [p,n] of [
  [[20.18,-4.20],[.81,-.59]],[[21.93,-2.08],[.97,-.25]],
  [[21.86,.77],[.94,.34]],[[19.86,3.95],[.58,.81]],
]) piers.push(buttress(face(p,...n),.92,.52,11.02,16.00));

for (const [nx,ny] of [[-1,0],[1,0],[0,1],[0,-1]]) {
  for (const t of [-2.88,2.88]) {
    const p=face([tower[0]+nx*3.47-ny*t,tower[1]+ny*3.43+nx*t],nx,ny);
    piers.push(wallLoft(p,[
      [1.13,-.54,.56,groundNap+base],[1.13,-.54,.56,11.2],[1.00,-.52,.40,16.5],
      [.94,-.44,.25,24.72],[.78,-.44,.19,29.04],[.65,-.42,-.01,30.50],
    ]));
  }
}

const stairCentre=[-24.18,-4.05];
const stairRing=r=>circle(stairCentre,r,8,Math.PI/8);
const stairs=[
  squareStage(stairCentre,[[1.31,1.13,groundNap+base],[1.29,1.12,20.85]]),
  prism(stairRing(1.48),base,z(23.62)),
  loft([[stairRing(1.42),23.37],[stairRing(1.61),23.69],[stairRing(1.55),23.92]]),
  steepRoof(stairCentre,[[1.50,23.84],[.96,24.97],[.45,26.88],[0,28.08]]),
];

function opening(p,width,sill,shoulder,head,depth=.49,outside=.56,round=false) {
  const w=width/2,k=round?.84:.56;
  const shape=[[-w,sill],[w,sill],[w,shoulder],[k*w,head-.38*(head-shoulder)],
    [0,head],[-k*w,head-.38*(head-shoulder)],[-w,shoulder]];
  return hull([-depth,outside].flatMap(d=>shape.map(([u,nap],i)=>[
    ...p(u,d),z(nap+(i>1?1.19*d:0)),
  ])));
}
function edge([a,b]) {
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
  return face([(a[0]+b[0])/2,(a[1]+b[1])/2],dy/l,-dx/l);
}
const cuts=[];
for (const [nx,ny] of [[-1,0],[1,0],[0,1],[0,-1]]) {
  const at=(u,depth=0)=>face([tower[0]+nx*(3.46+depth)-ny*u,tower[1]+ny*(3.39+depth)+nx*u],nx,ny);
  cuts.push(opening(at(0),1.62,25.48,30.18,32.36,.63,.52));
  cuts.push(opening(at(0),1.05,25.65,27.15,27.94,.82,.39,true));
  for (const offset of [-2.23,-1.28,1.28,2.23]) {
    cuts.push(opening(at(offset),.72,25.45,30.37,31.59,.42));
  }
  for (const offset of [-1.91,-.61,.61,1.91]) {
    cuts.push(opening(at(offset,.02),Math.abs(offset)>1?1.19:.90,18.61,22.05,24.17,.54));
  }
}
const front=(u)=>face([-29.80,.60+u],-1,0);
cuts.push(opening(front(0),2.11,.48,3.30,4.08,.72,.48,true));
cuts.push(opening(front(0),2.60,6.30,12.82,15.32,.68));
for (const u of [-2.09,2.09]) cuts.push(opening(front(u),.88,6.46,12.09,13.09,.46));
for (const u of [-1.91,0,1.91]) cuts.push(opening(front(u),1.37,15.91,17.29,18.36,.46));
for (const po of [
  [-24.19,-5.42,0,-1],[-25.47,-4.05,-1,0],
]) {
  const [x,y,nx,ny]=po;
  cuts.push(opening(face([x,y],nx,ny),.64,16.13,21.21,22.75,.39));
}

for (const x of [-18.76,-13.93,-9.22,-4.45,.34]) {
  for (const side of [-1,1]) {
    const y=side>0?10.78:-9.71-.011*(x+20);
    const inner=side>0?5.85:-4.90;
    cuts.push(opening(face([x,y],0,side),1.78,2.66,6.75,8.03,.62));
    cuts.push(opening(face([x,inner],0,side),1.66,13.53,16.27,17.95,.49,.79));
  }
}
for (const [a,b] of [
  [[20.18,-4.20],[21.93,-2.08]],[[21.93,-2.08],[21.86,.77]],[[21.86,.77],[19.86,3.95]],
  [[19.86,3.95],[17.63,4.58]],[[17.28,-7.73],[20.18,-4.20]],
]) cuts.push(opening(edge([a,b]),1.92,5.10,13.51,16.70,.57));
for (const [y,n] of [[14.10,1],[-14.025,-1]]) {
  const p=face([8.25,y],0,n);
  cuts.push(opening(p,3.95,5.04,13.52,16.54,.63,.65));
  for (const dx of [-2.53,2.53]) cuts.push(opening(face([8.25+dx,y],0,n),.91,5.10,12.77,14.59,.33,.72));
  for (const dx of [-1.62,0,1.62]) {
    const centre=[8.25+dx,y];
    cuts.push(opening(face(centre,0,n),.94,18.01,19.21,dx===0?22.10:20.43,.40,.55));
  }
}
for (const e of [
  [[-28.49,6.06],[-28.39,8.94]], [[-28.39,8.94],[-26.04,11.07]],
  [[15.43,-10.15],[17.27,-8.85]], [[17.16,7.95],[15.75,9.39]],
]) {
  const p=edge(e);
  cuts.push(opening(p,1.44,2.61,6.75,8.31,.48,.56));
}

const roofDormers=[];
function slopeDormer(x,y,nx,ny,floor) {
  return wallLoft(face([x,y],nx,ny),[[1.02,-.92,-.28,floor-1.85],
    [1.02,-.92,.31,floor+.29],[.16,-.90,.19,floor+1.39]]);
}
for (const x of [-17.2,-11.6,-6.9,-1.63]) {
  roofDormers.push(slopeDormer(x,-3.37,0,-1,20.06),slopeDormer(x,3.62,0,1,20.30));
}
for (const y of [-9.64,9.23]) {
  roofDormers.push(slopeDormer(5.96,y,-1,0,21.16),slopeDormer(10.91,y,1,0,20.82));
}

const silhouette=union([
  prism(outline,base,z(2.16)),...roofs,...towerCore,...spire,...stairs,...piers,...roofDormers,
]);
const landmark=silhouette.subtract(union(cuts));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Christoforuskerk (Schagen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints:[[-31.4,-3.8],[-32.0,1],[-31.4,5],[-29.6,9.4],[-27,12],[-22,12.8],[-18,12.2],[-13,12.2],
      [-8,12.3],[-3,12.3],[1.6,12.7],[3,15.7],[7,15.8],[13,15.3],[16.4,12.2],[18,10.3],[21.8,5],[23.4,1],
      [24.4,-4],[29.5,-5.4],[29.5,-11],[25,-12.3],[20,-12.5],[16,-12.7],[14.5,-17],[11,-21],
      [6,-21],[2.1,-19],[1.8,-12],[-3,-11.5],[-8,-11.5],[-12,-11.6],[-17,-11.4],[-21,-11.2]],
    replacesBuildings:['NL.IMBAG.Pand.0441100000010442'],
    description:'Neogotische kruisbasiliek van Alfred Tepe met vijfzijdig koor, rechte transeptgevels, traptoren en hoge ingesnoerde naaldspits.',
    realWorld:{
      nationalMonument:33058, construction:'1881–1883', architect:'Alfred Tepe', bagFootprintM2:1121.22,
      groundNapM:groundNap, churchRoofRidgeNapM:25.25, towerCopingNapM:33.91,
      towerRoofTipNapM:58.62, ahnHighestTowerReturnNapM:58.964,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33058',
      'https://www.rkkerkschagen.nl/historie/',
      'https://www.rkkerkschagen.nl/het-kerkgebouw/',
      'https://commons.wikimedia.org/wiki/Category:Christophoruskerk_(Schagen)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0441100000010442',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
