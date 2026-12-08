// Schouwburg Hengelo: betonnen zaalcilinder, nevenzalen en open entreeluifel.
import { Manifold, box, circle, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[251115,475916], angle=-20*Math.PI/180, ground=17.8, base=-.8;
const at=nap=>nap-ground;
const outline=[[-21.39,-40.7],[-1.01,-37.61],[5.5,-38.9],[10.27,-38.47],[14.81,-36.97],[19.03,-34.22],
  [21.12,-28.96],[23.03,-23.59],[24.13,-18],[24.41,-12.33],[25.04,-12.42],[23.39,-8.81],[24.36,-8.74],
  [24.13,-1.47],[25.12,-.94],[25.53,.13],[25.09,1.25],[24.01,1.75],[23.06,30.05],[-7.09,39.88],
  [-9.01,32.94],[-13.01,34.04],[-19.44,10.78],[-15.41,9.67],[-21.7,-13.19],[-22.8,-19.4],[-23.09,-30.06]];
const block=(points,nap)=>prism(points,base,at(nap));
const lowBlock=(x0,y0,x1,y1,nap)=>box(x0,y0,base,x1,y1,at(nap));
const coneBase=[5.7,-19.45], hallR=20.12;
const cylinder=block(circle(coneBase,hallR,64),41.43);
const recessedRoof=[
  block([[-4.12,-39.28],[2.12,-40.3],[6.79,-30.43],[17.78,-35.77],[16.19,-42.3]],45),
  block([[17.68,-7.42],[23.77,-9.67],[26.63,-10.51],[28.13,-3.96],[18.15,-3.46]],45),
];
const cylinderTrim=cylinder.subtract(union(recessedRoof).intersect(box(-50,-60,at(36.89),44,0,45)));
const upperMain=block([[-15.03,-20.56],[2.97,-22.04],[24.68,-19.8],[24.35,-9.28],[14.34,-5.43],
  [12.42,-.75],[12.10,1.19],[8.46,2.1],[-.38,1.98],[.11,3.54],[-5.98,5.02],[-8.75,1.69],[-8.44,-2.36]],41.43);
const smallerHall=block([[-13.88,19.01],[-12.6,18.55],[-13.67,15.12],[13.93,7.67],[20.41,31.25],[-7.29,40.5],
  [-9.01,32.58],[-11.87,33.88],[-8.65,31.44],[-11.42,22.58]],30.79);
const lowerTheater=block([[-25,-42],[.4,-38.1],[1.8,-35.8],[-1.52,-32.41],[-13.84,-25.72],[-13.68,-14.53],
  [-8.08,-2.48],[-4.33,1.15],[-1.78,4.27],[.68,6.17],[4.36,10.67],[-14.28,15.71],[-18.64,34.52],[-26,34.78]],26.53);
const lowerEast=block([[2.6,-11.1],[26.82,-14.8],[27.16,29.3],[20.12,31.04],[14.18,7.64],[8.37,3.09],[.11,5.77]],25.15);
const forms=[block(outline,24.88),cylinderTrim,upperMain,smallerHall,lowerTheater,lowerEast,
  block([[-15.87,.11],[-8.14,-2.35],[-7.99,1.82],[-15.03,4.02]],41.18),
  block([[1.09,-38.66],[12.57,-38.71],[14.66,-35.88],[3.92,-35.1]],36.91),
  block([[6.5,-31],[17.9,-36.2],[15.81,-36.9],[6.11,-38.48],[3.96,-35.39]],40.98),
  lowBlock(18.37,-24.39,22.14,-20.07,43.64),
  lowBlock(-2.39,17.92,1.10,21.03,32.3),
  lowBlock(9.53,13.07,13.34,16.67,32.32),
  lowBlock(-21.75,-19.97,-18.48,-17.29,27.68)];
let building=union(forms).intersect(prism(outline,base-.5,36));

// Het hoge glasvlak en de omlopende plint met horizontale raambanden.
const cuts=[];
function glazing(start,end,count,width,low,high,depth){
  const [dx,dy]=[end[0]-start[0],end[1]-start[1]], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const x=length*(i+.5)/count;
    cuts.push(hull([
      ...ring3(rect(x-width,-depth,x+width,1.91),low),
      ...ring3(rect(x-width,-depth,x+width,1.91),high-depth-1.74),
      ...ring3(rect(x-width,1.65,x+width,1.91),high),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
glazing([-2.53,-37.84],[-20.20,-40.56],4,1.66,1.0,4.19,.47);
glazing([23.55,27.59],[24.72,-6.58],7,1.94,.76,5.77,.68);
glazing([-19.32,-4.88],[-15.46,9.17],3,.79,1.16,4.23,.43);
glazing([23.09,-23.48],[19.85,-31.37],4,.74,8.35,20.80,1.08);
building=building.subtract(union(cuts));

// Het stalen raster van de glazen foyer blijft open op de kaart. Elke ligger loopt
// met een afgeschuinde onderzijde naar de staanders toe.
const canopy=[];
for(const [y,x,h] of [[-6.2,33.92,25.86],[-.91,35.27,26.01],[4.55,36.64,26.16],
  [10.08,37.83,26.33],[15.61,38.94,26.44],[21.03,39.98,26.58],[26.61,41.08,26.68]]){
  const support=29.4+.12*y;
  for(const [x0,x1] of [[21.96,support],[support,x]]){
    const mid=(x0+x1)/2;
    const endZ=at(h-.96)-(mid-x0)*1.09;
    for(const edge of [x0,x1]){
      const profile=[[edge,at(h)],[mid,at(h)],[mid,at(h-.96)],[edge,endZ]];
      canopy.push(hull(profile.flatMap(([x,z])=>[[x,y-.55,z],[x,y+.55,z]])));
    }
  }
  canopy.push(lowBlock(support-.64,y-.66,support+.64,y+.66,h),lowBlock(x-.60,y-.65,x+.60,y+.65,h));
}
building=union([building,...canopy]);
building=new Manifold(building.simplify(.018).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zalen en entree sluiten niet tot één printlichaam');
await writeLandmark({slug:'schouwburg-hengelo',base,nodes:[['building:theater',building]],catalog:{
  name:'Schouwburg Hengelo',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-28,-37],[-26,-23],[-22,16],[-16,36],[2,43],[46,27],[45,3],[31,-24],[13,-43]],
  replacesBuildings:['NL.IMBAG.Pand.0164100000014750'],
  description:'Schouwburg Hengelo van Jan Hoogstad, met de ronde grote zaal, vlakke dakvolumes, lagere zijzalen en de open luifel aan de Beursstraat.',
  realWorld:{groundNapM:ground,mainHallRoofNapM:41.43,smallerHallRoofNapM:30.79,highestInstallationNapM:43.64},
  sources:['PDOK BAG, 3D Basisvoorziening, AHN5 (0,5 m), actuele orthofoto, 8 december 2026',
    'https://www.architectuur.org/bouwwerk/277/Schouwburg.html','https://pbta.nl/projecten/schouwburg-hengelo/',
    'https://www.schouwburghengelo.nl/open-monumentendag-rondleidingen/12-09-2026-11-00'],
}});
