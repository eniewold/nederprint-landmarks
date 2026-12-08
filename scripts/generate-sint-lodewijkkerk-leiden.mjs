import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-lodewijkkerk-leiden';
const origin = [93708,463492];
const angle = 102.34 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.34;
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




const crownNap=38.25;
// Kerkzaal onder een steile langskap en een driezijdig afgeschuinde oostelijke sluiting.
const churchHall = fromPlanes([[-21.548,-7.76],[-8.26,-7.73],[8.93,-7.83],[11.27,-6.47],
  [13.58,-4.58],[13.62,-.87],[11.56,2.52],[8.91,3.54],[-20.208,3.516]],[
  [0,-1.272,16.646],[.009,1.288,22.215],[-1.124,-.742,26.584],
  [-1.173,.661,29.971],[-1.35,.043,31.23],
]);
const roofSouth = fromPlanes([[-21.60,-9.278],[-6.23,-9.21],[-6.20,-7.26],[-21.51,-7.27]],
  [[-.019,.042,12.463]]);
const passageSouth = fromPlanes([[-2.63,-10.221],[9.04,-10.236],[9.27,-7.48],[-2.62,-7.41]],
  [[-.004,-.01,10.708]]);

// Aangebouwde straatvleugels, zijruimten en de lage noordelijke achtervleugel.
const eastStreetWing = fromPlanes([[-22.388,-16.748],[-6.78,-17.565],[-5.65,-13.02],[-6.23,-9.06],
  [-21.80,-9.05]],[[ -.006,1.276,31.749],[.003,-1.255,.917],[1.322,-.115,42.062]]);
const eastStreetRoom = fromPlanes([[-22.395,-16.751],[-19.645,-16.904],[-19.68,-15.08],[-22.187,-14.58]],
  [[-.003,-.003,12.454]]);
const eastHallWing = fromPlanes([[-2.785,-16.611],[2.963,-15.527],[10.106,-15.024],[10.227,-10.234],
  [9.41,-9.482],[-2.67,-9.465]],[[.031,-.573,5.031],[-.039,.646,21.094]]);
const westStreetWing = fromPlanes([[-20.111,.224],[-19.664,4.46],[-18.79,9.24],[-17.551,15.596],
  [-15.257,15.673],[-14.99,17.264],[-11.39,16.65],[-11.27,11.55],[-13.244,8.06],[-13.349,3.405],
  [-15.159,2.33],[-18.389,.081]],[
  [-1.002,.191,-4.099],[1.019,-.192,31.526],[.065,-1.027,27.696],[.192,1.001,9.784],
]);
const westCourtWing = fromPlanes([[-11.99,10.19],[-7.792,9.96],[.16,10.12],[3.07,11.18],
  [2.67,16.543],[-7.797,15.979],[-12.013,16.717]],[
  [-.054,.996,-3.507],[.053,-1.0,23.344],
]);
const westMidWing = fromPlanes([[-.03,11.18],[3.38,11.21],[3.35,12.50],[6.334,12.44],
  [6.313,16.72],[2.694,16.55],[2.713,16.344],[-.03,16.183]],[
  [-.948,-.055,10.614],[.004,.003,8.90],
]);
const westRearWing = fromPlanes([[6.27,12.31],[9.24,11.71],[14.932,11.248],[17.31,13.42],
  [17.201,17.306],[8.629,16.853],[6.258,16.722]],[
  [.652,.033,.519],[-.023,.638,-.775],[.041,-.666,17.443],
]);
const westRearLink = fromPlanes([[5.85,11.72],[8.65,11.715],[8.62,16.82],[5.85,16.68]],
  [[.002,-.007,4.461]]);
const northWing = fromPlanes([[11.648,-9.216],[14.12,-10.038],[19.171,-9.721],[17.205,17.311],
  [14.04,17.119],[11.669,13.992]],[
  [-.656,-.035,18.565],[.669,.035,-2.212],[.041,-.666,17.443],[-.006,.661,13.153],
]);
const eastRearLink = fromPlanes([[8.765,-10.248],[10.219,-10.255],[10.218,-9.51],[13.91,-9.97],
  [14.10,-7.83],[13.09,-3.45],[8.732,-3.89]],[[.158,.01,4.675]]);
const rearPod = fromPlanes([[12.633,-4.512],[14.73,-4.46],[14.79,-.56],[12.52,-.527]],[[.016,-.003,7.273]]);
const westChapelBase = fromPlanes([[.63,3.32],[12.22,3.39],[12.25,12.80],[.61,12.80]],[[.001,0,6.00]]);
const westChapelLink = fromPlanes([[-.351,3.78],[1.41,3.81],[1.412,6.61],[-.339,6.595]],[[.01,-.004,4.518]]);

// Achtkantige onderbouw van de ronde zijkapel, met een afgeplat koepeldak.
function polygonAt(x,y,r,n=8,angle=Math.PI/8) {
  return Array.from({length:n},(_,i)=>{
    const theta=angle+i*2*Math.PI/n;
    return [x+r*Math.cos(theta),y+r*Math.sin(theta)];
  });
}
const chapelAt=(r)=>polygonAt(5.73,7.61,r,12,Math.PI/12);
const chapelDome=loft([[5.69,chapelAt(2.40)],[7.24,chapelAt(2.459)],[7.46,chapelAt(2.54)],
  [7.71,chapelAt(2.46)],[8.12,chapelAt(1.93)],[8.43,chapelAt(1.23)],
  [8.52,chapelAt(.39)],[8.56,[[5.73,7.61]]]]);

// Aansluitende fundering met de bestaande open binnenplaats naast het kerkgebouw.
const footprint=[[2.94,-15.529],[10.122,-15.03],[10.217,-10.271],[19.175,-9.723],
  [17.203,17.316],[-7.798,15.984],[-15.0,17.268],[-15.257,15.678],[-17.56,15.613],
  [-19.66,4.587],[-19.688,3.37],[-20.095,3.411],[-20.595,-.447],[-20.309,-.89],
  [-20.982,-3.365],[-21.587,-7.584],[-22.297,-14.553],[-22.408,-16.751],[-6.833,-17.562]];
const courtyard=[[-13.352,3.556],[-12.531,7.757],[-12.190,9.505],[-12.007,9.454],
  [-10.974,9.965],[-.676,10.384],[-.21,3.721]];
const foundation=prism(footprint,base,z(2.01));

// Het midden van de straatgevel draagt de gemetselde schacht van de Jacobstoren.
function towerSquare(x,y,halfX,halfY) { return rect(x-halfX,y-halfY,x+halfX,y+halfY); }
const tower=loft([
  [base+groundNap,[[-20.747,-4.291],[-16.784,-4.488],[-16.199,.295],[-20.594,.245]]],
  [18.38,[[-20.666,-4.187],[-16.749,-4.371],[-16.290,.25],[-20.479,.199]]],
  [22.90,towerSquare(-18.793,-1.976,2.241,2.227)],
  [23.49,towerSquare(-18.790,-1.973,2.204,2.195)],
]);
const cornice=loft([[23.22,towerSquare(-18.778,-1.964,2.163,2.137)],
  [23.73,towerSquare(-18.778,-1.970,2.380,2.323)],
  [24.08,towerSquare(-18.776,-1.970,2.347,2.291)]]);
const steepleAt=(r,dx=0,dy=0)=>polygonAt(-18.772+dx,-1.874+dy,r);
const plinth=loft([[23.92,steepleAt(1.70)],[24.75,steepleAt(1.70)],
  [25.06,steepleAt(1.83)],[25.31,steepleAt(1.81)]]);
const clockLevel=loft([[25.26,steepleAt(1.63)],[26.82,steepleAt(1.58)],
  [27.09,steepleAt(1.52)]]);
const firstLantern=loft([[26.90,steepleAt(1.48)],[27.58,steepleAt(1.59)],
  [28.18,steepleAt(1.43)],[30.51,steepleAt(1.40)],
  [30.74,steepleAt(1.48)],[31.01,steepleAt(1.44)]]);
const secondLantern=loft([[30.81,steepleAt(1.29)],[31.28,steepleAt(1.35)],
  [31.63,steepleAt(1.22)],[33.15,steepleAt(1.18)],
  [33.44,steepleAt(1.25)],[33.64,steepleAt(1.22)],
  [34.18,steepleAt(.84)],[34.46,steepleAt(.57)]]);
// Het open smeedwerk van de kroon is teruggebracht tot een afgeronde vorm met dezelfde omtrek.
const crown=loft([[34.27,steepleAt(.55)],[34.70,steepleAt(.53)],
  [35.34,steepleAt(.92)],[35.70,steepleAt(.87)],
  [36.50,steepleAt(.53,.04,.021)],[37.04,steepleAt(.20,.04,.016)],
  [crownNap,[[-18.724,-1.831]]]]);

const facadeNorth = fromPlanes([[-21.582,-7.577],[-20.697,-7.572],[-19.657,-3.84],[-20.951,-3.749]],
  [[0,1.821,24.817]]);
const facadeSouth = fromPlanes([[-20.634,.156],[-19.823,.297],[-19.021,3.352],[-20.090,3.409]],
  [[0,-1.595,17.404]]);
const facadeMid = fromPlanes([[-20.98,-3.863],[-19.89,-3.897],[-19.120,.702],[-20.577,.669]],
  [[0,0,18.79]]);

function roundWindow(point,normal,diameter,level,depth) {
  const shape=Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.95]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  opening([-20.964,-1.94],[-1,0],2.20,1.34,4.82,6.15,.66),
  opening([-20.848,-1.929],[-1,0],2.20,7.08,11.73,13.26,.55),
  opening([-21.31,-5.75],[-1,0],1.84,7.22,10.31,12.19,.51),
  opening([-20.261,1.80],[-1,0],1.82,7.18,10.20,12.05,.48),
  roman([-21.30,-5.72],[-1,0],1.68,2.69,5.89,.12,.43),
  roman([-20.242,1.794],[-1,0],1.70,2.69,5.88,.12,.42),
  roundWindow([-20.762,-1.967],[-1,0],1.64,16.36,.41),
  roman([13.515,-2.95],[1,0],1.51,4.64,9.47,.60,.38),
  opening([12.39,.885],[.829,.559],1.55,4.52,9.63,10.85,.49),
  opening([12.25,-5.32],[.604,-.797],1.54,4.49,9.34,10.58,.48),
];
for (const x of [-14.14,-10.16,-6.20,-2.25,1.72,5.66,9.62]) {
  cuts.push(roman([x,3.514],[0,1],1.76,3.93,9.12,.96,.46));
}
for (const y of [-12.37,-14.63]) {
  const x=-22.326+(14.55+y)*.09;
  cuts.push(roman([x,y],[-1,0],1.43,4.31,7.80,.28,.39));
  cuts.push(roman([x,y],[-1,0],1.44,8.72,11.07,.27,.39));
}
for (const [px,py,nx,ny] of [[-21.013,-1.971,-1,0],[-16.54,-1.972,1,0],
  [-18.79,-4.203,0,-1],[-18.79,.245,0,1]]) {
  for (const shift of [-.67,.66]) cuts.push(roman([px-ny*shift,py+nx*shift],[nx,ny],.87,19.18,22.12,.43,.43));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  cuts.push(roundWindow([-18.772+1.50*nx,-1.874+1.50*ny],[nx,ny],1.12,26.16,.22));
  cuts.push(roman([-18.772+1.298*nx,-1.874+1.298*ny],[nx,ny],.75,28.44,30.01,.36,.19));
  cuts.push(roman([-18.772+1.112*nx,-1.874+1.112*ny],[nx,ny],.65,31.63,32.72,.27,.18));
}

const church = union([foundation,churchHall,roofSouth,passageSouth,eastStreetWing,eastStreetRoom,eastHallWing,
  westStreetWing,westCourtWing,westMidWing,westRearWing,westRearLink,northWing,eastRearLink,rearPod,
  westChapelBase,westChapelLink,chapelDome,facadeNorth,facadeSouth,facadeMid,tower,cornice,
  plinth,clockLevel,firstLantern,secondLantern,crown])
  .subtract(union([...cuts,prism(courtyard,base-.12,z(16.0))])).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Lodewijkkerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24,-16],[-24,-11],[-24,-7],[-24,-3],[-24,1],[-23,4],[-22,8],[-22,12],
    [-21,16],[-18,18],[-13,19],[-8,18],[-3,18],[2,18.5],[7,19],[12,19],[16,19],[19.7,16.5],
    [20,11],[20,6],[20,2],[21,-3],[21,-7],[19.7,-11],[13.7,-11.5],[12,-15.3],[8,-17.3],
    [4,-17.5],[.4,-17.5],[-5.8,-19.1],[-10,-19.7],[-15,-19.6],[-20,-18.9]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000040041'],
  description:'Leidse Sint-Lodewijkkerk aan het Steenschuur met langskap, ronde zijkapel en de slanke Jacobstoren met twee lantaarns en open kroon.',
  realWorld:{address:'Steenschuur 17–19, Leiden',builtYearBAG:1750,monumentNumber:25593,towerMonumentNumber:25594,
    groundNapM:groundNap,naveRidgeNapM:19.45,highestAHN5NapM:39.448,crownApexNapM:crownNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/25593',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/25594',
    'https://www.lodewijkparochie.nl/homepage/historie-kerk/',
    'https://commons.wikimedia.org/wiki/Category:Heilige_Lodewijkkerk_(Leiden)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040041',
    'https://www.ahn.nl/ahn-viewer'],
}});
