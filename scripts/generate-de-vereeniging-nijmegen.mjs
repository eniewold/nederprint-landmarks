// De Vereeniging: de concertzaal, voorbouw en backstage hebben elk een eigen bouwprofiel.
import { Manifold, box, circle, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[187665,428177], angle=-39.8*Math.PI/180;
const ground=31.24, base=-0.76, at=height=>height-ground;
const foot=[
  [-11.87,-21.07],[-11.01,-22.01],[-7.49,-22.01],[-6.67,-21.07],[-1.42,-21.07],[-1.43,-17.81],[15.52,-17.81],
  [16.5,-20.05],[17.93,-20.79],[19.21,-20.77],[21.2,-19.25],[21.56,-15.37],[40.49,-15.43],[40.56,-17.47],
  [41.54,-19.02],[43.49,-19.76],[45.25,-19.24],[46.6,-17.04],[46.63,-4.67],[47.5,-4.67],[47.51,5.46],[46.61,5.46],
  [46.6,17.7],[46.1,19.23],[44.12,20.55],[42.03,20.2],[40.67,18.56],[40.49,16.26],[21.55,16.21],[21.42,19.49],
  [19.71,21.39],[18.16,21.62],[16.71,21.05],[15.72,19.84],[15.47,18.29],[12.25,18.34],[12.31,22.38],
  [7.01,22.45],[7.04,24.12],[1.63,24.2],[1.6,22.3],[-3.7,22.38],[-3.76,18.39],[-6.89,18.44],[-7.72,20.79],
  [-9.99,21.82],[-12.32,20.91],[-13.28,18.61],[-15.41,18.6],[-15.42,20.84],[-28.49,21],[-28.66,18.67],
  [-41.09,18.77],[-41.15,11.73],[-47.84,11.79],[-47.93,1.46],[-48.93,1.57],[-48.94,-0.64],[-47.83,-0.67],
  [-47.84,-10.86],[-41.12,-10.98],[-41.1,-17.88],[-38.32,-17.87],[-38.28,-22.05],[-27.87,-22.06],[-27.9,-20.1],[-11.88,-19.94],
];
const block=(x1,y1,x2,y2,top)=>box(x1,y1,base,x2,y2,at(top));
const profile=(x1,y1,x2,y2,eaves,ridgeA,ridgeB,cy,ridge)=>hull([
  ...ring3(rect(x1,y1,x2,y2),at(eaves)-.12),[ridgeA,cy,at(ridge)],[ridgeB,cy,at(ridge)],
]);
const roundedTower=(x,y,r,eaves,top)=>union([
  prism(circle([x,y],r,20),base,at(eaves)),
  hull([...ring3(circle([x,y],r,20),at(eaves)-.12),...ring3(circle([x,y],r*.72,20),at(top)-.83),[x,y,at(top)]]),
]);

const entrance=[
  block(-49.3,-11.2,-35.0,12.2,36.64),
  block(-43.82,-10.8,-28.15,11.2,39.46),
  profile(-43.8,-8.7,-32.75,8.75,39.25,-39.4,-35.1,.38,41.36),
  block(-29.2,-22.3,-13.94,21.4,42.71),
  hull([...ring3(rect(-29.0,-20.85,-14.0,21.15),at(42.4)),
    ...ring3(rect(-22.8,-11.5,-21.9,12.15),at(46.78))]),
];
for(const [y1,y2,top] of [[-18.27,-10.68,51.15],[11.3,18.88,51.12]]) {
  entrance.push(
    block(-41.47,y1,-32.42,y2,46.84),
    profile(-41.44,y1,-32.45,y2,46.67,-37.4,-36.95,(y1+y2)/2,top),
  );
}
const concertHall=[
  block(-22.49,-11.41,23.1,12.18,43.72),
  profile(-22.45,-11.37,22.6,12.13,43.65,-14.57,21.99,.39,50.48),
  block(-15.5,-22.25,40.5,-10.95,39.76),
  block(-15.5,11.77,40.65,18.8,39.70),
  block(-16.1,9.85,-7.2,18.6,43.48),
  profile(-11.82,-22.2,-1.25,-17.42,38.52,-9.6,-3.6,-17.78,42.54),
  block(-3.88,17.62,12.61,24.48,35.12),
  profile(-3.85,17.64,12.59,24.45,35.04,-.2,8.63,19.85,38.47),
  roundedTower(-9.85,18.42,3.54,41.76,44.22),
  roundedTower(18.52,18.0,3.66,42.92,45.84),
  roundedTower(18.67,-17.29,3.57,42.92,45.86),
];
const backstage=[
  block(19.9,-9.28,33.6,9.1,51.72),
  hull([...ring3(rect(20.37,-9.18,33.54,9.08),at(51.5)),
    [27.87,-8.88,at(52.86)],[27.87,8.82,at(52.86)],[33.5,-6.61,at(51.88)],[33.5,8.79,at(51.88)]]),
  block(33.15,-3.4,36.25,4.7,46.42),
  block(36.15,-5.38,47.87,6.17,41.39),
  profile(36.25,-4.88,47.86,5.68,41.43,36.49,47.67,.59,42.71),
  block(40.30,-18.95,46.8,-4.76,40.84),
  block(40.30,5.46,46.8,19.95,40.86),
];
const footprint=prism(foot,base,at(60));
let building=union([prism(foot,base,at(34.15)),...entrance,...concertHall,...backstage]).intersect(footprint);

// De gekaderde ramen en deuren zijn ondiepe nissen die aan de bovenzijde afschuinen.
const westRecess=(x,y0,y1,z0,z1,depth)=>hull([
  ...ring3(rect(x-1.42,y0,x+depth,y1),z0),
  ...ring3(rect(x-1.42,y0,x+depth,y1),z1-depth-0.64),
  ...ring3(rect(x-1.42,y0,x-.20,y1),z1),
]);
const recesses=[];
for(const [start,end] of [[-9.78,-6.53],[-5.65,-2.36],[1.82,3.93],[4.54,7.88],[8.8,11.15]]){
  recesses.push(westRecess(-47.85,start,end,1.18,4.28,.47));
}
for(const [y1,y2] of [[-17.35,-11.65],[12.25,18.05]]){
  for(let y=y1;y+.77<y2;y+=1.17)recesses.push(westRecess(-41.15,y,y+.77,12.27,14.6,.33));
}
building=building.subtract(union(recesses));
// De lage toegangstreden blijven aan de foyer gehecht.
building=union([building,box(-50.07,-5.89,base,-47.6,6.48,.65),box(-49.39,-5.61,.39,-47.7,6.22,.93)]);
building=new Manifold(building.simplify(.012).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zaal, voorbouw en achterbouw zijn niet één gesloten geheel');
await writeLandmark({slug:'de-vereeniging-nijmegen',base,nodes:[['building:concertzaal',building]],catalog:{
  name:'Concertgebouw De Vereeniging (Nijmegen)',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-51.0,0],[-46.5,-18.5],[39.3,-21.3]],
  replacesBuildings:['NL.IMBAG.Pand.0268100000002994'],
  description:'De twee hoekpartijen, de lage glazen stadsfoyer, de historische concertzaal met schildvormig beëindigde zadeldakkap en de hogere toneelbouw. De afgeronde zijtorens, lagere dienstvleugels en de in 2019 voltooide backstage sluiten aan op de BAG-voetafdruk.',
  realWorld:{groundNapM:ground,concertHallRidgeNapM:50.48,frontPavilionRoofNapM:51.15,backstageRidgeNapM:52.86},
  sources:['PDOK BAG 0268100000002994, AHN5 DSM/DTM (0,5 m) en actuele orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000002994',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/523000',
    'https://braaksmaroos.nl/project/concertgebouw-de-vereeniging/',
    'https://commons.wikimedia.org/wiki/Category:Concertgebouw_De_Vereeniging'],
}});
