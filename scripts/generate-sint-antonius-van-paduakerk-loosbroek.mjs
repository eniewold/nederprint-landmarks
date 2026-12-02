// Sint-Antonius van Paduakerk in Loosbroek. Positieve X loopt van
// de westelijke aanbouwen naar het koor. De dakvlakken zijn in NAP.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-antonius-van-paduakerk-loosbroek';
const origin = [163425,410110];
const angle = -23.56 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.40;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(30));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const nave = roofed([[-9.68,-5.95],[3.36,-6.02],[3.39,-5.60],
  [11.77,-5.71],[11.81,5.19],[6.38,5.22],[3.70,7.37],[-9.67,7.34]],
  [[0.001,0.982,21.279],[0.002,-0.972,23.111]]);
const rear = roofed([[-13.65,4.90],[-13.27,-3.04],[-9.51,-3.04],[-9.55,4.91]],
  [[0.008,-0.954,20.728],[-0.001,0.987,18.888],[0.958,-0.007,31.11]]);
const rearNorth = rectRoof(-13.65,4.67,-8.70,8.54,
  [[0.607,0.007,19.344],[-0.606,0.003,5.734]]);
const rearSouth = roofed([[-13.32,-3.16],[-13.08,-7.41],[-8.26,-7.46],
  [-8.11,-5.98],[-9.43,-5.44],[-9.48,-3.11]],
  [[0.578,-0.002,19.045],[-0.600,-0.002,5.829]]);
const southPassage = roofed([[-8.32,-7.46],[0.16,-7.54],[0.02,-6.10],
  [3.44,-6.13],[3.50,-5.47],[-8.23,-5.76]],
  [[0.003,-0.522,7.597]]);

const northGable = roofed([[3.47,5.10],[8.49,4.87],[8.20,8.68],
  [3.69,8.67],[3.69,7.36],[3.44,7.36]],
  [[0.674,0.020,14.00],[-0.622,0.028,21.803]]);
const southGable = roofed([[3.38,-5.43],[4.10,-6.34],[9.26,-6.30],[9.42,-5.35],
  [6.82,-3.53],[4.46,-4.21]],
  [[0.729,-0.027,13.726],[-0.680,-0.028,22.263]]);
const sacristy = roofed([[3.92,-10.88],[4.44,-10.89],[4.44,-10.06],[11.73,-10.05],
  [11.73,-5.74],[4.17,-5.63]],
  [[-0.001,0.978,21.216],[-0.934,-0.013,22.275],
    [1.015,-0.013,7.56],[0.017,-0.970,5.805],[0,0,13.55]]);

const apseOutline = [[11.14,-2.80],[13.21,-2.79],[14.57,-2.21],
  [15.63,-1.15],[16.18,0.18],[16.18,1.65],[15.60,3.02],[14.56,4.06],
  [13.21,4.65],[11.16,4.61]];
const apse = roofed(apseOutline,[
  [-0.701,-0.692,29.019],[-0.845,0.569,29.679],[-0.034,-1.034,21.345],
  [-0.085,1.016,19.965],[-0.887,0,31.00],
]);

// Vier gemetselde fronten kruisen de voet van de achtkante naaldspits.
const [tx,ty] = [9.87,6.76];
const towerFoot = [[7.52,4.85],[11.81,4.85],[11.81,9.00],[8.02,9.01],
  [8.02,8.68],[7.25,8.68],[7.28,5.83]];
const towerTop = rect(7.81,4.76,11.81,9.00);
const tower = hull([...ring3(towerFoot,base),...ring3(towerTop,z(22.18))]);
const spireFoot = circle([tx,ty+0.12],2.08,8,Math.PI/8);
const spire = hull([...ring3(spireFoot,z(22.14)),[tx,ty,z(35.87)]]);
const northTowerGable = rectRoof(7.81,7.83,11.81,9.00,
  [[1.66,0,9.15],[-1.668,0,41.80]]);
const southTowerGable = rectRoof(7.81,4.76,11.81,5.97,
  [[1.66,0,9.18],[-1.668,0,41.87]]);
const eastTowerGable = rectRoof(10.73,4.76,11.81,9.00,
  [[0,1.62,14.43],[0,-1.62,36.73]]);
const westTowerGable = rectRoof(7.81,4.76,9.05,9.00,
  [[0,1.62,14.43],[0,-1.62,36.73]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const rise = apex-spring;
  const shape = [[-w,sill],[w,sill],[w,spring],[0.866*w,spring+0.50*rise],
    [0.50*w,spring+0.866*rise],[0,apex],[-0.50*w,spring+0.866*rise],
    [-0.866*w,spring+0.50*rise],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.26,0),...ring(-depth,1.52*(depth+0.26))]);
}

function oculus([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.18,r,0),...ring(-depth,r*0.86,1.53*(depth+0.18))]);
}

const towerFaces = [[[tx,9.00],[0,1]],[[tx,4.76],[0,-1]],
  [[11.81,6.88],[1,0]],[[7.81,6.88],[-1,0]]];
const towerOpenings = towerFaces.flatMap(([p,n])=>[
  niche(p,n,1.46,18.23,21.24,22.22,0.43),
  oculus(p,n,23.55,0.67,0.28),
]);
const towerSlits = [
  niche([tx,9.00],[0,1],0.90,10.05,16.76,17.04,0.25),
  niche([11.81,6.88],[1,0],0.90,10.23,16.86,17.16,0.25),
];

const sideWindows = [-6.19,-2.59,1.02].flatMap(x=>[
  oculus([x,7.35],[0,1],14.58,0.71,0.36),
  oculus([x,-5.95],[0,-1],14.53,0.69,0.35),
  ...[-0.64,0.64].flatMap(dx=>[
    niche([x+dx,7.35],[0,1],0.92,9.46,11.97,12.67,0.39),
    niche([x+dx,-5.95],[0,-1],0.92,11.58,12.68,13.35,0.32),
  ]),
]);

const apseWindows = apseOutline.slice(1,8).map(([x0,y0],i)=>{
  const [x1,y1] = apseOutline[i+2];
  const length = Math.hypot(x1-x0,y1-y0);
  const mid = [(x0+x1)/2,(y0+y1)/2];
  return niche(mid,[(y1-y0)/length,-(x1-x0)/length],0.98,10.99,14.35,15.10,0.36);
});
const otherWindows = [
  niche([6.02,8.67],[0,1],2.08,10.35,14.65,15.68,0.51),
  niche([6.02,8.67],[0,1],1.28,7.46,9.11,9.61,0.38),
  niche([5.96,-6.30],[0,-1],1.82,13.72,15.40,16.24,0.37),
  niche([11.72,-7.83],[1,0],1.02,8.38,9.89,10.45,0.35),
  niche([9.70,-10.05],[0,-1],1.07,8.52,9.84,10.35,0.35),
];

const body = union([nave,rear,rearNorth,rearSouth,southPassage,northGable,southGable,sacristy,
  apse,tower,spire,northTowerGable,southTowerGable,eastTowerGable,westTowerGable]);
const model = body.subtract(union([
  ...towerOpenings,...towerSlits,...sideWindows,...apseWindows,...otherWindows,
]));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Antonius van Paduakerk (Loosbroek)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-15,-12],[7,-13],[18,-8],[20,2],[14,10],[0,11]],
    replacesBuildings: ['NL.IMBAG.Pand.1721100000006734'],
    description: 'Neoromaanse zaalkerk van Jos Margry met rond koor en achtkantige spits tussen vier topgevels.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:22.22,choirRidgeNapM:19.90,towerTipNapM:35.87,bagFootprintM2:431.93},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000006734',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://api1.ibabs.eu/publicdownload.aspx?id=a102737c-ab90-46a6-976f-859664572364&site=bernheze',
      'https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-antonius-van-paduakerk-11/',
      'https://www.bhic.nl/ontdekken/verhalen/de-antoniuskerk-in-loosbroek',
      'https://commons.wikimedia.org/wiki/File:Loosbroek,_kerk_foto3_2010-04-10_14.36.JPG',
      'https://www.bd.nl/bernheze/rommel-en-antiekmarkt-in-loosbroek-om-onderhoud-kerk-te-kunnen-betalen~a5bdad6f/',
      'https://parochieheiligeaugustinus.nl/locaties/loosbroek/',
    ],
  },
});
