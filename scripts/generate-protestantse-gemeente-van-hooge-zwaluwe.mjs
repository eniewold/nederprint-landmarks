// Hervormde kerk in Hooge Zwaluwe. Lokale X wijst naar de huidige ingang
// aan de hoge dijkzijde. De dakvlakken zijn gemeten in 3D BAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-gemeente-van-hooge-zwaluwe';
const origin = [110438.5,411250];
const angle = 65.30*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.05;
const base = -1.05;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,34);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const centre = roofed([[-6.08,-5.98],[6.24,-6.12],[6.31,6.37],[-5.93,6.42]],[
  [0.006,1.034,25.029],[-0.007,-1.023,25.36],
  [1.042,-0.016,25.092],[-1.051,0.010,25.384],[0,0,24.51],
]);
const southwestArm = roofed([[-10.17,-5.98],[-5.89,-5.99],[-5.75,6.39],[-10.00,6.39]],[
  [1.240,-0.008,25.544],
]);
const northeastArm = roofed([[6.04,-6.13],[10.44,-6.09],[10.54,6.25],[6.06,6.38]],[
  [-1.223,0.008,25.693],
]);
const northwestArm = roofed([[-5.99,6.08],[6.44,6.22],[6.38,10.37],[-5.86,10.41]],[
  [-0.011,-1.264,26.159],
]);
const southeastArm = roofed([[-6.06,-10.12],[6.30,-10.17],[6.40,-5.93],[-6.16,-5.82]],[
  [0.003,1.233,25.485],
]);
const sidePorch = roofed(rect(-0.80,-11.58,0.99,-10.04),[[0.005,1.034,25.036]]);

// Naar buiten gekromde steunberen. Drie aflopende schouders volgen
// de aanzetten van de vier armen en lopen uit op de centrale baksteenwand.
function pier([x,y],[nx,ny],width) {
  const shape = [[-0.31,base],[1.44,base],[1.44,z(5.5)],[1.16,z(7.5)],
    [0.83,z(10.6)],[0.61,z(13.13)],[0.26,z(15.25)],[-0.31,z(16.68)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map((s)=>
    [x+nx*offset-ny*s,y+ny*offset+nx*s,h])));
}
const corners = [
  [6.36,6.38],[6.30,-6.15],[-5.96,6.44],[-6.04,-6.03],
];
const piers = corners.flatMap(([x,y])=>[
  pier([x,y-0.39*Math.sign(y)],[Math.sign(x),0],1.28),
  pier([x-0.39*Math.sign(x),y],[0,Math.sign(y)],1.27),
]);

// De vierkante klokkenlantaarn staat boven op de afgeknotte piramide.
// Vier blinde galmopeningen houden de hoeken en een dragende kern overeind.
const [tx,ty] = [0.05,0.10];
const square = (r) => rect(tx-r,ty-r,tx+r,ty+r);
const plinth = hull([...ring3(square(2.07),z(22.90)),
  ...ring3(square(2.07),z(25.90)),...ring3(square(1.97),z(26.36))]);
const belfry = prism(square(1.97),z(26.29),z(29.76));
const eaves = hull([...ring3(square(1.95),z(29.48)),
  ...ring3(square(2.43),z(30.01)),...ring3(square(2.43),z(30.26))]);
const shoulder = square(1.18);
const cap = hull([...ring3(square(2.39),z(30.19)),...ring3(shoulder,z(31.52))]);
const finialRoof = hull([...ring3(shoulder,z(31.48)),
  ...ring3(square(0.47),z(32.83)),[tx,ty,z(34.26)]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.69*w,0.50*(spring+apex)],
      [0,apex],[-0.69*w,0.50*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.22,0),...ring(-depth,1.48*(depth+0.22))]);
}

const wallOpenings = [
  niche([10.51,0.12],[1,0],1.90,2.95,5.25,5.25,0.50),
  niche([10.49,-3.18],[1,0],1.52,5.80,9.95,11.38,0.44),
  niche([10.52,3.21],[1,0],1.52,5.80,9.95,11.38,0.44),
  niche([-10.12,-2.97],[-1,0],1.48,5.12,9.95,11.41,0.46),
  niche([-10.04,3.04],[-1,0],1.48,5.12,9.95,11.41,0.46),
  niche([-2.81,10.40],[0,1],1.48,5.30,10.06,11.49,0.45),
  niche([3.11,10.37],[0,1],1.48,5.30,10.06,11.49,0.45),
  niche([-0.07,-11.58],[0,-1],1.05,2.60,4.76,4.76,0.37),
  niche([-3.12,-10.14],[0,-1],1.50,5.40,9.83,11.25,0.43),
  niche([3.49,-10.16],[0,-1],1.50,5.40,9.83,11.25,0.43),
  ...[-1,1].flatMap((s)=>[
    niche([tx+1.97*s,ty],[s,0],2.32,26.47,28.96,29.52,0.73),
    niche([tx,ty+1.97*s],[0,s],2.32,26.47,28.96,29.52,0.73),
  ]),
];

function clock([x,y],[nx,ny]) {
  const ring = (d,r) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=r*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(25.20+r*Math.sin(a))];
  });
  return hull([...ring(-0.14,0.77),...ring(0.14,0.45)]);
}
const clocks = [[[-2.02,ty],[-1,0]],[[2.12,ty],[1,0]]].map(([p,n])=>clock(p,n));

const model = union([centre,southwestArm,northeastArm,northwestArm,southeastArm,
  sidePorch,...piers,plinth,belfry,eaves,cap,finialRoof,...clocks])
  .subtract(union(wallOpenings));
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
    name: 'Protestantse Gemeente van Hooge Zwaluwe',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-13,0],[-10,-8],[-5,-12],[0,-13],[13,0],[12,8],[0,13]],
    replacesBuildings: ['NL.IMBAG.Pand.1719100000016806'],
    description: 'Protestantse kruiskerk op de dijk in Hooge Zwaluwe met een vierkante klokkenlantaarn en vier korte armen onder lessenaarsdaken.',
    realWorld: {groundNapM:groundNap,centralRoofRimNapM:24.51,bellRoofTopNapM:34.26,bagFootprintM2:366.62},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000016806',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/22205',
      'https://www.protestants-hooge-zwaluwe.nl/historie/kerkgebouw.php',
      'https://www.openmonumentendag.nl/monument/nh-kerk-74/',
      'https://www.bhic.nl/ontdekken/verhalen/de-middenstand-verdween-in-hoog-tempo-uit-hooge-zwaluwe',
    ],
  },
});
