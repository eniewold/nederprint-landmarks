// Sint-Gertrudiskerk in Wouwse Plantage. +X loopt van het straatfront naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-gertrudiskerk-wouwse-plantage';
const origin = [85756,388601];
const angle = -46 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 12;
const base = -.60;
const z = nap => nap - groundNap;

const outline = [
  [-20.79,-10.24],[-15.79,-10.25],[-13.42,-10.35],[-13.39,-5.41],[-4.86,-5.44],
  [-4.84,-7.10],[-4.84,-9.75],[.24,-9.75],[.28,-7.86],[.57,-7.07],
  [10.91,-7.02],[11.52,-7.68],[11.92,-7.16],[15.76,-7.17],[15.84,-11.02],
  [22.36,-11.03],[22.39,-1.15],[22.02,-.79],[23.22,1.27],[23.48,2.19],
  [23.47,4.62],[23.34,5.42],[22.27,7.28],[21.85,7.97],[19.76,8.92],
  [18.70,9.10],[16.67,9.12],[16.71,13.23],[17.29,13.23],[17.30,13.95],
  [16.68,14.55],[16.13,13.78],[12.06,13.81],[11.64,14.46],[11.27,13.68],
  [1.02,13.76],[.58,14.92],[-4.66,14.96],[-4.66,13.94],[-5.30,13.94],
  [-5.30,13.25],[-4.73,13.25],[-4.73,12.39],[-23.20,12.42],[-23.28,-2.33],[-20.78,-2.36],
];
const footprint = prism(outline,base,z(47));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(47));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// De twee steile kappen doorsnijden elkaar. Het koordak heeft een polygonale sluiting.
const nave = roofed([
  [-23.40,-2.30],[-20.32,-2.30],[-20.32,-5.57],[6.68,-5.57],[6.68,12.57],
  [-18.62,12.57],[-18.62,9.54],[-23.40,9.54],
],[[.003,.850,23.491],[-.003,-.860,29.360]]);
const frontPassage = range(-23.40,9.38,-17.35,12.57,[[.574,.076,28.886]]);
const crossRoof = range(-2.01,-7.18,13.18,13.87,[
  [.856,-.006,21.211],[-.851,-.003,31.70],
]);
const choir = roofed([
  [6.18,-3.40],[17.31,-3.44],[20.58,-2.44],[22.39,-2.32],[22.38,-1.12],
  [22.08,-.80],[23.55,2.14],[23.55,4.68],[23.36,5.48],[21.86,8.02],
  [19.74,9.19],[16.65,9.28],[12.25,9.60],[6.18,9.60],
],[
  [-.004,.842,23.668],[0,-.848,29.330],[-.696,.496,37.066],[-.632,-.516,39.170],
]);
const northPorch = range(-5.41,12.10,1.32,15.10,[
  [.865,.006,22.769],[.011,-.919,31.789],[-.844,0,21.416],
]);
const southPorch = range(-5.63,-7.69,1.28,-4.42,[
  [.906,-.063,22.812],[.002,.904,25.355],[-.86,0,21.5],
]);
const southDoor = range(-5.10,-9.87,.56,-7.02,[[-.011,.013,16.019]]);
const southChoirLink = range(12.00,-7.38,16.95,-2.80,[
  [.001,.903,25.353],[-.866,.038,33.494],[.745,-.041,10.662],[.019,-.834,17.291],
]);
const southVestry = range(15.65,-11.10,22.51,-2.26,[
  [.933,-.013,2.936],[-.961,.005,39.568],[-.010,-1.232,15.146],
]);
const northVestry = range(11.92,9.02,17.39,14.68,[
  [.025,.811,11.802],[.016,-.978,32.216],[-.896,.018,33.706],[.735,-.003,10.901],
]);
const towerPassage = range(-21.00,-5.27,-16.10,-2.31,[
  [.661,.007,33.301],[-.705,-.038,8.247],
]);
const towerLeanTo = range(-15.87,-10.44,-13.35,-5.38,[[-.604,-.044,8.339]]);
const foundation = prism(outline,base,z(14.20));
const body = union([foundation,nave,frontPassage,crossRoof,choir,northPorch,southPorch,
  southDoor,southChoirLink,southVestry,northVestry,towerPassage,towerLeanTo]).intersect(footprint);

// De naoorlogse toren heeft een vierkante schacht en korte koperen tentkap.
const [tx,ty] = [-18.08,-7.53];
const shaft = prism(rect(-20.79,-10.26,-15.08,-4.67),base,z(32.39));
const crown = hull([
  ...ring3(rect(-20.76,-10.23,-15.11,-4.70),z(31.88)),
  ...ring3(rect(-20.93,-10.40,-14.94,-4.53),z(32.42)),
]);
const spire = hull([
  ...ring3(rect(-20.86,-10.34,-15.01,-4.60),z(32.38)),[tx,ty,z(39.83)],
]);
const [rx,ry] = [6.24,3.40];
const ridgeTurret = union([
  hull([...ring3(circle([rx,ry],1.13,8,Math.PI/8),z(25.47)),
    ...ring3(circle([rx,ry],.73,8,Math.PI/8),z(27.27)),
    ...ring3(circle([rx,ry],.73,8,Math.PI/8),z(29.41))]),
  hull([...ring3(circle([rx,ry],.60,8,Math.PI/8),z(29.02)),
    ...ring3(circle([rx,ry],.86,8,Math.PI/8),z(29.60)),
    [6.30,3.31,z(32.03)]]),
]);
const clockGable = roofed(rect(-20.82,-8.22,-19.75,-6.84),[
  [0,1.46,45.65],[0,-1.46,23.67],
]).subtract(prism(rect(-21,-8.5,-19.72,-6.5),base,z(32.30)));

function pier([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.29,base],[reach,base],[reach,z(knee)],[-.19,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-18.37,-13.69,-8.98]) piers.push(pier([x,12.39],[0,1],.91,.65,16.41,18.48));
piers.push(
  pier([-9.04,-5.43],[0,-1],.91,.73,16.48,18.75),
  pier([23.40,1.84],[.92,-.38],.91,.76,17.07,20.80),
  pier([23.40,5.02],[.93,.36],.91,.76,17.07,20.80),
  pier([22.13,7.64],[.70,.71],.91,.79,17.05,20.61),
  pier([19.58,8.98],[.40,.92],.91,.76,17.00,20.51),
);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.62*w,spring+.59*(apex-spring)],
    [0,apex],[-.62*w,spring+.59*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.64*(depth+.22))]);
}

function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,r*.93,1.64*(depth+.22))]);
}

const relief = [
  niche([-23.25,3.54],[-1,0],2.08,11.86,14.62,15.75,.65),
  roundNiche([-23.24,3.54],[-1,0],20.66,1.31,.45),
  niche([-23.25,.78],[-1,0],.92,14.10,16.26,17.11,.32),
  niche([-23.23,6.36],[-1,0],.92,14.10,16.26,17.11,.32),
  niche([-20.79,-7.51],[-1,0],1.28,11.85,14.05,15.39,.42),
  niche([-20.79,-7.51],[-1,0],.91,21.29,25.32,26.28,.32),
  roundNiche([-20.80,-7.53],[-1,0],33.28,.57,.27),
  niche([-2.29,-9.75],[0,-1],1.40,11.88,14.25,15.26,.33),
  niche([6.02,-7.05],[0,-1],2.48,15.02,21.64,23.40,.45),
  niche([6.02,13.73],[0,1],2.48,15.13,21.62,23.45,.45),
  niche([23.47,3.42],[1,0],1.53,15.40,19.29,20.66,.35),
];
for (const x of [-20.59,-15.98,-11.35,-6.77]) {
  const y = x < -18.64 ? 12.41 : 12.40;
  const top = x < -18.64 ? 16.81 : 18.20;
  relief.push(niche([x,y],[0,1],1.78,14.12,top-1.10,top,.34));
}
for (const x of [-11.23,-6.82]) {
  relief.push(niche([x,-5.43],[0,-1],1.72,14.36,17.38,18.44,.35));
}
for (const [x,y,nx,ny] of [
  [-20.79,ty,-1,0],[-15.08,ty,1,0],[tx,-10.26,0,-1],[tx,-4.67,0,1],
]) {
  for (const t of [-.79,.79]) {
    relief.push(niche([x-ny*t,y+nx*t],[nx,ny],.91,27.26,30.23,31.30,.40));
  }
}
for (const [x,y,nx,ny] of [[22.67,.31,.89,-.46],[22.77,6.45,.86,.51],[20.83,8.46,.40,.92]]) {
  relief.push(niche([x,y],[nx,ny],1.18,15.02,18.12,19.55,.35));
}
for (const x of [17.42,20.95]) {
  relief.push(niche([x,-11.03],[0,-1],.92,14.15,16.14,17.10,.28));
}

const model = union([body,shaft,crown,spire,ridgeTurret,clockGable,...piers]).subtract(union(relief));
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
    name: 'Sint-Gertrudiskerk (Wouwse Plantage)',
    origin,xAxis,groundOffsetMetres:-.067,
    groundSamplePoints: [[-27,0],[-24,-12],[-22,16],[-16,16],[-10,16],[-4,17],[2,17],[8,17],
      [16,17],[20,15],[24,12],[26,5],[25,-4],[12,-12],[4,-12],[-4,-13],[-11,-14]],
    replacesBuildings: ['NL.IMBAG.Pand.1674100000952864'],
    description: 'Voormalige parochiekerk uit 1891 met een brede kruising, veelhoekig koor en de vierkante wederopbouwtoren uit 1950.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:26.45,crossRidgeNapM:26.65,
      choirRidgeNapM:26.50,ridgeTurretTipNapM:32.03,towerCrownNapM:32.45,towerTipNapM:39.83,bagFootprintM2:952.35},
    sources: [
      'https://www.roosendaal.nl/app/uploads/2025/11/kerken-in-beeld.pdf#page=14',
      'https://raad.roosendaal.nl/Vergaderingen/Inspraakbijeenkomst/2024/19-december/77-2024-Afdoening-motie-herbestemming-Gertrudiskerk-Wouwse-Plantage-1.pdf#page=5',
      'https://de-vierschaer-wouw.nl/films/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100000952864',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/File:Wouwse_Plantage_GM_Plantagebaan_219_Heilige_Gertrudiskerk_1_03092023.jpg',
    ],
  },
});
