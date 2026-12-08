import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'leidse-schouwburg';
const origin = [93555,464157];
const angle = -4.85*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .17;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const outline = [
  [10.8102,19.7346],[12.1379,19.7941],[12.0064,28.2282],[11.1927,28.2374],
  [11.1834,28.347],[4.8138,28.3084],[4.7927,28.5575],[4.5188,28.5453],
  [2.1764,28.4388],[2.1778,28.3386],[-7.943,28.4403],[-7.9641,28.6894],
  [-9.4836,28.6187],[-9.8654,28.6003],[-10.6031,28.5658],[-10.6403,28.4121],
  [-16.9796,28.4433],[-15.1385,12.3985],[-13.3237,12.6087],[-7.9088,-30.0362],
  [-4.9773,-30.1899],[-7.5229,-10.1363],[5.6997,-9.738],[5.4894,-2.7407],
  [12.4856,-2.5304],[12.2623,11.788],[11.1851,11.7678],
];
const envelope=prism(outline,base,z(25));

function level(plan,nap) {
  return prism(plan,base,z(nap)).intersect(envelope);
}
function roof(plan,...planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },level(plan,23));
}
const section=(plan,nap)=>ring3(plan,z(nap));

// De langskap overspant de historische zaal achter de negentiende-eeuwse entree.
const hall = roof([[-12.74,5.08],[-3.13,6.35],[4.91,7.44],[4.41,12.01],[4.90,13.50],
  [3.58,28.76],[-8.91,28.79],[-11.47,28.59],[-11.84,24.93],[-11.48,24.66],
  [-12.42,20.78],[-12.24,17.41]], [.286,.013,13.803],[-.29,-.013,12.149],
  [-.006,-.613,28.528]);
const leftLobby = roof([[-17.18,28.55],[-11.48,28.55],[-11.47,27.23],[-12.34,26.99],
  [-12.95,21.10],[-15.85,21.11]], [1.276,.068,27.666],[-1.34,.101,-9.736],
  [.005,-1.21,42.263]);
const rightLobby = roof([[3.28,28.63],[9.72,28.48],[11.36,26.96],[9.76,26.58],
  [9.78,17.50],[4.27,16.75]], [.583,-.017,7.244],[-.638,.024,15.749],
  [-.002,-.845,32.736]);
const leftPassage = roof([[-12.15,7.77],[-11.83,13.41],[-13.18,13.23],[-12.84,16.76],
  [-12.37,20.29],[-15.53,21.59],[-16.21,21.45],[-15.13,12.39],[-13.30,12.64],
  [-12.83,8.48]], [.012,-.001,10.905]);
const leftValley = roof([[-12.91,20.47],[-11.58,20.74],[-11.44,26.86],
  [-11.31,28.11],[-12.43,27.94],[-13.06,22.80]], [.066,.018,10.333]);
const leftRoof = roof([[-13.25,18.09],[-12.85,13.03],[-11.26,13.37],[-11.54,16.19],
  [-11.79,18.68],[-10.06,19.10],[-12.62,20.04]],[-.025,-.035,12.615]);
const leftLight = level([[-10.24,19.05],[-9.67,20.10],[-8.64,19.88],
  [-8.75,18.94],[-7.78,18.67],[-8.99,16.76]],12.71);
const rightPassage = roof([[4.15,7.51],[9.23,7.88],[9.44,8.76],[11.17,14.48],[10.78,19.9],
  [12.24,19.69],[12.15,26.83],[10.12,26.88],[9.78,16.50],[4.18,17.04],
  [4.62,13.58]],[-.023,.006,10.065]);
const rightEaves = roof([[9.42,19.01],[12.25,19.82],[12.11,28.40],
  [10.69,28.02],[10.49,26.71],[9.81,26.64]], [.071,.016,10.643], [0,0,11.38]);
const rightLight = roof([[5.32,9.37],[9.46,8.70],[11.12,14.38],[9.37,15.03],
  [7.4,11.23],[6.68,11.27]],[-.053,-.082,12.302]);

// Het hoge, vlak afgedekte toneelhuis sluit via lagere dienstdaken op de kap aan.
const flyTower = roof([[-11.1,5.44],[9.36,8.25],[8.93,6.92],[9.63,2.38],[10.77,.25],
  [10.18,-2.02],[10.25,-2.69],[5.42,-2.77],[5.61,-5.00],[4.17,-5.72],[3.93,-3.96],
  [-8.41,-6.61],[-9.58,-6.04]],[-.001,.004,17.345]);
const flyCoping = [
  level([[-11.011,5.43],[9.321,8.047],[9.180,7.506],[-10.941,4.918]],17.748),
  level([[-9.55,-6.07],[-8.43,-6.59],[3.94,-4.05],[4.04,-3.73],[-8.71,-6.09]],17.712),
  level([[-11.05,5.42],[-10.57,5.39],[-8.93,-5.92],[-9.49,-6.06]],17.726),
];
const lanterns = [
  level([[-4.75,2.11],[-4.39,-.08],[-1.83,-.31],[-1.89,2.21]],18.282),
  level([[.74,2.77],[1.60,.29],[2.87,.39],[4.19,.88],[3.19,3.14]],18.301),
];
const flyLeft = roof([[-12.43,5.27],[-11.0,5.39],[-9.49,-6.02],[-7.43,-6.98],
  [-6.91,-10.20],[-7.49,-10.22],[-7.26,-12.24],[-10.25,-11.95]],[-.012,.002,9.69]);
const flyRight = roof([[9.54,2.31],[10.73,.13],[11.44,3.49],[12.50,1.18],
  [12.29,11.89],[11.14,11.81],[11.10,14.41],[8.89,7.03]], [.005,.004,9.929]);
const sideBox = roof([[10.15,-1.93],[12.48,-.31],[12.38,1.20],[11.49,3.50]],
  [-.03,-.002,12.498]);
const rearRoof = roof([[-1.81,-8.17],[-.92,-7.77],[-1.77,-6.48],[-1.36,-5.06],
  [3.95,-3.92],[4.33,-6.49],[-.26,-8.94],[.43,-9.93],[-.40,-10.04]],
  [-.123,.164,15.817]);
const rearAncillary = roof([[-3.92,-10.04],[5.72,-9.79],[5.61,-4.98],[4.23,-5.65],
  [4.38,-6.51],[-1.33,-5.07],[-3.84,-5.52]],[-.006,-.022,12.994]);
const rearLink = roof([[-8.49,-6.69],[-3.87,-5.55],[-3.79,-7.72],[-3.94,-10.07],
  [-7.16,-10.25],[-7.42,-7.66]], [1.199,.175,19.913],[-.034,.193,15.354]);
const passage = roof([[-10.37,-11.77],[-7.25,-12.08],[-4.92,-30.25],[-7.95,-30.16]],
  [.011,-.001,4.324]);

// De drie brede middenvensters en lagere vleugels volgen de gevelsprongen aan de Oude Vest.
const facade = [
  level([[-16.99,28.7],[-8.08,28.75],[-8.10,26.72],[-16.77,26.81]],8.32),
  level([[-8.081,28.82],[4.94,28.82],[4.81,26.98],[-8.102,26.92]],11.293),
  level([[4.79,28.64],[12.11,28.60],[12.11,26.74],[4.81,26.78]],8.327),
];
const streetY = x => 28.421-.0042*x;

function fascia(x0,x1,top,projection) {
  const rim=(out,nap,indent)=>[
    [x0+indent,streetY(x0+indent)-.67,z(nap)],[x1-indent,streetY(x1-indent)-.67,z(nap)],
    [x1-indent,streetY(x1-indent)+out,z(nap)],[x0+indent,streetY(x0+indent)+out,z(nap)],
  ];
  return hull([...rim(-.41,top-projection-.86,.012),
    ...rim(projection,top-.128,0),...rim(projection-.06,top+.152,.025)]);
}
const mouldings = [
  fascia(-16.871,11.963,3.565,.25),fascia(-16.84,-8.11,8.071,.27),
  fascia(4.79,11.92,8.089,.284),fascia(-8.069,4.829,10.514,.366),
  fascia(-8.064,4.826,11.223,.313),fascia(-2.817,-.227,11.803,.36),
];
const facadePiers = [-7.324,-6.509,3.566,4.292].map(x => hull([
  ...ring3(box(x-.323,x+.377,streetY(x)-.497,streetY(x)+.247),base),
  ...section(box(x-.312,x+.350,streetY(x)-.462,streetY(x)+.232),9.91),
  ...section(box(x-.390,x+.398,streetY(x)-.421,streetY(x)+.207),10.385),
]));
const crown = hull([
  ...section(box(-2.83,-.21,streetY(-1.5)-.77,streetY(-1.5)-.27),10.972),
  ...section(box(-2.66,-.32,streetY(-1.5)-.69,streetY(-1.5)+.195),11.541),
  ...section(box(-2.48,-.48,streetY(-1.5)-.65,streetY(-1.5)+.106),11.856),
]);

function niche([x,y],[nx,ny],wide,sill,shoulder,rise,depth) {
  const w=wide/2;
  const profile=[[-w,sill],[w,sill],[w,shoulder],[.70*w,shoulder+.77*rise],
    [0,shoulder+rise],[-.70*w,shoulder+.77*rise],[-w,shoulder]];
  const edge=(outside,lift)=>profile.map(([u,nap])=>
    [x+outside*nx+u*ny,y+outside*ny-u*nx,z(nap+(nap>=shoulder?lift:0))]);
  return hull([...edge(-depth,0),...edge(.58,depth+.91)]);
}

const holes = [];
for(const x of [-5.297,-1.554,2.189]) {
  const y=streetY(x);
  holes.push(niche([x,y],[0,1],1.66,.934,2.85,.245,.59),
    niche([x,y],[0,1],1.56,4.446,7.212,.062,.46),
    niche([x,y],[0,1],1.42,8.61,9.582,.051,.365));
}
for(const x of [-14.728,-12.912,-11.035,6.467,8.433,10.357]) {
  const y=streetY(x);
  holes.push(niche([x,y],[0,1],1.214,4.199,6.61,.704,.49),
    niche([x,y],[0,1],1.19,1.264,2.71,.193,.44));
}
holes.push(niche([-.931,-9.897],[.029,-.999],1.235,1.39,3.31,.16,.42));
const plinth = hull([
  ...ring3(box(-6.48,3.34,27.956,29.027),base),
  ...section(box(-6.43,3.30,28.021,29.012),.774),
  ...section(box(-6.31,3.28,28.106,28.741),.979),
]);

const building = union([level(outline,3.92),hall,leftLobby,rightLobby,leftPassage,leftValley,leftRoof,leftLight,
  rightPassage,rightEaves,rightLight,flyTower,...flyCoping,...lanterns,flyLeft,flyRight,sideBox,rearRoof,
  rearAncillary,rearLink,passage,...facade,...mouldings,...facadePiers,crown,plinth])
  .subtract(union(holes)).simplify(.00038);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Leidse Schouwburg (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.21,30.21],[-15.19,30.24],[-13.16,30.26],[-11.12,30.27],
    [-9.10,30.28],[-7.08,30.31],[-5.04,30.34],[-3.01,30.31],[-.99,30.29],
    [1.04,30.26],[3.06,30.26],[5.11,30.25],[7.12,30.23],[9.15,30.21],
    [11.18,30.21],[13.17,30.13]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000034916'],
  description:'De historische Leidse Schouwburg aan de Oude Vest, met de gevel van Willem Schaap, de langskap boven de zaal en het hogere toneelhuis.',
  realWorld:{address:'Oude Vest 43, Leiden',openedYear:1705,facadeRenovationYear:1865,
    rijksmonument:25402,bagFootprintM2:992.45,groundNapM:groundNap,highestModelPointNapM:18.301},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/25402',
    'https://leidseschouwburg-stadsgehoorzaal.nl/over-ons/geschiedenis/',
    'https://leidseschouwburg-stadsgehoorzaal.nl/assets/uploads/2024/05/Leidse-Schouwburg-bestuursverslag-2023-DEF.pdf#page=21',
    'https://www.geschiedenisvanleiden.nl/plaatsen-van-herinnering/oude-vest-43-de-leidse-schouwburg/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000034916',
    'https://www.ahn.nl/ahn-viewer'],
}});
