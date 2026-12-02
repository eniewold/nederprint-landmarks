// Doopsgezinde kerk aan de Koningsweg. +X loopt langs de voorgevel en +Y naar de achterzijde.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-alkmaar';
const origin = [111821,516370];
const angle = -32.60 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .79;
const base = -.55;
const z = nap => nap - groundNap;

const outline = [
  [-15.06,-1.82],[-12.50,-1.94],[-12.28,2.55],[-8.51,2.44],[-8.70,-3.69],
  [-2.30,-3.75],[1.16,-3.83],[1.03,-10.59],[5.30,-10.67],[5.17,-7.23],
  [8.51,-6.33],[8.55,-4.03],[15.83,-4.14],[15.71,7.03],[14.68,7.11],
  [14.68,8.04],[12.28,8.09],[12.17,7.05],[11.59,6.61],[2.22,6.66],
  [2.22,12.81],[-7.98,12.37],[-7.98,11.03],[-14.59,10.52],
];
const footprint = prism(outline,base,z(20));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(20));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Hoge zaal onder het asymmetrische schilddak, met kortere helling boven het front.
const hall = roofed([
  [-8.87,-3.90],[1.60,-3.98],[2.20,1.24],[2.77,12.87],[-8.02,12.48],[-8.92,1.05],
],[
  [1.293,-.047,18.061],[-1.327,.037,9.345],[.021,1.082,13.024],[.103,-1.657,29.442],
]);
const frontRoof = range(-8.88,-3.93,2.18,1.35,[
  [.917,-.018,16.733],[-.952,.063,10.457],[.021,1.082,13.024],
]);
const leftWing = range(-15.15,2.39,-8.25,11.11,[
  [1.218,-.059,23.139],[.068,1.218,2.217],[-1.173,.061,-5.725],[.079,-1.163,19.423],
]);
const leftPorch = range(-15.15,-1.99,-12.24,2.67,[[-.004,-.002,3.756]]);

// De lage rechtervleugel en de uitspringende zijbouw hebben elk een eigen nok.
const flank = range(1.48,-4.24,15.92,8.15,[
  [.010,.473,5.069],[-.004,-.467,6.978],
]);
const annex = range(.98,-10.75,8.59,-3.83,[
  [.007,.462,8.044],[-.022,-.451,1.495],
]);
const body = union([prism(outline,base,z(2.94)),hall,frontRoof,leftWing,leftPorch,flank,annex])
  .intersect(footprint);

// De straatgevel heeft een doorlopende kroonlijst en een lichte omlijsting van de deur.
const frontY = -3.76;
const cornice = hull([
  ...ring3(rect(-8.64,-3.54,1.12,-3.47),z(7.65)),
  ...ring3(rect(-8.64,-4.01,1.12,-3.47),z(8.23)),
  ...ring3(rect(-8.64,-4.01,1.12,-3.47),z(8.43)),
]);
const pilasters = [-8.10,-5.20,-2.34,.56].map((x,i)=>{
  const y = -3.69 - .034*i;
  return prism(rect(x-.45,y-.12,x+.45,y+.23),base,z(5.89));
});
function archTrim(x,y) {
  const edge = (a,dy,rx,rz,drop)=>[
    x+rx*Math.cos(a),y+dy,z(5.55+rz*Math.sin(a)-drop),
  ];
  const pieces = [];
  for (let i=0;i<8;i++) {
    const a = i*Math.PI/8;
    const b = (i+1)*Math.PI/8;
    pieces.push(hull([a,b].flatMap(t=>[
      edge(t,-.16,1.56,1.52,0),edge(t,-.16,1.30,1.27,0),
      edge(t,.24,1.58,1.54,0),edge(t,.24,1.31,1.29,.56),
    ])));
  }
  return union(pieces);
}
const arches = [archTrim(-6.65,-3.72),archTrim(-3.77,-3.75),archTrim(-.90,-3.79)];
const entryFrame = prism(rect(-4.82,-3.94,-2.62,-3.43),base,z(4.14));
const entryLintel = hull([
  ...ring3(rect(-4.72,-3.89,-2.73,-3.54),z(3.82)),
  ...ring3(rect(-4.88,-4.06,-2.58,-3.53),z(4.07)),
  ...ring3(rect(-4.88,-4.06,-2.58,-3.53),z(4.25)),
]);

function niche([x,y],[nx,ny],w,sill,spring,rise,depth) {
  const shape = [[-w/2,sill],[w/2,sill]];
  for (let i=0;i<=8;i++) {
    const t=Math.PI*i/8;
    shape.push([Math.cos(t)*w/2,spring+Math.sin(t)*rise]);
  }
  const ring = (d,drop) => shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,1.80*(depth+.25))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.28,r,0),...ring(-depth,r*.91,1.80*(depth+.28))]);
}
const relief = [
  niche([-3.73,-3.96],[0,-1],1.53,.81,3.23,.09,.63),
  roundNiche([-3.73,frontY],[0,-1],5.78,.91,.36),
  niche([-6.60,frontY],[0,-1],1.72,2.19,5.99,.86,.37),
  niche([-.94,-3.78],[0,-1],1.72,2.19,5.99,.86,.37),
  niche([-10.51,2.49],[0,-1],1.26,1.62,3.44,.13,.31),
  niche([3.43,-10.63],[0,-1],1.27,1.01,2.62,.12,.25),
  niche([5.20,-8.97],[1,0],.99,1.48,2.91,.13,.25),
];
for (const x of [-6.38,-1.08]) {
  relief.push(niche([x,12.66+(x+3.09)*.04],[0,1],1.42,2.50,5.79,.67,.34));
}

const model = union([body,cornice,entryFrame,entryLintel,...pilasters,...arches]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Gesloten kerkvolume verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Doopsgezinde kerk (Alkmaar)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-10,-5],[-8,-5],[-6,-5],[-3,-5],[-1,-5],[0,-5],[0,-6],[-5,-6],
      [-7,-6],[-7,-7],[-2,-7],[-10,-8],[-11,-7],[6,-10],[8,-9],[11,-8],[13,-7],
      [14,-6],[-5,14],[8,9],[13,9]],
    replacesBuildings: ['NL.IMBAG.Pand.0361100000105594'],
    description: 'Zaalkerk uit 1617 onder een schilddak, met negentiende-eeuwse rondbogen in de voorgevel en lage aangebouwde vleugels.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:13.73,leftWingRidgeNapM:8.45,
      flankRidgeNapM:6.08,annexRidgeNapM:4.72,bagFootprintM2:422.67},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/7246',
      'https://www.erfgoedalkmaar.nl/monumentenkaart/doopsgezinde-kerk/',
      'https://doopsgezind-alkmaar.nl/wp-content/uploads/sites/85/2023/05/210508_Doperse_Sporen_I___kaart.pdf#page=3',
      'https://doopsgezind-alkmaar.nl/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0361100000105594',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Alkmaar',
    ],
  },
});
