import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='heilige-hartkerk-deventer';
const origin=[206866.92,475135.92];
const angle=35.255*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=7.31;
const base=-.75;
const z=nap=>nap-groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const navePlanes=[[.016,1.343,15.294],[-.017,-1.343,36.509]];
const nave=roofed(rect(-16.1,2.95,21.18,12.17),navePlanes);
const northAisle=roofed(rect(-20.09,11.44,6.12,17.42),[[-.004,-.519,24.353]]);
const southAisle=roofed(rect(-19.72,-1.73,5.25,3.39),[[.008,.538,16.153]]);
const choir=roofed([
  [14.03,3.17],[22.87,3.45],[24.68,6.14],[24.68,9.25],[22.76,11.46],
  [20.29,12.41],[14.12,12.6],
],[[.016,1.343,15.294],[-.019,-1.35,36.646],[-1.257,.994,44.429],
  [-1.254,-1.12,60.82]]);
const transept=roofed([
  [5.06,-2.62],[13.93,-3.78],[14.04,-.43],[14.22,17.27],
  [14.16,19.65],[5.15,19.66],[5.07,17.17],
],[[1.345,-.007,13.026],[-1.357,.005,38.915],
  [-.752,-1.11,49.94],[.734,-1.097,35.35],[-.874,.996,33.96],[.82,1.08,17.62]]);
const chapelSouth=roofed([
  [-23.07,.91],[-21.18,-1.21],[-17.77,-1.2],[-17.72,3.31],
  [-22.64,4.52],[-23.11,3.45],
],[[.278,.841,19.51],[1.076,.089,37.54]]);
const chapelNorth=roofed([
  [-23.04,14.54],[-22.21,12.48],[-22.74,11.96],[-17.35,11.58],
  [-17.32,16.91],[-19.47,17.4],[-22.19,16.42],
],[[1.141,.111,37.19],[.285,-1.014,35.94],[-.48,.65,3.65]]);
const chapelEast=roofed([
  [13.56,11.81],[19.25,10.32],[20.33,12.29],[21.6,14.32],
  [20.1,17.0],[14.17,17.14],
],[[.004,1.27,5.12],[-2.095,-1.089,80.19],[2.88,-.047,-19.80]]);
const southChoir=roofed([
  [12.56,-8.04],[23.32,-8.04],[23.28,-2.39],[19.55,-2.31],
  [18.7,1.39],[13.35,2.5],[12.52,-2.87],
],[[.011,1.331,23.465],[-.007,-1.282,9.587],[-1.844,.028,55.972],[1.756,-.013,-10.751]]);
const sideGable=roofed(rect(13.81,-2.21,17.93,2.87),[[.009,1.251,21.755],[2.536,-.057,-15.265],[-.81,-1.23,37.04]]);
const vestibule=roofed(rect(19.45,-2.43,22.94,3.52),[[-.01,.001,11.11]]);

// De lage aansluitingen houden het open hof en de onbebouwde zuidoosthoek vrij.
const rectory=roofed([
  [-22.91,-8.81],[-23.73,-8.81],[-23.73,-15.24],[-23.1,-15.24],
  [-23.1,-19.02],[-16.1,-19.02],[-16.1,-18.17],[-7.48,-18.17],
  [-7.48,-10.72],[-14.3,-10.64],[-14.29,-7.07],[-17.67,-7.04],
  [-17.68,-5.14],[-22.92,-5.13],
],[[1.267,-.033,44.402],[-.007,-1.251,9.133],[.017,1.26,38.715],[.006,.002,19.346]]);
const rectoryWing=roofed(rect(-17.88,-18.17,-7.45,-10.71),[
  [-.015,-1.244,1.616],[-1.234,.014,6.602],[.017,1.26,38.715],
]);
const rectoryLink=roofed(rect(-18.19,-7.35,-16.77,-1.23),[[0,0,13.82]]);
const lowNorth=union([box(5.14,17.0,base,7.66,19.65,z(11.45)),box(11.18,16.98,base,14.17,19.65,z(11.38))]);

function octagon(extents,inset) {
  const [x0,y0,x1,y1]=extents;
  return [[x0+inset,y0],[x1-inset,y0],[x1,y0+inset],[x1,y1-inset],
    [x1-inset,y1],[x0+inset,y1],[x0,y1-inset],[x0,y0+inset]];
}
const lowerTower=rect(-23.19,3.23,-14.29,12.05);
const towerTop=rect(-22.86,3.46,-14.62,11.81);
const spireFoot=octagon([-22.35,3.94,-15.13,11.35],1.53);
const tower=union([
  prism(lowerTower,base,z(26.65)),
  hull([...ring3(lowerTower,z(26.35)),...ring3(towerTop,z(27.29))]),
  prism(towerTop,z(27.15),z(37.59)),
  hull([...ring3(towerTop,z(37.48)),...ring3(spireFoot,z(38.16)),[-18.89,8.15,z(55.76)]]),
]);
const crossingFoot=octagon([8.24,6.5,10.85,9.05],.55);
const crossingSpire=union([
  prism(crossingFoot,z(24.4),z(28.84)),
  hull([...ring3(crossingFoot,z(28.7)),[9.55,7.74,z(34.26)]]),
]);

function arch(centre,along,inside,width,sill,head,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,head-r*1.72],[0,head],[-r,head-r*1.72]];
  return hull(shape.flatMap(([lateral,nap])=>[-.28,depth].map(d=>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}

const cuts=[];
for(const u of [-15.95,-11.45,-6.96,-2.46,2.01]){
  cuts.push(arch([u,17.4],[1,0],[0,-1],1.6,11.19,15.85,.45));
  cuts.push(arch([u,-1.73],[1,0],[0,1],1.6,11.21,15.71,.42));
}
cuts.push(arch([-23.2,7.64],[0,1],[1,0],4.24,13.81,24.57,.79));
cuts.push(arch([-23.2,7.65],[0,1],[1,0],1.92,7.18,12.5,.69));
cuts.push(arch([9.62,19.66],[1,0],[0,-1],3.72,12.65,22.06,.53));
for(const [centre,along,inside] of [
  [[-22.86,7.66],[0,1],[1,0]], [[-14.62,7.66],[0,1],[-1,0]],
  [[-18.74,3.46],[1,0],[0,1]], [[-18.74,11.81],[1,0],[0,-1]],
]){
  for(const shift of [-1.72,0,1.72]){
    cuts.push(arch([centre[0]+shift*along[0],centre[1]+shift*along[1]],along,inside,
      1.07,28.36,35.74,.64));
  }
}
const buttresses=[];
for(const x of [-18.8,-13.7,-9.22,-4.76,-.34,4.58]){
  buttresses.push(hull([
    ...ring3(rect(x-.47,17.12,x+.47,17.75),base),
    ...ring3(rect(x-.47,17.12,x+.47,17.75),z(14.03)),
    ...ring3(rect(x-.37,17.12,x+.37,17.28),z(15.09)),
  ]));
}
const landmark=union([nave,choir,northAisle,southAisle,transept,chapelSouth,chapelNorth,
  chapelEast,southChoir,sideGable,vestibule,rectory,rectoryWing,rectoryLink,lowNorth,
  tower,crossingSpire,...buttresses]).subtract(union(cuts));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Heilige Hartkerk (Deventer)',origin,xAxis,groundHeight:groundNap,groundOffsetMetres:0,
  groundSamplePoints:[[-25,3.5],[-25,10],[-24,16],[-13,19],[-5,19],[15,20],
    [25.9,8],[24.9,13],[25,-4],[17,-10.5],[7,-14],[-10,-19.7],[-19,-21],[-25,-15]],
  replacesBuildings:['NL.IMBAG.Pand.0150100000003300'],
  description:'Neogotische kruisbasiliek met westtoren, vieringruiter en verbonden pastorie en zijvolumes.',
  realWorld:{churchFirstPhase:1903,churchNavePhase:1915,towerCompleted:1934,
    groundNapM:groundNap,naveRidgeNapM:25.91,highestAhnReturnNapM:55.371,
    modelSpireNapM:55.76,modelCrossingSpireNapM:34.26},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/506186',
    'https://kennis.cultureelerfgoed.nl/index.php/Monumentkenmerken/506186',
    'https://www.devriesleeuwarden.nl/projecten/rooms-katholieke-kerk-wordt-volwaardig-schoolgebouw/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000003300',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
