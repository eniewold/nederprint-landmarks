import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'zuiderkapel-rotterdam';
const origin = [92406, 431146];
const angle = 11.13 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.69;
const base = -.68;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(11)));
}

const mainRoof = [[-.647, -.009, 8.51], [.642, -.022, 7.866]];
const nave = roofed([[-4.02,-10.80],[5.04,-10.80],[4.94,2.77],[-3.75,2.77]], mainRoof);
const gable = roofed([[-4.03,-10.86],[5.05,-10.86],[5.04,-10.24],[-4.02,-10.24]],
  mainRoof.map(([a,b,c]) => [a,b,c+.12]));
const consistory = roofed([[-3.77,2.58],[4.94,2.58],[4.87,11.88],[-3.57,11.89]],
  [[-.654,.005,5.78],[.655,-.006,5.158]]);
const chimney = prism(rect(-1.72,.42,-.75,1.42),relative(6.55),relative(7.85));

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


function circularNiche(x, y, z, radius) {
  return hull(Array.from({length: 12}, (_, step) => {
    const theta = step * Math.PI / 6;
    return [-.32,.45].map(depth => [x + radius * Math.cos(theta), y + depth,
      relative(z + radius * Math.sin(theta) - 1.15 * (depth + .32))]);
  }).flat());
}

const recesses = [
  pointed(-2.01,-10.86,1,0,0,1,1.18,1.42,5.82,.48),
  pointed(3.13,-10.86,1,0,0,1,1.18,1.42,5.82,.48),
  pointed(.48,-10.86,1,0,0,1,1.54,-.27,3.55,.55),
  circularNiche(.49,-10.86,6.52,.47),
];
for (const y of [-8.85,-5.80,-2.72,.35]) {
  const x = -4.02 + .27 * ((y + 10.80) / 13.57);
  recesses.push(pointed(x,y,0,1,1,0,1.22,1.35,5.05,.51));
}
for (const y of [-8.85,-5.80,-2.72,.35]) {
  const x = 5.04 - .10 * ((y + 10.80) / 13.57);
  recesses.push(pointed(x,y,0,1,-1,0,1.17,1.42,5.01,.50));
}
for (const y of [4.23,7.15,10.05]) {
  const x = -3.77 + .20 * ((y - 2.58) / 9.31);
  recesses.push(pointed(x,y,0,1,1,0,.96,-.09,2.60,.55));
}
const church = new Manifold(union([nave, gable, consistory, chimney]).subtract(union(recesses)).getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, parts: church.decompose().length, genus: church.genus()}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Zuiderkapel (Rotterdam)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-5.22,-9.6],[-5.19,-7.2],[-5.11,-4.8],[-5.08,-2.4],[-5.02,0],[-4.97,2.4],[-4.92,4.7],[-4.83,6.9]],
  replacesBuildings: ['NL.IMBAG.Pand.0599100000019164'],
  description: 'Kerkzaal uit 1910 aan de Charloisse Lagedijk, met een witte puntgevel, spitsboogvensters en lagere consistorie.',
  realWorld: {address: 'Charloisse Lagedijk 593, Rotterdam', construction: '1910', groundNapM: groundNap,
    ahnTopNapM: 8.347, bagFootprintM2: 199.396},
  sources: ['https://www.digibron.nl/viewer/collectie/Digibron/id/tag%3ARD.nl%2C20160902%3Anewsml_a857b3655591a6837bdd1aebf7346b59',
    'https://dagblad010.nl/Rotterdam%20%26%20Regio/verfbeurt-zuiderkapel-aan-charloisse-lagedijk',
    'https://dagblad010.nl/Rotterdam%20%26%20Regio/zuiderkapel-weer-strak-in-de-verf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000019164','https://www.ahn.nl/ahn-viewer'],
}});
