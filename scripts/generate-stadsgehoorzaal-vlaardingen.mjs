// Stadsgehoorzaal Vlaardingen: historische linkerzaal en toneeltoren met de actuele glasfoyer.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[83383,436191], angle=.63*Math.PI/180;
const ground=.65, base=-.8, at=height=>height-ground;
const outline=[
  [-28.0,8.6],[-22.78,8.52],[-22.86,5.34],[-20.21,5.27],[-23.13,-17.84],[-2.49,-17.63],
  [-2.19,-18.34],[-1.47,-18.63],[-.75,-18.33],[-.46,-17.61],[1.0,-17.59],[1.3,-18.31],
  [2.02,-18.6],[2.74,-18.29],[3.03,-17.57],[6.06,-17.54],[6.03,-20.25],[28,-20.49],[28.03,-17.84],
  [31.35,-17.88],[32.07,17.92],[28.87,18],[28.94,20.17],[-16.42,21.48],[-16.4,22.93],[-27.07,23.87],
];
const block=(x0,y0,x1,y1,height)=>box(x0,y0,base,x1,y1,at(height));
const plane=(points,high)=>hull([...ring3(points,base),...points.map(([x,y])=>[x,y,at(high(x,y))])]);

// De naar het noorden lopende zaal met een brede, ongelijk aflopende kap.
const historicHall=hull([
  ...ring3(rect(-17.66,-9.24,-4.74,21.32),base),
  [-17.66,-8.75,at(7.98)],[-16.96,21.32,at(7.95)],
  [-4.74,-8.75,at(8.06)],[-4.74,21.32,at(8.16)],
  [-11.48,-9.24,at(12.54)],[-10.74,21.32,at(12.61)],
]);
const otherHall=[
  [8.14,-4.03],[13.74,-5.51],[16.51,-9.26],[20.42,-9.26],[20.99,-6.76],[26.74,-6.52],[28.34,-2.91],
  [28.8,2.4],[27.91,4.93],[26.2,8.60],[20.88,8.91],[20.44,11.98],[11.15,11.29],[8.93,9.81],[8.47,.84],
];
// Terugliggende houten plint met het uitkragende glasvlak erboven.
const glassFoyer=hull([
  ...ring3(rect(5.96,-19.64,28.17,-6.39),base),
  ...ring3(rect(5.91,-19.64,28.23,-6.39),at(3.21)),
  ...ring3(rect(5.89,-20.53,28.24,-6.39),at(4.41)),
  [5.87,-20.53,at(11.57)],[28.23,-20.53,at(11.63)],
  [5.89,-6.39,at(11.77)],[28.24,-6.39,at(11.83)],
]);
const stage=plane([[-4.81,-7.26],[6.16,-7.73],[6.66,10.3],[-4.48,10.64]],()=>18.73);
const forms=[
  prism(outline.map(([x,y])=>[x,Math.max(-19.62,y)]),base,at(5.24)),
  historicHall,stage,glassFoyer,
  prism(otherHall,base,at(12.5)),
  block(-6.01,-7.44,32.19,20.57,8.27),
  block(26.47,-17.97,32.06,11.61,10.82),
  block(20.3,8.31,28.32,11.48,10.83),
  block(6.07,-8.68,16.69,8.11,12.58),
  plane(rect(5.96,-7.76,16.72,8.34),(x,y)=>13.66-.021*x+.015*y),
  plane([[-23.21,-17.88],[-5.2,-17.7],[-4.54,-12.49],[-21.08,-12.56]],()=>9.74),
  block(-17.50,-12.61,-5.62,-7.27,10.49),
  block(-23.19,-17.86,-16.77,-7.49,9.2),
  block(-6.25,-17.8,5.24,-7.12,8.94),
  block(9.26,11.43,12.07,17.16,9.36),
  block(12.04,14.18,15.46,19.22,7.63),
  box(.62,-6.35,at(18.64),2.01,-5.14,at(19.15)),
  box(.75,8.61,at(18.65),2.04,9.69,at(19.22)),
];
let building=union(forms).intersect(prism(outline,base,28));
// Kleine aangebouwde dienstruimte heeft een apart BAG-nummer aan hetzelfde adres.
building=union([building,prism([[-28.87,8.57],[-28.9,5.43],[-22.61,5.35],[-22.54,8.53]],base,at(3.06))]);

// Op schaal leesbare ondiepe X-verstijvingen op de hoge glasgevel.
const diagonals=[];
const panelFace=(x)=>-20.25-.0109*(x-6.03);
for(let index=0;index<5;index++){
  const a=6.9+index*4.05, b=a+3.84;
  for(const [x0,x1] of [[a,b],[b,a]]) {
    const z0=4.42, z1=9.36, width=.42;
    diagonals.push(hull([
      [x0-width,panelFace(x0)+.57,z0-.21],[x0+width,panelFace(x0)+.57,z0-.21],
      [x1-width,panelFace(x1)+.57,z1-.21],[x1+width,panelFace(x1)+.57,z1-.21],
      [x0-width,panelFace(x0)-.16,z0+1.21],[x0+width,panelFace(x0)-.16,z0+1.21],
      [x1-width,panelFace(x1)-.16,z1+1.21],[x1+width,panelFace(x1)-.16,z1+1.21],
    ]));
  }
}
building=union([building,...diagonals]);

const cuts=[];
function glazing(start,end,count,z0,z1,depth) {
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const a=length*(i+.135)/count, b=length*(i+.865)/count;
    cuts.push(hull([
      ...ring3(rect(a,-depth,b,1.56),z0),
      ...ring3(rect(a,-depth,b,1.56),z1-depth-1.42),
      ...ring3(rect(a,1.18,b,1.56),z1),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
glazing([27.06,-19.66],[7.03,-19.66],8,.55,2.84,.36);
glazing([-5.53,-17.68],[-20.7,-17.81],6,4.03,7.91,.37);
glazing([5.3,-17.56],[-4.9,-17.66],3,.68,3.54,.41);
building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.013).getMesh());
if (building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zalen en entree zijn niet één gesloten printdeel');
await writeLandmark({slug:'stadsgehoorzaal-vlaardingen',base,nodes:[['building:theater',building]],catalog:{
  name:'Stadsgehoorzaal Vlaardingen',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-14,-21],[.3,-20],[14,-23]],
  replacesBuildings:['NL.IMBAG.Pand.0622100000065098','NL.IMBAG.Pand.0622100000065099'],
  description:'Stadsgehoorzaal van Sybold van Ravesteyn met behouden langskap, toneeltoren en vernieuwde glasgevel met X-verstijvingen. Lage technische aanbouw direct tegen het theater en zaalvolumes van de latere uitbreiding opgenomen.',
  realWorld:{groundNapM:ground,mainHallRidgeNapM:12.61,towerRoofNapM:18.73,glassFoyerRoofNapM:11.83},
  sources:['PDOK BAG 0622100000065098 en 0622100000065099, AHN5 DSM/DTM (0,5 m), actuele orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0622100000065098',
    'https://stadsgehoorzaal.nl/over-de-stadsgehoorzaal',
    'https://sbke.nl/bekijk-erfgoed/10796/',
    'https://www.nationaalarchief.nl/onderzoeken/fotocollectie/af5030d6-d0b4-102d-bcf8-003048976d84'],
}});
