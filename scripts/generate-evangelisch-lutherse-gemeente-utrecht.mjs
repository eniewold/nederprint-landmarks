import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'evangelisch-lutherse-gemeente-utrecht';
const origin = [136849,455603];
const angle = 19.84 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.49;
const base = -.75;
const z = nap => nap-groundNap;

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,floor,z(43)));
}

function loft(stations) {
  return union(stations.slice(1).map(([zTop,top],i) => {
    const [zBottom,bottom] = stations[i];
    return hull([...ring3(bottom,z(zBottom)),...ring3(top,z(zTop))]);
  }));
}

function ringAt([x,y],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [x - ny*w + nx*d,y + nx*w + ny*d,z(h)]);
}

function opening(point,normal,width,sill,head,rise,depth = .34) {
  const half = width/2;
  const round = Array.from({length:9},(_,i) => {
    const a = i * Math.PI / 8;
    return [half*Math.cos(a),head-rise+Math.sin(a)*rise];
  });
  const face = [[-half,sill],[half,sill],...round];
  const inner = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h-1.42*depth])];
  const outer = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h+.35])];
  return hull([...ringAt(point,normal,inner,-depth),...ringAt(point,normal,face,0),
    ...ringAt(point,normal,outer,.28)]);
}

function pilaster(point,normal,width,depth,head) {
  const half = width/2;
  const ground = base+groundNap;
  const front = [[-half,ground],[half,ground],
    [half,head-.7],[-half,head-.7]];
  const back = [[-half,ground],[half,ground],[half,head],[-half,head]];
  return hull([...ringAt(point,normal,back,-.14),...ringAt(point,normal,front,depth)]);
}

function cornice(point,normal,width,nap,depth) {
  const section = (bottom,top) => [[-width/2,bottom],[width/2,bottom],[width/2,top],[-width/2,top]];
  return hull([...ringAt(point,normal,section(nap-.46,nap),-.16),
    ...ringAt(point,normal,section(nap-.10,nap-.025),depth)]);
}

// De oude kapel met steile langskap en tuitgevels aan de uiteinden.
const hallOutline = [[-7.25,-8.13],[12.15,-8.12],[12.15,3.27],[-7.24,3.19]];
const hall = roofed(hallOutline,[[0,1.647,31.513],[0,-1.706,22.138]]);
const gableEnds = [
  roofed(rect(-7.35,-8.07,-6.98,3.13),[[0,1.665,31.98],[0,-1.727,22.68]]),
  roofed(rect(11.93,-8.07,12.20,3.21),[[0,1.665,31.91],[0,-1.727,22.61]]),
  prism(rect(-7.34,-3.19,-6.88,-2.16),z(25.71),z(28.63)),
  prism(rect(11.90,-3.17,12.14,-2.19),z(25.45),z(28.08)),
];
const southDormer = roofed(rect(-.81,-7.12,.34,-5.39),[[1.54,0,22.05],[-1.54,0,21.32]],z(19.51));

const turretAt = [-2.95,-2.73];
const hex = across => circle(turretAt,across/(2*Math.cos(Math.PI/6)),6,Math.PI/6);
const turret = loft([[23.59,hex(1.98)],[27.73,hex(1.85)],[28.13,hex(1.63)],
  [30.74,hex(1.63)],[31.11,hex(1.94)],[31.27,hex(1.94)]]);
const spire = loft([[31.19,hex(1.901)],[31.53,hex(1.78)],[32.21,hex(1.51)],
  [38.32,[[-3.13,-2.78]]]]);

// De straatvleugel en de kosterswoning liggen haaks op de kapel.
const streetWing = roofed([[-3.02,3.61],[-2.61,12.50],[9.15,12.46],[10.98,9.78],
  [10.80,3.22],[7.09,2.52],[-.11,2.23]],
  [[1.423,-.03,18.427],[-1.487,-.062,28.902],[-.003,-.017,18.31]]);
const sexton = roofed([[9.09,12.15],[15.939,12.12],[15.963,5.08],[10.32,4.96],[9.13,6.14]],
  [[1.091,.010,4.294],[-1.081,-.041,32.556],[-.013,-1.105,28.338]]);
const sextonDormer = roofed(rect(12.28,10.26,13.55,11.99),
  [[1.30,0,-.013],[-1.30,0,33.60]],z(14.20));
const eastCourt = roofed([[9.39,3.16],[11.97,1.31],[15.974,1.06],[15.949,5.69],
  [11.11,6.04],[9.33,4.37]], [[-.007,-.137,11.218]]);
const joiningRoof = roofed(rect(9.46,2.28,12.03,4.22),[[-.097,-1.455,18.224]]);
const eastAnnex = roofed([[11.89,-4.53],[19.587,-4.01],[19.586,-.95],[16.02,1.15],
  [15.92,1.49],[12.02,1.52]], [[-.097,-1.455,18.226],[-1.147,-.160,37.023],[-.172,1.583,27.611],
  [-.677,-1.190,27.489]]);

const westStreetRoof = roofed([[-17.85,2.745],[-15.307,2.826],[-15.269,1.57],
  [-9.30,1.51],[-9.26,12.117],[-15.235,12.48],[-15.264,5.096],[-17.28,5.021]],
  [[1.205,-.031,33.533],[-1.191,-.002,4.091],[-.031,1.232,11.888],[-.047,-1.18,29.219]]);
const westCourtRoof = roofed([[-9.64,-.55],[-5.48,-.56],[-5.348,3.90],[-5.003,10.80],
  [-4.688,10.784],[-4.663,11.259],[-4.979,11.284],[-4.953,11.841],[-9.45,12.136]],
  [[1.152,.002,25.06],[-1.154,-.006,8.402]]);
const westBridge = roofed([[-15.40,-3.52],[-9.79,-3.39],[-8.26,-3.40],[-6.94,-2.96],
  [-5.47,-2.95],[-5.48,1.82],[-15.33,1.79]], [[-.014,.801,16.198],[.025,-.713,15.887]]);
const lowWest = roofed([[-9.82,-3.42],[-6.96,-3.53],[-6.06,-8.31],[-6.08,-13.741],
  [-9.587,-13.823]], [[.895,.009,16.671],[0,0,11.37]]);
const southAnnex = roofed([[-6.23,-8.10],[1.06,-8.06],[1.19,-13.63],[-6.28,-13.78]],
  [[-.021,-.394,5.008],[-.350,.073,9.301],[.188,.532,16.13]]);

// De gevel aan de Hamburgerstraat: drie vensterassen, pilasters en een gewelfde natuurstenen kuif.
const facade = prism(rect(-2.618,11.68,9.127,12.502),base,z(17.68));
const crestOutline = [[-2.61,17.26],[-2.55,18.08],[-2.24,18.67],[-1.76,18.81],[-1.40,18.50],
  [-1.12,18.11],[-.53,18.07],[.01,18.35],[.38,18.94],[.56,19.41],[1.22,19.46],[1.55,19.87],
  [2.18,20.18],[2.72,20.16],[2.94,20.64],[3.52,20.86],[3.96,20.64],[4.26,20.19],[4.80,20.23],
  [5.36,20.02],[5.76,19.56],[6.38,19.47],[6.48,19.02],[6.91,18.42],[7.46,18.14],[8.02,18.15],
  [8.40,18.53],[8.76,18.77],[9.09,18.61],[9.12,17.26]];
const crest = prism(crestOutline.map(([x,nap]) => [x,z(nap)]),0,.77)
  .rotate([90,0,0]).translate([0,12.49,0]);
const facadeStone = [cornice([3.25,12.450],[0,1],11.66,17.69,.13),
  pilaster([-2.10,12.456],[0,1],1.02,.18,17.34),
  pilaster([8.60,12.456],[0,1],1.03,.18,17.34),
  cornice([3.23,12.45],[0,1],2.65,8.94,.18),
  prism(rect(1.83,12.19,4.66,12.90),base,z(4.79))];
const crestReliefAt = [3.22,12.489];
facadeStone.push(hull([...ringAt(crestReliefAt,[0,1],circle([0,19.16],.78,16),-.04),
  ...ringAt(crestReliefAt,[0,1],circle([0,19.16],.78*.63,16),.08)]));

const piers = [-6.74,-2.42,2.03,6.51,11.45].map(x =>
  pilaster([x,-8.12],[0,-1],.94,.59,16.80));

const cuts = [opening([3.24,12.451],[0,1],1.83,4.71,8.56,.68,.47),
  opening([.02,12.451],[0,1],1.65,9.75,16.24,.74,.39),
  opening([3.24,12.451],[0,1],2.41,9.78,16.12,.25,.39),
  opening([6.46,12.451],[0,1],1.66,9.74,16.19,.74,.39),
  opening([.09,12.451],[0,1],1.60,5.79,8.28,.19,.38),
  opening([6.42,12.451],[0,1],1.65,5.77,8.27,.19,.38),
  opening([-7.352,-2.66],[-1,0],.93,24.84,25.86,.13,.25),
  opening([12.195,-2.66],[1,0],.93,23.90,24.97,.18,.27),
  opening([-.19,-7.10],[0,-1],.94,20.15,21.30,.060,.30),
  opening([12.93,11.98],[0,1],.97,15.31,16.63,.028,.25)];
for (const x of [-4.59,-.23,4.24,8.99]) {
  cuts.push(opening([x,-8.115],[0,-1],2.18,8.25,13.75,.93,.40));
}
for (const x of [10.35,12.57,14.61]) {
  for (const [sill,head] of [[5.16,7.39],[8.27,10.45],[11.28,13.10]]) {
    cuts.push(opening([x,12.123],[0,1],1.04,sill,head,.19,.32));
  }
}
for (const x of [-14.14,-12.15,-10.07,-8.01,-6.06]) {
  const y = x < -9.32 ? 12.49-.061*(x+15.24) : 12.136-.066*(x+9.45);
  for (const [sill,head] of [[5.78,7.31],[8.55,10.49],[11.64,13.52]]) {
    cuts.push(opening([x,y-.025],[0,1],.93,sill,head,.14,.27));
  }
}
for (let i=0;i<6;i++) {
  const a = i*Math.PI/3;
  const nx = Math.cos(a),ny = Math.sin(a);
  cuts.push(opening([turretAt[0]+.798*nx,turretAt[1]+.798*ny],[nx,ny],.69,28.26,30.42,.46,.17));
}

const church = union([hall,...gableEnds,southDormer,turret,spire,streetWing,sexton,sextonDormer,
  eastCourt,joiningRoof,eastAnnex,westStreetRoof,westCourtRoof,westBridge,lowWest,southAnnex,
  facade,crest,...facadeStone,...piers]).subtract(union(cuts)).simplify(.00006);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Evangelisch-Lutherse Kerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,14],[-13,14],[-8,14],[-4,13.8],[0,14.5],[4,14.5],[8,14.5],[12,14.5],
    [16,14.4],[19,12.1],[20,10.4],[19,8],[21,4],[12,-9.6],[7,-10.6],[6,-17],[1,-16],[-4,-15.9],
    [-8,-15.5],[-10.8,-11.6],[-11.3,-8.7],[-12.6,-6.6],[-4.15,7.86]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000002430'],
  description:'Voormalige kloosterkapel met steil zadeldak, slanke dakruiter en Lodewijk XIV-gevel aan de Hamburgerstraat.',
  realWorld:{address:'Hamburgerstraat 9-11, Utrecht',construction:'Vijftiende-eeuwse kapel; straatvleugel 1744–1745',
    streetFacadeDesigner:'Jan Cloppenburg',monumentNumber:36114,groundNapM:groundNap,
    spireRoofNapM:38.32,highestAHN5NapM:38.526},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/36114',
    'https://www.openmonumentendagutrecht.nl/openstellingen/lutherse-kerk/',
    'https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0075.php',
    'https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Utrecht)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000002430',
    'https://www.ahn.nl/ahn-viewer'],
}});
