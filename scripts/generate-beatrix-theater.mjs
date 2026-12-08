import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'beatrix-theater';
const origin = [135826,455583];
const angle = 29.75*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.53;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const outline = [
  [54.7053,43.586],[27.5663,43.5858],[19.069,43.5852],[19.0683,48.884],
  [4.8441,48.8831],[4.8354,52.8319],[-26.8169,52.8209],[-26.8157,48.8832],
  [-40.9592,48.8824],[-40.959,43.4296],[-51.3888,43.4313],[-65.4144,43.4333],
  [-65.4084,30.3729],[-65.4077,29.7897],[-65.3798,-32.0842],[-65.3774,-43.7926],
  [66.4178,-43.8098],[66.8715,-43.81],[66.8701,-43.216],[66.8558,-36.7761],
  [66.854,-35.834],[66.9257,39.7586],[66.9263,43.5604],[63.7653,43.5817],
];
const footprint=prism(outline,base,z(55));
const section=(plan,nap)=>ring3(plan,z(nap));
const trimmed=(plan,nap)=>prism(plan,base,z(nap)).intersect(footprint);

function plane(solid,[a,b,c]) {
  const n=Math.hypot(a,b,1);
  return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
}

// Beurs- en theaterfuncties liggen in dezelfde doorgaande bouwschil.
const shell = plane(trimmed(box(-64.89,66.41,-43.29,43.10),43.0),[.0013,.0001,42.805]);
const foundation = trimmed(outline,2.52);
const lobby = plane(trimmed(box(-40.958,19.079,42.42,48.887),14.18),[0,.029,12.073]);
const canopy = hull([
  ...section(box(-26.79,4.809,47.13,48.42),2.43),
  ...section(box(-26.81,4.825,47.25,52.793),7.51),
  ...section(box(-26.783,4.828,47.26,52.819),12.43),
]).intersect(footprint);
const edgeRoof = trimmed(box(11.71,14.61,44.78,46.47),14.107);

// De betonnen borstweringen lopen om de gevels en hebben schuine onderkanten voor de print.
const bands = [];
const wallPlan = box(-64.73,66.24,-43.10,42.92);
const bandPlan = box(-65.47,66.972,-43.853,43.631);
for (const nap of [7.634,12.686,17.716,22.764,27.807,32.848,37.892,42.815]) {
  bands.push(hull([
    ...section(wallPlan,nap-1.72),...section(bandPlan,nap-.60),
    ...section(bandPlan,nap-.04),...section(wallPlan,nap+.017),
  ]).intersect(footprint));
}

// Dakopbouwen op het beursgebouw, ingemeten in het AHN en de PDOK-reconstructie.
const roofhouses = [
  [[[-33.27,-12.84],[-54.79,-13.53],[-59.19,-18.02],[-54.97,-22.93],[-34.82,-23.10]],46.64],
  [[[-34.63,23.16],[-52.34,22.75],[-53.25,23.56],[-54.04,23.48],[-59.31,18.53],[-54.78,13.43],[-34.70,12.96]],46.69],
  [[[-43.29,-4.88],[-33.23,-4.43],[-33.49,4.66],[-44.64,4.60],[-44.64,3.75],[-45.17,3.56],[-44.50,2.31],[-44.36,-2.16],[-42.86,-2.21],[-42.64,-4.05],[-44.48,-4.09],[-44.25,-4.58]],48.55],
  [[[-45.14,3.61],[-49.80,1.96],[-50.64,.77],[-50.18,-.97],[-50.38,-1.71],[-49.46,-2.59],[-48.54,-.74],[-47.09,.01],[-46.97,-1.70],[-44.36,-1.75]],47.21],
  [[[-47.60,29.59],[-49.55,31.71],[-51.03,31.72],[-52.20,31.29],[-52.64,24.80],[-53.34,24.13],[-53.44,23.56],[-52.36,22.77],[-47.47,22.83],[-48.99,29.49]],47.23],
  [box(9.43,19.06,-41.846,-33.655),45.537],
  [[[-26.51,-33.83],[-32.77,-33.72],[-33.13,-41.81],[-26.82,-42.01]],45.544],
  [[[58.63,-1.33],[58.66,-13.64],[63.79,-14.13],[63.98,-1.63]],45.923],
  [[[51.82,-22.27],[45.71,-22.50],[45.41,-28.76],[52.20,-28.58]],43.777],
  [[[-35.93,30.89],[-35.77,36.16],[-42.31,36.58],[-42.86,34.10],[-40.24,32.36],[-39.47,30.67]],44.346],
  [box(-22.69,-18.79,7.63,9.78),43.321],
  [box(39.94,42.82,25.39,28.10),44.706],
  [box(-46.80,-42.62,-4.13,-1.73),46.051],
];
const roofParts = roofhouses.map(([plan,nap])=>trimmed(plan,nap));
const centralVent = hull([
  ...section(box(-42.82,-39.28,-4.46,-1.89),42.60),
  ...section(box(-42.65,-39.46,-4.25,-2.06),49.619),
]);
const easternVent = hull([
  ...section([[36.65,19.21],[38.20,16.21],[44.56,16.24],[45.54,19.52]],42.65),
  ...section([[37.77,19.06],[38.29,16.43],[44.37,16.46],[44.45,19.37]],47.58),
  ...section([[39.29,17.12],[43.40,17.14],[43.65,18.67],[39.22,18.62]],48.633),
]);

function niche([x,y],[nx,ny],wide,sill,head,depth) {
  const edge=(outside,lift)=>[-wide/2,wide/2].flatMap(across=>[
    [x+outside*nx+across*ny,y+outside*ny-across*nx,z(sill)],
    [x+outside*nx+across*ny,y+outside*ny-across*nx,z(head+lift)],
  ]);
  return hull([...edge(-depth,0),...edge(.47,depth+.70)]);
}

const grooves=[];
const floors=[13.21,18.27,23.29,28.31,33.35,38.39];
for (const sill of floors) {
  for (const [x,w] of [[-60.05,6.85],[-49.81,6.13],[-39.76,6.24],[33.4,8.52],
    [45.55,8.475],[57.82,8.65]]) {
    grooves.push(niche([x,43.10],[0,1],w,sill,sill+2.16,.425));
  }
  for(const x of [-47.59,-32.33,-16.50,-.45,15.5,31.73,48.41]) {
    grooves.push(niche([x,-43.29],[0,-1],12.83,sill+.14,sill+2.18,.44));
  }
  for (const y of [-29.78,-10.07,9.81,30.21]) {
    grooves.push(niche([66.41,y],[1,0],16.08,sill+.13,sill+2.19,.414));
  }
  for (const y of [-32.40,-16.34,.067,16.37,32.52]) {
    grooves.push(niche([-64.89,y],[-1,0],13.27,sill+.15,sill+2.18,.412));
  }
}
for(const x of [-23.61,-18.53,-13.46,-8.38,-3.22,1.99]) {
  grooves.push(niche([x,52.817],[0,1],4.12,8.56,11.67,.528));
}
for(const x of [-34.89,-29.47,8.18,13.51]) {
  grooves.push(niche([x,48.883],[0,1],4.37,4.73,9.97,.626));
}
grooves.push(niche([-11.67,48.887],[0,1],12.26,2.69,5.51,.674));

const building = union([foundation,shell,lobby,canopy,edgeRoof,...bands,
  ...roofParts,centralVent,easternVent]).subtract(union(grooves)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Beatrix Theater (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-68.32,-38.57],[-69.02,-23.72],[-69.37,-9.21],[-69.41,6.42],
    [-69.26,23.55],[-68.49,38.19],[-60.03,47.14],[-46.64,47.92],[-35.91,53.01],
    [-21.26,57.22],[-7.35,57.27],[8.49,54.86],[22.56,48.55],[36.64,48.38]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000077882'],
  description:'Het Beatrix Theater aan het Jaarbeursplein, met zijn uitkragende glazen foyer en het volledige Beatrixgebouw binnen hetzelfde BAG-pand.',
  realWorld:{address:'Jaarbeursplein 6A, Utrecht',bagAddresses:'Croeselaan 4, 6 en 8',
    registeredBAGYear:1970,bagFootprintM2:11998.83,groundNapM:groundNap,highestModelPointNapM:49.619},
  sources:['https://www.jaarbeurs.nl/location/beatrixgebouw',
    'https://www.jaarbeurs.nl/location/congreslocatie/beatrix-theater',
    'https://www.welstandutrecht.nl/documenten/1780#page=3',
    'https://commons.wikimedia.org/wiki/File:Beatrix_Theater_Utrecht_2019.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000077882',
    'https://www.ahn.nl/ahn-viewer'],
}});
