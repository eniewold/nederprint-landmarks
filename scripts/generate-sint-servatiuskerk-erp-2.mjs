// Sint-Servatiuskerk in Boerdonk. De positieve lokale X-as loopt van het
// straatfront naar het koor. Hoogtes van de dakvlakken zijn in NAP.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-servatiuskerk-erp-2';
const origin = [171584,396900];
const angle = 98.27 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 13.75;
const base = -0.50;
const z = (nap) => nap - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,27);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const nave = [[-13.96,-6.25],[1.10,-6.23],[1.10,-5.31],[5.20,-5.31],
  [5.20,-6.23],[5.52,-6.23],[5.55,-4.87],[6.71,-2.97],[10.61,-2.75],
  [9.92,3.87],[8.52,3.98],[5.77,4.19],[5.88,6.97],[5.19,6.97],
  [5.19,6.61],[-8.95,6.61],[-8.95,7.49],[-13.96,7.49]];
const roofPlanes = [[0.002,1.197,29.110],[0.003,-1.202,30.469]];
const naveBody = roofed(nave,roofPlanes);

// Driezijdig koor met gemeten schuine dakschilden. Het lage metselwerk van de
// twee aangebouwde dienstruimten dekt delen van de koorgevel af.
const chancel = roofed([[8.52,-2.89],[10.61,-2.75],[13.02,-2.02],
  [12.73,-0.61],[12.74,1.89],[12.11,2.64],[12.11,3.72],
  [10.72,3.81],[8.62,4.01]],[
  ...roofPlanes,[-0.74,0.951,36.307],[-0.882,-0.923,38.889],
  [-1.025,0,40.44],
]);

const eastService = roofed([[5.52,-6.22],[5.89,-6.22],[5.89,-6.11],
  [10.12,-6.12],[13.02,-6.12],[13.02,-1.86],[10.61,-2.40],
  [9.93,-2.48],[6.66,-2.48],[5.39,-4.40]],[
  [-0.218,0.090,19.389],[0.039,0.626,20.728],
]);
const eastServiceRoof = roofed([[5.52,-6.21],[9.98,-6.12],[10.06,-2.87],
  [6.64,-2.89],[5.48,-4.83]],[[0.039,0.626,20.728]]);
const westService = roofed([[5.63,3.79],[8.54,3.53],[10.72,3.42],
  [10.79,4.94],[9.95,6.98],[5.85,6.98]],[[0.084,-0.700,21.32]]);
const westServiceEnd = roofed([[9.74,5.86],[10.73,3.78],[12.11,3.64],
  [12.11,6.86],[9.90,6.97]],[[-0.681,0.022,23.927]]);

const towerCentre = [-12.30,0.53];
const [tx,ty] = towerCentre;
const towerFoot = rect(-13.96,-1.10,-10.65,2.15);
const towerTop = rect(-13.83,-0.96,-10.79,2.00);
const tower = hull([...ring3(towerFoot,base),...ring3(towerTop,z(33.05))]);
const spireFoot = rect(-13.86,-0.99,-10.77,2.04);
const spireShoulder = rect(tx-0.64,ty-0.64,tx+0.64,ty+0.64);
const lowerSpire = hull([...ring3(towerTop,z(32.80)),
  ...ring3(spireFoot,z(33.12)),...ring3(spireShoulder,z(35.74))]);
const upperSpire = hull([...ring3(spireShoulder,z(35.70)),[tx,ty,z(40.09)]]);

function buttress([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-0.20,base],[reach,base],[reach,z(knee)],[-0.18,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map((s)=>
    [x+nx*offset-ny*s,y+ny*offset+nx*s,h])));
}

const piers = [
  ...[-8.75,-3.99,0.77,5.55].map((x)=>
    buttress([x,6.61],[0,1],0.90,0.91,20.40,22.26)),
  ...[-8.69,-3.99,0.75,5.55].map((x)=>
    buttress([x,-6.22],[0,-1],0.90,0.89,20.36,22.12)),
  buttress([-13.58,-5.45],[-0.76,-0.65],0.90,0.43,19.60,21.85),
  buttress([-13.56,6.67],[-0.76,0.65],0.90,0.42,19.60,21.90),
  buttress([12.67,-0.62],[0.84,-0.54],0.90,0.65,22.45,25.08),
  buttress([12.72,1.89],[0.86,0.51],0.90,0.61,22.48,24.98),
];

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const points = [[-w,sill],[w,sill],[w,spring],[0.69*w,0.5*(spring+apex)],
    [0,apex],[-0.69*w,0.5*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => points.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.20,0),...ring(-depth,1.55*(depth+0.2))]);
}

const windows = [
  niche([-13.96,0.53],[-1,0],2.20,14.01,17.05,18.48,0.49),
  niche([-13.94,0.53],[-1,0],1.70,20.19,24.24,25.38,0.44),
  ...[-3.72,4.77].map((y)=>niche([-13.96,y],[-1,0],1.49,16.75,20.53,21.54,0.39)),
  ...[[-6.50,6.61],[-1.60,6.61],[3.14,6.61]].map(([x,y])=>
    niche([x,y],[0,1],1.92,16.94,20.66,22.18,0.41)),
  ...[[-6.48,-6.23],[-1.60,-6.23],[2.97,-5.31]].map(([x,y])=>
    niche([x,y],[0,-1],1.89,16.94,20.63,22.18,0.43)),
  niche([12.73,0.64],[1,0],1.24,19.32,23.40,24.47,0.40),
  niche([12.52,-1.30],[0.86,-0.51],1.03,19.30,22.55,23.81,0.35),
  niche([12.42,2.34],[0.85,0.53],1.03,19.30,22.57,23.82,0.35),
  niche([-13.85,ty],[-1,0],1.17,27.34,29.50,30.41,0.31),
  niche([tx,2.03],[0,1],1.05,27.54,29.39,30.38,0.32),
  niche([tx,-0.99],[0,-1],1.05,27.54,29.39,30.38,0.32),
];

function clock([x,y],[nx,ny]) {
  const ring = (d,r) => Array.from({length:12},(_,i)=>{
    const angle = 2*Math.PI*i/12;
    const s = r*Math.cos(angle);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(31.87+r*Math.sin(angle))];
  });
  return hull([...ring(-0.07,0.61),...ring(0.12,0.35)]);
}
const clocks = [
  clock([-13.84,ty],[-1,0]),clock([tx,2.01],[0,1]),
  clock([tx,-0.97],[0,-1]),clock([-10.80,ty],[1,0]),
];

const model = union([naveBody,chancel,eastService,eastServiceRoof,
  westService,westServiceEnd,tower,lowerSpire,upperSpire,...piers,...clocks])
  .subtract(union(windows));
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
    name: 'Sint-Servatiuskerk (Boerdonk)',
    origin, xAxis, groundOffsetMetres: -0.06,
    groundSamplePoints: [[-17,0],[0,-9],[10,-9],[9,9],[0,9],[-10,9]],
    replacesBuildings: ['NL.IMBAG.Pand.0860100001200498'],
    description: 'Neogotische dorpskerk in Boerdonk met een kleine ingebouwde zuidtoren, spitsboogvensters, steunberen en een driezijdig gesloten koor met dienstruimten.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:29.81,towerTipNapM:40.09,bagFootprintM2:346.68},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001200498',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/st-servatius-boerdonk/',
      'https://meierijstad.bestuurlijkeinformatie.nl/Document/View/758dc4b0-5a91-4f0b-b004-c325b89238be#page=4',
      'https://commons.wikimedia.org/wiki/File:Sint_Servatiuskerk_-Boeronk_-_Pastoor_van_Schijndelstraat_35.jpg',
    ],
  },
});
