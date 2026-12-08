// Stadsschouwburg Utrecht: Dudoks L-vormige gebouw aan het Lucasbolwerk.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[137209,456155], angle=25.3*Math.PI/180;
const ground=3.30, base=-1.52, at=height=>height-ground;
const footprint=[
  [32.74,27.45],[30.34,27.46],[30.33,38.33],[16.23,38.35],[16.25,37.5],[6.9,37.51],[6.88,35.03],
  [-7.77,35.03],[-7.75,26.64],[-7.03,26.64],[-7.03,25.27],[-9.4,25.07],[-10.18,23.59],[-18.44,23.58],
  [-18.42,6.26],[-23.74,6.27],[-24.5,1.16],[-23.62,.9],[-24.25,-1.1],[-28.08,-10.62],
  [-31.25,-16.68],[-29.36,-18.11],[-30.91,-20.7],[-31.49,-20.62],[-31.05,-20.95],[-32.73,-23.45],
  [-34.67,-22.47],[-35.07,-22.99],[-33.66,-23.98],[-35.16,-26.13],[-31.48,-28.85],[-33.62,-31.73],
  [-26.43,-36.3],[-22.4,-30.74],[-20.36,-32.22],[-13.44,-20.29],[-10.05,-12.94],[-7.81,-6.62],
  [24.17,-6.69],[24.18,-3.66],[37.13,-3.64],[37.12,23.42],[32.77,23.43],
];
const mass=(points,roof)=>prism(points,base,at(roof));
const block=(x0,y0,x1,y1,roof)=>mass(rect(x0,y0,x1,y1),roof);
const foyerLower=[
  [-24.18,1.35],[-23.08,-.1],[-23.1,-3.08],[-30.24,-17.61],[-29.48,-18.27],[-33.05,-23.13],
  [-35.42,-26.17],[-31.36,-29.04],[-24.72,-34.18],[-22.32,-30.88],[-20.12,-32.35],
  [-13.28,-20.51],[-10.05,-13.02],[-7.72,-6.7],[-5.04,2.1],[-13.65,3.35],[-13.52,20.68],
  [-18.47,22.26],[-18.5,6.20],[-23.96,6.20],
];
const hall=[
  [-18.57,23.63],[-18.57,21.5],[-13.82,20.1],[-13.7,3.01],[-6.0,1.89],[9.1,2.44],[13.93,2.63],
  [13.96,24.15],[-7.5,24.56],[-7.5,25.42],[-10,25.42],[-10.3,23.62],
];
const stage=[[12.76,-.94],[32.48,-.77],[32.48,20.41],[34.13,20.84],[34.15,21.72],[32.83,23.4],
  [32.76,27.52],[13.57,27.27],[13.69,2.72]];
const foyerUpper=[
  [-28.40,-25.99],[-24.85,-28.3],[-20.76,-21.5],[-14.64,-11.16],[-10.89,-1.05],[-16.95,-3.66],[-19.45,-8.22],[-22.97,-16.8],
];
const shapes=[
  mass(footprint,6.6),
  mass(foyerLower,15.84),
  mass(foyerUpper,17.42),
  mass(hall,17.38),
  mass(stage,30.05),
  mass([[-7.9,23.50],[13.7,23.50],[13.47,26.97],[30.43,27.29],[30.45,38.40],[16.21,38.40],
    [16.18,37.45],[6.76,37.45],[6.76,35.02],[-7.9,35.02]],12.65),
  mass([[-7.84,-6.72],[24.34,-6.72],[24.33,-3.38],[26.8,-3.21],[26.85,.02],[12.69,0],[9.0,2.82],
    [-5.1,2.13]],11.48),
  block(26.5,-3.74,37.19,23.59,7.37),
  block(-3.87,23.5,3.15,26.06,13.97),
  block(4.39,24.84,9.34,27.12,14.18),
  block(34.15,-3.18,36.06,5.63,8.52),
  block(10.24,11.67,13.76,14.52,18.36),
  block(8.35,-1.09,13.4,2.89,12.72),
  block(20.3,10.81,30.31,18.58,31.25),
  block(19.2,3.2,22.45,6.82,30.74),
  block(23.13,4.52,28.92,7.71,30.64),
  block(20.4,21.8,24.3,24.59,30.69),
];
let building=union(shapes).intersect(prism(footprint,base,35));

// Gebogen entreeoverstek, als een serie in plan doorlopende vlakken met schuine onderkant.
const canopy=[
  [[-31.01,-16.56],[-28.84,-12.51],[-27.25,-9.6],[-25.51,-5.77],[-24.06,-2.14],[-23.56,.98]],
  [[-30.04,-18.06],[-27.51,-13.19],[-26.0,-10.13],[-24.46,-6.18],[-23.06,-2.44],[-22.48,.61]],
];
const ledges=[];
for(let i=0;i<canopy[0].length-1;i++){
  const front=[canopy[0][i],canopy[0][i+1]];
  const rear=[canopy[1][i],canopy[1][i+1]];
  ledges.push(hull([...ring3([...front,...rear],at(8.65)),...ring3(rear,at(6.31))]));
}
// Balkon van de foyer, aan de waterkant; de rand is tot een schuine onderzijde verdikt.
ledges.push(hull([
  ...ring3(rect(-6.43,-8.14,22.79,-5.94),at(7.5)),
  ...ring3(rect(-6.43,-6.57,22.79,-5.94),at(5.58)),
]));
building=union([building,...ledges]);

// Bovenramen krijgen een ondiepe schuine negge. Smalle stijlen blijven leesbaar als metselwerk.
const facadeCuts=[];
function windowLine(start,end,divisions,z0,z1,depth) {
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<divisions;i++){
    const a=length*(i+.135)/divisions, b=length*(i+.865)/divisions;
    facadeCuts.push(hull([...ring3(rect(a,-depth,b,1.3),z0),
      ...ring3(rect(a,-depth,b,1.3),z1-depth-1.10),...ring3(rect(a,.71,b,1.30),z1)])
      .rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
windowLine([-33.5,-24.12],[-30.52,-19.4],2,5.52,10.98,.52);
windowLine([-29.8,-17.21],[-24.1,-2.08],5,5.73,11.29,.5);
windowLine([-23.92,-.29],[-23.81,5.23],2,5.72,10.55,.5);
windowLine([22.57,-6.68],[-6.61,-6.68],8,4.62,7.14,.47);
windowLine([22.57,-6.68],[-6.61,-6.68],8,7.69,10.14,.47);
windowLine([32.45,-.79],[13.09,-.91],6,10.22,25.49,.18);
windowLine([32.48,19.65],[32.53,-.42],8,10.29,25.56,.18);
building=building.subtract(union(facadeCuts));
// Doorlopende penanten volgen de facetten van de lichte boog in de parkgevel.
const piers=[];
for(const [start,end,places] of [
  [[-31.25,-16.68],[-28.08,-10.62],[.28,.68]],
  [[-28.08,-10.62],[-24.25,-1.1],[.16,.41,.69,.92]],
]){
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(const fraction of places){
    const t=length*fraction;
    piers.push(hull([
      ...ring3(rect(t-.46,-2.16,t+.46,.17),base),
      ...ring3(rect(t-.46,-2.16,t+.46,.17),11.35),
      ...ring3(rect(t-.46,-2.16,t+.46,-.14),11.91),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
building=union([building,...piers]);
building=new Manifold(building.simplify(.014).getMesh());
if (building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Dudoks zaal, foyer en toneeltoren zijn niet één gesloten geheel');
await writeLandmark({slug:'stadsschouwburg-utrecht',base,nodes:[['building:theater',building]],catalog:{
  name:'Stadsschouwburg Utrecht',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-40,-31],[-38,-33],[-26,12],[-12,33]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000053440'],
  description:'Stadsschouwburg van Dudok met gebogen entree aan het plantsoen, vlakke grote zaal, lagere vleugels, foyer en balkon aan het water. Het gemeten volume van de in 1995 omklede toneeltoren krijgt vensterreliëf en dakinstallaties.',
  realWorld:{groundNapM:ground,mainHallRoofNapM:17.38,stageHouseRoofNapM:30.05,highestRoofPlantNapM:31.25},
  sources:['PDOK BAG 0344100000053440, AHN5 DSM/DTM (0,5 m), PDOK orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000053440',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/530827',
    'https://dudok.org/alle-werken/stadsschouwburg-utrecht-1937-1941/',
    'https://www.vanhoogevest.nl/projecten/utrecht-stadsschouwburg/',
    'https://stadsschouwburg-utrecht.nl/organisatie/geschiedenis'],
}});
