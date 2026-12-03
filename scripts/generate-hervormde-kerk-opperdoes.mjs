// Hervormde kerk aan de Kerkebuurt in Opperdoes.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-opperdoes';
const origin = [134247, 530466];
const angle = 21.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .86;
const base = -1.02;
const z = nap => nap - groundNap;
const churchPlan = [
  [-7.86,-4.80],[6.62,-4.81],[9.18,-3.74],[10.67,-1.55],
  [10.75,1.18],[9.57,3.35],[6.67,3.85],[-7.81,3.99],
];
const longitudinal = [[-.003,1.386,13.973],[-.011,-1.340,11.865]];
const roofPlanes = [
  ...longitudinal,[-1.197,-.572,20.497],[-1.118,.909,21.037],
];
function roof(plan,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(30)));
}

const church = roof(churchPlan,roofPlanes);
const gable = roof(rect(-7.93,-4.82,-7.45,3.98),longitudinal.map(([a,b,c])=>[a,b,c+.16]));

function square(cx,cy,hx,hy,height) {
  return ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(height));
}
function towerRing(height,projection=0) {
  const relativeHeight = (height-groundNap)/(17.75-groundNap);
  return square(-9.57+.41*relativeHeight,-.565-.17*relativeHeight,
    1.99-.14*relativeHeight+projection,2.29-.18*relativeHeight+projection,height);
}
const tower = hull([...towerRing(groundNap+base),...towerRing(17.79)]);
function cornice(height, projection) {
  return hull([
    ...towerRing(height-projection-.16,-.03),...towerRing(height,projection),
    ...towerRing(height+.18,projection),
  ]);
}
const crown = hull([
  ...towerRing(16.97,-.02),...towerRing(17.32,.23),...towerRing(18.22,.23),
]);
const stoneSpire = hull([
  ...ring3(circle([-9.04,-.79],1.61,8,Math.PI/8),z(18.02)),
  ...ring3(circle([-8.83,-.92],1.02,8,Math.PI/8),z(21.57)),
  ...ring3(circle([-8.65,-1.06],.38,8,Math.PI/8),z(24.77)),
  [-8.52,-1.16,z(27.08)],
]);

function facade(x,y,nx,ny) {
  return (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
}
function buttress(at,height,width=.91,depth=.59) {
  const section = (h,outer,half) => [
    ...[-half,half].flatMap(u=>[-.39,outer].map(d=>[...at(u,d),z(h)])),
  ];
  return hull([
    ...section(groundNap+base,depth,width/2),...section(3.43,depth-.08,width/2),
    ...section(height-.74,depth*.61,width*.44),...section(height,.10,width*.37),
  ]);
}
const supports = [];
for (const x of [-4.54,-1.69,1.11,3.90,6.70]) {
  const y = 3.99-(x+7.81)*.0096;
  supports.push(buttress(facade(x,y,.010,1),6.40,.89,.54));
}
for (const x of [-4.66,-1.90,.87,3.64,6.48]) {
  supports.push(buttress(facade(x,-4.80,0,-1),6.58,.88,.57));
}
for (const [x,y,nx,ny,h] of [
  [-7.75,3.90,-.67,.74,6.54],[-7.69,-4.65,-.67,-.74,6.46],
  [9.18,-3.74,.50,-.866,6.89],[10.67,-1.53,.81,-.59,6.87],
  [10.73,1.18,.88,.47,6.89],[9.57,3.35,.49,.87,6.69],
]) supports.push(buttress(facade(x,y,nx,ny),h,.86,.54));

function arched(at,width,sill,spring,rise,depth,pointed=false) {
  const radius = width/2;
  const arch = pointed ? [[radius,spring],[.58*radius,spring+.65*rise],[0,spring+rise],
    [-.58*radius,spring+.65*rise],[-radius,spring]] : Array.from({length:7},(_,i)=>[
      radius*Math.cos(i*Math.PI/6), spring+rise*Math.sin(i*Math.PI/6),
    ]);
  const outline = [[-radius,sill],[radius,sill],...arch];
  const section = (d,drop) => outline.map(([u,h],i) =>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.35,-.43),...section(-depth,depth+.14)]);
}
function orb(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(width/2*Math.cos(angle),d),
      z(height+width/2*Math.sin(angle)-(d<0 ? depth+.40 : 0))];
  })));
}
const west = facade(-11.49,-.60,-1,0);
const recesses = [
  arched(west,1.99,1.02,5.08,1.45,.38,true),
  arched(west,1.21,.95,3.33,.46,.49),orb(west,1.08,4.76,.46),
];
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const top = facade(-9.23+nx*1.86,-.72+ny*2.12,nx,ny);
  for (const shift of [-.61,.61]) {
    const offset = (u,d) => top(u+shift,d);
    recesses.push(arched(offset,.86,13.05,15.46,.56,.47));
  }
  if (nx!==1) {
    const middle = facade(-9.32+nx*1.89,-.67+ny*2.17,nx,ny);
    recesses.push(arched(middle,2.10,8.35,11.05,.10,.26));
    for (const shift of [-.51,.51]) {
      recesses.push(arched((u,d)=>middle(u+shift,d),.63,8.69,10.48,.37,.31));
    }
  }
  if (ny!==0 || nx===-1) recesses.push(orb(top,.99,16.44,.32));
}
for (const x of [-6.25,-3.17,-.37,2.45,5.16]) {
  recesses.push(arched(facade(x,-4.80,0,-1),1.48,2.62,5.85,.88,.37,true));
}
for (const x of [-6.18,-3.08,-.29,2.50,5.28]) {
  const y = 3.99-(x+7.81)*.0096;
  recesses.push(arched(facade(x,y,.010,1),1.48,2.64,5.87,.88,.37,true));
}
for (const [x,y,nx,ny] of [
  [7.89,-4.27,.39,-.92],[9.93,-2.61,.826,-.563],[10.72,-.18,.999,-.029],
  [10.14,2.30,.879,.476],[8.10,3.62,.170,.985],
]) recesses.push(arched(facade(x,y,nx,ny),1.23,3.00,6.04,.81,.39,true));

const body = union([
  church,gable,tower,cornice(7.43,.09),cornice(12.51,.11),crown,stoneSpire,...supports,
]).subtract(union(recesses));
const parts = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), parts: parts.map(part=>[part.volume(),part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));
await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog: {
    name:'Hervormde kerk (Opperdoes)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-13.65,-3.7],[-13.62,-1.5],[-13.62,1.0],[-13.35,3.6],[-10,4.9],
      [-7,6.1],[-4,6.4],[-1,6.4],[2,6.4],[5,6.2],[8,5.9],[11.3,4.6],[12.7,2.2],
      [12.9,-.6],[12.7,-3.1],[10.4,-5.7],[7.3,-7],[4.4,-7.1],[1.2,-7.2],
      [-2,-7.1],[-5.3,-7.1],[-7.7,-7.1],[-10.5,-5.8]],
    replacesBuildings:['NL.IMBAG.Pand.0420100000001118'],
    description:'Laatgotische eenbeukige dorpskerk, met vijfzijdig koor en voorgebouwde toren met gemetselde achtkante spits.',
    realWorld:{
      construction:'toren tweede helft vijftiende eeuw, schip circa 1525, spits gereconstrueerd in 1942',
      protection:'rijksmonumenten 30669 en 30670',
      groundNapM:groundNap,naveRidgeNapM:12.90,towerTipNapM:27.08,bagFootprintM2:174.95,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30669',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30670',
      'https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0021.php',
      'https://commons.wikimedia.org/wiki/File:Toren_van_de_Hervormde_Kerk_te_Opperdoes.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_noordoosten_na_de_restauratie_-_Opperdoes_-_20327900_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000001118',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
