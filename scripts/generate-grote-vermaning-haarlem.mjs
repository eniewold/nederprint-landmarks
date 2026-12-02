// Grote Vermaning en De Gang. +X loopt vanaf Grote Houtstraat naar Frankestraat.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-vermaning-haarlem';
const origin = [103778,488244];
const angle = -53.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.69;
const base = -.60;
const z = nap => nap - groundNap;

const hallPlan = [
  [-9.21,10.16],[-9.33,4.11],[-9.79,-6.47],[-8.53,-6.53],[-8.55,-9.43],
  [-3.62,-9.29],[-3.63,-9.70],[7.25,-9.50],[7.19,-8.29],[10.54,-8.38],
  [10.56,-4.57],[13.77,-4.61],[14.01,5.74],[13.54,5.79],[13.61,9.49],
  [15.89,9.58],[15.36,14.65],[10.21,12.91],[10.26,9.72],[4.73,9.71],
];
const passagePlan = [
  [-40.00,4.74],[-29.25,5.05],[-29.27,4.85],[-21.35,4.56],[-21.31,4.25],
  [-15.91,4.09],[-9.23,4.12],[-9.11,10.13],[-15.37,10.63],[-15.62,9.53],
  [-40.32,9.42],[-40.35,8.77],[-40.00,6.01],
];
const footprint = union([prism(hallPlan,base,z(25)),prism(passagePlan,base,z(25))]);

function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Buitenschilden, twee binnenste zakgoten en het middelste zadeldak van de kerkzaal.
const highPlan = [[-6.49,-8.58],[10.40,-8.52],[10.69,10.09],[-6.43,10.20]];
const outerRoofs = [[.019,1.320,22.744],[-.031,-1.340,24.650],
  [1.065,-.026,23.101],[-1.141,.024,28.510]];
const hall = union([
  roofed(highPlan,[...outerRoofs,[-.044,-1.488,15.337]]),
  roofed(highPlan,[...outerRoofs,[.039,1.448,13.287]]),
  roofed(highPlan,[...outerRoofs,[.033,1.380,18.093],[-.044,-1.409,20.153]]),
  roofed(highPlan,[...outerRoofs,[-1.454,.035,13.713]]),
  roofed(highPlan,[...outerRoofs,[1.387,-.012,7.519]]),
]);

const westWing = union([
  range(-9.85,-7.55,-6.41,-3.18,[[-.008,-.009,12.393]]),
  range(-9.76,-3.41,-6.14,5.76,[[.853,-.031,20.162],[-1.115,.021,5.357]]),
  range(-9.32,4.88,-5.27,10.19,[[.018,-.046,11.166]]),
]);
const southWing = union([
  range(-8.57,-9.71,-4.53,-6.42,[[-.035,.044,6.040]]),
  range(-5.59,-9.73,7.29,-7.48,[[.033,1.380,18.092]]),
  range(7.23,-8.42,11.90,-4.21,[[.017,.237,7.485]]),
]);
const eastWing = range(10.18,-4.65,14.04,7.34,[
  [.998,-.021,1.829],[-.886,.028,24.396],[.075,.985,15.683],[-.049,-.923,17.809],
]);
const newPortico = roofed([
  [10.17,8.84],[13.94,8.80],[15.94,9.54],[15.39,14.70],[10.15,12.94],
], [[.738,-.020,-1.611],[-.216,.839,.420],[.184,-.669,12.339],[.126,-.629,12.631]]);

const frontGate = range(-40.40,4.65,-33.51,9.47,[
  [1.062,.075,51.776],[-1.144,-.078,-30.273],
]);
const corridor = union([
  range(-34.27,5.45,-15.71,9.58,[[-.003,.953,1.933]]),
  range(-34.22,4.06,-15.65,5.63,[[-.007,-.110,7.751]]),
]);
// Het hoogtebeeld toont een korte hoge rand langs het eerste deel van De Gang.
const corridorCrest = roofed([
  [-34.02,4.90],[-29.07,4.87],[-29.05,5.75],[-33.99,5.83],
], [[.973,-.042,46.429],[-2.90,.03,-71.24],[.032,.183,15.151]]);
const connection = range(-16.29,4.03,-9.10,10.67,[
  [-.017,1.140,5.786],[-1.122,.017,.067],[-.093,-1.249,22.025],[1.142,-.038,28.626],
]);

const fitted = union([
  prism(hallPlan,base,z(4.05)),prism(passagePlan,base,z(4.05)),
  hall,westWing,southWing,eastWing,newPortico,frontGate,corridor,corridorCrest,connection,
]).intersect(footprint);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  if (rise > 0) {
    for (let i=1;i<6;i++) {
      const t = i*Math.PI/6;
      outline.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  outline.push([-r,spring]);
  const ring=(d,drop)=>outline.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.16,0),...ring(-depth,2.16*(.16+depth))]);
}

const relief = [
  niche([-40.34,7.34],[-1,0],2.08,2.65,6.23,.78,.56),
  niche([-40.34,7.34],[-1,0],1.53,7.20,7.63,0,.24),
  niche([12.59,13.72],[.32,.947],1.90,2.90,5.37,0,.54),
  niche([11.10,13.21],[.32,.947],.75,3.55,5.20,0,.23),
  niche([14.30,14.33],[.32,.947],.75,3.55,5.20,0,.23),
  niche([-9.59,-2.62],[-1,0],1.58,4.41,8.63,.66,.29),
  niche([-9.53,-.42],[-1,0],1.58,4.41,8.63,.66,.29),
];
for (const x of [-3.38,.55,4.48,8.25]) {
  const y = 10.16-(x+9.21)*.032;
  relief.push(niche([x,y],[0,1],1.56,6.05,9.80,.70,.34));
}
for (const x of [-3.22,.55,4.34,8.11]) {
  relief.push(niche([x,-8.57],[0,-1],1.57,6.05,9.68,.74,.34));
}
for (const y of [-2.30,.58,3.59]) {
  relief.push(niche([13.86,y],[1,0],1.34,6.90,10.40,.73,.34));
}

const shopCornice = hull([
  ...ring3(rect(-39.94,5.48,-39.70,8.75),z(7.95)),
  ...ring3(rect(-40.53,5.42,-39.86,8.78),z(8.71)),
]);
const chimney = prism(rect(8.0,3.98,8.88,4.80),z(17.02),z(19.52));
const model = union([fitted,shopCornice,chimney]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Grote Vermaning (Haarlem)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-10.86,.87],[-12.85,-.14],[-8.18,-9.81],[-5.04,12.11],[-3.75,13.02],
      [.66,12.26],[4.86,12.89],[10.05,14.02],[13.84,14.95],[-41.99,5.84],[-42.31,7.94],
      [-43.99,4.83],[-43.92,9.13],[-46.10,7.01]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000037997','NL.IMBAG.Pand.0392100000063901'],
    description: 'Verscholen doopsgezinde kerkzaal uit 1683 met omlopend schilddak, binnenportaal en de in 1757 aangelegde gang naar Grote Houtstraat.',
    realWorld: {groundNapM:groundNap,hallRoofNapM:19.44,bagFootprintM2:609.40},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/19206',
      'https://doopsgezindhaarlem.nl/external/files/Doopsgezinde_Historische_Tijdlijn.pdf#page=8',
      'https://doopsgezindhaarlem.nl/actueel/detail/haarlemse-doopsgezinde-tijdlijn',
      'https://commons.wikimedia.org/wiki/Category:Grote_Vermaning',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000037997',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000063901',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
