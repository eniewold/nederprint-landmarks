import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-hendrik-ido-ambacht';
const origin = [102922,429290];
const angle = 2.38 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .65;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const spireNap=26.87;
// Eenbeukig schip met een afzonderlijk, steiler koordak boven de driezijdige sluiting.
const nave = fromPlanes([[-15.72,-2.61],[-11.50,-4.47],[6.71,-4.287],[6.74,6.598],[-11.26,6.626],[-11.19,3.291],[-15.72,3.305]],[
  [-.017,1.322,13.782],[.053,-1.34,17.281],
]);
const choir = fromPlanes([[6.50,-3.018],[14.12,-2.990],[14.94,-2.731],[17.31,-1.298],
  [17.552,-.853],[17.478,2.749],[17.307,3.535],[14.529,4.987],[14.12,5.386],[6.50,5.537]],[
  [-.013,1.601,12.394],[-.142,-1.675,18.765],[-1.813,.006,40.158],
  [-.88,1.529,24.713],[-.971,-1.537,29.24],
]);

// Negentiende-eeuwse zijruimten met eigen zadeldaken, aansluitend op de lage westelijke bouwdelen.
const southRoom = fromPlanes([[-11.132,-10.449],[-8.55,-10.139],[-5.51,-10.135],
  [-3.139,-10.577],[-3.195,-4.37],[-11.10,-4.37]],[[.751,-.007,14.951],[-.755,-.037,3.724]]);
const northRoom = fromPlanes([[-11.241,12.411],[-8.66,12.130],[-5.69,12.157],
  [-3.462,12.389],[-3.487,6.30],[-11.23,6.31]],[[.612,-.002,13.862],[-.748,.006,3.805]]);
const southPortal = fromPlanes(rect(-8.499,-11.947,-5.514,-10.002),
  [[.799,.023,10.339],[-.808,-.042,1.62]]);
const northPortal = fromPlanes(rect(-8.665,12.077,-5.683,13.759),
  [[-.885,-.015,-.35],[.802,-.027,14.82],[.014,-1.541,28.28]]);
const westNorth = fromPlanes([[-15.777,3.14],[-10.89,3.12],[-10.93,10.72],[-15.777,10.756]],
  [[.612,-.002,13.862],[-.143,-1.26,19.631]]);
const westSouth = fromPlanes([[-17.746,-8.39],[-16.041,-10.217],[-12.467,-10.229],
  [-11.118,-8.776],[-10.86,-2.08],[-15.63,-1.545],[-17.646,-2.945]],
  [[.013,.026,5.351]]);

// De bakstenen westtoren met licht terugliggende geledingen en een geknikte spits.
const towerX=-13.56;
const towerY=.42;
function square(hw,hh,dx=0,dy=0) {
  return rect(towerX+dx-hw,towerY+dy-hh,towerX+dx+hw,towerY+dy+hh);
}
function octagon(radius,dx=0,dy=0) {
  const corner=radius*(Math.sqrt(2)-1);
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([x,y])=>[x+towerX+dx,y+towerY+dy]);
}
const tower = loft([
  [base+groundNap,square(2.24,2.827,-.002)],[8.46,square(2.23,2.811,-.002)],
  [8.68,square(2.177,2.750,.026)],[12.68,square(2.175,2.747,.028)],
  [12.87,square(2.132,2.694,.040)],[18.20,square(2.132,2.692,.044)],
]);
const cornice = loft([[17.95,square(2.128,2.685,.044)],[18.31,square(2.25,2.83,.042)],
  [18.43,square(2.232,2.811,.043)]]);
const spire = loft([[18.37,square(2.225,2.804,.043)],
  [20.40,octagon(1.553,.052,-.007)],[22.24,octagon(1.045,.04,-.026)],
  [25.39,octagon(.35,.03,-.120)],[spireNap,[[-13.53,.28]]]]);

function buttress([x,y],[nx,ny],width,depth,top) {
  const shape=(w,d)=>[[-w/2,-.33],[w/2,-.33],[w/2,d],[-w/2,d]]
    .map(([along,reach])=>[x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,shape(width,depth)],[top-1.42,shape(width,depth)],
    [top-.62,shape(width*.96,depth*.62)],[top,shape(width*.89,.14)]]);
}
const piers = [
  ...[-2.54,1.60,6.02].map(x=>buttress([x,6.60],[0,1],.91,.78,7.36)),
  ...[-2.28,1.83,6.25].map(x=>buttress([x,-4.40],[0,-1],.92,.55,6.97)),
  ...[6.80,10.51,14.17].map((x,i)=>buttress([x,5.56-i*.086],[.023,1],.91,.70,7.01)),
  ...[7.06,10.80,14.42].map((x,i)=>buttress([x,-3.018+i*.009],[-.016,-1],.92,.52,6.81)),
  buttress([17.38,-1.09],[.923,-.384],.96,1.07,6.31),
  buttress([17.34,3.335],[.852,.524],.96,1.08,6.32),
  buttress([-3.468,9.43],[1,0],.92,.52,6.41),
];

function roundWindow(point,normal,diameter,level,depth) {
  const shape=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.86]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  roman([-15.794,.422],[-1,0],1.61,.60,2.34,.66,.54),
  roman([-15.731,.429],[-1,0],.55,9.46,10.62,.24,.31),
  opening([-7.14,-11.947],[0,-1],1.72,.59,2.78,3.61,.47),
  opening([-7.16,13.755],[0,1],1.63,.65,2.92,3.63,.46),
  roundWindow([-7.16,-11.94],[0,-1],.91,4.51,.20),
  roundWindow([-7.18,13.757],[0,1],.91,4.73,.19),
  opening([17.54,.99],[1,0],1.89,3.02,6.36,7.66,.47),
  opening([15.95,-2.12],[.522,-.853],1.69,3.05,6.22,7.50,.42),
  opening([15.95,4.244],[.468,.884],1.72,3.08,6.16,7.47,.41),
];
for (const x of [-.50,3.78]) {
  cuts.push(opening([x,6.606],[0,1],1.97,3.10,6.11,7.36,.41));
  cuts.push(opening([x,-4.36],[0,-1],1.86,3.03,5.90,7.20,.43));
}
for (const x of [8.72,12.44]) {
  cuts.push(opening([x,5.53-(x-7)*.021],[.022,1],1.80,3.06,6.14,7.43,.41));
  cuts.push(opening([x,-3.02],[-.01,-1],1.79,3.10,6.12,7.39,.40));
}
for (const y of [-7.80,-5.58,-3.43]) {
  cuts.push(roman([-17.72,y],[-1,0],1.31,1.38,3.29,.40,.30));
}
for (const y of [5.06,7.53,9.45]) {
  cuts.push(roman([-15.777,y],[-1,0],1.17,1.52,3.66,.12,.29));
}
const towerFaces=[[-1,0],[1,0],[0,-1],[0,1]];
const clocks=[];
for (const [nx,ny] of towerFaces) {
  const centre=[towerX+2.132*nx,towerY+.044+2.692*ny];
  cuts.push(roman(centre,[nx,ny],2.47,13.28,16.67,1.18,.47));
  const disk=(r,h)=>Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    return [r*Math.cos(a),h+r*Math.sin(a)];
  });
  clocks.push(hull([...reliefProfile(centre,[nx,ny],disk(.72,16.12),-.53),
    ...reliefProfile(centre,[nx,ny],disk(.58,16.29),-.35)]));
}

const churchCore = union([nave,choir,southRoom,northRoom,southPortal,northPortal,westNorth,westSouth,
  ...piers,tower,cornice,spire]).subtract(union(cuts));
const church=union([churchCore,...clocks]).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Hendrik-Ido-Ambacht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-10],[-19,-7],[-19,-4],[-18,-1],[-17.5,2],[-17.6,5],[-17.6,8],
    [-17.2,11],[-14,12.8],[-11.8,14],[-9.2,15.2],[-5.5,15.4],[-2.1,13.1],[-1.4,10.8],
    [1,9.0],[4,8.7],[7,8.8],[10,7.9],[13.2,7.8],[15.9,6.9],[18.8,5.6],[19.9,3.0],
    [19.9,0],[19.4,-3],[17.1,-4.8],[13.3,-5.1],[9.9,-5.0],[6.2,-6.5],[3.1,-6.2],
    [-.4,-6.3],[-1.7,-10.0],[-4.0,-13.6],[-7,-13.6],[-10.2,-12.1],[-14,-12.1],[-17,-11.9]],
  replacesBuildings:['NL.IMBAG.Pand.0531100000016088'],
  description:'Laatgotische eenbeukige dorpskerk met driezijdig koor, bakstenen westtoren met geknikte spits en lagere negentiende-eeuwse aanbouwen.',
  realWorld:{address:'Kerkplein 13, Hendrik-Ido-Ambacht',builtYearBAG:1872,monumentNumber:21503,
    bagFootprintM2:497.4,groundNapM:groundNap,naveRidgeNapM:15.64,highestAHN5NapM:26.78,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/21503',
    'https://www.openmonumentendag.nl/monument/dorpskerk-20/',
    'https://www.weekbladdebrug.nl/nieuws/historie/28427/de-toren-van-de-dorpskerk',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Hendrik-Ido-Ambacht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0531100000016088',
    'https://www.ahn.nl/ahn-viewer'],
}});
