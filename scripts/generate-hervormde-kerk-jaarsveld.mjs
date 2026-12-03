import { box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-jaarsveld';
const origin = [126869,442414];
const angle = 20.8 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.874;
const base = -.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(23)));
}
function slopeSection(from,to,lo,hi) {
  return hull([...ring3(from,relative(lo)),...ring3(to,relative(hi))]);
}
function arch(x,y,along,inside,width,bottom,top,depth) {
  const r = width / 2;
  const outline = [[-r,bottom],[r,bottom],[r,top-1.11*r],[0,top],[-r,top-1.11*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0], y+lateral*along[1]+d*inside[1], relative(nap)])));
}
const nave=roofed([[-11.66,-5.95],[8.93,-5.94],[8.93,3.98],[-11.27,4.27]],
  [[.012,1.017,14.743],[-.014,-1.029,13.041]]);
const choir=roofed([[8.22,-5.03],[14.65,-4.98],[16.55,-1.84],[16.56,.69],
  [14.74,3.22],[8.23,3.9]],
  [[-.062,-1.361,14.542],[0,1.425,15.283],[-1.314,-.819,31.369],[-1.411,.702,33.767]]);
const annexSouth = roofed([[8.95,-11.90],[14.58,-11.88],[14.60,-4.83],[8.93,-4.87]],
  [[-.826,.001,17.881],[.818,.007,-1.187]]);
const annexNorth = roofed([[8.27,3.02],[14.74,2.95],[14.54,6.15],[8.31,6.16]],
  [[.029,-.815,9.742]]);

const plinth=rect(-16.76,-3.85,-11.48,2.31);
const lower=rect(-16.70,-3.79,-11.55,2.26);
const middle=rect(-16.64,-3.73,-11.61,2.20);
const belfry=rect(-16.59,-3.65,-11.67,2.14);
const parapet=rect(-16.76,-3.79,-11.49,2.29);
const spire = dome([0,0],[
  [2.28,relative(21.86)],[1.84,relative(23.30)],[1.19,relative(27.30)],
  [.50,relative(32.65)],[0,relative(35.75)],
],8).rotate([0,0,22.5]).translate([-14.17,-.66,0]);
const tower=union([
  prism(plinth,base,relative(3.05)),slopeSection(plinth,lower,3.02,3.20),
  prism(lower,relative(3.18),relative(10.27)),slopeSection(lower,middle,10.20,10.51),
  prism(middle,relative(10.47),relative(16.08)),slopeSection(middle,belfry,16.02,16.26),
  prism(belfry,relative(16.23),relative(20.95)),
  slopeSection(belfry,parapet,20.86,21.14),prism(parapet,relative(21.14),relative(22.13)),
  spire,
]);
const steps=box(-17.23,-1.75,base,-16.53,.29,relative(2.07));

const buttresses=[];
for(const [x,y,a,depth,height] of [
  [-10.70,4.01,90,1.25,8.0],[-6.0,3.99,90,1.12,8.13],[-1.19,3.84,90,1.18,8.16],[3.48,3.78,90,1.15,8.05],
  [-10.65,-5.73,-90,1.06,8.04],[-5.81,-5.73,-90,1.05,8.06],[-1.00,-5.71,-90,1.09,8.05],[3.68,-5.70,-90,1.14,8.03],
  [-16.49,-3.61,180,1.27,14.97],[-16.49,1.67,180,1.4,15.45],[-16.21,2.03,90,1.31,15.12],
  [-16.19,-3.45,-90,1.72,15.03],[-11.90,1.98,90,.98,13.16],[-11.95,-3.51,-90,.93,13.2],
  [16.33,-1.72,-43,1.03,8.46],[16.32,.81,32,1.0,8.55],
]){
  const foot=rect(-.22,-.46,depth,.46);
  const mid=rect(-.20,-.44,depth*.79,.44);
  const head=rect(-.19,-.43,depth*.40,.43);
  buttresses.push(union([
    prism(foot,base,relative(5.8)),slopeSection(foot,mid,5.75,6.12),
    prism(mid,relative(6.10),relative(height-.68)),slopeSection(mid,head,height-.69,height),
  ]).rotate([0,0,a]).translate([x,y,0]));
}
const recesses = [
  arch(-16.70,-.74,[0,1],[1,0],1.53,1.88,5.06,.40),
  arch(-16.70,-.74,[0,1],[1,0],1.76,5.49,9.29,.34),
  arch(16.56,-.52,[0,1],[-1,0],1.26,4.83,8.27,.28),
];
for(const x of [-8.42,-3.58,1.15,5.76]){
  recesses.push(arch(x,-5.94,[1,0],[0,1],1.38,4.54,7.77,.36));
  recesses.push(arch(x,4.23-.015*(x+10),[1,0],[0,-1],1.38,4.58,7.81,.36));
}
for(const [x,y,ax,inside] of [
  [-16.61,-.77,[0,1],[1,0]],[-11.65,-.77,[0,1],[-1,0]],
  [-14.14,2.17,[1,0],[0,-1]],[-14.14,-3.69,[1,0],[0,1]],
]){
  for(const off of [-.69,.69]){
    recesses.push(arch(x+ax[0]*off,y+ax[1]*off,ax,inside,1.02,17.26,20.40,.33));
    recesses.push(arch(x+ax[0]*off,y+ax[1]*off,ax,inside,1.05,11.02,15.79,.31));
  }
  for(const off of [-1.57,-.53,.52,1.57]){
    const f=.17;
    recesses.push(arch(x+ax[0]*off-f*inside[0],y+ax[1]*off-f*inside[1],ax,inside,.70,21.31,21.97,.25));
  }
}
const landmark=union([nave,choir,annexNorth,annexSouth,tower,steps,...buttresses]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Hervormde kerk (Jaarsveld)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-5],[-19,-2],[-19,1],[-18,4],[-14,4.5],[-11,6.4],[-6.15,6.6],[-1.4,6.6],
    [3.5,6.5],[7.9,6.95],[11.3,7.36],[15.4,7.6],[18.2,3.32],[19,-.33],[17.74,-4.62],
    [15.82,-8],[15.78,-12.9],[12.6,-13.02],[7.82,-13.0],[7.8,-8],[4,-8.1],[-1,-8.0],
    [-6.0,-7.95],[-10.5,-8.0],[-14.87,-6.8],[-17.6,-6.12]],
  replacesBuildings:['NL.IMBAG.Pand.0331100000255864'],
  description:'Laatgotische zaalkerk, met een smal driezijdig koor, een drieledige westtoren met ingesnoerde naaldspits en lage kooraanbouwen.',
  realWorld:{address:'Kerkstraat 5, Jaarsveld',monument:26261,construction:'Laatmiddeleeuws; latere restauraties',
    bagRegisteredYear:1650,bagFootprintM2:361.55,groundNapM:groundNap,highestAhnReturnNapM:35.04,modelSpireTipNapM:35.75},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/26261',
    'https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/jaarsveld/nederlands-hervormde-kerk/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Jaarsveld',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000255864',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
