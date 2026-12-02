// Sint-Servatiuskerk in Borkel en Schaft (Valkenswaard).
// Lokale x-as van het plein naar het koor. Hoogtes van dakvlakken in NAP.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-servatiuskerk-valkenswaard';
const origin = [159058, 367703];
const angle = 18.82 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 29.35;
const base = -.55;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(59));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Zaal van de waterstaatskerk, met zes rondbogige venstertraveeën per zijde.
const roofPlanes = [[.003,-.930,37.581],[-.010,.936,47.038]];
const nave = roofed([
  [-20.25,-10.51],[-2.34,-10.32],[8.65,-10.40],[11.37,-10.42],
  [11.37,-8.32],[13.74,-5.06],[11.72,.44],[1.76,.42],
  [-2.32,.42],[-19.07,.43],[-19.07,-.09],[-20.25,-.11],
],roofPlanes);
const westGable = range(-20.36,-10.50,-19.90,.43,[
  [.003,-.948,37.695],[-.010,.949,47.38],
]);

// De beide dwarsarmen en het vijfzijdige koor uit 1923–1924.
const southTransept = roofed([
  [1.32,-14.00],[9.20,-13.96],[9.18,-10.42],[11.38,-10.42],
  [11.38,-8.26],[1.33,-8.31],
],[[.962,.011,32.355],[-.950,.005,42.476]]);
const northTransept = range(1.59,.23,9.21,4.087,[
  [.936,.003,32.408],[-.983,-.011,42.606],
]);
const choir = roofed([
  [10.80,-8.37],[14.54,-8.34],[16.77,-6.10],[16.87,-4.06],
  [15.15,-1.47],[14.98,-1.40],[11.56,-1.35],[10.78,-3.04],
],[
  [-.107,-.932,37.286],[-.103,.932,46.569],[-.933,.170,54.061],
]);
const northSacristy = roofed([
  [8.78,.42],[15.84,-.74],[15.84,2.72],[15.93,7.40],[15.94,9.58],
  [8.79,9.56],[8.96,4.05],[8.66,4.05],
],[
  [-.009,.876,34.104],[1.016,.016,25.127],
  [-.002,-.901,42.687],[-.998,-.008,49.984],
]);
const passage = range(15.05,7.36,22.58,9.57,[[.002,-.005,33.002]]);
const southConfessionals = roofed([
  [-2.43,-10.27],[1.89,-10.27],[1.91,-13.97],[1.34,-13.97],[1.34,-12.73],
  [-.89,-12.74],[-.89,-11.65],[-1.92,-11.65],[-1.93,-10.97],[-2.43,-10.97],
],[[.48,0,34.46],[0,.343,38.22],[0,0,34.92]]);
const northConfessional = roofed([
  [-2.33,.23],[2.06,.23],[1.59,1.88],[-1.81,1.81],[-1.79,1.05],[-2.33,1.04],
],[[.232,-.372,34.99],[0,0,35.27]]);
const rearLink = range(10.98,-1.88,15.84,.49,[[.005,-.065,33.95]]);

// De westtoren met absidiool links en een kleinere ronde traptoren rechts.
const [tx,ty] = [-20.17,-5.12];
const towerFoot = [[-22.19,-3.24],[-22.08,-7.07],[-18.60,-7.06],[-18.51,-3.35]];
const tower = prism(towerFoot,base,z(46.80));
const capBand = hull([...ring3(rect(-22.03,-6.99,-18.62,-3.47),z(46.44)),
  ...ring3(rect(-22.28,-7.25,-18.36,-3.14),z(46.89)),...ring3(rect(-22.28,-7.25,-18.36,-3.14),z(47.00))]);
const oct = (r) => circle([tx,ty],r,8,Math.PI/8);
const spire = union([
  hull([...ring3(rect(-22.24,-7.20,-18.40,-3.19),z(46.96)),...ring3(oct(1.28),z(50.05))]),
  hull([...ring3(oct(1.28),z(49.97)),[tx,ty,z(55.62)]]),
]);
const apsidiole = roofed([
  [-20.28,-3.40],[-20.78,-2.67],[-20.78,-1.00],[-19.96,-.09],[-19.07,-.08],[-18.64,-2.41],
],[[.72,-.158,49.756],[-1.15,-.06,13.12],[0,-1.10,35.24]]);
const [sx,sy] = [-20.38,-7.56];
const stairOct = r => circle([sx,sy],r,12,Math.PI/12);
const stairTower = union([
  prism(stairOct(1.12),base,z(35.17)),
  hull([...ring3(stairOct(1.08),z(34.85)),...ring3(stairOct(1.24),z(35.15)),
    [sx,sy,z(37.40)]]),
]);
const towerPediment = range(-22.24,-6.89,-21.95,-3.45,[
  [0,1.65,50.57],[0,-1.68,33.58],
]);

// Kleine vierkante Angelusruiter, met blinde openingen tussen de poten.
const [rx,ry] = [5.36,-5.15];
const riderSquare = r => rect(rx-r,ry-r,rx+r,ry+r);
const rider = union([
  prism(riderSquare(.66),z(41.38),z(44.37)),
  hull([...ring3(riderSquare(.63),z(44.00)),...ring3(riderSquare(.79),z(44.35)),
    ...ring3(riderSquare(.78),z(44.51))]),
  hull([...ring3(riderSquare(.75),z(44.46)),...ring3(riderSquare(.37),z(45.27))]),
  hull([...ring3(riderSquare(.37),z(45.19)),[rx,ry,z(47.60)]]),
]);
const dormer = range(10.72,7.28,12.23,9.05,[
  [1.10,0,24.39],[-1.10,0,49.635],[-.05,-.65,41.80],
]);

function buttress([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.25,base],[reach,base],[reach,z(knee)],[-.19,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-18.82,-15.24,-12.00,-8.62,-5.27,-2.11]) {
  const y = -10.49+(x+19)*.187/18;
  piers.push(buttress([x,y],[0,-1],.92,.56,34.89,37.22));
}
for (const x of [-18.86,-15.26,-11.98,-8.66,-5.26,-2.33]) {
  piers.push(buttress([x,.422],[0,1],.92,.49,34.84,36.93));
}
piers.push(
  buttress([-20.28,-10.20],[-1,0],.93,.40,34.75,37.18),
  buttress([-20.29,.11],[-1,0],.93,.41,34.72,37.19),
  buttress([-22.08,-6.72],[-1,0],.94,.18,39.86,40.44),
  buttress([-22.15,-3.59],[-1,0],.94,.15,39.88,40.49),
  buttress([7.39,-13.99],[0,-1],.97,.59,34.38,35.49),
  buttress([1.66,-13.83],[0,-1],.93,.43,34.41,35.50),
  buttress([14.71,-8.32],[.68,-.73],.93,.67,35.44,36.63),
  buttress([16.67,-6.12],[.91,-.41],.92,.64,35.78,36.87),
  buttress([16.58,-4.16],[.88,.47],.91,.73,35.76,36.82),
);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.87*w,spring+.48*(apex-spring)],
    [.52*w,spring+.84*(apex-spring)],[0,apex],[-.52*w,spring+.84*(apex-spring)],
    [-.87*w,spring+.48*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.24,0),...ring(-depth,1.64*(depth+.24))]);
}
function roundNiche([x,y],[nx,ny],height,r,depth) {
  const ring = (d,radius,drop) => circle([0,height-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.18,r,0),...ring(-depth,r*.87,1.60*(depth+.18))]);
}

const relief = [
  niche([-22.15,ty],[-1,0],1.90,29.52,32.28,33.20,.42),
  niche([-22.18,ty],[-1,0],1.72,35.60,38.40,39.65,.43),
  niche([-20.32,-9.41],[-1,0],1.00,32.33,35.08,36.06,.32),
  niche([-20.31,-.85],[-1,0],1.06,32.74,35.08,36.07,.32),
  niche([-20.78,-1.90],[-1,0],.93,31.66,33.44,34.13,.37),
  niche([sx,-8.64],[0,-1],.45,31.79,33.26,33.90,.28),
];
for (const x of [-17.15,-13.64,-10.26,-6.95,-3.63,-.50]) {
  const y = -10.49+(x+19)*.187/18;
  relief.push(niche([x,y],[0,-1],1.43,31.33,34.87,36.10,.40));
  // Het laatste venster blijft boven het dak van het biechtstoelaanbouwtje.
  if (x === -.50) {
    relief.push(niche([x,.43],[0,1],1.47,35.27,35.74,36.45,.29));
  } else {
    relief.push(niche([x,.43],[0,1],1.47,x<-16 ? 33.02 : 31.32,34.86,36.10,.39));
  }
}
for (const [cx,y,side] of [[5.34,-13.97,-1],[5.30,4.075,1]]) {
  for (const dx of [-1.22,0,1.22]) {
    const top = dx===0 ? 36.03 : 35.20;
    relief.push(niche([cx+dx,y],[0,side],.93,31.41,top-.87,top,.34));
  }
}
for (const [x,y,nx,ny] of [
  [15.35,-7.54,.70,-.71],[16.83,-5.22,1,0],[16.00,-2.79,.85,.53],
]) {
  relief.push(niche([x,y],[nx,ny],1.11,31.85,34.88,36.02,.37));
}
for (const xx of [10.28,12.31,14.31]) {
  relief.push(niche([xx,9.56],[0,1],.82,30.60,32.48,33.23,.37));
}
for (const [x,y,nx,ny] of [
  [-22.15,ty,-1,0],[-18.56,ty,1,0],[tx,-7.06,0,-1],[tx,-3.30,0,1],
]) {
  for (const u of [-.57,.57]) {
    relief.push(niche([x-ny*u,y+nx*u],[nx,ny],.78,42.29,44.08,44.90,.42));
  }
  relief.push(roundNiche([x,y],[nx,ny],45.37,.64,.29));
  for (const u of nx === 1 ? [-1.02,1.02] : [-1.02,0,1.02]) {
    relief.push(roundNiche([x-ny*u,y+nx*u],[nx,ny],41.26,.36,.19));
  }
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  relief.push(niche([rx+.66*nx,ry+.66*ny],[nx,ny],.58,42.58,43.65,44.12,.23));
}

const model = union([nave,westGable,southTransept,northTransept,choir,northSacristy,passage,
  southConfessionals,northConfessional,rearLink,tower,capBand,spire,apsidiole,stairTower,
  towerPediment,rider,dormer,...piers]).subtract(union(relief));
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
    name: 'Sint Servatiuskerk (Valkenswaard)',
    origin,xAxis,groundOffsetMetres:-.075,
    groundSamplePoints: [[-24,-5.1],[-24,-10],[-18,-14],[-4,-14],[4,-16],[11,-15],
      [20,-5],[19,12],[12,12],[4,7],[-2,5],[-10,4],[-18,4],[-23,0]],
    replacesBuildings: ['NL.IMBAG.Pand.0858100000000107'],
    description: 'Sint-Servatiuskerk in Borkel en Schaft met ingesnoerde achtzijdige torenspits, Angelusruiter, dwarskapellen en een lage verbinding naar de pastorie.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:42.36,towerTipNapM:55.62,
      estimatedRiderTipNapM:47.60,bagFootprintM2:541.47},
    sources: [
      'https://www.valkenswaard.nl/_flysystem/media/register-beschermde-gemeentelijke-monumenten.pdf#page=131',
      'https://www.valkenswaard.nl/geschiedenis-van-borkel-en-schaft',
      'https://www.willibrord-valkenswaard.nl/doopsel',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0858100000000107',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Sint-Servatiuskerk_(Borkel_en_Schaft)',
    ],
  },
});
