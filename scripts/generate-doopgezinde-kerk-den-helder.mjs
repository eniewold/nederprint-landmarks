// Voormalige Doopsgezinde Kerk in Den Helder. +X loopt vanaf de Kerkgracht naar de achtergevel.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopgezinde-kerk-den-helder';
const origin = [112772,553012];
const angle = -78.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .83;
const base = -.39;
const z = nap => nap - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan,base,z(18));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const outline = [[-8.43,-5.04],[9.43,-5.04],[9.53,5.20],[-8.43,5.31]];
const mainRoof = [
  [-.004,-.960,12.737],[.002,.942,12.642],[-1.204,.007,19.50],
];
const church = roofed(outline,mainRoof);
const front = roofed(rect(-8.57,-5.06,-8.13,5.32),[
  [0,-.967,12.96],[0,.952,12.83],
]);
const gableShoulder = hull([
  ...ring3(rect(-8.56,-.39,-8.08,.56),z(12.15)),
  ...ring3(rect(-8.57,-.39,-8.05,.56),z(13.58)),
]);

function pilaster(y,x,width,crown) {
  const edge = rect(x,y-width/2,-8.13,y+width/2);
  return hull([...ring3(edge,base),...ring3(edge,z(crown-.24)),
    ...ring3(rect(x+.08,y-width/2+.065,-8.12,y+width/2-.065),z(crown))]);
}
const piers = [
  pilaster(-4.65,-8.65,.91,8.52),pilaster(4.86,-8.58,.91,8.51),
  pilaster(-1.36,-8.73,.90,11.50),pilaster(1.63,-8.68,.90,11.53),
];

function lancet([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width/2;
  const shape=[[-r,sill],[r,sill],[r,spring],[.70*r,spring+.58*rise],[0,spring+rise],
    [-.70*r,spring+.58*rise],[-r,spring]];
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.95*(depth+.22))]);
}

const relief = [
  lancet([-8.57,.14],[-1,0],1.90,1.04,3.54,.95,.46),
  lancet([-8.57,.14],[-1,0],1.94,6.45,9.43,1.14,.42),
  lancet([-8.57,-2.94],[-1,0],1.40,2.38,4.35,.67,.29),
  lancet([-8.57,3.27],[-1,0],1.40,2.38,4.35,.67,.29),
];
for (const x of [-4.47,.10,4.67]) {
  relief.push(
    lancet([x,-5.04],[0,-1],1.39,3.22,5.94,.76,.35),
    lancet([x,5.26],[0,1],1.39,3.24,5.93,.77,.35),
  );
}
const step = prism(rect(-9.08,-1.03,-8.51,1.30),base,z(1.00));
const model = union([church,front,gableShoulder,...piers,step]).subtract(union(relief));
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
    name: 'Doopsgezinde Kerk / Driemaster (Den Helder)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-10,-5],[-10,-2],[-10,1],[-10,4],[-9,6],[-5,6.4],[-1,6.4],[2,6.4],
      [6,6.4],[10,6.4],[12,4],[12,0],[12,-4],[10,-6],[6,-6.4],[3,-6.5],[0,-6.5],[-3,-6.4],[-6,-6.4],[-8,-7]],
    replacesBuildings: ['NL.IMBAG.Pand.0400100000030096'],
    description: 'Voormalige doopsgezinde vermaning uit 1853 met neogotische topgevel en afgewolfd zadeldak, tegenwoordig woning.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:12.69,frontTopNapM:13.58,bagFootprintM2:185.44},
    sources: [
      'https://www.denhelder.nl/dsresource?objectid=f4e40c13-f4fb-4e40-accd-270c8ec45071&type=pdf#page=29',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-553105.html',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-534323.html',
      'https://commons.wikimedia.org/wiki/Category:Doopsgezinde_Kerk_(Den_Helder)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0400100000030096',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
