import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'theater-de-veste';
const origin = [84663,447157];
const angle = 34.35 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .74;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));
const outline = [
  [-15.321,.216],[-15.392,-7.047],[-16.875,-7.237],[-15.523,-19.038],
  [-15.607,-26.642],[-6.888,-21.717],[3.876,-24.451],[12.039,-13.525],
  [13.198,-14.280],[23.648,.454],[25.854,.448],[35.478,13.347],
  [33.24,13.978],[33.562,14.432],[8.276,24.262],[7.997,24.732],
  [4.047,25.675],[3.692,26.263],[-.360,26.683],[-.906,27.353],
  [-4.949,27.096],[-5.627,27.879],[-9.549,26.915],[-10.360,27.653],
  [-14.070,25.862],[-15.034,25.875],[-15.193,10.078],[-17.089,9.740],
  [-18.705,8.697],[-19.794,7.111],[-20.187,5.227],[-19.854,3.319],
  [-18.808,1.698],[-17.214,.605],
];
const envelope = prism(outline,base,z(25));

function shed(plan,[a,b,c]) {
  const normal = Math.hypot(a,b,1);
  return prism(plan,base,z(24.61))
    .trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal)
    .intersect(envelope);
}
const plinth = shed(outline,[.014,-.01,3.031]);

// Continuous shallow shell, with two outer folds against the shoulders of
// the higher fly tower. Each part is a solid bounded by its measured roof plane.
const eastRoof = shed([[3.57,-7.96],[.32,-8.60],[.12,-24.71],[5.3,-25.03],
  [12.98,-14.53],[23.58,.81],[32.96,12.82],[32.47,13.69],[5.20,11.31],[4.53,7.86],[12.25,8.38],
  [12.10,-3.32],[2.41,-3.3]],[-.333,.164,14.068]);
const eastFold = shed([[2.76,14.79],[4.03,10.98],[32.87,13.43],[33.33,12.49],
  [36.13,13.49],[34.37,16.28],[7.70,26.83],[6.06,25.23]],[-.314,-.05,16.366]);
const hallLongSide = shed([[-15.61,18.86],[-12.21,18.93],[-12.76,15.49],
  [-8.59,13.15],[-6.52,13.15],[-2.64,16.89],[-2.78,28.09],
  [-10.58,28.22],[-13.39,22.17],[-15.40,22.22]],[.222,-.132,17.509]);
const hallNorthFold = shed([[-2.94,16.99],[2.92,14.68],[6.61,25.32],[4.63,27.14],
  [-3.34,28.41]],[-.044,-.138,16.88]);
const hallCrown = shed([[4.53,9.50],[4.277,11.42],[3.11,14.94],[-2.80,17.23],
  [-6.87,13.99],[-8.23,8.28],[3.50,7.98]],[.043,.083,13.341]);
const neck = shed([[-10.98,8.29],[-7.62,8.22],[-6.48,13.56],[-8.47,13.68],
  [-12.29,15.55],[-12.79,14.73],[-12.73,13.38],[-11.26,13.31],[-12.21,10.07]],
  [.262,.073,14.767]);
const hallWestHip = shed([[-15.44,21.92],[-13.12,21.68],[-9.81,27.59],[-10.12,28.15],
  [-15.36,26.85]],[.35,-.236,21.16]);
const hallWestRamp = shed([[-15.37,13.47],[-12.35,13.54],[-12.29,14.83],[-11.96,15.42],
  [-12.23,15.67],[-12.25,19.36],[-15.36,19.45]],[-.042,.971,-10.12]);

const southernRoof = shed([[-7.65,-22.11],[-.36,-23.59],[-.31,-2.62],[-10.24,-2.75],
  [-6.77,-21.02]],[.14,.137,13.152]);
const southernFold = shed([[-.72,-23.52],[.76,-23.88],[1.68,-8.94],[3.94,-7.99],
  [2.83,-2.72],[-.72,-2.88]],[-.144,.138,13.01]);
const lowWing = shed([[-16.97,-7.28],[-15.89,-27.16],[-6.42,-21.83],[-6.29,-21.02],
  [-9.79,-2.80],[-11.46,-2.83],[-11.18,-.07],[-13.31,.43],[-15.42,.51]],
  [.012,.003,5.827]);
const lobbyCanopy = shed([[-11.80,-.48],[-10.71,10.53],[-17.63,9.48],
  [-20.67,7.9],[-21.08,3.0],[-18.72,.44],[-15.51,-.14]],[.006,.007,12.74]);
const lobbyBack = shed([[-11.36,9.98],[-11.30,13.92],[-15.42,14.02],[-15.59,10.1],
  [-17.96,9.43]],[.05,-.05,5.24]);

// Fly-tower crown and the few equipment banks large enough to retain in print.
const flyPlan = [[-11.625,-3.072],[12.318,-3.084],[12.493,8.110],[-11.049,8.555]];
const flyTower = hull([...ring3(flyPlan,base),...section(flyPlan,22.36),
  ...section([[-11.489,-2.952],[12.186,-2.966],[12.362,7.991],[-11.173,8.434]],22.62)]);
const rooftopEquipment = [
  prism(box(-7.12,-4.12,6.83,7.74),z(22.53),z(23.42)),
  prism(box(.41,1.719,1.93,3.54),z(22.51),z(23.68)),
  prism(box(-5.65,-3.69,2.14,3.41),z(22.51),z(22.75)),
  prism(box(5.15,7.15,2.10,3.09),z(22.54),z(22.79)),
];

function reveal([x,y],[nx,ny],width,sill,head,depth,lift) {
  const edge=(offset,top)=>[-width/2,width/2].flatMap(t=>
    [sill,top].map(nap=>[x+offset*nx+t*ny,y+offset*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,head),...edge(.58,head+lift)]);
}
const cuts = [];
const bays = [
  [[-12.31,26.67],[-.43,.903],2.96,6.39], [[-7.47,27.41],[.24,.971],3.05,7.14],
  [[-3.08,27.18],[-.06,.998],3.08,8.60], [[1.63,26.48],[.11,.994],3.17,8.02],
  [[5.87,25.22],[.23,.973],3.04,7.14], [[10.31,23.46],[.36,.933],3.02,6.48],
  [[14.70,21.77],[.36,.933],3.07,5.98], [[19.01,20.06],[.36,.933],3.10,5.39],
  [[23.34,18.39],[.36,.933],3.12,4.71], [[27.73,16.69],[.36,.933],3.18,4.11],
];
for (const [at,direction,width,head] of bays) {
  const depth=.67+.084*head;
  cuts.push(reveal(at,direction,width,1.24,head,depth,depth+.72));
}
for (const [at,direction] of [
  [[-17.15,.85],[-.39,-.921]],[[-19.31,2.34],[-.81,-.586]],
  [[-20.04,4.41],[-.987,-.16]],[[-20.02,6.12],[-.984,.18]],
  [[-19.32,7.76],[-.822,.569]],[[-17.85,9.22],[-.55,.835]],
]) {
  cuts.push(reveal(at,direction,1.15,2.03,8.70,.47,1.19));
}
for (const [x,y,n] of [[-15.538,-20.71,0],[-15.804,-16.55,-.113],
  [-16.248,-12.67,-.113],[-16.675,-8.93,-.113],[-15.377,-5.27,0]]) {
  cuts.push(reveal([x,y],[-1,n],2.39,1.15,3.58,.44,1.14));
}

const parts=[plinth,eastRoof,eastFold,hallLongSide,hallNorthFold,hallCrown,neck,hallWestHip,
  hallWestRamp,southernRoof,southernFold,lowWing,lobbyCanopy,lobbyBack,flyTower,...rooftopEquipment];
const building=union(parts).subtract(union(cuts)).simplify(.00045);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Theater de Veste (Delft)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-20],[-19,-15],[-20,-10],[-24,1],[-23,8],[-20,12],[-19,16],
    [-18,20],[-18,24],[-13,30],[-8,31],[-2,31],[4,30],[10,28],[14,25],
    [-14,-29],[-10,-27],[-6,-25],[4,-28],[8,-25]],
  replacesBuildings:['NL.IMBAG.Pand.0503100000004549'],
  description:'Het Delftse stadstheater van Jan Hoogstad, met een bolle geplooide zaalomhulling, overhellende glasgevel en de blokvormige toneeltoren.',
  realWorld:{address:'Vesteplein 1, Delft',firstUseYear:1995,architect:'Jan Hoogstad',
    bagFootprintM2:1816.62,groundNapM:groundNap,highestModelPointNapM:23.68},
  sources:['https://www.architectuur.org/bouwwerk/275/Theater_de_Veste.html',
    'https://delft.begrotingsapp.nl/programmabegroting-2027-2030/programma/10-economie-en-vastgoed',
    'https://commons.wikimedia.org/wiki/File:Theater_de_Veste_-_Delft.jpg',
    'https://www.omroepdelft.nl/delft/binnenstad/twee-miljoen-nodig-om-theater-de-veste-tot-2040-in-gebruik-te-houden/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000004549',
    'https://www.ahn.nl/dataroom'],
}});
