// Adolphinekapel in Ossendrecht. Positieve X loopt langs de hoofdnok
// naar het oosten. De dwarskap en klokgevel staan aan de pleinzijde.
import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'adolphinekapel-ossendrecht';
const origin = [81389,379015];
const angle = 23.49 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 9.90;
const base = -0.35;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(20));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const northPlane = [0.001,-1.064,16.759];
const hipPlane = [-0.841,0.001,18.260];
const streetEdge = (x) => -3.67-0.0532*(x+6.95);
const west = roofed([[-6.95,-3.71],[-2.63,streetEdge(-2.63)],
  [-2.63,3.05],[-6.94,3.05]],[
  northPlane,[-0.038,1.051,17.196],
]);
const east = roofed([[-2.76,streetEdge(-2.76)],[6.56,-4.39],
  [6.56,3.05],[-2.76,3.05]],[
  northPlane,[-0.002,0.927,17.347],hipPlane,
]);

const streetGable = roofed([
  [-6.78,streetEdge(-6.78)],[1.27,streetEdge(1.27)],
  [1.32,-0.23],[-6.76,-0.23],
],[
  [0.862,-0.022,19.357],[-0.885,0.015,14.711],northPlane,
]);

// De gemetselde klokkenstoel op de dwarsgevel krijgt een volle rug.
// De opening is een ondiepe uitsparing met een schuine bovenzijde.
const clockPlan = [[-3.32,-3.90],[-2.12,-3.94],[-2.12,-2.98],[-3.32,-2.94]];
const bellWall = hull([
  ...ring3(clockPlan.map(([x,y])=>[x,y+0.12]),z(16.31)),
  ...ring3(clockPlan,z(16.95)),...ring3(clockPlan,z(18.14)),
  [-2.72,-3.92,z(18.58)],[-2.72,-2.96,z(18.58)],
]);

function opening([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,spring],[0.61*w,0.47*spring+0.53*apex],
    [0,apex],[-0.61*w,0.47*spring+0.53*apex],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.15,0),...ring(-depth,1.57*(depth+0.15))]);
}

const streetNormal = [-0.0531,-0.9986];
const facadeOpenings = [
  ...[-4.28,-1.33].map(x=>
    opening([x,streetEdge(x)],streetNormal,1.22,10.66,12.41,12.61,0.34)),
  opening([-2.72,streetEdge(-2.72)],streetNormal,0.66,14.91,15.61,15.92,0.30),
  opening([-2.72,-3.92],streetNormal,0.57,17.57,18.02,18.23,0.34),
  opening([-2.72,-2.96],[0,1],0.57,17.57,18.02,18.23,0.22),
];

// De deur en twee vensters aan de westzijde zijn in de processiefoto zichtbaar.
const westOpenings = [
  opening([-6.95,-2.42],[-1,0],1.27,9.96,12.25,12.45,0.36),
  ...[-0.36,1.53].map(y=>
    opening([-6.95,y],[-1,0],1.05,10.61,12.48,12.64,0.31)),
];

const body = union([west,east,streetGable,bellWall]);
const model = body.subtract(union([...facadeOpenings,...westOpenings]));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kapel',model]],
  catalog: {
    name: 'Adolphinekapel (Ossendrecht)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-10,-4],[-8,-6],[-8,6],[-4,6],[0,6],[4,6],[8,-6],[10,0]],
    replacesBuildings: ['NL.IMBAG.Pand.0873100000418906'],
    description: 'Herbouwde kapel van zuster Marie-Adolphine met een dwarskap en gemetselde klokkenstoel aan het Adolphineplein.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:17.10,bellGableTopNapM:18.58,bagFootprintM2:95.55},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000418906',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://www.woensdrecht.nl/kapel-heilige-zuster-marie-adolphine-ossendrecht',
      'https://zustermarieadolphine.nl/kapel?page=kapel',
      'https://www.hkk-zuidkwartier.nl/files_static/tijding/2018-2.pdf#page=15',
      'https://www.bndestem.nl/woensdrecht/processie-marie-adolphine-trok-weer-door-ossendrecht-het-geeft-me-houvast-en-troost~a2cbe857/',
    ],
  },
});
