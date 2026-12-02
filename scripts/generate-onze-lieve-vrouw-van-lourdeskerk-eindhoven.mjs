// Onze-Lieve-Vrouw van Lourdeskerk, Eindhoven-Vlokhoven, inclusief de aangebouwde
// pastorie en sacristie in hetzelfde BAG-pand. De kapvlakken zijn afgeleid uit
// 3D BAG LoD2.2 en AHN. Het lokale stelsel loopt langs de nok naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-van-lourdeskerk-eindhoven';
const origin = [161708, 386986];
const angle = -24.4 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 17.18;
const base = -0.55;
const z = (nap) => nap - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 30);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

function gable(axis, center, top, upSlope, downSlope = upSlope) {
  const uphill = top - upSlope * center;
  const downhill = top + downSlope * center;
  return axis === 'x' ? [[upSlope,0,uphill],[-downSlope,0,downhill]]
    : [[0,upSlope,uphill],[0,-downSlope,downhill]];
}

// De westtoren heeft een steil dwarszadeldak met tuitgevels. De ronde
// traptoren heeft een gemetselde schacht met een eigen kleine kegeldakvorm.
const towerOutline = [[-17.70,4.58],[-16.72,4.53],[-16.70,4.87],
  [-14.45,4.91],[-10.74,4.58],[-10.70,12.88],
  [-17.00,12.90],[-17.00,12.70],[-17.70,12.69]];
const tower = roofed(towerOutline, gable('x',-14.54,43.32,1.58,1.49));
const towerCoping = [-0.11,7.77].map((dy) => roofed(
  rect(-17.48,4.96+dy,-10.78,5.25+dy),gable('x',-14.54,43.49,1.61,1.51)));
const stairCentre = [-16.22,5.05];
const stairOutline = circle(stairCentre,1.65,20,Math.PI/20);
const stairRoof = hull([...ring3(stairOutline,z(37.32)),[-15.98,5.05,z(39.35)]]);
const stairTower = prism(stairOutline,base,z(37.43));

// Schip, lager aangezet koor met driezijdige sluiting en de twee apsidiolen.
const nave = roofed(rect(-10.93,4.58,10.19,12.85),gable('y',8.73,32.28,1.33));
const chancelOutline = [[9.97,4.66],[15.06,4.68],[15.07,5.95],
  [16.48,7.90],[16.48,9.68],[15.21,11.98],[14.58,12.49],[9.97,12.76]];
const chancel = roofed(chancelOutline,[
  [-0.15,1.34,21.03],[-0.146,-1.30,43.80],[-1.33,0.392,44.02],
  [-1.095,-0.794,51.47],
]);
const northApsidiole = roofed([[9.98,12.35],[12.68,12.34],[13.88,13.61],
  [13.88,15.4],[12.78,16.49],[9.99,16.41]],[
  [-0.056,0.503,16.628],[-0.083,-0.513,31.62],[-0.58,0,30.52],
]);
const southApsidiole = roofed([[9.84,0.64],[12.54,0.64],[13.66,1.74],
  [13.24,2.77],[12.42,3.54],[11.68,4.67],[9.85,4.83]],[
  [-0.093,0.54,22.875],[-0.12,-0.48,26.125],[-0.61,0,30.90],
]);
const bellGable = hull([
  ...ring3(rect(9.61,8.16,10.53,9.28),z(29.72)),
  ...ring3(rect(9.61,8.16,10.53,9.28),z(32.75)),
  [9.67,8.72,z(33.53)],[10.51,8.72,z(33.53)],
]);

const northAisle = roofed([[-17.02,12.69],[10.29,12.66],[10.30,16.41],
  [-16.65,16.45],[-17.02,16.11]],[[-0.001,-0.471,30.648]]);
const southAisle = roofed([[-15.53,2.13],[-14.80,1.33],[-14.80,0.69],
  [10.04,0.67],[10.12,4.82],[-13.06,4.83]],[[0.003,0.493,22.37]]);
const sideEntrance = roofed(rect(-14.79,-1.18,-9.72,0.78),
  gable('x',-12.80,22.29,0.775,0.54));

// Hetzelfde BAG-pand omvat de pastorie langs de straat, bijkeuken en lage
// verbindingen. De achterste aanbouw aan het koor heeft een afzonderlijk dak.
const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const presbytery = rectRoof(-19.62,-11.32,-8.40,-1.18,
  gable('x',-14.05,29.66,1.001,0.987));
const presbyteryReturn = rectRoof(-14.54,-15.86,-8.39,-11.28,
  gable('x',-11.81,23.28,0.94,1.02));
const scullery = roofed([[-11.95,-21.45],[-5.21,-21.44],[-5.23,-15.60],
  [-7.55,-15.57],[-7.55,-15.77],[-11.95,-15.75]],
  gable('x',-8.55,24.09,0.94,0.94));
const rearWing = rectRoof(-8.57,-21.44,-0.57,-15.62,
  gable('y',-18.65,23.54,0.909,0.919));
const glazedLink = rectRoof(-8.62,-11.33,-5.54,-1.58,[[0,0,21.18]]);
const southPorch = rectRoof(-10.08,-1.74,-0.71,0.76,[[0,0,19.77]]);
const sideRoom = rectRoof(5.28,-2.23,10.08,0.78,[[0,0,20.98]]);
const chancelLink = roofed([[9.60,-1.98],[15.25,-1.97],[15.25,4.68],[9.89,4.68]],[
  [0,0,23.70],[-0.60,-0.034,30.81],
]);
const lowServiceRoom = rectRoof(9.61,-2.03,15.19,0.64,[[0,0,19.78]]);
const sacristy = roofed([[14.98,0.29],[15.14,-1.97],[23.81,-1.95],
  [23.80,5.28],[14.99,5.27]],gable('x',17.29,23.85,0.98,0.73));

function buttress([x,y], normal, width, reach, knee, top) {
  const [nx,ny] = normal;
  const shape = [[-0.21,base],[reach,base],[reach,z(knee)],[-0.20,z(top)]];
  return hull(shape.flatMap(([offset,h]) => [-width/2,width/2].map((s) =>
    [x+nx*offset-ny*s,y+ny*offset+nx*s,h])));
}

const piers = [
  ...[-11.42,-4.25,-1.10,2.60,9.65].map((x) =>
    buttress([x,16.43],[0,1],0.92,0.88,21.60,23.02)),
  ...[-9.05,-5.90,-2.67,0.78,3.53,6.69].map((x) =>
    buttress([x,0.70],[0,-1],0.90,0.52,20.88,22.61)),
  buttress([16.47,8.15],[0.83,-0.558],0.95,0.65,24.0,25.9),
  buttress([16.48,9.62],[0.86,0.510],0.95,0.62,24.0,25.9),
  buttress([15.20,11.95],[0.62,0.785],0.94,0.63,23.9,25.6),
];

// Ondiepe nissen. De achterste bovenrand loopt steiler terug dan 45°,
// zodat de boog en bovendorpel van de blinde sparing geen steun vragen.
function recess([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const half = width/2;
  const arch = apex === spring ? [[half,apex],[-half,apex]]
    : [[half,spring],[0.68*half,0.52*apex+0.48*spring],[0,apex],
      [-0.68*half,0.52*apex+0.48*spring],[-half,spring]];
  const ring = (d,drop) => [[-half,sill],[half,sill],...arch.map(([s,h])=>[s,h-drop])]
    .map(([s,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...ring(0.18,0),...ring(-depth,1.55*(depth+0.18))]);
}

const niches = [
  recess([-14.54,4.91],[0,-1],1.22,40.48,40.94,41.55,0.30),
  recess([-17.7,8.79],[-1,0],2.08,17.68,20.14,21.21,0.52),
  recess([-17.7,8.79],[-1,0],2.38,21.63,26.27,29.18,0.48),
  recess([-13.10,4.76],[0,-1],1.05,35.18,37.26,38.04,0.40),
  ...[7.43,10.06].flatMap((y)=>[
    recess([-17.7,y],[-1,0],1.20,34.99,37.12,37.92,0.43),
    recess([-10.72,y],[1,0],1.20,34.99,37.12,37.92,0.43),
  ]),
  ...[-13.99,-9.66,-6.02,-2.72,1.01,4.37,7.88].map((x) =>
    recess([x,16.43],[0,1],1.65,18.75,21.20,22.18,0.43)),
  ...[-7.36,-4.56,-1.84,1.98,4.69,7.61].map((x) =>
    recess([x,0.68],[0,-1],1.54,18.78,21.02,22.13,0.42)),
  ...[-6.3,1.23,7.55].flatMap((x)=>[
    recess([x,12.81],[0,1],1.13,25.18,26.15,26.75,0.30),
    recess([x,4.60],[0,-1],1.13,25.18,26.15,26.75,0.30),
  ]),
  recess([16.48,8.89],[1,0],1.35,21.88,24.01,25.04,0.48),
  recess([15.77,10.97],[0.86,0.51],1.35,21.82,23.88,25.01,0.44),
  recess([15.70,6.98],[0.85,-0.53],1.35,21.82,23.88,25.01,0.44),
  recess([13.86,14.48],[1,0],0.96,19.80,21.55,22.18,0.38),

  ...[-9.79,-6.43,-3.11].flatMap((y)=>[
    recess([-19.62,y],[-1,0],1.02,22.47,24.20,24.20,0.32),
    recess([-19.62,y],[-1,0],0.98,18.53,20.04,20.04,0.29),
  ]),
  ...[-17.28,-15.58].flatMap((x)=>[
    recess([x,-11.32],[0,-1],0.96,22.50,24.20,24.20,0.34),
    recess([x,-11.32],[0,-1],0.94,18.47,20.00,20.00,0.32),
  ]),
  ...[-20.10,-18.05].map((y) =>
    recess([-11.95,y],[-1,0],1.00,18.72,20.15,20.15,0.34)),
];

// Het zadeldak draagt vier kleine dakkapellen, twee aan elke kant.
const dormers = [-2.4,4.1].flatMap((x)=>[
  roofed(rect(x-0.63,6.43,x+0.63,7.69),
    gable('x',x,30.99,1.35)),
  roofed(rect(x-0.63,9.80,x+0.63,11.07),
    gable('x',x,30.99,1.35)),
]);

const roofAndWalls = union([tower,...towerCoping,stairTower,stairRoof,nave,chancel,
  northApsidiole,southApsidiole,bellGable,northAisle,southAisle,sideEntrance,
  presbytery,presbyteryReturn,scullery,rearWing,glazedLink,southPorch,
  sideRoom,chancelLink,lowServiceRoom,sacristy,...piers,...dormers]);
const model = roofAndWalls.subtract(union(niches));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map((part)=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Onze-Lieve-Vrouw van Lourdeskerk',
    origin, xAxis, groundOffsetMetres: -0.02,
    groundSamplePoints: [[-23,0],[-21,9],[0,-11],[17,-11],[19,12],[-4,19]],
    replacesBuildings: ['NL.IMBAG.Pand.0772100000321194'],
    description: 'Voormalige Vlokhovense kerk met een toren onder dwarszadeldak, ronde traptoren, driebeukig schip, koorsluiting met apsidiolen en aangebouwde pastorie.',
    realWorld: { groundNapM:groundNap, naveRidgeNapM:32.28, towerRidgeNapM:43.49, bagFootprintM2:851.35 },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000321194',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.eindhoveninbeeld.nl/bestandsbeheer/files/Speciale%20onderwerpen/gem%20monumenten/Vlokhovenseweg%2043%2045%2045a.pdf',
      'https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/onze-lieve-vrouw-van-lourdeskerk-3/',
      'https://commons.wikimedia.org/wiki/File:O.L._Vrouw_van_Lourdeskerk,_Vlokhovenseweg_Eindhoven.JPG',
      'https://zoek.officielebekendmakingen.nl/gmb-2025-212254.html',
      'https://atmygymeindhoven.com/contact/',
    ],
  },
});
