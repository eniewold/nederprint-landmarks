// Theater Sneek: geknikte groendakkap, glasfoyer en de kroon van de toneeltoren.
import { Manifold, box, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[173034,560576], angle=10.45*Math.PI/180, ground=.61, base=-.8;
const at=nap=>nap-ground;
const outline=[[22.05,-21.91],[20.25,-21.91],[20.28,-1.98],[23.62,-1.99],[23.63,5.89],[20.28,5.89],
  [20.3,19.8],[22.09,20.12],[11.87,20.13],[11.87,22.96],[1.68,22.93],[1.64,35.13],[-12.19,34.3],
  [-12.9,34.62],[-25.7,20.51],[-25.73,-12.43],[-14.5,-12.45],[-14.5,-16.95],[-10.93,-27.67],
  [-7.66,-27.92],[-6.65,-27.05],[-4.53,-26.64],[-4.5,-29.47],[3.14,-32.23],[5.85,-28.3],
  [5.81,-23.87],[6.45,-21.92],[11.27,-21.87],[11.25,-25.24],[10.41,-25.24],[10.38,-33.47],
  [22.03,-33.5],[22.06,-25.27],[18.57,-25.26],[18.58,-22.23]];
const solid=(points,nap)=>prism(points,base,at(nap));
const plane=(points,nap)=>hull([...ring3(points,base),...points.map(([x,y])=>[x,y,at(nap(x,y))])]);
const block=(x0,y0,x1,y1,nap)=>box(x0,y0,base,x1,y1,at(nap));
const podium=[[-25.48,12.89],[-25.13,-2.16],[-23.23,-10.26],[-12.66,-10.58],
  [-11.74,-8.07],[-9.95,-8.03],[-9.64,2.1],[-9.37,12.97]];
const stage=solid(podium,24.72);
const ridge=[
  [-25.48,12.88,25.39],[-25.57,7.85,25.94],[-25.8,2.59,25.46],[-25.94,-2.43,25.85],
  [-24.77,-7.41,26.06],[-23.19,-10.34,25.68],[-17.88,-10.75,26.1],[-12.57,-10.62,25.86],
  [-11.3,-8.17,25.39],[-9.85,-7.99,25.98],[-9.72,-3.22,25.68],[-9.4,.51,26.02],
  [-9.33,4.52,25.76],[-9.19,9.23,26.12],[-9.36,12.97,25.62],[-16.59,13.07,26.06],[-20.82,13.01,25.59],
];
const center=[-17.35,1.3];
const crown=ridge.map(([x,y,z],i)=>{
  const [nx,ny,nz]=ridge[(i+1)%ridge.length];
  const inner=(u,v)=>[center[0]+.88*(u-center[0]),center[1]+.88*(v-center[1])];
  return hull([...ring3([[x,y],[nx,ny],inner(x,y),inner(nx,ny)],base),
    [x,y,at(z)],[nx,ny,at(nz)],[...inner(x,y),at(24.68)],[...inner(nx,ny),at(24.68)]]);
});
const centralRoof=hull([
  ...ring3([[-10.32,-10.55],[13.17,-10.46],[13.34,5.47],[13.97,9.63],[12.25,14.61],[-10.33,14.91]],base),
  [-10.32,-10.55,at(10.43)],[13.17,-10.46,at(8.13)],[13.34,5.47,at(8.51)],[13.97,9.63,at(9.53)],
  [12.25,14.61,at(10.4)],[-10.33,14.91,at(13.45)],
  [-9.9,-7.89,at(13.72)],[9.66,-7.85,at(13.72)],[9.69,11.86,at(13.73)],[-8.75,11.65,at(13.79)],
]);
const plantedCrest=hull([
  ...ring3([[-8.71,-6.59],[8.16,-5.56],[8.03,10.22],[-8.26,11.06]],at(12.81)),
  [-7.03,-6.21,at(14.44)],[6.45,-5.38,at(14.61)],[6.43,8.95,at(14.48)],[-7.43,9.77,at(14.41)],
]);
const upperLateral=plane([[-9.42,12.55],[8.08,11.87],[12.24,14.61],[10.49,16.53],[.15,19.57],[-7.68,19.92]],(x,y)=>26.12-.838*y-.02*x);
const sideFoyer=plane([[1.24,2.93],[15.18,1.08],[16.92,8.96],[14.43,15.29],[8.72,16.79],[4.19,18.55]],(x,y)=>18.2-.60*x+.005*y);
const frontContour=[[16.3,-22.21],[20.42,-22.21],[20.44,-2.13],[23.76,-2.15],[23.77,6.12],[20.44,6.09],
  [20.54,20.34],[9.6,20.4],[9.7,9.22],[11.54,2.8],[11.92,-9.6],[15.87,-10.44]];
const frontFoyer=plane(frontContour,(x,y)=>7.6236+.014*x+.0055*y);
const lowForms=[
  solid(outline,4.27),stage,...crown,centralRoof,plantedCrest,upperLateral,sideFoyer,frontFoyer,
  block(-25.94,-12.58,-9.19,20.65,13.23),
  solid([[-13.65,14.59],[-9.53,14.56],[-7.6,19.21],[1.71,17.89],[1.62,22.72],[11.92,22.98],
    [1.73,23.1],[1.68,35.34],[-.81,35.29],[-13.65,20.68]],9.4),
  solid([[-25.69,20.29],[-13.56,20.34],[-.75,35.05],[-12.7,34.87]],5.96),
  block(10.26,-33.66,22.19,-24.94,7.79),
  solid([[-4.61,-29.64],[3.21,-32.46],[5.94,-28.39],[5.99,-23.81],[-2.08,-22.21]],5.74),
  solid([[-14.62,-12.81],[-10.01,-12.64],[-9.9,-10.83],[14.56,-10.47],[16.24,-20.3],[-.41,-22.37],[-4.86,-20.38],[-10.96,-27.83],[-14.67,-17.07]],7.54),
  solid([[-3.61,14.12],[.72,13.08],[2.71,16.32],[.80,18.51],[-2.94,17.62]],12.53),
  solid([[2.89,-.62],[6.37,1.07],[5.55,5.66],[3.13,6.03]],15.24),
  solid([[-25.21,-9.90],[-22.52,-10.47],[-23.61,-7.12],[-25.94,-8.28]],25.78),
];
let building=union(lowForms).intersect(prism(outline,base-.5,35));

// Schuine stijlen geven op schaal het onregelmatige ritme van de glasfoyer.
const ribs=[];
for(const [y,lean] of [[-20.67,.68],[-15.1,-.82],[-9.61,.68],[-4.13,-.76],[7.34,.71],[12.79,-.67],[18.1,.76]]){
  const atFace=(y)=>20.27+.0005*y;
  ribs.push(hull([
    [atFace(y)-.32,y-.49,base],[atFace(y)-.32,y+.49,base],[atFace(y)+.14,y-.42,base],[atFace(y)+.14,y+.42,base],
    [atFace(y)-.28,y+lean-.56,at(7.84)],[atFace(y)-.28,y+lean+.56,at(7.84)],
    [atFace(y)+.54,y+lean-.5,at(7.84)],[atFace(y)+.54,y+lean+.5,at(7.84)],
  ]));
}
const fanRibs=[];
for(const [lowY,topY] of [[-.83,-6.59],[.94,-2.14],[2.65,2.24],[4.30,6.43],[5.87,10.86]]){
  const frontAt=y=>-9.83+.034*(y+6);
  fanRibs.push(hull([
    [frontAt(lowY)-.85,lowY-.48,at(15.15)],[frontAt(lowY)-.85,lowY+.48,at(15.15)],
    [frontAt(lowY)-.48,lowY-.44,at(15.15)],[frontAt(lowY)-.48,lowY+.44,at(15.15)],
    [frontAt(topY)-.37,topY-.48,at(24.77)],[frontAt(topY)-.37,topY+.48,at(24.77)],
    [frontAt(topY)+.44,topY-.47,at(24.77)],[frontAt(topY)+.44,topY+.47,at(24.77)],
  ]));
}
const cuts=[];
function glazing(y0,y1,front,count,depth,low,high){
  for(let i=0;i<count;i++){
    const y=y0+(y1-y0)*(i+.5)/count;
    const w=(y1-y0)/count*.28;
    cuts.push(hull([
      ...ring3(rect(front-depth,y-w,front+1.85,y+w),low),
      ...ring3(rect(front-depth,y-w,front+1.85,y+w),high-depth-1.42),
      ...ring3(rect(front+1.22,y-w,front+1.85,y+w),high),
    ]));
  }
}
glazing(-21.0,-2.8,20.26,6,.47,.74,6.51);
glazing(6.7,19.14,20.27,4,.49,.79,6.51);
glazing(-1.75,5.64,23.62,2,.56,.67,3.54);
glazing(-32.8,-25.46,22.06,2,.41,1.4,5.51);
building=union([building.subtract(union(cuts)),...ribs,...fanRibs]);
building=new Manifold(building.simplify(.021).getMesh());
building=union(building.decompose().filter(part=>Math.abs(part.volume())>1e-8));
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zaal, toneeltoren en foyer vormen geen gesloten lichaam');
await writeLandmark({slug:'theater-sneek',base,nodes:[['building:theater',building]],catalog:{
  name:'Theater Sneek',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-28,-11],[-28,17],[24,-31],[25,-16],[27,1],[25,16],[-10,38]],
  replacesBuildings:['NL.IMBAG.Pand.1900100000313951'],
  description:'Theater Sneek van Alberts & Van Huut, met schuine glasstijlen aan de Westersingel, groendak en geknikte toneeltorenkroon.',
  realWorld:{groundNapM:ground,mainStageRoofNapM:24.72,roofCrownNapM:26.12,greenRoofNapM:14.61},
  sources:['PDOK BAG, 3D Basisvoorziening, AHN5 (0,5 m), actuele orthofoto, 8 december 2026',
    'https://www.architectuur.org/bouwwerk/899/Theater.html','https://frisobouwgroep.nl/projecten/herontwikkeling-theater-sneek'],
}});
