// Gereformeerde Kerk in Nieuwendijk. De lokale X-as loopt van de lage
// achterzijde naar de dijk aan de Kerkweg. Hoogtes van de dakvlakken zijn in NAP.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-nieuwendijk';
const origin = [122854,420298];
const angle = 46.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.10;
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
const nave = roofed([
  [-20.67,-1.89],[-19.62,-3.79],[-18.01,-5.06],[-9.17,-5.48],
  [-4.94,-5.72],[8.98,-6.52],[9.67,7.06],[-3.14,7.40],[-17.18,7.23],
  [-19.05,6.53],[-19.79,5.30],[-20.16,4.36],[-20.44,-0.98],
],[
  [-0.032,-0.979,18.072],[0.064,0.979,17.089],
  [0.942,0.046,30.398],[0.676,-0.455,27.80],
]);
const northArm = roofed([
  [-17.19,7.23],[-16.99,11.22],[-14.45,13.61],[-7.60,13.26],
  [-4.46,13.49],[-3.00,7.02],[-6.00,4.90],[-11.36,1.08],
],[
  [0.96,-0.040,28.208],[-0.987,0.042,6.5],[-0.044,-0.994,24.259],
]);
const southArm = roofed([
  [-18.04,-4.88],[-18.18,-8.56],[-18.47,-9.41],[-17.55,-9.42],
  [-15.78,-11.19],[-5.99,-11.37],[-5.19,-9.54],[-4.03,-5.16],
  [-9.26,-1.10],[-12.38,1.37],
],[
  [0.962,-0.057,28.212],[-0.987,0.042,6.499],
  [0.057,1.015,23.392],[-0.559,0.599,14.099],
]);

// De Hoeksteen staat binnen dezelfde BAG-contour als de kerk. De lage vleugels
// sluiten aan op de schuine kappen en volgen de voet van de dijk.
const northHall = roofed([
  [-7.61,13.12],[-4.73,12.96],[-3.14,7.03],[9.65,7.00],
  [9.67,9.29],[10.89,9.26],[13.37,11.46],[13.67,18.17],
  [5.51,18.61],[5.74,19.91],[-2.19,20.26],[-2.10,18.97],[-7.31,19.23],
],[[-0.001,-0.020,6.922]]);
const southHall = roofed([
  [-8.04,-18.01],[12.00,-18.94],[12.36,-11.64],[10.19,-9.56],
  [10.12,-9.20],[8.82,-9.18],[9.02,-6.52],[-4.24,-5.33],
  [-5.99,-11.17],[-7.77,-11.11],
],[[0.002,0.007,6.661]]);
const hallEndGable = roofed([
  [-7.72,-18.03],[12.00,-18.94],[12.20,-14.35],[-7.50,-13.80],
],[[-0.035,-0.666,-2.438],[-0.001,0.679,22.07]]);

// De gevel van 1964 heeft een opgaand betonnen kader, panelen en een
// ingangsportaal. Boven het bovenkader staat de gerestaureerde klokkenkooi.
const facade = roofed([[8.63,-6.32],[9.02,-6.20],[9.19,-1.94],[9.47,-1.06],
  [9.57,1.21],[9.37,1.86],[9.66,7.13],[8.67,7.12]],
  [[-0.032,-0.979,18.16],[0.064,0.979,17.16]]);
const tower = roofed([[6.40,-0.48],[7.38,-1.96],[9.88,-1.37],[10.03,1.79],
  [6.68,1.64]],[[0.031,0.002,18.035]]);
const frame = roofed([[6.38,-0.37],[9.08,-0.85],[9.16,0.92],[6.68,1.43]],
  [[0.037,-0.010,22.006]]);
const frameOpening = hull([
  [6.94,-0.93,z(18.47)],[8.44,-1.21,z(18.50)],[8.44,-1.21,z(21.86)],
  [6.94,-0.93,z(21.86)],[7.10,-0.15,z(18.49)],[8.51,-0.44,z(18.51)],
  [8.51,-0.44,z(20.24)],[7.10,-0.15,z(20.24)],
]);
const portal = roofed([[9.20,-1.69],[10.13,-1.67],[10.28,1.87],[9.34,1.90]],
  [[-0.56,0,13.26]]);

// Het open smeedwerk is op miniatuurschaal weergegeven als een gesloten
// klokkenkooi met ondiepe nissen, een schouder en een slanke kroon.
const [tx,ty] = [7.785,0.159];
const cageFoot = rect(tx-1.10,ty-0.67,tx+1.10,ty+0.67);
const cageTop = rect(tx-0.90,ty-0.62,tx+0.90,ty+0.62);
const cageInset = rect(tx-1.10,ty-0.51,tx+1.10,ty+0.51);
const cage = hull([...ring3(cageInset,z(21.95)),...ring3(cageFoot,z(22.25)),
  ...ring3(cageTop,z(24.68))]);
const crownFoot = circle([tx,ty],0.54,8);
const crownShoulder = circle([tx,ty],0.92,8,Math.PI/8);
const crown = hull([...ring3(crownFoot,z(24.56)),...ring3(crownShoulder,z(25.71)),
  ...ring3(crownFoot,z(26.22)),[tx,ty,z(27.33)]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.67*w,0.53*(spring+apex)],[0,apex],
      [-0.67*w,0.53*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.26,0),...ring(-depth,1.66*(depth+0.26))]);
}

const facadeWindows = [
  niche([9.11,-4.19],[1,0],1.85,5.24,10.43,10.43,0.38),
  niche([9.47,4.09],[1,0],1.91,5.35,10.48,10.48,0.38),
  niche([10.24,0.04],[1,0],2.42,3.39,5.19,5.19,0.43),
  ...[8.51,11.13,13.72,16.14].map(h=>niche([9.95,0.12],[1,0],0.92,h,h+0.95,h+0.95,0.26)),
];

const sideWindows = [-1.18,2.14,5.85].flatMap(x=>[
  niche([x,7.32-0.027*(x+1.18)],[0,1],1.46,7.45,9.31,10.39,0.37),
  niche([x,-6.13],[0,-1],1.43,7.44,9.36,10.34,0.38),
]);
const endWindows = [
  ...[-13.86,-10.76,-7.51].flatMap(x=>[
    niche([x,13.37],[0,1],1.40,6.92,9.75,10.74,0.39),
    niche([x,-11.26],[0,-1],1.39,6.81,9.71,10.66,0.39),
  ]),
  ...[-0.05,2.68].map(y=>niche([-20.27,y],[-1,0],1.55,3.31,7.87,8.94,0.45)),
  ...[9.21,11.23].map(x=>niche([x,18.32],[0,1],1.21,3.78,5.72,5.72,0.28)),
  ...[9.38,11.38].map(x=>niche([x,-18.84],[0,-1],1.19,3.95,6.58,6.58,0.31)),
];

const cageGrooves = [[ty+0.64,1],[ty-0.64,-1]].flatMap(([y,s])=>
  [-0.48,0.48].map(dx=>niche([tx+dx,y],[0,s],0.48,22.75,24.07,24.39,0.18)));

const body = union([nave,northArm,southArm,northHall,southHall,hallEndGable,
  facade,tower,frame,portal,cage,crown]);
const model = body.subtract(union([
  frameOpening,...facadeWindows,...sideWindows,...endWindows,...cageGrooves,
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
    name: 'Gereformeerde Kerk (Nieuwendijk)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-25,-12],[-25,-8],[-25,-4],[-25,0],[-25,4],[-25,8]],
    replacesBuildings: ['NL.IMBAG.Pand.0870100000133251'],
    description: 'Kruiskerk met de vernieuwde dijkgevel van 1964, gerestaureerde metalen torenbekroning en lage zalen van De Hoeksteen.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:17.69,towerTopNapM:27.33,bagFootprintM2:972.88},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0870100000133251',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=13',
      'https://gknieuwendijk.nl/wp-content/uploads/2025/11/Nieuwsbrief-30-november-2025-WV.pdf#page=2',
      'https://www.hetkontakt.nl/altena/nieuws/447085/kerkelijke-gemeente-in-nieuwendijk-viert-terugplaatsing-torenspits-het-zijn-maar-stenen-maar-de-symboliek-is-belangrijk',
      'https://breda-en-omgeving.nl/fotos-nieuwendijk.htm',
    ],
  },
});
