import { downFaces, hull, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'adventkapel-huis-ter-heide';
const origin = [146045, 458269];
const xAxis = [Math.SQRT1_2, -Math.SQRT1_2];
const groundNap = 10.25;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly, nap]) => ring3(poly, z(nap))));
function box(x0, y0, x1, y1, low, high) {
  const polygon = rect(x0, y0, x1, y1);
  return loft([[polygon, low], [polygon, high]]);
}

// Hoofdzaal, lagere noordwestelijke entree en zuidoostelijk risaliet uit de BAG-contour.
const hall = box(-4.75,-8.22,4.27,8.94,floor,16.70);
const entrance = box(-8.68,-4.70,-4.61,5.55,floor,16.10);
const northReturn = box(-5.41,5.40,-4.65,8.88,floor,16.69);
const projection = box(4.16,-2.27,5.35,3.16,floor,16.70);

// Kroonlijsten volgen de drie bouwdelen. De schuine onderkant maakt de rand steunvrij.
function cornice(x0, y0, x1, y1, nap, projectionMetres) {
  const p = projectionMetres;
  const wall = rect(x0, y0, x1, y1);
  const brim = rect(x0-p, y0-p, x1+p, y1+p);
  return loft([[wall,nap-.60],[brim,nap-.28],[brim,nap]]);
}
const mouldings = [
  cornice(-4.75,-8.22,4.27,8.94,16.70,.22),
  cornice(-8.68,-4.70,-4.61,5.55,16.10,.20),
  cornice(-5.41,5.40,-4.65,8.88,16.69,.13),
  cornice(4.16,-2.27,5.35,3.16,16.70,.24),
];
const pediment = hull([4.62,5.54].flatMap(x=>[
  [x,-1.92,z(16.52)],[x,2.77,z(16.52)],[x,.44,z(17.38)],
]));
const mainPilasters = [
  ...[-7.75,-2.43,3.39,8.48].map(y=>box(4.15,y-.38,4.51,y+.38,floor,16.55)),
  box(5.18,-2.23,5.57,-1.43,floor,16.55),
  box(5.18,2.34,5.57,3.14,floor,16.55),
];
const entrancePilasters = [
  box(-8.92,-4.63,-8.53,-3.76,floor,16.09),
  box(-8.92,4.60,-8.53,5.48,floor,16.09),
];

function face(x, y, nx, ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}
function recess(surface, centre, profile, depth) {
  return hull([-depth,.30].flatMap(d=>
    profile.map(([u, nap])=>[...surface(centre+u,d),z(nap+1.24*d)])));
}
function roundHead(surface, centre, width, sill, spring, head, depth) {
  const w = width/2;
  const r = head-spring;
  return recess(surface,centre,[[-w,sill],[w,sill],[w,spring],[.71*w,spring+.71*r],
    [0,head],[-.71*w,spring+.71*r],[-w,spring]],depth);
}
function rectangle(surface, centre, width, bottom, top, depth) {
  const w = width/2;
  return recess(surface,centre,[[-w,bottom],[w,bottom],[w,top],[-w,top]],depth);
}
const frontFace = face(-8.68,.42,-1,0);
const gardenFace = face(4.27,0,1,0);
const projectionFace = face(5.35,.44,1,0);
const openings = [
  roundHead(frontFace,0,1.98,10.48,12.76,13.28,.25),
  ...[-2.65,2.65].map(u=>rectangle(frontFace,u,.84,10.96,12.59,.18)),
  ...[-5.20,4.65,6.70].map(u=>roundHead(gardenFace,u,1.53,11.44,14.22,15.10,.25)),
  roundHead(projectionFace,0,1.71,13.89,14.14,15.17,.23),
];
const volume = union([hall,entrance,northReturn,projection,pediment,
  ...mouldings,...mainPilasters,...entrancePilasters]);
const landmark = volume.subtract(union(openings));
const parts = landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported = downFaces(landmark,base);
if (unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Adventkapel (Huis ter Heide)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10.24,-3.78],[-10.22,-1.62],[-10.24,.49],[-10.23,2.62],[-10.19,4.68],
      [-6.68,6.34],[-6.67,8.55],[-5.21,10.27],[-2.75,10.26],[-.32,10.27],[2.12,10.28],[4.12,10.27],
      [5.66,8.31],[5.67,5.75],[6.79,2.58],[6.81,.48],[6.79,-1.61],[5.63,-4.88],[5.69,-7.53],
      [3.74,-9.61],[1.33,-9.62],[-1.11,-9.61],[-3.61,-9.60],[-6.05,-7.69],[-6.30,-6.18]],
    replacesBuildings:['NL.IMBAG.Pand.0355100000725355'],
    description:'Voormalige oranjerie van Oud Zandbergen met twee platte dakniveaus, een uitgebouwde entree en een tuingevel met boogvensters en fronton.',
    realWorld:{
      address:'Amersfoortseweg 18h, Huis ter Heide',formerUse:'Oranjerie van Oud Zandbergen',
      bagFootprintM2:203.82,groundNapM:groundNap,entranceRoofNapM:16.10,mainRoofNapM:16.70,
      estimatedCornicePedimentNapM:17.38,
    },
    sources:[
      'https://www.adventkapelhth.com/contact',
      'https://www.adventkapelhth.com/verhuur',
      'https://www.landgoedoudzandbergen.nl/over-het-landgoed/historie/',
      'https://rondje-om-de-kerk.blogspot.com/2023/09/adventkapel-huis-ter-heide.html',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000725355',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
