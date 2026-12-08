import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'meervaart';
const origin = [115487,485813];
const angle = 17.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.75;
const base = Math.fround(-.85);
const rel = nap => nap-groundNap;

const footprint = [
  [23.98,15.638],[27.336,15.638],[27.026,16.258],[26.355,17.328],[25.556,18.306],
  [24.633,19.189],[23.609,19.948],[23.016,20.301],[23.211,26.207],
  [28.557,26.195],[28.557,41.006],[23.76,40.982],[24.027,49.114],[-24.348,49.116],
  [-24.321,41.082],[-25.191,39.836],[-25.823,38.473],[-26.236,37.029],[-26.418,35.539],
  [-26.367,34.038],[-26.082,32.562],[-25.571,31.149],[-24.850,29.841],[-23.933,28.658],
  [-22.845,27.634],[-21.611,26.789],[-20.259,26.147],[-18.826,25.723],[-17.343,25.526],
  [-17.343,8.266],[-23.149,8.273],[-24.142,7.443],[-24.705,6.276],[-24.791,5.632],
  [-24.549,4.359],[-23.804,3.299],[-23.165,2.907],[-23.185,-2.168],[-26.335,-2.169],
  [-26.331,-45.822],[-19.847,-45.839],[-19.966,-47.824],[17.405,-47.838],
  [17.415,-48.287],[24.401,-48.274],[24.362,-29.096],[23.995,-29.104],
];

function above(outline, plane, bottom = base) {
  const [a,b,c] = plane;
  const n = Math.hypot(a,b,1);
  return prism(outline,bottom,rel(30)).trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
}

function panel([x,y],[nx,ny],width,sill,head,depth) {
  const ends = [];
  for (const w of [-width/2,width/2]) {
    for (const [d,z] of [[-.35,sill],[-.35,head+.49],[depth,sill],[depth,head-depth*1.35]]) {
      ends.push([x-w*ny-d*nx,y+w*nx-d*ny,rel(z)]);
    }
  }
  return hull(ends);
}

function panelSeries(target, normal, centres, width, sill, head, depth) {
  return centres.map(t => panel([target[0]-t*normal[1],target[1]+t*normal[0]],
    normal,width,sill,head,depth));
}

const envelope = prism(footprint,base,rel(29));
const plinth = above(footprint,[-.001,0,6.766]);

const southWing = above([[-19.96,-48.31],[24.45,-48.31],[24.44,-29.11],
  [15.32,-29.17],[15.24,-35.61],[-13.16,-35.84],[-13.12,-41.90],[-20.0,-41.90]],
  [.003,.001,7.727]).intersect(envelope);
const hall = above([[-13.30,-35.91],[15.36,-35.72],[15.08,-3.30],
  [-13.02,-3.52]],[0,.148,14.928]);
const stagePlan = [[-9.78,-42.57],[11.89,-42.57],[11.76,-27.35],[-9.55,-27.35]];
const stage = above(stagePlan,[0,-.078,19.075]);
const stageParapets = [
  rect(-9.78,-42.78,11.89,-42.28),rect(-9.57,-27.70,11.76,-27.23),
  [[-9.77,-42.50],[-9.20,-42.5],[-8.99,-27.41],[-9.56,-27.41]],
  [[11.36,-42.50],[11.92,-42.50],[11.78,-27.41],[11.22,-27.41]],
].map(p=>above(p,[0,-.078,19.25],rel(19.98)).intersect(prism(stagePlan,rel(19.80),rel(25))));
const sceneryAccess = above([[-2.68,-42.04],[2.93,-44.22],[10.08,-43.70],[10.01,-42.02]],
  [.002,.044,18.749]);

const northernFoyer = above([[-1.055,26.59],[28.58,26.15],[28.58,41.01],
  [-1.04,40.91]],[-.072,-.002,14.757]).intersect(envelope);
const centralWing = above([[-10.86,-3.65],[12.48,-3.52],[12.40,6.86],[13.46,8.45],
  [12.42,9.20],[12.31,11.32],[-10.54,11.28]],[.086,.002,9.024]);
const centralBend = [[8.0,15.57],[8.95,15.81],[9.24,19.01],[8.08,20.43],[6.98,20.58],
  [6.30,22.60],[5.24,21.29],[-.56,20.86],[-1.41,16.34],[1.65,15.20],[2.48,13.77],
  [4.08,14.29],[7.13,13.16]];
const roundRoof = above(centralBend,[-.003,.001,9.926]);
const circularLink = above([[6.35,22.69],[7.06,21.67],[10.25,23.75],[11.78,23.33],
  [13.21,24.15],[12.64,25.35],[10.52,23.91],[8.64,25.38]],[ -.010,-.004,8.612]);
const foyerLink = above([[2.28,24.51],[8.50,24.51],[8.38,26.76],[2.47,26.76]],
  [.006,.117,6.643]);
const foyerSlope = above([[8.37,26.75],[8.46,25.56],[10.54,23.94],[12.67,25.31],[12.05,26.79]],
  [-.003,.624,-3.363]);
const roofMachinery = [
  above([[13.47,8.45],[13.96,8.13],[16.58,9.17],[16.94,9.83],[16.48,11.09],[14.93,10.79]],
    [.010,-.002,9.231]),
  above([[12.31,13.41],[14.94,13.61],[14.95,15.94],[12.54,15.80]],[.016,.006,6.958]),
  above(rect(-8.66,17.84,-7.10,19.57),[0,0,7.78]),
  above(rect(3.2,18.4,4.6,20.0),[0,0,10.44]),
  above(rect(-.31,18.80,1.08,20.28),[0,0,10.55]),
  above(rect(-17.8,-33.16,-15.58,-30.46),[0,0,7.78]),
  above(rect(-19.1,-19.79,-17.57,-18.54),[0,0,7.76]),
];
const atrium = prism([[-4.79,35.44],[-1.02,35.18],[-1.01,40.84],[-2.30,40.84]],
  rel(3.28),rel(20));

const glazingFrame = hull([
  [28.35,28.6,rel(3.88)],[28.35,39.52,rel(3.88)],
  [28.92,28.6,rel(4.50)],[28.92,39.52,rel(4.50)],
  [28.92,28.6,rel(11.84)],[28.92,39.52,rel(11.84)],
  [28.35,28.6,rel(11.84)],[28.35,39.52,rel(11.84)],
]);
const loadingCladding = hull([
  [24.12,-47.54,rel(3.09)],[24.12,-32.09,rel(3.09)],
  [24.73,-47.54,rel(3.76)],[24.73,-32.09,rel(3.76)],
  [24.73,-47.54,rel(7.31)],[24.73,-32.09,rel(7.31)],
  [24.12,-47.54,rel(7.31)],[24.12,-32.09,rel(7.31)],
]);
const solarFields = [
  above(rect(2.1,28.2,15.46,38.50),[-.072,-.002,14.95],rel(12.13)),
  above(rect(15.79,28.23,26.01,38.53),[-.072,-.002,14.91],rel(12.13)),
  above(rect(-22.5,31.0,-11.77,47.55),[-.001,0,6.99],rel(6.39)),
  above(rect(-10.92,27.15,-7.10,46.94),[-.001,0,6.96],rel(6.39)),
];

const loadingBays = [
  panel([24.37,-43.96],[1,0],3.08,-.66,3.31,.53),
  panel([24.37,-38.10],[1,0],3.10,-.66,3.30,.53),
];
const glazing = [
  panel([28.78,34.05],[1,0],9.47,4.65,11.10,.81),
  ...panelSeries([28.557,33.56],[1,0],[-4.62,-1.7,1.7,4.92],1.90,-.38,2.71,.42),
  ...panelSeries([24.012,4.6],[1,0],[-29,-25.5,-21.5,-17.5,-13.7,-9.6,-5.7,-1.9,1.8,5.2],
    1.88,3.64,5.51,.34),
  ...panelSeries([24.68,-43.0],[1,0],[-1.50,1.15,3.81,6.5,9.0,11.6],1.55,4.13,6.20,.35),
  ...panelSeries([9.64,-47.83],[0,-1],[-25,-20,-14.5,-9.3,-4.2,1.1,6.2],
    2.26,3.72,5.72,.38),
  ...panelSeries([-26.333,-22.3],[-1,0],[-19,-14,-9,-4,1,6,11,16,19],2.20,3.47,5.60,.39),
  ...panelSeries([-24.335,47.02],[-1,0],[-.51,2.37,5.10],1.52,1.10,4.73,.34),
  ...panelSeries([1.66,49.11],[0,1],[-19,-14.4,-9.8,-5.2,-.6,4.0,8.6,13.2,17.8,22.4],
    2.49,.89,4.60,.40),
  ...loadingBays,
];

const roofLightPositions = [[-5.7,-31.25],[7.59,-31.20],[.16,-34.86],[-5.58,-38.73],[7.55,-38.81]];
const roofLights = roofLightPositions.map(([x,y]) =>
  above(rect(x-1.10,y-1.01,x+1.10,y+1.01),[0,-.078,19.46],rel(20.8)));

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
const solid = union([plinth,southWing,hall,stage,...stageParapets,sceneryAccess,northernFoyer,
  centralWing,roundRoof,circularLink,foyerLink,foyerSlope,...roofMachinery,...roofLights,
  glazingFrame,loadingCladding,...solarFields])
  .subtract(union([atrium,...glazing]));
const theater = weldExportSolid(solid.simplify(.002));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[theater.status(),theater.decompose().length,theater.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Meervaart (Amsterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.5,-46],[-30.1,-34],[-29.8,-18],[-30.1,-4],[-28.12,10],[-24.7,19],
    [-28.8,28.66],[-29.4,38],[-27.6,47],[-23.43,52],[-9.85,52.26],[1.48,52.5],[15.73,52.09],
    [26.11,47.46],[31.3,36.16],[31.1,21.52],[29.8,9.4],[29.7,-8.6],[29.7,-21.75],[28.7,-40],
    [26.7,-47.85],[12.3,-51],[-2.9,-51.33],[-16.4,-50.85]],
  replacesBuildings:['NL.IMBAG.Pand.0363100012085435'],
  description:'Het bestaande theater- en congrescomplex aan Meer en Vaart met aflopend zaalvolume, toneelhuis van de Rode Zaal en hoge metalen entreefoyer.',
  realWorld:{address:'Meer en Vaart 300, Amsterdam',construction:1977,renovation:1999,
    architects:['Paul van der Wal','Zaanen Spanjers CS Architecten'],
    groundNapM:groundNap,stageRoofMaxNapM:22.60,highestAHNNapM:22.647,
    foyerRoofRangeNapM:[12.62,14.82]},
  sources:['https://meervaart.nl/contact','https://meervaart.nl/nieuwbouw',
    'https://architectenweb.nl/nieuws/artikel.aspx?id=47708',
    'https://www.amsterdam.nl/projecten/nieuwe-meervaart-zuidwestoever/',
    'https://media-meervaart.qdentity.io/0196f801-8261-77c4-a607-f2531386f2d5/mv-a-technical-specs-2024.pdf',
    'https://www.iamsterdam.com/en/whats-on/calendar/theatre-and-stage/stage/meervaart-theatre',
    'https://www.rodi.nl/amsterdam-nieuw-west/nieuws/355268/meervaart-studio-zamelt-geld-in-voor-een-nieuwe-dj-set-en-sta',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012085435',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
