// Onze Lieve Vrouw van de Kempen in Eersel, de huidige Mariakapel.
// De lokale X-as volgt de nok van de westingang naar de koorsluiting.
import { circle, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-van-kempenkapel-eersel';
const origin = [149497, 374573];
const angle = 3.22 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 31.30;
const base = -0.20;
const z = (nap) => nap - groundNap;

const walls = [[-7.03,-3.65],[4.42,-3.63],[6.76,-1.56],
  [6.75,1.64],[4.43,3.77],[-7.03,3.64]];
const ridge = 42.56;
const hip = [3.54, 0];
const ridgePlanes = [[0, 1.54, ridge], [0, -1.53, ridge]];

function hipPlane(a, b, eave) {
  const edgeLength = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const normal = [(a[1]-b[1])/edgeLength,(b[0]-a[0])/edgeLength];
  const distance = normal[0]*(hip[0]-a[0]) + normal[1]*(hip[1]-a[1]);
  const slope = (ridge-eave)/distance;
  const [dx,dy] = normal.map((v) => slope*v);
  return [dx,dy,eave-dx*a[0]-dy*a[1]];
}

const roof = [...ridgePlanes,
  ...[1,2,3].map((i) => hipPlane(walls[i],walls[i+1],36.93))];

function cutRoof(body, planes = roof) {
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    body = body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return body;
}

const chapel = cutRoof(prism(walls,base,16));
const westGable = cutRoof(prism(rect(-7.14,-3.64,-6.77,3.63),base,16),
  [[0,1.56,42.80],[0,-1.56,42.80]]);

// De daklijst loopt langs de beuken en sluit om het koor heen.
const eaveOutline = [[-7.03,-3.76],[4.48,-3.74],[6.87,-1.62],
  [6.86,1.70],[4.48,3.88],[-7.03,3.76]];
const cornice = cutRoof(hull([
  ...walls.map(([x,y])=>[x*0.99,y*0.98,z(36.45)]),
  ...eaveOutline.map(([x,y])=>[x,y,z(36.71)]),
  ...eaveOutline.map(([x,y])=>[x,y,z(36.90)]),
]));

function buttress([x,y], normal, width, reach, shoulder, top) {
  const length = Math.hypot(...normal);
  const [nx,ny] = normal.map((v)=>v/length);
  const profile = [[-0.18,base],[reach,base],[reach,z(shoulder)-0.25],
    [reach-0.18,z(shoulder)],[reach-0.18,z(top)-0.43],[-0.18,z(top)]];
  return hull(profile.flatMap(([offset,h]) => [-width/2,width/2].map((s) =>
    [x+nx*offset-ny*s,y+ny*offset+nx*s,h])));
}

const piers = [
  buttress([-6.97,-3.40],[-1,-0.28],0.44,0.44,34.13,36.16),
  buttress([-6.97,3.38],[-1,0.28],0.45,0.43,34.13,36.16),
  buttress([-6.56,-3.65],[0,-1],0.42,0.37,34.02,36.29),
  buttress([-6.52,3.65],[0,1],0.42,0.37,34.02,36.29),
  buttress([-2.55,-3.64],[0,-1],0.43,0.42,33.92,36.21),
  buttress([-2.67,3.69],[0,1],0.43,0.40,33.92,36.21),
  buttress([0.87,-3.64],[0,-1],0.39,0.31,33.91,36.19),
  buttress([0.73,3.72],[0,1],0.39,0.35,33.91,36.18),
  buttress([4.39,-3.61],[0.44,-1],0.49,0.45,34.01,36.26),
  buttress([4.42,3.73],[0.44,1],0.48,0.44,34.01,36.26),
  buttress([6.73,-1.55],[0.75,-0.62],0.40,0.33,33.94,36.23),
  buttress([6.72,1.63],[0.75,0.62],0.40,0.35,33.94,36.23),
];

function recess([x,y], normal, width, low, shoulder, top, depth) {
  const length = Math.hypot(...normal);
  const [nx,ny] = normal.map((v) => v/length);
  const r = width/2;
  const ridgePoints = shoulder === top
    ? [[r,top],[-r,top]]
    : [[r,shoulder],[r*0.68,top-(top-shoulder)*0.41],[0,top],
      [-r*0.68,top-(top-shoulder)*0.41],[-r,shoulder]];
  const ring = (d, drop) => [[-r,low],[r,low],
    ...ridgePoints.map(([s,h])=>[s,h-drop])].map(([s,h])=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...ring(0.13,0),...ring(-depth,1.5*(depth+0.13))]);
}

const openings = [
  recess([-7.14,0],[-1,0],1.29,31.43,33.73,34.48,0.35),
  recess([-7.14,0],[-1,0],1.59,32.96,34.16,35.28,0.12),
  ...[-1.03,1.01].flatMap((y)=>[
    recess([-7.14,y],[-1,0],0.71,37.46,38.12,38.12,0.24),
    recess([-7.14,y],[-1,0],0.71,38.25,39.00,39.00,0.24),
  ]),
  ...[-0.92,2.77].flatMap((x)=>[
    recess([x,-3.65],[0,-1],0.95,34.10,35.75,36.31,0.31),
    recess([x,3.66+(x+7.03)*0.10/11.46],[0,1],0.94,34.15,35.74,36.29,0.31),
  ]),
  recess([5.58,-2.61],[0.66,-0.75],0.96,34.16,35.75,36.31,0.30),
  recess([6.755,0.02],[1,0],1.03,34.15,35.76,36.29,0.31),
  recess([5.58,2.72],[0.68,0.74],0.96,34.16,35.77,36.30,0.30),
];

// De open lantaarn is op 1:1000 een kern met blinde vensters. Eén hals
// draagt alle acht zijden van de spits, die naar boven versmalt.
const turretCentre = [-3.20,0];
const turretBase = circle(turretCentre,0.76,8,Math.PI/8);
const turretLip = circle(turretCentre,0.85,8,Math.PI/8);
const upperSpire = circle(turretCentre,0.41,8,Math.PI/8);
const lantern = prism(turretBase,z(41.47),z(44.13));
const lanternEaves = hull([
  ...turretBase.map(([x,y])=>[x,y,z(43.97)]),
  ...turretLip.map(([x,y])=>[x,y,z(44.15)]),
  ...turretLip.map(([x,y])=>[x,y,z(44.28)]),
]);
const lowerCap = hull([
  ...turretLip.map(([x,y])=>[x,y,z(44.25)]),
  ...upperSpire.map(([x,y])=>[x,y,z(44.74)]),
]);
const spire = hull([
  ...upperSpire.map(([x,y])=>[x,y,z(44.72)]),
  [turretCentre[0],turretCentre[1],z(45.58)],
]);
const lanternWindows = Array.from({length:8},(_,i) => {
  const t = i*Math.PI/4;
  const normal = [Math.cos(t),Math.sin(t)];
  const face = turretCentre.map((v,j)=>v+normal[j]*0.76*Math.cos(Math.PI/8));
  return recess(face,normal,0.41,42.97,43.73,43.73,0.20);
});

const model = union([chapel,westGable,cornice,...piers,lantern,lanternEaves,lowerCap,spire])
  .subtract(union([...openings,...lanternWindows]));
if (model.status() !== 'NoError' || model.decompose().length !== 1 || model.genus() !== 0) {
  throw new Error('De kapel moet één geldig en gesloten volume zijn: '+JSON.stringify(
    [model.status(),model.genus(),model.decompose().map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kapel',model]],
  catalog: {
    name: 'Onze Lieve Vrouw van Kempenkapel',
    origin, xAxis, groundOffsetMetres: -0.08,
    groundSamplePoints: [[-8,0],[-6,-4.75],[2,-4.8],[7.7,0.1],[1,4.7]],
    replacesBuildings: ['NL.IMBAG.Pand.0770100000005113'],
    description: 'Laatgotische Mariakapel op de Markt in Eersel, met een hoog westfront, driezijdig koor, steunberen en achthoekige dakruiter.',
    realWorld: { groundNapM:groundNap, naveRidgeNapM:ridge, turretTipNapM:45.58, bagFootprintM2:96.65 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/14570',
      'https://www.hskdeachtzaligheden.nl/hsk-monument/markt-1-5521-aj-eersel/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0770100000005113',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Kapel_van_Onze_Lieve_Vrouw_van_de_Kempen,_Eersel',
      'https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuidoosten_-_Eersel_-_20323590_-_RCE.jpg',
    ],
  },
});
