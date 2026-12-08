// Theater de Kampanje: historische werfgebouwen met industriële kappen en de nieuwe toneeltoren.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[113457,552601], angle=-5.2*Math.PI/180, ground=1.35, base=-.8;
const at=nap=>nap-ground;
const grounds=[[-61,-71],[-59,74],[-33,34],[-12,35],[0,2],[5,-15],[56,-18],[45,-74]];
const outline=[[50.44,-69.13],[50.48,-63.97],[56.33,-63.83],[56.58,-22.73],[50.74,-22.87],[50.81,-12],
  [36.3,-11.89],[36.2,-12.39],[30.31,-12.41],[30.3,-11.87],[20.33,-11.8],[20.31,-10.7],[18.35,-10.71],
  [18.32,-11.8],[15.79,-11.78],[15.59,-37.12],[15.57,-38.26],[13.59,-38.2],[13.55,-37.11],[9.79,-37.1],
  [9.74,-38.19],[-.66,-38.16],[-.62,-33.33],[2.25,-33.35],[2.38,-21.01],[1.77,-20.99],[1.77,-16],
  [2.37,-16],[2.23,-3.67],[-7.71,-3.69],[-7.68,29.77],[-38.31,29.81],[-38.34,5.65],[-44.32,5.67],
  [-44.37,70.63],[-58.77,70.56],[-58.69,-75.73],[-48.33,-75.75],[-48.32,-68.62],[-46.62,-68.6],
  [-48.32,-64.75],[-46.62,-64.77],[-46.62,-55.62],[-44.39,-55.58],[-44.45,-33.26],[-6.01,-33.25],
  [-6.13,-38.14],[-21.24,-38.06],[-20.27,-46.1],[-20.29,-65.32],[-14.92,-65.32],[-14.92,-62.79],
  [-8.5,-62.83],[-8.5,-68.57]];
const block=(points,nap)=>prism(points,base,at(nap));
const lowBlock=(x0,y0,x1,y1,nap)=>box(x0,y0,base,x1,y1,at(nap));
const slope=(points,height)=>hull([...ring3(points,base),...points.map(([x,y])=>[x,y,at(height(x,y))])]);
function hippedRange(x0,y0,x1,y1,eave,ridge,hip){
  return hull([...ring3(rect(x0,y0,x1,y1),base),...ring3(rect(x0,y0,x1,y1),at(eave)),
    [(x0+x1)/2,y0+hip,at(ridge)],[(x0+x1)/2,y1-hip,at(ridge)]]);
}
function gableAlongX(x0,y0,x1,y1,eave,ridge){
  return hull([...ring3(rect(x0,y0,x1,y1),base),...ring3(rect(x0,y0,x1,y1),at(eave)),
    [x0,(y0+y1)/2,at(ridge)],[x1,(y0+y1)/2,at(ridge)]]);
}

// De langgerekte werkplaats en de dwars erop gebouwde Koninklijke Marine Stadshal.
const westRange=hippedRange(-59.2,-2.86,-44.22,71.08,6.12,11.19,7.19);
const theaterCafe=hippedRange(-59,-56.61,-44.31,-33.11,6.12,11.18,7.36);
const cityHall=gableAlongX(-59.06,-26.91,2.52,-10.55,11.3,13.86);
const cityHallLights=[];
for(let i=0;i<10;i++){
  const x=-55.7+i*5.22;
  for(const [y,h] of [[-25.17,12.50],[-21.3,13.55],[-13.18,13.22]]){
    cityHallLights.push(slope(rect(x,y,x+2.55,y+1.65),(xx,yy)=>h+.09*(yy-y)));
  }
}
function sheds(x0,x1,ranges){
  return ranges.map(([y0,y1,low,ridge])=>hull([...ring3(rect(x0,y0,x1,y1),base),
    [x0,y0,at(low)],[x1,y0,at(low)],[x0,y1-1.42,at(ridge)],[x1,y1-1.42,at(ridge)],
    [x0,y1,at(low+.3)],[x1,y1,at(low+.3)]]));
}
const northSheds=sheds(-38.67,-7.58,[[3.48,5.68,7.05,9.52],[5.45,13.24,6.75,10.18],
  [13.02,21.8,6.83,10.11],[20.08,30.05,6.73,10.05]]);
const southSheds=sheds(-8.8,7.13,[[-68.7,-61.48,11.84,15.14],[-62.92,-56.05,11.81,15.36],
  [-57.79,-50.6,11.92,15.33],[-51.79,-45.97,11.98,15.16],[-47.56,-40.61,11.94,15.12]]);

// Basiliekvorm van de voormalige ketelmakerij, lichtstraten en toneeltoren.
const mainWall=hull([...ring3(rect(15.23,-69.33,51.10,-11.54),base),
  ...ring3(rect(15.23,-69.33,51.10,-11.54),at(9.87)),
  [32.94,-69.33,at(15.08)],[33.54,-11.54,at(15.19)]]);
const tallNave=hull([...ring3(rect(23.86,-69.1,42.01,-11.62),base),
  ...ring3(rect(23.86,-69.1,42.01,-11.62),at(15.38)),
  [33.09,-69.1,at(18.14)],[33.58,-11.62,at(18.36)]]);
const flyTower=hull([...ring3([[24.06,-58.76],[41.81,-58.77],[41.99,-43.1],[24.25,-41.43]],base),
  [24.06,-58.76,at(25.76)],[41.81,-58.77,at(25.75)],[41.99,-43.1,at(25.90)],[24.25,-41.43,at(25.96)],
  [33.39,-58.77,at(28.26)],[34.03,-41.43,at(28.47)]]);
const longLights=[];
for(const [y,h] of [[-66.5,18.64],[-62.24,18.68],[-38.99,18.88],[-34.34,18.95],[-29.62,18.99],
  [-24.68,18.88],[-19.82,18.78],[-14.82,18.71]]){
  longLights.push(hull([...ring3(rect(24.34,y,41.53,y+2.72),at(14.98)),
    [24.34,y,at(h-2.95)],[41.53,y,at(h-2.83)],[33.28,y,at(h-.46)],[33.28,y+1.44,at(h)]]));
}

const shells=[
  block(outline,5.95),westRange,theaterCafe,cityHall,...cityHallLights,...northSheds,...southSheds,
  lowBlock(-59,-33.87,-8.84,-25.1,8.35),lowBlock(-44.72,-10.8,2.22,-3.64,8.1),
  lowBlock(-21.18,-65.42,-14.5,-38.0,13.12),lowBlock(-14.59,-63.1,-8.37,-42.58,11.89),
  lowBlock(6.7,-68.69,15.82,-38.14,12.46),lowBlock(-8.6,-42.14,15.9,-36.79,12.49),
  slope([[50.3,-64.6],[56.62,-64.53],[56.9,-22.07],[50.62,-22.19]],(x,y)=>23.062-.3056*x+.0018*y),
  mainWall,tallNave,flyTower,...longLights,
  lowBlock(-58.83,-75.83,-48.18,-68.61,7.05),
];
const modernFoyer=[[-.05,-36.84],[2.77,-37.25],[15.77,-36.52],[15.89,-20.11],[11.03,-20.7],[10.19,-18.96],
  [8.64,-18.47],[7.12,-19.05],[6.71,-20.77],[2.69,-20.7],[-.05,-21.2]];
const chimney=lowBlock(18.25,-12.22,20.33,-10.64,19.86);
const olderChimney=lowBlock(-48.9,-68.49,-46.70,-66.63,19.20);
const foyerJoin=lowBlock(-.72,-38.32,15.63,-33.16,5.64);
let building=union([union(shells).intersect(prism(outline,base-.5,35)),block(modernFoyer,5.87),foyerJoin,chimney,olderChimney]);

// Recessen geven het ritme van de grote glasstroken en de lagere werkplaatsramen.
const cuts=[];
function glazing(start,end,count,width,low,high,depth){
  const dx=end[0]-start[0],dy=end[1]-start[1], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const x=length*(i+.5)/count;
    cuts.push(hull([
      ...ring3(rect(x-width,-depth,x+width,1.82),low),
      ...ring3(rect(x-width,-depth,x+width,1.82),high-depth-1.7),
      ...ring3(rect(x-width,1.55,x+width,1.82),high),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
glazing([-58.77,-2.22],[-58.77,68.38],16,1.34,.86,4.22,.42);
glazing([15.8,-11.78],[50.55,-11.99],5,2.16,.85,7.6,.64);
glazing([50.11,-69.13],[17.02,-68.88],6,1.43,.88,7.45,.42);
glazing([-10.66,-33.26],[-45.45,-33.26],8,1.57,.78,5.3,.47);
building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.018).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('De werfgebouwen vormen geen gesloten lichaam');
await writeLandmark({slug:'theater-de-kampanje',base,nodes:[['building:theater',building]],catalog:{
  name:'Theater de Kampanje Den Helder',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:grounds,replacesBuildings:['NL.IMBAG.Pand.0400100000024699','NL.IMBAG.Pand.0400100000045187'],
  description:'Theater de Kampanje in de Rijkswerf, met ketelmakerij en toneeltoren, Stadshal, historische zijvleugels, sheddaken en lage verbindingsfoyer.',
  realWorld:{groundNapM:ground,stageTowerRoofNapM:28.47,ketelmakerijRoofNapM:18.36,cityHallRidgeNapM:13.86},
  sources:['PDOK BAG, 3D Basisvoorziening, AHN5 (0,5 m), luchtfoto, 8 december 2026',
    'https://www.kampanje.nl/historie-willemsoord-theater-de-kampanje-ywql',
    'https://www.architectuur.org/bouwwerk/907/Theater_De_Kompanje.html',
    'https://www.nationalestaalprijs.nl/sites/default/files/imported_files/1501/SCHOUWBURG_DE_KAMPANJE_DEN_HELDER_-_vD-K_en_IMD_-_Nationale_Staalprijs_2016_-_lowres.pdf'],
}});
