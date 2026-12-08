import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'delamar';
const origin = [120495, 486397];
const angle = 42.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.74;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const outline = [[15.585,-16.667],[15.578,-20.594],[15.249,-20.593],[15.223,-34.613],
  [15.552,-34.614],[15.537,-42.314],[-5.262,-42.337],[-5.174,-16.664],[-9.552,-16.695],
  [-9.421,-10.620],[-8.123,-10.242],[-7.595,-3.104],[-21.305,17.901],[-22.189,17.267],
  [-26.202,23.032],[-24.269,24.370],[-25.209,25.789],[-22.514,27.676],[-19.919,29.242],
  [-16.974,30.757],[-14.431,31.862],[-11.828,32.815],[-8.935,33.673],[-6.337,34.275],
  [-3.710,34.729],[-1.061,35.030],[1.602,35.181],[4.269,35.179],[17.450,32.340],
  [16.587,26.660],[15.944,21.162],[15.934,17.921],[15.585,17.922],[15.559,5.590],
  [15.909,5.591],[15.901,2.351],[15.194,2.348],[15.084,-16.667]];
const envelope = prism(outline,base,z(30));

function roof(plan, ...planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(plan,base,z(30))).intersect(envelope);
}
const level = (plan, nap) => roof(plan,[0,0,nap]);

// De afgeronde buitenschil volgt de grote zaal en het toneel bij de Wim Sonneveldzaal.
const bigHallDrum = roof([[-26.65,14.61],[-21.07,15.30],[-5.53,22.86],[2.98,23.01],
  [4.50,36.03],[-26.56,36.07]], [-.007,.008,16.430]);
const bigHall = roof([[-7.626,-10.79],[-4.0,-10.62],[-2.44,-3.90],[-15.72,16.82],
  [-20.72,16.74],[-23.16,22.88],[-26.56,22.90],[-26.38,4.76]], [-.003,-.002,19.508]);
const largeStage = roof([[-2.525,-16.872],[1.204,-16.862],[1.421,20.822],[1.208,22.338],
  [-15.733,16.851],[-2.555,-3.577]], [-.002,-.0002,23.348]);
const largeStageWest = roof([[-4.238,-16.875],[-2.454,-16.860],[-2.440,-3.627],
  [-15.631,16.829],[-17.421,15.759],[-4.208,-4.063]],
  [2.192,.004,28.695],[1.868,1.244,32.42],[0,0,23.344],
);
const largeStageEast = roof([[1.081,-16.892],[2.986,-16.890],[2.990,-7.471],[2.901,9.418],
  [2.426,15.443],[3.136,15.804],[3.055,20.753],[3.344,21.400],[2.714,22.799],
  [1.046,22.384]], [-2.180,.013,25.997],[0,0,23.330]);
const northShoulder = roof([[-15.908,16.827],[-2.577,21.032],[2.940,22.779],[4.199,26.816],
  [-14.728,21.450],[-22.124,17.678]],
  [.547,-1.756,61.070],[0,0,23.32],
);

// Zuidelijke toneelbouw en zaalvolume achter de bewaarde gevel van de Spieghelschool.
const smallStage = roof([[-2.671,-42.344],[10.660,-42.327],[10.657,-39.954],
  [11.397,-38.362],[10.636,-35.582],[10.603,-31.364],[8.225,-28.700],
  [1.089,-28.179],[1.161,-16.510],[-2.507,-16.521]], [-.001,.001,23.315]);
const smallStageWest = roof([[-5.331,-42.390],[-2.602,-42.387],[-2.452,-16.543],
  [-5.265,-16.536]], [2.159,-.015,28.315],[0,0,23.30]);
const smallStageEast = roof([[1.086,-28.703],[8.184,-28.710],[11.995,-35.740],
  [11.292,-40.510],[10.572,-42.356],[13.348,-42.331],[15.249,-37.679],
  [13.698,-29.290],[12.109,-28.600],[12.284,-16.534],[1.126,-16.592]], [-.0006,-.0019,19.438]);
const smallStageSlope = roof([[1.027,-28.321],[1.705,-28.333],[2.875,-26.574],[2.974,-16.515],
  [1.091,-16.504]], [-2.176,.0128,25.981],[0,0,23.333]);
const schoolRoof = roof([[10.410,-42.378],[15.716,-42.371],[15.739,-34.211],[12.324,-34.117],
  [10.456,-38.362]], [.016,1.382,75.944],[-.021,-1.384,-29.579]);

// Terugliggende dakvlakken boven de entree, de foyers en de gevels aan de Marnixstraat.
const foyer = roof([[2.828,-29.010],[12.335,-29.008],[12.346,-16.691],[13.153,-16.742],
  [13.180,2.311],[13.848,2.321],[13.840,4.008],[4.497,3.813],[3.746,1.022],
  [3.783,-1.120],[2.674,-1.374]], [.003,-.0005,19.465]);
const foyerEdge = roof([[12.253,-34.470],[15.95,-34.515],[15.968,4.405],[13.166,2.623],
  [13.146,-16.636],[12.300,-16.639]], [-.041,.0004,17.982]);
const frontFoyer = roof([[2.70,-1.517],[4.859,2.240],[9.291,3.819],[10.430,5.073],
  [10.291,18.544],[9.566,18.899],[4.069,16.344],[2.293,15.47],[2.251,10.518]],
  [.187,.007,18.752],[0,0,21.10],
);
const strouckenRoof = roof([[8.794,3.737],[16.012,3.790],[16.285,20.945],[14.062,21.084],
  [9.626,19.275],[10.278,18.054],[10.407,5.102]],
  [-.143,.008,21.749],[-1.334,.002,38.122],
);
const strouckenGables = roof([[2.993,15.702],[9.010,18.578],[13.879,19.359],
  [16.293,20.789],[17.002,26.773],[3.457,26.823]],
  [.002,.902,-.077],[-.005,-.916,44.139],
);
const strouckenServiceRoof = roof([[2.958,15.293],[8.452,18.609],[13.772,19.263],
  [13.924,21.563],[3.336,21.581],[2.909,20.675]], [-.002,-.334,26.468]);
const cuypers396 = roof([[4.860,26.632],[17.583,26.611],[17.634,35.195],[6.654,34.832]],
  [-.004,0,20.873],
);
const cuypers396West = roof([[2.238,26.633],[4.961,26.612],[6.825,34.833],[4.047,35.392]],
  [1.993,-.459,23.197],[0,0,20.81],
);
const curvedEdge = roof([[-27.07,22.032],[-22.34,26.560],[-19.42,28.617],[-13.931,31.498],
  [-6.001,32.627],[-4.019,35.322],[-27.021,35.304]], [-.003,.012,13.946]);

// Brede dakopbouwen op de gemeten AHN5-posities. Smalle leidingen zijn niet opgenomen.
const services = [
  level(box(-1.484,.494,-42.053,-39.694),28.606),
  level(box(-3.592,-1.461,-2.163,-.342),25.257),
  level(box(-10.941,-8.368,7.806,10.420),24.245),
  level(box(7.139,9.362,21.237,23.315),21.428),
  level(box(8.710,10.958,29.874,32.315),21.664),
];

// Massieve gevelstroken met beperkte, afgeschuinde uitkraging voor de behouden straatgevels.
function niche(x,y,width,sill,shoulder,rise,depth) {
  const w = width/2;
  const section = [[-w,sill],[w,sill],[w,shoulder],[.70*w,shoulder+.78*rise],
    [0,shoulder+rise],[-.70*w,shoulder+.78*rise],[-w,shoulder]];
  const edge = (off,lift) => section.map(([across,nap]) =>
    [x+off,y+across,z(nap+(nap>=shoulder?lift:0))]);
  return hull([...edge(-depth,0),...edge(.54,depth+.56)]);
}

function cornice(x,y0,y1,nap,width) {
  const lower = box(x-.649,x-.426,y0+.035,y1-.029);
  const lip = box(x-.345,x+width,y0,y1);
  return hull([...ring3(lower,z(nap-width-.53)),...ring3(lip,z(nap)),
    ...ring3(lip,z(nap+.23))]);
}
function gable(x, y, half, eave, peak) {
  const shape = [[y-half,eave-.45],[y+half,eave-.45],[y+half,eave],[y,peak],[y-half,eave]];
  const inside = shape.map(([v,nap]) => [x-.996,v,z(nap)]);
  const outside = shape.map(([v,nap]) => [x,v,z(nap+.166)]);
  return hull([...inside,...outside]);
}

const heritage = [
  gable(15.521,-38.251,2.922,18.02,24.678),
  gable(15.365,-22.961,1.975,14.15,19.22),
  cornice(15.451,-42.206,-20.805,13.732,.30),
  cornice(15.421,-42.206,-20.801,7.364,.247),
  cornice(15.694,10.04,26.38,17.719,.291),
  cornice(15.673,9.848,26.352,12.531,.258),
  cornice(15.653,9.997,26.429,7.977,.273),
  gable(16.391,29.293,1.998,17.720,21.164),
];
for (const [y,x] of [[12.393,15.552],[19.688,15.624],[24.511,16.137]]) {
  heritage.push(hull([...ring3(box(x-.722,x-.109,y-.480,y+.482),z(4.05)),
    ...ring3(box(x-.683,x+.35,y-.535,y+.527),z(5.19)),
    ...ring3(box(x-.703,x+.346,y-.521,y+.513),z(15.62)),
    ...ring3(box(x-.632,x-.101,y-.46,y+.47),z(16.16))]));
}

const cuts = [];
for (const y of [-40.32,-38.21,-36.10,-33.95,-31.78,-29.66,-27.58,-25.43,-23.25,-21.45]) {
  const x = y < -34.61 ? 15.526 : 15.234;
  cuts.push(niche(x,y,1.21,2.09,4.89,.32,.37),niche(x,y,.99,8.17,10.66,.35,.29));
}
for (const y of [-40.33,-38.22,-36.12]) cuts.push(niche(15.536,y,.96,14.27,16.44,.32,.26));
for (const y of [-18.80,-16.70,-14.53,-12.33,-10.13,-7.93,-5.75,-3.56,-1.34,.855,3.04,5.19,7.39]) {
  const x = y < -16.7 ? 15.568 : (y > 2.351 && y < 5.59 ? 15.904 : 15.23);
  cuts.push(niche(x,y,1.83,1.91,5.88,.065,.37),niche(x,y,1.86,7.48,10.63,.045,.30),
    niche(x,y,1.84,11.38,15.48,.06,.30));
}
for (const y of [10.70,13.35,15.47,17.59,19.87,22.25,24.55]) {
  const x = y<21.14 ? 15.574 : 15.944+(y-21.162)*.117;
  cuts.push(niche(x,y,1.25,2.1,5.62,.24,.31),niche(x,y,1.11,8.43,11.23,.41,.26),
    niche(x,y,1.10,13.14,15.62,.37,.25));
}
for (const [x,y] of [[16.81,27.93],[17.10,29.65],[17.34,31.29]]) {
  cuts.push(niche(x,y,.94,2.29,5.32,.19,.30),niche(x,y,.87,10.43,13.31,.23,.27),
    niche(x,y,.87,14.05,16.88,.23,.26));
}

const serviceRecess = prism([[-9.71,-16.804],[-9.287,-16.795],[-7.819,-11.284],
  [-8.724,-10.530],[-9.594,-10.456]],z(7.17),z(17.02));
const building = union([level(outline,13.82),bigHallDrum,bigHall,largeStage,largeStageWest,
  largeStageEast,northShoulder,smallStage,smallStageWest,smallStageEast,smallStageSlope,schoolRoof,
  foyer,foyerEdge,frontFoyer,strouckenRoof,strouckenGables,strouckenServiceRoof,cuypers396,
  cuypers396West,curvedEdge,...services,...heritage]).subtract(union([serviceRecess,...cuts])).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'DeLaMar (Amsterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[18.04,-41.24],[18.03,-38.50],[18.45,-35.48],[18.07,-32.72],
    [18.05,-29.60],[18.09,-26.42],[18.06,-23.23],[18.19,-20.37],[18.26,-17.07],
    [18.11,-13.85],[18.19,-10.65],[18.30,-7.46],[18.37,-4.24],[18.27,-1.00],
    [18.52,2.32],[18.58,5.52],[18.49,8.86],[18.57,12.14],[18.64,15.42],
    [18.86,18.61],[19.06,22.15],[19.38,25.64],[19.83,28.83]],
  replacesBuildings:['NL.IMBAG.Pand.0363100012571556','NL.IMBAG.Pand.0363100012169858',
    'NL.IMBAG.Pand.0363100012169853'],
  description:'Amsterdams theater uit 2010 met de ronde zaalbouw, twee toneelhuizen, een glazen foyer en de behouden gevels van de Spieghelschool en Maison Stroucken, met het neorenaissancepand op nummer 396.',
  realWorld:{address:'Marnixstraat 396–404, Amsterdam',openingYear:2010,architects:['Jo Coenen','Arno Meijs'],
    groundNapM:groundNap,bagFootprintM2:2096.7,highestAHN5NapM:28.606,mainStageRoofNapM:23.34},
  sources:['https://delamar.nl/zakelijk/plattegrond/','https://arcam.nl/architectuur-gids/de-la-mar-theater/',
    'https://www.amsterdamopdekaart.nl/1850-1940/Marnixstraat/404',
    'https://amsterdamopdekaart.nl/1850-1940/Marnixstraat/398-400',
    'https://amsterdamopdekaart.nl/1850-1940/Marnixstraat/396',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012571556',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012169858',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012169853','https://www.ahn.nl/ahn-viewer'],
}});
