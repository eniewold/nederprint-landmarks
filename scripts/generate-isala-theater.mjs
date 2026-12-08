// Isala Theater: terugliggende glasfoyer, woongevel en de hogere zaal aan de achterzijde.
import { Manifold, box, circle, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const origin=[100039,438442], angle=25.7*Math.PI/180, ground=-1.74, base=-.8;
const at=nap=>nap-ground;
const outline=[[-22.25,-25.71],[19.4,-25.71],[19.41,-20.73],[16.54,-20.73],[16.55,-7.98],
  [19.25,-7.98],[19.27,31],[13.27,31.01],[13.27,30.30],[-18.64,30.29],[-18.53,24.16],
  [-20.05,24.15],[-20.05,17.05],[-22.27,17.04]];
const solid=(points,nap)=>prism(points,base,at(nap));
const block=(x0,y0,x1,y1,nap)=>box(x0,y0,base,x1,y1,at(nap));
const stageTower=solid([[-22.48,10.59],[13.83,10.9],[13.40,24.26],[-20.12,24.29],[-20.15,17.16],[-22.48,17.13]],21.64);
const hallWing=solid([[-22.57,-5.7],[3.88,-5.72],[4.32,2.4],[7.54,1.52],[8.22,2.37],[19.51,2.58],
  [19.45,31.21],[13.07,31.18],[13.78,10.96],[-22.66,10.74]],10.38);
const backWing=block(-18.78,23.91,13.43,30.58,6.69);
const front=hull([
  ...ring3(rect(-22.64,-23.9,19.65,-13.02),base),
  ...ring3(rect(-22.64,-23.9,19.65,-13.02),at(4.01)),
  ...ring3(rect(-22.64,-25.87,19.65,-13.02),at(6.23)),
  ...ring3(rect(-22.64,-25.87,19.65,-13.02),at(14.20)),
]);
const frontTop=solid([[-22.61,-22.72],[19.62,-22.72],[19.62,-12.97],[-22.66,-12.9]],18.91);
const bays=[[-20.14,-15.08,-25.09],[-12.51,-7.67,-24.60],[-4.67,3.37,-24.8],[6.22,11.76,-24.74],[14.40,19.53,-24.24]];
const rooftopHomes=bays.map(([left,right,frontY])=>hull([
  ...ring3(rect(left,-22.84,right,-14.5),at(14.02)),
  ...ring3(rect(left,frontY,right,-14.5),at(16.52)),
  ...ring3(rect(left,frontY,right,-14.5),at(19.62)),
]));
const rooftopTerrace=block(-22.49,-25.93,19.53,-14.3,14.18).intersect(box(-50,-40,at(6.17),50,50,at(15)));
const technical=[];
for(let i=0;i<5;i++){
  const y=18.46+i*.85;
  technical.push(box(-14.95,y,at(21.54),9.47,y+.57,at(21.82)));
}
technical.push(box(-16.91,2.47,at(10.13),-14.04,5.08,at(11.98)));
technical.push(box(-17.82,13.94,at(21.56),-15.58,15.72,at(22.11)));
const posts=[];
for(const x of [-19.45,-11.63,-3.74,3.98,12.30,17.62]){
  const plinth=prism(circle([x,-24.88],.61,12),base,at(5.96));
  const cap=hull([...ring3(circle([x,-24.88],.52,12),at(4.27)),
    ...ring3(circle([x,-24.75],.79,12),at(5.84))]);
  posts.push(plinth,cap);
}
const forms=[
  block(-22.63,-24.0,19.6,31.3,2.37),stageTower,hallWing,backWing,front,frontTop,rooftopTerrace,...rooftopHomes,...technical,
  block(-22.58,-10.73,19.52,2.87,7.28),block(-22.5,-13.23,16.58,-11.71,16.69),
  block(-22.4,-11.82,15.75,-10.46,5.35),block(11.88,2.54,19.42,10.95,10.34),
  block(-22.43,-5.19,-18.72,6.43,2.4),
];
let building=union(forms).intersect(prism(outline,base-.5,32));

const cuts=[];
function facade(start,end,count,width,low,high,depth){
  const [dx,dy]=[end[0]-start[0],end[1]-start[1]], length=Math.hypot(dx,dy);
  for(let i=0;i<count;i++){
    const x=length*(i+.5)/count;
    cuts.push(hull([
      ...ring3(rect(x-width,-depth,x+width,1.86),low),
      ...ring3(rect(x-width,-depth,x+width,1.86),high-depth-1.42),
      ...ring3(rect(x-width,1.29,x+width,1.86),high),
    ]).rotate([0,0,Math.atan2(dy,dx)*180/Math.PI]).translate([...start,0]));
  }
}
// De foyer onder de appartementen en de getrapte woonlaag aan het plein.
facade([12.12,-23.9],[-21.74,-23.9],10,1.31,.45,4.90,.62);
facade([17.94,-23.9],[13.04,-23.9],2,.78,.47,3.50,.48);
for(const low of [8.44,11.28,14.1]){
  facade([18.48,-25.73],[-20.96,-25.73],11,1.21,low,low+2.18,.34);
}
for(const [x0,x1,y] of bays){
  facade([x1-.34,y],[x0+.38,y],1,Math.min(1.68,(x1-x0)*.33),18.59,21.14,.36);
}
facade([-17.48,30.29],[12.33,30.29],7,1.34,.66,4.73,.47);
building=union([building.subtract(union(cuts)),...posts]);
building=new Manifold(building.simplify(.016).getMesh());
if(building.status()!=='NoError'||building.decompose().length!==1)throw new Error('Zaal, foyer en bovenbouw vormen geen gesloten lichaam');
await writeLandmark({slug:'isala-theater',base,nodes:[['building:theater',building]],catalog:{
  name:'Isala Theater Capelle aan den IJssel',origin,xAxis:[Math.cos(angle),Math.sin(angle)],groundOffsetMetres:0,
  groundSamplePoints:[[-20,-29],[-10,-31],[2,-31],[15,-29],[-18,34],[-8,36],[6,35],[16,34]],
  replacesBuildings:['NL.IMBAG.Pand.0502100000009024'],
  description:'Isala Theater met hoge glasfoyer onder de woongevel, gestaffelde woonlaag en het hogere zaalblok achter de voorbouw.',
  realWorld:{groundNapM:ground,stageTowerRoofNapM:21.64,frontUpperRoofNapM:19.62},
  sources:['PDOK BAG, 3D Basisvoorziening, AHN5 (0,5 m), actuele orthofoto, 8 december 2026',
    'https://www.isalatheater.nl/organisatie-1mrc','https://www.ggharchitecten.nl/portfolio/isalatheater-capelle-aan-den-ijssel/',
    'https://commons.wikimedia.org/wiki/File:Stadsplein_Capelle.JPG'],
}});
