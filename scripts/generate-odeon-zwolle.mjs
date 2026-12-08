// Schouwburg Odeon: pleingevel, historische zaalkap en de theateruitbreiding rond de binnenhof.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[202853,502768], angle=21.3*Math.PI/180;
const ground=2.85, base=-.72, at=height=>height-ground;
const outline=[[5.78,21.28],[2.95,26.3],[-8.7,20.41],[-11.21,20.44],[-14.03,21.99],[-14.71,21.55],
  [-13.76,20.14],[-26.69,11.79],[-21.12,-.49],[-22.1,-.9],[-14.29,-19.34],[25.2,-18.25],[32.28,17.71],
  [14.4,17.89],[14.51,20.89],[13.57,23],[9.67,21.21]];
const solid=(points,height)=>prism(points,base,at(height));
const slope=(points,height)=>hull([...ring3(points,base),...points.map(([x,y])=>[x,y,at(height(x,y))])]);
const block=(x0,y0,x1,y1,height)=>box(x0,y0,base,x1,y1,at(height));

// De hellende dakvlakken van de Hanzestrohmzaal komen samen boven de Blijmarkt.
const auditorium=hull([
  ...ring3([[-15.46,-18.48],[-14.43,-19.75],[13.88,-19.22],[12.10,-5.39],[-9.55,-5.47]],base),
  [-15.46,-18.48,at(12.99)],[-14.43,-19.75,at(12.05)],[13.88,-19.22,at(12.18)],
  [12.10,-5.39,at(12.84)],[-9.55,-5.47,at(12.92)],
  [-11.4,-12.17,at(18.75)],[11.79,-12.06,at(18.75)],
]);
const historicFront=hull([
  ...ring3([[-22.45,-.75],[-14.53,-19.32],[-11.26,-12.32],[-10.51,-5.47],[-10.98,2.65],[-12.12,3.44]],base),
  [-22.45,-.75,at(13.45)],[-14.53,-19.32,at(12.09)],[-10.51,-5.47,at(12.91)],[-10.98,2.65,at(13.97)],
  [-12.12,3.44,at(13.70)],[-11.45,-12.02,at(18.73)],[-14.51,-3.05,at(18.55)],
]);
const dommerholt=hull([
  ...ring3([[11.35,-19.05],[22.33,-18.78],[22.73,-5.48],[11.56,-5.36]],base),
  [11.35,-19.05,at(14.55)],[22.33,-18.78,at(14.63)],[22.73,-5.48,at(14.75)],[11.56,-5.36,at(14.47)],
  [11.56,-12.02,at(21.04)],[22.58,-11.96,at(20.80)],
]);
const foyer=solid([[-27.01,11.88],[-22.20,1.58],[-19.77,2.50],[-12.75,5.63],[-10.45,3.98],
  [-9.93,16.76],[-12.68,18.86]],11.24);
const glassLink=slope([[-22.8,2.03],[-21.16,-.54],[-17.42,.01],[-11.49,2.88],[-13.04,6.17]],
  (x,y)=>16.33+.174*x-.412*y);
const flatWing=solid([[-2.8,-4.08],[11.72,-4.12],[11.77,4.14],[24.43,4.12],[26.58,16.83],
  [25.9,18.1],[-1.42,18.59],[-2.05,8.35],[-2.12,2.7]],12.12);
const wingLeanTo=slope([[22.88,-5.24],[24.39,-5.2],[25.35,-16.2],[32.51,18.06],[26.77,18.11],[24.34,13.83]],(x,y)=>29.63-.756*x+.132*y);
const flatRear=slope([[19.46,-8.59],[20.76,-6.59],[22.64,-5.38],[22,-18.48],[25.85,-16.85],
  [24.85,-4.81],[23.74,4.72],[19.71,4.73]],(x,y)=>52.62-1.733*x+.027*y);
const backRoof=slope([[11.10,-8.39],[14.65,-8.87],[15.0,4.82],[11.35,4.91]],(x,y)=>-7.73+1.747*x-.018*y);
const passage=slope([[-11.3,7.77],[-7.66,8.16],[-5.74,18.6],[-11.26,18.45]],(x,y)=>10.85+.162*x+.01*y);
const wallRoof=slope([[-6.06,18.72],[-4.37,8.18],[-1.52,8.16],[-.91,19.77]],(x,y)=>8.83-.13*x+.022*y);
const sideRange=solid([[-14.96,21.83],[-12.43,17.28],[-1.42,17.39],[14.65,17.15],[15.09,21.25],
  [13.73,23.41],[9.57,21.5],[5.60,21.57],[3.02,26.62],[-8.71,20.53]],6.52);
const gardenPassage=slope([[-13.13,18.04],[-11.36,18.63],[3.63,25.89],[2.95,26.62],[-8.95,20.36],
  [-10.84,20.65],[-14.93,22.17]],(x,y)=>7.303-.037*x+.061*y);
const features=[
  solid(outline,5.86),auditorium,historicFront,dommerholt,foyer,glassLink,flatWing,wingLeanTo,flatRear,backRoof,passage,wallRoof,sideRange,gardenPassage,
  solid([[-11.92,-5.96],[-2.13,-5.92],[-1.61,2.28],[-.72,5.64],[-10.55,5.48]],15.05),
  solid([[-10.91,4.9],[-1.68,4.53],[-1.42,9.23],[-10.5,8.61]],9.45),
  solid([[-8.07,8.16],[-4.16,8.17],[-5.44,17.21],[-6.61,16.41]],10.14),
  solid([[14.03,-8.59],[15.7,-8.99],[19.51,-9.15],[20.15,-7.9],[20.34,4.71],[14.46,4.72]],17.96),
  block(-10.49,-13.21,-8.31,-12.09,19.11),block(.47,.38,3.31,2.28,13.04),
  solid([[24.44,13.83],[26.98,14.01],[27.01,18.01],[24.22,18.13]],11.39),
];
let building=union(features).intersect(prism(outline,base-.12,25));

// Vijf boogramen in de pleingevel, portaal en rechte vensters in de moderne foyer.
const cuts=[];
function facade(start,end,count,width,low,spring,head,depth) {
  const dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const x=length*(i+.5)/count;
    const profile=[[x-width,low],[x+width,low],[x+width,spring],[x+.72*width,spring+.70*head],
      [x,spring+head],[x-.72*width,spring+.70*head],[x-width,spring]];
    cuts.push(hull(profile.flatMap(([u,z])=>[[u,-depth,z===low?z:z-(1.57+depth)*1.2],[u,1.57,z+Math.min(1.38,(z-low)*.28)]]))
      .rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
facade([-14.82,-18.09],[-21.7,-1.84],5,1.02,4.91,7.42,.91,.57);
facade([-14.82,-18.09],[-21.7,-1.84],5,.76,.55,2.69,.55,.44);
facade([-22.98,3.62],[-26.04,10.36],3,.68,4.13,6.66,.47,.42);
facade([-22.98,3.62],[-26.04,10.36],3,.68,.48,2.52,.46,.39);
building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.011).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Odeon print niet als één volume');
await writeLandmark({slug:'odeon-zwolle',base,nodes:[['building:theater',building]],catalog:{
  name:'Schouwburg Odeon Zwolle',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-28,8],[-24,-7],[-17,-19],[16,-20]],
  replacesBuildings:['NL.IMBAG.Pand.0193100000042207'],
  description:'Schouwburg Odeon met de boogramen aan de Blijmarkt, de historische kap, de foyer en de latere theaterzalen rond de binnenhof.',
  realWorld:{groundNapM:ground,mainHallRidgeNapM:18.75,secondHallRidgeNapM:21.04},
  sources:['PDOK BAG 0193100000042207, AHN5 DSM/DTM (0,5 m), actuele orthofoto, 8 december 2026',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000042207',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/41565','https://www.zwolle.nl/erfgoed/odeon',
    'https://www.locaties.nl/locatie/schouwburg_odeon-70739','https://www.zwolsetheaters.nl/organisatie'],
}});
