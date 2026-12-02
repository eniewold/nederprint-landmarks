// Nieuwendammerkerk aan het Brede Kerkepad. +X loopt van het westportaal naar de rechte sluiting.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwendammerkerk-amsterdam';
const origin = [124612,489417];
const angle = -5.50 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.48;
const base = -.60;
const z = nap => nap - groundNap;

const navePlan = [[-7.20,-5.79],[11.56,-5.79],[11.57,-2.67],[12.47,-2.67],
  [12.47,2.84],[11.57,2.84],[11.57,5.95],[-7.20,5.96]];
function roofed(plan,planes) {
  let solid = prism(plan,base,z(30));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const nave = roofed(navePlan,[[.002,.637,11.210],[.005,-.628,11.259]]);

// Beide torengeledingen hebben vier puntvormige lijsten.
const lower = prism([[-11.68,-2.40],[-6.93,-2.40],[-6.93,2.56],[-11.68,2.55]],base,z(12.12));
const [tx,ty] = [-8.85,.38];
const upper = prism(rect(tx-1.64,ty-1.61,tx+1.64,ty+1.61),z(12.18),z(16.76));

function pointedCrown([x,y],halfX,halfY,eave,tip) {
  const centre = rect(x-halfX+.21,y-halfY+.21,x+halfX-.21,y+halfY-.21);
  const brim = rect(x-halfX-.12,y-halfY-.12,x+halfX+.12,y+halfY+.12);
  const shoulder = hull([
    ...ring3(centre,z(eave-.89)),...ring3(brim,z(eave-.25)),...ring3(brim,z(tip+.05)),
  ]);
  const sx = (tip-eave)/(halfX+.12), sy = (tip-eave)/(halfY+.12);
  const xGables = roofed(brim,[[sx,0,tip-sx*x],[-sx,0,tip+sx*x]]);
  const yGables = roofed(brim,[[0,sy,tip-sy*y],[0,-sy,tip+sy*y]]);
  return shoulder.intersect(union([xGables,yGables]));
}
const lowerCrown = pointedCrown([-9.27,.076],2.42,2.49,12.12,14.01);
const upperCrown = pointedCrown([tx,ty],1.64,1.61,16.76,18.16);
const spire = hull([
  ...ring3(circle([tx,ty],1.47,8,Math.PI/8),z(17.34)),[tx,ty,z(26.15)],
]);

function sillBand(x0,x1,y,side,height) {
  const low = rect(x0,y+(side>0?-.34:.02),x1,y+(side>0?-.02:.34));
  const top = rect(x0,y+(side<0?-.21:-.32),x1,y+(side>0?.21:.32));
  return hull([...ring3(low,z(height-.39)),...ring3(top,z(height+.07)),...ring3(top,z(height+.22))]);
}
const cornices = [
  sillBand(-7.20,11.54,-5.79,-1,2.88),sillBand(-7.20,11.54,5.95,1,2.88),
  sillBand(-11.56,-7.2,-2.40,-1,4.90),sillBand(-11.56,-7.20,2.55,1,4.90),
];

// De hoeklisenen staan in de gevel en dragen de doorlopende torenrand.
const cornerPilasters = [];
for (const x of [-11.47,-7.25]) {
  for (const y of [-2.30,2.45]) {
    cornerPilasters.push(prism(rect(x-.45,y-.27,x+.45,y+.27),base,z(12.05)));
  }
}

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const profile = [[-width/2,sill],[width/2,sill]];
  for (let i=0;i<=8;i++) {
    const t=Math.PI*i/8;
    profile.push([Math.cos(t)*width/2,spring+Math.sin(t)*rise]);
  }
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.82*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.82*(depth+.23))]);
}
const relief = [
  niche([-11.68,.08],[-1,0],1.62,-.51,2.55,.91,.44),
  niche([-5.98,-5.79],[0,-1],1.07,-.41,1.62,.65,.31),
  niche([12.47,.10],[1,0],1.48,-.39,2.13,.77,.31),
];
for (const x of [-4.07,2.10,8.35]) {
  relief.push(niche([x,-5.79],[0,-1],2.34,2.00,4.79,1.49,.42));
  relief.push(niche([x,5.95],[0,1],2.34,2.07,4.76,1.47,.42));
}
for (const [x,y,nx,ny] of [
  [-11.68,.08,-1,0],[-9.29,-2.40,0,-1],[-9.29,2.55,0,1],[-6.96,.08,1,0],
]) {
  if (nx!==1) {
    relief.push(niche([x,y],[nx,ny],2.60,8.35,11.53,1.20,.20));
    relief.push(niche([x,y],[nx,ny],1.38,8.53,10.75,.78,.62));
    relief.push(niche([x,y],[nx,ny],2.08,4.88,7.23,1.23,.16));
    for (const t of [-.49,.49]) {
      relief.push(niche([x-ny*t,y+nx*t],[nx,ny],.78,4.94,7.01,.70,.41));
    }
  }
}
for (const [x,y,nx,ny] of [
  [tx-1.64,ty,-1,0],[tx+1.64,ty,1,0],[tx,ty-1.61,0,-1],[tx,ty+1.61,0,1],
]) {
  relief.push(niche([x,y],[nx,ny],1.94,13.78,16.13,1.03,.22));
  relief.push(roundNiche([x,y],[nx,ny],16.03,.51,.45));
}

const model = union([nave,lower,upper,lowerCrown,upperCrown,spire,...cornerPilasters,...cornices])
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
    name: 'Nieuwendammerkerk (Amsterdam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-14,-3],[-13,0],[-13,3],[-8,-7],[-5,-6.8],[-2,-6.8],[1,-6.8],
      [4,-6.8],[7,-6.8],[10,-6.8],[13,-6.4],[14,-3],[14,0],[14,3],[-7,7]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012144206'],
    description: 'Waterstaatskerk uit 1849 met rechte sluiting, rondboogvensters en een gerestaureerde fronttoren met dubbele puntlijsten en achtzijdige spits.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:11.26,lowerTowerGableNapM:14.01,
      upperTowerGableNapM:18.16,towerTipNapM:26.15,bagFootprintM2:247.34},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/508536',
      'https://nieuwendammerkerk.nl/gebouwen-nieuwendammerkerk/',
      'https://www.protestantsamsterdam.nl/kerk/nieuwendammerkerk/',
      'https://www.rodi.nl/amsterdam-noord/historie/410131/eind-1500-begin1600-werd-in-nieuwendam-al-een-kerkje-gebouwd',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012144206',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Nieuwendammerkerk',
    ],
  },
});
