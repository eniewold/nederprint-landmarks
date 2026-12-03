// HH. Ursula en Gezellinnenkerk en verbonden pastorie, Warmenhuizen.
// De neoromaanse basiliek is opgebouwd uit een middenschip met langskap,
// twee lagere zijbeuken, een ronde koorsluiting en een toren met frontalen.
// De BAG-contour omsluit ook de lage verbinding en de pastorie.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hh-ursula-en-gezellinnenkerk-warmenhuizen';
const origin = [111161, 526208];
const angle = -7.37 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .28;
const base = -.54;
const z = (nap) => nap - groundNap;

const ridgeY = -.90;
const naveRidge = 16.51;
function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline, base, 50));
}
const gabledY = (ridge, height, s) =>
  [[0,s,height - s*ridge],[0,-s,height+s*ridge]];
const gabledX = (ridge, height, s) => [[s,0,height - s*ridge],[-s,0,height+s*ridge]];
const navePlanes = gabledY(ridgeY, naveRidge, .853);
const nave = roofed(rect(-16.13,-5.22,12.41,3.38), navePlanes);

const apseCentre = [15.78,-.84];
const apseArc = Array.from({length: 13}, (_,i) => {
  const a = -Math.PI/2 + i*Math.PI/12;
  return [apseCentre[0] + 4.42*Math.cos(a), apseCentre[1] + 4.35*Math.sin(a)];
});
const apseOutline = [[11.91,-5.19], ...apseArc, [11.91,3.51]];
const apseRoofRim = apseOutline.map(([x,y]) => [x*.996 + apseCentre[0]*.004, y*.996 + apseCentre[1]*.004]);
const apse = union([
  prism(apseOutline,base,z(12.25)),
  hull([...ring3(apseRoofRim,z(12.23)),[11.91,-.84,z(16.04)],[15.78,-.84,z(16.04)]]),
]);
const apseDormer = roofed(rect(16.79,-1.47,18.75,-.21),gabledY(-.84,15.46,1.30));
const choirChimney = box(12.19,-4.24,z(11.73),13.19,-3.22,z(16.93));
const northAisle = roofed(rect(-15.87,3.09,12.52,7.15), [[0,-.806,12.14]]);
const southAisle = roofed(rect(-15.91,-8.70,13.07,-5.03), [[0,.841,13.91]]);
const northSacristy = roofed(rect(12.00,3.20,17.12,7.61), [
  [-.388,-.139,11.67], [0,-.551,8.52],
]);
const southSacristy = roofed(rect(12.83,-11.55,17.57,-4.88), [[-.506,0,13.04]]);
const officePorch = box(-.73,-10.54,base,2.18,-8.53,z(3.28));
const vestibule = roofed([[2.44,-8.55],[2.51,-11.21],[4.94,-11.20],[5.90,-9.82],[6.62,-9.82],[6.62,-8.55]],
  [[-.022,0,3.19]]);
const passage = box(6.52,-15.86,base,13.03,-8.54,z(3.68));

// Het schild van de pastorie heeft twee korte flauwe zijvlakken en steilere
// voor- en achtervlakken. Het middenrisaliet en de erker krijgen eigen kappen.
const rectory = roofed([[-1.80,-15.72],[13.28,-15.72],[12.87,-21.20],[13.24,-28.70],[-1.63,-28.70]], [
  [.666,0,10.97],[-.675,0,18.19],[0,-.218,8.52],[0,.224,18.31],
]);
const rectoryRisalit = roofed(rect(-3.10,-23.28,-1.34,-21.02), gabledY(-22.16,12.67,1.92));
const rectoryBelfry = hull([
  ...ring3(rect(-3.10,-22.87,-1.93,-21.46),z(11.04)),
  ...ring3(rect(-3.10,-22.69,-1.93,-21.64),z(13.71)),
  ...ring3([[-3.10,-22.17],[-1.93,-22.17]],z(14.48)),
]);
const rectoryBay = roofed([
  [12.49,-27.58],[15.95,-27.58],[16.81,-26.71],[17.12,-25.23],
  [16.61,-23.75],[15.64,-22.67],[14.49,-22.55],[13.94,-21.03],[12.72,-21.03],
], [[-.295,0,9.21]]);
const chimneys = [
  box(1.34,-17.35,z(11.45),2.34,-16.22,z(13.45)),
  box(1.42,-27.69,z(11.29),2.42,-26.68,z(13.24)),
  box(9.03,-17.10,z(10.98),10.18,-15.97,z(13.82)),
];
const rectorySills = [
  box(-1.85,-28.74,base,-.83,-15.69,z(.67)),
  box(-3.13,-23.32,base,-1.74,-21.01,z(.67)),
];

const face = (x,y,nx,ny) => (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
function buttress(at, width, reach, knee, head, foot = groundNap + base) {
  const shell = (r) => [at(-width/2,-.26),at(width/2,-.26),at(width/2,r),at(-width/2,r)];
  return hull([
    ...ring3(shell(reach),z(foot)),
    ...ring3([at(-width/2,reach),at(width/2,reach)],z(knee)),
    ...ring3([at(-width/2,-.26),at(width/2,-.26)],z(head)),
  ]);
}
const pilasterXs = [-14.04,-9.75,-5.51,-1.43,2.66,6.70,10.90];
const aislePiers = pilasterXs.flatMap(x => [
  buttress(face(x,-8.70,0,-1),.98,.49,5.84,7.14),
  buttress(face(x,7.15,0,1),.98,.48,5.80,7.07),
  buttress(face(x,-5.22,0,-1),.92,.47,11.84,12.76,8.99),
  buttress(face(x,3.38,0,1),.92,.47,11.67,12.71,8.95),
]);
const endPiers = [
  buttress(face(-15.62,-8.59,-Math.SQRT1_2,-Math.SQRT1_2),1.25,1.02,10.52,12.29),
  buttress(face(-15.62,7.01,-Math.SQRT1_2,Math.SQRT1_2),1.25,1.03,10.48,12.17),
  buttress(face(12.10,-8.54,0,-1),1.06,.48,7.97,9.65),
  buttress(face(12.10,7.02,0,1),1.06,.48,8.03,9.55),
];
const dormers = [-6.15,5.15].flatMap(x => [
  roofed(rect(x-.55,-4.58,x+.55,-2.62),gabledX(x,14.61,1.13)),
  roofed(rect(x-.55,.80,x+.55,2.78),gabledX(x,14.51,1.13)),
]);

const towerX = -16.22;
const towerY = -1.02;
const square = (cx,cy,r) => rect(cx-r,cy-r,cx+r,cy+r);
const towerRing = (r) => square(towerX,towerY,r);
const octRing = (cx,cy,r) => Array.from({length:8},(_,i) => {
  const a=Math.PI/8+i*Math.PI/4;
  return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
});
const towerBase = hull([
  ...ring3(towerRing(2.69),base), ...ring3(towerRing(2.60),z(12.55)),
]);
const towerMiddle = hull([
  ...ring3(towerRing(2.48),z(12.10)), ...ring3(towerRing(2.44),z(19.77)),
]);
const belfry = hull([
  ...ring3(towerRing(2.31),z(19.41)), ...ring3(towerRing(2.18),z(26.63)),
]);
function towerBelt(r, nap, projection) {
  return hull([
    ...ring3(towerRing(r-.09),z(nap-.46)),
    ...ring3(towerRing(r+projection),z(nap)),
    ...ring3(towerRing(r+projection),z(nap+.17)),
    ...ring3(towerRing(r-.09),z(nap+.42)),
  ]);
}
const towerBelts = [towerBelt(2.65,5.20,.17),towerBelt(2.56,12.30,.16),towerBelt(2.45,19.65,.21),towerBelt(2.19,26.12,.13)];

const doorFrame = box(-19.33,-2.68,base,-18.54,.64,z(5.18));
const entrySteps = [
  box(-19.55,-2.80,base,-18.57,.79,z(.52)),
  box(-19.43,-2.70,base,-18.57,.68,z(.76)),
];
const pilasters = [[-18.66,-3.53,-1,0],[-18.66,1.49,-1,0],[-15.98,-3.55,0,-1],[-15.98,1.51,0,1]]
  .map(([x,y,nx,ny]) => buttress(face(x,y,nx,ny),.93,.44,17.72,19.38));

function stairTurret(cx,cy,r,roofBase,roofTop) {
  const outline=octRing(cx,cy,r);
  return union([
    prism(outline,base,z(roofBase + .08)),
    hull([...ring3(outline,z(roofBase)),[cx,cy,z(roofTop)]]),
  ]);
}
const southTurret = stairTurret(-16.22,-4.29,1.10,12.07,13.67);
const northTurret = stairTurret(-16.12,2.24,1.10,12.02,13.45);

const towerShoulder = 26.57;
const spireTip = [-16.30,-.91,43.98];
const spire = hull([
  ...ring3(octRing(towerX,towerY,2.33),z(towerShoulder-.18)),
  ...ring3(octRing(-16.23,-.99,1.78),z(31.48)),
  [spireTip[0],spireTip[1],z(spireTip[2])],
]);
const gableNormals = [[-1,0],[1,0],[0,-1],[0,1]];
const belfryGables = gableNormals.map(([nx,ny]) => {
  const at=face(towerX,towerY,nx,ny);
  return hull([
    ...ring3([at(-2.16,2.13),at(2.16,2.13),at(-2.16,1.20),at(2.16,1.20)],z(25.89)),
    ...ring3([at(0,2.13),at(0,1.08)],z(30.87)),
  ]);
});

// Dat de nis naar buiten toe hoger wordt, maakt elke onderkant onder de
// kruin aflopend. De bogen blijven blinde uitsparingen.
function roundNiche(at, width, sill, spring, crown, depth=.34) {
  const arc = Array.from({length:9},(_,i) => {
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),spring+(crown-spring)*Math.sin(a)];
  });
  const points=[[-width/2,sill],[width/2,sill],...arc];
  const ring=(d,rise) => points.map(([u,h],i) => [...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...ring(-depth,-.43),...ring(.37,.49)]);
}
function roundWindow(at, r, center, depth=.34) {
  const ring=(d,rise) => Array.from({length:16},(_,i) => {
    const a=i*Math.PI/8, s=Math.sin(a);
    return [...at(r*Math.cos(a),d),z(center+r*s+rise*Math.max(s,0))];
  });
  return hull([...ring(-depth,-.38),...ring(.38,.47)]);
}
function squareNiche(at, width, sill, head, depth=.30) {
  const section=(d,rise) => [[-width/2,sill],[width/2,sill],[width/2,head+rise],[-width/2,head+rise]]
    .map(([u,h]) => [...at(u,d),z(h)]);
  return hull([...section(-depth,-.40),...section(.32,.43)]);
}

const rectoryPilasters = [-28.38,-15.99].map(y =>
  buttress(face(-1.72,y,-1,0),.93,.40,9.12,10.06));
const windows = [
  roundNiche(face(-19.33,-1.02,-1,0),2.00,.76,3.35,4.36,.40),
  roundWindow(face(-18.86,-1.02,-1,0),1.14,9.82,.38),
  roundNiche(face(-16.22,-5.31,0,-1),.92,2.26,3.41,4.01),
  roundNiche(face(-16.22,-5.31,0,-1),.92,7.22,8.38,8.86),
  roundNiche(face(-16.12,3.26,0,1),.92,2.29,3.40,4.03),
  roundNiche(face(-16.12,3.26,0,1),.92,7.32,8.46,8.92),
];
const bayCentres = [-11.89,-7.63,-3.48,.65,4.68,8.80];
for (const x of bayCentres) {
  windows.push(roundWindow(face(x,-5.22,0,-1),.94,11.33));
  windows.push(roundWindow(face(x,3.38,0,1),.94,11.38));
  for (const [shift,width,spring,crown] of [[-.83,.69,4.02,4.52],[0,.82,4.36,4.90],[.83,.69,4.02,4.52]]) {
    windows.push(roundNiche(face(x+shift,-8.70,0,-1),width,2.38,spring,crown,.33));
    windows.push(roundNiche(face(x+shift,7.15,0,1),width,2.36,spring,crown,.32));
  }
}
function apseFace(i) {
  const a=apseArc[i], b=apseArc[i+1];
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,(b[1]-a[1])/length,(a[0]-b[0])/length);
}
const apsePiers = [1,4,7,10].map(i => buttress(apseFace(i),.94,.37,10.41,11.86));
for (const at of [apseFace(2), face(20.20,-.84,1,0), apseFace(9)]) {
  windows.push(roundNiche(at,1.59,4.76,9.40,10.72,.35));
}

for (const [nx,ny] of gableNormals) {
  const middle=face(towerX+nx*2.45,towerY+ny*2.45,nx,ny);
  const upper=face(towerX+nx*2.23,towerY+ny*2.23,nx,ny);
  const attic=face(towerX+nx*2.13,towerY+ny*2.13,nx,ny);
  if (nx!==1) {
    for (const s of [-1.23,0,1.23]) {
      windows.push(roundNiche((u,d)=>middle(u+s,d),.89,14.12,17.15,18.16,.33));
    }
  }
  for (const s of [-.65,.65]) {
    windows.push(roundNiche((u,d)=>upper(u+s,d),.91,20.43,22.72,23.30,.37));
  }
  windows.push(roundWindow(upper,.70,24.47,.34),roundNiche(attic,.90,27.56,28.76,29.42,.30));
}
for (const s of [-.90,0,.90]) {
  windows.push(roundNiche(face(-18.86,towerY+s,-1,0),.67,6.12,7.02,7.52,.32));
}
for (const y of [-26.59,-24.79,-19.94,-17.95]) {
  windows.push(squareNiche(face(-1.70,y,-1,0),1.13,1.84,4.64));
  windows.push(roundNiche(face(-1.70,y,-1,0),1.26,5.43,7.33,8.09,.31));
}
windows.push(
  roundNiche(face(-3.10,-22.17,-1,0),1.34,.66,3.55,4.26,.36),
  roundNiche(face(-3.10,-22.17,-1,0),1.18,5.15,7.45,8.16,.32),
  roundNiche(face(-3.10,-22.17,-1,0),.98,9.09,10.48,11.19,.33),
  roundNiche(face(-3.10,-22.17,-1,0),.91,12.38,13.11,13.60,.32),
  ...[.34,3.31,6.04,8.72,11.39].flatMap(x => [
    squareNiche(face(x,-28.70,0,-1),1.03,1.84,4.22),
    roundNiche(face(x,-28.70,0,-1),1.15,5.12,7.00,7.60,.30),
  ]),
  roundNiche(face(17.10,-25.12,1,0),.94,1.63,3.19,3.82,.33),
);

const church = union([
  nave,apse,apseDormer,choirChimney,...apsePiers,northAisle,southAisle,northSacristy,southSacristy,officePorch,vestibule,passage,
  rectory,rectoryRisalit,rectoryBelfry,rectoryBay,...chimneys,...rectorySills,...rectoryPilasters,
  ...aislePiers,...endPiers,...dormers,
  towerBase,towerMiddle,belfry,...towerBelts,doorFrame,...entrySteps,...pilasters,southTurret,northTurret,
  ...belfryGables,spire,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const steepFaces=downFaces(church,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'HH. Ursula en Gezellinnenkerk (Warmenhuizen)', origin, xAxis, groundOffsetMetres: -.06,
    groundHeight: groundNap,
    groundSamplePoints: [[-20,-2],[-20,1],[-16,8.7],[-10,8.5],[-4,8.5],[2,8.5],[8,8.5],
      [16,8.5],[21,0],[21,-3],[18,-10],[14,-13],[14,-18],[16,-20],[18,-25],
      [-3,-29],[-4,-24],[-4,-19],[-3,-16],[0,-13],[-4,-10],[-9,-10],[-17,-9]],
    replacesBuildings: ['NL.IMBAG.Pand.0395100000010283'],
    description: 'Neoromaanse driebeukige basiliek met rond koor en achtzijdige westspits, inclusief de aangebouwde pastorie.',
    realWorld: {
      nationalMonuments: [38277,498931], churchYear: 1873, churchArchitect: 'Th. Asseler',
      rectoryYear: 1883, rectoryArchitect: 'J. van Groenendael', groundNapM:groundNap,
      naveRidgeNapM:naveRidge, rectoryRidgeNapM:13.33, spireTopNapM:spireTip[2],
      spireTopMeasuredNapM:44.43,
    },
    sources: [
      'https://www.monumenten.nl/monument/38277',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/498931',
      'https://commons.wikimedia.org/wiki/Category:Ursula_en_Gezelinnen,_Warmenhuizen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000010283',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
