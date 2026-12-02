// Sint-Martinuskerk Dommelen. +X loopt vanaf de Bergstraat naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-martinuskerk-valkenswaard';
const origin = [158385, 373339];
const angle = -35.35 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 23.88;
const base = -.60;
const z = nap => nap - groundNap;

const outline = [
  [16.24,13.97],[13.78,15.24],[1.84,14.85],[1.84,13.97],[.47,13.98],
  [.45,11.15],[1.83,11.14],[1.83,10.32],[.70,10.33],[-.16,9.45],[-.23,8.18],
  [-17.21,8.18],[-17.93,8.85],[-18.48,8.27],[-17.94,7.74],[-17.99,5.85],
  [-18.68,5.79],[-18.66,.64],[-17.90,.63],[-17.94,-5.88],[-19.63,-5.86],
  [-19.66,-8.63],[-17.96,-8.57],[-17.99,-12.72],[-7.04,-12.79],[-7.02,-10.24],
  [-10.29,-10.25],[-10.23,-2.00],[1.70,-1.88],[1.68,-4.45],[.40,-4.45],
  [.39,-7.06],[1.74,-7.06],[1.73,-8.28],[13.95,-8.36],[16.32,-7.18],
  [16.34,-2.72],[19.08,-1.77],[21.06,3.48],[19.17,8.50],[15.20,11.10],[16.16,11.39],
];
const footprint = prism(outline,base,z(59));

function roofed(plan, planes) {
  let solid = prism(plan,base,z(59));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Hoge schipkap, aansluitende lagere steekkap en meerhoekige koorsluiting.
const nave = range(-18.06,-2.23,9.27,8.73,[
  [.011,-1.695,48.159],[-.004,1.700,37.195],
]);
const frontGable = range(-18.03,-2.28,-17.38,8.22,[
  [.008,-1.72,48.52],[-.006,1.71,37.38],
]);
const transept = range(1.61,-4.08,9.33,11.53,[
  [1.709,.014,30.802],[-1.772,-.022,49.951],
]);
const northGable = range(1.76,10.48,9.12,11.56,[
  [1.709,.041,30.663],[-1.756,.052,49.242],
]);
const southGable = range(1.63,-4.04,9.38,-3.48,[
  [1.709,-.005,30.904],[-1.788,-.10,49.826],
]);
const choir = roofed([
  [8.52,-.96],[12.35,-1.08],[14.68,1.28],[15.94,1.86],
  [17.24,4.22],[16.79,5.55],[15.28,7.11],[14.60,7.86],[8.46,7.83],
],[
  [-.045,1.716,34.955],[-.041,-1.728,46.328],
  [-1.536,-1.134,65.297],[-1.643,.665,60.468],
]);

// Lage straalkapellen, hogere schildkappen en de platte sacristie.
const northLowChapel = range(1.78,10.12,9.85,15.34,[
  [.008,-.995,43.859],[.021,.889,20.318],[.990,.002,27.125],
]);
const southLowChapel = range(1.63,-8.37,9.86,-3.46,[
  [.016,-.978,25.718],[.010,.972,37.132],[.929,.033,27.426],
]);
const northHighChapel = roofed([
  [8.41,9.67],[14.94,9.71],[16.33,11.28],[16.31,14.03],[13.80,15.29],[8.40,15.11],
],[
  [-.049,-1.648,54.620],[-1.326,-1.137,66.141],[1.548,-.015,16.672],
  [-1.631,1.378,39.780],[-.061,1.795,12.143],
]);
const southHighChapel = roofed([
  [8.51,-8.45],[13.95,-8.46],[16.40,-7.23],[16.40,-2.73],
  [15.05,-2.82],[8.52,-4.45],
],[
  [-.05,1.681,43.956],[-.042,-1.717,24.104],[1.522,-.005,16.484],
  [-1.312,1.016,57.659],[-1.619,-.834,51.612],
]);
const choirChapelsLink = [
  range(8.42,6.57,15.24,11.01,[[.007,-.754,38.632]]),
  range(8.67,-4.58,14.56,-.39,[[.04,.771,33.296]]),
];
const vestry = roofed([
  [13.75,-3.66],[16.38,-2.76],[19.12,-1.78],[21.09,3.49],
  [19.22,8.52],[15.03,11.18],[13.84,10.75],[13.78,1.25],
  [12.85,.52],[12.84,-.56],[13.76,-1.62],
],[[-.006,0,27.676]]);
const entranceAndConfessionals = [
  range(-.28,8.11,2.70,10.96,[[-.017,-.028,27.322]]),
  range(.38,11.13,2.07,14.88,[[-.017,-.029,27.323]]),
  range(.36,-7.94,2.20,-4.36,[[-.015,.007,26.914]]),
];

// Platgedekte voorbouw en de glazen verbindingspoort aan de straatkant.
const frontAnnex = range(-19.68,-12.85,-6.98,-1.89,[[-.017,-.009,27.006]]);
const gate = range(-19.68,-8.65,-17.45,-5.78,[
  [.279,1.282,43.593],[.094,-1.197,22.003],
]);

const foundation = prism(outline,base,z(25.44));
const body = union([foundation,nave,frontGable,transept,northGable,southGable,choir,
  northLowChapel,southLowChapel,northHighChapel,southHighChapel,...choirChapelsLink,
  vestry,...entranceAndConfessionals,frontAnnex,gate]).intersect(footprint);

// De deels ingebouwde vierkante toren draagt een smalle achtzijdige leien spits.
const [tx,ty] = [-16.10,3.22];
const shaftFoot = [[-18.66,.63],[-13.10,.66],[-13.09,5.86],[-18.68,5.79]];
const tower = prism(shaftFoot,base,z(47.89));
const cornice = hull([
  ...ring3(rect(-18.57,.79,-13.21,5.70),z(47.38)),
  ...ring3(rect(-18.82,.54,-13.01,5.96),z(47.82)),
  ...ring3(rect(-18.81,.55,-13.02,5.95),z(48.07)),
]);
const oct = r => circle([tx,ty],r,8,Math.PI/8);
const spire = hull([
  ...ring3(oct(1.30),z(48.02)),...ring3(oct(1.15),z(48.52)),
  [tx,ty,z(55.76)],
]);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.27,base],[reach,base],[reach,z(knee)],[-.22,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-17.46,-13.68,-9.93,-6.19,-2.43,1.33]) {
  piers.push(pier([x,8.17],[0,1],.93,.48,30.32,32.85));
  piers.push(pier([x,-2.00+(x+10.2)*.010],[0,-1],.93,.43,30.38,32.84));
}
piers.push(
  pier([-17.88,7.92],[-.71,.71],.94,.76,32.19,33.43),
  pier([-17.96,-1.94],[-.71,-.71],.92,.70,32.16,33.40),
  pier([2.11,10.91],[0,1],.95,.36,31.29,33.05),
  pier([8.74,10.91],[0,1],.95,.45,31.19,32.98),
  pier([2.14,-3.79],[0,-1],.95,.42,31.31,33.26),
  pier([8.85,-3.79],[0,-1],.95,.42,31.25,33.18),
  pier([16.90,3.93],[1,0],.93,.36,33.31,34.57),
  pier([15.76,1.92],[.86,-.51],.93,.33,33.32,34.65),
  pier([15.79,6.45],[.84,.54],.94,.37,33.31,34.65),
);
const chimney = prism(rect(15.85,2.93,16.77,3.88),z(27.30),z(39.12));

function recess([x,y],[nx,ny],profile,depth) {
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,1.56*(depth+.25))]);
}
function niche(at,normal,width,sill,spring,apex,depth=.34) {
  const w = width/2;
  return recess(at,normal,[[-w,sill],[w,sill],[w,spring],
    [.65*w,spring+.58*(apex-spring)],[0,apex],
    [-.65*w,spring+.58*(apex-spring)],[-w,spring]],depth);
}
function lens([x,y],[nx,ny],height,r,depth) {
  const ring = (d,radius,drop) => circle([0,height-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,r*.88,1.59*(depth+.22))]);
}

const relief = [
  niche([-18.67,3.22],[-1,0],2.20,23.99,27.69,29.03,.47),
  niche([-18.67,3.22],[-1,0],2.03,29.85,34.64,36.57,.47),
  niche([-17.99,6.86],[-1,0],.97,27.98,30.59,32.05,.34),
  niche([-17.98,-.38],[-1,0],.99,27.85,30.58,32.04,.34),
  niche([-19.64,-7.26],[-1,0],1.68,24.01,26.10,26.95,.37),
  niche([-17.98,-10.83],[-1,0],1.00,24.90,25.92,26.49,.33),
  niche([5.44,11.53],[0,1],2.31,33.92,36.57,38.12,.47),
  niche([5.45,-4.05],[0,-1],2.22,33.87,36.48,38.09,.45),
  lens([3.62,14.92],[0,1],27.48,.57,.30),lens([6.91,15.02],[0,1],27.48,.57,.30),
  lens([3.60,-8.30],[0,-1],27.49,.57,.30),lens([6.86,-8.34],[0,-1],27.49,.57,.30),
  niche([11.46,15.17],[0,1],1.26,25.42,28.12,29.09,.37),
  niche([13.67,15.23],[0,1],1.26,25.44,28.09,29.13,.37),
  niche([11.43,-8.34],[0,-1],1.28,25.42,28.13,29.15,.38),
  niche([13.42,-8.36],[0,-1],1.26,25.44,28.13,29.13,.38),
  niche([19.98,6.36],[.936,.353],1.05,24.91,25.87,26.39,.31),
  niche([19.96,.55],[.935,-.355],1.05,24.91,25.87,26.39,.31),
];
for (const x of [-15.59,-11.81,-8.07,-4.31,-.57]) {
  relief.push(niche([x,8.18],[0,1],1.70,26.29,30.07,31.62,.45));
  relief.push(niche([x,-2.00+(x+10.2)*.010],[0,-1],1.72,27.68,30.14,31.58,.44));
}
for (const [x,y,nx,ny] of [
  [-18.68,ty,-1,0],[-13.10,ty,1,0],[tx,.64,0,-1],[tx,5.83,0,1],
]) {
  relief.push(recess([x,y],[nx,ny],[[-.66,45.83],[.66,45.83],
    [.66,47.02],[-.66,47.02]],.32));
  if (nx !== 1) {
    for (const d of [-.78,.78]) {
      relief.push(niche([x-ny*d,y+nx*d],[nx,ny],.87,42.29,44.00,44.92,.43));
    }
    for (const d of [-.99,-.33,.33,.99]) {
      relief.push(niche([x-ny*d,y+nx*d],[nx,ny],.32,41.08,41.57,41.95,.26));
    }
  }
}
for (const [x,y,nx,ny] of [
  [14.93,1.46,.63,-.78],[16.63,3.18,.88,-.47],[16.65,5.45,.82,.58],[15.28,7.11,.63,.77],
]) {
  relief.push(niche([x,y],[nx,ny],1.24,30.36,33.64,34.69,.36));
}

const model = union([body,tower,cornice,spire,chimney,...piers]).subtract(union(relief));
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
    name: 'Sint-Martinuskerk (Valkenswaard)',
    origin,xAxis,groundOffsetMetres:-.08,
    groundSamplePoints: [[-24,-5.1],[-24,-10],[4,-16],[11,-15],[17,-12],
      [20,-5],[19,12],[-23,0]],
    replacesBuildings: ['NL.IMBAG.Pand.0858100000001363'],
    description: 'Sint-Martinuskerk in Dommelen, met een smalle leien spits op de ingebouwde westtoren, lagere dwarskappen en straalkapellen.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:42.80,towerEaveNapM:48.07,
      estimatedTowerTipNapM:55.76,bagFootprintM2:690.27},
    sources: [
      'https://www.valkenswaard.nl/_flysystem/media/register-beschermde-gemeentelijke-monumenten.pdf#page=123',
      'https://www.bhic.nl/ontdekken/verhalen/de-h-martinuskerk-in-dommelen',
      'https://www.willibrord-valkenswaard.nl/eerste-h-communie',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0858100000001363',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/File:T.T_RK_Kerk_Dommelen_(2).JPG',
    ],
  },
});
