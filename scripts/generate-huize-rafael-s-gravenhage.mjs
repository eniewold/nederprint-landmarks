import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'huize-rafael-s-gravenhage';
const origin = [79602,458569];
const angle = 46.40 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.46;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function recess(point,normal,width,sill,top,depth) {
  const edge=width/2;
  const opening=[[-edge,sill],[edge,sill],[edge,top],[-edge,top]];
  const clearance=opening.map(([x,h]) => [x,h===top ? h+depth+.49 : h]);
  return hull([...reliefProfile(point,normal,opening,-depth),...reliefProfile(point,normal,clearance,.29)]);
}

// De steile dakschilden sluiten op het flauw hellende bovendeel van de mansardekap.
const cap=[-.008,.005,17.13];
const rear=[1.919,.007,28.67];
const north=[.013,-1.971,24.30];
const south=[0,2.14,23.04];;
const main=fromPlanes([[-7.06,-4.29],[4.71,-4.29],[4.76,-.60],[4.76,.64],[5.16,.65],
  [5.17,4.48],[4.77,4.87],[-7.15,4.94],[-7.15,4.01],[-7.44,4.01],[-7.44,-.45],[-7.06,-.45]],
  [cap,rear,north,south,[-2.278,.006,26.35]]);
const risalit=fromPlanes([[3.02,-4.26],[6.32,-4.25],[6.32,-3.75],[6.97,-3.74],
  [6.96,.30],[5.39,.38],[4.67,1.03],[3.58,.81]],
  [cap,south,[-.057,-2.146,14.71],[-1.85,0,26.99]]);
const entryWing=fromPlanes(rect(-4.18,-6.01,6.32,-4.20),[[0,.010,13.838]]);
const leftRear=fromPlanes(rect(-7.09,-6.01,-4.10,-3.49),[[.03,.01,10.05]]);
const rearLanding=fromPlanes([[-8.26,-.45],[-7.01,-.45],[-7.02,4.18],
  [-7.17,4.05],[-8.22,4.01]],[[.191,-.006,11.832]]);

// Het hoge voorgebouw is naar achteren geplaatst boven de borstwering van het balkon.
const balcony=fromPlanes([[4.15,-.38],[6.96,-.55],[6.92,4.61],[5.72,4.61],
  [4.67,4.92],[4.16,4.87]],[[.006,-.025,10.067]]);
const sideLink=fromPlanes([[3.56,4.51],[6.46,4.53],[6.45,7.85],[3.61,7.95]],
  [[-.012,-.051,8.813]]);
const sideRoof=fromPlanes([[4.31,3.74],[4.99,3.74],[5.22,4.50],[4.67,4.91],[4.31,4.78]],
  [[-.003,.020,14.619]]);
const rearSideRoof=fromPlanes([[4.86,7.76],[6.42,6.64],[6.44,7.82],[5.06,7.85]],
  [[.005,.869,5.468]]);

// De geprofileerde kroonlijsten en hoekdammen blijven vast aan de gevels.
function cornice(x,y0,y1,top) {
  return loft([
    [top-.45,rect(x-.37,y0,x-.11,y1)],
    [top-.14,rect(x-.37,y0,x+.15,y1)],
    [top,rect(x-.40,y0,x+.15,y1)],
  ]);
}
const cornices=[
  cornice(6.91,-3.72,-.63,14.58),cornice(5.15,.66,4.48,14.55),
  cornice(6.91,-.44,4.583,10.06),cornice(6.28,-5.99,-4.04,13.75),
  cornice(6.44,4.67,7.83,8.35),
];
function pilaster(x,y,width,height) {
  const shape=rect(x-.28,y-width/2,x+.075,y+width/2);
  return prism(shape,base,z(height));
}
const pilasters=[
  pilaster(6.95,-3.39,.51,14.15),pilaster(6.94,-.79,.52,14.15),
  pilaster(6.91,4.286,.56,9.79),pilaster(5.16,4.19,.48,14.00),
];

function dormer(x,y,sill,crown,half,depth) {
  const profile=(width)=>rect(x-depth,y-width,x,y+width);
  return loft([[sill,profile(half)],[crown-.69,profile(half)],
    [crown-.52,profile(half+.13)],[crown,[[x-depth-.04,y],[x-.025,y]]]]);
}
const dormers=[
  dormer(6.61,-2.14,14.04,17.34,.73,1.91),
  dormer(4.65,2.13,13.86,16.98,.65,1.58),
];
const chimneyBody=rect(1.09,3.71,2.67,4.51);
const chimney=loft([
  [13.82,chimneyBody],[17.31,chimneyBody],[17.51,rect(1.00,3.62,2.75,4.60)],
  [17.58,rect(1.00,3.62,2.75,4.60)],
]);

const cuts=[
  recess([6.32,-5.05],[1,0],1.27,5.53,8.25,.44),
  recess([6.97,-2.16],[1,0],1.11,6.09,8.42,.37),
  recess([6.97,-2.16],[1,0],1.15,10.38,12.74,.35),
  recess([6.61,-2.14],[1,0],.83,14.58,16.15,.27),
  recess([4.65,2.13],[1,0],.79,14.60,15.92,.26),
];
for (const y of [1.01,3.17]) {
  cuts.push(recess([6.93,y],[1,0],1.19,6.21,8.51,.37));
  cuts.push(recess([5.16,y],[1,0],1.19,10.12,12.53,.39));
}
for (const y of [5.48,7.13]) cuts.push(recess([6.45,y],[1,0],.77,5.70,7.39,.26));
for (const x of [-2.51,.82,4.19]) {
  cuts.push(recess([x,-6.01],[0,-1],.97,6.09,8.32,.28));
  cuts.push(recess([x,-6.01],[0,-1],.95,10.34,12.49,.29));
}

const church=union([main,risalit,entryWing,leftRear,rearLanding,balcony,sideLink,sideRoof,
  rearSideRoof,...cornices,...pilasters,...dormers,chimney]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Huize Rafaël ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[8.53,-6.12],[8.65,-4.24],[8.64,-2.35],[8.85,-.37],[8.87,1.64],
    [8.77,3.77],[8.66,5.69],[8.50,7.61],[6.35,9.98],[3.42,9.81],[.14,7.64],
    [-2.62,7.47],[-5.21,7.43],[-8.59,6.76],[-10.31,3.89],[-10.39,1.26],
    [-10.05,-1.42],[-9.67,-4.24],[-8.81,-7.10],[-5.39,-7.21],[-2.02,-7.48],
    [1.05,-7.54],[4.48,-7.48]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000348254'],
  description:'Huize Rafaël aan de Badhuisweg, een pand uit 1902 met mansardekap, kapel en gemeenschapsruimten van de Duitstalige rooms-katholieke gemeente.',
  realWorld:{address:"Badhuisweg 35 en 35A, Scheveningen, 's-Gravenhage",builtYearBAG:1902,
    usesBAG:['bijeenkomstfunctie','woonfunctie'],groundNapM:groundNap,roofTopNapM:17.58,highestAHN5NapM:17.603},
  sources:['https://katholischekirche-denhaag.nl/',
    'https://katholischekirche-denhaag.nl/kontakt-wir-sind-fuer-sie-da/',
    'https://doi.org/10.1080/01434632.2022.2053691',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000348254',
    'https://www.ahn.nl/ahn-viewer'],
}});
