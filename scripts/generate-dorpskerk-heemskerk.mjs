// Dorpskerk in Heemskerk. +X loopt vanaf de middeleeuwse westtoren naar het schip.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-heemskerk';
const origin = [106413,502762];
const angle = 11.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.84;
const base = -.72;
const z = nap => nap - groundNap;

const navePlan = [[-8.94,-7.97],[12.41,-7.97],[12.41,1.34],[-8.99,1.38]];
const chapelPlan = [[3.81,-2.16],[11.68,-2.16],[11.65,8.04],[3.81,8.00]];
const towerPlan = [[-14.49,-6.56],[-8.78,-6.43],[-8.91,-.16],[-14.63,-.23]];
const navePlanes = [[-.006,1.550,22.568],[.007,-1.495,12.169]];
const chapelPlanes = [[1.947,.016,.443],[-1.952,-.011,30.611]];

function roofed(plan, planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

function roofEdge(a,b,[u,v,c],width) {
  const centre = [(a[0]+b[0])/2,(a[1]+b[1])/2];
  const d = [b[0]-a[0],b[1]-a[1]];
  const n = Math.hypot(...d);
  const inward = [-d[1]/n,d[0]/n];
  return hull([a,b].flatMap(([x,y])=>{
    const h = u*x+v*y+c;
    return [
      [x+inward[0]*.15,y+inward[1]*.15,z(h-.77)],
      [x-inward[0]*width,y-inward[1]*width,z(h-.17)],
      [x-inward[0]*width,y-inward[1]*width,z(h+.03)],
      [x+(centre[0]-x)*.015+inward[0]*.19,
        y+(centre[1]-y)*.015+inward[1]*.19,z(h+.09)],
    ];
  }));
}

const nave = roofed(navePlan,navePlanes);
const chapel = roofed(chapelPlan,chapelPlanes);
const eaves = [
  roofEdge(navePlan[0],navePlan[1],navePlanes[0],.18),
  roofEdge(navePlan[2],navePlan[3],navePlanes[1],.18),
  roofEdge(chapelPlan[1],chapelPlan[2],chapelPlanes[1],.19),
  roofEdge(chapelPlan[3],chapelPlan[0],chapelPlanes[0],.19),
];
const eastFinial = hull([
  ...ring3(rect(12.01,-3.65,12.39,-3.18),z(15.85)),
  ...ring3(rect(12.05,-3.59,12.39,-3.24),z(17.67)),
]);
const chapelFinial = hull([
  ...ring3(rect(7.46,7.53,7.92,8.018),z(14.20)),
  ...ring3(rect(7.48,7.56,7.89,8.015),z(16.34)),
]);
const chimney = prism(rect(.15,-3.74,.65,-3.15),z(16.45),z(17.91));

const tower = prism(towerPlan,base,z(27.73));
const centre = [-11.48,-3.35];
const towerTop = [ -11.16,-3.18 ];
function offsetTower(scale) {
  return towerPlan.map(p=>p.map((a,i)=>centre[i]+(a-centre[i])*scale));
}
function octagon([x,y],halfX,halfY,clip) {
  return [[-halfX+clip,-halfY],[halfX-clip,-halfY],[halfX,-halfY+clip],
    [halfX,halfY-clip],[halfX-clip,halfY],[-halfX+clip,halfY],[-halfX,halfY-clip],
    [-halfX,-halfY+clip]].map(([u,v])=>[x+u,y+v]);
}
const cornice = hull([
  ...ring3(offsetTower(.988),z(26.87)),
  ...ring3(offsetTower(1.054),z(27.43)),
  ...ring3(offsetTower(1.053),z(27.71)),
]);
const squinch = hull([
  ...ring3(offsetTower(1.040),z(27.39)),
  ...ring3(octagon(centre,2.50,2.61,.71),z(29.48)),
]);
const masonrySpire = hull([
  ...ring3(octagon(centre,2.44,2.55,.72),z(29.32)),
  ...ring3(octagon([-11.22,-3.25],.54,.56,.16),z(44.24)),
]);
const spireTip = hull([
  ...ring3(octagon([-11.22,-3.25],.534,.554,.159),z(44.12)),
  [...towerTop,z(47.59)],
]);

// De top van ieder negatief volume helt omlaag naar binnen zodat de boog wordt geprint zonder onderbouw.
function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=true) {
  const r = width/2;
  const shape=[[-r,sill],[r,sill],[r,spring]];
  if (rise && pointed) {
    shape.push([r*.64,spring+.58*rise],[0,spring+rise],[-r*.64,spring+.58*rise]);
  } else if (rise) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,2.15*(depth+.22))]);
}

const relief = [];
for (const x of [-4.84,-.46,3.94,8.31]) {
  relief.push(niche([x,-7.97],[0,-1],1.18,5.98,8.18,.88,.40));
}
for (const x of [-5.72,-.63]) {
  relief.push(niche([x,1.37],[0,1],1.18,5.98,8.14,.86,.40));
}
relief.push(
  niche([-2.65,-7.97],[0,-1],1.13,3.01,4.14,.55,.38),
  niche([12.41,-3.34],[1,0],1.15,5.63,8.31,.82,.39),
  niche([12.41,-3.38],[1,0],.76,13.07,14.01,.26,.28),
  niche([3.81,3.32],[-1,0],1.04,3.45,5.11,0,.35),
  niche([3.81,6.31],[-1,0],1.06,3.45,5.11,0,.35),
  niche([11.66,3.38],[1,0],1.04,3.45,5.09,0,.33),
  niche([11.66,6.18],[1,0],1.08,3.45,5.11,0,.33),
  niche([7.73,8.02],[0,1],.81,10.64,11.87,.18,.27),
  niche([7.71,8.02],[0,1],1.57,5.47,9.50,.97,.46),
  niche([-14.57,-3.31],[-1,0],1.49,2.77,4.50,.78,.45),
  niche([-14.55,-3.30],[-1,0],.47,8.44,11.02,.37,.31),
  niche([-14.57,-3.35],[-1,0],.45,16.50,17.90,.26,.27),
);

for (let i=0;i<towerPlan.length;i++) {
  const a=towerPlan[i];
  const b=towerPlan[(i+1)%towerPlan.length];
  const d=[b[0]-a[0],b[1]-a[1]];
  const l=Math.hypot(...d);
  const n=[d[1]/l,-d[0]/l];
  const along=t=>[a[0]+d[0]*t,a[1]+d[1]*t];
  const bayWidth=l*.275;
  for (const t of [.2,.5,.8]) {
    relief.push(
      niche(along(t),n,bayWidth,16.08,19.65,.53,.18,false),
      niche(along(t),n,bayWidth,20.36,25.24,.90,.23),
    );
  }
  for (const t of [.41,.59]) {
    relief.push(niche(along(t),n,.92,22.10,24.07,.72,.48));
  }
}

// De wijzerplaat vormt reliëf in de noordelijke, licht hellende wang van de spitsvoet.
const dial = hull([
  ...circle([-11.52,28.92],.70,24).map(([x,h])=>[x,-.59,z(h)]),
  ...circle([-11.52,28.79],.71,24).map(([x,h])=>[x,-.93,z(h)]),
  [-11.52,-.20,z(28.89)],
]);

const model = union([nave,chapel,...eaves,eastFinial,chapelFinial,chimney,tower,cornice,squinch,
  masonrySpire,spireTip,dial]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Dorpskerk (Heemskerk)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-8],[-20,-4],[-20,0],[-20,4],[-20,8],[-16,10],[-12,10],[-8,10],
      [-4,10],[0,11],[4,14],[8,14],[12,14],[17,9],[17,5],[17,0],[17,-5],[17,-9],
      [12,-12],[8,-12],[4,-12],[0,-12],[-4,-12],[-8,-12],[-12,-12],[-17,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0396100000094270'],
    description: 'Zeventiende-eeuwse zaalkerk met noordkapel en middeleeuwse westtoren met steile gemetselde spits.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:17.27,northChapelRidgeNapM:15.53,
      towerTipNapM:47.59,bagFootprintM2:287.04},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/21207',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/21205',
      'https://www.pknheemskerk.nl/dorpskerk',
      'https://www.historischekringheemskerk.nl/dorpskerk-en-kerkhof/',
      'https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Heemskerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0396100000094270',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
