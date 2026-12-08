import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'spant-bussum';
const origin = [140539,475820];
const angle = 33.05 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.49;
const base = -1.13;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));

const outline = [[20.5348,-41.7493],[20.5276,-11.2434],[20.6599,-9.6485],
  [20.6952,17.2078],[13.6072,17.2168],[13.6333,37.225],[10.3927,46.2293],
  [1.2225,46.2414],[1.2104,37.2418],[-20.7896,37.2706],[-20.8101,21.1564],
  [-21.0047,3.5736],[-21.0122,2.1026],[-22.8748,2.137],[-23.0354,-19.4897],
  [-20.2352,-19.5006],[-20.3282,-41.7607]];
const envelope = prism(outline,base,z(38));
const level = (plan,nap) => prism(plan,base,z(nap)).intersect(envelope);

function shed(plan,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return prism(plan,base,z(36.8)).trimByPlane([a/size,b/size,-1/size],-z(c)/size).intersect(envelope);
}
const floor = prism(outline,base,z(13.71));

// Grote zaal met omliggende foyers en de lage congresvleugel met groendak.
const hallPlan = [[-20.979,-15.58],[3.77,-15.41],[3.91,-9.53],[20.80,-9.79],
  [20.87,17.30],[13.43,17.36],[13.77,37.53],[1.14,37.59],[-20.99,37.56]];
const hall = shed(hallPlan,[-.0015,.00075,21.48]);
const lobby = shed([[-16.20,-41.92],[20.70,-41.92],[20.72,-12.63],[9.31,-12.76],
  [8.98,-10.65],[7.00,-10.41],[7.04,-12.75],[3.72,-12.87],[3.66,-15.37],
  [-.44,-15.21],[-.35,-18.34],[-16.14,-18.62]],[.001,-.00015,14.742]);
const lobbyReturn = shed([[-20.45,-41.90],[-16.04,-41.90],[-15.98,-18.67],[-23.19,-18.87],
  [-23.17,-19.56],[-20.34,-19.62]],[-.002,.002,14.066]);
const westLow = shed([[-23.24,-18.99],[-.28,-18.53],[-.43,-15.17],[-20.64,-15.33],
  [-20.67,2.08],[-23.02,2.21]],[.005,.00055,13.827]);
const greenRoof = hull([...section(box(-14.35,18.79,-40.17,-20.56),14.65),
  ...section(box(-14.23,18.67,-40.06,-20.68),15.04)]);

// De vlakke toneeltoren, de achterliggende laadruimte en twee gefotografeerde antennemasten.
const flyPlan = [[-20.874,21.26],[-16.87,21.03],[5.797,21.16],[5.901,33.42],[-20.87,33.70]];
const flyTower = shed(flyPlan,[-.0005,.0011,30.74]);
const loading = shed([[1.09,37.21],[13.65,37.36],[10.50,46.39],[1.14,46.39]],
  [-.001,-.017,17.04]);
const mastBases = [
  prism(box(-14.74,-11.01,24.53,29.61),z(30.70),z(31.43)),
  prism(box(-2.44,1.37,24.20,29.55),z(30.68),z(31.42)),
];
const aerials = [
  hull([...section(box(-17.51,-15.45,28.30,30.10),30.75),
    ...section(box(-17.00,-15.80,28.64,29.82),32.49),
    ...section(box(-16.96,-15.87,28.70,29.79),35.62)]),
  hull([...section(box(2.40,4.51,26.21,28.19),30.73),
    ...section(box(2.79,4.00,26.70,27.93),32.53),
    ...section(box(2.86,3.99,26.75,27.83),36.32)]),
];

// De afzonderlijke, lage lichtmonitoren aan de oostzijde van het zaaldak.
function monitor(x0,x1,y0,y1,top) {
  const ridge=y0+(y1-y0)*.62;
  return hull([...section(box(x0,x1,y0,y1),21.39),
    ...section(box(x0+.14,x1-.13,ridge-.41,ridge+.41),top)]);
}
const hallTop = [
  monitor(9.38,18.44,.78,3.49,22.72),
  monitor(9.46,18.53,4.86,7.53,22.74),
  monitor(9.42,18.50,9.33,12.88,23.09),
  prism(box(-5.65,18.05,15.10,16.56),z(21.36),z(23.10)),
  prism(box(-2.58,2.47,12.17,15.19),z(21.36),z(22.54)),
  prism(box(7.43,10.45,25.19,29.62),z(21.38),z(22.43)),
  prism(box(-14.42,-12.53,-8.40,-6.45),z(21.41),z(22.43)),
  prism(box(-17.46,-13.63,9.51,13.17),z(21.39),z(22.49)),
  prism(box(-14.98,-8.13,-2.61,-1.23),z(21.41),z(22.50)),
  prism(box(-8.27,-6.94,-1.28,7.96),z(21.39),z(22.51)),
  prism(box(-7.12,3.69,6.53,8.03),z(21.36),z(22.49)),
  prism(box(3.57,5.04,3.18,7.91),z(21.37),z(22.45)),
  prism(box(-13.46,-11.08,1.76,3.82),z(21.39),z(22.60)),
  prism(box(-15.03,-12.73,-14.13,-12.32),z(21.39),z(22.41)),
  prism(box(11.45,17.91,-11.57,-9.64),z(13.58),z(16.52)),
  prism(box(15.91,17.99,-10.93,-10.03),z(13.57),z(17.50)),
];

const solarPanels=[];
for(const [x0,x1] of [[-13.53,-8.15],[-7.50,-2.29],[-1.60,3.69],[4.34,8.62]]) {
 for(const [y0,y1] of [[-9.43,-8.47],[-7.64,-6.49],[-5.20,-4.05],[-2.76,-1.61],[.06,1.20],[2.43,3.58]]) {
  solarPanels.push(prism(box(x0,x1,y0,y1),z(21.36),z(21.87)));
 }
}
for(const [y0,y1] of [[-35.44,-33.95],[-32.61,-31.12],[-29.78,-28.29],[-26.95,-25.46]]) {
 solarPanels.push(prism(box(14.33,18.48,y0,y1),z(14.80),z(15.29)));
}

// Entree aan het voorplein. De uitkragende plaat is aan de onderzijde schuin gemaakt voor steunvrij printen.
const canopy = hull([...section(box(-23.19,-22.70,-8.58,-4.68),groundNap+base),
  ...section(box(-26.66,-22.84,-7.95,-5.27),13.11),
  ...section(box(-26.64,-22.91,-7.80,-5.42),13.44),
  ...section(box(-23.18,-22.62,-8.59,-4.68),14.11)]);

function recess([x,y],[nx,ny],width,sill,head,depth,lift) {
  const edge=(distance,top)=>[-width/2,width/2].flatMap(t=>
    [sill,top].map(nap=>[x+distance*nx+t*ny,y+distance*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,head),...edge(.58,head+lift)]);
}
const cuts = [];
for(const y of [-36.94,-32.72,-28.50,-24.29,-20.65]) {
  cuts.push(recess([-20.30,y],[-1,0],2.74,10.79,12.68,.48,1.21));
}
for(const y of [-16.79,-13.68,-10.57,-7.46,-4.35,-1.24,1.26]) {
  cuts.push(recess([-22.97,y],[-1,0],y>0?1.19:2.41,10.81,12.73,.54,1.29));
}
for(const y of [-12.48,-7.11,4.62,10.71,16.52]) {
  cuts.push(recess([-20.89,y],[-1,0],1.13,15.58,19.74,.56,1.41));
}
for(const x of [-16.49,-13.21,-9.93,-6.65,-3.37,-.09]) {
  cuts.push(recess([x,-15.58+(x+20.979)*.00685],[.00685,-1],
    2.74,16.03,19.14,.59,1.40));
}
for(const x of [-15.84,-11.64,-7.44,-3.24,.96,5.16,9.36,13.56,17.76]) {
  cuts.push(recess([x,-41.746],[0,-1],2.74,10.76,12.64,.46,1.23));
}
for(const y of [-34.2,-28.61,-23.02,-17.43,-11.84,-6.25,-.66,4.93,10.52,15.02]) {
  cuts.push(recess([20.60,y],[1,0],2.82,10.83,12.54,.48,1.25));
}
for(const y of [-5.98,-1.31,3.36,8.03,12.69]) {
  cuts.push(recess([20.66,y],[1,0],3.64,15.98,19.11,.47,1.31));
}
cuts.push(recess([7.03,46.205],[0,1],4.21,10.71,13.57,.62,1.53));

const building = union([floor,hall,lobby,lobbyReturn,westLow,greenRoof,flyTower,loading,
  ...mastBases,...aerials,...hallTop,...solarPanels,canopy]).subtract(union(cuts)).simplify(.00045);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Spant! (Bussum)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25,-38],[-25,-32],[-25,-25],[-27,-17],[-27,-8],[-27,0],[-25,14],
    [-25,21],[-25,28],[-25,35],[-24,42],[-15,42],[-7,42],[-4,48],[3,50],[10,50],
    [15,45],[18,38],[24,17],[25,10],[25,3],[25,-4],[25,-11],[25,-18],[25,-25],
    [25,-32],[25,-39],[20,-44],[14,-46],[6,-46],[-4,-46],[-15,-46]],
  replacesBuildings:['NL.IMBAG.Pand.0381100000118189'],
  description:'Het Bussumse theater en congrescentrum met het hoge toneelhuis, de lagere congresvleugel met groendak en de opvallende entreeluifel.',
  realWorld:{address:'Dr. Abraham Kuyperlaan 3, Bussum',openedYear:1980,architect:'H. Westerweel',
    bagFootprintM2:3265.16,groundNapM:groundNap,highestModelPointNapM:36.32},
  sources:['https://www.historischekringbussum.nl/images/Krant/BK-2025-13.pdf',
    'https://www.spant.org/je-bezoek/bezoekersinformatie',
    'https://www.spantcongrescentrum.nl/',
    'https://www.l-acoustics.com/press-releases/theatre-spant-leaps-into-the-future-with-l-acoustics-kara-ii-professional-sound-system/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000118189',
    'https://www.ahn.nl/dataroom'],
}});
