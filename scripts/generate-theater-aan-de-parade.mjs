import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'theater-aan-de-parade';
const origin = [149585, 410891];
const angle = -1.85 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 6.22;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const footprint = [
  [-17.4777,-3.328],[-17.5124,-34.9316],[-15.6461,-34.9103],[-15.6391,-38.3499],
  [-11.2696,-38.3558],[-11.2852,-39.2058],[-10.0655,-39.2084],[8.2662,-39.2436],
  [17.3083,-39.1636],[17.2979,-38.3145],[19.9285,-38.3216],[19.9577,-21.3518],
  [19.916,-9.1578],[22.3136,-9.1664],[22.3012,-4.2923],[19.7655,19.9735],
  [19.6554,19.9749],[19.6106,20.3717],[16.2829,20.3683],[16.2671,37.987],
  [16.2663,39.0365],[4.2467,39.0144],[-8.3731,38.992],[-20.2332,39.0182],
  [-20.2224,35.5257],[-20.2049,34.0555],[-20.312,34.057],[-21.438,34.0677],
  [-21.4328,23.3763],[-21.2779,23.3813],[-21.2515,11.3799],[-20.2531,11.3851],
  [-20.2366,-3.345],
];
const envelope = prism(footprint,base,z(36));
const section = (plan, nap) => ring3(plan,z(nap));
const level = (plan, nap) => prism(plan,base,z(nap)).intersect(envelope);

function shaped(plan, ...planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },level(plan,35));
}

function roundedRect([left,right,front,back],radius) {
  const corner = radius*.293;
  return [[left+radius,front],[right-radius,front],[right-corner,front+corner],
    [right,front+radius],[right,back-radius],[right-corner,back-corner],
    [right-radius,back],[left+radius,back],[left+corner,back-corner],
    [left,back-radius],[left,front+radius],[left+corner,front+corner]];
}

// De noordelijke Theaterzaal heeft een afgeronde metalen kap boven de gemetselde schil.
const northRoom = hull([
  ...ring3(roundedRect([-17.53,16.29,11.92,34.87],.57),base),
  ...section(roundedRect([-17.53,16.29,11.92,34.87],.67),20.31),
  ...section(roundedRect([-17.24,15.95,12.07,34.56],.93),21.39),
  ...section(roundedRect([-16.32,14.73,12.26,33.78],1.13),22.662),
]).intersect(envelope);
const northVent = hull([
  ...section(roundedRect([-11.67,13.71,19.58,26.01],.65),22.42),
  ...section(roundedRect([-11.51,13.59,19.76,25.89],.54),23.29),
  ...section(roundedRect([-10.98,13.46,20.17,25.69],.61),24.38),
]);
const northVentTop = level(box(-11.45,13.37,21.04,24.51),24.99);
const northCorner = level([[8.14,35.22],[13.27,35.21],[13.59,39.03],[8.21,39.03]],20.59);

// Foyers aan het plein en tuinzaal met een hellende voor- en achterruit.
const westFoyer = shaped([[-17.66,-3.49],[-17.53,-16.20],[-13.68,-16.85],
  [-12.51,-8.55],[-8.70,-8.16],[-9.65,7.23],[-14.24,6.44],[-14.38,-2.62],[-16.33,-3.38]], [.014,.001,22.915]);
const northAtrium = shaped([[-9.92,4.12],[14.68,4.31],[14.87,5.51],[13.61,8.0],
  [3.51,9.79],[-9.93,7.20]], [.007,-.419,25.512],[-.002,.143,23.60]);
const roofGarden = shaped([[-9.52,-2.14],[14.57,-1.98],[14.80,4.75],[-9.72,4.66]],
  [-.0003,-.065,24.244]);
const southAtrium = shaped([[-8.84,-8.57],[14.45,-8.71],[14.68,-1.85],[-9.66,-1.97]],
  [-.002,.149,24.682]);
const wing = shaped([[13.32,-6.8],[19.35,-6.73],[19.54,-2.43],[17.98,-2.13],
  [18.03,11.13],[15.68,11.34],[13.39,10.06],[13.67,5.59]], [-.027,.002,23.212]);
const wingEaves = shaped([[17.55,-2.44],[20.33,-2.45],[20.24,5.9],[19.66,11.77],
  [17.62,12.55]], [-1.668,-.004,52.506]);
const passage = shaped([[-9.84,7.03],[3.32,9.70],[9.54,8.33],[9.56,12.43],[-9.81,12.43]],
  [-.001,-.07,20.162]);
const elevator = level(box(9.475,13.526,7.767,12.195),24.14);

// Het hoge zuidelijke blok bevat de Casinozaal en de vernieuwde toneeltoren.
const upperHall = shaped([[-13.97,-17.07],[17.51,-17.00],[17.48,-8.57],[-12.56,-8.11],
  [-13.84,-9.48]], [0,-.021,26.903]);
const hallEaves = shaped([[17.22,-16.98],[19.96,-16.31],[21.52,-8.82],[19.30,-7.12],
  [17.15,-7.07]], [-1.586,0,54.567], [0,-.021,26.933], [0,-1.833,11.36]);

const stagePlan = [[-15.68,-35.35],[-15.95,-34.9],[-15.88,-38.35],[-11.32,-39.37],
  [17.34,-39.36],[20.11,-38.40],[20.08,-16.67],[-15.24,-16.49],
  [-15.30,-17.38],[-15.64,-17.38]];
const stage = shaped(stagePlan, [.543,0,40.021],[-1.458,-.004,59.547],
  [-.001,1.543,89.796],[0,0,31.828]);
const stageEdge = hull([
  ...ring3(roundedRect([-14.49,18.89,-37.72,-16.40],.94),base),
  ...section(roundedRect([-14.49,18.89,-37.72,-16.40],.94),31.26),
  ...section(roundedRect([-13.42,18.49,-37.10,-16.52],1.16),32.595),
]).intersect(envelope);
const roofWell = hull([
  ...section(roundedRect([-10.85,15.10,-36.15,-18.48],.97),31.621),
  ...section(roundedRect([-12.44,16.35,-36.61,-17.51],.92),33.728),
]);

const stageBrickSkin = shaped(box(-16.627,-14.81,-35.09,-16.461),[2.62,0,72.782],[0,0,31.82]);
const lowPlinth = level(box(-17.7,-16.02,-35.06,-16.39),11.59);
const loadingWing = shaped(box(19.72,22.47,-9.23,1.17),[-.028,-.003,19.176]);
const podium = level(footprint,18.69).subtract(
  prism(box(-18.05,-16.382,-35.05,-16.63),z(11.57),z(18.86)),
);
const walls = union([podium,northRoom,northVent,northVentTop,northCorner,
  westFoyer,northAtrium,roofGarden,southAtrium,wing,wingEaves,passage,elevator,upperHall,
  hallEaves,stage,stageEdge,stageBrickSkin,lowPlinth,loadingWing]).subtract(roofWell);

const stageVents = [
  hull([...section(roundedRect([-9.27,-.11,-34.89,-21.50],.72),31.505),
    ...section(roundedRect([-9.09,-.34,-34.61,-21.66],.79),34.219)]),
  hull([...section(roundedRect([4.50,14.62,-34.70,-21.54],.68),31.529),
    ...section(roundedRect([4.69,14.35,-34.53,-21.78],.71),34.235)]),
];

function wallNiche([x,y],[nx,ny],width,sill,head,depth) {
  const cut = (off, lift) => [-width/2,width/2].flatMap(across => [
    [x+off*nx+across*ny,y+off*ny-across*nx,z(sill)],
    [x+off*nx+across*ny,y+off*ny-across*nx,z(head+lift)],
  ]);
  return hull([...cut(-depth,0),...cut(.44,depth+.66)]);
}

const grooves = [];
function ribs([x,y],[nx,ny],length,pitch,sill,head,depth) {
  for (let t=.74;t<length-.56;t+=pitch) {
    grooves.push(wallNiche([x+t*ny,y-t*nx],[nx,ny],.93,sill,head,depth));
  }
}
// De penanten in de bakstenen schil zijn als brede, ondiepe groeven te lezen.
ribs([-21.327,12.17],[-1,0],21.31,1.851,10.97,18.12,.34);
ribs([-20.228,34.43],[-1,0],4.33,1.755,7.08,18.03,.32);
ribs([15.49,38.995],[0,1],35.0,1.927,7.06,17.92,.291);
ribs([-16.58,-34.47],[-1,0],17.23,1.837,11.85,26.12,.33);
ribs([-10.72,-39.22],[0,-1],27.48,1.915,8.71,28.27,.295);
ribs([-15.73,-38.22],[0,-1],4.13,1.603,7.60,24.04,.292);
ribs([19.93,-17.57],[1,0],20.35,1.889,8.36,28.42,.331);

// Glaspuien en laadpoorten blijven door afgeschuind reliëf aaneengesloten met de bouwmassa.
for (const y of [-12.64,-8.40,-4.17]) {
  grooves.push(wallNiche([-17.49,y],[-1,0],2.87,6.86,9.43,.364));
}
for (const y of [-.54,3.45,7.43,11.00]) {
  grooves.push(wallNiche([-20.25,y],[-1,0],2.70,7.12,16.26,.322));
}
for (const y of [15.16,19.16,23.27,27.50]) {
  grooves.push(wallNiche([-21.405,y],[-1,0],2.84,6.94,10.58,.385));
}
grooves.push(
  wallNiche([21.907,-7.16],[1,0],2.38,6.89,10.60,.731),
  wallNiche([19.946,-13.02],[1,0],4.42,6.71,11.61,.672),
  wallNiche([-16.58,-26.91],[-1,0],4.54,13.09,18.91,.54),
);

const building = union([walls,...stageVents]).subtract(union(grooves)).simplify(.00018);
const unsupported=downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0
  || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:"Theater aan de Parade ('s-Hertogenbosch)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.16,34.20],[-24.20,28.31],[-24.22,22.38],[-24.19,16.51],
    [-24.38,10.66],[-23.69,4.47],[-22.33,-1.54],[-21.66,-7.79],[-21.65,-13.65],
    [-21.77,-19.58],[-21.77,-25.75],[-21.79,-31.84],[-20.52,-35.65],
    [-15.81,-41.37],[-9.65,-42.21],[-3.63,-42.12],[2.30,-42.34],
    [8.44,-42.29],[14.29,-42.21]],
  replacesBuildings:['NL.IMBAG.Pand.0796100000279578'],
  description:'Het vernieuwde Bossche theater van NOAHH met afgeronde theaterdaken, de hoge Casinozaal met toneeltoren en de gelede bakstenen pleingevel.',
  realWorld:{address:"Parade 23, 's-Hertogenbosch",registeredBAGYear:1935,openedYear:2024,
    architect:'NOAHH',groundNapM:groundNap,bagFootprintM2:3025.33,highestRoofPointNapM:34.235},
  sources:['https://www.theateraandeparade.nl/nl/over-ons',
    'https://noahh.nl/portfolio_page/theater-aan-de-parade-s-hertogenbosch-nl/',
    'https://vmn-dearchitect.imgix.net/uploads/2024/05/arc-awards-2024-tadp-noahh-def.pdf',
    'https://www.theateraandeparade.nl/view.asp?guid=12178496-82F3-4758-AFBD-A83E455896AB',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000279578',
    'https://www.ahn.nl/ahn-viewer'],
}});
