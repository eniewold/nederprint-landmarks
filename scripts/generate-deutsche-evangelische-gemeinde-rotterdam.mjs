import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'deutsche-evangelische-gemeinde-rotterdam';
const origin = [91374,436828];
const angle = 2.50*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.24;
const base = Math.fround(-.78);
const rel = nap => nap-groundNap;

function roofed(outline,[a,b,c]) {
  const n = Math.hypot(a,b,1);
  return prism(outline,base,rel(16)).trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
}

const roof = [.029,.001,11.02];
// Het woonhuis staat tussen de belendingen. De lagere tuinaanbouw
// beslaat alleen de noordelijke helft van de achterste travee.
const house = roofed([[-9.35,-4.83],[8.66,-4.48],[8.61,5.59],[-6.11,5.71],[-6.11,.94],[-9.35,.94]],roof);
const extension = roofed([[-9.35,.89],[-6.02,.89],[-6.02,5.71],[-9.35,5.73]],[.009,-.001,7.468]);

const front = [8.637,.58];
const frontNormal = [Math.cos(.005),Math.sin(.005)];
const backNormal = [-1,0];
const frontAt = y => [front[0]-(y-front[1])*.005,y];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,sill) {
  const inner = shape.map(([w,z])=>[w,z>sill+.02?z-1.67*depth:z]);
  const outer = shape.map(([w,z])=>[w,z>sill+.02?z+.62:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.51)]);
}

function window(point,normal,width,sill,head,depth) {
  return recess(point,normal,rect(-width/2,sill,width/2,head),depth,sill);
}

function entrance(point,normal,width,sill,head,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-.40],[.63*w,head-.11],[0,head],
    [-.63*w,head-.11],[-w,head-.40]];
  return recess(point,normal,shape,depth,sill);
}

function strip(point,normal,width,bottom,top,depth) {
  const w = width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.13),
    ...facePoints(point,normal,rect(-w,bottom+1.50*(depth+.13),w,top),depth)]);
}

function trimStrip(y,width,bottom,top,depth) {
  return strip(frontAt(y),frontNormal,width,bottom,top,depth);
}

// De straatgevel heeft vier vensterassen, een portiek links uit het midden
// en een gekanteelde kroonlijst met bakstenen hoekpenanten.
const facade = [
  prism([[8.23,-4.41],[8.65,-4.40],[8.61,5.50],[8.21,5.49]],base,rel(11.62)),
  trimStrip(.58,9.87,10.93,11.55,.18),
  trimStrip(.58,9.88,7.91,8.42,.09),
  trimStrip(.58,9.88,3.54,4.06,.10),
  trimStrip(.58,9.88,-1.23,-.76,.10),
  trimStrip(-4.00,.92,10.92,12.02,.08),
  trimStrip(5.03,.96,10.93,12.03,.08),
];
const cuts = [];
for (const y of [-3.23,-.87,1.52,3.92]) {
  cuts.push(window(frontAt(y),frontNormal,1.41,8.57,10.40,.41),
    window(frontAt(y),frontNormal,1.42,4.76,7.33,.44),
    window(frontAt(y),frontNormal,.92,11.14,11.56,.18));
  facade.push(trimStrip(y,1.59,8.36,8.71,.13),trimStrip(y,1.61,4.51,4.91,.13));
}
for (const y of [-3.23,1.52,3.92]) {
  cuts.push(window(frontAt(y),frontNormal,1.43,-.30,2.69,.45));
  facade.push(trimStrip(y,1.62,2.62,3.13,.14));
}
cuts.push(entrance(frontAt(-.88),frontNormal,1.67,-1.21,3.22,.68));
facade.push(trimStrip(-.88,1.81,3.12,3.69,.15));

for (const y of [-3.42,-.50,2.39,4.34]) {
  const x = y>1 ? -6.11 : -9.35;
  cuts.push(window([x,y],backNormal,1.30,8.39,10.32,.37));
}
for (const y of [-3.55,-.74,2.39,4.35]) {
  cuts.push(window([-9.35,y],backNormal,1.34,3.88,6.85,.41));
}
cuts.push(window([-9.35,-1.35],backNormal,2.55,-.45,3.47,.47),
  window([-9.35,2.43],backNormal,1.45,-.03,3.00,.35),window([-9.35,4.35],backNormal,1.42,-.04,3.00,.35));

// Lage lichtkoepels en schoorsteen uit de luchtfoto en het AHN.
const roofDetails = [
  roofed(rect(-2.51,2.76,-1.28,4.00),[.019,.001,11.42]),
  roofed(rect(.27,-2.61,1.56,-1.37),[.016,.002,11.40]),
  roofed(rect(5.10,-4.30,5.94,-3.50),[0,0,11.95]),
];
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

const houseSolid = weldExportSolid(union([house,extension,...facade,...roofDetails])
  .subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(houseSolid,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(houseSolid.status() !== 'NoError' || houseSolid.decompose().length !== 1 || houseSolid.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[houseSolid.status(),houseSolid.decompose().length,houseSolid.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',houseSolid]], catalog:{
  name:'Deutsche Evangelische Gemeinde Rotterdam',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.60,-3.77],[-11.64,-1.34],[-11.67,1.48],[-11.69,4.50],
    [10.55,-4.33],[10.55,-1.80],[10.54,.72],[10.52,3.15],[10.50,5.36]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000600120'],
  description:'Rotterdams herenhuis met gemetselde kroonlijst, portiek en lagere tuinaanbouw, in gebruik als Duits-evangelisch gemeentehuis.',
  realWorld:{address:"’s-Gravendijkwal 65, Rotterdam",construction:1905,
    placeOfWorshipSince:1978,groundNapM:groundNap,mainRoofNapM:[10.75,11.28],
    annexRoofNapM:7.40,highestAHNNapM:12.149,parapetTopNapM:12.03},
  sources:['https://deg-rotterdam.nl/kontakt','https://deg-rotterdam.nl/wer-sind-wir',
    'https://kirchenrecht-ekd.de/kabl/43574.pdf#page=16',
    'https://de.wikipedia.org/wiki/Deutsche_Evangelische_Gemeinde_Rotterdam',
    'https://www.baljonmakelaars.nl/cms/uploads/realworks/wonen/9.509.682/267653338.pdf#page=14',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000600120',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
