import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oud-gereformeerde-gemeente-zierikzee';
const origin = [53473,407715];
const angle = -120.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.08;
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

// De vier dakvlakken van het schilddak rusten op de rechthoekige kerkzaal.
const hall=fromPlanes([[-12.72,-4.96],[11.77,-4.96],[11.76,.78],[11.73,6.07],
  [2.28,6.11],[-12.40,6.20],[-12.68,6.20]],
  [[.001,-.993,12.974],[.001,1.002,12.251],[1.037,-.003,20.148],[-1.03,.002,19.318]]);

// De brede lijst langs de straatgevel krijgt een schuin dragend ondervlak.
function streetEdge(depth) {
  return [[11.54,-4.95],[11.77+depth,-4.95],[11.73+depth,6.06],[11.54,6.06]];
}
const cornice=loft([[6.72,streetEdge(0)],[7.00,streetEdge(.19)],[7.15,streetEdge(.19)]]);
const entranceStep=prism(rect(11.50,-2.36,12.18,.25),base,z(2.31));

// De houten dakruiter staat op de nok. Vier verdiepte openingen en
// het tentdak behouden het silhouet met een draagkern op printschaal.
const tx=4.75;
const ty=.37;
const box=(x,y)=>rect(tx-x/2,ty-y/2,tx+x/2,ty+y/2);
const belfry=loft([
  [11.40,box(1.82,1.82)],[12.72,box(1.82,1.82)],[13.62,box(1.82,1.82)],
  [13.88,box(2.01,2.01)],[14.04,box(2.01,2.01)],[15.67,[[4.75,.37]]],
]);

const cuts=[
  recess([11.77,-1.06],[1,0],1.86,2.25,4.42,.51),
  recess([11.77,-3.35],[1,0],.78,2.89,4.34,.32),
];
for (const y of [-2.64,-1.24,1.87,3.37,4.92]) {
  cuts.push(recess([11.76,y],[1,0],.88,5.08,6.48,.35));
}
for (const y of [1.87,3.37,4.92]) {
  cuts.push(recess([11.74,y],[1,0],.89,2.86,4.49,.36));
}
for (const [x,y,nx,ny] of [
  [tx+.91,ty,1,0],[tx-.91,ty,-1,0],[tx,ty+.91,0,1],[tx,ty-.91,0,-1],
]) {
  const lower=[[-.59,12.88],[.59,12.88],[.59,13.50],[.29,13.57],
    [0,13.41],[-.29,13.57],[-.59,13.50]];
  const upper=lower.map(([w,h]) => [w,h>13.3 ? h+.73 : h]);
  cuts.push(hull([...reliefProfile([x,y],[nx,ny],lower,-.29),
    ...reliefProfile([x,y],[nx,ny],upper,.32)]));
}

const church = union([hall,cornice,entranceStep,belfry]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Oud Gereformeerde Gemeente (Zierikzee)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[13.03,-4.83],[13.12,-2.56],[13.08,-.32],[13.12,1.83],[13.10,3.97],
    [13.16,6.30],[14.02,-4.7],[14.02,-2.52],[14.01,-.36],[14.00,1.79],[13.98,3.94],[13.95,6.10],
    [15.15,-3.89],[15.11,-1.29],[15.10,1.30],[15.06,3.92],[-13.55,-4.32],
    [-13.71,-1.87],[-13.86,.45],[-13.75,2.79],[-13.58,5.14]],
  replacesBuildings:['NL.IMBAG.Pand.1676100000430836'],
  description:'Bakstenen zaalkerk aan de Sint Domusstraat met pannengedekt schilddak, houten dakruiter en een huisachtige straatgevel.',
  realWorld:{address:'Sint Domusstraat 13, Zierikzee',builtYearBAG:1800,documentedRebuildYear:1981,
    groundNapM:groundNap,naveRidgeNapM:12.62,belfryApexNapM:15.67,antennaAHN5NapM:18.321},
  sources:['https://www.reliwiki.nl/index.php/Zierikzee,_Sint_Domusstraat_13_-_Oud_Gereformeerde_Gemeente_in_Nederland',
    'https://www.encyclopedievanzeeland.nl/Zierikzee',
    'https://oudgereformeerdegemeenteninnederland.nl/system/files/zierikzee-1-1750759010.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000430836',
    'https://www.ahn.nl/ahn-viewer'],
}});
