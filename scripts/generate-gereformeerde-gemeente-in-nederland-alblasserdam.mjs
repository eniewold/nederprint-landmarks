import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='gereformeerde-gemeente-in-nederland-alblasserdam';
const origin=[105083,430583];
const angle=-26.10*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.05;
const base=-2.20;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(15)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}


const streetWest = [[-8.30,-15.81],[3.85,-15.25],[4.08,-10.78],[-2.15,-10.75],[-2.16,7.23],[-8.23,7.27]];
const whiteGable = roofed(streetWest,[[.696,-.009,11.40],[-.722,-.006,8.383]]);
const mainHall = roofed([[-2.34,-10.90],[10.49,-10.82],[11.52,-8.12],[11.45,7.29],
  [-2.27,7.33]],[[0,-.002,9.654],[0,.8,18.42]]);
const eastHallSide = roofed([[8.58,-7.11],[14.58,-6.69],[12.35,4.76],[10.96,6.11],[8.65,5.25]],[
  [-.020,-.006,9.379],[-.797,-.194,17.027],
]);
const raisedEastRoof = roofed([[11.35,-6.69],[14.35,-6.67],[11.52,4.59],[8.65,4.60]],[[ -.020,-.006,9.379]]);
const streetEast = roofed([[3.80,-14.16],[16.77,-10.96],[11.68,10.31],[9.12,10.42],
  [9.44,-7.72],[3.87,-9.60]],[
  [.804,.184,2.441],[-.797,-.194,17.027],[-.20,.798,17.802],
]);
const centralEntryRoof = roofed([[-2.20,-14.77],[8.83,-12.94],[10.61,-8.20],
  [4.78,-7.56],[-2.6,-10.87]],[[ -.20,.798,17.802],[0,-.002,9.674]]);
const rearRoof = roofed([[-9.63,7.10],[-2.17,7.10],[3.57,7.15],[3.55,13.07],
  [-9.60,13.14]],[[.687,-.01,10.793],[-.688,-.017,7.934],[-.010,-1.026,18.415]]);
const rearSideRoof = roofed([[-2.46,7.04],[11.69,7.05],[11.62,10.32],[3.42,10.54],
  [3.45,8.91],[-2.38,8.89]],[[.013,-1.391,19.504]]);
const rearLeanTo = roofed(rect(-9.61,12.88,-3.85,14.74),[[.002,-1.233,18.761]]);
const peak= [4.51,-8.65,relative(11.66)];
const roofFinial = hull([...ring3(rect(3.97,-9.21,5.08,-8.10),relative(9.49)),peak]);
const roofLights = [[2.66,-3.96,3.98,-3.10],[2.98,4.03,4.49,4.95]].map(outline =>
  taper(rect(...outline),rect(outline[0]+.10,outline[1]+.10,outline[2]-.10,outline[3]-.10),9.38,10.60));
const streetStep = prism([[-3.4,-15.82],[-.68,-15.65],[-.65,-15.42],[-3.41,-15.55]],base,relative(1.25));

const openings=[
  recess(-2.20,-15.53,1,.047,0,1,1.67,1.25,4.64,.52),
  recess(-2.20,-15.53,1,.047,0,1,1.80,5.75,8.31,.37),
  recess(-5.4,-15.68,1,.047,0,1,1.14,2.16,4.62,.35),
  recess(.88,-15.39,1,.047,0,1,1.14,2.16,4.62,.35),
  recess(-5.32,-15.67,1,.047,0,1,.94,5.73,7.33,.30),
  recess(.99,-15.38,1,.047,0,1,.94,5.73,7.33,.30),
  recess(6.78,-13.78,.971,.24,-.24,.971,2.32,1.15,4.42,.51),
  recess(10.43,-12.53,.971,.24,-.24,.971,1.32,5.08,7.19,.33),
];
for (const y of [-9.68,-5.58,-1.55,2.55]) {
  openings.push(recess(-8.27,y,0,1,1,0,1.24,2.77,5.54,.34));
}
for(const x of [-7.13,-4.75,.48]) {
  openings.push(recess(x,13.11,1,0,0,-1,1.02,1.26,4.61,.39));
}
const structure=union([whiteGable,mainHall,eastHallSide,raisedEastRoof,streetEast,centralEntryRoof,...roofLights,
  rearRoof,rearSideRoof,rearLeanTo,roofFinial,streetStep]);
const church=new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Gemeente in Nederland (Alblasserdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-8,-18],[-5,-17],[-1,-18],[2,-17],[6,-15],[16,-14],[-10,-15]],
  replacesBuildings:['NL.IMBAG.Pand.0482100001243739'],
  description:'Na de oorlog herbouwde zaalkerk aan de Kerkstraat met twee puntgevels, een terugliggende entree en lagere achteraanbouw.',
  realWorld:{address:'Kerkstraat 42, Alblasserdam',construction:'herbouwd na verwoesting in de Tweede Wereldoorlog; daarna meermaals uitgebreid',bagYear:1800,bagFootprintM2:602.51,groundNapM:groundNap,ahnRoofTopNapM:11.64},
  sources:['https://www.gergeminned.nl/gemeenten/alblasserdam',
    'https://commons.wikimedia.org/wiki/Category:Gereformeerde_Gemeente_in_Nederland,_Alblasserdam',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0482100001243739','https://www.ahn.nl/ahn-viewer'],
}});
