import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='hervormde-gemeente-genemuiden';
const origin=[199132.10,515348.10];
const angle=20.9*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.53;
const base=-.71;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

const westNave=roofed([
  [-14.14,-5.54],[-5.58,-5.5],[.38,-5.36],[.36,10.76],[-14.14,10.8],
],[[-.024,-1.23,25.393],[-.014,1.263,19.365]]);
const eastNave=roofed([
  [0,-5.8],[14.31,-5.8],[14.31,-1.46],[15.18,-1.43],[15.14,10.64],
  [5.43,10.67],[0,10.78],
],[[.009,-1.239,25.422],[.015,1.262,19.389]]);
const crossNave=roofed([
  [-5.62,-5.56],[5.87,-5.89],[5.75,10.77],[5.42,15.87],
  [1.32,15.86],[1.24,17.0],[-.92,17.0],[-.92,15.91],[-5.26,15.92],[-6.12,15.88],[-6.12,15.0],[-5.26,15.0],
],[[1.235,.006,22.58],[-1.241,0,22.75],[-.013,-1.126,33.57]]);
const entranceWest=roofed([
  [-17.34,-.61],[-14.99,-.61],[-14.0,-2.36],[-13.91,5.04],[-17.34,5.04],
],[[1.07,0,28.244],[-1.159,-.002,-6.622],[-.007,1.034,10.024]]);
const annexEast=roofed(rect(14.9,6.35,18.47,10.09),[[-1.117,-.13,28.236]]);
const annexNorth=roofed(rect(5.96,10.43,10.64,14.95),[
  [-1.11,-.01,20.035],[-.019,-1.129,25.475],[.071,1.232,-4.602],
]);
const southwestFlat=roofed([[-13.7,-10.43],[-10.89,-10.43],[-10.87,-15.79],
  [-5.43,-15.81],[-5.35,-5.4],[-13.7,-5.45]],[[.003,.001,5.691]]);
const southLink=roofed(rect(-5.65,-10.52,5.89,-5.27),[[.002,-.025,9.513]]);
const southAnnex=roofed(rect(-7.09,-15.8,7.19,-9.43),[[.001,.796,22.349],[0,-.809,1.494]]);
const southEastAnnex=roofed(rect(7.04,-15.8,12.98,-10.41),[[.011,.808,21.425],[-.002,-.814,.432]]);

const towerFoot=rect(14.69,-.74,19.48,6.43);
const towerShaft=rect(14.8,-.52,19.39,6.17);
const belfry=rect(14.86,-.52,19.35,6.14);
const rim=rect(14.64,-.76,19.55,6.39);
const spireFoot=rect(14.92,-.53,19.28,6.14);
const spireNeck=[[15.34,.16],[18.39,.14],[18.55,1],[18.57,4.32],
  [18.1,5.31],[15.45,5.31],[14.99,4.48],[15.03,1.06]];
const tower=union([
  prism(towerFoot,base,z(14.57)),
  hull([...ring3(towerFoot,z(14.35)),...ring3(towerShaft,z(15.07))]),
  prism(towerShaft,z(14.9),z(23.93)),
  hull([...ring3(towerShaft,z(23.68)),...ring3(belfry,z(24.40))]),
  prism(belfry,z(24.25),z(29.27)),
  hull([...ring3(belfry,z(28.89)),...ring3(rim,z(29.67)),...ring3(spireFoot,z(30.23))]),
  hull([...ring3(spireFoot,z(30.13)),...ring3(spireNeck,z(32.44))]),
  hull([...ring3(spireNeck,z(32.40)),[16.72,2.38,z(44.44)]]),
]);

function arch(centre,along,inside,width,sill,head,depth) {
  const h=width/2;
  const shape=[[-h,sill],[h,sill],[h,head-1.6*h],[0,head],[-h,head-1.6*h]];
  return hull(shape.flatMap(([lateral,nap])=>[-.24,depth].map(d=>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cuts=[];
for(const [x,y,inside] of [[-11.58,10.8,-1],[-7.6,10.76,-1],[7.3,10.66,-1],
  [12.13,10.64,-1],[-10,-5.53,1],[8.03,-5.79,1],[11.96,-5.79,1]]){
  cuts.push(arch([x,y],[1,0],[0,inside],1.53,5.88,11.67,.53));
}
cuts.push(arch([-14.14,7.77],[0,1],[1,0],1.62,6.29,12.57,.54));
cuts.push(arch([.17,17.01],[1,0],[0,-1],1.68,6.02,15.94,.56));
for(const [centre,along,inside] of [
  [[14.86,2.81],[0,1],[1,0]],[[19.35,2.82],[0,1],[-1,0]],
  [[17.1,-.52],[1,0],[0,1]],[[17.12,6.14],[1,0],[0,-1]],
]){
  cuts.push(arch(centre,along,inside,1.6,25.03,28.65,.60));
}
cuts.push(arch([19.39,2.76],[0,1],[-1,0],1.66,17.2,22.38,.56));

const buttresses=[];
for(const [x,y,dx,dy] of [[-13.72,10.77,0,.62],[-9.57,10.74,0,.66],[-4.82,15.85,0,.73],
  [5.0,15.78,0,.72],[13.93,10.62,0,.86],[-14.15,7.18,-.64,0],
  [-14.23,-2.54,-.58,0],[9.81,-5.78,0,-.74],[13.99,-5.78,0,-.72]]){
  const lower=rect(x+dx-.48,y+dy-.48,x+dx+.48,y+dy+.48);
  const connect=rect(x-.47,y-.46,x+.47,y+.46);
  buttresses.push(hull([...ring3(lower,base),...ring3(connect,base),...ring3(connect,z(12.32)),...ring3(lower,z(10.98))]));
}

const landmark=union([westNave,eastNave,crossNave,entranceWest,annexEast,annexNorth,southwestFlat,
  southLink,southAnnex,southEastAnnex,tower,...buttresses]).subtract(union(cuts));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');
await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Hervormde Gemeente (Genemuiden)',origin,xAxis,groundHeight:groundNap,groundOffsetMetres:0,
  groundSamplePoints:[[-18.35,0],[-18.35,5],[-16,9],[-11,12.45],[-7,12.32],[-3,18.34],[3.5,18.17],
    [7.6,16.3],[11.3,15.61],[18.9,11.28],[21.4,1.8],[20.7,-2.8],[16,-6.94],[14.3,-13.1],
    [7,-17.35],[-2,-17.2],[-12.4,-15.7],[-15,-8.8]],
  replacesBuildings:['NL.IMBAG.Pand.1896100000005113','NL.IMBAG.Pand.1896100000007250'],
  description:'Driebeukige kruiskerk met oosttoren, ingesnoerde spits en de lagere aansluitende Kerkplein-volumes.',
  realWorld:{churchConstruction:1883,crossWingExpansion:1907,churchBagM2:818.11,towerBagM2:35.03,
    groundNapM:groundNap,naveRidgeNapM:22.61,highestAHN6ReturnNapM:44.32,modelSpireNapM:44.44},
  sources:['https://www.zwartewaterland.nl/gemeentelijke-monumentenlijst',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1896100000005113',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1896100000007250',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
