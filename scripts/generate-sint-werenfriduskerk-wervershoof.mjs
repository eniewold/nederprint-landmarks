// Sint-Werenfriduskerk, Wervershoof. De lokale X-as volgt de schipnok.
// Footprint en hoofdmaten uit BAG, AHN en PDOK-luchtfoto. De achtkantige
// bovenbouw, vier hoektorentjes en de gevelindeling volgen de buitenfoto's.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-werenfriduskerk-wervershoof';
const origin = [139536,526931];
const angle = 109.83 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.81;
const base = -.60;
const z = nap => nap - groundNap;

const naveRidge = 22.66;
const naveY = -1.43;
const crossX = 5.86;
const crossRidge = 22.73;
function roofed(outline, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,44));
}
const gabledY = (ridge,height,s) => [[0,s,height-s*ridge],[0,-s,height+s*ridge]];
const gabledX = (ridge,height,s) => [[s,0,height-s*ridge],[-s,0,height+s*ridge]];
const mainRoof = gabledY(naveY,naveRidge,1.453);
const nave = roofed(rect(-22.03,-7.53,7.63,4.40),mainRoof);
const choir = roofed([
  [6.68,-7.50],[21.21,-7.50],[23.43,-5.99],[26.02,-3.31],
  [26.02,.29],[23.44,3.33],[21.14,4.40],[6.68,4.40],
],[
  ...mainRoof,
  [-1.393,0,22.58 + 1.393*21.05],
  [-1.108,-.902,22.58 + 1.108*21.05 + .902*naveY],
  [-1.096, .937,22.54 + 1.096*21.05 - .937*naveY],
]);

const crossing = roofed([
  [-.17,-12.78],[11.62,-12.89],[11.79,10.32],
  [.76,10.32],[.55,9.02],[-.17,9.02],
],gabledX(crossX,crossRidge,1.469));
const northAisle = roofed(rect(-20.07,-11.88,1.10,-7.04),[[0,.599,14.20]]);
const southAisle = roofed(rect(-20.07,4.10,1.13,8.52),[[0,-.602,12.37]]);
const northVestibule = roofed(rect(-21.55,-11.08,-19.57,-7.10),[[-.111,.613,9.08]]);
const southVestibule = roofed(rect(-21.50,3.56,-19.54,7.81),[[-.105,-.624,7.58]]);
const northChoirAisle = roofed(rect(11.25,-11.34,18.56,-6.84),[[0,.612,14.15]]);
const southChoirAisle = roofed(rect(10.96,4.16,18.63,8.91),[[0,-.607,12.35]]);

const northSacristy = roofed(rect(18.23,-12.75,23.54,-5.95),[
  ...gabledX(20.80,8.40,1.54),[0,-1.60,-3.63],
]);
const southSacristy = roofed(rect(18.23,3.27,23.42,11.06),[
  ...gabledX(20.79,8.28,1.52),[0,1.45,.29],
]);
const northPorch = roofed(rect(3.57,-14.58,8.28,-12.61),[[.003,.699,12.85]]);
const southPorch = roofed(rect(5.89,8.76,8.44,10.95),[[.005,-.870,12.53]]);
const choirAnnex = box(10.89,8.57,base,18.42,10.32,z(2.94));
const lowLinks = [
  box(-6.62,8.39,base,-.09,11.19,z(2.57)),
  box(-3.95,8.44,base,.54,13.55,z(2.57)),
  box(.24,8.48,base,4.20,13.55,z(3.93)),
];

const face = (x,y,nx,ny) => (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
function buttress(at,width,reach,knee,head,foot=groundNap+base) {
  return hull([
    ...ring3([at(-width/2,-.26),at(width/2,-.26),at(width/2,reach),at(-width/2,reach)],z(foot)),
    ...ring3([at(-width/2,reach),at(width/2,reach)],z(knee)),
    ...ring3([at(-width/2,-.26),at(width/2,-.26)],z(head)),
  ]);
}
const navePiers = [-18.99,-14.69,-10.07,-5.58,-1.02].flatMap(x => [
  buttress(face(x,-11.87,0,-1),1.16,.60,6.58,8.11),
  buttress(face(x,8.52,0,1),1.13,.53,6.32,7.92),
  buttress(face(x,-7.53,0,-1),1.03,.47,13.32,15.10,9.21),
  buttress(face(x,4.40,0,1),1.02,.49,13.47,15.07,9.37),
]);
const endPiers = [
  buttress(face(1.05,-12.74,-Math.SQRT1_2,-Math.SQRT1_2),1.33,.95,13.26,16.08),
  buttress(face(11.40,-12.79,Math.SQRT1_2,-Math.SQRT1_2),1.33,.95,13.24,16.07),
  buttress(face(1.15,10.24,-Math.SQRT1_2,Math.SQRT1_2),1.28,.97,13.22,15.93),
  buttress(face(11.22,10.24,Math.SQRT1_2,Math.SQRT1_2),1.28,.86,13.21,15.89),
];
const choirPiers = [
  ...[12.15,16.47,19.81].flatMap(x=>[
    buttress(face(x,-7.50,0,-1),1.01,.50,13.35,15.42,x===19.81 ? 5.55 : 7.90),
    buttress(face(x,4.40,0,1),1.01,.51,13.35,15.34,x===19.81 ? 5.55 : 7.90),
  ]),
  buttress(face(23.43,-5.97,.50,-.866),1.11,1.17,13.77,15.68),
  buttress(face(26.01,-3.32,.90,-.436),1.12,1.25,13.66,15.45),
  buttress(face(26.01,.27,.87,.493),1.12,1.18,13.72,15.39),
  buttress(face(23.43,3.33,.55,.835),1.12,1.08,13.76,15.45),
];
const sacristyPiers = [
  buttress(face(23.38,10.84,Math.SQRT1_2,Math.SQRT1_2),1.11,.60,4.93,6.40),
  buttress(face(23.42,-12.58,Math.SQRT1_2,-Math.SQRT1_2),1.11,.62,4.95,6.51),
];

const dormers = [-11.56,-1.42].flatMap(x => [
  roofed(rect(x-.58,-4.73,x+.58,-2.36),gabledX(x,20.32,1.17)),
  roofed(rect(x-.58,.12,x+.58,2.50),gabledX(x,20.42,1.17)),
]);
dormers.push(
  roofed(rect(2.06,5.83,4.34,6.99),gabledY(6.41,19.88,1.16)),
  roofed(rect(7.91,-10.10,10.03,-8.92),gabledY(-9.51,20.11,1.16)),
  roofed(rect(22.84,-1.94,24.78,-.79),gabledY(-1.37,20.11,1.23)),
  roofed(rect(16.34,.32,17.48,2.62),gabledX(16.91,20.02,1.18)),
);

const towerX = -22.91;
const towerY = -1.31;
const octX = -23.13;
const octY = -1.68;
const spireShoulder = 45.42;
const spireTip = [-23.53,-1.70,57.07];
const square = (cx,cy,r) => rect(cx-r,cy-r,cx+r,cy+r);
const towerRing = r => square(towerX,towerY,r);
const polygon = (cx,cy,r,sides,phase) => Array.from({length:sides},(_,i) => {
  const a=phase+2*Math.PI*i/sides;
  return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
});
const octRing = (x,y,r) => polygon(x,y,r,8,Math.PI/8);
const upperRing = r => octRing(octX,octY,r);

const towerBase = hull([
  ...ring3(towerRing(3.61),base),
  ...ring3(towerRing(3.58),z(17.02)),
]);
const towerMiddle = hull([
  ...ring3(towerRing(3.54),z(16.49)),
  ...ring3(square(-22.99,-1.44,3.46),z(27.79)),
]);
const belfrySquare = prism(square(-23.00,-1.48,2.99),z(27.38),z(36.96));
const belfryOctagon = hull([
  ...ring3(octRing(-23.02,-1.52,2.95),z(33.55)),
  ...ring3(upperRing(2.56),z(39.21)),
  ...ring3(upperRing(2.52),z(spireShoulder+.09)),
]);
function towerBelt(profile,r,nap,project) {
  return hull([
    ...ring3(profile(r-.09),z(nap-.46)),
    ...ring3(profile(r+project),z(nap)),
    ...ring3(profile(r+project),z(nap+.17)),
    ...ring3(profile(r-.09),z(nap+.39)),
  ]);
}
const towerBelts = [
  towerBelt(towerRing,3.58,16.54,.18),
  towerBelt(r=>square(-22.99,-1.44,r),3.47,27.28,.27),
  towerBelt(upperRing,2.53,45.10,.18),
];

const frontProjection = box(-26.75,-4.92,base,-25.9,1.50,z(16.93));
const towerPiers = [
  [-26.47,-4.43,-1,0],[-26.47,1.80,-1,0],
  [-22.35,-4.82,0,-1],[-22.35,2.15,0,1],
].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),1.18,.54,25.79,27.12));
const entryStep = box(-27.19,-3.47,base,-26.50,.50,z(.04));

function stairTurret(cx,cy,r,roofBase,roofTop) {
  const outline=octRing(cx,cy,r);
  return union([
    prism(outline,base,z(roofBase + .07)),
    hull([...ring3(outline,z(roofBase)),[cx,cy,z(roofTop)]]),
  ]);
}
const stairTurrets = [stairTurret(-22.63,2.56,1.08,16.19,17.71),stairTurret(-22.64,-5.03,1.08,16.07,17.57)];

const towerNormals = [[-1,0],[1,0],[0,-1],[0,1]];
const belfryFrontals = towerNormals.map(([nx,ny]) => {
  const at=face(-23.00,-1.48,nx,ny);
  return hull([
    ...ring3([at(-1.97,3.01),at(1.97,3.01),at(-1.97,1.85),at(1.97,1.85)],z(27.55)),
    ...ring3([at(-1.97,3.01),at(1.97,3.01),at(-1.97,1.85),at(1.97,1.85)],z(36.35)),
    ...ring3([at(0,3.00),at(0,1.48)],z(41.45)),
  ]);
});
const turretCentres = [[-25.31,-3.72],[-20.65,-3.70],[-25.30,.82],[-20.64,.78]];
const cornerTurrets = turretCentres.map(([x,y]) => {
  const root=octRing(x,y,.76);
  const shaft=octRing(x,y,1.11);
  const eave=octRing(x,y,1.06);
  return union([
    hull([...ring3(root,z(27.36)),...ring3(shaft,z(28.80)),...ring3(shaft,z(35.60))]),
    hull([...ring3(eave,z(35.48)),[x-.09,y-.05,z(40.43)]]),
  ]);
});
const spire = hull([
  ...ring3(upperRing(2.51),z(spireShoulder-.12)),
  [spireTip[0],spireTip[1],z(spireTip[2])],
]);
const spireDormers = towerNormals.map(([nx,ny])=>{
  const at=face(octX-.17,octY,nx,ny);
  return hull([
    ...ring3([at(-.46,1.14),at(.46,1.14),at(-.46,1.56),at(.46,1.56)],z(48.42)),
    ...ring3([at(-.46,1.71),at(.46,1.71)],z(49.82)),
    ...ring3([at(0,1.64),at(0,1.15)],z(50.60)),
  ]);
});

function lancet(at,width,sill,spring,crown,depth=.38) {
  const edge=width/2;
  const outline=[
    [-edge,sill],[edge,sill],[edge,spring],[.59*edge,crown-.30*(crown-spring)],
    [0,crown],[-.59*edge,crown-.30*(crown-spring)],[-edge,spring],
  ];
  const section=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.47),...section(.39,.55)]);
}
function rose(at,r,centre,depth=.36) {
  const section=(d,rise)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    const s=Math.sin(a);
    return [...at(r*Math.cos(a),d),z(centre+r*s+rise*Math.max(s,0))];
  });
  return hull([...section(-depth,-.41),...section(.36,.47)]);
}
const windows = [
  lancet(face(-26.75,-1.31,-1,0),2.27,.13,4.01,6.65,.53),
  rose(face(-26.75,-1.31,-1,0),1.30,11.32,.40),
  lancet(face(-22.63,3.55,0,1),.92,9.44,11.84,12.58,.31),
  lancet(face(-22.64,-6.03,0,-1),.92,9.38,11.73,12.48,.31),
  lancet(face(26.02,-1.49,1,0),1.63,6.99,12.24,14.22,.44),
  lancet(face(24.67,-4.69,.713,-.701),1.54,6.92,12.08,14.11,.43),
  lancet(face(24.68,1.88,.75,.66),1.54,6.92,12.08,14.11,.43),
  lancet(face(20.73,4.40,0,1),1.46,7.63,11.75,13.86,.42),
  lancet(face(20.74,-7.5,0,-1),1.46,7.63,11.75,13.86,.42),
  lancet(face(23.42,7.90,1,0),1.32,2.05,4.71,5.93),
  lancet(face(23.54,-9.07,1,0),1.32,2.04,4.66,5.86),
];
for (const x of [-16.87,-12.37,-7.85,-3.30]) {
  for (const [y,ny] of [[-11.87,-1],[8.52,1]]) {
    windows.push(lancet(face(x,y,0,ny),2.02,1.43,4.91,6.50,.35));
  }
  for(const [y,ny] of [[-7.53,-1],[4.4,1]]) {
    for(const s of [-.61,.61]) {
      windows.push(lancet(face(x+s,y,0,ny),.93,10.11,12.08,13.41,.34));
    }
  }
}
for (const [y,ny] of [[-12.79,-1],[10.27,1]]) {
  windows.push(rose(face(crossX,y,0,ny),2.02,11.61,.46));
  for (const s of [-1.76,-.60,.60,1.76]) {
    windows.push(lancet(face(crossX+s,y,0,ny),.92,2.74,7.25,8.47,.33));
  }
  for (const s of [-1.10,0,1.10]) {
    windows.push(lancet(face(crossX+s,y,0,ny),.93,16.26,18.57,20.15,.35));
  }
}
for (const [nx,ny] of towerNormals) {
  const lower=face(towerX+nx*3.51,towerY+ny*3.51,nx,ny);
  const upper=face(-23.00+nx*3.01,-1.48+ny*3.01,nx,ny);
  if (nx!==1) {
    for(const s of [-1.31,0,1.31]) {
      windows.push(lancet((u,d)=>lower(u+s,d),1.03,19.05,22.56,24.49,.41));
    }
  }
  windows.push(
    lancet(upper,1.62,29.52,32.88,34.60,.46),
    rose(upper,.86,36.16,.38),
    lancet(upper,.94,38.72,39.58,40.46,.34),
  );
}

const church = union([
  nave,choir,crossing,northAisle,southAisle,northVestibule,southVestibule,northChoirAisle,southChoirAisle,
  northSacristy,southSacristy,northPorch,southPorch,choirAnnex,...lowLinks,
  ...navePiers,...endPiers,...choirPiers,...sacristyPiers,...dormers,
  towerBase,towerMiddle,belfrySquare,belfryOctagon,...towerBelts,frontProjection,...towerPiers,entryStep,...stairTurrets,
  ...belfryFrontals,...cornerTurrets,spire,...spireDormers,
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
    name: 'Sint Werenfriduskerk (Wervershoof)', origin, xAxis, groundOffsetMetres: -.06,
    groundHeight: groundNap,
    groundSamplePoints: [[-27,-3],[-27,1],[-23,4],[-21,-12],[-4,14.4],[0,14.8],[4,14.55],
      [24,11.8],[24,5.6],[28,0],[28,-5],[16,-12.5],[10,-14],[6,-15.5],[-4,-13],[-10,-13],[-16,-13]],
    replacesBuildings: ['NL.IMBAG.Pand.0459100000005074'],
    description: 'Neogotische kruisbasiliek met roosvensters in de dwarsgevels, een driezijdig koor en een westtoren met vier polygonale torentjes.',
    realWorld: {
      nationalMonument: 38671, complex: 501524, completion: 1875, architect: 'Th. Asseler',
      groundNapM:groundNap,naveRidgeNapM:naveRidge,transeptRidgeNapM:crossRidge,
      spireShoulderNapM:spireShoulder,spireTopNapM:spireTip[2],spireTopMeasuredNapM:57.82,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38671',
      'https://kennis.cultureelerfgoed.nl/index.php/Complexen/501524',
      'https://reliwiki.nl/index.php/Wervershoof,_Dorpsstraat_73_-_Werenfridus',
      'https://commons.wikimedia.org/wiki/Category:Sint-Werenfriduskerk_(Wervershoof)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0459100000005074',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
