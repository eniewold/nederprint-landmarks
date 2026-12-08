// De Harmonie: theaterzalen, glasgevel en de in oktober 2026 heropende entree.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[181914,579347], angle=-12.68*Math.PI/180;
const ground=1.53, base=-.8, at=height=>height-ground;
const outline=[
  [-49.08,-11.56],[-50.43,-11.56],[-50.43,-13.89],[-49.08,-13.89],[-49.06,-21.13],
  [-47.08,-21.08],[-47.04,-30.68],[55.84,-30.66],[59.07,-29.87],[61.12,-28.45],
  [62.6,-26.45],[63.36,-24.08],[63.37,-18.01],[55.96,-18.02],[55.98,10.15],
  [47.88,10.15],[47.9,11.82],[29.09,11.83],[29.08,10.15],[-30.66,10.13],[-30.67,11.08],
  [-31.96,11.08],[-31.44,12.58],[-31.58,14.12],[-26.84,12.61],[-26.72,13.05],[-31.81,14.71],
  [-35.75,18.43],[-41.89,21.78],[-50.33,24.85],[-55.4,25.25],[-57.56,24.28],[-58.99,22.43],
  [-59.59,19.84],[-59.31,17.36],[-58.02,13.02],[-55.66,9.71],[-52.61,8.21],[-49.11,8.28],
];
const block=(x1,y1,x2,y2,top)=>box(x1,y1,base,x2,y2,at(top));
const angledRoof=(shape,plane)=>hull([...ring3(shape,base),...shape.map(([x,y])=>[x,y,at(plane(x,y))])]);

// De naar het plein draaiende curve van de voormalige foyer, nu stadszaal TOON.
const toon=[
  [-32.21,9.05],[-31.56,14.66],[-34.02,17.04],[-37.26,19.46],[-41.44,21.61],
  [-45.9,23.41],[-50.45,24.92],[-53.85,25.38],[-55.6,25.28],[-57.28,24.56],
  [-58.65,23.11],[-59.41,21.3],[-59.64,19.72],[-59.32,17.31],[-58.4,14.12],[-57.12,11.43],
  [-55.33,9.62],[-52.47,8.12],[-49.0,8.03],[-49.0,6.11],[-32.25,8.7],
];
const buildingParts=[
  prism(outline,base,at(7.86)),
  prism(toon,base,at(10.59)),
  block(-52.02,9.53,-46.58,16.98,13.66),
  block(-50.47,-21.38,-9.98,14.74,21.82),
  block(-47.15,-30.8,55.94,-19.49,14.65),
  angledRoof(rect(-12.98,-21.37,3.54,10.42),(x,y)=>21.08-.042*x),
  angledRoof(rect(-10.49,-16.77,3.53,8.7),(x,y)=>28.28-.020*x),
  angledRoof(rect(2.95,-22.18,30.01,11.5),(x,y)=>21.24-.1168*x),
  angledRoof(rect(29.02,-20.56,48.02,11.90),(x,y)=>26.12+.013*x),
  angledRoof(rect(47.49,-20.62,56.15,10.25),(x,y)=>26.87-.271*x),
  block(55.53,-30.84,63.53,-17.91,8.42),
  box(-26.72,-16.64,at(21.72),-13.53,-8.32,at(23.23)),
  box(-43.13,-12.39,at(21.71),-33.28,-7.42,at(23.06)),
  box(-46.89,-16.69,at(21.69),-29.91,-14.91,at(23.12)),
  box(-30.03,-11.95,at(21.70),-23.93,-8.20,at(24.67)),
  box(-31.66,-5.45,at(21.71),-27.31,.10,at(24.80)),
  box(-26.78,2.64,at(21.70),-19.43,4.29,at(22.84)),
  box(-10.39,-24.25,at(14.55),3.37,-20.75,at(17.06)),
  box(24.33,-23.9,at(14.55),29.47,-20.52,at(15.06)),
  box(9.58,-29.35,at(14.59),13.5,-27.9,at(16.08)),
  box(2.95,-.22,at(20.37),5.87,3.33,at(22.23)),
  box(-5.84,.77,at(28.24),-3.79,4.56,at(29.69)),
  box(-2.87,-11.29,at(28.25),-1.11,-9.07,at(29.25)),
];
let building=union(buildingParts).intersect(prism(outline,base,35));

// Nieuwe doorgaande entree en terugliggende deuren tegenover Neushoorn.
const foyerPortal=hull([
  ...ring3(rect(-24.4,9.35,-10.65,11.54),base),
  ...ring3(rect(-24.4,9.35,-10.65,11.54),at(4.80)),
  ...ring3(rect(-24.4,9.35,-10.65,11.73),at(5.42)),
]);
building=union([building,foyerPortal]);
const cuts=[];
function glazing(start,end,count,z0,z1,depth) {
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const a=length*(i+.135)/count, b=length*(i+.865)/count;
    cuts.push(hull([
      ...ring3(rect(a,-depth,b,1.15),z0),
      ...ring3(rect(a,-depth,b,1.15),z1-depth-.87),
      ...ring3(rect(a,.46,b,1.15),z1),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
glazing([-24.15,11.54],[-11.10,11.54],5,.63,2.88,.5);
glazing([-30.40,10.13],[-13.65,10.13],5,7.63,18.97,.24);
glazing([-12.68,10.36],[1.29,10.36],4,7.65,18.23,.25);
glazing([4.32,10.15],[27.75,10.15],7,7.15,14.75,.22);
// Onder de ronde rode band blijven de openingen van stadszaal TOON leesbaar.
glazing([-55.1,25.19],[-50.61,24.9],2,.58,3.69,.45);
glazing([-50.29,24.83],[-42.21,21.91],3,.57,3.64,.42);
glazing([-41.74,21.69],[-35.85,18.48],2,.57,3.59,.48);

// Het hoge glasvlak en de twee balkonstroken aan de waterzijde.
glazing([-49.09,-20.45],[-49.09,-14.03],2,1.08,4.78,.44);
glazing([-49.09,-11.41],[-49.09,7.53],5,1.08,4.78,.44);
glazing([-49.09,-11.42],[-49.09,6.42],1,6.47,9.43,.88);
glazing([-49.09,-11.42],[-49.09,6.09],1,11.55,17.92,1.18);

building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.018).getMesh());
if (building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zalen en entree zijn niet één gesloten printdeel');
await writeLandmark({slug:'de-harmonie-leeuwarden',base,nodes:[['building:theater',building]],catalog:{
  name:'Stadsschouwburg De Harmonie (Leeuwarden)',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-28,17],[-12,14],[19,15],[24,-34]],
  replacesBuildings:['NL.IMBAG.Pand.0080100000359755'],
  description:'Stadsschouwburg van Frits van Dongen met ronde stadszaal TOON, de nieuwe ingang tegenover Neushoorn, oplopend zaaldak, lange glasgevel en hoge toneelhuizen. Nieuw entreeportaal naar foto’s van de heropening op 3 oktober 2026.',
  realWorld:{groundNapM:ground,roundFoyerRoofNapM:10.59,largestHallRoofNapM:21.82,highestStageHouseNapM:28.49,otherStageHouseNapM:26.74},
  sources:['PDOK BAG 0080100000359755, AHN5 DSM/DTM (0,5 m), actuele orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000359755',
    'https://www.architectuur.org/bouwwerk/146/Stadsschouwburg_De_Harmonie.html',
    'https://programmabinnenstad.nl/de-harmonie-gaat-weer-open/',
    'https://www.bpdcultuurfonds.nl/actueel/nieuws/stadsschouwburg-de-harmonie-heropend-met-nieuwe-stadszaal-toon'],
}});
