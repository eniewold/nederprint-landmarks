import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'de-tamboer-hoogeveen';
const origin = [228724,527237];
const angle = .368 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 12.12;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const plan = [
  [.18,36.95],[-.44,-7.03],[-6.97,-7.02],[-6.95,-2.99],[-29.10,-3.09],
  [-54.79,-3.87],[-54.04,-19.70],[-41.12,-19.10],[-40.49,-20.39],
  [-39.48,-20.79],[-38.14,-20.27],[-37.64,-18.93],[-24.95,-18.37],
  [-25.06,-39.84],[-52.97,-39.85],[-52.59,-48.24],[-50.54,-48.24],
  [-50.53,-50.29],[-44.23,-50.28],[-44.24,-48.23],[44.30,-48.24],
  [44.32,-19.59],[46.12,-18.59],[45.30,-14.43],[44.34,-14.09],[44.31,-6.98],
  [6.12,-6.98],[6.12,-2.04],[32.93,-2.04],[35.02,-2.57],[37.13,-2.04],
  [39.21,-2.57],[41.30,-2.05],[43.41,-2.57],[45.49,-2.04],[47.58,-2.58],
  [49.67,-2.05],[49.68,-1.53],[53.66,-1.51],[53.67,27.07],[52.35,27.08],
  [55.93,48.62],[51.25,49.40],[50.11,42.57],[47.40,42.57],[47.40,44.99],
  [28.38,44.98],[28.39,34.37],[7.51,34.36],[7.50,36.95],
];
const limit = prism(plan,base,rel(45));
const mass = (shape, roof) => prism(shape,base,rel(roof)).intersect(limit);
const riser = (x0,y0,x1,y1,low,top) => prism(rect(x0,y0,x1,y1),rel(low),rel(top));

function indentWall([x,y],[nx,ny],width,sill,head,depth) {
  function face(distance, halfWidth, top) {
    return [[-halfWidth,sill],[halfWidth,sill],[halfWidth,top],[-halfWidth,top]]
      .map(([u,z]) => [x+distance*nx-u*ny,y+distance*ny+u*nx,rel(z)]);
  }
  return hull([...face(.7,width*.52,head+.8),...face(-depth,width*.49,head-depth*1.45)]);
}

// The original building's low foyer wraps the court and the separately roofed rooms.
const foyer = [
  mass(plan,15.10),
  mass([[-25.12,-48.30],[44.41,-48.32],[44.40,-6.85],[6.08,-6.84],
    [6.09,-2.10],[-.46,-2.09],[-.48,-6.93],[-7.03,-6.97],[-7.02,-2.98],[-25.12,-2.99]],15.39),
  mass([[-55.04,-3.56],[-24.85,-2.97],[-24.67,-18.30],[-54.30,-20.84]],16.53),
  mass(rect(-53.22,-48.31,-24.60,-39.80),16.01),
  mass(rect(-50.72,-50.45,-44.04,-47.87),15.20),
  mass([[-6.96,-40.12],[6.26,-40.11],[6.20,-17.35],[-6.98,-17.78]],18.16),
  mass([[37.93,-19.33],[44.99,-20.17],[46.89,-18.94],[45.96,-14.01],
    [41.56,-12.86],[37.15,-16.93]],16.94),
];
const passageHall = [
  mass([[10.25,-32.93],[21.80,-39.88],[26.74,-37.32],[26.89,-20.44],
    [21.81,-17.79],[10.23,-24.82]],21.79),
  mass([[26.53,-37.38],[33.40,-40.48],[40.73,-36.27],[40.69,-21.30],
    [33.36,-17.50],[26.72,-20.52]],23.28),
  mass([[13.52,-42.42],[19.25,-39.53],[19.39,-38.50],[15.18,-36.19],[13.46,-36.77]],19.71),
  mass([[13.41,-20.82],[14.79,-21.90],[19.63,-19.16],[15.42,-15.58],[14.10,-16.17]],19.72),
  mass([[23.29,-39.03],[27.06,-41.43],[29.24,-37.91],[27.62,-36.82]],18.41),
  mass([[24.19,-18.88],[27.27,-20.48],[28.64,-17.44],[27.79,-16.92]],18.38),
  mass([[33.50,-17.87],[38.52,-20.23],[39.18,-18.65],[35.34,-16.13]],18.23),
];
const tamboerHall = [
  mass([[-.10,-2.16],[9.28,-2.14],[13.66,4.0],[27.89,29.03],[28.18,34.55],
    [7.56,34.55],[7.57,37.13],[-.09,37.11]],21.48),
  mass([[3.02,4.76],[9.05,1.30],[15.43,1.89],[20.26,-.64],[24.87,.50],
    [26.58,28.17],[19.47,29.62],[18.45,27.78],[12.10,27.20],
    [11.19,28.40],[3.00,24.03]],24.84),
  mass([[9.83,10.09],[21.32,3.94],[32.99,6.91],[33.03,21.64],
    [24.17,23.91],[21.69,25.39],[20.63,24.74],[19.82,24.96],[9.90,18.75]],28.91),
  mass([[23.71,.42],[32.95,2.44],[33.06,7.17],[23.25,4.70]],27.22),
  mass([[23.50,23.18],[32.92,21.50],[33.05,26.26],[25.18,28.58],[23.55,24.19]],27.15),
  mass([[9.22,-2.21],[33.00,-2.20],[33.06,2.66],[20.22,.00],[15.59,2.45],[9.38,1.73]],17.00),
];
const tower = [
  mass([[32.53,-2.66],[49.58,-2.67],[49.58,27.34],[33.06,27.36],
    [32.68,27.74]],37.89),
  mass([[49.32,-1.82],[53.78,-1.59],[53.80,27.25],[49.26,27.44]],24.30),
  mass([[32.56,26.66],[49.43,27.13],[49.38,33.23],[32.86,33.49]],24.27),
  mass([[26.19,28.13],[32.60,26.36],[32.99,33.39],[49.21,33.17],[50.24,42.60],
    [47.42,42.60],[47.42,45.10],[28.31,45.02],[28.30,34.42]],19.16),
  mass([[49.09,27.20],[52.47,27.16],[56.01,48.88],[51.12,49.43],[48.92,33.11]],17.35),
  ...[39.24,43.04,47.10].flatMap(x => [11.06,18.52].map(y =>
    riser(x-1.11,y-1.37,x+1.11,y+1.37,37.70,x===43.04 && y===11.06 ? 38.64:38.57))),
];

const innerCourt = prism([
  [-22.89,-19.10],[-17.14,-19.12],[-17.12,-20.37],[-7.83,-20.38],
  [-7.81,-38.89],[-23.02,-38.94],
],rel(12.27),rel(43));

const glass = [];
for (const y of [-42.18,-44.90,-47.29]) glass.push(indentWall([-52.77,y],[-1,0],1.61,12.41,14.74,.56));
for (const y of [-6.36,-9.41,-12.48,-15.58,-18.22]) glass.push(indentWall([-54.60+(y+6.36)*-.048,y],[-1,0],1.74,12.42,15.27,.55));
const innerGlazing = [-51.20,-47.65,-44.07,-34.95,-31.29,-27.58];
for (const [i,x] of innerGlazing.entries()) {
  const pos = [-39.50,-39.58,-39.65,-39.68,-39.68,-39.68];

  glass.push(indentWall([x,pos[i]],[0,1],2.08,12.40,14.90,.57));
}
for (const x of [-50.42,-47.35,-44.26,-40.96,-36.31,-32.24,-28.65]) {
  glass.push(indentWall([x,-19.50+(x+50.42)*.043],[0,-1],1.85,12.58,15.65,.56));
}
for (const y of [2.83,6.51,10.33,14.12,17.90,21.68,25.46,29.24,33.02]) {
  glass.push(indentWall([-.31+(y-2.83)*.0145,y],[-1,0],1.74,12.44,15.53,.61));
}

// Seven white concrete portals are connected under the paving. Their inner
// corners are chamfered to keep the overhang printable on both sides.
const ends = Array.from({length:8},(_,i) => -41.60+3.43*i);
const openingTop = 7.13;
const section = [
  [ends[0]-.52,base],
  ...ends.slice(1).flatMap((upper,i) => {
    const lower = ends[i];
    const halfWidth = (upper-lower)/2-.49;
    const spring = openingTop-halfWidth-.045;
    return [
      [lower+.49,base],[lower+.49,spring],[(lower+upper)/2,openingTop],
      [upper-.49,spring],[upper-.49,base],
    ];
  }),
  [ends.at(-1)+.52,base],[ends.at(-1)+.52,8.50],[ends[0]-.52,8.50],
];
const portico = prism(section,-.56,.56).transform([
  .019,1,0,0,
  0,0,1,0,
  1,0,0,0,
  -53.27+.019*28,0,0,1,
]);
const arcade = [
  prism([[-54.14,-42.30],[-52.22,-42.30],[-52.16,-17.11],[-53.66,-17.11]],base,rel(12.14)),
  portico,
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

const enclosed = union([...foyer,...passageHall,...tamboerHall,...tower]).subtract(union([innerCourt,...glass]));
const theater = weldExportSolid(union([enclosed,...arcade]).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({
  slug,base,nodes:[['building:theater',theater]],catalog:{
    name:'De Tamboer (Hoogeveen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-56.22,-5.80],[-56.31,-10.07],[-56.16,-18.95],[-56.17,-26.44],
      [-56.04,-32.60],[-55.23,-42.55],[-54.46,-48.84],[-50.66,-51.87],[-43.35,-50.56],
      [-35.13,-49.76],[-21.70,-49.75],[-9.32,-49.82],[1.23,-49.85],[11.52,-49.77],
      [24.14,-49.85],[35.08,-49.74],[45.91,-47.61],[46.02,-40.31],[46.30,-29.03],
      [47.53,-17.72],[45.87,-9.88],[52.51,-4.06],[55.60,2.82],[55.94,12.14],
      [55.95,20.80],[55.46,31.42],[57.29,41.54],[54.83,50.43],[47.75,47.12],
      [39.71,47.04],[29.92,46.94],[26.71,38.05],[19.72,36.61],[9.80,37.66],
      [2.62,38.56],[-2.23,31.30],[-2.42,20.18],[-2.49,10.61],[-2.51,.18],[-9.25,-1.38],
      [-20.67,-.97],[-32.61,-1.61],[-37.39,-1.78]],
    replacesBuildings:['NL.IMBAG.Pand.0118100000247232'],
    description:'De Tamboer met de oorspronkelijke Passagezaal, de Tamboerzaal en toneeltoren uit 1997 en zeven witte betonnen portalen aan de Hoofdstraat.',
    realWorld:{address:'Hoofdstraat 17, Hoogeveen',bagConstructionYear:1965,opening:1967,
      firstArchitect:'Onno Greiner',expansion:1997,expansionArchitect:'GGH Architecten',
      groundNapM:groundNap,flyTowerRoofNapM:37.89,tamboerHallRoofNapM:28.91,passageHallRoofNapM:23.28},
    sources:['https://detamboer.nl/geschiedenis',
      'https://www.ggharchitecten.nl/portfolio/theater-de-tamboer-hoogeveen/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0118100000247232',
      'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
  },
});
