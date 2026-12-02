// Sint-Lambertuskerk Haarsteeg. Het lokale stelsel loopt van straatfront
// naar koor. De dakvlakken zijn gemeten in 3D BAG en gecontroleerd met AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-lambertuskerk-haarsteeg';
const origin = [141985,413555];
const angle = 103.08*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.65;
const base = -0.70;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,32);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const navePlanes = [[0.008,1.347,22.44],[-0.010,-1.347,25.657]];
const choirPlanes = [[-0.001,1.351,22.615],[-0.005,-1.339,25.491]];
const crossPlanes = [[1.368,-0.020,12.53],[-1.331,0.015,35.18]];

const nave = roofed([[-20.09,-3.18],[4.18,-3.22],[9.18,-3.11],
  [9.18,5.50],[-20.11,5.49]],navePlanes);
const westAisle = roofed([[-19.93,5.32],[4.07,5.30],[4.03,10.02],
  [-15.76,10.01],[-19.93,9.85]],[[-0.006,-0.592,16.67]]);
const eastAisle = roofed([[-20.02,-8.02],[3.83,-8.25],[4.07,-3.04],
  [-19.99,-2.98]],[[0.006,0.585,15.233]]);

const transept = roofed([[3.68,-8.20],[6.57,-8.52],[6.55,-8.89],
  [9.67,-8.90],[9.61,-8.18],[12.52,-8.24],[12.88,-4.24],
  [12.93,9.80],[9.54,9.81],[9.54,10.01],[3.73,10.02]],crossPlanes);
// De tuitgevels lopen door tot boven de leien buiten het dakvlak.
const westCrossGable = rectRoof(3.69,9.74,13.01,10.10,
  [[1.41,0,12.65],[-1.37,0,35.51]]);
const eastCrossGable = rectRoof(4.01,-8.91,12.38,-8.06,
  [[1.41,0,12.65],[-1.37,0,35.51]]);
const frontGable = roofed([[-20.31,-3.20],[-19.92,-3.20],
  [-19.92,5.48],[-20.31,5.48]],[[0,1.38,22.68],[0,-1.38,25.93]]);
const porch = roofed([[-22.78,-0.68],[-19.97,-0.79],[-19.91,3.32],[-22.63,3.41]],
  [[-0.176,1.197,3.875],[-0.212,-1.154,6.208]]);

const choir = roofed([[11.98,-3.30],[21.96,-3.52],[24.74,-0.99],
  [24.69,2.50],[22.55,5.21],[22.22,5.34],[11.96,5.47]],[
  ...choirPlanes,[-1.198,1.186,48.638],[-1.539,-1.102,58.66],
  [-1.952,0.313,66.008],
]);

const coffeeRoom = roofed([[12.31,-4.20],[12.51,-13.59],[21.96,-13.61],
  [21.96,-3.49],[21.58,-3.24],[13.74,-3.22]],[
  [-0.002,0.820,20.47],[0.839,-0.026,-1.593],[-0.888,-0.002,29.095],
  [-0.019,-0.908,6.022],
]);
const coffeeLink = roofed([[12.13,-8.22],[12.93,-8.32],[14.20,-5.27],
  [22.17,-4.58],[22.12,-3.27],[12.45,-3.13]],[
  [-0.011,0.371,11.718],[-0.405,-0.025,15.525],
]);
const vestry = roofed([[12.68,5.10],[22.52,5.09],[22.77,6.20],
  [23.38,6.19],[23.27,8.85],[21.97,8.85],[21.97,9.82],
  [12.66,9.82]],[[-0.004,-0.444,11.062],[-0.728,0.021,22.34]]);
const westConfessional = rectRoof(6.48,9.88,9.55,11.32,[[0,-0.30,11.85]]);
const eastConfessional = roofed([[8.44,-8.90],[9.67,-8.91],[9.66,-10.29],
  [12.52,-10.30],[12.48,-7.98],[8.49,-7.95]],[[-0.066,0.623,12.116]]);

function buttress([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-0.23,base],[reach,base],[reach,z(knee)],[-0.2,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map((s)=>
    [x+nx*offset-ny*s,y+ny*offset+nx*s,h])));
}
const piers = [
  ...[-16.11,-11.39,-6.53,-1.72,2.99].flatMap((x)=>[
    buttress([x,9.99],[0,1],0.90,0.50,9.09,12.14),
    buttress([x,-8.03-(x+20)*0.20/24],[0,-1],0.90,0.48,9.10,12.10),
  ]),
  ...[-7.03,-2.87,5.49,9.00].map((y)=>
    buttress([-20.06,y],[-1,0],0.91,0.84,10.40,16.80)),
  buttress([-20.26,-3.14],[-1,0],0.92,0.69,14.20,18.42),
  buttress([-20.26,5.40],[-1,0],0.92,0.69,14.20,18.42),
  buttress([4.18,9.98],[0,1],0.91,0.47,13.9,18.2),
  buttress([12.86,9.80],[0,1],0.91,0.44,14.1,18.1),
  buttress([4.36,-8.86],[0,-1],0.91,0.49,13.9,18.15),
  buttress([12.14,-8.86],[0,-1],0.91,0.46,13.9,18.1),
  buttress([24.62,-0.97],[0.8,-0.6],0.91,0.48,15.4,18.2),
  buttress([24.61,2.48],[0.79,0.61],0.91,0.49,15.4,18.2),
];

function recess([x,y],[nx,ny],shape,depth) {
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.20,0),...ring(-depth,1.56*(depth+0.20))]);
}
function niche(at, normal, width, sill, spring, tip, depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,spring],[0.68*w,0.49*spring+0.51*tip],
    [0,tip],[-0.68*w,0.49*spring+0.51*tip],[-w,spring]];
  return recess(at,normal,shape,depth);
}
function rose([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.17,r,0),...ring(-depth,r*0.83,1.35*(depth+0.17))]);
}

const windows = [
  niche([-22.70,1.37],[-1,0],1.61,3.48,6.32,7.37,0.44),
  niche([-20.30,1.32],[-1,0],3.08,9.39,15.85,18.47,0.51),
  rose([-20.30,1.32],[-1,0],20.78,1.12,0.43),
  ...[-5.50,7.13].map((y)=>niche([-19.98,y],[-1,0],1.48,5.14,8.98,10.51,0.38)),
  ...[-18.02,-13.83,-8.97,-4.10,0.67].flatMap((x)=>[
    niche([x,-8.03-(x+20)*0.20/24],[0,-1],1.62,4.92,8.90,10.46,0.44),
    niche([x,9.96],[0,1],1.62,4.92,8.90,10.46,0.44),
    niche([x,-3.19],[0,-1],1.45,13.66,16.64,17.90,0.37),
    niche([x,5.49],[0,1],1.45,13.66,16.64,17.90,0.37),
  ]),
  ...[[-8.90,-1],[10.09,1]].flatMap(([y,s])=>[
    niche([6.52,y],[0,s],1.54,9.60,14.10,15.66,0.40),
    niche([10.37,y],[0,s],1.54,9.60,14.10,15.66,0.40),
    rose([8.44,y],[0,s],17.89,1.12,0.42),
    niche([8.44,y],[0,s],1.00,20.71,21.65,22.39,0.29),
  ]),
  niche([24.71,0.74],[1,0],1.85,6.75,14.35,16.28,0.44),
  niche([23.55,-2.05],[0.69,-0.72],1.64,7.12,14.2,15.82,0.43),
  niche([23.66,3.66],[0.79,0.62],1.64,7.12,14.2,15.82,0.43),
  ...[15.28,18.53].flatMap((x)=>[
    niche([x,-3.38],[0,-1],1.72,10.38,15.16,16.65,0.42),
    niche([x,5.38],[0,1],1.72,10.38,15.16,16.65,0.42),
  ]),
];

const dormers = [-11.81,-2.44].flatMap((x)=>[
  rectRoof(x-0.68,-1.72,x+0.68,-0.22,[[1.31,0,21.95-1.31*x],[-1.31,0,21.95+1.31*x]]),
  rectRoof(x-0.68,2.70,x+0.68,4.10,[[1.31,0,21.95-1.31*x],[-1.31,0,21.95+1.31*x]]),
]);

// Houten vierkante dakruiter met blinde openingen en ingesnoerde spits.
const [tx,ty] = [8.52,1.15];
const centered = (r) => rect(tx-r,ty-r,tx+r,ty+r);
const shaft = prism(centered(0.79),z(22.40),z(28.52));
const verge = hull([...ring3(centered(0.77),z(27.93)),
  ...ring3(centered(0.94),z(28.19)),...ring3(centered(0.94),z(28.54))]);
const spireShoulder = centered(0.47);
const lowerSpire = hull([...ring3(centered(0.94),z(28.49)),
  ...ring3(spireShoulder,z(29.72))]);
const upperSpire = hull([...ring3(spireShoulder,z(29.68)),[tx,ty,z(31.47)]]);
const bellOpenings = [[-1,0],[1,0],[0,-1],[0,1]].map(([nx,ny])=>
  niche([tx+0.79*nx,ty+0.79*ny],[nx,ny],0.72,25.04,26.24,26.57,0.26));

const model = union([nave,westAisle,eastAisle,transept,westCrossGable,eastCrossGable,
  frontGable,porch,choir,coffeeRoom,coffeeLink,vestry,westConfessional,eastConfessional,
  ...piers,...dormers,shaft,verge,lowerSpire,upperSpire])
  .subtract(union([...windows,...bellOpenings]));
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
    name: 'Sint-Lambertuskerk (Haarsteeg)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-26,0],[-10,-12],[5,-13],[26,0],[16,14],[-10,12]],
    replacesBuildings: ['NL.IMBAG.Pand.0797100000027650'],
    description: 'Neogotische driebeukige kruiskerk met dakruiter, transept, voorportaal en meerhoekige koorsluiting.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:24.06,turretTipNapM:31.47,bagFootprintM2:840.43},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000027650',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-lambertuskerk-27/',
      'https://heusden.nieuws.nl/nieuws/monumenten-in-heusden-de-h-lambertuskerk-van-haarsteeg',
      'https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Haarsteeg)',
    ],
  },
});
