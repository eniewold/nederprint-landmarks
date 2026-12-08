import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='rotterdamse-schouwburg';
const angle=17.43*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-1.07;
const base=-.8;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(40)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const plan=[[21.24,7.07],[23.79,7.07],[23.74,26.25],[16.41,26.25],[16.38,40.67],[-7.89,40.68],[-7.94,26.25],
 [-23.66,26.24],[-23.6,2.97],[-24.73,2.96],[-25.86,-21.17],[-9.68,-21.19],[-9.68,-28.26],[-2.72,-28.26],
 [-2.74,-29.41],[11.36,-29.40],[11.39,-28.25],[21.29,-28.22]];
const foundations=prism(plan,base,relative(6.96));
const westWing=roofed([[-23.66,26.24],[-10.08,26.24],[-10.07,5.99],[-12.25,2.81],[-23.61,2.97]],
 [[0,-.002,19.978]]);
const eastWing=roofed([[18.75,7.10],[23.78,7.07],[23.74,26.25],[16.28,26.25],[16.31,7.12]],
 [[0,-.002,19.977]]);
const westWorkshop=roofed([[-25.86,-21.17],[-19.48,-21.18],[-18.70,2.69],[-24.73,2.96]], [[-.009,0,7.243]]);
const westAnnex=roofed([[-19.70,-21.18],[-12.22,-21.18],[-12.19,3.06],[-19.58,2.97]], [[-.008,0,10.251]]);
const stageHouse=roofed([[-10.40,6.42],[19.11,6.47],[19.11,26.23],[16.39,26.24],
 [16.38,28.78],[-7.89,28.78],[-7.93,26.22],[-10.39,26.22]],[[0,0,32.918]]);
const foyer=roofed([[-7.94,25.79],[16.42,25.79],[16.38,40.67],[-7.89,40.68]], [[.001,-.001,22.967]]);
const hall=roofed([[-12.48,-19.44],[21.25,-18.78],[21.24,7.23],[-12.33,7.23]],
 [[.577,-.001,22.236],[-.578,-.001,27.228],[.044,-.002,21.275],[-.041,-.003,21.633]]);
const eastHallRoof=roofed([[11.35,-28.25],[17.99,-28.24],[17.99,-21.35],[21.26,-21.34],
 [21.25,-18.19],[11.26,-18.15]], [[-.578,-.001,27.228]]);
const westHallRoof=roofed([[-12.45,-21.19],[-9.68,-21.20],[-9.68,-28.23],[-6.3,-28.23],[-6.21,-18.99],
 [-12.39,-18.99]],[[.577,-.001,22.236]]);
const roofMonitor=roofed([[1.62,-17.60],[7.95,-16.97],[7.37,7.31],[1.87,7.28]], [[.001,-.001,22.454]]);
const hallRear=roofed([[-8.26,-28.25],[-2.74,-28.26],[-2.74,-29.41],[11.36,-29.40],[11.39,-28.25],
 [17.12,-28.22],[17.02,-15.86],[-7.49,-15.96]], [[-.002,-.011,17.762]]);
const rearPlant=roofed(rect(.48,-25.46,9.86,-16.69),[[.004,-.066,18.997]]);
const rearDuct=roofed(rect(10.13,-27.07,14.38,-21.58),[[.004,-.005,19.132]]);
const rearVent=roofed(rect(4.09,-26.82,12.82,-18.22),[[.017,-.009,19.348]]);
const backPorch=roofed(rect(17.92,-28.22,21.29,-21.28),[[-.018,0,7.924]]);
const westPlant=roofed(rect(-17.59,3.42,-11.72,7.82),[[.001,-.003,23.172]]);
const eastPlant=roofed(rect(15.13,2.33,19.71,5.54),[[-.009,.011,21.248]]);

const ventilation=[];
for(const [x,y,w,l,z] of [[-9.16,10.55,1.56,2.32,34.34],[-9.06,22.13,1.60,2.12,34.22],
 [-3.88,14.75,1.3,1.68,33.63],[2.5,18.9,1.5,2.1,33.68],[9.90,9.86,1.8,1.5,33.47],
 [14.2,12.3,1.9,1.7,33.57],[-20.10,10.72,1.9,2.05,20.87],[-19.50,17.98,1.63,2.24,20.72]]){
 const z0=z>30?32.8:19.79;
 ventilation.push(tapered(rect(x-w/2,y-l/2,x+w/2,y+l/2),
  rect(x-w*.43,y-l*.42,x+w*.43,y+l*.42),z0,z));
}

function facadeRecess(cx,y,width,z0,z1,depth) {
 return hull([z0,z1].flatMap((z,i)=>[cx-width/2,cx+width/2].flatMap(x=>
  [-.33,depth].map(d=>[x,y-d,relative(z-(i===1?1.12*(d+.33):0))]))));
}
const glazing=[];
const frames=[];
for(const x of [-3.64,4.28,12.17]){
 glazing.push(facadeRecess(x,40.65,5.48,.06,4.43,.95),facadeRecess(x,41.43,5.61,6.31,12.77,.68));
 frames.push(hull([
  ...ring3(rect(x-3.39,40.02,x+3.39,40.57),relative(4.23)),
  ...ring3(rect(x-3.37,40.03,x+3.37,41.42),relative(5.42)),
  ...ring3(rect(x-3.31,40.06,x+3.31,41.42),relative(13.13)),
 ]));
}
for(const x of [-21.41,-18.54,-15.52,-12.84,20.24,22.7]){
 for(const z of [4.1,8.05,12.08,16.3])glazing.push(facadeRecess(x,26.24,1.33,z,z+1.6,.48));
}
for(const x of [-6.25,-2.05,2.2,6.4,10.7]){
 glazing.push(hull([1.13,4.18].flatMap((z,i)=>[x-.92,x+.92].flatMap(xx=>
  [-1.53,.61].map(d=>[xx,-28.30+d,relative(z-(i===1?1.12*(d+1.53):0))])))));
}

const detailed=union([foundations,westWing,eastWing,westWorkshop,westAnnex,stageHouse,foyer,hall,eastHallRoof,westHallRoof,roofMonitor,hallRear,
 rearPlant,rearDuct,rearVent,backPorch,westPlant,eastPlant,...ventilation,...frames]).subtract(union(glazing));
const theater=new Manifold(detailed.getMesh());
const unsupported=downFaces(theater,base);
if(unsupported.length||theater.decompose().length!==1||theater.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:theater.decompose().map(part=>part.boundingBox()),genus:theater.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:theater',theater]],catalog:{
 name:'Rotterdamse Schouwburg (Rotterdam)',origin:[92185,437220],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-6.3,43.2],[-2.5,43.7],[1.6,43.5],[5.3,43.7],[9.2,43.6],[13.2,43.2]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000700394'],
 description:'Schouwburg van Wim Quist met een hoge toneeltoren, brede drievaks entree aan het Schouwburgplein en de flauw gebroken kap boven de zaal.',
 realWorld:{address:'Schouwburgplein 25, Rotterdam',construction:'1988, Wim Quist',
 groundNapM:groundNAP,stageTowerRoofNapM:32.918,hallRidgeNapM:21.4,bagFootprintM2:2802.74},
 sources:['https://www.architectuur.org/bouwwerk/41/Schouwburg.html','https://www.theaterrotterdam.nl/renovaties-schouwburg-8jf1',
 'https://www.bkor.nl/beeld/three-columns/','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000700394','https://www.ahn.nl/ahn-viewer'],
}});
