import { Manifold, box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'theresia-van-het-kindje-jezuskerk-maarn';
const origin = [152997, 453208];
const angle = -10.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 9.623;
const base = -0.75;
const z = nap => nap - groundNap;

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, floor, z(35)));
}
function taper(from, to, start, end) {
  return hull([...ring3(from,z(start)), ...ring3(to,z(end))]);
}
function arch(x,y,along,inside,width,bottom,top,depth=0.37) {
  const r = width / 2;
  const outline = [[-r,bottom],[r,bottom],[r,top-1.24*r],[0.59*r,top-0.74*r],
    [0,top],[-0.59*r,top-0.74*r],[-r,top-1.24*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-0.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0], y+lateral*along[1]+d*inside[1], z(nap)])));
}

const nave = roofed([[-14.035,-1.23],[-12.44,-1.24],[-12.44,-2.36],[11.18,-2.24],
  [11.22,8.87],[-14.04,8.85]], [[-.001,1.356,16.902],[.003,-1.367,27.234]]);
const churchLink = roofed([
  [-14.0,-4.88],[1.08,-4.88],[1.03,-6.46],[7.27,-6.51],[7.3,-2.2],[11.19,-2.22],
  [11.20,-1.2],[-12.46,-1.22],[-12.46,-4.81],[-14.0,-4.77],
], [[.001,.019,12.503]]);
const vestry = roofed([[1.18,8.84],[11.17,8.80],[11.15,3.88],[14.22,3.89],[14.30,12.27],[1.32,12.11]],
  [[-.002,.002,12.543]]);
const parishHall = roofed([[-1.91,15.67],[-1.28,13.69],[.35,12.47],[1.33,12.09],[1.31,11.86],
  [12.4,11.86],[12.31,15.25],[2.58,18.74],[.46,18.76],[-1.22,17.60]],
  [[.008,.015,12.897]]);
const hallForecourtAnnex = prism(rect(12.12,11.94,14.29,12.26),base,z(12.60));

const rectory = roofed([[-13.99,-4.80],[-3.21,-4.86],[-3.25,-10.41],[-3.31,-15.31],
  [-13.94,-15.34],[-13.94,-14.45],[-14.64,-13.78],[-14.65,-12.36],[-13.98,-11.37]],
  [[0,.651,26.407],[-.635,-.001,14.315],[.003,-.642,13.297],[.641,.002,25.381]]);
const gardenAnnex = prism(rect(-13.92,-19.57,-6.97,-15.18),base,z(13.01));
const eastAnnex = prism([[-5.65,-15.33],[-.03,-15.35],[.01,-10.44],[-5.65,-10.43]],base,z(12.99));
const rectoryDormer = roofed(rect(-12.4,-12.84,-10.28,-8.71), [
  [.78,0,27.0],[0,.84,25.5],[0,-.62,10.96],
], z(16.8));

const cx = -12.43;
const cy = 3.79;
const turretFoot = rect(cx-1.24,cy-1.09,cx+1.24,cy+1.09);
const turretShaft = rect(cx-1.02,cy-.92,cx+1.02,cy+.92);
const lantern = rect(cx-.94,cy-.85,cx+.94,cy+.85);
const spire = dome([cx,cy],[
  [.83,z(26.63)],[.79,z(27.27)],[.66,z(27.94)],[.35,z(28.60)],[0,z(29.08)],
],12);
const turret = union([
  taper(turretFoot,turretShaft,19.5,23.98),
  prism(turretShaft,z(23.95),z(26.03)),
  taper(turretShaft,lantern,25.99,26.29),
  prism(lantern,z(26.26),z(26.76)),
  spire,
]);

const buttresses = [];
for (const [x,edge] of [[-11.31,9.69],[-7.10,9.59],[-3.01,9.73]]) {
  const footprint = rect(x-.49,8.53,x+.49,edge);
  const top = rect(x-.45,8.53,x+.45,8.95);
  buttresses.push(hull([...ring3(footprint,base),...ring3(footprint,z(13.10)),...ring3(top,z(14.03))]));
}

const cuts = [
  arch(-14.04,3.78,[0,1],[1,0],2.20,9.86,13.68,.54),
  arch(-14.04,3.78,[0,1],[1,0],1.27,14.12,17.84,.44),
  arch(-14.04,2.25,[0,1],[1,0],.99,14.13,16.94,.39),
  arch(-14.04,5.30,[0,1],[1,0],.99,14.13,16.94,.39),
  arch(-14.04,.34,[0,1],[1,0],1.05,10.34,12.75),
  arch(-14.04,7.27,[0,1],[1,0],1.05,10.34,12.75),
  arch(-14.65,-13.07,[0,1],[1,0],1.41,9.89,12.65,.42),
  arch(-14.0,-6.93,[0,1],[1,0],1.25,9.9,12.0),
  arch(cx-1.019,cy,[0,1],[1,0],.99,24.49,26.16,.41),
  arch(cx+1.019,cy,[0,1],[-1,0],.99,24.49,26.16,.41),
  arch(cx,cy-.919,[1,0],[0,1],.98,24.49,26.16,.38),
  arch(cx,cy+.919,[1,0],[0,-1],.98,24.49,26.16,.38),
];
for (const x of [-12.86,-9.20,-5.24,-1.12,3.02,7.08,9.72]) {
  if (x < 1.24) cuts.push(arch(x,8.85,[1,0],[0,-1],1.27,11.65,14.30,.38));
  if (x > -11.9) cuts.push(arch(x,-2.31,[1,0],[0,1],1.18,12.72,14.68,.34));
}
for (const y of [-7.56,-10.16,-14.96]) {
  cuts.push(arch(-13.99,y,[0,1],[1,0],1.29,10.57,12.59,.34));
}
const steps = box(-14.75,2.45,base,-13.96,5.10,z(9.81));

const detailedChurch = union([nave,churchLink,vestry,parishHall,hallForecourtAnnex,rectory,gardenAnnex,eastAnnex,
  rectoryDormer,turret,steps,...buttresses]).subtract(union(cuts));
// Controleer de afgeronde geometrie die GLB en STL werkelijk bevatten.
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
console.log('Overhang',JSON.stringify(unsupported));
console.log('Samenhang',JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()])));
if (church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error('Verwacht één gesloten steunvrij kerkvolume');
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Theresia van het Kindje Jezuskerk (Maarn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.3,-19.7],[-16.4,-15.0],[-16.4,-10.4],[-16.3,-5.2],[-16.4,-.23],[-16.3,4.2],
    [-16.41,8.3],[-13.42,10.66],[-9.12,10.38],[-5.87,10.41],[-1.67,10.85],[-3.38,14.79],[-2.91,18.46],
    [.7,20.23],[4.09,19.18],[8.65,17.65],[13.31,16.6],[15.27,13.16],[15.79,9.1],[15.8,4.7],
    [13.20,2.50],[13.19,-2.42],[10.49,-4.09],[7.67,-7.95],[3.91,-8.06],[-1.9,-8.86],
    [1.71,-11.91],[1.72,-15.08],[-2.53,-16.49],[-5.27,-18.54],[-8.75,-21.03],[-13.51,-21.11]],
  printVerification:{watertight:true,triangles:church.numTri(),supportRequired:false},
  replacesBuildings:['NL.IMBAG.Pand.1581100000029291'],
  description:'Zaalkerk met steil zadeldak, ronde dakruiter en aangebouwde pastorie met schilddak en lage parochieaanbouwen.',
  realWorld:{address:'Amersfoortseweg 48-50, Maarn',construction:'Kerk 1926, pastorie 1927',
    architect:'H. Kroes',bagFootprintM2:629.76,groundNapM:groundNap,naveRidgeNapM:22.06,
    highestAHN5NapM:28.899,roofTurretTopNapM:29.08},
  sources:['https://wp.mmnatuurlijk.nl/nieuws/thema-cultuurhistorische-commissie/rooms-katholieke-kerk-h-theresia-en-pastorie/',
    'https://rk-familie.nl/geloofgemeenschap/st-theresiakerk/',
    'https://commons.wikimedia.org/wiki/Category:Sint_Theresiakerk_(Maarn)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000029291',
    'https://www.ahn.nl/ahn-viewer'],
}});
