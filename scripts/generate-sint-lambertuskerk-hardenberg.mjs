import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='sint-lambertuskerk-hardenberg';
const origin=[237323.48,509791.93];
const angle=-2.145*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=10.65;
const base=-.7;
const z=nap=>nap-groundNap;
function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}
const nave=roofed(rect(-8.52,-6.96,9.76,1.38),[[-.009,1.208,26.401],[.016,-1.281,20.695]]);
const choir=roofed([
  [8.52,-6.96],[9.67,-6.96],[12.1,-4.78],[12.37,-3.84],[12.16,-1.28],[12.07,-.63],
  [10.26,1.29],[9.59,1.42],[8.49,1.4],
],[[.016,-1.281,20.695],[-.009,1.208,26.401],[-.929,.802,33.683],
  [-1.002,-.961,30.687],[-1.314,-.181,35.099]]);
const northWing=roofed([
  [-3.88,1.1],[5.87,1.19],[5.28,6.03],[5.14,7.36],[-3.29,7.25],[-3.65,5.97],[-3.57,2.25],
],[[1.224,.007,21.798],[-1.256,-.007,24.963],[.002,-1.223,26.736]]);
const vestry=roofed([
  [-3.29,5.69],[5.31,5.66],[5.04,11.65],[-3.45,11.38],
],[[1.24,.008,19.02],[-1.243,-.008,22.033],[.006,-1.109,28.563]]);
const towerFoot=[[-13.94,-5.95],[-8.23,-5.93],[-8.25,.34],[-13.98,.31]];
const upperFoot=rect(-13.78,-5.82,-8.32,.24);
const cornice=rect(-13.91,-5.95,-8.19,.37);
const tower=union([
  prism(towerFoot,base,z(19.25)),
  hull([...ring3(rect(-13.89,-5.91,-8.3,.27),z(18.9)),...ring3(upperFoot,z(19.55))]),
  prism(upperFoot,z(19.4),z(29.62)),
  hull([...ring3(upperFoot,z(29.07)),...ring3(cornice,z(29.83)),[-10.57,-2.61,z(41.24)]]),
]);
const buttresses=[];
for(const [x,y,a,b] of [[4.93,-6.91,0,-.7],[10.23,-6.86,.41,-.49],
  [12.13,-4.56,.75,-.14],[12.09,-.95,.79,.07],[10.32,1.39,.11,.62],
  [5.06,6.5,.75,.03],[-3.62,6.43,-.75,.04]]){
  const outer=rect(x+a-.46,y+b-.46,x+a+.46,y+b+.46);
  const tie=rect(x-.46,y-.46,x+.46,y+.46);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(15.47)),...ring3(tie,z(16.73))]));
}

function recess(centre,along,inside,width,sill,head,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,head-r*1.72],[0,head],[-r,head-r*1.72]];
  return hull(shape.flatMap(([lateral,nap])=>[-.27,depth].map(d=>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cuts=[];
for(const x of [-5.42,-1.02,3.15,7.27]){
  cuts.push(recess([x,-6.95],[1,0],[0,1],1.38,12.25,16.75,.43));
}
cuts.push(recess([11.46,-5.45],[.72,.69],[-.69,.72],1.31,12.25,16.94,.37));
cuts.push(recess([12.31,-2.61],[0,1],[-1,0],1.38,12.23,16.94,.47));
cuts.push(recess([11.43,.34],[-.72,.69],[-.69,-.72],1.33,12.29,16.99,.39));
cuts.push(recess([-13.95,-2.73],[0,1],[1,0],1.3,10.58,13.23,.57));
for(const [centre,along,inside] of [
  [[-13.78,-2.79],[0,1],[1,0]], [[-8.32,-2.79],[0,1],[-1,0]],
  [[-11.04,-5.82],[1,0],[0,1]], [[-11.04,.24],[1,0],[0,-1]],
]){
  for(const shift of [-.77,.77]){
    cuts.push(recess([centre[0]+shift*along[0],centre[1]+shift*along[1]],along,inside,
      1.03,24.48,28.55,.59));
  }
}
const landmark=union([nave,choir,northWing,vestry,tower,...buttresses]).subtract(union(cuts));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');
await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint-Lambertuskerk (Hardenberg)',origin,xAxis,groundHeight:52.82,groundOffsetMetres:0,
  groundSamplePoints:[[-15.5,-5],[-15.6,1.7],[-8.5,2.4],[-5,4.2],[-5.7,9],[-3.4,13.4],
    [5.56,13.6],[7,7.3],[8.6,3],[14.5,1.2],[15.1,-3],[13.2,-6.9],[8,-9.6],[-1,-9],[-11,-7.2]],
  replacesBuildings:['NL.IMBAG.Pand.0160100001399125'],
  description:'Witte eenbeukige kerk in Heemse, met gotisch driezijdig koor, noordelijke uitbreidingen en westtoren.',
  realWorld:{northExtensionLastPhase:1936,bagFootprintM2:294.62,
    groundNapM:groundNap,naveRidgeNapM:23.66,highestAhnReturnNapM:41.029,modelSpireNapM:41.24},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/20017',
    'https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-heemse/scholtensdijk-24/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001399125',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
