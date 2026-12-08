import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-spiegel-zwolle';
const origin = [203226, 503380];
const angle = -8.60 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.79;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const floorTo = (plan, nap) => prism(plan, base, z(nap));
const section = (plan, nap) => ring3(plan, z(nap));

// The central foyer deck, the restaurant and the three lower exterior wings.
const foyerPlan = [[-30.83,-19.34],[-7.50,-19.78],[8.08,-19.86],[18.16,-19.63],
  [24.65,-19.67],[34.28,-19.86],[34.46,-10.608],[35.046,-10.606],
  [34.841,20.143],[27.100,20.082],[27.103,21.492],[24.700,21.493],
  [24.699,20.062],[13.93,19.914],[8.00,20.268],[-30.989,20.266]];
const southRestaurant = [[-8.27,-19.13],[-7.33,-25.467],[9.990,-25.415],[18.167,-25.413],
  [18.165,-19.25],[9.274,-19.01],[7.82,-17.60],[8.24,-19.16],[-6.3,-19.11]];
const lowEast = [[24.62,-19.14],[24.71,-23.468],[37.793,-23.474],
  [37.795,-10.608],[34.13,-10.646],[34.03,-19.61]];
const lowWater = [[-37.752,20.265],[-37.771,11.948],[-30.72,11.972],[-30.86,20.264]];
const lowSouthWest = [[-20.083,-19.246],[-20.082,-22.611],[-7.34,-22.626],
  [-7.315,-25.463],[-6.88,-25.483],[-7.69,-19.17]];

// Square fly tower with masonry returns and the narrower coping visible against the sky.
const flyTower = [[-19.014,-10.789],[-7.271,-13.966],[-5.957,-13.933],[-5.917,-12.067],
  [-1.322,-12.681],[-1.398,13.448],[-6.348,12.816],[-6.522,13.233],
  [-18.886,11.247]];
const coping = [[-18.818,-10.729],[-7.172,-13.805],[-6.106,-13.757],[-6.074,-11.912],
  [-1.507,-12.498],[-1.582,13.211],[-6.461,12.669],[-6.674,13.041],
  [-18.694,11.118]];

// Round east end of the auditorium. The top edges follow measured facets;
// the diameter and shoulder taper are continuous across the zinc roof.
const hallBottom = [[-8.26,-12.41],[-6.26,-14.79],[7.93,-17.43],[12.15,-16.71],
  [17.90,-15.08],[21.15,-12.21],[23.58,-6.27],[24.49,-1.34],[24.54,1.58],
  [23.80,6.21],[21.32,12.31],[17.71,15.08],[11.52,16.98],[-6.24,14.79],
  [-7.97,12.17]];
const hallTop = [[-6.76,-11.91],[-1.27,-12.68],[11.62,-14.30],
  [18.42,-11.47],[20.15,-8.22],[22.06,-4.32],[22.08,.51],[22.054,5.30],
  [20.323,9.12],[18.842,11.97],[15.917,13.61],[11.909,15.105],
  [-1.383,13.465],[-6.867,12.001]];
const shoulder = hallBottom.map(([x,y]) => [4+(x-4)*.956,y*.957]);
const hall = hull([...section(hallBottom, 15.92), ...section(hallBottom, 26.22),
  ...section(shoulder, 27.86), ...section(hallTop, 28.95)]);

const serviceRoofs = [
  floorTo(box(-18.203,-12.165,-19.46,-16.069),15.43),
  floorTo(box(-12.195,-4.881,-19.53,-15.994),15.34),
  floorTo([[-10.74,-19.15],[-7.57,-19.25],[-4.37,-19.37],[-1.85,-16.88],
    [-2.64,-15.972],[-6.37,-16.02],[-10.52,-17.35]],13.49),
  floorTo([[17.701,-14.26],[19.193,-15.715],[21.24,-14.409],[19.56,-12.487]],20.46),
  floorTo([[17.777,15.154],[18.716,16.382],[20.155,15.682],[20.842,13.603],[20.326,13.239]],20.49),
];

const solarBanks = [
  prism(box(-16.43,-3.17,-10.23,-4.32),z(31.45),z(31.80)),
  prism(box(-16.28,-3.14,-3.62,2.69),z(31.45),z(31.785)),
  prism(box(-16.21,-3.05,3.39,9.74),z(31.45),z(31.775)),
  prism(box(0.42,19.48,-4.91,-.76),z(28.89),z(29.20)),
  prism(box(0.53,19.61,-.04,3.98),z(28.89),z(29.19)),
  prism(box(1.16,16.41,4.71,9.09),z(28.89),z(29.18)),
];

// Broad recessed glazing bays. The recesses are open along the façade and
// their upper reveals rise sufficiently toward the outer face for printing.
function reveal([x,y], [nx,ny], width, bottom, top, depth) {
  const edge = (d, head) => [-width/2,width/2].flatMap(t =>
    [bottom,head].map(nap => [x+d*nx+t*ny,y+d*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,top),...edge(.55,top+depth+.75)]);
}
const cuts = [];
for (const x of [-27.62,-22.78,-17.84,-12.95,-8.07,-3.18,1.71,6.59,11.46,
  16.35,21.24,29.24,32.49]) {
  const y = x < 8 ? 20.265 : 20.02;
  cuts.push(reveal([x,y],[0,1],x>24 ? 2.51 : 3.78,4.37,12.92,.48));
}
for (const x of [-3.88,1.06,5.99,10.94,15.28]) {
  const y = -25.454+(x+3.88)*.0029;
  cuts.push(reveal([x,y],[0,-1],x>14 ? 3.09 : 3.83,3.55,9.14,.47));
}
for (const y of [-7.53,-2.61,2.35,7.27,12.21,17.1]) {
  const x = 35.044-(y+10.606)*.00668;
  cuts.push(reveal([x,y],[1,0],3.72,4.18,12.59,.48));
}
for (const y of [-21.07,-16.36,-12.88]) {
  cuts.push(reveal([37.793,y],[1,0],y > -14 ? 2.28 : 3.68,3.54,9.02,.428));
}
for (const y of [-16.46,-11.35,-6.26,-1.16,3.98,9.12]) {
  const x = -30.83-(y+19.34)*.00402;
  cuts.push(reveal([x,y],[-1,0],4.08,8.77,12.46,.44));
  cuts.push(reveal([x,y+.77],[-1,0],1.29,3.69,5.87,.37));
}
cuts.push(reveal([-37.753,15.95],[-1,0],3.501,4.38,8.94,.39));

const building = union([
  floorTo(foyerPlan,16.52),floorTo(southRestaurant,12.64),floorTo(lowEast,12.53),
  floorTo(lowWater,12.56),floorTo(lowSouthWest,11.92),hall,
  prism(flyTower,z(15.71),z(31.50)),prism(coping,z(31.47),z(31.64)),
  ...serviceRoofs,...solarBanks,
]).subtract(union(cuts)).simplify(.00038);

const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0
  || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Theater De Spiegel (Zwolle)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-29,-25],[-24,-25],[-22,-29],[-16,-28],[-10,-29],[-6,-28],
    [0,-28],[6,-29],[12,-29],[18,-29],[23,-26],[29,-26],[37,-26],[39,-13],[39,-2],[-39,12]],
  replacesBuildings:['NL.IMBAG.Pand.0193100000044011'],
  description:'Het Zwolse theater op het Noordereiland, met een zinken afgeronde zaalkap, gemetselde toneeltoren en glazen foyer aan de stadsgracht.',
  realWorld:{address:'Spinhuisplein 14 en 14A, Zwolle',openedYear:2006,
    architects:'Greiner Van Goor Huijten Architecten',bagFootprintM2:2938.57,
    groundNapM:groundNap,highestModelPointNapM:31.80},
  sources:['https://www.ggharchitecten.nl/portfolio/theater-de-spiegel-zwolle/',
    'https://architectenweb.nl/projecten/project.aspx?id=6197',
    'https://www.theaterkrant.nl/tm-artikel/grote-puzzel-interview-martien-goor/',
    'https://www.pi-online.nl/de-spiegel-straalt-als-nooit-tevoren/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000044011',
    'https://www.ahn.nl/dataroom'],
}});
