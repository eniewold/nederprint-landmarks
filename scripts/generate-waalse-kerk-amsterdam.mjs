// Oude Waalse Kerk aan het Walenpleintje. +X loopt van het portaal naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'waalse-kerk-amsterdam';
const origin = [121641,487132];
const angle = -23.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .85;
const base = -.65;
const z = nap => nap - groundNap;

const outline = [
  [15.28,9.39],[15.01,9.39],[15.04,27.53],[12.37,27.63],[12.38,22.47],
  [10.16,22.46],[10.18,13.47],[7.40,9.39],[-19.56,9.39],[-19.54,-.09],
  [-22.73,-.13],[-22.73,-4.11],[-19.54,-4.16],[-19.55,-7.16],[-19.05,-7.17],
  [-19.08,-13.87],[15.28,-13.88],[15.28,-8.02],[16.77,-8.05],[16.77,-6.82],
  [19.69,-6.82],[19.69,-7.49],[21.67,-7.49],[24.05,-4.69],[24.05,.21],
  [21.67,3.01],[15.28,3.01],
];
const footprint = prism(outline,base,z(25));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Het hoge schip, de twee lagere zijbeuken en de schildvlakken van het koor.
const nave = range(-19.62,-7.54,20.56,4.35,[[0,1.293,23.531],[-.008,-1.298,17.633]]);
const southAisle = range(-19.14,-14.05,16.79,-7.12,[
  [-.007,1.198,26.849],[.002,-1.313,.296],
]);
const northAisle = range(-19.62,2.52,15.37,9.56,[
  [.020,1.672,5.403],[0,-1.649,24.072],
]);
const choir = roofed([
  [15.16,-7.96],[16.80,-7.95],[16.80,-6.82],[19.69,-6.82],[19.69,-7.49],
  [21.67,-7.49],[24.11,-4.69],[24.11,.22],[21.67,3.05],[15.16,3.77],
],[
  [0,1.293,23.531],[-.008,-1.298,17.633],[-.730,-1.387,32.193],
  [-.919,1.317,42.428],[-1.599,-.106,52.852],
]);
const oldPortico = range(-22.78,-4.16,-19.35,-.06,[[-.022,-.004,5.559]]);
const rearLink = roofed([
  [7.28,9.34],[15.13,9.34],[15.11,26.85],[12.34,26.85],[12.35,22.48],
  [10.13,22.49],[10.11,13.43],
],[[-.004,-.001,4.882]]);
const linkRaise = range(11.37,9.40,15.10,11.76,[[.006,.025,5.479]]);
const sideGate = range(12.32,26.36,15.10,27.72,[[.043,.812,-16.497]]);
const body = union([prism(outline,base,z(3.90)),nave,southAisle,northAisle,choir,
  oldPortico,rearLink,linkRaise,sideGate]).intersect(footprint);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.25,base],[reach,base],[reach,z(knee)],[.21,z(top-.42)],[-.19,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(t=>[
    x+nx*offset-ny*t,y+ny*offset+nx*t,h,
  ])));
}
const piers = [];
for (const x of [-5.46,-1.04,3.01,7.24,11.48]) {
  piers.push(pier([x,-13.87],[0,-1],x===-1.04?1.44:1.04,1.46,7.92,10.29));
}
for (const x of [-5.46,-1.22,3.02]) piers.push(pier([x,9.38],[0,1],1.04,1.47,6.53,8.52));

// Negentiende-eeuwse topgevel met lichte horizontale banden en zandstenen voorportaal.
const facade = range(-19.79,-7.54,-19.34,3.46,[[0,1.38,23.96],[0,-1.38,17.80]]);
function belt(y0,y1,face,low,high,depth) {
  return hull([...ring3(rect(face+.12,y0,face+.34,y1),z(low)),
    ...ring3(rect(face-depth,y0,face+.35,y1),z(high-.08)),
    ...ring3(rect(face-depth,y0,face+.35,y1),z(high))]);
}
const belts = [
  ...[3.26,5.17,7.15,9.32,11.39,13.56].map(h=>belt(-7.49,3.34,-19.79,h-.38,h,.12)),
  belt(-5.71,1.26,-19.79,15.54,15.97,.11),
  belt(-4.24,-.20,-19.79,17.56,18.02,.12),
  belt(-4.10,-.14,-22.73,5.42,6.04,.21),
];
const topCrest = union([
  hull([...ring3(rect(-19.77,-2.62,-19.00,-1.72),z(19.84)),
    ...ring3(rect(-19.82,-2.67,-18.96,-1.67),z(20.62))]),
  hull([...ring3(rect(-19.78,-2.59,-19.01,-1.75),z(20.60)),[-19.75,-2.20,z(21.39)]]),
]);
const porchPediment = hull([
  ...ring3(rect(-22.87,-3.93,-22.41,-.29),z(5.89)),
  [-22.77,-2.11,z(7.23)],[-22.34,-2.11,z(7.23)],
]);

const gateCrest = hull([
  ...ring3(rect(12.54,27.38,14.95,27.51),z(4.95)),
  ...ring3(rect(12.54,27.38,14.95,27.68),z(5.25)),
  [13.71,27.47,z(6.34)],[13.71,27.65,z(6.34)],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w=width/2;
  const shape=[[-w,sill],[w,sill],[w,spring],[.70*w,spring+.57*rise],[.36*w,spring+.86*rise],
    [0,spring+rise],[-.36*w,spring+.86*rise],[-.70*w,spring+.57*rise],[-w,spring]];
  const ring=(d,drop)=>shape.map(([t,h],i)=>[
    x+nx*d-ny*t,y+ny*d+nx*t,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.86*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring=(d,radius,drop)=>circle([0,nap-drop],radius,12).map(([t,h])=>[
    x+nx*d-ny*t,y+ny*d+nx*t,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.90*(depth+.23))]);
}
const relief = [
  niche([-21.03,-4.14],[0,-1],1.28,1.09,3.55,.14,.41),
  roundNiche([-21.02,-4.14],[0,-1],4.68,.46,.32),
  niche([-21.02,-.10],[0,1],1.29,1.12,3.54,.14,.40),
  roundNiche([-21.02,-.10],[0,1],4.68,.46,.32),
  niche([-22.74,-2.11],[-1,0],2.20,1.06,3.70,1.42,.70),
  niche([-19.80,-2.17],[-1,0],5.05,7.03,14.22,3.14,.55),
  niche([-19.80,-2.17],[-1,0],3.72,7.00,14.00,2.87,.69),
  niche([-19.79,-5.43],[-1,0],.92,1.80,4.54,.72,.34),
  niche([-19.79,1.10],[-1,0],.92,1.83,4.52,.72,.34),
  niche([-19.08,-10.65],[-1,0],2.58,2.01,9.91,2.76,.49),
  niche([-19.57,6.13],[-1,0],2.15,2.16,8.33,2.21,.36),
  niche([24.05,-2.15],[1,0],2.15,5.18,10.64,2.35,.49),
  niche([13.73,27.56],[0,1],1.54,1.12,3.21,.58,.67),
];
for (const x of [-7.54,-3.41,.90,5.08,9.39,13.49]) {
  relief.push(niche([x,-13.87],[0,-1],x>13?1.65:2.44,2.95,7.51,1.45,.42));
}
for (const x of [-8.03,-3.64,.65,5.40]) {
  relief.push(niche([x,9.39],[0,1],1.70,2.78,6.67,1.35,.37));
}
for (const [x,y,nx,ny] of [[22.54,-6.52,.76,-.65],[22.56,1.97,.76,.65]]) {
  relief.push(niche([x,y],[nx,ny],1.87,4.28,10.34,2.38,.40));
}
const model = union([body,facade,topCrest,porchPediment,gateCrest,...belts,...piers]).subtract(union(relief));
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
    name: 'Waalse Kerk (Amsterdam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-25,-2],[-24,-2],[-24,-4],[-23,-5],[-25,0],[13,28.5],[18,6],
      [22,4],[25,-3],[18,-8],[16,-11],[13,-16],[9,-16],[-3,-16],[-20,-14]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012171206'],
    description: 'Middeleeuwse kloosterkerk aan het Walenpleintje met drie beuken, classicistisch portaal en laatnegentiende-eeuwse topgevel.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:20.67,southAisleRidgeNapM:14.23,
      northAisleRidgeNapM:14.95,facadeCrestNapM:21.39,bagFootprintM2:999.41},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/50',
      'https://dewaalsekerk.nl/over-ons/geschiedenis',
      'https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=3134',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171206',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Waalse_Kerk,_Amsterdam',
    ],
  },
});
