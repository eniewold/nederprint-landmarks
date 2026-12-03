import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hersteld-hervormde-kerk-leerbroek';
const origin = [131838,435548];
const angle = 3.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.30;
const base = -.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(29)));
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
const nave=roofed(rect(-13.00,-7.28,9.94,8.36),[[-.004,1.399,23.064],[-.004,-1.382,24.578]]);
const choirAnnex=roofed([[9.77,-7.27],[13.5,-7.26],[13.5,-6.2],[16.19,-6.21],
  [20.92,1.03],[20.02,1.62],[20.35,2.15],[17.30,4.14],[16.97,3.63],
  [16.17,4.15],[9.74,4.18]],
  [[-.019,.884,12.141],[-.001,-.984,10.859],[-1.037,.757,27.367],[-.697,-1.003,22.239],[0,0,10.72]]);
const leanSouth=roofed([[-17.73,-3.08],[-17.52,-8.27],[-16.70,-8.27],[-16.74,-7.27],
  [-12.01,-7.22],[-11.91,-3.25],[-14.28,-2.36]], [[-.056,1.262,15.252]]);
const leanNorth=roofed([[-17.97,4.09],[-18.05,9.33],[-17.25,9.33],[-17.23,8.37],
  [-12.59,8.39],[-12.42,4.71],[-13.53,3.5]], [[.054,-1.292,18.792]]);
const stairOutline=[[-16.12,-4.10],[-14.83,-5.20],[-13.56,-4.63],[-13.14,-3.30],[-14.19,-2.31],[-15.72,-2.69]];
const stairTor=roofed(stairOutline,[[-.945,1.445,6.183],[0,0,15.97]]);

const plinth=rect(-18.70,-3.35,-12.56,4.28);
const lower=rect(-18.63,-3.28,-12.66,4.26);
const middle=rect(-18.55,-3.20,-12.71,4.18);
const belfry=rect(-18.45,-3.10,-12.80,4.10);
const crown=rect(-18.66,-3.28,-12.59,4.27);
const tower=union([
  prism(plinth,base,relative(3.43)),slopeSection(plinth,lower,3.41,3.61),
  prism(lower,relative(3.58),relative(12.37)),slopeSection(lower,middle,12.30,12.58),
  prism(middle,relative(12.54),relative(19.72)),slopeSection(middle,belfry,19.65,19.89),
  prism(belfry,relative(19.85),relative(25.57)),
  slopeSection(belfry,crown,25.47,25.95),prism(crown,relative(25.95),relative(27.12)),
  hull([...ring3(rect(-18.62,-2.58,-13.35,3.20),relative(27.04)),[-16.05,.48,relative(34.54)]]),
]);
const steps=box(-19.05,-1.43,base,-18.54,.48,relative(2.48));
const buttresses=[];
for(const [x,y,a,depth,height] of [
  [-12.21,-7.07,-90,1.20,11.02],[-7.96,-7.07,-90,1.21,11.03],[-4.42,-7.07,-90,1.21,11.08],
  [-.95,-7.07,-90,1.22,11.11],[2.60,-7.07,-90,1.21,11.14],[6.12,-7.07,-90,1.21,11.16],[9.60,-7.07,-90,1.21,11.18],
  [-12.21,8.12,90,1.21,11.70],[-8.26,8.10,90,1.23,11.69],[-4.79,8.10,90,1.23,11.68],
  [-1.25,8.10,90,1.23,11.67],[2.25,8.10,90,1.23,11.65],[5.75,8.10,90,1.23,11.64],[9.20,8.10,90,1.23,11.62],
  [-18.38,3.81,135,1.73,19.83],[-18.31,-2.82,-135,1.33,19.54],
  [-12.88,3.76,43,1.56,16.71],[-12.88,-2.82,-43,1.43,16.80],
]){
  const foot=rect(-.23,-.46,depth,.46);
  const mid=rect(-.20,-.44,depth*.79,.44);
  const head=rect(-.19,-.43,depth*.38,.43);
  const ledge=height>14 ? 12.04 : 7.84;
  buttresses.push(union([
    prism(foot,base,relative(ledge)),slopeSection(foot,mid,ledge-.04,ledge+.37),
    prism(mid,relative(ledge+.34),relative(height-.81)),slopeSection(mid,head,height-.82,height),
  ]).rotate([0,0,a]).translate([x,y,0]));
}
const recesses = [
  arch(-18.63,-.43,[0,1],[1,0],1.53,2.32,5.43,.37),
  arch(-18.63,-.43,[0,1],[1,0],1.76,6.48,10.50,.34),
  arch(9.94,.52,[0,1],[-1,0],2.20,11.34,17.90,.43),
];
for(const x of [-10.2,-6.41,-2.72,.80,4.31,7.77]){
  recesses.push(arch(x,-7.28,[1,0],[0,1],1.74,5.37,10.78,.36));
  recesses.push(arch(x,8.36,[1,0],[0,-1],1.74,5.40,10.75,.35));
}
for(const [x,y,ax,inside] of [
  [-18.46,.53,[0,1],[1,0]],[-12.79,.53,[0,1],[-1,0]],
  [-15.64,4.12,[1,0],[0,-1]],[-15.64,-3.12,[1,0],[0,1]],
]){
  for(const off of [-1.44,0,1.44]){
    recesses.push(arch(x+ax[0]*off,y+ax[1]*off,ax,inside,1.03,20.31,25.07,off===0?.52:.32));
  }
  if (inside[0] !== -1) recesses.push(arch(x-.1*inside[0],y-.1*inside[1],ax,inside,1.7,13.3,18.97,.25));
}
const landmark=union([nave,choirAnnex,leanSouth,leanNorth,stairTor,tower,steps,...buttresses]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Hersteld Hervormde Kerk (Leerbroek)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-21,-4],[-20.8,-1],[-20.9,2.2],[-21,5.2],[-19.3,8.7],[-18.4,10.4],
    [-13.1,10.4],[-8.4,10.5],[-5,10.45],[-1.4,10.47],[2.14,10.55],[5.77,10.5],[9.38,10.5],
    [11,8.8],[11.3,5.6],[15.9,5.3],[18,5.36],[21.5,2.84],[22.19,.67],[20.47,-2.71],
    [18.5,-5.2],[17,-7.38],[12.35,-8.47],[9.6,-9.62],[6.05,-9.6],[2.61,-9.5],
    [-.86,-9.51],[-4.32,-9.55],[-7.84,-9.53],[-11.4,-9.58],[-16.31,-9.61],[-18.7,-8.46]],
  replacesBuildings:['NL.IMBAG.Pand.0707100000371238'],
  description:'Dorpskerk met zes traveeën, lage consistorie en forse laatgotische westtoren met hoekberen en korte vierzijdige spits.',
  realWorld:{address:'Dorpsweg 10, Leerbroek',monuments:[24031,24032],construction:'Laatmiddeleeuws; hersteld na brand in 1935',
    bagRegisteredYear:1833,bagFootprintM2:551.36,groundNapM:groundNap,naveRidgeNapM:23.88,highestAhnReturnNapM:33.843,modelSpireTipNapM:34.54},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/24031',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/24032',
    'https://hhgleerbroek.nl/kerkgebouw/geschiedenis/',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Leerbroek',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000371238',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
