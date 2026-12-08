// Schouwburg en Concertzaal Tilburg: twee panden, één steunvrij complex met passage.
import { Manifold, ccw, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[133947,396159], angle=2.62*Math.PI/180;
const maaiveld=14.65, base=-.8, at=nap=>nap-maaiveld;
const historic=[[22.96,1.87],[23.01,16.58],[21.51,16.59],[21.52,18.55],[12.57,18.55],[12.55,15.12],[5.16,15.11],
  [2.48,16.68],[1.49,15.1],[-9.82,15.12],[-12.54,16.69],[-13.48,15.1],[-24.79,15.13],[-27.58,16.74],[-28.48,15.13],
  [-32.22,15.14],[-32.32,29.63],[-32.79,33.51],[-29.7,33.5],[-29.72,41.03],[-36,41],[-38.69,44.16],[-44.76,48.53],
  [-78.11,63.08],[-86.63,47.19],[-91.06,28.75],[-84.16,5.8],[-88.74,4.4],[-86.06,-4.33],[-69.9,-4.37],[-69.89,1.91]];
const modern=[[40.47,-51.94],[94.53,-42.66],[85.3,11.25],[77.02,9.88],[76.56,12.91],[34.94,5.78],[35.42,2.84],
  [16.47,-.55],[16.07,1.88],[12.62,1.88],[13.59,-5.3],[32.08,-2.13]];
const court=[[53.15,-24.24],[68.57,-17.03],[76.59,-14.46],[80.31,-10.24],[81.3,-4.59],
  [85.04,-24.85],[82.04,-25.34],[83.13,-31.7],[51.08,-37.18],[49.91,-30.38],[51.61,-31.46],[53.02,-31.92],
  [54.71,-31.2],[55.52,-29.69],[54.79,-27.67],[51.88,-25.54],[50.58,-25.18]];
const block=(points,nap)=>prism(points,base,at(nap));
const plane=(points,nap)=>hull([...ring3(points,base),...points.map(([x,y])=>[x,y,at(nap(x,y))])]);
const step=(x0,y0,x1,y1,h0,h1)=>box(x0,y0,at(h0),x1,y1,at(h1));

// Toneeltoren en afgeschuinde zaalkap van Holt en Bijvoet.
const tower=[[-59.1,48.32],[-74.26,54.93],[-78.92,44.37],[-80.02,44.52],[-83.42,25.78],[-83.62,16.2],
  [-67.13,15.25],[-65.77,20.94],[-66.77,21.21],[-62.13,41.36],[-60.96,41.1]];
const theaterHall=[[-66.73,16.42],[-60,16.21],[-52.8,16.25],[-46.3,17.69],[-43.49,20.03],[-40.94,23.89],
  [-39.4,28.1],[-39.46,33.12],[-40.9,37.28],[-43.25,39.65],[-59.56,46.98],[-63.1,41.13]];
const roundFoyer=[[-60.76,6.69],[-52.1,6.52],[-47.7,7.15],[-44.01,8.35],[-41.28,11.01],
  [-41.04,13.32],[-42,16.38],[-44.81,19.62],[-46.3,17.69],[-52.87,16.25],[-60.76,16.27]];
const oldFoot=prism(historic,base-.5,36);
let old=union([
  block(historic,21.59),
  block([[-60.68,1.4],[13.84,1.4],[13.64,16.77],[-30.98,16.77],[-32.08,33.85],[-37.58,42.96],
    [-44.49,48.78],[-58.16,54.72],[-62.17,44.08]],24.24),
  plane(tower,(x,y)=>42.626+.0057*x-.0021*y),
  plane(theaterHall,(x,y)=>37.98+.1153*x-.0276*y),
  block(roundFoyer,28.55),
  block([[-89,-6],[-59.85,-5.8],[-60.6,14.61],[-66.8,16.88],[-83.68,16.32],[-83.1,7.05],[-89,4.8]],26.2),
  block([[11.91,1.66],[23.48,1.67],[23.22,16.91],[12.1,16.88]],25.62),
  block([[-85.65,24.5],[-80.2,24.47],[-78.34,26.99],[-83.39,28.3]],22.71),
  step(-57.72,28.0,-44.67,30.6,28.9,33.04),
  step(-19.96,6.13,-7.12,7.38,24.05,25.52),
  step(2.84,5.95,9.8,8.3,24.05,25.16),
]).intersect(oldFoot);

// De oorschelp van Jo Coenen heeft een vlak buitendak binnen een golvende stalen dakrand.
const concertProfile=[
  [37.7,-.12,38.85],[40.34,-19.8,38.6],[43.86,-23.28,38.35],[49.03,-24.14,38.5],
  [55.44,-21.95,38.85],[66.54,-18.04,39.22],[75.9,-14.74,40.18],[79.48,-12.01,40.82],
  [81.12,-6.66,41.08],[80.72,-2.14,40.5],[78.71,1.87,39.52],[74.66,5.51,38.83],
  [69.15,6.8,38.7],[58.95,5.08,39.32],[49.52,3.35,40.58],[40.41,1.77,39.27],
];
const center=[57.68,-7.69], inner=concertProfile.map(([x,y])=>[center[0]+.865*(x-center[0]),center[1]+.865*(y-center[1])]);
const concertParts=concertProfile.flatMap(([x,y,z],i)=>{
  const j=(i+1)%concertProfile.length, [nx,ny,nz]=concertProfile[j];
  return [
    hull([...ring3([center,inner[i],inner[j]],base),...ring3([center,inner[i],inner[j]],at(38.26))]),
    hull([...ring3([[x,y],[nx,ny],inner[i]],base),[x,y,at(z)],[nx,ny,at(nz)],[...inner[i],at(38.26)]]),
    hull([...ring3([[nx,ny],inner[j],inner[i]],base),[nx,ny,at(nz)],[...inner[j],at(38.26)],[...inner[i],at(38.26)]]),
  ];
});
const newFoot=prism(modern,base-.5,36);
const facade=(u,v)=>[40.47+54.06*u-8.94*v,-51.94+9.28*u+53.94*v];
const band=(u0,v0,u1,v1)=>[facade(u0,v0),facade(u1,v0),facade(u1,v1),facade(u0,v1)];
let newHall=union([
  block(modern,25.48),
  block(band(-.025,-.03,1.02,.16),33.52),
  block(band(-.025,.11,.21,.78),33.59),
  block(band(.865,.085,1.02,1.03),29.66),
  block(band(.973,.13,1.02,1.03),34.72),
  block(band(.16,.83,.88,1.08),26.59),
  block(band(.104,.015,.61,.09),34.87),
  block([[31.17,-2.9],[40.3,-1.34],[37.91,5.26],[32.39,2.85]],29.66),
  block([[50.3,-30.49],[50.91,-31.58],[52.97,-32.15],[55.04,-31.16],[55.69,-29.61],[55.03,-27.47],[51.75,-25.32],[50.12,-26.91]],35.87),
  ...concertParts,
]).intersect(newFoot).subtract(prism(court,at(16.1),34));

// Gesloten loopbrug met taps toelopende voetopening voor de 1:1000-print.
const bridgePlan=[[12.58,2.08],[13.56,-5.3],[33.4,-2.31],[34.79,2.15],[27.87,3.03],[24.46,1.48],[16.3,-.14],[16.14,2.0]];
const bridge=block(bridgePlan,23.98);
const passageProfile=[[23.08,-1.4],[28.24,-1.4],[28.24,2.08],[25.66,4.84],[23.08,2.08]];
const passage=hull(passageProfile.flatMap(([x,z])=>[[x,-10.55,z],[x,6.75,z]]));
let building=union([old,newHall,bridge]).subtract(passage);
const cuts=[];
function glazing(start,end,count,width,low,high,depth){
  const [dx,dy]=[end[0]-start[0],end[1]-start[1]], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const x=length*(i+.5)/count;
    cuts.push(hull([
      ...ring3(rect(x-width,-depth,x+width,2.52),low),
      ...ring3(rect(x-width,-depth,x+width,2.52),high-depth-2.23),
      ...ring3(rect(x-width,2.05,x+width,2.52),high),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
glazing([-29.9,15.12],[8,15.12],10,1.39,1.06,5.32,.56);
glazing([-25.9,1.89],[-63.27,1.89],10,1.19,1.06,5.44,.45);
glazing(facade(.92,0),facade(.07,0),13,1.27,1.12,4.44,.5);
glazing(facade(1,.93),facade(1,.20),10,1.30,1.32,6.44,.57);
glazing([46.02,7.63],[72.16,12.12],7,1.39,1.13,4.55,.47);
building=building.subtract(union(cuts));
building=new Manifold(building.simplify(.021).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zalen en loopbrug vormen geen gesloten lichaam');
await writeLandmark({slug:'schouwburg-concertzaal-tilburg',base,nodes:[['building:theater',building]],catalog:{
  name:'Schouwburg Concertzaal Tilburg',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-95,20],[-80,-14],[-40,-12],[10,30],[37,-47],[99,-35],[88,17]],replacesBuildings:[
    'NL.IMBAG.Pand.0855100000703021','NL.IMBAG.Pand.0855100000108397'],
  description:'Wederopbouwschouwburg van Holt en Bijvoet en het carré van Jo Coenen met golvende Concertzaal, foyer, binnenplaats en loopbrug.',
  realWorld:{groundNapM:maaiveld,stageRoofNapM:42.21,concertHallRoofNapM:38.26,concertHallWaveNapM:41.08},
  sources:['PDOK BAG, 3D Basisvoorziening, AHN5 (0,5 m), actuele orthofoto, 8 december 2026',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/532169',
    'https://www.architectuurgids.nl/project/item/prj_id/1091/alfa/k',
    'https://www.monumententilburg.nl/monumenten/schouwburg/',
    'https://www.omroepbrabant.nl/nieuws/6008003/fietsenstalling-concertzaal-tilburg-heropend-na-verbouwing'],
}});
