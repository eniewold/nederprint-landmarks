import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'ol-vrouw-ten-hemelopneming-voorburg';
const origin = [84417,453867];
const angle = 36.90*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.10;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(38)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.64*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.93:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.56)]);
}

function arch(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.76*w,head-.63*rise],
    [.45*w,head-.33*rise],[0,head],[-.45*w,head-.33*rise],[-.76*w,head-.63*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function window(point,n,width,sill,head,depth) {
  return recess(point,n,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.20),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.60*depth),depth)]);
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const entranceRoof = [[-.008,1.720,20.297],[.011,-1.714,22.306]];
const naveRoof = [[-.011,1.721,23.647],[.011,-1.713,25.727]];
const innerChoirRoof = [[.021,1.685,19.820],[.015,-1.682,22.060]];
const choirRoof = [[0,1.706,16.317],[.013,-1.708,18.495]];
const mainVolumes = [
  roofed(rect(-17.72,-7.77,-7.52,9.12),entranceRoof),
  roofed(rect(-7.94,-8.59,9.89,9.10),naveRoof),
  roofed(rect(9.63,-7.60,12.61,9.11),innerChoirRoof),
  roofed(rect(12.38,-6.69,18.83,7.99),choirRoof),
  roofed(rect(-17.95,-7.35,-17.47,8.52),entranceRoof.map(([a,b,c])=>[a,b,c+.62])),
  roofed(rect(-8.04,-8.46,-7.61,9.07),naveRoof.map(([a,b,c])=>[a,b,c+.92])),
  roofed(rect(9.48,-8.16,9.94,9.07),naveRoof.map(([a,b,c])=>[a,b,c+.96])),
  roofed(rect(12.15,-7.56,12.67,9.07),innerChoirRoof.map(([a,b,c])=>[a,b,c+.64])),
  roofed(rect(18.47,-6.48,18.84,7.84),choirRoof.map(([a,b,c])=>[a,b,c+.62])),
];

const sideVolumes = [
  roofed(rect(-8.00,8.46,9.25,12.58),[[-.009,.020,10.05]]),
  roofed(rect(-8.19,-11.27,9.61,-8.05),[[0,-.021,10.243]]),
  roofed([[-9.14,-14.45],[-7.91,-14.45],[-7.91,-14.76],[-1.35,-14.76],
    [-1.34,-11.11],[-8.89,-11.11],[-8.89,-7.69],[-9.14,-7.69]],[[0,.047,3.98]]),
  roofed(rect(-9.13,-13.80,-7.03,-7.67),[[-.011,.020,10.65],[.15,0,12.90]]),
  roofed(rect(-7.16,-13.12,-4.01,-10.65),[[-.013,1.179,18.537]]),
  roofed(rect(-11.63,9.04,-7.71,10.73),[[-.015,-.426,8.622]]),
  roofed(rect(-8.04,11.67,-4.07,13.66),[[.010,-1.021,17.931]]),
  roofed(rect(9.51,-11.08,18.84,-5.51),[[-.003,.009,6.955]]),
  roofed(rect(12.37,6.79,18.83,9.11),[[.009,-.035,6.949]]),
  roofed(rect(-19.57,-7.79,-17.18,-2.62),[[0,.019,8.91]]),
  roofed([[-19.58,2.24],[-17.18,2.24],[-17.18,9.83],[-18.13,9.85],[-18.13,9.09],[-19.58,9.09]],
    [[-.006,.067,8.314]]),
  roofed([[-17.36,9.66],[-14.78,9.66],[-14.78,11.07],[-17.36,11.07]],[[.018,-.628,10.36]]),
];

const northGables = [
  [-4.18,-.71,[[2.733,.030,21.470],[-2.830,.016,7.624]]],
  [-1.11,2.29,[[2.807,.036,12.986],[-3.047,.047,16.325]]],
  [2.28,5.30,[[2.766,.015,4.719],[-2.834,.010,25.098]]],
];
const southGables = [
  [-4.47,-.82,[[2.806,-.015,21.553],[-2.732,-.007,8.241]]],
  [-.91,2.52,[[2.830,-.024,12.831],[-2.454,-.035,15.968]]],
  [2.46,5.52,[[2.866,-.005,4.166],[-2.592,-.079,23.792]]],
];
const transverse = [];
for (const [left,right,planes] of northGables) {
  transverse.push(roofed(rect(left,7.18,right,12.64),planes),
    roofed(rect(left,12.43,right,12.72),planes.map(([a,b,c])=>[a,b,c+.33])));
}
for (const [left,right,planes] of southGables) {
  transverse.push(roofed(rect(left,-11.33,right,-5.98),planes),
    roofed(rect(left,-11.41,right,-11.17),planes.map(([a,b,c])=>[a,b,c+.31])));
}

const portalVolumes = [];
for (const [centre,span] of [[-2.65,1.44],[.49,1.62],[3.58,1.46]]) {
  const roof = [[0,1.69,7.52-1.69*centre],[0,-1.69,7.52+1.69*centre]];
  portalVolumes.push(roofed(rect(-19.67,centre-span,-17.39,centre+span),roof));
}

const rectoryRoof = [[-.008,.987,32.757],[.013,-.973,-6.571]];
const rectory = [
  roofed([[-22.22,-24.88],[-9.09,-24.88],[-9.10,-15.60],[-22.22,-15.67]],rectoryRoof),
  roofed(rect(-18.02,-18.96,-9.10,-7.76),[[1.002,.015,25.839],[0,0,13.14]]),
  roofed(rect(-13.27,-18.96,-9.10,-13.07),[[-.293,.007,8.647]]),
  roofed(rect(-19.27,-17.88,-17.83,-14.80),[[.002,.009,10.738]]),
  roofed(rect(-22.72,-23.79,-22.02,-20.70),[[0,1.12,35.27],[0,-1.12,-14.56]]),
];

const lantern = rect(-.42,-.33,1.47,1.51);
const lanternCap = rect(-.51,-.42,1.56,1.60);
const spireFoot = rect(-.16,-.05,1.22,1.26);
const shoulder = rect(.13,.21,.92,1.02);
const flèche = [
  prism(lantern,rel(22.40),rel(27.30)),
  loft(lantern,27.04,lanternCap,27.38),
  loft(spireFoot,27.27,shoulder,29.52),
  hull([...ring(shoulder,29.44),[.52,.62,rel(34.56)]]),
];

const chimneyFoot = rect(11.13,-7.13,12.03,-6.22);
const chimney = prism(chimneyFoot,rel(6.65),rel(16.29));
const parts = [...mainVolumes,...sideVolumes,...transverse,...portalVolumes,...rectory,...flèche,chimney];
const cuts = [
  arch([-17.94,.52],[-1,0],6.34,7.55,14.55,4.20,.60),
  window([-17.94,.52],[-1,0],1.29,16.85,18.19,.33),
  arch([-19.57,-5.88],[-1,0],1.09,3.66,6.08,.72,.44),
  arch([-19.58,6.58],[-1,0],1.72,3.18,6.54,1.03,.44),
  arch([-19.58,8.02],[-1,0],.88,3.27,5.95,.58,.41),
  arch([18.84,.77],[1,0],1.35,12.66,15.03,.75,.41),
  arch([12.67,.76],[1,0],1.70,16.32,18.19,.58,.35),
];
for (const y of [-2.65,.49,3.58]) {
  cuts.push(arch([-19.67,y],[-1,0],1.87,1.32,5.45,1.48,.57));
}
for (const x of [-2.28,.59,3.68]) {
  cuts.push(arch([x,12.72],[0,1],1.77,4.89,11.58,1.65,.52));
}
for (const x of [-2.43,1.00,3.81]) {
  cuts.push(arch([x,-11.41],[0,-1],1.75,4.93,11.38,1.57,.49));
}
for (const x of [-7.58,-4.43,-1.34,1.72,4.91,8.47]) {
  parts.push(buttress([x,12.56],[0,1],.86,8.00,1.12));
}
for (const x of [-4.79,-1.08,1.95,5.46,8.92]) {
  parts.push(buttress([x,-11.25],[0,-1],.84,7.84,1.02));
}
for (const x of [-6.51,6.76,8.15]) {
  cuts.push(arch([x,12.58],[0,1],.86,4.58,8.72,.87,.40));
}
for (const x of [-6.50,6.40,7.89]) {
  cuts.push(arch([x,-11.27],[0,-1],.92,4.57,8.77,.89,.38));
}
for (const x of [13.32,14.48,15.64,16.81,17.94]) {
  cuts.push(arch([x,-6.69],[0,-1],.77,7.23,9.66,.61,.43),
    arch([x,7.98],[0,1],.75,7.23,9.64,.58,.40));
}
for (const x of [-16.41,-12.94,-9.84]) {
  parts.push(buttress([x,9.09],[0,1],.86,8.13,.53));
}
for (const y of [-23.09,-20.05,-17.40]) {
  cuts.push(window([-22.21,y],[-1,0],1.28,1.83,4.32,.37),
    window([-22.21,y],[-1,0],1.24,5.07,7.57,.34));
  cuts.push(window([-9.09,y],[1,0],1.22,2.03,4.26,.36),
    window([-9.09,y],[1,0],1.19,5.13,7.41,.32));
}
for (const x of [-19.94,-16.43,-12.23]) {
  cuts.push(window([x,-24.88],[0,-1],1.37,1.82,4.32,.37),
    window([x,-24.88],[0,-1],1.32,5.09,7.42,.34));
}
for (const [p,n] of [[[-.42,.61],[-1,0]],[[1.47,.60],[1,0]],[[.53,-.33],[0,-1]],[[.53,1.51],[0,1]]]) {
  cuts.push(window(p,n,.65,25.76,26.86,.24));
}

function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}

const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'O.L. Vrouw ten Hemelopneming (Voorburg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.12,-25.99],[-21.08,-27.09],[-16.95,-27.14],[-12.75,-27.12],
    [-7.20,-25.28],[-7.02,-19.35],[-5.48,-16.52],[-1.58,-16.62],[3.24,-14.73],
    [7.4,-14.42],[11.89,-13.23],[16.65,-13.18],[20.92,-11.06],[21.21,-6.71],
    [21.21,-1.28],[21.16,3.78],[20.92,8.65],[16.48,11.47],[12.32,12.76],
    [9.47,15.68],[4.54,15.62],[-.22,15.74],[-5.03,15.69],[-10.34,13.10],
    [-14.45,13.05],[-18.88,12.34],[-21.80,9.87],[-22.09,5.74],[-22.18,1.05],[-22.22,-4.15]],
  replacesBuildings:['NL.IMBAG.Pand.1916100000098230','NL.IMBAG.Pand.1916100000098229'],
  description:'Voormalige katholieke zaalkerk in de stijl van de Nieuwe Haagse School met getrapte zadeldaken, dakruiter en via een tussenlid verbonden pastorie.',
  realWorld:{address:'Laan van Nieuw Oosteinde 1–3, Voorburg',bagConstruction:1923,construction:'1924–1925',
    architect:'P.G. Buskens',monument:524461,rectoryMonument:524460,complexMonument:524459,
    deconsecrated:2008,groundNapM:groundNap,naveRidgeNapM:24.73,highestAHNNapM:30.775,
    spireRoofTopNapM:34.56},
  sources:['https://monumentenregister.cultureelerfgoed.nl/complexen/524459',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/524461',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/524460',
    'https://www.annaspaces.nl/locaties/onze-lieve',
    'https://midvliet.nl/actueel/nieuws-uit-voorburg/34434-nieuw-plan-voor-olvth-kerk-woningen-en-kantoorruimte-in-monument',
    'https://www.reliplan.nl/media/9459/re_00616_brochure-voorburg_v2-1.pdf#page=12',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000098230',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000098229',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
