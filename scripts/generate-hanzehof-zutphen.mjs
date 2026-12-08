import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hanzehof-zutphen';
const origin = [210729,462555];
const angle = 12.37 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.19;
const base = -1.20;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));

const outline = [[32.8448,-8.5506],[22.7744,-8.5626],[22.8761,2.1472],[25.8858,2.1465],
  [25.8904,12.806],[28.2899,12.8049],[28.298,29.8755],[14.3073,29.8807],
  [14.2735,37.0555],[.2078,36.9892],[.3174,13.7799],[-4.2329,13.7582],
  [-4.254,18.2182],[-13.7235,18.1728],[-13.7028,13.6739],[-18.283,13.6516],
  [-18.2769,12.433],[-25.0174,12.4002],[-25.0245,17.0077],[-42.2838,16.9814],
  [-42.2838,16.8883],[-45.5813,16.8836],[-45.5781,15.0217],[-51.647,15.0125],
  [-51.6747,11.1703],[-52.6707,11.1758],[-52.7512,-13.1057],[-46.3245,-13.1269],
  [-46.3458,-21.6543],[-42.3631,-21.5409],[-42.3722,-25.5736],[-18.1965,-25.6278],
  [-18.2124,-27.5255],[-17.3882,-28.3748],[-5.2328,-28.3922],[-4.3959,-27.5499],
  [-4.3971,-27.051],[-.2077,-27.0597],[-.2124,-28.5657],[8.7732,-28.5891],
  [8.7703,-29.0646],[9.6064,-29.9154],[14.2416,-29.9686],[15.0761,-29.1371],
  [15.0999,-27.0917],[19.3067,-27.1001],[19.3056,-27.6466],[20.1339,-28.4773],
  [21.7787,-28.4838],[22.5943,-27.6543],[22.6418,-22.597],[32.7621,-22.6001],
  [32.7563,-23.1445],[33.644,-24.0312],[35.2471,-24.0317],[36.0933,-23.1935],
  [36.093,-22.6908],[46.7847,-22.6932],[46.997,-13.7194],[50.4858,-13.6082],
  [51.3229,-12.7557],[51.3342,-9.5999],[50.4589,-8.7783],[49.9883,-8.7723],
  [50.0052,-4.0596],[46.6061,-4.0512],[46.6119,-1.7469],[46.0619,-1.1738],
  [41.2996,-1.191],[40.6731,-1.8399],[40.6674,-4.0366],[32.839,-3.9834]];
const envelope = prism(outline,base,z(36));
const level = (plan,nap) => prism(plan,base,z(nap)).intersect(envelope);

function shed(plan,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return prism(plan,base,z(35)).trimByPlane([a/size,b/size,-1/size],-z(c)/size).intersect(envelope);
}
const foundation = prism(outline,base,z(11.50));

// Concertzaal uit 1891 met lang schilddak en gemeten nok in de oude zaalrichting.
const historicFoot = [[-46.54,-22.02],[-24.51,-22.05],[-24.51,17.09],[-46.58,17.14],
  [-46.65,11.72],[-47.79,10.48],[-47.68,-13.12]];
const historicWalls = level(historicFoot,19.65);
const historicRoof = hull([
  ...section([[-46.48,-21.90],[-24.56,-21.93],[-24.60,16.99],[-46.47,17.06]],19.49),
  ...section([[-35.62,-16.88],[-35.39,-16.86],[-35.39,10.60],[-35.62,10.607]],23.39),
]).intersect(envelope);
const oldVestibules = [
  shed(box(-52.81,-47.48,-13.26,11.42),[-.004,-.01,13.715]),
  level(box(-51.77,-46.36,10.70,15.23),12.28),
  shed([[-42.43,-25.71],[-17.59,-25.73],[-17.63,-19.67],[-18.53,-19.25],
    [-18.40,-16.31],[-17.92,-15.27],[-16.65,-15.29],[-16.63,-14.16],
    [-17.32,-13.88],[-16.93,-13.16],[-24.94,-13.58],[-24.47,-21.73],
    [-42.42,-21.72]],[-.001,-.00015,13.02]),
  shed([[-29.57,16.78],[-25.00,17.14],[-24.92,12.59],[-18.28,12.56],[-17.83,3.54],
    [-16.59,2.56],[-16.66,-13.29],[-25.28,-13.83],[-26.41,11.16],[-29.47,12.02]],
    [-.007,.007,13.57]),
];

// Groot toneelhuis, modern zaalvolume en lage achterbouw.
const flyPlan = [[-2.37,13.74],[-1.85,13.64],[-1.64,13.17],[-2.05,10.03],
  [2.77,10.15],[25.92,10.51],[25.94,12.77],[28.38,12.76],[28.39,29.97],
  [14.36,29.99],[14.33,32.20],[2.36,31.61],[2.88,30.09],[.20,29.86],[.27,13.75]];
const flyTower = shed(flyPlan,[.00015,.0024,32.14]);
const mainHall = shed([[5.16,-7.76],[22.79,-7.97],[22.98,3.51],[22.70,7.99],
  [25.96,7.27],[25.96,10.66],[.90,10.22],[-.67,10.23],[-.79,8.35],[2.60,6.43],
  [4.79,7.61],[4.93,5.56]],[.001,.002,22.276]);
const westLink = level([[-18.36,4.59],[-17.90,-.23],[-14.28,-.45],[-12.56,2.02],
  [-5.91,2.12],[-4.93,1.31],[-2.48,1.41],[-.29,1.93],[2.66,6.32],
  [-.52,8.68],[-.41,10.08],[-2.00,10.04],[-1.69,13.31],[-4.23,14.01],
  [-18.40,13.59]],14.79);
const northBack = shed(box(.18,14.37,29.81,37.17),[.00022,.012,14.24]);
const northUtility = level(box(-13.83,-4.15,13.73,18.31),11.77);
const eastBack = level([[22.64,2.03],[25.96,2.04],[25.95,12.88],[22.28,12.88]],13.53);

// De foyer en zijn latere uitbreidingen aan de straatkant.
const publicDeck = [[-18.24,-15.35],[-18.82,-19.52],[-9.04,-23.69],[-9.41,-27.3],
  [-.38,-27.28],[-.38,-17.35],[19.37,-17.36],[19.56,-28.21],[22.91,-28.53],
  [22.90,-22.43],[33.17,-22.41],[33.08,-23.62],[36.41,-24.34],[36.50,-22.39],
  [46.76,-22.58],[47.03,-13.75],[37.18,-13.49],[37.15,-8.71],[31.15,-8.55],
  [31.25,-11.27],[24.57,-11.48],[24.47,-8.43],[22.73,-8.42],[22.70,-7.71],
  [5.24,-7.39],[5.00,3.96],[-5.28,4.15],[-7.98,5.88],[-12.43,5.20],
  [-12.42,-9.65],[-14.12,-10.51],[-12.91,-12.26],[-12.23,-13.0],[-12.18,-15.46]];
const foyer = level(publicDeck,18.24);
const frontTower = shed([[-.66,-28.66],[8.54,-28.72],[9.03,-29.21],[15.41,-27.33],
  [19.66,-27.29],[19.61,-17.34],[-.59,-17.43]],[-.0005,-.007,19.548]);
const entryExtension = level([[8.66,-28.98],[9.53,-30.02],[14.51,-30.06],[15.33,-29.02],
  [15.25,-27.05],[8.71,-27.40]],18.27);
const artsWing = shed([[36.98,-13.82],[47.09,-13.92],[47.09,-13.76],[50.41,-13.68],
  [50.09,-3.97],[40.63,-4.06],[40.75,-1.81],[36.98,-3.81]],[-.0003,.0001,19.72]);
const artsReturn = level(box(40.50,46.84,-4.26,-1.09),18.27);
const artsEnd = shed(box(49.48,51.47,-13.79,-3.88),[-.125,.008,21.88]);
const entranceWest = level([[-18.45,-28.55],[-5.07,-28.56],[-4.24,-27.46],[-.36,-27.48],
  [-.36,-26.73],[-10.42,-26.49],[-10.49,-26.17],[-17.44,-26.22],[-17.70,-25.41],
  [-18.31,-25.64]],11.67);
const lowerFrontCore = level(box(-17.88,-9.30,-26.55,-19.54),14.79);
const lowerLinks = [
  level(box(24.28,31.49,-11.68,-8.33),14.69),
  level(box(31.10,37.19,-9.10,-3.81),14.74),
  level(box(23.41,24.99,7.29,9.23),11.35),
  level(box(2.45,3.42,30.36,31.74),31.88),
];

const towerFrame = [
  prism(box(1.48,25.69,11.44,12.41),z(31.99),z(32.50)),
  prism(box(1.53,2.50,12.31,28.81),z(31.98),z(32.56)),
  prism(box(24.68,25.66,12.33,28.83),z(32.01),z(32.56)),
  prism(box(2.40,24.81,27.92,28.87),z(32.01),z(32.58)),
];
const rooftop = [
  level(box(7.23,8.22,20.80,21.82),33.89),
  level(box(19.98,21.02,20.66,21.70),33.86),
  prism(box(-15.27,-12.33,-15.27,-13.26),z(11.25),z(21.33)),
  prism(box(-15.93,-13.64,2.27,4.54),z(14.55),z(21.38)),
  prism(box(-10.92,-8.29,-4.63,4.66),z(17.91),z(20.02)),
  prism(box(-8.97,-5.22,-7.42,-6.11),z(18.09),z(19.96)),
  prism(box(-3.23,3.58,-23.75,-20.71),z(18.07),z(19.10)),
  prism(box(12.32,16.21,.43,7.35),z(22.15),z(23.93)),
  prism(box(12.39,15.91,7.31,9.27),z(22.09),z(24.64)),
  prism(box(2.09,3.67,-4.04,-.26),z(18.1),z(20.55)),
];
const foyerLight = hull([...section(box(-5.01,.50,-15.41,1.24),18.15),
  ...section(box(-3.28,-1.89,-15.15,1.08),19.78)]);
const squareDucts = [[1.94,3.81,-3.97,.14],[6.81,8.37,5.25,8.13],
  [8.89,19.76,-6.76,-5.64],[12.8,15.89,-1.61,.62],[20.18,21.36,3.6,7.88]];
for (const [x0,x1,y0,y1] of squareDucts) {
  rooftop.push(prism(box(x0,x1,y0,y1),z(17.94),z(x0>5?22.39:20.55)));
}

function recess([x,y],[nx,ny],width,sill,shoulder,rise,depth) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,shoulder],[.72*w,shoulder+.72*rise],
    [0,shoulder+rise],[-.72*w,shoulder+.72*rise],[-w,shoulder]];
  const edge=(distance,lift)=>profile.map(([u,nap])=>
    [x+distance*nx+u*ny,y+distance*ny-u*nx,z(nap+(nap>=shoulder?lift:0))]);
  return hull([...edge(-depth,0),...edge(.58,depth+.70)]);
}
const cuts=[];
// Historische gevelbogen blijven boven de latere lage vensterpuien zichtbaar.
for(const x of [-43.85,-39.68,-35.51,-31.34,-27.17]) {
  cuts.push(recess([x,17.09],[0,1],2.47,13.88,17.61,.52,.45),
    recess([x,-22.01],[0,-1],2.48,13.89,17.62,.52,.46));
}
for(const y of [-18.27,-13.91,-9.54,-5.17,-.80,3.56,7.94,12.18]) {
  cuts.push(recess([y>-12.50&&y<9.70?-47.69:-46.56,y],[-1,0],2.45,14.47,17.61,.60,.44));
}
for(const [x,y,width,sill,head] of [
  [-37.15,-25.51,2.78,9.09,11.33],[-31.88,-25.53,2.77,9.14,11.34],
  [-26.61,-25.56,2.80,9.13,11.39],[-21.36,-25.59,2.81,9.15,11.38],
  [-15.79,-28.35,2.54,8.72,10.09],[-11.12,-28.35,2.76,8.71,10.11],
  [-6.43,-28.35,2.48,8.74,10.12],[1.94,-28.55,2.65,15.00,17.56],
  [5.66,-28.55,2.65,15.00,17.57],[10.92,-29.91,2.64,12.88,16.72],
  [13.49,-29.91,1.96,12.89,16.75],[20.86,-28.45,1.51,13.15,16.34],
  [24.44,-22.57,2.13,9.02,12.22],[27.73,-22.57,2.53,9.02,12.21],
  [30.98,-22.57,2.63,9.04,12.22],[38.27,-22.67,2.6,9.17,12.53],
  [41.63,-22.67,2.6,9.18,12.59],[44.98,-22.67,2.61,9.18,12.60],
  [38.27,-22.67,2.61,14.29,16.69],[41.63,-22.67,2.6,14.30,16.69],
  [44.98,-22.67,2.6,14.29,16.71],
]) {
  cuts.push(recess([x,y],[0,-1],width,sill,head,.05,.52));
}
for(const y of [16.04,19.8,23.58,27.34]) {
  cuts.push(recess([28.29,y],[1,0],1.53,9.09,16.96,.07,.63));
}
const gate = recess([7.21,37.02],[0,1],7.66,7.57,11.83,.08,.92);
const building = union([foundation,historicWalls,historicRoof,...oldVestibules,
  flyTower,mainHall,westLink,northBack,northUtility,eastBack,foyer,frontTower,entryExtension,
  artsWing,artsReturn,artsEnd,entranceWest,lowerFrontCore,...lowerLinks,...rooftop,...towerFrame,foyerLight])
  .subtract(union([...cuts,gate])).simplify(.00049);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Hanzehof en Buitensociëteit (Zutphen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-42,-30],[-36,-30],[-29,-30],[-23,-30],[-17,-32],[-11,-33],
    [-5,-33],[1,-33],[7,-33],[13,-34],[19,-33],[24,-28],[29,-26],[35,-27],
    [41,-26],[46,-26],[51,-25],[54,-18],[32,30],[32,25],[31,16],[18,39],
    [3,40],[-8,37],[-17,21],[-50,20],[-56,8],[-56,1],[-56,-13]],
  replacesBuildings:['NL.IMBAG.Pand.0301100000004019'],
  description:'Het Zutphense cultuurcomplex met de Buitensociëteit van Derk Lijsen, de moderne zaal en toneeltoren en de foyer aan de Coehoornsingel.',
  realWorld:{address:'Coehoornsingel 1, Zutphen',concertHallOpenedYear:1891,complexExtensionYear:1977,
    flyTowerRenovationYear:2006,bagFootprintM2:4141.88,groundNapM:groundNap,highestModelPointNapM:33.89},
  sources:['https://www.tijdbeeld.com/projecten/82/zutphen',
    'https://www.huurmanbouwhistorie.nl/projecten/buitensocieteit-zutphen',
    'https://zutphen.nl/projecten/nieuwe-cultuurcentrum/mecanoo-architecten-ontwerpt-hanzehuis',
    'https://hanzehof.nl/nl/contact/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000004019',
    'https://www.ahn.nl/dataroom'],
}});
