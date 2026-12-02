// Vredeskerkje. +X loopt langs de nok vanaf de ingang naar de achtergevel.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'vredeskerkje-bergen-aan-zee';
const origin = [104060,519604];
const angle = 7.86 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.04;
const base = -.50;
const z = nap => nap - groundNap;
const ridgeY = -.70;

function roofed(plan, planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const naveRoof = [[0,-.944,15.0592],[0,.967,16.3969]];
const nave = roofed(rect(-7.65,-4.75,7.26,3.40),naveRoof);

// Laat het smalle rieten overstek vanuit de muren naar buiten oplopen.
const rietkraag = hull([
  ...ring3(rect(-7.64,-4.74,7.25,3.39),z(11.13)),
  ...ring3(rect(-7.79,-5.17,7.43,3.84),z(11.66)),
  ...ring3(rect(-7.79,ridgeY-.04,7.43,ridgeY+.04),z(15.74)),
]);

const towerPlan = rect(-8.42,-2.16,-5.43,.84);
const tower = prism(towerPlan,base,z(18.64));
const towerRoof = hull([
  ...ring3(rect(-8.41,-2.15,-5.44,.83),z(17.60)),
  ...ring3(rect(-9.01,-2.78,-4.83,1.42),z(18.60)),
  [-6.93,-.71,z(21.23)],
]);

function pier(x, y, direction, width, reach, knee, shoulder) {
  const shape=[[-.20,base],[reach,base],[reach,z(knee)],[-.11,z(shoulder)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+direction[0]*offset-direction[1]*s,y+direction[1]*offset+direction[0]*s,h,
  ])));
}
const piers = [];
for (const x of [-7.34,-3.82,-.24,3.30,6.86]) {
  piers.push(pier(x,-4.74,[0,-1],.90,.96,8.48,10.05));
  piers.push(pier(x,3.39,[0,1],.90,.96,8.48,10.05));
}
for (const y of [-4.33,2.95]) {
  piers.push(pier(7.25,y,[1,0],.90,.19,9.04,10.63));
}

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width/2;
  const shape = [[-r,sill],[r,sill],[r,spring]];
  if (rise > 0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.20,0),...ring(-depth,1.88*(depth+.20))]);
}
const openings = [
  niche([-8.42,-.66],[-1,0],1.29,6.21,7.96,.68,.39),
  niche([-8.42,-1.16],[-1,0],.79,9.44,10.52,.40,.28),
  niche([-8.42,-.16],[-1,0],.79,9.44,10.52,.40,.28),
  niche([-8.42,-.66],[-1,0],.85,13.13,13.95,0,.18),
];
for (const y of [-3.47,2.13]) {
  openings.push(
    niche([-7.65,y],[-1,0],1.06,6.80,8.21,0,.33),
    niche([-7.65,y],[-1,0],1.05,9.13,10.27,.50,.33),
    niche([7.26,y],[1,0],1.07,7.70,11.69,.55,.39),
  );
}
for (const x of [-5.59,-2.03,1.53,5.08]) {
  openings.push(niche([x,-4.75],[0,-1],1.24,6.94,9.76,.11,.34));
  openings.push(niche([x,3.40],[0,1],1.24,6.94,9.76,.11,.34));
}
for (const [x,y,nx,ny] of [[-8.42,-.66,-1,0],[-5.43,-.66,1,0],[-6.93,-2.16,0,-1],[-6.93,.84,0,1]]) {
  openings.push(niche([x,y],[nx,ny],1.08,16.03,17.29,.50,.38));
}

const stair = union([
  prism(rect(-9.48,-1.43,-8.38,.10),base,z(6.14)),
  prism(rect(-9.14,-1.43,-8.38,.10),base,z(6.36)),
  prism(rect(-8.79,-1.43,-8.38,.10),base,z(6.58)),
]);

const model = union([nave,rietkraag,tower,towerRoof,stair,...piers]).subtract(union(openings));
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
    name: 'Vredeskerkje (Bergen aan Zee)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-9.2,-4],[-9.5,-.7],[-7,5.2],[-5,5.1],[-2.2,5.1],[1.8,5.1],[5,5.1],
      [8.2,4.5],[8.2,2.4],[8.2,-.7],[8.2,-3.6],[8.2,-5.7],[5,-6.8],[2,-6.7],[-1,-6.7],[-5,-6.7],[-7.6,-6.7]],
    replacesBuildings: ['NL.IMBAG.Pand.0373100000013111'],
    description: 'Vrijstaand kerkje met rieten zadeldak, bakstenen steunberen en een half-ingebouwde ingangstoren met rieten tentdak.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:15.74,towerTipNapM:21.23,bagFootprintM2:131.09},
    sources: [
      'https://vredeskerkje.nl/geschiedenis/',
      'https://www.bergen-nh.nl/fileadmin/Bergen/documenten-per-onderwerp/monumenten/Monumentenlijst-Bergen-NH-2024.pdf#page=2',
      'https://commons.wikimedia.org/wiki/Category:Vredeskerkje_(Bergen_aan_Zee)',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000013111',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
