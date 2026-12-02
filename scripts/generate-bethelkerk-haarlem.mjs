// Voormalige Bethelkerk. +X loopt vanaf de voorgevel naar de achterste gemene muur.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'bethelkerk-haarlem';
const origin = [104655,490350];
const angle = 63.50 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .36;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const navePlanes = [[.001,1.274,17.480],[-.004,-1.256,14.988]];
// De achterwand volgt de gemeenschappelijke BAG-grens met het naastgelegen pand.
const nave = roofed([
  [-6.54,-8.46],[11.98,-8.31],[11.96,-3.40],[11.80,6.53],[-6.55,6.62],
],navePlanes);
const gabledFront = roofed(rect(-8.14,-5.95,-6.41,4.43),[
  [.001,1.274,17.56],[-.004,-1.256,15.10],
]);
const cornerAisle = roofed(rect(-8.14,-8.47,-6.46,-5.86),[
  [.001,1.274,17.480],[1.37,0,17.64],[-.46,-1.12,-.76],
]);
const leftShoulder = roofed(rect(-8.67,4.27,-6.42,6.63),navePlanes);
const gabledSide = roofed([
  [1.59,2.50],[9.20,2.50],[9.18,6.94],[5.35,7.11],[1.63,7.45],
], [[1.594,0,4.268],[-1.588,.019,21.163]]);
const sideWing = roofed([
  [1.62,6.55],[9.20,6.55],[9.19,7.99],[1.63,8.02],
], [[-.024,0,2.979]]);

const tower = prism([
  [-8.68,4.31],[-4.97,4.27],[-4.91,8.10],[-8.63,8.10],
],base,z(16.24));
function taper(lower,upper,lowNap,highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}
const crown = taper(rect(-8.58,4.37,-5.02,8.02),rect(-8.80,4.17,-4.81,8.22),15.86,16.49);
const spire = hull([
  ...ring3(rect(-8.77,4.20,-4.83,8.18),z(16.45)),
  [-6.81,6.31,z(21.98)],
]);
const porch = roofed(rect(-9.24,4.97,-8.55,7.61),[
  [1.38,0,15.04],[0,1.28,-3.72],[0,-1.28,12.41],
]);

function niche([x,y],[nx,ny],width,sill,head,depth) {
  const shape = [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const ring=(d,drop)=>shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.12,0),...ring(-depth,2.18*(.12+depth))]);
}

const relief = [];
for (const y of [-3.88,-2.36,-.87,.63,2.14]) {
  relief.push(niche([-8.14,y],[-1,0],.73,.63,2.46,.30));
}
for (const y of [-2.95,-1.84,-.73,.38]) {
  relief.push(niche([-8.14,y],[-1,0],.72,4.82,8.44,.36));
}
for (const y of [-4.54,2.00,3.18]) {
  relief.push(niche([-8.14,y],[-1,0],.71,4.57,6.91,.28));
}
for (const y of [-1.83,-.63]) {
  relief.push(niche([-8.14,y],[-1,0],.72,9.91,12.48,.29));
}
relief.push(
  niche([-8.14,-7.07],[-1,0],.61,2.35,5.89,.31),
  niche([-9.24,6.28],[-1,0],1.50,.40,2.19,.47),
  niche([-8.66,5.72],[-1,0],.62,3.81,6.09,.29),
  niche([-8.65,7.03],[-1,0],.62,3.81,6.09,.29),
  niche([-8.66,6.39],[-1,0],.51,7.96,12.42,.25),
  niche([1.98,7.42],[0,1],.76,3.12,5.44,.27),
  niche([4.76,7.16],[0,1],.80,3.12,5.44,.27),
  niche([7.47,7.02],[0,1],.75,3.12,5.44,.27),
);

for (const [x,y,nx,ny] of [
  [-8.65,6.29,-1,0],[-4.94,6.29,1,0],[-6.80,4.30,0,-1],[-6.80,8.10,0,1],
]) {
  for (const t of [-1.02,1.02]) {
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],.69,12.55,15.23,.25));
  }
}
for (const x of [-4.25,.04,3.68,7.26,10.36]) {
  for (const d of [-.54,.54]) {
    relief.push(niche([x+d,-8.44],[0,-1],.76,1.05,5.70,.31));
  }
}
for (const x of [-2.26,.08,10.30]) {
  for (const d of [-.45,.45]) {
    relief.push(niche([x+d,6.58],[0,1],.64,1.22,5.78,.27));
  }
}

const piers = [];
for (const [x,width] of [[-1.83,.43],[1.82,.45],[5.49,.47],[8.93,.44]]) {
  piers.push(roofed(rect(x-width/2,-8.95,x+width/2,-8.28),[[0,1.79,22.17]]));
}
for (const [y,width] of [[-3.18,.39],[1.43,.39]]) {
  piers.push(roofed(rect(-8.90,y-width/2,-7.98,y+width/2),[[2.03,0,28.10]]));
}
const chimney = prism(rect(3.84,-.97,4.69,-.22),z(14.86),z(16.62));

const model = union([nave,gabledFront,cornerAisle,leftShoulder,gabledSide,sideWing,
  tower,crown,spire,porch,...piers,chimney]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Bethelkerk (Haarlem)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-12,0],[-12,3],[-12,6],[-8,-9],[-4,-9],[0,-9],[4,-9],[8,-9],
      [12,-9],[12,9],[8,9],[4,9],[0,9],[-8,9]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000045102'],
    description: 'Expressionistische voormalige zaalkerk uit 1924, met asymmetrische voorgevel, gemetselde hoektoren en steile daken. Tegenwoordig woonhuis.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:16.24,towerTipNapM:21.98,
      bagFootprintM2:321.27,bagUseAreaM2:727},
    sources: [
      'https://mooijekindvleut.nl/woningen/haarlem-floresstraat-47/',
      'https://archimon.nl/noordholland/haarlem.html',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000045102',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
