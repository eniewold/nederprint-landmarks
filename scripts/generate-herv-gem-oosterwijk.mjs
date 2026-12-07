import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'herv-gem-oosterwijk';
const origin = [133751, 432291];
const angle = 5.94 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.08;
const base = -0.75;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline,base,z(30)));
}

function loft(stations) {
  return union(stations.slice(1).map(([z1,p1],i) => {
    const [z0,p0] = stations[i];
    return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
  }));
}

function facadeRing([x,y], [nx,ny], profile, offset) {
  return profile.map(([w,h]) => [x - ny*w + nx*offset,y + nx*w + ny*offset,z(h)]);
}

function opening(point, normal, width, sill, head, rise, depth = .34) {
  const half = width/2;
  const round = Array.from({length:9},(_,i) => {
    const a = i * Math.PI / 8;
    return [half*Math.cos(a), head-rise+Math.sin(a)*rise];
  });
  const face = [[-half,sill],[half,sill],...round];
  const inner = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h-1.42*depth])];
  const outer = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h+.35])];
  return hull([...facadeRing(point,normal,inner,-depth),...facadeRing(point,normal,face,0),
    ...facadeRing(point,normal,outer,.28)]);
}

function roundRecess(point, normal, diameter, head) {
  return hull([...facadeRing(point,normal,circle([0,head],diameter*.58,16),.23),
    ...facadeRing(point,normal,circle([0,head],diameter*.48,16),.007),
    ...facadeRing(point,normal,circle([0,head-.11],diameter*.28,16),-.12)]);
}

function pilaster(point, normal, width, end, depth, grade = base+groundNap) {
  const half = width/2;
  return hull([...facadeRing(point,normal,[[-half,grade],[half,grade],[half,end],[-half,end]],-.22),
    ...facadeRing(point,normal,[[-half,grade+(grade > base+groundNap ? .30 : 0)],
      [half,grade+(grade > base+groundNap ? .30 : 0)],[half,end-depth*1.35],[-half,end-depth*1.35]],depth)]);
}

// De kerk en beide westelijke portalen volgen het ene BAG-pand, de consistorie het tweede.
const nave = roofed([[-5.58,-2.90],[9.46,-2.90],[9.46,5.67],[-6.94,5.67],[-6.94,2.95],[-5.58,2.95]],
  [[.004,.881,12.299],[-.001,-.863,14.502]]);
const choir = roofed([[9.42,-2.055],[16.881,-2.09],[16.878,4.65],[9.42,4.65]],
  [[.039,-1.071,12.369],[-.027,1.113,10.604],[-1.47,-.03,34.743]]);
const southPorchWalls = rect(-5.555,-5.117,-1.618,-2.72);
const southPorch = loft([[base+groundNap,southPorchWalls],[5.94,southPorchWalls],
  [6.19,rect(-5.64,-5.20,-1.55,-2.70)]]);
const northPorch = roofed(rect(-8.68,3.10,-6.84,5.662),[[-.112,-.449,6.73]]);
const gableCap = loft([[12.49,rect(8.96,.79,9.40,1.63)],[14.07,rect(8.96,.79,9.52,1.63)],
  [14.27,rect(8.91,.73,9.56,1.69)]]);

const towerFoot = rect(-8.891,-.503,-4.40,3.43);
const shaft = loft([[base+groundNap,towerFoot],[14.64,rect(-8.87,-.47,-4.43,3.41)],
  [14.91,rect(-8.98,-.575,-4.34,3.515)]]);
const lantern = prism(rect(-8.10,-.01,-5.16,2.87),z(14.86),z(18.22));
const roofFoot = rect(-8.205,-.116,-5.055,2.976);
const turretCentre = [-6.63,1.43];
const oct = circle(turretCentre,1.21,8,Math.PI/8);
const spire = loft([[17.99,rect(-8.095,0,-5.165,2.86)],[18.26,roofFoot],
  [18.96,oct],[22.43,[[-6.65,1.45]]]]);

// Afschuiningen geven de lisenen, kroonlijsten en de portaalstoep steun.
function cornice(point, normal, width, nap) {
  const section = (bottom,top) => [[-width/2,bottom],[width/2,bottom],[width/2,top],[-width/2,top]];
  return hull([...facadeRing(point,normal,section(nap-.30,nap),-.065),
    ...facadeRing(point,normal,section(nap-.095,nap-.025),.095)]);
}

const details = [gableCap, pilaster([-8.885,-.27],[-1,0],.89,14.60,.14),
  pilaster([-8.887,3.16],[-1,0],.89,14.60,.14),
  pilaster([-8.58,-.498],[0,-1],.91,14.56,.19),pilaster([-4.63,-.498],[0,-1],.89,14.56,.20),
  pilaster([-5.27,-2.90],[0,-1],.90,9.22,.13),pilaster([9.07,-2.90],[0,-1],.90,9.44,.15),
  pilaster([-6.59,5.664],[0,1],.92,9.81,.12),pilaster([9.08,5.665],[0,1],.90,9.81,.15),
  cornice([1.98,-2.90],[0,-1],14.55,9.39),
  cornice([1.13,5.669],[0,1],16.03,9.55),
  prism(rect(10.04,-2.85,11.44,-1.88),base,z(3.88)),
  prism(rect(-4.42,-5.38,-2.75,-5.01),base,z(3.21)),
];

const cuts = [
  opening([-8.892,1.47],[-1,0],1.28,3.30,5.84,.61,.41),
  opening([-8.882,1.48],[-1,0],1.30,7.63,10.99,.65,.41),
  opening([-3.61,-5.199],[0,-1],1.67,3.14,5.89,.025,.42),
  opening([10.82,-2.06],[0,-1],1.04,3.81,6.92,.025,.31),
  opening([12.93,-2.074],[0,-1],1.02,4.59,6.98,.025,.32),
  opening([15.20,-2.081],[0,-1],1.04,4.59,6.99,.025,.32),
  opening([16.878,1.25],[1,0],.94,4.74,6.57,.025,.28),
  roundRecess([9.46,1.27],[1,0],.93,12.10),
];
for (const x of [-4.06,-.55,2.97,6.51]) {
  const s = x < -1.60 ? 6.36 : 5.61;
  cuts.push(opening([x,-2.9],[0,-1],1.42,s,8.87,.69));
}
for (const x of [-4.95,-.96,3.01,6.97]) {
  cuts.push(opening([x,5.667],[0,1],1.42,5.63,8.93,.69));
}
for (const [point,normal] of [
  [[-8.10,1.43],[-1,0]], [[-5.16,1.43],[1,0]], [[-6.63,-.01],[0,-1]], [[-6.63,2.87],[0,1]],
]) {
  const [nx,ny] = normal;
  for (const w of [-.69,.69]) {
    const pos = [point[0]-w*ny-nx*.013,point[1]+w*nx-ny*.013];
    cuts.push(opening(pos,normal,.92,15.12,17.61,.54,.29));
  }
}
const clock = hull([...facadeRing([-6.63,-.01],[0,-1],circle([0,17.32],.55,20),-.08),
  ...facadeRing([-6.63,-.01],[0,-1],circle([0,17.32],.34,20),.10)]);

const structure = union([nave,choir,southPorch,northPorch,shaft,lantern,spire,...details]);
const detailed = structure.subtract(union(cuts));
const church = detailed.add(clock).simplify(.00006);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Oosterwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11,-2],[-11,1],[-11,4],[-10,7],[-7,7.5],[-3,7.5],[1,7.3],[5,7.3],[8,7.3],
    [11,6.4],[14,6.2],[17,6.4],[18.5,3],[18.8,0],[18,-3.3],[15,-4],[11,-4],[8,-4.9],[4,-4.9],
    [0,-5],[-2,-6.9],[-6,-6.9],[-8,-5.4]],
  replacesBuildings:['NL.IMBAG.Pand.0545100000337639','NL.IMBAG.Pand.0545100000367206'],
  description:'Eenbeukige kerk met westtoren, houten lantaarn, ingesnoerde spits en lager voormalig koor met wolfseind.',
  realWorld:{address:'Kerkelaantje 4 en 4a, Oosterwijk',builtYear:1872,monumentNumber:23544,
    groundNapM:groundNap,naveRidgeNapM:13.43,choirRidgeNapM:11.61,
    slateSpireNapM:22.43,highestAHN5NapM:24.003},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23544',
    'https://www.kerkinoosterwijk.nl/kerkgebouw/historie/',
    'https://www.dbnl.org/tekst/gron052vijf01_01/gron052vijf01_01_0019.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0545100000337639',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0545100000367206',
    'https://www.ahn.nl/ahn-viewer'],
}});
