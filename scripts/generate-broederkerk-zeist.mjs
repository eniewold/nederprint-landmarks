import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'broederkerk-zeist';
const origin = [144607,454786];
const angle = 48.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.416;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}


const westHip = [1.314,.008,33.936];
const eastHip = [-1.330,-.010,35.342];
const southEaves = [-.002,1.326,25.987];
const northEaves = [-.001,-1.323,25.734];

// De buitenkap vormt een ring van schilden met een lager dak binnen de killen.
const roofOutline = [[-16.20,-10.18],[-7.38,-9.91],[-7.36,-10.42],
  [1.90,-10.52],[7.56,-10.43],[7.56,-9.92],[16.43,-10.20],[16.36,9.30],
  [7.40,9.37],[7.38,9.86],[-7.59,9.85],[-7.56,9.32],[-16.37,9.32]];
const eavePlanes = [westHip,eastHip,southEaves,northEaves];
const southRoof = roofed(roofOutline,[...eavePlanes,[.004,-1.377,9.214]]);
const northRoof = roofed(roofOutline,[...eavePlanes,[-.003,1.396,9.320]]);
const westRoof = roofed(roofOutline,[...eavePlanes,[-1.359,-.023,1.031]]);
const eastRoof = roofed(roofOutline,[...eavePlanes,[1.340,.014,.194]]);
const hallRoof = roofed(roofOutline,[...eavePlanes,[-.002,1.268,17.895],[.005,-1.280,17.735]]);
const smallFlatRoof = roofed([[-3.42,-2.62],[-2.59,-3.95],[4.15,-3.94],[3.32,-2.60]],
  [[-.075,-.085,14.877]]);

// De kerkzaal springt aan beide gevels uit en heeft verhoogde schilden.
const southPavilion = roofed([[-7.36,-10.42],[1.90,-10.52],[7.56,-10.43],[7.56,-9.92],
  [8.36,-9.92],[5.00,-4.75],[-4.25,-4.75],[-7.38,-9.91]],
  [[-.004,1.292,27.179],[.006,-1.377,9.214],[1.132,.185,23.832],[-1.198,.105,24.699]]);
const northPavilion = roofed([[-7.59,9.86],[-7.56,9.32],[-8.23,9.32],[-5.58,4.82],
  [5.66,4.82],[8.36,9.36],[7.40,9.37],[7.38,9.86]],
  [[.005,-1.277,26.825],[-.003,1.396,9.320],[1.221,-.131,24.027],[-1.208,-.168,25.097]]);

function frontDormer(x,y,width,head) {
  return roofed(rect(x-width/2,y,x+width/2,y+.97),[
    [.72,0,head-.72*x],[-.72,0,head+.72*x],[0,1.17,head-1.17*(y+.17)],
  ]);
}
const dormers = [
  frontDormer(-11.64,-8.70,1.60,15.17),
  frontDormer(.31,-9.56,2.22,16.35),
  frontDormer(11.98,-8.70,1.59,15.19),
];
const centre = [.35,-6.69];
const towerFoot = [[-.54,-7.53],[.97,-7.55],[1.27,-7.22],[1.25,-6.11],
  [.94,-5.88],[-.54,-5.87],[-.76,-6.18],[-.76,-7.20]];
const clockStage = hull([...ring3(towerFoot,relative(16.24)),...ring3(towerFoot,relative(19.74))]);
const belfry = prism(rect(-.43,-7.29,1.10,-6.06),relative(19.71),relative(21.83));
const cornice = hull([
  ...ring3(rect(-.41,-7.26,1.08,-6.09),relative(21.39)),
  ...ring3(rect(-.66,-7.48,1.31,-5.86),relative(21.80)),
  ...ring3(rect(-.66,-7.48,1.31,-5.86),relative(21.93)),
]);
const dome = hull([
  ...ring3(circle(centre,.75,12,Math.PI/12),relative(21.86)),
  ...ring3(circle(centre,.65,12,Math.PI/12),relative(22.39)),
  ...ring3(circle(centre,.22,12,Math.PI/12),relative(22.80)),
]);

function facadeBand(x0,x1,y,nap) {
  return hull([...ring3(rect(x0,y+.23,x1,y+.42),relative(nap-.70)),
    ...ring3(rect(x0,y-.23,x1,y+.27),relative(nap-.14)),
    ...ring3(rect(x0,y-.20,x1,y+.28),relative(nap+.05))]);
}
const cornices = [
  facadeBand(-16.12,-7.24,-10.02,12.58),
  facadeBand(-7.33,7.53,-10.47,13.39),
  facadeBand(7.53,16.33,-10.05,12.62),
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
    const angle=Math.PI*i/8;
    profile.push([r*Math.cos(angle),head-rise+rise*Math.sin(angle)**power]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}


function panel(point,normal,width,sill,head,depth) {
  const edge = width / 2;
  return cut(point,normal,[[-edge,sill],[edge,sill],[edge,head],[-edge,head]],depth,i => i>=2);
}

const openings = [
  panel([.32,-10.50],[0,-1],2.20,3.45,8.53,.61),
  panel([.32,-10.50],[0,-1],1.90,9.32,11.74,.44),
  niche([.31,-9.53],[0,-1],1.36,14.27,15.79,.42,.33),
  niche([-11.64,-8.68],[0,-1],1.06,13.55,14.84,.37,.31),
  niche([11.98,-8.68],[0,-1],1.06,13.54,14.85,.37,.31),
  niche([.34,-7.29],[0,-1],.96,19.93,21.52,.40,.45),
  niche([.34,-6.06],[0,1],.95,19.92,21.53,.41,.42),
];
for (const x of [-4.25,4.72]) {
  openings.push(
    panel([x,-10.46],[0,-1],1.69,5.25,8.52,.41),
    panel([x,-10.46],[0,-1],1.75,9.30,11.71,.41),
  );
}
for (const x of [-13.48,-9.53,9.77,13.72]) {
  openings.push(panel([x,-10.05],[0,-1],1.58,8.74,11.10,.38));
  if (Math.abs(x)>11) {
    openings.push(panel([x,-10.05],[0,-1],1.79,3.44,8.24,.49));
  } else {
    openings.push(panel([x,-10.05],[0,-1],1.54,4.96,8.13,.37));
  }
}
for (const [x,y] of [[-13.55,9.32],[-9.62,9.32],[-4.51,9.86],[.05,9.86],
  [4.57,9.86],[9.41,9.34],[13.58,9.32]]) {
  openings.push(
    panel([x,y],[0,1],1.53,5.18,8.24,.39),
    panel([x,y],[0,1],1.57,8.90,11.44,.38),
  );
}
const dialPoint = [.34,-7.54];
const dial = hull([
  ...facePoints(dialPoint,[0,-1],circle([0,18.78],.53,16),-.04),
  ...facePoints(dialPoint,[0,-1],circle([0,18.86],.42,16),.14),
]);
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

const parts = [southRoof,northRoof,westRoof,eastRoof,hallRoof,smallFlatRoof,
  southPavilion,northPavilion,...dormers,clockStage,belfry,cornice,dome,...cornices,dial];
const church = weldExportSolid(union(parts).subtract(union(openings)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Broederkerk (Zeist)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.72,-11.33],[-13.43,-11.34],[-10.89,-11.18],[-8.34,-11.20],
    [-6.19,-11.53],[-3.59,-11.62],[-.94,-11.71],[1.77,-11.72],[4.38,-11.57],
    [6.82,-11.58],[9.49,-11.20],[12.10,-11.33],[14.68,-11.36],
    [14.82,10.48],[12.19,10.54],[9.40,10.49],[6.76,10.92],[4.24,10.97],
    [1.59,11.04],[-.94,11.03],[-3.43,11.04],[-6.06,10.88],[-8.72,10.50],
    [-11.47,10.50],[-14.16,10.51]],
  replacesBuildings:['NL.IMBAG.Pand.0355100000716109'],
  description:'Achttiende-eeuwse kerkzaal van de Evangelische Broedergemeente met symmetrische gevel, dakruiter en dienstwoningen.',
  realWorld:{address:'Zusterplein 12–12a, Zeist',construction:'1766–1768',architect:'Moritz von Schweinitz',
    monumentStatus:'rijksmonument 40399',bagFootprintM2:643.10,groundNapM:groundNap,
    mainRidgeNapM:18.50,highestAHNNapM:22.796,domeTopNapM:22.80},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/40399',
    'https://gemeente.ebgzeist.nl/over-ons/geschiedenis/',
    'https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0087.php',
    'https://commons.wikimedia.org/wiki/Category:Kerk_van_de_Evangelische_Broedergemeente_(Zeist)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000716109',
    'https://www.ahn.nl/ahn-viewer'],
}});
