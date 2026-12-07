import { Manifold, box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-meerkerk';
const origin = [128191, 437069];
const angle = 8.5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.504;
const base = -0.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(35)));
}
function taper(from,to,lo,hi) {
  return hull([...ring3(from,relative(lo)),...ring3(to,relative(hi))]);
}
function opening(x,y,along,inside,width,bottom,top,depth) {
  const r=width/2;
  const outline=[[-r,bottom],[r,bottom],[r,top-1.23*r],[.56*r,top-.69*r],[0,top],[-.56*r,top-.69*r],[-r,top-1.23*r]];
  return hull(outline.flatMap(([lateral,nap])=>[-.24,depth].map(d=>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],relative(nap)])));
}
const northTransept=roofed(rect(-4.73,.10,6.70,9.17),[[1.26,.002,15.825],[-1.261,.002,19.532]]);
const southTransept=roofed(rect(-3.74,-8.88,6.50,.24),[[1.26,.002,15.825],[-1.261,.002,19.532]]);
const nave=roofed(rect(.48,-8.07,9.60,5.51),[[-.002,1.287,17.42],[-.008,-1.279,17.928]]);
const choir=roofed([[8.29,-5.06],[17.42,-5.10],[19.79,-4.20],[21.94,-1.87],
  [22.05,1.36],[20.41,3.99],[17.31,5.34],[8.29,5.36]],[
  [-.002,1.287,17.42],[-.008,-1.279,17.928],[-1.089,.666,35.676],[-1.169,-.591,37.398],[-1.32,0,41.02],
]);
const sidePorch=roofed([[6.40,-8.07],[9.62,-8.07],[9.62,-5.26],[7.12,-4.92]],[
  [-.175,1.0,15.549],[-.927,.076,15.7],
]);

const extension=prism(rect(-22.03,-8.16,-3.87,9.16),base,relative(6.78));
const upperRoom=prism(rect(-17.40,-4.45,-4.65,5.31),relative(6.70),relative(9.90));
const roofLights=[];
for (const x of [-15.67,-12.52,-9.38,-6.23]) {
  const bottom=rect(x-.92,-4.01,x+.92,4.87);
  const glazing=rect(x-.70,-3.89,x+.71,4.74);
  roofLights.push(taper(bottom,glazing,9.89,10.36));
}

const towerFoot=rect(-6.21,-1.77,-2.13,3.40);
const towerTop=rect(-6.06,-1.62,-2.28,3.24);
const towerCrown=rect(-6.13,-1.77,-2.16,3.33);
const spire=dome([0,0],[
  [2.00,relative(17.91)],[1.54,relative(20.24)],[.97,relative(24.11)],
  [.40,relative(28.7)],[0,relative(31.95)],
],8).rotate([0,0,22.5]).translate([-4.23,.38,0]);
const tower=union([
  prism(towerFoot,base,relative(13.13)),taper(towerFoot,towerTop,13.07,13.36),
  prism(towerTop,relative(13.30),relative(17.44)),taper(towerTop,towerCrown,17.35,17.75),
  prism(towerCrown,relative(17.75),relative(18.14)),spire,
]);

const buttresses=[];
for (const [x,y,a,l,h] of [
  [6.36,8.94,90,1.32,9.36],[6.46,-8.55,-90,.63,9.89],[9.90,5.13,90,1.04,8.63],[13.46,5.09,90,1.0,8.72],
  [17.02,5.06,90,1.03,8.69],[13.53,-4.83,-90,1.01,8.67],[17.08,-4.85,-90,1.08,8.63],
  [19.97,-3.97,-55,1.02,8.75],[21.73,-1.72,-20,.84,8.78],[21.79,1.54,21,1.16,8.79],[20.0,4.13,42,.92,8.75],
]) {
  const foot=rect(-.32,-.44,l,.44), top=rect(-.29,-.39,l*.30,.39);
  buttresses.push(hull([...ring3(foot,base),...ring3(foot,relative(h-.83)),...ring3(top,relative(h))])
    .rotate([0,0,a]).translate([x,y,0]));
}
const steps=box(-22.55,-5.76,base,-21.91,-2.74,relative(2.77));
const recesses=[];
for (const x of [11.77,15.42]) {
  recesses.push(opening(x,5.34,[1,0],[0,-1],1.66,4.48,9.05,.40));
  recesses.push(opening(x,-5.08,[1,0],[0,1],1.66,4.48,9.05,.40));
}
for(const [x,y,tx,ty] of [[18.71,4.97,.94,-.34],[21.11,2.77,.63,-.78],
  [22.02,-.35,0,1],[20.92,-3.0,.62,.78],[18.66,-4.66,.94,.34]]) {
  const side=y>0 ? [ty,-tx] : [-ty,tx];
  if(x>21.9)side.splice(0,2,-1,0);
  recesses.push(opening(x,y,[tx,ty],side,1.41,4.47,8.60,.43));
}
for(const x of [-1.57,1.52,4.61]) {
  recesses.push(opening(x,9.17,[1,0],[0,-1],1.61,4.58,9.77,.42));
  recesses.push(opening(x,-8.88,[1,0],[0,1],1.60,4.61,9.79,.40));
}
for(const x of [-19.80,-16.2,-12.56,-8.92,-5.9]) {
  recesses.push(opening(x,-8.16,[1,0],[0,1],1.55,3.22,5.68,.37));
  recesses.push(opening(x,9.16,[1,0],[0,-1],1.55,3.22,5.68,.37));
}
for(const [x,y,along,inward] of [
  [-6.06,.80,[0,1],[1,0]],[-2.28,.80,[0,1],[-1,0]],
  [-4.18,-1.62,[1,0],[0,1]],[-4.18,3.24,[1,0],[0,-1]],
]){
  recesses.push(opening(x,y,along,inward,1.08,14.22,16.78,.41));
}
const detailedChurch = union([northTransept,southTransept,nave,choir,sidePorch,extension,upperRoom,tower,steps,...roofLights,...buttresses])
  .subtract(union(recesses));
// Controleer de afgeronde geometrie die GLB en STL werkelijk bevatten.
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));
if(church.decompose().length!==1 || church.genus()!==0) throw new Error('Meer dan één kerkvolume of een ongewenste holte');

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Meerkerk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-23.2,-8.6],[-23.3,-4.2],[-23.3,1.04],[-23.1,6],[-23.17,10.41],[-17.3,10.54],
    [-12.4,10.67],[-7.6,10.55],[-3.14,10.75],[2.49,10.81],[6.9,11.4],[8.35,9.45],[9.02,7.39],
    [13.1,7.51],[16.91,7.47],[20.78,6.24],[23.43,4.11],[24.34,1.23],[23.5,-2.44],[21.93,-5.55],
    [17.5,-7.16],[13.21,-7.2],[11.3,-7.82],[9.73,-9.51],[6.51,-10.03],[1.55,-10.07],[-5.48,-9.55],
    [-10.68,-9.43],[-16.15,-9.46],[-20.91,-9.45]],
  printVerification:{watertight:true,triangles:church.numTri(),supportRequired:false},
  replacesBuildings:['NL.IMBAG.Pand.0707100000373536'],
  description:'Hervormde Kerk met laatgotisch vijfzijdig koor, dwars geplaatst schip, ingesnoerde spits en huidige westelijke uitbreiding.',
  realWorld:{address:'Kerkstraat 3, Meerkerk',monument:28422,construction:'Laatmiddeleeuws koor; schip en toren omstreeks 1832',
    bagRegisteredYear:1595,groundNapM:groundNap,naveRidgeNapM:17.69,highestAhn5NapM:32.18,spireTopNapM:31.95},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/28422','https://hervormdmeerkerk.nl/2018/11/05/over-de-kerk/',
    'https://www.openmonumentendag.nl/monument/nh-kerk-meerkerk/','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_Meerkerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000373536','https://www.ahn.nl/ahn-viewer'],
}});
