// Schellingwouderkerk aan de Wijkergouw. +X loopt van het westportaal naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'schellingwouderkerk-amsterdam';
const origin = [126282,488494];
const angle = 12.47 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.25;
const base = -.55;
const z = nap => nap - groundNap;

const hallPlan = [[-6.64,-4.42],[7.61,-4.42],[10.92,-2.51],[10.92,2.20],[7.63,4.07],[-6.64,4.08]];
function roofed(plan,planes) {
  let solid = prism(plan,base,z(22));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

// Zadeldak en schildvlakken boven het driezijdig gesloten koor.
const church = roofed(hallPlan,[
  [-.023,1.016,11.113],[-.007,-1.014,10.772],[-.591,-1.008,15.257],[-1.097,.156,19.036],
]);
const porch = roofed([[-9.03,-1.28],[-6.53,-1.28],[-6.53,1.03],[-9.01,1.02]],[
  [0,1.48,5.69],[0,-1.48,5.27],
]);
const chimney = prism(rect(9.54,.56,10.47,1.49),z(7.13),z(8.82));

// Ingebouwde klokkentoren met brede kroonlijst, leien spits en vier hoekobelisken.
const [tx,ty] = [-5.39,-.10];
const shaft = prism(rect(-6.78,-1.59,-3.95,1.39),base,z(14.03));
const crown = hull([
  ...ring3(rect(-6.74,-1.54,-4.00,1.34),z(13.45)),
  ...ring3(rect(-7.12,-1.93,-3.62,1.73),z(14.02)),
  ...ring3(rect(-7.12,-1.93,-3.62,1.73),z(14.18)),
]);
const spire = hull([
  ...ring3(circle([tx,ty],.86,8,Math.PI/8),z(14.06)),[tx,ty,z(19.25)],
]);
const ornaments = [];
for (const x of [-6.64,-4.10]) {
  for (const y of [-1.46,1.25]) {
    const plinth = rect(x-.45,y-.45,x+.45,y+.45);
    ornaments.push(hull([...ring3(plinth,z(14.08)),...ring3(plinth,z(14.25)),[x,y,z(15.43)]]));
  }
}

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.25,base],[reach,base],[reach,z(knee)],[-.11,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-6.10,-2.18,2.38,7.24]) {
  piers.push(pier([x,-4.42],[0,-1],.91,.24,5.74,6.42));
  piers.push(pier([x,4.08],[0,1],.91,.20,5.74,6.39));
}
piers.push(
  pier([10.88,-2.49],[.87,-.49],.91,.21,5.71,6.41),
  pier([10.88,2.18],[.87,.49],.91,.21,5.71,6.38),
);

const stairOrigin = [9.28,-3.46];
const stairNormal = [.50,-.866];
const stairPart = (d0,d1,height) => {
  const [x,y] = stairOrigin, [nx,ny] = stairNormal;
  const width = .643-.007*height;
  return prism([[d0,-width],[d1,-width],[d1,width],[d0,width]].map(([d,t])=>[
    x+d*nx-t*ny,y+d*ny+t*nx,
  ]),base,z(height));
};
const sideSteps = [
  stairPart(-.20,1.85,.30),stairPart(-.20,1.30,.72),stairPart(-.20,.76,1.19),
];
const porchStep = prism(rect(-9.43,-.97,-8.71,.70),base,z(.35));

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const profile = [[-width/2,sill],[width/2,sill]];
  for (let i=0;i<=8;i++) {
    const t=Math.PI*i/8;
    profile.push([Math.cos(t)*width/2,spring+Math.sin(t)*rise]);
  }
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.85*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.82*(depth+.23))]);
}
const relief = [
  niche([-9.03,-.12],[-1,0],1.28,.34,2.73,.62,.48),
  niche([-6.66,-2.91],[-1,0],1.22,3.35,5.13,.73,.30),
  niche([-6.66,2.53],[-1,0],1.22,3.35,5.13,.73,.30),
  niche([-6.78,-.10],[-1,0],1.20,5.03,7.18,.75,.30),
  niche(stairOrigin,stairNormal,1.15,1.15,2.96,.14,.35),
  niche(stairOrigin,stairNormal,1.13,3.51,5.13,.72,.36),
  niche([9.23,3.16],[.49,.87],1.20,3.04,5.05,.72,.34),
  niche([10.92,-.13],[1,0],1.20,2.48,5.00,.75,.38),
  niche([10.92,-.13],[1,0],.93,6.08,6.76,.14,.24),
];
for (const x of [-4.28,.39,5.03]) {
  relief.push(niche([x,-4.42],[0,-1],1.27,3.31,5.07,.75,.35));
  relief.push(niche([x,4.08],[0,1],1.27,3.32,5.11,.75,.35));
}
for (const [x,y,nx,ny] of [
  [-6.78,ty,-1,0],[-3.95,ty,1,0],[tx,-1.59,0,-1],[tx,1.39,0,1],
]) {
  for (const t of [-.54,.54]) {
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],.70,10.14,11.33,.38,.35));
  }
  relief.push(roundNiche([x,y],[nx,ny],12.94,.55,.31));
}

const model = union([church,porch,chimney,shaft,crown,spire,...ornaments,...piers,...sideSteps,porchStep])
  .subtract(union(relief));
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
    name: 'Schellingwouderkerk (Amsterdam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-11,0],[-10,2],[-9,-3],[-8,-5],[-5,-5.7],[-2,-5.7],[1,-5.7],[4,-5.7],
      [7,-5.7],[9,-4.5],[11,-4],[12,-2],[12,0],[11,4],[9,5],[7,5.4],[4,5.4],[1,5.4],
      [-2,5.4],[-5,5.4],[-8,4.7]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012097194'],
    description: 'Witgepleisterde zaalkerk in Schellingwoude met driezijdige sluiting, voorportaal en achtzijdige spits tussen vier hoekobelisken.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:10.99,towerCrownNapM:14.18,
      towerTipNapM:19.25,chimneyTopNapM:8.82,bagFootprintM2:148.51},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/508538',
      'https://stadsherstel.nl/monumenten/de-schellingwouderkerk/',
      'https://stadsherstel.nl/eventlocatie/schellingwouderkerk/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012097194',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Schellingwoude_church',
    ],
  },
});
