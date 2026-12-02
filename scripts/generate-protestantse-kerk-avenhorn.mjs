// De Groene Toren in Avenhorn. +X loopt van het westfront naar de vijfzijdige sluiting.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-avenhorn';
const origin = [125310,514675];
const angle = 18.85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.05;
const base = -.55;
const z = nap => nap - groundNap;

const outline = [[-8.92,-5.63],[8.86,-5.64],[11.37,-3.84],[12.21,-1.83],[12.21,.42],
  [11.36,2.84],[9.19,5.08],[-8.92,5.08]];
function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

// De zijden van de vijfhoekige sluiting dragen afzonderlijke dakschilden.
const church = roofed(outline,[
  [0,1.280,12.416],[-.013,-1.106,11.618],
  [-1.694,-.624,26.706],[-1.356,.860,23.831],
]);

// De houten dakruiter uit 1914 staat boven de bakstenen westgevel.
const [tx,ty] = [-7.03,-.26];
const shaft = prism(rect(-8.90,-1.83,-5.24,1.40),z(9.37),z(14.86));
const crown = hull([
  ...ring3(rect(-8.86,-1.79,-5.28,1.36),z(14.30)),
  ...ring3(rect(-9.10,-2.03,-5.05,1.62),z(14.82)),
  ...ring3(rect(-9.10,-2.03,-5.05,1.62),z(14.97)),
]);
const steeple = hull([
  ...ring3(rect(-9.04,-1.98,-5.10,1.57),z(14.90)),[tx,ty,z(18.19)],
]);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.25,base],[reach,base],[reach,z(knee)],[-.11,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-7.85,-3.72,.92,5.31,8.52]) {
  piers.push(pier([x,-5.64],[0,-1],.91,.26,4.27,5.43));
  piers.push(pier([x,5.08],[0,1],.91,.25,4.27,5.55));
}
piers.push(
  pier([-8.91,-1.71],[-1,0],.92,.38,6.52,7.83),
  pier([-8.91,1.22],[-1,0],.92,.37,6.50,7.81),
  pier([11.28,-3.77],[.78,-.63],.92,.25,4.71,5.37),
  pier([12.15,-1.77],[.98,-.21],.92,.26,4.82,5.51),
  pier([12.15,.42],[.98,.20],.92,.25,4.80,5.49),
  pier([11.31,2.79],[.78,.63],.92,.25,4.69,5.48),
);

const entryStep = union([
  prism(rect(-9.67,-1.03,-8.71,.56),base,z(-.53)),
  prism(rect(-9.31,-.98,-8.70,.52),base,z(-.28)),
]);
function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    shape.push([r*.68,spring+.58*rise],[0,spring+rise],[-r*.68,spring+.58*rise]);
  } else {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.85*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring=(d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.84*(depth+.23))]);
}

const relief = [
  niche([-8.92,-.27],[-1,0],1.53,-.30,1.70,.52,.45),
  niche([-8.92,-.27],[-1,0],1.68,2.44,6.60,1.32,.42,true),
  niche([-8.92,-3.55],[-1,0],1.36,2.52,4.74,1.17,.37,true),
  niche([-8.92,3.04],[-1,0],1.36,2.56,4.75,1.14,.37,true),
  roundNiche([-8.92,-.27],[-1,0],9.48,.46,.29),
  niche([tx,-1.83],[0,-1],1.31,10.15,11.18,.12,.19),
  roundNiche([tx,-1.83],[0,-1],10.75,.48,.32),
  niche([12.21,-.68],[1,0],1.01,1.27,4.42,.73,.32,true),
];
for (const x of [-5.71,-1.33,2.99,7.19]) {
  relief.push(niche([x,-5.64],[0,-1],1.31,1.87,4.24,.75,.34,true));
  relief.push(niche([x,5.08],[0,1],1.31,1.91,4.31,.75,.35,true));
}
for (const [x,y,nx,ny] of [[10.14,-4.75,.58,-.81],[11.77,-2.86,.92,-.39],
  [11.75,1.63,.93,.35],[10.23,4.02,.72,.69]]) {
  relief.push(niche([x,y],[nx,ny],1.10,1.82,4.20,.69,.33,true));
}
for (const [x,y,nx,ny] of [[-8.90,ty,-1,0],[-5.24,ty,1,0],[tx,-1.83,0,-1],[tx,1.40,0,1]]) {
  for (const t of [-.70,.70]) {
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],.91,12.13,13.83,.56,.47));
  }
}
const model = union([church,shaft,crown,steeple,entryStep,...piers]).subtract(union(relief));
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
    name: 'Protestantse Kerk / De Groene Toren (Avenhorn)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-10,3],[-10,-3],[-8,-7],[-5,-7],[-2,-7],[1,-7],[4,-7],[7,-7],
      [10,-5.5],[12,-4],[13.2,-2],[13.2,0],[10.5,5.6],[7,6.35],[4,6.35],[1,6.35],
      [-2,6.35],[-5,6.35],[-8,6.35]],
    replacesBuildings: ['NL.IMBAG.Pand.1598100000004114'],
    description: 'De Groene Toren aan het West, een zaalkerk uit 1642 met vijfzijdige koorsluiting en houten geveltoren uit 1914.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:12.03,towerCrownNapM:14.97,
      towerTipNapM:18.19,bagFootprintM2:216.36},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38767',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38768',
      'https://cuatro.sim-cdn.nl/koggenland/uploads/kerkenvisie_koggenland.pdf#page=78',
      'https://koggenland.protestantsekerk.net/avenhorn',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000004114',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Avenhorn)',
    ],
  },
});
