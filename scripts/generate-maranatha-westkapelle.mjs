import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'maranatha-westkapelle';
const origin = [19680,395222];
const angle = 92.12 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.46;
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

// De achterste helft van de voormalige schuur loopt lager door. De
// straatwand heeft de steilere dakhelft boven de drie grote vensters.
const hall = fromPlanes([[-6.17,10.24],[-6.12,4.24],[-4.77,4.21],[-4.80,1.77],
  [-.91,1.74],[-.90,2.06],[3.91,2.06],[3.91,1.76],[6.87,1.76],[6.87,10.07]],
  [[.016,.811,3.307],[-.014,-.878,14.033]]);
const yardWing = fromPlanes([[-4.82,-11.43],[-.89,-11.43],[-.90,1.94],[-4.80,1.98]],
  [[-.004,.004,4.652]]);
const entryWing = fromPlanes(rect(3.91,-1.24,6.87,2.04),[[.007,.289,4.372]]);

function eave(depth) {
  return [[-6.168,10.065],[-6.168,10.23+depth],[6.866,10.060+depth],[6.866,9.91]];
}
const streetEave = loft([[4.82,eave(0)],[5.00,eave(.095)],[5.14,eave(.095)]]);

const windows = [
  recess([6.87,6.42],[1,0],1.28,2.89,3.67,.29),
  recess([6.87,6.28],[1,0],.83,4.85,6.09,.29),
  recess([6.87,6.27],[1,0],.74,7.27,7.76,.24),
  recess([5.29,-1.24],[0,-1],2.20,1.54,3.70,.47),
  recess([.16,2.06],[0,-1],1.34,2.40,4.04,.34),
  recess([2.20,2.06],[0,-1],1.37,2.40,4.04,.34),
];
for (const x of [-3.61,-.37,2.89]) {
  const y=10.24-(x+6.17)*.17/13.04;
  windows.push(recess([x,y],[.013,1],1.65,2.50,4.46,.36));
}
for (const [y,w,sill,top] of [
  [-9.13,.97,1.63,3.61],[-7.12,1.28,2.38,4.01],[-3.63,1.21,2.38,4.01],
  [-.86,.94,1.61,3.53],[.87,.59,2.52,3.78],
]) {
  windows.push(recess([-.897,y],[1,0],w,sill,top,.29));
}

const church = union([hall,yardWing,entryWing,streetEave]).subtract(union(windows)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Maranatha (Westkapelle)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-7.91,-8.60],[-6.27,-12.56],[-.57,-13.18],[1.37,-11.72],[1.25,-8.22],
    [1.50,-5.30],[1.26,-2.62],[1.92,.17],[4.32,-3.04],[8.95,-2.75],
    [9.18,1.42],[9.20,4.47],[9.48,7.48],[9.46,10.47],[7.83,12.76],
    [4.83,12.93],[1.69,12.80],[-1.53,12.80],[-5.19,12.82]],
  replacesBuildings:['NL.IMBAG.Pand.0717100000006929'],
  description:'Omgebouwde schuur met een zadeldak, drie hoge straatvensters en lagere aanbouwen aan het binnenterrein.',
  realWorld:{address:'Koestraat 27, Westkapelle',builtYearBAG:1910,congregationFounded:1973,
    conversionCompleted:1977,groundNapM:groundNap,naveRidgeNapM:8.47,highestAHN5NapM:8.536},
  sources:['https://cuatro.sim-cdn.nl/veere/uploads/kerkenvisie_veere.pdf?cb=9C7sDhW_#page=51',
    'https://www.reliwiki.nl/index.php/Westkapelle,_Koestraat_27_-_Maranatha',
    'https://encyclopedievanzeeland.nl/Vrije_Evangelische_Gemeenten',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0717100000006929',
    'https://www.ahn.nl/ahn-viewer'],
}});
