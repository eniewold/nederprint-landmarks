// Sint-Catharinakerk in Herpt. De lokale as loopt van het straatfront
// naar het koor. De dakvlakken zijn gemeten in 3D BAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'h-catharina-herpt';
const origin = [139044,415870];
const angle = -143.13*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.65;
const base = -0.50;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,27);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const navePlanes = [[0.002,1.318,18.606],[-0.005,-1.323,13.341]];
const transeptPlanes = [[1.315,0,13.397],[-1.331,0,18.576]];
const nave = roofed([[-11.53,-6.32],[-11.23,-6.32],[-11.23,-7.2],
  [10.57,-7.14],[10.78,-5.75],[10.98,2.38],[10.67,2.98],
  [-10.80,3.13],[-11.49,2.33]],navePlanes);
const porch = roofed([[-14.67,-6.33],[-11.39,-6.33],[-11.33,1.22],
  [-14.65,1.20]],[[0.010,1.260,16.598],[0.011,-1.323,11.686]]);
const transept = roofed([[-4.73,-10.97],[8.64,-10.96],[8.64,-7.14],
  [8.52,-6.32],[8.47,6.86],[-4.75,6.87],
  [-4.76,3.12],[-4.72,-7.21]],transeptPlanes);

const apse = roofed([[9.84,-5.88],[10.57,-6.02],[12.48,-5.29],
  [14.24,-3.39],[14.24,-0.26],[11.97,1.85],[10.66,2.37],[9.85,2.68]],[
  [0,1.08,14.95],[0,-1.11,10.64],[-0.858,0.885,23.678],
  [-0.717,-1.017,18.403],[-1.192,0.006,25.474],
]);
const sacristy = roofed([[9.85,2.89],[15.01,2.98],[15.02,10.38],
  [10.02,10.38],[10.01,5.99],[9.55,5.99]],[
  [1.336,0.009,-6.628],[-1.344,-0.001,27.707],
]);
const nooks = [[-4.73,-3.36,-10.97,-7.12,-9.13],[7.38,8.64,-10.96,-7.11,-9.055],
  [-4.75,-3.33,3.08,6.87,5.04],[7.34,8.48,3.52,6.86,5.06]].map(([x0,x1,y0,y1,y])=>
  roofed(rect(x0,y0,x1,y1),[[0,1.31,8.42-1.31*y],[0,-1.31,8.42+1.31*y]]));

// De vierkante toren staat naast het straatportaal. Het tentdak heeft een
// uitlopende voet en een knik, gemeten in AHN en afgelezen van de foto's.
const [tx,ty] = [-12.55,3.05];
const towerFoot = [[-14.24,1.09],[-10.83,1.12],[-10.83,4.78],[-14.24,4.78]];
const towerUpper = [[-14.21,1.27],[-10.87,1.30],[-10.87,4.76],[-14.21,4.76]];
const tower = hull([...ring3(towerFoot,base),...ring3(towerUpper,z(18.64))]);
const brim = [[-14.39,1.11],[-10.69,1.11],[-10.69,4.94],[-14.39,4.94]];
const belfryCap = hull([...ring3(towerUpper,z(18.22)),...ring3(brim,z(18.50)),
  ...ring3(brim,z(18.77))]);
const roofShoulder = rect(tx-1.23,ty-1.27,tx+1.23,ty+1.27);
const roofThroat = rect(tx-0.60,ty-0.60,tx+0.60,ty+0.60);
const flaredSpire = hull([...ring3(brim,z(18.75)),...ring3(roofShoulder,z(20.20))]);
const lowerSpire = hull([...ring3(roofShoulder,z(20.17)),...ring3(roofThroat,z(22.94))]);
const upperSpire = hull([...ring3(roofThroat,z(22.92)),[tx,ty,z(25.40)]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.68*w,0.50*(spring+apex)],
      [0,apex],[-0.68*w,0.50*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.18,0),...ring(-depth,1.56*(depth+0.18))]);
}

const westGableWindows = [-2.98,-1.92,-0.86].map((y,i)=>
  niche([-14.65,y],[-1,0],0.90,7.36,9.43+(i===1?0.86:0),10.04+(i===1?0.86:0),0.32));
const crossWindows = [[6.86,1],[-10.96,-1]].flatMap(([y,s])=>[
  ...[-2,-1,0,1,2].map((bay)=>
    niche([2.04+1.23*bay,y],[0,s],0.90,5.95,11.50-0.60*Math.abs(bay),
      12.54-0.66*Math.abs(bay),0.38)),
  niche([1.98,y],[0,s],0.90,13.55,14.18,14.70,0.28),
]);
const sideWindows = [-9.36,-6.84].flatMap((x)=>[
  niche([x,-7.20],[0,-1],1.04,5.14,7.64,8.35,0.36),
  niche([x,3.13],[0,1],1.04,5.14,7.64,8.35,0.36),
]);
const apseWindows = [
  niche([14.24,-1.79],[1,0],1.08,4.89,6.83,7.58,0.34),
  niche([13.36,-4.36],[0.74,-0.673],1.0,4.88,6.86,7.54,0.32),
  niche([13.10,0.82],[0.68,0.733],1.0,4.89,6.87,7.54,0.32),
];
const towerOpenings = [
  niche([-14.24,3.10],[-1,0],0.65,7.93,10.29,10.81,0.27),
  niche([tx,4.78],[0,1],0.65,7.81,10.12,10.66,0.27),
  ...[-1,1].flatMap((s)=>[-0.72,0.72].flatMap((d)=>[
    niche([tx+d,ty+s*1.72],[0,s],0.98,16.92,17.92,17.92,0.35),
    niche([tx+s*1.67,ty+d],[s,0],0.98,16.92,17.92,17.92,0.35),
  ])),
];

function clock([x,y],[nx,ny]) {
  const ring = (d,r) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=r*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(15.20+r*Math.sin(a))];
  });
  return hull([...ring(-0.09,0.60),...ring(0.12,0.33)]);
}
const clocks = [[[-14.22,ty],[-1,0]],[[tx,4.77],[0,1]],[[tx,1.24],[0,-1]],
  [[-10.87,ty],[1,0]]].map(([p,n])=>clock(p,n));

const model = union([nave,porch,transept,apse,sacristy,...nooks,
  tower,belfryCap,flaredSpire,lowerSpire,upperSpire,...clocks])
  .subtract(union([
    niche([-14.65,-1.92],[-1,0],1.56,3.05,5.30,5.30,0.46),
    niche([-14.65,-4.99],[-1,0],0.70,5.11,7.39,7.98,0.27),
    niche([15.01,6.95],[1,0],1.02,4.01,5.66,6.24,0.30),
    ...westGableWindows,...crossWindows,...sideWindows,...apseWindows,...towerOpenings,
  ]));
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
    name: 'H. Catharina (Herpt)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-17,0],[-8,-11],[11,-13],[16,0],[10,13],[-10,12]],
    replacesBuildings: ['NL.IMBAG.Pand.0797100000000988'],
    description: 'Voormalige Sint-Catharinakerk met zadeldaken, veelhoekige apsis en vierkante toren naast het voorportaal.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:16.00,towerTipNapM:25.40,bagFootprintM2:427.01},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000988',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.bhic.nl/ontdekken/verhalen/de-h-catharinakerk-in-herpt',
      'https://digikrant.emdejong.nl/bouwen--wonen/monumenten-en-heusdens-erfgoed--312--kerk-heilige-catharina-van-alexandri-torenstraat-herpt-6.115.708963.9d46799e7a',
      'https://commons.wikimedia.org/wiki/File:Herpt_GM_H_Catharinakerk_4_28022024.jpg',
      'https://www.heusden.nl/nieuws/wijkbezoek-herpt-klein-dorp-grote-betrokkenheid',
    ],
  },
});
