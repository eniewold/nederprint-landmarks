// Dorpskerk in Aalsmeer. +X loopt van de westtoren naar het rechte koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-aalsmeer';
const origin = [111241,476019];
const angle = .37 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .48;
const base = -.55;
const z = nap => nap - groundNap;

const outline = [
  [16.59,4.26],[12.74,4.26],[12.74,7.37],[4.90,7.38],[4.91,11.72],[-3.51,11.74],
  [-3.53,7.05],[-11.31,7.04],[-11.31,2.91],[-16.93,2.84],[-16.89,-3.44],
  [-11.30,-3.43],[-11.29,-7.61],[-5.27,-7.60],[-5.28,-11.75],[-3.58,-11.69],
  [-3.58,-12.14],[4.84,-12.16],[4.84,-11.72],[10.84,-11.79],[10.71,-7.55],
  [12.74,-7.55],[12.75,-4.46],[16.58,-4.46],
];
const footprint = prism(outline,base,z(46));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(46));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Langskap met drie even hoge dwarse nokken en rechte koorsluiting.
const nave = range(-11.86,-4.59,16.70,4.41,[[.008,1.680,14.56],[.004,-1.685,13.87]]);
const westCross = range(-11.37,-7.67,-2.61,7.10,[[1.631,.012,25.183],[-1.657,-.019,2.995]]);
const middleCrossNorth = range(-3.59,-.60,5.04,11.82,[[1.696,.016,12.722],[-1.715,.014,15.584]]);
const middleCrossSouth = range(-3.62,-12.22,5.06,.21,[[1.743,-.016,12.744],[-1.708,-.003,15.592]]);
const eastCross = range(4.33,-11.88,12.90,7.43,[
  [1.686,.009,-.105],[-1.714,-.025,28.735],[0,1.72,26.80],
]);
const southWestLink = range(-5.41,-11.83,-3.45,-7.40,[[1.778,.001,14.104]]);
const southEastLink = range(4.79,-11.85,10.93,-7.27,[[-.058,1.795,23.964]]);
const southWestPorch = range(-9.18,-7.69,-6.84,-5.27,[[.014,.564,8.816]]);
const church = union([prism(outline,base,z(3.20)),nave,westCross,middleCrossNorth,middleCrossSouth,
  eastCross,southWestLink,southEastLink,southWestPorch]).intersect(footprint);

// De vierkante westtoren uit 1868 met drie geledingen en slanke achtzijdige spits.
const tx = -13.66;
const ty = -.17;
const shaftOutline = [[-16.93,-3.44],[-10.46,-3.43],[-10.45,2.88],[-16.93,2.84]];
const shaft = prism(shaftOutline,base,z(24.50));
const surround = h => rect(tx-h,ty-h,tx+h,ty+h);
function moulding(floor,shoulder,ceiling,h) {
  return hull([...ring3(surround(2.94),z(floor)),...ring3(surround(h),z(shoulder)),
    ...ring3(surround(h),z(ceiling))]);
}
const bands = [
  moulding(8.43,9.21,9.33,3.39),
  moulding(17.80,18.55,18.70,3.41),
  moulding(23.62,24.36,24.55,3.61),
];
const spireOct = r => circle([tx,ty],r,8,Math.PI/8);
const spire = hull([
  ...ring3(spireOct(3.08),z(24.42)),
  ...ring3(spireOct(1.86),z(26.63)),
  [tx,ty,z(38.30)],
]);

function cutProfile([x,y],[nx,ny],profile,depth) {
  const ring = (d,fn) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(fn(h,i)),
  ]);
  return hull([...ring(.23,h=>h),...ring(-depth,(h,i)=>h-(i>=2?1.77*(depth+.23):0))]);
}
function niche(point,normal,width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const rise = apex-spring;
  return cutProfile(point,normal,[[-w,sill],[w,sill],[w,spring],[.70*w,spring+.62*rise],
    [0,apex],[-.70*w,spring+.62*rise],[-w,spring]],depth);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.77*(depth+.23))]);
}
function pier([x,y],[nx,ny],width,reach,knee,top) {
  const profile = [[-.27,base],[reach,base],[reach,z(knee)],[-.19,z(top)]];
  return hull(profile.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}

const piers = [
  pier([-11.26,6.84],[-.70,.71],.91,.54,4.72,6.26),
  pier([-3.48,11.45],[-.64,.77],.91,.49,4.81,6.47),
  pier([4.75,11.47],[.70,.71],.91,.49,4.78,6.47),
  pier([12.60,7.21],[.70,.71],.91,.52,4.50,6.31),
  pier([-11.09,-7.46],[-.75,-.66],.91,.50,4.55,6.10),
  pier([4.56,-11.89],[.72,-.69],.91,.50,4.80,6.37),
  pier([12.57,-7.34],[.75,-.66],.91,.50,4.54,6.26),
];

const relief = [
  niche([-16.91,ty],[-1,0],2.20,.12,3.35,4.55,.54),
  roundNiche([-16.93,ty],[-1,0],15.40,1.04,.43),
  roundNiche([tx,-3.44],[0,-1],15.40,.99,.29),
  roundNiche([tx,2.86],[0,1],15.40,.99,.29),
  niche([16.58,-.12],[1,0],2.24,2.40,8.36,10.38,.46),
  niche([-8.07,-7.61],[0,-1],1.18,.57,2.52,3.07,.26),
];
for (const dy of [-1.85,0,1.85]) {
  relief.push(niche([-16.93,ty+dy],[-1,0],.93,9.82,12.15,12.75,.31));
}
for (const [x,y,ny,sill] of [
  [-6.78,7.05,1,1.84],[.75,11.74,1,2.31],[8.65,7.38,1,2.30],
  [-6.78,-7.61,-1,3.95],[.72,-12.15,-1,2.28],[8.43,-11.75,-1,2.21],
]) {
  const spring = x > 7 && ny < 0 ? 5.18 : 7.98;
  relief.push(niche([x,y],[0,ny],ny>0 ? 3.18 : 2.67,sill,spring,spring+1.85,.39));
}
for (const [x,y,nx,ny] of [
  [-16.93,ty,-1,0],[-10.45,ty,1,0],[tx,-3.44,0,-1],[tx,2.86,0,1],
]) {
  for (const t of [-1.14,1.14]) {
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],1.35,18.89,20.78,21.64,.46));
  }
  relief.push(roundNiche([x,y],[nx,ny],22.94,.76,.26));
}

const model = union([church,shaft,...bands,spire,...piers]).subtract(union(relief));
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
    name: 'Dorpskerk (Aalsmeer)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,0],[-18,4],[-15,7],[-12,8],[-7,10],[-5,13],[0,13],[5,13],
      [8,9],[13,9],[17,7],[20,1],[18,-6],[13,-9],[11,-13],[5,-14],[0,-14],
      [-5,-14],[-10,-10],[-14,-6],[-19,-4]],
    replacesBuildings: ['NL.IMBAG.Pand.0358100021579444'],
    description: 'Zestiende-eeuwse Dorpskerk met drie dwarsbeuken, rechte koorsluiting en westtoren uit 1868.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:14.25,crossRidgeNapM:14.34,
      towerCrownNapM:24.55,towerTipNapM:38.30,bagFootprintM2:532.97},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6826',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-478265.html',
      'https://www.visitaalsmeer.nl/locatie/dorpskerk/',
      'https://aalsmeervandaag.nl/algemeen/kerk-uit-de-steigers',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0358100021579444',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_Aalsmeer_(Dorpskerk)',
    ],
  },
});
