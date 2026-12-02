// Sint-Urbanuskerk van Cuypers in Bovenkerk. +X loopt van de westtoren naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-urbanuskerk-amstelveen-2';
const origin = [117255,478586];
const angle = 40.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.72;
const base = -.70;
const z = nap => nap - groundNap;

const outline = [
  [-22.83,13.12],[-24.05,11.0],[-23.98,6.39],[-24.60,5.35],[-25.87,5.35],
  [-26.48,4.26],[-25.88,3.22],[-26.52,2.07],[-25.15,1.02],[-24.19,-.64],[-23.97,-2.29],
  [-19.97,-2.32],[-19.92,-6.20],[-19.38,-6.73],[-18.40,-6.72],[-15.95,-10.79],
  [-15.37,-12.73],[-14.22,-14.66],[-16.31,-15.89],[-13.84,-20.06],[-11.33,-25.18],
  [-.42,-18.52],[-3.32,-13.61],[-6.36,-9.37],[-4.54,-9.55],[-.27,-16.81],
  [3.25,-16.82],[3.24,-22.60],[15.73,-24.67],[15.27,-16.28],[13.00,-16.22],
  [13.07,-13.03],[13.85,-13.79],[14.86,-13.82],[15.67,-13.09],[15.70,-12.03],
  [21.13,-12.15],[21.66,-11.63],[21.68,-6.11],[21.84,-2.80],[22.86,-2.56],
  [25.30,-.31],[25.63,.42],[25.72,3.69],[25.42,4.43],[22.85,6.87],[22.10,7.17],
  [19.35,7.18],[19.24,10.61],[20.26,11.64],[20.52,12.34],[20.42,14.33],[20.12,15.01],
  [18.38,16.71],[18.32,17.31],[17.57,17.30],[17.57,16.70],[13.31,16.67],
  [13.30,17.54],[12.43,17.53],[12.44,16.66],[3.84,16.60],[3.83,17.59],[2.97,17.58],
  [2.96,16.59],[1.96,16.59],[2.34,11.00],[-18.74,10.96],[-20.17,13.16],
];
const footprint = prism(outline,base,z(30));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(34));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Herbouwde kappen van schip, transept, koor en beide zijbeuken.
const nave = range(-22.15,-3.02,9.20,7.35,[[.001,1.539,15.612],[-.005,-1.492,21.795]]);
const northAisle = range(-19.05,6.40,3.00,11.10,[[-.010,-1.103,19.40]]);
const southAisle = range(-20.02,-6.87,3.22,-2.15,[[.017,1.102,14.505]]);
const northCross = range(1.70,2.37,14.14,17.66,[
  [1.644,.022,5.286],[-1.617,-.010,32.421],
]);
const southCross = range(1.85,-12.23,14.00,2.62,[
  [1.603,-.008,5.615],[-1.688,-.004,33.057],
]);
const choir = roofed([
  [8.14,-3.72],[21.84,-3.75],[23.10,-2.62],[25.70,.22],[25.82,4.24],[22.61,7.11],[8.14,7.17],
],[
  [.009,1.679,15.405],[-.028,-1.578,22.559],[-2.008,.008,62.129],
  [-1.346,1.413,45.336],[-1.296,-1.326,49.471],
]);
const bays = [];
for (const x of [-16.41,-10.78,-5.20,.43]) {
  const peak = x < -15 ? 15.18 : 12.02;
  bays.push(range(x-2.14,6.20,x+2.10,11.00,[[1.69,0,peak-1.69*x],[-1.71,0,peak+1.71*x]]));
  bays.push(range(x-2.14,-6.81,x+2.11,-2.15,[[1.71,0,12.04-1.71*x],[-1.72,0,12.04+1.72*x]]));
}
const westNorth = roofed([
  [-24.11,5.9],[-18.35,5.9],[-18.40,10.8],[-20.10,13.2],[-23.2,13.2],[-24.11,11.08],
],[[1.423,-.046,40.003],[-1.699,-.048,-26.478],[-.834,-1.443,7.067]]);
const northChoirWing = range(10.80,9.69,21.13,17.62,[
  [-.016,1.689,-7.157],[-.052,-1.566,36.067],[-1.567,.077,40.764],[-1.094,-1.139,48.669],
]);
const southChoirWing = range(10.70,-13.87,22.12,-4.88,[
  [.024,1.784,30.785],[-.020,-1.923,-1.723],
]);
const choirLinks = [
  range(12.00,-6.20,22.18,-2.02,[[-.005,.517,13.093]]),
  range(12.45,6.20,22.63,10.60,[[.001,-.512,15.166]]),
  range(19.04,-6.21,22.20,-2.97,[[-.550,.013,15.60]]),
];

// De afzonderlijk beschermde pastorie en het lage nevenvolume delen het BAG-pand.
const residence = roofed([
  [-16.50,-15.95],[-14.15,-20.43],[-11.42,-25.26],[-.36,-18.57],[-3.12,-13.63],
  [-5.62,-9.29],[-10.69,-11.15],[-14.42,-13.81],
],[
  [1.007,-1.735,-10.730],[-1.005,1.689,41.354],[.831,.458,30.695],
]);
const residenceLinks = [
  range(-16.00,-19.79,-4.85,-13.25,[[-.004,.003,12.511]]),
  roofed([[-15.34,-13.10],[-12.21,-10.11],[-8.75,-9.05],[-9.04,-13.60],[-12.31,-15.25]],
    [[.504,-.835,10.293],[1.039,.596,35.341],[-.897,-.529,-2.439],[-.797,1.398,23.047]]),
];
const lowerWing = range(1.65,-24.77,15.83,-14.49,[[.001,-.016,4.496]]);
const connector = range(-18.78,-16.90,14.13,-5.76,[[.004,.005,3.546]]);
const foundation = prism(outline,base,z(3.21));
const church = union([foundation,nave,northAisle,southAisle,northCross,southCross,choir,...bays,
  westNorth,northChoirWing,southChoirWing,...choirLinks,residence,...residenceLinks,lowerWing,connector])
  .intersect(footprint);

// Zeshoekige toren, insnoerende onderbouw van de spits en open lantaarn.
const [tx,ty] = [-21.61,1.93];
const hex = r => circle([tx,ty],r,6);
const shaft = prism(hex(4.76),base,z(30.87));
const cornice = hull([...ring3(hex(4.66),z(29.88)),...ring3(hex(4.88),z(30.54)),
  ...ring3(hex(4.88),z(30.87))]);
const spireLower = hull([...ring3(hex(4.69),z(30.55)),...ring3(hex(2.16),z(46.80))]);
const lanternCrown = hull([...ring3(hex(2.16),z(49.68)),...ring3(hex(2.33),z(50.08)),
  ...ring3(hex(2.33),z(50.27))]);
const lantern = prism(hex(2.17),z(46.25),z(50.09));
const spire = hull([...ring3(hex(1.85),z(50.10)),[-21.60,1.89,z(60.20)]]);
const lanternVent = union([
  prism(hex(1.03),z(46.81),z(48.55)),
  hull([...ring3(hex(1.03),z(48.50)),[tx,ty,z(50.43)]]),
]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.63*w,spring+.58*(apex-spring)],
    [0,apex],[-.63*w,spring+.58*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,1.78*(depth+.25))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.77*(depth+.23))]);
}
function pier([x,y],[nx,ny],width,reach,knee,top) {
  const profile = [[-.30,base],[reach,base],[reach,z(knee)],[-.19,z(top)]];
  return hull(profile.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}

const lanternVoids = [];
const relief = [
  niche([-25.18,-.13],[-.866,-.50],2.20,-.73,2.56,4.38,.50),
  niche([-25.18,-.13],[-.866,-.50],2.16,4.66,10.22,12.11,.48),
  roundNiche([8.24,16.64],[0,1],11.66,1.77,.52),
  roundNiche([8.26,-12.12],[0,-1],11.61,1.73,.46),
  niche([8.16,16.61],[0,1],2.07,1.17,5.25,7.00,.38),
  niche([8.07,-12.09],[0,-1],2.07,1.13,5.27,7.06,.40),
  niche([25.69,2.10],[1,0],1.81,1.81,8.32,9.64,.42),
];
for (let i=0;i<6;i++) {
  const angle = (i+.5)*Math.PI/3;
  const nx = Math.cos(angle), ny = Math.sin(angle);
  const a = 4.76*Math.cos(Math.PI/6);
  if (i!==0 && i!==5) relief.push(niche([tx+a*nx,ty+a*ny],[nx,ny],2.07,21.12,26.75,28.27,.52));
  const b = 2.17*Math.cos(Math.PI/6);
  const opening = [[-.60,46.84],[.60,46.84],[.60,48.69],[0,49.79],[-.60,48.69]];
  lanternVoids.push(hull([-1.32,.31].flatMap(d=>opening.map(([s,h])=>[
    tx+(b+d)*nx-ny*s,ty+(b+d)*ny+nx*s,z(h),
  ]))));
}
for (const x of [-16.40,-10.78,-5.20,.43]) {
  relief.push(niche([x,10.97],[0,1],1.85,2.27,7.41,9.13,.37));
  if (x!==-16.40) relief.push(niche([x,-6.72],[0,-1],1.77,2.26,7.37,9.11,.35));
}
for (const [x,y,nx,ny] of [[24.36,-1.12,.65,-.76],[24.46,5.34,.66,.75],[21.97,13.36,.98,.18]]) {
  relief.push(niche([x,y],[nx,ny],1.47,2.36,7.31,8.59,.37));
}
const piers = [];
for (const x of [-13.66,-8.11,-2.42]) piers.push(pier([x,10.97],[0,1],.94,.69,6.55,8.46));
piers.push(
  pier([3.37,16.59],[0,1],.93,.89,7.01,9.95),
  pier([12.86,16.67],[0,1],.93,.88,7.04,9.89),
  pier([22.36,-2.68],[.45,-.89],.93,.86,6.93,9.96),
  pier([25.42,.12],[.92,-.39],.93,.88,7.07,10.22),
  pier([25.49,4.18],[.91,.42],.93,.89,7.12,10.16),
  pier([22.61,7.02],[.48,.88],.93,.85,6.86,9.92),
);

// De in 2023 voltooide viering heeft weer een slanke dakruiter.
const [rx,ry] = [8.27,2.10];
const oct = r => circle([rx,ry],r,8,Math.PI/8);
const ridgeTurret = union([
  hull([...ring3(oct(1.04),z(16.95)),...ring3(oct(.65),z(20.37)),...ring3(oct(.65),z(21.59))]),
  hull([...ring3(oct(.62),z(21.40)),...ring3(oct(.87),z(22.00)),[rx,ry,z(26.42)]]),
]);

const model = union([church,shaft,cornice,spireLower,lantern,lanternCrown,spire,ridgeTurret,...piers])
  .subtract(union([...relief,lanternVent,...lanternVoids]));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 5 || parts.length !== 1) {
  throw new Error('Gesloten kerkvolume met zes open lantaarnvelden verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Urbanuskerk (Bovenkerk, Amstelveen)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-29,3],[-27,6],[-26,9],[-24,14],[-20,15],[-17,13],[-12,13],[-7,13],
      [-3,14],[1,17],[2,20],[6,19],[14,20],[19,19],[22,17],[23,14],[24,11],[26,8],
      [28,5],[29,2],[28,-1],[26,-4],[24,-7],[23,-15],[19,-16],[16,-26],[12,-28],
      [8,-28],[4,-27],[-6,-26],[-11,-28],[-15,-24],[-17,-19],[-20,-13],[-20,-10],[-24,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0362100001055799'],
    description: 'Neogotische hallenkerk van Pierre Cuypers in Bovenkerk, met zeszijdige westtoren, herbouwde dakruiter en aangebouwde pastorie.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:18.75,crossRidgeNapM:19.2,
      choirRidgeNapM:19.3,ridgeTurretTipNapM:26.42,towerTipNapM:60.20,bagFootprintM2:1432.86},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/8141',
      'https://monumentenregister.cultureelerfgoed.nl/complexen/524279',
      'https://www.nicodebont.nl/projecten/urbanuskerk-amstelveen',
      'https://vberfgoedarchitectuur.nl/werk-in-uitvoering/urbanus-bovenkerk-amstelveen/',
      'https://www.amstelveenweb.com/nieuws-Festiviteiten-rond-de-St-Urbanuskerk-in-Amstelve',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0362100001055799',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
    ],
  },
});
