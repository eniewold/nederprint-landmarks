import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='onze-lieve-vrouw-geboorte-berkel-en-rodenrijs';
const origin=[92878,446206];
const angle=-8.40*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.95;
const base=-3.44;
const relative=nap=>nap-groundNap;
const roofPlanes=[[-.003,1.329,18.333],[.005,-1.308,17.625]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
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


const nave=roofed(rect(-18.22,-5.75,16.93,5.34),roofPlanes);
const choir=roofed([[12.96,-5.64],[16.77,-5.20],[19.89,-2.83],[20.41,1.60],[16.90,5.35],[13.17,5.32]],
  [...roofPlanes,[-1.309,-1.289,39.636],[-2.206,.141,54.859],[-1.411,1.274,41.827]]);
const northAisle=roofed(rect(-18.15,4.95,13.16,12.41),[[0,-1.338,22.012],[.002,1.365,-.302]]);
const southAisle=roofed(rect(-18.16,-12.91,13.21,-5.01),[[.001,1.336,22.692],[.002,-1.391,-1.232]]);
const facades=[
  roofed(rect(-18.23,-12.94,-17.69,-5.03),[[.001,1.336,22.99],[.002,-1.391,-1.01]]),
  roofed(rect(-18.23,4.93,-17.69,12.40),[[0,-1.338,22.27],[.002,1.365,-.07]]),
];
const northBridgeSteps=[[-12.73,-9.62],[4.63,7.77]].map(([x0,x1])=>
  roofed(rect(x0,12.19,x1,13.70),[[-.007,-.147,2.426]]));
const southBridgeStep=roofed(rect(4.72,-14.03,7.66,-12.62),[[0,.20,3.54]]);
const chapel=roofed(rect(12.94,-13.76,20.41,-5.46),[
  [.013,-1.329,-5.293],[.039,1.346,17.873],[1.366,-.046,-17.464],[-1.396,-.083,28.223],
]);
const eastLink=roofed(rect(13.06,-8.84,20.41,-2.23),[[.013,-1.329,-5.293],[.039,1.346,17.873]]);
const eastEntry=roofed(rect(16.80,-5.3,20.44,-2.30),[[-.027,.05,2.229]]);
const rearStep=roofed(rect(19.32,-13.78,20.44,-12.13),[[.219,-.108,-3.489]]);
const eastChoirPier=prism([[19.77,2.07],[20.13,1.55],[21.06,2.03],[20.82,2.96]],base,relative(8.43));

const towerX=-17.76,towerY=-.16;
const lowerTower=prism([[-19.82,-2.63],[-15.16,-2.72],[-15.16,2.57],[-19.82,2.10]],base,relative(17.65));
const towerCollar=taper(rect(-19.80,-2.57,-15.27,2.06),rect(-19.90,-2.66,-15.18,2.27),16.90,17.55);
const middleTower=prism(rect(-19.88,-2.61,-15.24,2.23),relative(17.53),relative(23.71));
const bellCollar=taper(rect(-19.86,-2.59,-15.27,2.21),rect(-19.99,-2.75,-15.11,2.43),23.31,23.90);
const bell=prism(rect(-19.94,-2.71,-15.15,2.39),relative(23.88),relative(25.71));
const gableShoulder=prism(rect(-19.85,-2.58,-15.24,2.28),relative(25.51),relative(26.56));
function octagon(r) {
  return Array.from({length:8},(_,i) => [towerX+r*Math.cos((i+.5)*Math.PI/4),towerY+r*Math.sin((i+.5)*Math.PI/4)]);
}
const roofSpike=hull([...ring3(octagon(2.26),relative(25.69)),
  ...ring3(octagon(1.82),relative(29.20)),[-17.85,-.27,relative(40.28)]]);
const clocks=[];
const towerDetails=[
  recess(-19.94,-.16,0,1,1,0,1.34,24.21,26.86,.45),
  recess(-19.89,-.88,0,1,1,0,1.03,19.05,21.88,.43),
  recess(-19.89,.57,0,1,1,0,1.03,19.05,21.88,.43),
  recess(-19.82,-.14,0,1,1,0,1.33,10.36,14.74,.44),
  recess(-19.82,-.09,0,1,1,0,1.14,6.53,8.31,.40),
  recess(-19.91,-.17,0,1,1,0,2.58,-1.74,4.53,.61),
  recess(-17.72,-2.73,1,0,0,1,1.41,24.18,26.67,.43),
  recess(-17.72,2.42,1,0,0,-1,1.41,24.18,26.67,.43),
];
for(const [x,y,tx,ty,ix,iy] of [[-19.83,-.17,0,1,1,0],[-15.27,-.17,0,1,-1,0],
  [-17.69,-2.58,1,0,0,1],[-17.69,2.28,1,0,0,-1]]){
  clocks.push(hull([
    [x-.98*tx,y-.98*ty,relative(26.12)],[x+.98*tx,y+.98*ty,relative(26.12)],
    [x+.095*ix,y+.095*iy,relative(28.98)],
    [x+.85*ix,y+.85*iy,relative(26.18)],
  ]));
}
const portalOutline=rect(-20.12,-1.71,-19.40,1.28);
const portal=roofed(portalOutline,[[0,1.65,5.31],[0,-1.65,4.65]]);
const portalPiers=[-1.42,1.02].map(y=>
  taper(rect(-20.13,y-.36,-19.43,y+.36),rect(-20.13,y-.31,-19.45,y+.31),groundNap+base,3.89));

const openings=[
  recess(-18.22,-8.73,0,1,1,0,2.14,-.94,8.56,.54),
  recess(-18.22,8.19,0,1,1,0,2.16,-.95,8.50,.54),
  recess(20.35,-.78,0,1,-1,0,1.45,3.04,11.89,.47),
  recess(18.25,4.02,.706,-.708,-.708,-.706,1.54,3.06,11.16,.45),
  recess(18.46,-4.05,.72,.69,-.69,.72,1.54,3.06,11.16,.43),
];
for(const x of [-14.14,-8.55,-2.96,2.63,8.23]){
  openings.push(recess(x,-12.92,1,0,0,1,1.47,-.15,4.64,.42));
  openings.push(recess(x,12.42,1,0,0,-1,1.52,-.30,4.60,.42));
  openings.push(recess(x,-5.72,1,0,0,1,1.32,7.28,12.82,.38));
  openings.push(recess(x,5.35,1,0,0,-1,1.32,7.18,12.68,.37));
}
const structure=union([nave,choir,northAisle,southAisle,...facades,...northBridgeSteps,southBridgeStep,
  chapel,eastLink,eastEntry,rearStep,eastChoirPier,lowerTower,towerCollar,middleTower,bellCollar,bell,gableShoulder,
  roofSpike,...clocks,portal,...portalPiers]);
const church=new Manifold(structure.subtract(union([...openings,...towerDetails])).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Onze Lieve Vrouw Geboorte (Berkel en Rodenrijs)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22,-7],[-22,-4],[-22,0],[-22,4],[-22,8]],
  replacesBuildings:['NL.IMBAG.Pand.1621100000017661'],
  description:'Neogotische kerk met brede zijbeuken, een driezijdig koor en westtoren met drie geledingen en achtzijdige spits.',
  realWorld:{address:'Noordeindseweg 102, Berkel en Rodenrijs',construction:'1865–1868, W.J. van Vogelpoel; verbreed in 1925–1926',monument:'gemeentelijk',bagFootprintM2:943.95,groundNapM:groundNap,nokNapM:17.99,ahn5SpireNapM:40.01},
  sources:['https://www.openmonumentendag.nl/monument/rk-onze-lieve-vrouwe-geboortekerk-berkel-en-rodenrijs/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0019.php',
    'https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-Geboortekerk_(Berkel_en_Rodenrijs)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1621100000017661','https://www.ahn.nl/ahn-viewer'],
}});
