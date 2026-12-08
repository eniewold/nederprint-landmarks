import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'stadsgehoorzaal-leiden';
const origin = [93542,463884];
const angle = 128.30 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.97;
const base = Math.fround(-1.15);
const rel = nap => nap-groundNap;

const plan = [
  [-17.32,-27.27],[-19.66,-28.47],[-19.54,-29.08],[-20.52,-29.25],[-19.65,-34.24],
  [-20.66,-36.39],[-19.26,-42.66],[-17.07,-41.56],[-16.9,-41.9],[-16.0,-41.44],
  [-16.17,-41.1],[-13.49,-39.77],[-13.31,-40.1],[-12.42,-39.65],[-12.59,-39.3],
  [3.59,-31.15],[3.76,-31.49],[4.67,-31.04],[4.49,-30.69],[7.17,-29.33],[7.35,-29.68],
  [8.24,-29.22],[8.05,-28.85],[19.21,-23.38],[16.69,-10.57],[17.26,-8.27],[29.41,-3.07],
  [28.17,2.75],[28.61,2.85],[26.83,11.16],[19.01,9.24],[18.63,10.77],[18.92,10.85],
  [15.17,26.03],[14.88,25.96],[12.04,37.25],[11.76,37.38],[1.44,34.94],[1.29,36.71],
  [-.25,36.61],[-.42,36.31],[.19,34.64],[-.06,34.48],[-1.06,35.18],[-1.79,34.74],
  [-1.93,34.04],[-5.10,33.29],[-7.27,32.77],[-7.50,34.63],[-9.03,34.53],
  [-9.22,34.23],[-9.03,33.50],[-8.72,33.58],[-8.55,32.47],[-18.92,30.09],[-13.30,3.15],
  [-13.82,2.99],[-13.66,2.53],[-14.70,2.33],[-14.39,.88],[-20.24,-.37],[-18.75,-7.33],
  [-21.39,-7.93],
];
function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(36)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const bottom=Math.min(...shape.map(([,z])=>z));
  const inner=shape.map(([w,z])=>[w*.96,z>bottom+.10? z-1.42*depth:z]);
  const outer=shape.map(([w,z])=>[w*1.02,z>bottom+.10? z+.65:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.62)]);
}

function arch(width,sill,spring) {
  const r=width/2;
  return [[-r,sill],[r,sill],...Array.from({length:9},(_,i) => [
    r*Math.cos(i*Math.PI/8),spring+r*Math.sin(i*Math.PI/8),
  ])];
}

function window(p,n,width,sill,head,depth) {
  return recess(p,n,rect(-width/2,sill,width/2,head),depth);
}


const limits = prism(plan,base,rel(36));
const inPlan = mesh => mesh.intersect(limits);

const hall = inPlan(above([
  [-10.36,21.32],[-8.18,22.94],[-6.02,21.80],[-1.29,22.72],[2.67,24.09],
  [4.81,24.31],[5.41,25.78],[7.48,25.47],[14.01,-5.52],[13.31,-7.47],
  [11.94,-10.27],[10.45,-12.33],[8.82,-14.13],[6.02,-15.08],[4.20,-15.24],
  [2.52,-14.42],[-.10,-13.21],[-2.83,-11.12],[-4.53,-8.96],[-5.33,-5.57],
],[
  [.400,.084,18.653],[-.406,-.087,21.488],[.20,1.08,35.41],
]));
const passageBehindHall = [
  above([[-6.35,-15.96],[1.55,-19.09],[6.64,-17.74],[6.37,-14.65],[-4.71,-7.30],[-7.05,-8.90]],
    [[.006,-.010,15.922]]),
  above([[-6.95,-10.07],[-5.29,-10.73],[-4.10,-7.27],[-5.57,-1.62],[-7.10,-1.85]],[[0,0,15.40]]),
].map(inPlan);

const southWing = inPlan(above([[-18.44,19.7],[-13.51,25.62],[-9.63,21.02],
  [-5.59,-1.86],[-13.79,-2.37],[-16.59,14.01]],[[.221,.050,13.635]]));
const northWing = inPlan(above([[8.16,20.54],[11.49,4.49],[14.13,4.17],[16.94,6.42],
  [17.90,9.08],[14.88,24.40],[10.62,23.33]], [[-.217,-.04,15.084]]));
const offices = [
  above([[13.96,4.45],[15.41,-.09],[25.98,2.22],[26.66,3.24],[24.78,8.13],[16.88,6.52]],
    [[.004,-.021,13.305]]),
  above([[12.07,6.10],[14.20,-4.95],[16.91,-8.11],[20.12,-6.98],[26.49,-4.41],[27.36,-3.94],
    [26.16,2.60],[17.28,7.99]],[[.168,-.729,10.638],[-.259,.713,23.354],[.69,.13,1.65],[-.70,-.16,32.26]]),
  above([[16.30,6.39],[25.85,7.13],[24.27,10.56],[19.00,9.21],[18.79,10.26],[16.87,7.80]],
    [[.001,-.024,12.284]]),
  above([[-15.04,7.27],[-9.78,8.41],[-10.52,11.41],[-13.90,11.64],[-15.21,11.57]],
    [[-.815,-.599,13.814]]),
  above(rect(11.45,-2.74,16.01,5.94),[[.008,.019,14.503]]),
  above(rect(-13.49,7.61,-9.62,11.61),[[.008,.010,14.5]]),
  above([[8.50,20.11],[12.13,20.41],[14.01,25.99],[13.80,26.3],[7.61,24.77]],[[0,0,15.30]]),
].map(inPlan);
const courtyardTerraces = [
  above([[14.46,8.14],[19.10,9.13],[18.90,11.85],[15.08,26.19],[14.19,25.34]],[[0,0,7.84]]),
  above([[25.59,2.97],[28.48,3.61],[26.78,11.10],[24.24,10.47]],[[0,0,3.64]]),
  above([[25.70,2.82],[27.30,-3.97],[29.42,-3.07],[28.61,2.87]],[[0,0,3.32]]),
].map(inPlan);

const breeLower = inPlan(above([
  [-19.17,29.03],[-16.71,19.57],[-10.51,20.73],[-8.17,22.73],[-2.07,22.49],
  [5.42,24.82],[14.53,26.18],[15.40,26.39],[12.4,38.24],[-19.4,31.28],
],[
  [.227,-.981,50.22],[-.277,1.150,-11.12],[.908,.191,27.684],[-1.012,-.207,36.21],
  [0,0,20.62],
]));
const breeRisalite = inPlan(above([
  [-8.66,32.94],[-6.29,23.17],[-2.33,21.64],[3.67,23.68],[5.47,25.94],
  [2.78,36.32],[-.21,36.58],[-3.97,35.16],[-6.99,34.54],
],[
  [.506,.121,19.657],[-.654,-.135,24.449],[0,0,22.05],
]));

const schoolRoof = inPlan(above([
  [-20.88,-37.49],[-19.32,-42.69],[11.50,-27.38],[8.40,-24.99],[6.67,-17.66],
  [1.73,-17.03],[-5.70,-11.85],[-8.63,3.49],[-13.59,2.68],[-20.36,-.30],
  [-18.60,-7.44],[-21.45,-7.86],[-17.30,-27.35],[-20.53,-28.95],
],[
  [.005,-.006,18.433],[-.313,.613,35.918],[-1.157,2.286,89.247],[.594,.082,32.153],
]));
const olderCanalEntry = [
  above([[10.43,-24.78],[11.68,-27.18],[14.27,-26.29],[14.56,-24.31],[16.16,-24.36],
    [17.94,-24.26],[18.42,-21.75],[17.09,-17.84],[12.70,-18.95],[10.25,-20.29]],
    [[-.032,.022,17.714],[-.828,1.642,67.603],[.287,-1.546,-15.855],[0,0,16.96]]),
  above([[11.50,-27.51],[16.02,-25.15],[17.85,-24.48],[18.99,-23.59],[18.51,-21.66],
    [16.54,-22.67],[11.18,-25.92]],[[0,0,13.19]]),
].map(inPlan);
const canalGable = inPlan(above([
  [14.10,-26.11],[17.52,-24.39],[16.66,-22.77],[13.31,-24.46],
],[[.46,.22,14.61],[-.47,-.23,17.41],[0,0,17.26]]));
const ventilation = prism([
  [-8.97,-20.19],[-3.08,-17.21],[-3.89,-15.31],[-9.66,-18.23],
],rel(17.92),rel(19.99));

const oldCanalServices = [
  above([[-21.48,-7.80],[-18.95,-7.28],[-15.44,-24.50],[-17.92,-24.93]],[[0,0,14.67]]),
  above([[6.55,-17.88],[12.49,-16.77],[16.61,-16.25],[16.96,-13.04],[13.82,-10.46],
    [11.99,-9.62],[7.54,-14.28],[5.76,-14.25]], [[-.05,.182,15.273]]),
  above([[10.01,-17.52],[12.10,-16.77],[17.20,-16.08],[17.25,-8.00],[14.87,-7.77],
    [12.35,-8.00],[10.79,-10.31]],[[0,0,12.10]]),
  above([[6.06,-25.21],[8.40,-25.18],[11.52,-27.30],[11.99,-26.99],[10.20,-17.04],
    [6.60,-17.68],[4.34,-18.11]], [[-.301,-.078,18.475],[-.937,-.23,19.985]]),
].map(inPlan);

function planeBand(a,b,width) {
  const dx=b[0]-a[0], dy=b[1]-a[1];
  const l=Math.hypot(dx,dy);
  const inward=[-dy/l*width, dx/l*width];
  return [a,b,[b[0]+inward[0],b[1]+inward[1]],[a[0]+inward[0],a[1]+inward[1]]];
}
function wallPoints(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  return {normal:[dy/len,-dx/len], point:t=>[a[0]+dx*t,a[1]+dy*t], len};
}

const frontA=[11.78,37.37],frontB=[-18.90,30.08];
const frontLine=wallPoints(frontA,frontB);
const breeStreetWall=inPlan(prism(planeBand(frontA,frontB,4.7),base,rel(15.56)));
const arcade = [];
for(let i=0;i<9;i++) {
  const t=(i+.5)/9-(i===5?.028:0);
  const [x,y]=frontLine.point(t);
  const advance=i===3||i===4?.57:.07;
  arcade.push(recess([x-.231*advance,y+.973*advance],frontLine.normal,arch(i===5?1.57:2.07,2.61,5.80),i===5?.72:1.29));
  const upper=i>2&&i<6
    ? recess([x-.231*advance,y+.973*advance],frontLine.normal,arch(i===5?1.53:2.04,8.78,12.83),.61)
    : window([x,y],frontLine.normal,1.65,8.57,12.32,.62);
  arcade.push(upper);
}
const centralWall=inPlan(prism(planeBand([.68,35.32],[-8.25,33.04],5.0),base,rel(17.73)));
const frontCornice=inPlan(prism(planeBand(frontA,frontB,1.04),rel(7.7),rel(8.42)));
const highGable = inPlan(above(planeBand([-.10,35.13],[-6.85,33.53],4.49),[
  [.537,.128,19.84],[-.538,-.128,24.50],[0,0,22.05],
]));

const quayA=[-19.30,-42.67],quayB=[10.81,-27.63];
const quayLine=wallPoints(quayA,quayB);
const schoolStreetWall=inPlan(prism(planeBand(quayA,quayB,2.51),base,rel(13.20)));
const windows = [...arcade];
for(let i=0;i<11;i++) {
  const p=quayLine.point((i+.5)/11);
  windows.push(window(p,quayLine.normal,1.56,1.88,5.98,.60));
  windows.push(recess(p,quayLine.normal,arch(1.69,7.61,11.47),.51));
}
const canalEntryLine=wallPoints([11.80,-27.22],[19.24,-23.37]);
for(const t of [.22,.50,.78]) {
  const p=canalEntryLine.point(t);
  windows.push(window(p,canalEntryLine.normal,1.17,1.88,5.46,.44));
  windows.push(recess(p,canalEntryLine.normal,arch(1.09,7.24,8.29),.43));
  windows.push(recess(p,canalEntryLine.normal,arch(1.11,9.83,11.05),.39));
}
const cafeLine=wallPoints([-21.39,-7.93],[-17.32,-27.27]);
for(const t of [.12,.28,.44,.60,.76,.92]) {
  const p=cafeLine.point(t);
  windows.push(window(p,cafeLine.normal,1.22,3.10,6.82,.5));
  windows.push(window(p,cafeLine.normal,1.24,8.05,10.88,.5));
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
const assembled = union([prism(plan,base,rel(3.25)),hall,...passageBehindHall,southWing,northWing,
  ...offices,...courtyardTerraces,breeLower,breeRisalite,breeStreetWall,centralWall,frontCornice,highGable,
  schoolRoof,schoolStreetWall,canalGable,ventilation,...olderCanalEntry,...oldCanalServices]);
const venue = weldExportSolid(assembled.subtract(union(windows)).simplify(.0015));
const unsupported = downFaces(venue,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (venue.status() !== 'NoError' || venue.decompose().length !== 1 || venue.genus() !== 0) {
  throw new Error(JSON.stringify(venue.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',venue]], catalog:{
  name:'Stadsgehoorzaal Leiden (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.00,33.46],[-15.30,34.31],[-10.24,36.12],[-5.08,36.94],
    [.23,39.66],[5.63,40.31],[10.61,41.55],[13.85,40.51],[19.12,26.09],
    [29.76,12.23],[31.10,1.06],[31.10,-5.36],[22.29,-6.91],[19.60,-12.73],
    [20.98,-24.91],[17.74,-26.73],[12.51,-29.27],[7.94,-31.84],[2.01,-34.62],
    [-4.02,-37.74],[-9.40,-40.37],[-14.86,-43.14],[-20.55,-43.85],[-22.98,-34.51],
    [-21.78,-24.24],[-22.21,-11.44],[-22.93,-3.12],[-20.58,2.57],[-15.51,16.93]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000051344'],
  description:'Stadsgehoorzaal Leiden met de neorenaissance voorgevel aan de Breestraat, de hoge Grote Zaal en de Aalmarktzaal achter de herbouwde schoolgevel met zinken dak.',
  realWorld:{address:'Breestraat 60 en Aalmarkt 7, Leiden',historicCompletion:1891, historicArchitect:'D.E.C. Knuttel',
    aalmarktHallCompletion:2009,aalmarktHallOpening:2010,aalmarktHallArchitect:'Peter Vermeulen, Architecten van Mourik',
    rijksmonument:515090,registerDate:'2000-10-09',groundNapM:groundNap,breeRisaliteNapM:22.05,
    greatHallRidgeNapM:20.33,aalmarktHallRoofNapM:18.61},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/515090',
    'https://collecties.erfgoedleiden.nl/collecties/uw-verhalen/uw-verhalen/stadsgehoorzaal-371',
    'https://www.dearchitect.nl/129499/stadsgehoorzaal-in-leiden-door-architecten-van-mourik',
    'https://leidseschouwburg-stadsgehoorzaal.nl/assets/uploads/2022/08/Plattegrond-gebouw-SGZ.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000051344',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
