// Johannes de Doperkerk in Lage Zwaluwe. Positieve X loopt van het koor
// naar de westtoren. Dakvlakken in lokale meters en NAP komen uit 3D BAG en AHN.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johannes-de-doperkerk-lage-zwaluwe';
const origin = [108163,413132];
const angle = -173.11 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.55;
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
const choir = roofed([[-12.03,-4.10],[-11.12,-4.10],[-11.12,-4.89],
  [-0.69,-4.93],[-0.69,4.87],[-11.39,4.60],[-11.39,3.35],[-12.03,3.35]],
  [[-0.005,0.854,14.897],[-0.010,-0.848,14.288]]);
const nave = rectRoof(-1.35,-5.66,17.35,5.25,
  [[0.004,0.864,13.651],[-0.002,-0.868,13.06]]);
const transept = roofed([[-8.97,-16.19],[2.85,-16.18],[2.84,-11.90],
  [3.12,11.71],[3.13,15.44],[-8.97,15.49]],
  [[0.854,0,15.642],[-0.853,0.001,10.839]]);

const southCrossGable = rectRoof(5.77,4.70,12.13,8.94,
  [[0.83,0.041,1.921],[-0.925,0.026,19.151]]);
const northCrossGable = rectRoof(5.77,-9.74,11.95,-4.72,
  [[0.844,-0.028,1.987],[-0.857,-0.019,18.523]]);
const southLink = rectRoof(2.98,4.70,7.62,11.71,[[0.017,-0.538,10.395]]);
const northLink = rectRoof(2.74,-12.32,7.46,-5.10,[[0.006,0.520,10.7]]);
const southAisle = rectRoof(11.62,4.66,21.18,7.92,[[0,-0.697,11.336]]);
const northAisle = rectRoof(11.62,-8.74,21.04,-4.31,[[0.008,0.635,11.237]]);

const sacristyCenter = rectRoof(-15.20,-4.42,-11.0,3.76,[[0.70,-0.004,16.637]]);
const sacristyRear = roofed([[-21.66,-3.88],[-14.93,-4.03],[-14.93,3.55],[-21.58,3.07]],
  [[0.037,-0.003,5.412]]);
const northSacristy = roofed([[-21.06,-6.20],[-20.87,-11.44],[-16.68,-11.44],
  [-16.68,-8.51],[-10.19,-8.51],[-10.19,-3.72],[-20.88,-3.80],[-21.66,-3.78]],
  [[-0.004,-0.788,1.85],[0.002,0.649,10.674]]);
const southSacristy = roofed([[-21.60,2.77],[-10.29,3.14],[-10.29,8],
  [-16.78,8.02],[-16.79,9.22],[-21.54,9.19]],
  [[-0.016,-0.693,10.329],[0.002,0.839,2.199]]);
const southSacristyLink = rectRoof(-10.38,4.52,-8.82,11.78,[[0.506,-0.005,9.716]]);
const northSacristyLink = rectRoof(-10.26,-12.17,-8.82,-4.61,[[0.506,0.005,9.716]]);

const stairTower = roofed([[19.30,-5.35],[21.03,-6.10],[21.59,-6.14],
  [22.38,-5.72],[22.72,-5.02],[22.70,-4.33],[20.82,-3.96]],
  [[0.409,0.353,8.589]]);

// De tuiten hebben gemetselde schouders en een afgedekte top.
function finial(x,y,width,depth,foot,top) {
  const shape = rect(x-width/2,y-depth/2,x+width/2,y+depth/2);
  return union([
    prism(shape,z(foot),z(top-0.32)),
    hull([...ring3(shape,z(top-0.39)),
      [x-width/2,y,z(top)],[x+width/2,y,z(top)]]),
  ]);
}
const finials = [
  finial(-2.81,14.91,1.73,0.94,12.07,14.56),
  finial(-2.79,-15.63,1.68,0.95,12.08,14.49),
  finial(9.73,8.55,1.10,0.78,9.76,11.67),
  finial(9.71,-9.34,1.00,0.75,9.58,11.53),
  finial(-11.38,-0.33,1.08,0.96,12.38,15.31),
];

function buttress(x,y,direction) {
  const start = y-direction*0.18;
  const foot = y+direction*0.86;
  const shoulder = y+direction*0.66;
  const top = y+direction*0.34;
  const plan = (w,b) => rect(x-w/2,Math.min(start,b),x+w/2,Math.max(start,b));
  return union([
    prism(plan(1.02,foot),base,z(2.4)),
    hull([...ring3(plan(1.02,foot),z(2.37)),...ring3(plan(0.92,shoulder),z(2.77))]),
    prism(plan(0.92,shoulder),z(2.72),z(6.43)),
    hull([...ring3(plan(0.92,shoulder),z(6.36)),...ring3(plan(0.68,top),z(6.93))]),
  ]);
}
const buttresses = [[15.46,1],[-16.18,-1]].flatMap(([y,s])=>
  [-4.98,0.01].map(x=>buttress(x,y,s)));

const [tx,ty] = [20.40,-0.39];
const towerFoot = [[16.46,-4.55],[24.30,-4.46],[24.33,3.56],[16.46,3.56]];
const towerUpper = [[16.57,-4.31],[24.18,-4.31],[24.18,3.44],[16.57,3.44]];
const tower = hull([...ring3(towerFoot,base),...ring3(towerUpper,z(22.15))]);
const brim = rect(16.34,-4.55,24.38,3.66);
const bands = [[9.54,0.14],[13.93,0.18],[17.71,0.18],[22.05,0.23]].map(([h,d])=>{
  const edge = rect(16.50-d,-4.42-d,24.27+d,3.49+d);
  const inset = rect(16.72,-4.20,24.04,3.29);
  return hull([...ring3(inset,z(h-0.53)),...ring3(edge,z(h-0.03)),...ring3(edge,z(h+0.12))]);
});
const shoulder = rect(tx-1.91,ty-1.91,tx+1.91,ty+1.91);
const throat = rect(tx-0.43,ty-0.43,tx+0.43,ty+0.43);
const bulbFoot = circle([tx,ty],0.46,12);
const bulbWidth = circle([tx,ty],0.75,12);
const spire = [
  hull([...ring3(towerUpper,z(21.79)),...ring3(brim,z(22.20)),...ring3(brim,z(22.36))]),
  hull([...ring3(brim,z(22.34)),...ring3(shoulder,z(23.95))]),
  hull([...ring3(shoulder,z(23.93)),...ring3(throat,z(31.45))]),
  hull([...ring3(throat,z(31.38)),...ring3(bulbFoot,z(31.69)),
    ...ring3(bulbWidth,z(32.23)),...ring3(bulbWidth,z(32.56)),
    [tx,ty,z(33.48)]]),
];

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const rise = apex-spring;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.87*w,spring+0.51*rise],
      [0.50*w,spring+0.86*rise],[0,apex],[-0.50*w,spring+0.86*rise],
      [-0.87*w,spring+0.51*rise],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.30,0),...ring(-depth,1.53*(depth+0.30))]);
}

const towerOpenings = [
  niche([24.26,ty],[1,0],3.00,1.06,9.39,11.15,0.54),
  ...[-1,1].flatMap((direction)=>[-2.20,0,2.20].flatMap((offset)=>[
    niche([tx+offset,ty+direction*3.90],[0,direction],1.22,18.17,20.56,21.30,0.55),
    niche([tx+direction*3.86,ty+offset],[direction,0],1.22,18.17,20.56,21.30,0.55),
    niche([tx+offset,ty+direction*3.91],[0,direction],1.24,14.56,17.05,17.34,0.45),
    niche([tx+offset,ty+direction*3.94],[0,direction],1.22,9.94,12.97,13.28,0.45),
    niche([tx+direction*3.88,ty+offset],[direction,0],1.22,14.52,17.04,17.31,0.45),
  ])),
];

const transeptWindows = [[15.46,1],[-16.19,-1]].flatMap(([y,s])=>[
  niche([-2.77,y],[0,s],2.96,3.38,9.94,11.63,0.54),
  ...[-6.33,1.55].map(x=>niche([x,y],[0,s],1.62,3.05,6.25,7.17,0.43)),
]);
const annexWindows = [
  niche([9.64,8.94],[0,1],2.34,3.39,7.23,8.56,0.49),
  niche([9.73,-9.74],[0,-1],2.30,3.31,7.28,8.61,0.48),
  ...[14.09,17.38,19.70].flatMap(x=>[
    niche([x,7.92],[0,1],1.33,2.47,4.43,5.16,0.38),
    niche([x,-8.74],[0,-1],1.33,2.43,4.26,4.88,0.38),
  ]),
  niche([-12.03,-0.35],[-1,0],2.56,9.00,11.61,12.82,0.48),
  niche([-19.38,9.20],[0,1],1.23,1.38,2.79,3.38,0.34),
  niche([-19.04,-11.44],[0,-1],1.02,1.22,2.04,2.59,0.30),
];

const body = union([choir,nave,transept,southCrossGable,northCrossGable,
  southLink,northLink,southAisle,northAisle,sacristyCenter,sacristyRear,
  northSacristy,southSacristy,southSacristyLink,northSacristyLink,stairTower,
  ...finials,...buttresses,tower,...bands,...spire]);
const model = body.subtract(union([...towerOpenings,...transeptWindows,...annexWindows]));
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
    name: 'Johannes de Doperkerk (Lage Zwaluwe)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-27,0],[-19,-13],[-8,-18],[0,-19],[8,-16],[27,0],[17,13],[0,20]],
    replacesBuildings: ['NL.IMBAG.Pand.1719100000018287'],
    description: 'Kruiskerk van H.W. Valk uit 1951–1952 met vierkante westtoren, getuite topgevels en lage aanbouwen bij het koor.',
    realWorld: {groundNapM:groundNap,choirRidgeNapM:14.67,towerTipNapM:33.48,bagFootprintM2:984.38},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000018287',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.monumenten.nl/monument/g-1001701300',
      'https://www.immanuel-parochie.eu/immanuelparochie/cluster-oost/historie/historie-lage-zwaluwe/',
      'https://www.immanuel-parochie.eu/kerkgebouw-lage-zwaluwe-verkocht/',
      'https://cultuureducatieamerstreek.nl/1719/expositie-relicsbuilding-rituals',
      'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Lage_Zwaluwe)',
      'https://kerk-en-orgel.nl/record.php?action=display&id=4203',
    ],
  },
});
