// Onze-Lieve-Vrouw-Presentatiekerk in Aalst (Waalre).
// +X loopt van het straatfront naar het in 1934 vergrote koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-presentatiekerk-waalre';
const origin = [161220,378609];
const angle = 161.50 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 20.11;
const base = -.60;
const z = nap => nap - groundNap;

const outline = [
  [-8.58,-10.31],[-5.05,-10.23],[-5.05,-11.72],[-4.39,-11.72],[-4.39,-10.99],
  [1.12,-10.99],[1.12,-11.74],[1.78,-11.74],[1.78,-10.99],[2.89,-10.99],
  [2.89,-11.99],[6.29,-11.99],[6.29,-10.99],[7.40,-10.99],[7.40,-11.75],
  [8.05,-11.75],[8.05,-10.99],[13.66,-10.99],[13.66,-11.76],[14.33,-11.76],
  [14.33,-10.99],[21.81,-11.00],[21.82,-5.38],[18.08,-5.48],[18.08,-2.86],
  [20.37,-2.10],[20.94,-2.92],[21.49,-2.53],[20.91,-1.72],[22.09,-.07],
  [23.03,-.37],[23.23,.26],[22.29,.53],[22.30,2.54],[23.25,2.86],
  [23.03,3.48],[22.08,3.17],[20.92,4.80],[21.48,5.57],[20.93,5.97],
  [20.34,5.17],[18.11,5.90],[18.11,8.54],[21.86,8.43],[21.86,14.14],
  [14.36,14.03],[14.36,14.80],[13.71,14.80],[13.71,14.03],[8.09,14.03],
  [8.09,14.80],[7.44,14.80],[7.44,14.03],[6.33,14.03],[6.33,15.02],
  [2.92,15.02],[2.92,14.03],[1.81,14.03],[1.81,14.80],[1.16,14.80],
  [1.16,14.03],[-4.36,14.03],[-4.36,14.79],[-5.01,14.80],[-5.03,13.03],
  [-7.63,13.06],[-7.58,8.99],[-23.36,9.24],[-23.42,4.38],[-24.90,4.40],
  [-25.34,4.78],[-25.97,4.15],[-25.39,3.49],[-25.43,-.63],[-26.32,-1.14],
  [-25.81,-1.70],[-25.09,-1.24],[-23.35,-1.26],[-23.40,-6.38],
  [-9.14,-6.02],[-9.13,-10.33],
];
const footprint = prism(outline,base,z(65));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(65));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Oorspronkelijke basiliek met lagere zijbeuken en twee kapellen aan het front.
const nave = range(-21.61,-2.16,-.72,5.42,[
  [.008,1.428,35.329],[-.002,-1.447,40.046],
]);
const southAisle = range(-23.43,-6.43,-4.50,-1.93,[[-.001,.569,29.989]]);
const northAisle = range(-23.40,5.04,-4.61,9.30,[[-.002,-.578,31.931]]);
const southFrontChapel = range(-23.43,-6.43,-19.94,-1.05,[
  [-.027,1.55,35.30],[1.904,.003,70.778],[-1.88,-.03,-10.20],
]);
const northFrontChapel = range(-23.42,4.07,-19.94,9.28,[
  [1.786,-.020,68.091],[-2.161,.067,-17.405],[-.009,-1.509,40.579],
]);
const frontDormer = range(-22.07,6.99,-20.69,8.38,[
  [1.08,0,54.53],[-1.08,0,8.31],[0,-.44,33.90],
]);
const southSideDoor = range(-9.18,-10.40,-4.11,-5.54,[
  [1.349,-.078,38.110],[-1.343,.149,21.503],[.006,1.420,40.944],
]);
const northSideDoor = range(-7.69,8.91,-4.31,13.12,[
  [-.051,-1.309,40.542],[1.491,-.028,35.274],[-.002,-1.447,40.046],
]);

// De hoge dwarskap en de verlengde kruising delen een gemeten nokhoogte.
const crossRoof = range(-5.68,-5.89,15.61,9.06,[
  [.980,-.003,38.620],[-.979,.005,47.663],
]);
const crossing = range(-5.09,-6.33,14.40,10.60,[
  [.002,1.280,41.037],[-.002,-1.290,45.360],
]);
const choir = roofed([
  [13.67,-2.87],[18.09,-2.87],[20.37,-2.11],[20.92,-1.72],
  [22.10,-.08],[22.30,.53],[22.31,2.54],[22.08,3.17],[20.92,4.82],
  [20.34,5.18],[18.11,5.91],[13.67,5.93],
],[
  [-.014,1.437,36.322],[-.033,-1.437,41.299],[-1.245,-.777,62.131],[-1.258,.837,59.855],
]);

// De traveeën naast de viering hebben lagere schilddaken met korte nokken.
const southBays = [
  [-5.14,1.79,-2.49,-.76],[1.69,8.04,3.61,5.51],[7.83,14.42,9.91,11.73],
].map(([lo,hi,r0,r1])=>range(lo,-11.06,hi,-5.43,[
  [.001,1.136,40.099],[.002,-1.129,21.307],[1.16,0,30.68-1.16*r0],[-1.16,0,30.68+1.16*r1],
]));
const northBays = [
  [-5.08,1.89,-2.44,-.69],[1.77,8.09,3.75,5.57],[7.89,14.46,10.01,11.84],
].map(([lo,hi,r0,r1])=>range(lo,8.89,hi,14.09,[
  [0,1.061,18.333],[-.001,-1.178,44.391],[1.16,0,30.69-1.16*r0],[-1.16,0,30.69+1.16*r1],
]));
const southMidEntry = range(2.88,-12.05,6.30,-10.91,[[0,.124,24.957]]);
const northMidEntry = range(2.90,13.90,6.35,15.08,[[0,-.125,25.88]]);

// Kapellen en sacristieën rond het veelhoekige koor.
const southChoirChapel = range(14.55,-4.98,18.22,-1.51,[
  [1.358,.021,12.887],[-1.463,-.047,58.586],[-.04,1.422,38.407],
]);
const northChoirChapel = range(14.82,4.40,18.22,7.11,[
  [1.366,-.051,12.955],[-1.493,.061,58.924],[-.022,-1.392,42.559],
]);
const southVestry = range(13.96,-11.08,21.85,-3.70,[
  [-.014,-1.329,17.829],[-.006,1.346,39.429],[-1.391,.007,55.047],
]);
const northVestry = range(14.12,8.36,21.88,14.17,[
  [-.014,1.333,13.448],[-.001,-1.372,44.045],[-1.407,-.001,55.431],
]);
const choirLinks = [
  range(13.96,-5.65,18.16,-2.72,[[0,0,24.60]]),
  range(14.32,5.77,18.18,8.63,[[-.006,.037,24.209]]),
];

const foundation = prism(outline,base,z(22.40));
const body = union([foundation,nave,southAisle,northAisle,southFrontChapel,northFrontChapel,
  frontDormer,southSideDoor,northSideDoor,crossRoof,crossing,choir,...southBays,...northBays,
  southMidEntry,northMidEntry,southChoirChapel,northChoirChapel,southVestry,northVestry,
  ...choirLinks]).intersect(footprint);

// Vier geledingen met ingesnoerde achtzijdige spits boven het straatportaal.
const [tx,ty] = [-22.97,1.55];
const shaftFoot = [[-25.42,-1.32],[-20.10,-1.40],[-20.05,4.53],[-25.39,4.46]];
const shaft = prism(shaftFoot,base,z(41.92));
const towerCrown = hull([
  ...ring3(rect(-25.25,-1.18,-20.23,4.34),z(41.32)),
  ...ring3(rect(-25.72,-1.74,-19.83,4.88),z(42.15)),
  ...ring3(rect(-25.70,-1.72,-19.86,4.86),z(42.38)),
]);
const spireOct = r => circle([tx,ty],r,8,Math.PI/8);
const spire = union([
  hull([...ring3(rect(-25.65,-1.67,-19.89,4.80),z(42.25)),
    ...ring3(spireOct(1.63),z(46.80))]),
  hull([...ring3(spireOct(1.63),z(46.74)),[tx,ty,z(62.15)]]),
]);
const towerMouldings = [27.39,33.27,39.81].map(nap=>hull([
  ...ring3(rect(-25.31,-1.19,-20.22,4.38),z(nap-.49)),
  ...ring3(rect(-25.57,-1.47,-19.99,4.65),z(nap-.03)),
  ...ring3(rect(-25.56,-1.46,-20.00,4.64),z(nap+.17)),
]));
const entryCanopy = hull([
  ...ring3(rect(-25.39,-.33,-24.90,3.37),z(22.88)),
  ...ring3(rect(-26.05,-.38,-24.93,3.45),z(23.62)),
  ...ring3(rect(-26.04,-.37,-24.93,3.44),z(23.83)),
]);
const entryStep = range(-26.03,.22,-25.23,2.85,[[0,0,20.44]]);
const [rx,ry] = [4.25,1.66];
const ridgeFinial = hull([
  ...ring3(circle([rx,ry],.91,8,Math.PI/8),z(42.18)),
  ...ring3(circle([rx,ry],.71,8,Math.PI/8),z(43.83)),
  [rx,ry,z(45.53)],
]);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.24,base],[reach,base],[reach,z(knee)],[-.19,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-18.93,-14.62,-10.33]) {
  const frontY = -6.38+(x+23.4)*.36/14.26;
  piers.push(pier([x,frontY],[0,-1],.91,.54,24.87,26.31));
  piers.push(pier([x,9.24-(x+23.36)*.25/15.78],[0,1],.91,.53,24.86,26.33));
}
for (const x of [-4.78,1.45,7.71,13.99]) {
  piers.push(pier([x,-10.98],[0,-1],.91,.69,25.22,27.50));
  piers.push(pier([x,14.02],[0,1],.91,.68,25.23,27.57));
}
piers.push(
  pier([-25.27,-1.18],[-.71,-.71],1.12,1.02,36.40,40.09),
  pier([-25.28,4.30],[-.71,.71],1.10,.88,36.41,40.12),
  pier([20.71,-1.88],[.73,-.69],.93,.62,28.67,31.77),
  pier([22.16,.27],[.96,-.27],.93,.83,29.14,32.33),
  pier([22.16,2.76],[.96,.29],.93,.83,29.18,32.40),
  pier([20.72,4.92],[.73,.69],.93,.60,28.65,31.78),
);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.62*w,spring+.59*(apex-spring)],
    [0,apex],[-.62*w,spring+.59*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,1.56*(depth+.25))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,r*.91,1.59*(depth+.22))]);
}

const relief = [
  niche([-25.91,1.54],[-1,0],2.20,20.38,23.12,24.72,.82),
  niche([-25.41,1.54],[-1,0],2.62,25.02,31.64,34.41,.49),
  niche([-23.39,-4.07],[-1,0],1.46,21.32,24.52,25.79,.40),
  niche([-23.38,6.90],[-1,0],1.46,21.34,24.56,25.83,.41),
  niche([-22.08,8.37],[0,1],.83,27.04,28.32,29.07,.26),
  niche([4.59,-12.00],[0,-1],1.44,20.36,22.07,22.88,.35),
  niche([4.63,15.04],[0,1],1.49,20.37,22.08,22.95,.36),
  niche([-7.01,-10.33],[0,-1],1.53,20.28,22.47,23.66,.35),
  niche([-6.52,13.03],[0,1],1.50,20.30,22.14,23.10,.35),
];
for (const x of [-16.74,-12.47,-8.31]) {
  const dy = (x+23.39)*.36/14.26;
  if (x < -9) relief.push(niche([x,-6.36+dy],[0,-1],1.63,21.64,24.22,25.53,.39));
  relief.push(niche([x,9.24-(x+23.36)*.25/15.78],[0,1],1.61,21.68,24.24,25.56,.40));
}
for (const x of [-16.70,-11.76,-6.90]) {
  relief.push(niche([x,-2.16],[0,-1],1.45,29.09,31.56,32.32,.34));
  relief.push(niche([x,5.42],[0,1],1.44,29.08,31.54,32.32,.34));
}
for (const x of [-1.65,4.64,10.88]) {
  relief.push(niche([x,-11.00],[0,-1],2.28,22.37,25.33,27.10,.42));
  relief.push(niche([x,14.04],[0,1],2.29,22.37,25.34,27.12,.42));
}
for (const [x,y,nx,ny] of [
  [-25.40,ty,-1,0],[-20.08,ty,1,0],[tx,-1.36,0,-1],[tx,4.48,0,1],
]) {
  for (const t of [-.87,.87]) {
    // Aan de schipzijde blijft het reliëf boven het aansluitende dakvlak.
    const opening = nx === 1 ? [37.92,38.44,39.34,.32] : [34.30,37.75,39.18,.44];
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],1.14,...opening));
  }
  relief.push(roundNiche([x,y],[nx,ny],40.52,.68,.27));
}
for (const [x,y,nx,ny] of [
  [20.84,-1.42,.82,-.57],[22.30,1.49,1,0],[20.87,4.66,.82,.57],
]) {
  relief.push(niche([x,y],[nx,ny],1.22,25.20,30.12,31.51,.37));
}
for (const x of [16.82,19.18]) {
  relief.push(niche([x,-10.99],[0,-1],.90,21.34,22.91,23.71,.34));
  relief.push(niche([x,14.07],[0,1],.90,21.33,22.90,23.72,.34));
}

const model = union([body,shaft,towerCrown,spire,...towerMouldings,entryCanopy,entryStep,
  ridgeFinial,...piers]).subtract(union(relief));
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
    name: 'Onze-Lieve-Vrouw-Presentatiekerk (Waalre)',
    origin,xAxis,groundOffsetMetres:-.08,
    groundSamplePoints: [[-22,12],[-19,12],[-13,11],[-8,16],[-2,17],[5,18],[12,17],
      [19,17],[24,14],[25,8],[17,-14],[12,-14],[6,-14],[0,-14],[-20,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0866100000008306'],
    description: 'Neogotische basiliek in Aalst, met hoge ingesnoerde naaldspits, lagere zijbeuken en het in 1934 vergrote koor.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:37.67,crossRidgeNapM:43.19,
      choirRidgeNapM:38.59,towerTipNapM:62.15,bagFootprintM2:981.92},
    sources: [
      'https://www.gisnet.nl/Ruimtelijkeplannen/Waalre/RO-online/IMRO2008/NL.IMRO.0866.BP00142-0301/t_NL.IMRO.0866.BP00142-0301_2.2.html',
      'https://www.broplan.nl/online_document/images/waalre/structuurvisie/2_cataloguscultuurhistorischeinventarisatie.pdf#page=111',
      'https://www.willibrord-valkenswaard.nl/gregoriaans-studentenkoor-in-aalst',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0866100000008306',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:O.L._Vrouw_Presentatiekerk_(Aalst,_North_Brabant)',
    ],
  },
});
