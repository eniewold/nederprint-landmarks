// Martelaren van Gorcumkerk te Kaatsheuvel, inclusief de lage verbinding
// tot de BAG-grens bij de pastorie. De lokale as loopt van west naar oost.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'martelaren-van-gorcum-kaatsheuvel';
const origin = [129275,407594];
const angle = 1.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.30;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,35);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const navePlanes = [[0,0.983,20.075],[-0.002,-0.990,20.953]];
const nave = roofed([[-20.77,-4.55],[-3.74,-4.55],[-3.72,5.25],[-20.75,5.17]],navePlanes);
const westGable = roofed([[-21.14,-2.27],[-20.34,-3.04],[-19.82,-3.00],
  [-19.83,4.0],[-20.75,3.98],[-21.12,3.18]],[[0,1.02,20.63],[0,-1.02,21.52]]);
const southAisle = roofed([[-15.72,-8.02],[-8.26,-7.95],[-5.47,-7.24],
  [-7.95,-4.19],[-15.73,-3.87]],[[0,0.759,15.651]]);
const northAisle = roofed([[-15.58,4.41],[-7.43,4.91],[-5.47,7.77],
  [-5.62,8.52],[-8.01,8.76],[-15.60,8.76]],[[0,-0.772,16.438]]);

// De achtzijdige koepelruimte heeft vier schuine hoekvlakken rond de
// platte afdekking. Dwarse zadeldaken eindigen in twee topgevels.
const centreOutline = [[-8.47,-4.50],[-6.33,-7.75],[-4.50,-8.25],
  [3.05,-8.23],[4.30,-7.58],[6.92,-4.34],[6.92,4.31],[5.23,7.66],
  [2.28,9.08],[-4.82,9.09],[-7.47,5.66],[-8.45,4.74]];
const centre = roofed(centreOutline,[
  [0.518,0.491,22.154],[0.518,-0.502,22.688],
  [-0.503,0.516,21.501],[-0.484,-0.512,21.932],[0,0,20.81],
]);
const southCrossGable = roofed([[-4.74,-8.24],[3.23,-8.23],[3.62,-7.38],
  [-5.38,-7.37]],[[0.923,0.066,21.522],[-0.904,0.065,20.234]]);
const northCrossGable = roofed([[-4.83,8.09],[2.65,8.08],[2.22,9.08],[-4.83,9.09]],
  [[1.013,0.019,21.12],[-0.979,0.018,19.825]]);
const apses = [[-6.40,-8.04,1.59,7.17],[4.93,-7.99,1.52,7.19],
  [-6.40,8.90,1.60,7.39],[5.08,8.90,1.54,7.40]].map(([x,y,r,top])=>
  prism(circle([x,y],r,16,Math.PI/8),base,z(top)));

const choir = roofed([[2.05,-4.25],[12.78,-4.08],[13.84,-2.87],
  [16.68,-2.81],[16.66,3.19],[13.84,4.13],[13.26,4.05],[2.07,5.13]],[
  [0,0.983,20.075],[0.009,-0.996,20.905],[-0.907,-0.005,31.388],
]);
const southeastChapel = roofed([[3.54,-8.22],[7.0,-8.22],[7.0,-7.86],
  [10.95,-7.85],[10.95,-8.18],[16.66,-8.17],[16.66,-2.48],[13.74,-2.39],
  [6.25,-3.82],[3.66,-7.40]],[[0,0.767,15.73],[-0.995,0.005,26.35]]);
const northeastChapel = roofed([[3.58,7.31],[6.94,8.03],[10.73,8.0],
  [10.74,9.04],[16.66,9.04],[16.67,3.13],[6.18,3.87]],[
  [-0.001,-0.758,16.314],[-1.014,0.015,26.516],
]);
const southeastGable = rectRoof(10.80,-8.18,16.68,-5.03,
  [[1.014,-0.022,-1.448],[-0.995,0.005,26.35]]);
const northeastGable = rectRoof(10.67,5.80,16.68,9.04,
  [[0.984,0.028,-1.19],[-1.014,0.015,26.516]]);

const southLink = rectRoof(16.39,-7.96,21.59,-2.25,[[0.011,1.061,17.873],[0.006,-1.031,7.303]]);
const northLink = rectRoof(16.40,2.88,21.66,8.81,[[0.016,1.045,6.057],[0.008,-1.066,18.842]]);
const lowLink = rectRoof(16.51,-2.94,21.62,3.55,[[0.032,-0.011,7.715]]);
const linkEntry = rectRoof(18.58,-2.30,21.62,3.31,
  [[-0.635,-0.060,21.949],[0.464,0.007,-0.048]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.86*w,spring+0.52*(apex-spring)],
      [0.50*w,spring+0.86*(apex-spring)],[0,apex],
      [-0.50*w,spring+0.86*(apex-spring)],[-0.86*w,spring+0.52*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.20,0),...ring(-depth,1.45*(depth+0.20))]);
}

// Vierkante onderbouw, bakstenige overgang, achtkantige galmverdieping
// met blinde openingen en twee gelijke leien spitsen.
function tower(y, halfWidth, y0, y1) {
  const x = -18.18;
  const shaftPlan = rect(-20.78,y0,-15.58,y1);
  const corners = (r) => rect(x-r,y-r,x+r,y+r);
  const oct = (r) => circle([x,y],r,8,Math.PI/8);
  const baseTower = prism(shaftPlan,base,z(17.68));
  const shoulder = hull([...ring3(corners(halfWidth),z(16.75)),
    ...ring3(oct(2.05),z(18.52))]);
  const belfry = prism(oct(2.06),z(18.31),z(25.24));
  const trim = hull([...ring3(oct(2.03),z(24.81)),
    ...ring3(oct(2.20),z(25.11)),...ring3(oct(2.20),z(25.39))]);
  const spire = hull([...ring3(oct(2.16),z(25.28)),[x,y,z(33.10)]]);
  const niches = Array.from({length:8},(_,i)=>{
    const a=2*Math.PI*i/8;
    const n=[Math.cos(a),Math.sin(a)];
    const p=[x+n[0]*2.06*Math.cos(Math.PI/8),y+n[1]*2.06*Math.cos(Math.PI/8)];
    return niche(p,n,0.94,19.1,23.41,24.15,0.37);
  });
  return union([baseTower,shoulder,belfry,trim,spire]).subtract(union(niches));
}

const westTowers = [
  tower(-5.59,2.39,-7.99,-2.98),
  tower(6.45,2.39,3.91,8.89),
];

function turret([x,y],r) {
  const basePlan = rect(x-r,y-r,x+r,y+r);
  const drum = circle([x,y],r*1.03,8,Math.PI/8);
  return union([
    prism(basePlan,base,z(15.10)),
    hull([...ring3(basePlan,z(14.55)),...ring3(drum,z(16.49))]),
    prism(drum,z(16.38),z(18.25)),
    hull([...ring3(drum,z(18.12)),[x,y,z(21.22)]]),
  ]);
}
const crossTurrets = [[-5.06,-7.76],[3.33,-7.76],[-4.62,8.57],[2.10,8.57]]
  .map((point)=>turret(point,0.86));

function rose([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.17,r,0),...ring(-depth,r*0.84,1.45*(depth+0.17))]);
}

const windows = [
  niche([-21.14,0.46],[-1,0],3.64,4.74,7.78,9.26,0.67),
  niche([-21.14,0.46],[-1,0],2.96,10.87,14.04,15.63,0.57),
  niche([-20.77,-5.59],[-1,0],1.33,5.95,9.03,10.03,0.45),
  niche([-20.77,6.45],[-1,0],1.33,5.95,9.03,10.03,0.45),
  ...[-5.59,6.45].flatMap((y)=>[-0.65,0.65].map((dy)=>
    niche([-20.77,y+dy],[-1,0],0.92,11.06,14.15,14.85,0.36))),
  niche([-17.98,-7.99],[0,-1],1.44,4.81,7.19,8.18,0.42),
  niche([-17.98,8.89],[0,1],1.44,4.81,7.19,8.18,0.42),
  ...[-13.55,-10.51].flatMap((x)=>[
    niche([x,-8.01],[0,-1],1.45,5.69,7.24,8.12,0.39),
    niche([x,8.76],[0,1],1.45,5.69,7.24,8.12,0.39),
  ]),
  ...[-12.64,-9.41,9.32].flatMap((x)=>[
    niche([x,-4.55],[0,-1],1.60,12.95,14.37,15.29,0.40),
    niche([x,5.14],[0,1],1.60,12.95,14.37,15.29,0.40),
  ]),
  ...[[-8.23,-1], [9.07,1]].flatMap(([y,s])=>[
    niche([-1.96,y],[0,s],1.40,8.67,13.07,14.05,0.43),
    niche([0.38,y],[0,s],1.40,8.67,13.07,14.05,0.43),
    rose([-0.80,y],[0,s],15.45,0.94,0.39),
  ]),
  ...[12.34,14.90].flatMap((x)=>[
    niche([x,-8.17],[0,-1],1.04,5.34,7.28,7.98,0.36),
    niche([x,9.03],[0,1],1.04,5.34,7.28,7.98,0.36),
  ]),
  ...[-1.49,0.10,1.69].map((y)=>niche([16.67,y],[1,0],1.02,9.83,13.29,14.17,0.40)),
];

const body = union([nave,westGable,southAisle,northAisle,centre,
  southCrossGable,northCrossGable,...apses,choir,southeastChapel,northeastChapel,
  southeastGable,northeastGable,southLink,northLink,lowLink,linkEntry,
  ...westTowers,...crossTurrets]);
const model = body.subtract(union(windows));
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
    name: 'Martelaren van Gorcum (Kaatsheuvel)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-24,0],[-19,-11],[-7,-12],[6,-12],[16,-11],[16,12],[0,12]],
    replacesBuildings: ['NL.IMBAG.Pand.0809100000003835'],
    description: 'Neoromaanse kruiskoepelkerk met een dubbeltorenfront, een achtzijdige middenkap en vier halfronde absiden.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:20.53,centralRoofNapM:20.81,towerTipsNapM:33.10,bagFootprintM2:727.03},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000003835',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/524400',
      'https://parochiewillibrord.nl/hh-martelaren-van-gorcum/',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-337488.html',
      'https://commons.wikimedia.org/wiki/Category:H.H._Martelaren_van_Gorkumkerk_(Kaatsheuvel)',
    ],
  },
});
