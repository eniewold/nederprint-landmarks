import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-catharinakathedraal-utrecht';
const origin = [136972,455514];
const angle = 25.8 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.129;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(60)));
}


// 3DBAG geeft de dakvlakken van het schip, de twee dwarsarmen en het polygonaal koor.
const nave = roofed([[-35.76,-9.35],[2.43,-9.32],[2.43,3.98],[-35.76,3.92]],
  [[-0.001,1.374,33.979],[-0.005,-1.356,28.089]]);
const choir = roofed([[3.02,-8.01],[27.83,-7.91],[31.04,-4.32],
  [30.84,-0.28],[27.77,3.70],[27.24,5.08],[3.02,5.43]],
  [[-0.006,1.454,34.555],[0.010,-1.42,28.056],[-1.868,-0.056,81.055],
    [-1.014,-1.071,55.392],[-1.138,1.198,63.987]]);
const northTransept = roofed([[-2.35,-3.00],[6.76,-2.97],[6.64,9.20],[-2.35,9.17]],
  [[1.802,0.016,27.19],[-1.731,0.015,35.112]]);
const southTransept = roofed([[-2.42,-13.57],[6.92,-13.49],[7.00,-2.98],[-2.40,-2.92]],
  [[1.751,-0.021,27.087],[-1.738,-0.035,35.004]]);
const southAisle = roofed([[-29.56,-13.30],[-24.32,-13.34],[-24.33,-13.69],
  [-2.27,-13.55],[-2.26,-7.65],[-29.53,-7.66]], [[-0.001,0.705,23.02]]);
const northAisle = roofed([[-29.58,3.40],[-2.24,3.47],[-2.26,9.18],[-29.58,9.20]],
  [[-0.002,-0.718,20.062]]);
const westChapel = roofed([[-34.96,-11.45],[-33.25,-13.14],[-29.30,-13.35],
  [-28.43,-11.98],[-28.46,-7.63],[-34.95,-7.63]],
  [[0.116,1.22,33.777],[1.437,0.103,65.086],[-1.22,0.04,-17.28]]);

// De lage sacristie en aansluiting op het convent vallen onder hetzelfde BAG-pand.
const sacristy = roofed([[6.59,3.43],[27.40,4.59],[28.12,2.77],[30.76,-0.44],
  [32.43,0.47],[32.01,1.20],[34.45,1.66],[33.56,11.02],[27.38,12.36],
  [27.46,10.43],[6.62,9.24]], [[-0.024,-0.002,11.28]]);
const eastConnection = roofed([[27.38,10.16],[33.71,10.97],[46.03,12.30],[46.76,4.60],
  [48.15,4.75],[47.25,14.60],[27.38,12.36]], [[-0.013,0.174,6.216]]);
const southAnnex = roofed([[18.40,-8.20],[18.47,-9.48],[27.83,-9.43],
  [28.80,-8.89],[28.20,-7.21],[18.36,-7.37]], [[-0.013,1.021,17.594],[-0.015,-0.51,5.22]]);

const towerCentre = [-32.16,5.27];
const octagon = (centre,radius) => Array.from({length:8},(_,index) => {
  const phi=(index+0.5)*Math.PI/4;
  return [centre[0]+radius*Math.cos(phi),centre[1]+radius*Math.sin(phi)];
});
function radialLoft(centre, first, second) {
  return hull([...ring3(octagon(centre,first[1]),relative(first[0])),
    ...ring3(octagon(centre,second[1]),relative(second[0]))]);
}
function radialProfile(centre, sections) {
  return sections.slice(1).map((section,index) => radialLoft(centre,sections[index],section));
}
const towerFoot = [[-35.28,3.54],[-34.92,2.21],[-28.83,2.15],[-28.48,3.86],
  [-28.52,7.88],[-29.03,9.20],[-33.12,8.48],[-34.92,8.60],[-34.91,6.83],[-35.79,5.59]];
const westTowerBase = prism(towerFoot,base,relative(19.2));
const towerMasonry = hull([...ring3(octagon(towerCentre,3.63),base),
  ...ring3(octagon(towerCentre,3.25),relative(36.20))]);
const belfryCap = radialProfile(towerCentre,[
  [35.73,3.16],[36.16,3.56],[36.28,3.56],[37.25,2.56],[38.30,1.89],[39.24,1.56],
]);
const bellLantern = radialProfile(towerCentre,[
  [39.16,1.47],[39.52,1.69],[40.35,2.01],[40.96,2.25],[41.15,2.23],
  [42.10,1.75],[42.91,1.40],[43.30,1.38],
]);
const spire = radialProfile(towerCentre,[
  [43.23,1.36],[43.73,0.96],[44.64,0.68],[48.52,0.43],[52.27,0.36],[55.19,0.23],
]);

const crossingCentre = [2.26,-2.31];
const fleche = radialProfile(crossingCentre,[
  [28.56,1.52],[32.17,1.42],[33.52,1.39],[34.12,1.05],[39.05,0.23],
]);

// De topgevel heeft een gemetselde schouder, voluten als reliëf en een smalle bekroning.
const gable = roofed(rect(-35.92,-7.76,-34.86,2.42),
  [[0,1.49,36.57],[0,-1.49,29.52]]);
const gableShoulders = [
  roofed(rect(-36.00,-7.70,-35.30,-5.66),[[0,1.62,37.46]]),
  roofed(rect(-36.01,0.62,-35.30,2.69),[[0,-1.45,28.90]]),
  roofed(rect(-36.03,-4.54,-35.36,-0.13),[[0,1.36,37.65],[0,-1.36,31.05]]),
  roofed(rect(-36.02,-3.06,-35.32,-1.66),[[0,1.51,37.33],[0,-1.44,30.38]]),
];
const flankingPiers = [
  roofed(rect(-37.30,-7.77,-34.72,-6.62),[[1.27,0,74.62]]),
  roofed(rect(-37.30,2.39,-34.64,3.52),[[1.27,0,74.65]]),
];

function aisleBrace(x,outerY,innerY,north) {
  const outerFoot = rect(x-.50,outerY-.18,x+.50,outerY+.18);
  const pierFoot = rect(x-.69,north ? outerY-.83 : outerY-.50,
    x+.69,north ? outerY+.52 : outerY+.83);
  const pierHead = rect(x-.48,north ? outerY-.67 : outerY-.26,
    x+.48,north ? outerY+.24 : outerY+.67);
  const raised = rect(x-.47,innerY-.19,x+.47,innerY+.19);
  const peak = north ? 22.65 : 22.27;
  const pier = hull([...ring3(pierFoot,base),...ring3(pierHead,relative(18.25))]);
  const rib = hull([...ring3(outerFoot,relative(12.15)),...ring3(outerFoot,relative(18.18)),
    ...ring3(raised,relative(12.22)),...ring3(raised,relative(peak))]);
  return [pier,rib];
}
const braces = [-24.31,-18.96,-13.60,-8.30,-2.96].flatMap(x => [
  ...aisleBrace(x,-13.23,-9.21,false),...aisleBrace(x,8.78,3.82,true),
]);

function taperedPier([x,y],[nx,ny],width,length,top) {
  const plane = (w,depth,nap) => [-w,w].flatMap(t => [
    [x-t*ny-.42*nx,y+t*nx-.42*ny,nap],
    [x-t*ny+depth*nx,y+t*nx+depth*ny,nap],
  ]);
  return hull([...plane(width/2,length,base),...plane(width*.35,length*.56,relative(top-.64)),
    [x+nx*length*.17,y+ny*length*.17,relative(top)]]);
}
const shorePiers = [
  ...[10.56,14.58,18.55,22.55,26.50].map(x =>
    taperedPier([x,9.32+(x-10)*.061],[0,1],.72,.69,11.42)),
  taperedPier([7.03,-6.76],[0,-1],1.22,1.20,21.10),
  taperedPier([11.34,-7.92],[0,-1],1.14,.91,23.12),
  taperedPier([15.49,-7.90],[0,-1],1.13,.77,23.04),
  taperedPier([19.75,-7.89],[0,-1],1.13,.94,23.10),
  taperedPier([23.63,-7.87],[0,-1],1.18,.99,23.07),
  taperedPier([27.80,-7.65],[.63,-.78],1.12,1.18,23.06),
  taperedPier([30.48,-4.26],[.86,-.51],.98,1.85,23.21),
  taperedPier([30.66,-.49],[.90,.43],.97,1.72,22.80),
  taperedPier([27.92,3.45],[.69,.72],1.02,1.38,23.12),
];
function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx,y + w*nx + d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,topIndices) {
  const inner = profile.map(([w,h],i) => [w,topIndices(i) ? h-depth*1.52 : h]);
  const outer = profile.map(([w,h],i) => [w,topIndices(i) ? h+0.46 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,0.34)]);
}

function niche(point,normal,width,sill,head,rise,depth=0.36,power=1) {
  const r = width/2;
  const profile = [[-r,sill],[r,sill]];
  for (let i=0;i<=8;i++) {
    const phi=Math.PI*i/8;
    profile.push([r*Math.cos(phi),head-rise+rise*Math.sin(phi)**power]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}


const openings = [
  niche([-35.92,-2.38],[-1,0],5.91,12.31,26.32,2.80,.55,1.40),
  niche([-35.92,-2.38],[-1,0],3.24,4.13,10.67,1.77,.62,1.32),
  niche([-35.86,-5.79],[-1,0],1.63,4.38,7.39,.66,.40),
  niche([-35.85,0.86],[-1,0],1.63,4.38,7.38,.66,.40),
  niche([2.31,-13.52],[0,-1],3.54,8.0,21.75,2.14,.44,1.36),
  niche([2.24,9.18],[0,1],3.57,8.0,21.71,2.14,.43,1.36),
  niche([30.87,-2.53],[1,0],1.92,10.15,21.18,1.39,.43,1.30),
  niche([29.24,-6.18],[.69,-.72],1.73,10.36,21.81,1.35,.47,1.32),
  niche([29.30,1.68],[.77,.64],1.83,11.18,21.56,1.38,.43,1.32),
];
for (const x of [-27.00,-21.65,-16.29,-10.97,-5.63]) {
  openings.push(
    niche([x,-9.33],[0,-1],2.65,17.59,22.35,1.13,.39,1.34),
    niche([x,3.94],[0,1],2.63,17.60,22.39,1.13,.38,1.34),
    niche([x,-13.58],[0,-1],2.83,7.77,13.43,1.04,.46,1.36),
    niche([x,9.20],[0,1],2.83,7.70,13.46,1.04,.45,1.36),
  );
}
for (const x of [9.18,13.61,17.77,21.75,25.64]) {
  openings.push(
    niche([x,-7.94],[0,-1],2.21,10.29,21.98,1.51,.45,1.32),
    niche([x,5.36-(x-9)*.018],[0,1],2.18,11.49,21.93,1.49,.47,1.32),
  );
}
for (const index of [0,1,2,3,4,5,6,7]) {
  const normal = [Math.cos(index*Math.PI/4),Math.sin(index*Math.PI/4)];
  const point = [towerCentre[0]+normal[0]*3.05,towerCentre[1]+normal[1]*3.05];
  openings.push(niche(point,normal,1.40,30.70,34.63,.88,.40,1.32));
}
// Maak bij de overgang naar float32 alleen bruikbare driehoeken aan.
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


const parts = [nave,choir,northTransept,southTransept,southAisle,northAisle,westChapel,
  sacristy,eastConnection,southAnnex,westTowerBase,towerMasonry,gable,
  ...belfryCap,...bellLantern,...spire,...fleche,...gableShoulders,...flankingPiers,...braces,...shorePiers];
const church = weldExportSolid(union(parts).subtract(union(openings)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Catharinakathedraal (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-38.41,-10.16],[-38.50,-6.16],[-38.62,-2.34],[-38.63,1.11],[-38.54,5.61],
    [-33.18,9.59],[-28.72,10.37],[-24.14,10.43],[-19.17,10.41],[-13.73,10.47],[-8.37,10.38],
    [-2.75,10.32],[2.38,10.34],[7.00,10.54],[11.68,11.24],[16.19,11.44],[20.82,11.72],
    [25.64,12.16],[30.26,13.81],[36.48,14.75],[42.37,15.30],[48.27,15.51],
    [49.16,10.01],[49.22,5.26],[46.41,3.81],[41.94,3.90],[36.77,3.95],[35.57,-1.05],
    [33.46,-6.20],[30.00,-9.39],[25.79,-10.44],[20.98,-10.50],[16.67,-9.39],
    [12.42,-9.39],[8.49,-9.84],[7.84,-14.62],[3.43,-14.66],[-2.43,-14.70],
    [-7.72,-14.94],[-13.17,-14.97],[-18.15,-15.08],[-23.66,-14.69],[-32.81,-14.44]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000054180'],
  description:'Laatgotische kruisbasiliek met westtoren van Alfred Tepe, dubbele dakhoogte, steunberen en een slanke dakruiter.',
  realWorld:{address:'Lange Nieuwstraat 36, Utrecht',architect:'Alfred Tepe (westbouw en toren)',
    construction:'circa 1470–1551, westwaarts verlengd rond 1900',monumentStatus:'rijksmonument 36264',
    bagFootprintM2:1475.36,groundNapM:groundNap,naveRidgeNapM:31.44,
    highestAHNNapM:55.188,spireTopNapM:55.19},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/36264',
    'https://erfgoed.utrecht.nl/verhalen/catharijneconvent',
    'https://commons.wikimedia.org/wiki/File:Plattegrond_van_tekening_W.A.Hemsing,_sept-1918_-_Utrecht_-_20234438_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Lengtedoorsnede_opmeting_juni_1919,_J.Plantenga_-_Utrecht_-_20234439_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/Category:St._Catharinakerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000054180',
    'https://www.ahn.nl/ahn-viewer'],
}});
