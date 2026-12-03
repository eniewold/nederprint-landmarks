import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-of-sint-janskerk-linschoten';
const origin = [122663,452677];
const angle = -5.4 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.701;
const base = -.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(22)));
}
function leaningPoint(x,y,nap) {
  const ratio = relative(nap)/relative(16.33);
  return [x-.99*ratio,y+.28*ratio,relative(nap)];
}
function towerRing(outline,nap) {
  return outline.map(([x,y])=>leaningPoint(x,y,nap));
}
function towerSection(from,to,lo,hi) {
  return hull([...towerRing(from,lo),...towerRing(to,hi)]);
}
function arch(x,y,along,inside,width,bottom,top,depth,leaning=false) {
  const r = width / 2;
  const outline = [[-r,bottom],[r,bottom],[r,top-1.13*r],[0,top],[-r,top-1.13*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.29,depth].map(d=>{
    const px=x+lateral*along[0]+d*inside[0], py=y+lateral*along[1]+d*inside[1];
    return leaning ? leaningPoint(px,py,nap) : [px,py,relative(nap)];
  })));
}
function clock(x,y,along,inside,nap) {
  const outline=[[-.61,-.22],[-.3,-.56],[.3,-.56],[.61,-.22],[.61,.03],[0,.70],[-.61,.03]];
  return hull(outline.flatMap(([lateral,z])=>[-.27,.25].map(d=>
    leaningPoint(x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],nap+z))));
}
const nave=roofed(rect(-13.95,-5.69,5.63,5.57),[[.002,-1.26,15.268],[.002,1.217,15.31]]);
const choir=roofed([[5.47,-3.28],[15.12,-3.32],[16.4,-1.77],[16.66,-1.21],[16.68,1.54],
  [14.43,3.19],[5.49,3.36]], [[.027,1.182,12.137],[-.054,-1.209,13.486],[-1.257,.213,29.673]]);
const northWing=roofed([[.3,5.28],[5.47,5.29],[5.48,7.07],[.3,7.08]],[[.002,-1.26,15.268]]);
const southWing=roofed([[5.52,-5.69],[9.41,-5.68],[9.35,-3.04],[5.52,-3.07]],[[.018,.69,8.74]]);

const northShed=roofed(rect(-17.22,2.38,-11.86,6.14),
  [[-.054,-.551,6.647],[-.049,.494,1.997]]);
const southShed=roofed([[-17.40,-5.95],[-12.56,-5.62],[-12.55,-2.61],[-17.35,-2.60]],
  [[-.039,.551,6.665],[-.041,-.654,1.618]]);
const plinth=rect(-17.45,-2.69,-12.33,2.65);
const baseShaft=rect(-17.39,-2.64,-12.39,2.59);
const upperShaft=rect(-17.21,-2.45,-12.53,2.41);
const crown=rect(-17.39,-2.62,-12.36,2.58);
const tower=union([
  prism(plinth,base,relative(2.07)),
  hull([...ring3(plinth,relative(2.04)),...towerRing(baseShaft,2.33)]),
  towerSection(baseShaft,baseShaft,2.30,11.38),
  towerSection(baseShaft,upperShaft,11.34,11.63),
  towerSection(upperShaft,upperShaft,11.60,15.58),
  towerSection(upperShaft,crown,15.50,15.92),
  towerSection(crown,crown,15.92,16.33),
  hull([...towerRing(rect(-16.94,-2.19,-12.95,2.0),16.29),[-15.87,.19,relative(21.66)]]),
]);
const entry=roofed(rect(-17.84,-1.29,-17.07,1.69),[[0,.96,4.14],[0,-.96,4.53]]);
const steps=box(-18.15,-.91,base,-17.41,.84,relative(1.95));
const buttresses=[];
for(const [x,y,a,depth,height] of [
  [-12.24,-5.52,-90,.75,7.88],[-8.26,-5.5,-90,.83,7.94],[-3.99,-5.54,-90,.86,7.92],
  [.35,-5.57,-90,.86,7.90],[5.19,-5.53,-90,.78,7.86],[-4.0,5.42,90,.78,7.52],[-8.04,5.41,90,.78,7.56],
  [8.27,3.12,90,.73,8.0],[11.3,3.08,90,.72,8.0],[11.50,-3.03,-90,.68,8.05],
  [14.77,-3.14,-75,.75,8.04],[16.41,-1.42,-20,.75,8.02],[16.45,1.28,27,.73,8.01],[14.38,2.98,68,.76,8.02],
]){
  const foot=rect(-.19,-.46,depth,.46);
  const mid=rect(-.18,-.44,depth*.84,.44);
  const head=rect(-.17,-.41,depth*.23,.41);
  buttresses.push(hull([
    ...ring3(foot,base),...ring3(foot,relative(4.44)),...ring3(mid,relative(4.75)),
    ...ring3(mid,relative(height-.66)),...ring3(head,relative(height)),
  ]).rotate([0,0,a]).translate([x,y,0]));
}
const recesses = [
  arch(-17.84,.18,[0,1],[1,0],1.31,1.76,3.50,.28),
  arch(-17.38,-4.45,[0,1],[1,0],1.06,1.82,3.57,.31),
  arch(-17.22,4.63,[0,1],[1,0],1.03,1.82,3.62,.31),
  arch(16.66,-.02,[0,1],[-1,0],1.34,4.24,8.71,.32),
  arch(15.49,2.33,[.78,-.63],[-.63,-.78],1.2,4.25,8.51,.35),
  arch(15.55,-2.70,[.76,.66],[-.66,.76],1.18,4.25,8.50,.35),
];
for(const x of [-10.03,-6.11,-1.85,2.79]){
  recesses.push(arch(x,-5.69,[1,0],[0,1],1.6,4.05,7.62,.35));
}
for(const x of [-10.02,-6.09,-1.72]){
  recesses.push(arch(x,5.57,[1,0],[0,-1],1.43,4.02,7.34,.33));
}
for(const x of [7.56,10.08,13.07]){
  recesses.push(arch(x,3.26,[1,0],[0,-1],1.25,4.2,8.44,.36));
  if(x>9.6)recesses.push(arch(x,-3.29,[1,0],[0,1],1.25,4.21,8.44,.35));
}
for(const [x,y,ax,inside] of [
  [-17.19,-.01,[0,1],[1,0]],[-14.89,2.38,[1,0],[0,-1]],[-14.89,-2.42,[1,0],[0,1]],
]){
  for(const off of [-.61,.61]){
    recesses.push(arch(x+ax[0]*off,y+ax[1]*off,ax,inside,.98,12.75,15.03,.31,true));
  }
  recesses.push(clock(x,y,ax,inside,11.99));
}
const landmark=union([nave,choir,northWing,southWing,northShed,southShed,tower,entry,steps,...buttresses]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Grote of Sint Janskerk (Linschoten)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-5.6],[-19.55,-2.0],[-19.42,1.65],[-18.6,5.3],[-17.31,7.25],[-13.8,7.32],[-10.5,7.35],
    [-7.3,7.19],[-3.73,7.34],[-.4,7.66],[3,8.13],[6.3,8.12],[6.6,5.49],[9.4,4.94],[13,4.89],
    [16,4.10],[17.74,2.9],[18.48,.57],[18.32,-1.86],[16.4,-4.49],[13.2,-4.7],[10.49,-4.5],
    [10.55,-6.72],[6.5,-7.47],[2.43,-7.46],[-1.22,-7.45],[-5.65,-7.39],[-9.37,-7.37],[-13.5,-7.36],[-17.8,-7.13]],
  replacesBuildings:['NL.IMBAG.Pand.0335100000316607'],
  description:'Middeleeuwse Sint Janskerk met brede zaalkerk, lager driezijdig koor en scheve westtoren met een korte vierzijdige kap.',
  realWorld:{address:'Kerkplein 7, Linschoten',monument:25969,construction:'Middeleeuws; toren ingekort in 1877',
    bagRegisteredYear:1200,bagFootprintM2:353.84,groundNapM:groundNap,naveRidgeNapM:15.30,
    towerLeanAtParapetM:1.03,towerLeanAzimuthDegrees:291,towerRoofModelTopNapM:21.66,highestAhnReturnNapM:22.399},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/25969',
    'https://hervormde-gemeente-linschoten.protestantsekerk.net/een_wandeling_in_en_rondom_de_kerk',
    'https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Janskerk_(Linschoten)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0335100000316607',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
