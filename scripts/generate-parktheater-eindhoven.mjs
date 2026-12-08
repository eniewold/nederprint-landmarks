import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'parktheater-eindhoven';
const origin = [161781,382194];
const angle = 45.72 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 18.15;
const base = Math.fround(-2.10);
const rel = nap => nap-groundNap;

const plan = [
  [-47.62,40.96],[-48.78,-3.22],[-45.28,-3.30],[-45.35,-14.30],[-45.63,-18.24],[-44.41,-18.38],
  [-44.72,-22.76],[-35.68,-22.98],[-35.59,-19.27],[-34.8,-19.35],[-34.9,-23.75],[-25.86,-23.97],
  [-25.77,-20.26],[-15.48,-21.28],[-16.07,-50.11],[4.23,-50.36],[4.43,-42.03],[23.58,-42.49],
  [23.37,-51.03],[39.55,-51.43],[39.76,-31.76],[42.31,-31.83],[42.34,-30.53],[39.79,-30.46],
  [40.18,-22.52],[41.49,-22.56],[41.84,-7.97],[36.64,-7.84],[36.71,-5.19],[37.05,-5.20],
  [41.91,4.06],[40.90,3.96],[39.73,4.67],[42.68,12.38],[41.68,12.02],[40.46,12.76],
  [42.34,20.76],[41.38,20.49],[39.93,20.53],[41.29,28.96],[40.44,28.41],[38.37,28.72],
  [37.91,38.38],[32.07,39.96],[24.52,41.43],[24.63,42.49],[24.12,42.55],[24.09,42.24],
  [20.35,42.64],[16.13,42.93],[11.90,43.07],[7.69,42.94],[3.49,42.68],[2.94,42.97],
  [3.01,41.88],[-4.65,40.79],[-10.55,39.51],[-10.95,33.50],[-17.10,33.42],[-16.96,40.29],
];

function above(outline,[a,b,c],bottom=base) {
  const n = Math.hypot(a,b,1);
  return prism(outline,bottom,rel(55)).trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
}

const envelope = prism(plan,base,rel(55));
const capped = (outline,plane) => above(outline,plane).intersect(envelope);
const foyerPlane = [.005,.004,29.918];
const auditoriumFoyer = capped([[-11.47,-5.83],[36.80,-6.12],[43,-6.12],[43,45],[-11.46,45]],foyerPlane);
const philipsGlazing = capped([[-49,-4.05],[-18.99,-4.2],[-18.28,33.75],[-16.05,41.22],
  [-49,42.22]],[-.008,.007,29.186]);
const philipsHall = above([[-44.74,-2.70],[-20.06,-2.59],[-20.14,10.60],[-18.18,10.53],
  [-17.86,22.98],[-19.42,22.75],[-19.44,32.94],[-43.91,33.47],[-44.50,8.77],
  [-45.39,.90]],[-.001,0,41.923]);
const intermezzo = capped([[-20.19,-4.30],[-9.32,-4.33],[-10.82,33.58],[-19.45,33.60],
  [-19.18,22.80],[-17.43,22.91],[-17.75,10.43],[-20.26,10.51]],[.020,-.001,31.137]);

const curvedRoofParts = [
  { outline:[[-3.29,-6.92],[2.33,-6.88],[3.29,-2.15],[2.15,3.24],[.06,6.23],[-2.68,5.08]],
    plane:[.230,-.027,35.144] },
  { outline:[[2.24,-6.93],[13.17,-6.96],[14.42,15.77],[8.33,19.37],[.02,6.55],[2.17,3.17]],
    plane:[.116,-.046,35.623] },
  { outline:[[-3.45,4.85],[.21,6.32],[8.98,22.42],[-1.40,18.36],[-2.12,11.02]],
    plane:[.371,-.214,36.74] },
  { outline:[[12.94,-6.98],[28.57,-7.02],[28.95,-1.85],[28.30,9.42],[26.49,9.37],
    [20.53,17.65],[14.30,12.64]], plane:[-.166,-.034,39.505] },
  { outline:[[8.10,19.67],[14.41,15.84],[14.24,12.55],[20.65,17.54],[20.00,21.69],
    [9.21,22.60]], plane:[-.043,-.188,39.687] },
  { outline:[[20.02,20.71],[20.46,17.57],[26.49,9.28],[29.02,9.29],[27.83,16.91],
    [26.21,18.93]], plane:[-.480,-.258,49.884] },
];
const auditorium = curvedRoofParts.map(({outline,plane})=>above(outline,plane));

const westWing = capped([[-46,-24.12],[-15.39,-22.01],[-16.30,-6.90],[-11.49,-6.25],
  [-11.48,-3.85],[-46,-3.74]],[-.001,.015,25.212]);
const sideOffices = capped([[-46,-24.08],[-25.49,-24.08],[-25.45,-18.71],[-45.97,-17.70]],
  [-.001,-.013,23.135]);
const southOffices = capped([[-16.29,-51.6],[42.4,-51.6],[42.5,-21.22],[-15.52,-21.02]],
  [-.002,.001,22.555]);
const loading = capped([[-2.3,-42.58],[23.8,-43.05],[26.80,-26.91],[-2.08,-26.4]],
  [-.001,.016,27.076]);
const stageExtension = above([[-2.08,-39.19],[21.94,-39.8],[26.29,-39.16],[26.69,-27.12],[-1.90,-26.41]],
  [0,.013,32.709]);
const stageTower = above([[-1.94,-26.61],[26.46,-27.30],[26.75,-6.85],[-1.67,-6.79]],
  [0,-.002,48.196]);
const stageTowerWest = above([[-16.85,-21.16],[-1.72,-23.34],[-1.52,-7.59],[-3.01,-6.78],[-16.43,-6.77]],
  [-.001,0,46.989]);
const stageTowerEast = capped([[26.50,-23.19],[41.94,-22.44],[41.94,-7.77],[28.51,-7.38],[26.57,-7.94]],
  [0,0,47.011]);
const stageRidge = hull([
  [3.77,-19.32,rel(48.02)],[21.20,-19.64,rel(48.02)],[21.55,-14.66,rel(48.02)],[3.86,-14.35,rel(48.02)],
  [3.85,-18.92,rel(49.68)],[21.13,-19.21,rel(49.68)],[21.31,-17.31,rel(50.10)],[3.89,-16.98,rel(50.10)],
  [3.92,-14.66,rel(49.71)],[21.42,-14.96,rel(49.71)],
]);
const supportWest = [[-3.54,-6.96],[-.65,-8.51],[.38,-6.80],[.31,-3.51],[-2.76,-3.29]];
const supportEast = [[25.43,-8.46],[28.55,-7.74],[28.54,-4.13],[25.03,-4.16],[24.93,-5.24]];
const roofMachines = [
  above(supportWest,[.005,-.002,51.449]),
  above(supportEast,[-.002,-.005,51.504]),
  above(rect(-36.27,-.30,-29.47,2.52),[0,0,44.67],rel(40.0)),
  above(rect(-35.04,9.37,-30.05,26.67),[.011,.014,44.903],rel(41.8)),
  above(rect(-34.82,9.39,-30.22,11.31),[0,0,45.55],rel(43.7)),
  above(rect(-29.97,22.98,-22.51,28.35),[0,0,43.25],rel(41.8)),
  above(rect(-25.05,10.50,-18.12,12.43),[0,0,43.12]),
  above(rect(-40.24,4.27,-27.06,6.31),[0,0,43.21],rel(41.48)),
  above(rect(-42.48,5.18,-39.71,26.18),[0,0,43.20],rel(41.59)),
  above(rect(-42.10,25.02,-31.70,27.89),[0,0,43.22],rel(41.59)),
  above(rect(-40.38,11.31,-38.60,14.06),[0,0,43.87],rel(41.6)),
  above(rect(-40.18,20.73,-37.72,24.83),[0,0,43.86],rel(41.7)),
  above(rect(-28.14,7.44,-24.97,9.04),[0,0,43.18],rel(40.48)),
  above(rect(31.48,23.38,34.71,27.20),[0,0,31.54],rel(29.49)),
];
const solar = [
  above([[3.80,29.17],[34.86,30.23],[34.52,38.28],[3.53,40.66],[-9.53,38.04],[-9.37,30.60]],
    [.005,.004,30.21],rel(29.65)),
  above(rect(-43.26,-18.16,-21.90,-14.52),[-.001,.015,25.47],rel(24.4)),
  above(rect(-43.03,-11.71,-26.39,-6.25),[-.001,.015,25.47],rel(24.4)),
  above(rect(1.02,-37.38,23.81,-29.08),[0,.013,32.98],rel(31.80)),
  above(rect(-13.10,-45.95,-7.32,-27.77),[-.002,.001,22.88],rel(22.18)),
  above(rect(31.23,-44.75,37.28,-33.16),[-.002,.001,22.86],rel(22.16)),
];

function panel([x,y],[nx,ny],width,sill,head,depth) {
  const ends = [];
  for (const w of [-width/2,width/2]) {
    for (const [d,z] of [[-.36,sill],[-.36,head+.48],[depth,sill],[depth,head-depth*1.41]]) {
      ends.push([x-w*ny-d*nx,y+w*nx-d*ny,rel(z)]);
    }
  }
  return hull(ends);
}

const cuts = [];
for(const x of [-45,-41.6,-38.2,-34.8,-31.4,-28,-24.6,-21.2,-18.55]) {
  const y=40.96-(x+47.62)*.0219;
  for (const [sill,head] of [[19.65,22.9],[23.21,25.67],[25.92,28.76]]) {
    cuts.push(panel([x,y],[.0219,1],2.65,sill,head,.37));
  }
}
for(const y of [2.4,6.3,10.2,14.1,18.0,21.9,25.8,29.7,33.6,37.5]) {
  const x = -48.78+(y+3.22)*.0262;
  for (const [sill,head] of [[17.4,20.57],[20.9,24.23],[24.55,28.08]]) {
    cuts.push(panel([x,y],[-1,.0262],3.05,sill,head,.35));
  }
}
function glazingAlong(a,b,width,pitch) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  const normal=[-dy/length,dx/length];
  for(let walk=width*.65; walk<length-width*.65; walk+=pitch) {
    const p=[a[0]+walk*dx/length,a[1]+walk*dy/length];
    cuts.push(panel(p,normal,width,23.67,28.83,.57));
    cuts.push(panel(p,normal,width-.2,19.65,22.42,.42));
  }
}
// De gebogen Elzentlaangevel heeft hoge glasvakken achter de borstwering.
for(const [a,b] of [
  [[37.89,38.39],[31.98,39.98]],[[31.98,39.98],[24.50,41.43]],[[24.06,42.24],[16.02,42.93]],
  [[16.02,42.93],[11.83,43.07]],[[11.83,43.07],[7.66,42.94]],[[7.66,42.94],[3.50,42.68]],
  [[2.88,41.86],[-4.63,40.77]],[[-4.63,40.77],[-10.54,39.49]],
]) glazingAlong(a,b,2.68,3.48);

for(const [x,y,w] of [[-11.7,-50.17,2.40],[-7.4,-50.21,2.40],[-3.1,-50.27,2.4],[1.2,-50.31,2.4],
  [26.6,-51.12,2.4],[31.5,-51.24,2.4],[36.4,-51.36,2.4]]) {
  cuts.push(panel([x,y],[0,-1],w,18.27,21.04,.47));
}
for(const x of [7.28,12.31,17.51,21.17]) {
  cuts.push(panel([x,-42.03-.024*(x-4.43)],[0,-1],2.90,18.08,22.34,.66));
}
for(const x of [-42.46,-38.10,-32.12,-27.91]) {
  cuts.push(panel([x,x< -35.6 ?-22.86:-23.81],[0,-1],2.19,17.80,21.08,.39));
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
const commonBase = above(plan,[0,0,21.92]);
const solid = union([commonBase,auditoriumFoyer,philipsGlazing,philipsHall,intermezzo,...auditorium,
  westWing,sideOffices,southOffices,loading,stageExtension,stageTower,stageTowerWest,stageTowerEast,
  stageRidge,...roofMachines,...solar]).subtract(union(cuts));
const theater = weldExportSolid(solid.simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[theater.status(),theater.decompose().length,theater.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Parktheater (Eindhoven)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-51.0,-22.43],[-50.5,-12.2],[-51.29,-1.2],[-51.45,10.25],[-51.46,25.79],
    [-50.04,39.79],[-44.95,44.30],[-29.87,44.50],[-19.50,44.21],[-8.75,44.4],[3.92,46.15],
    [17.01,46.76],[28.18,44.78],[39.94,42.59],[43.29,32.08],[45.08,16.37],[45.49,-2.4],
    [45.77,-19.17],[45.2,-37.73],[43.65,-49.43],[32.90,-54.78],[15.0,-52.73],
    [-3.61,-53.55],[-20.11,-46.17],[-20.38,-31.03],[-26.36,-26.01],[-40.27,-27.02]],
  replacesBuildings:['NL.IMBAG.Pand.0772100001009623'],
  description:'Stadsschouwburg in het Stadswandelpark met de waaiervormige Hertog Janzaal, de hoge toneeltoren, de glazen Philipszaalvleugel en de verbindende foyer Intermezzo.',
  realWorld:{address:'Elzentlaan 50, Eindhoven',opening:1964,renovation:2007,
    architects:['Geenen & Oskam','architecten|en|en'],groundNapM:groundNap,
    philipsHallRoofNapM:41.96,stageRoofNapM:48.22,highestAHNNapM:51.55},
  sources:['https://www.parktheater.nl/het-gebouw-sb2l',
    'https://architecten-en-en.nl/project/parktheater/',
    'https://www.architectuur.nl/project/parktheater-eindhoven/',
    'https://www.parktheater.nl/cms_files/File/hpdd/open_monumentendag.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100001009623',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
