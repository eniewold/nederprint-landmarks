// Theater Heerlen: terugliggende entree, halfronde zaal en vlak toneelhuis van Peutz.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[196189,322025], angle=29.9*Math.PI/180;
const ground=107.34, base=-1.52, at=height=>height-ground;
const outline=[
  [-19.61,29.06],[-19.61,26.44],[-23.15,26.44],[-23.14,27.64],[-54.58,27.69],
  [-54.6,-23.72],[-23.05,-23.72],[-23.05,-22.47],[-19.49,-22.47],[-19.48,-25.53],
  [38.93,-25.32],[38.9,-16.02],[55.33,-16.04],[55.29,19.78],[38.74,19.79],
  [38.77,29.26],
];
const newWing=[[-54.7,-23.81],[-18.85,-23.82],[-18.85,27.72],[-54.7,27.73]];
const lowerParts=[
  prism(newWing,base,at(117.68)),
  box(-20.2,-25.61,base,38.85,29.41,at(121.38)),
];
const foyer=hull([
  ...ring3(rect(38.1,-16.07,52.26,19.85),base),
  ...ring3(rect(38.1,-16.07,52.73,19.85),at(109.53)),
  ...ring3(rect(38.10,-16.16,55.4,19.92),at(112.92)),
  ...ring3(rect(38.10,-16.16,55.4,19.92),at(121.53)),
]);
// De RABOzaal heeft een rechte rug tegen de toneeltoren en een breed gekromd midden.
const fanEnd=Array.from({length:25},(_,i)=>{
  const t=-Math.PI/2+i*Math.PI/24;
  return [19.9+14.49*Math.cos(t),2.02+15.03*Math.sin(t)];
});
const fanHall=prism([[8.16,-12.86],...fanEnd,[8.16,17.04]],base,at(126.63));
const stageHouse=box(-8.1,-13.88,base,9.24,18.16,at(136.79));
const newerHall=box(-49.82,-21.26,base,-24.82,11.89,at(125.23));
const plant=[
  box(-15.27,-7.40,at(121.22),-7.87,9.15,at(123.25)),
  box(-15.28,11.57,at(121.21),-10.56,16.15,at(123.65)),
  box(-14.35,-11.65,at(121.25),-10.25,-7.49,at(123.63)),
  box(-7.89,20.72,at(121.20),-4.4,25.18,at(122.09)),
  box(11.45,-20.88,at(121.05),14.45,-18.95,at(121.78)),
  box(-.41,.7,at(136.68),2.28,3.54,at(137.87)),
  box(-5.38,8.7,at(136.68),-3.54,12.7,at(137.24)),
  box(3.84,-7.5,at(136.7),6.49,-4.75,at(137.29)),
];
const solar=[];
for(const [y0,y1] of [[-12.47,-8.60],[-7.53,-3.65],[-2.63,1.25],[2.25,6.2],[7.2,10.15]]) {
  solar.push(box(-47.81,y0,at(125.13),-26.49,y1,at(125.56)));
}
solar.push(box(-51.05,19.52,at(117.57),-25.73,23.41,at(118.11)));
solar.push(box(-51.05,15.43,at(117.57),-25.73,18.39,at(118.05)));

let building=union([...lowerParts,foyer,fanHall,stageHouse,newerHall,...plant,...solar])
  .intersect(prism(outline,base,at(146)));
const cuts=[];
function glazing(start,end,count,z0,z1,depth) {
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const a=length*(i+.135)/count, b=length*(i+.865)/count;
    cuts.push(hull([
      ...ring3(rect(a,-depth,b,.95),z0),
      ...ring3(rect(a,-depth,b,.95),z1-depth-.83),
      ...ring3(rect(a,.39,b,.95),z1),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
// Lange in tweeën gelede glazen pui en glasritme van het toneelhuis.
glazing([55.30,18.49],[55.32,-14.51],12,6.06,9.75,.55);
glazing([55.30,18.49],[55.32,-14.51],12,10.12,12.64,.52);
glazing([39.0,-25.30],[-17.85,-25.50],16,5.12,12.17,.43);
glazing([9.23,17.06],[9.23,-12.83],10,20.4,28.27,.28);
building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.018).getMesh());
if (building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zalen en foyer zijn niet één gesloten printdeel');
await writeLandmark({slug:'theater-heerlen',base,nodes:[['building:theater',building]],catalog:{
  name:'Theater Heerlen',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[58.0,-5],[58.0,12.2],[41.7,-24.1]],
  replacesBuildings:['NL.IMBAG.Pand.0917100000035500'],
  description:'Theater van Peutz met terugliggende entree onder de breed uitkragende glasfoyer, afgeronde RABOzaal, hoog vlak toneelhuis en later toegevoegde Limburgzaal met achtervleugel en zonnepanelen.',
  realWorld:{groundNapM:ground,foyerRoofNapM:121.53,mainHallRoofNapM:126.63,stageHouseRoofNapM:136.79,roofPlantNapM:137.87},
  sources:['PDOK BAG 0917100000035500, AHN5 DSM/DTM (0,5 m), actuele orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000035500',
    'https://www.plt.nl/jouw-bezoek/theater-heerlen/ontdek-de-geschiedenis-van-theater-heerlen',
    'https://www.agsarchitects.net/portfolio-item/parkstad-limburg-theater/',
    'https://architectenweb.nl/projecten/project.aspx?id=46184'],
}});
