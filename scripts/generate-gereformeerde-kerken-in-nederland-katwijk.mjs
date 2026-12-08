import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerken-in-nederland-katwijk';
const origin = [89107,467549];
const angle = -5.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.21;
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

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const gableNap = 12.17;
// De voormalige Eben Haëzer kreeg in 1926 twee dwarsarmen. Het oorspronkelijke
// hoofdvolume en de armen hebben kruisende schildkappen rondom de vlakke nokzone.
const nave = fromPlanes([[-7.60,.55],[2.25,.55],[2.22,16.994],[1.545,16.994],
  [1.55,21.126],[-7.13,21.131],[-7.127,16.97],[-7.60,16.97]],[
  [1.494,.007,17.675],[-1.524,-.021,9.757],[.001,1.50,6.077],
  [-.006,-1.532,39.227],[.005,.001,11.575],
]);
const eastArm = fromPlanes([[-3.13,4.66],[10.954,4.68],[10.957,16.963],[-3.15,16.961]],[
  [.004,1.52,-.224],[-.005,-1.527,32.815],[-1.513,.008,23.428],
  [.005,.001,11.575],
]);
const westArm = fromPlanes([[-13.880,1.38],[-7.10,1.43],[-7.11,16.96],[-13.881,16.967]],[
  [1.723,.005,29.461],[-1.615,-.009,-6.296],
  [-.014,-1.962,38.356],[.016,1.924,4.391],[.004,-.001,7.845],
]);

// De hoge tuitgevel van de oude oostelijke ingang komt boven het schilddak uit.
const eastFront = fromPlanes([[10.368,7.84],[11.03,7.82],[11.027,13.43],[10.360,13.39]],[
  [.0,1.626,-5.741],[.045,-1.532,28.066],
]);
const eastGableRoof = fromPlanes([[8.52,8.48],[10.742,8.45],[10.744,13.20],[8.523,13.25]],[
  [.106,1.626,-6.809],[.045,-1.532,27.923],[.004,.003,11.98],
]);
const upperEastLink = fromPlanes([[10.72,13.43],[16.594,13.46],[16.615,13.930],[10.75,13.934]],
  [[.030,.540,.730]],
);
const finial = loft([[9.86,rect(10.43,10.38,10.981,11.113)],[11.85,rect(10.58,10.39,10.982,11.08)],
  [gableNap,rect(10.67,10.484,10.978,10.91)]]);
const northPorch = fromPlanes([[-4.468,20.86],[-1.116,20.86],[-1.114,23.577],[-4.469,23.579]],[
  [-.006,-1.454,38.702],[1.444,-.085,12.998],[-1.463,.002,1.448],
]);

// Lage delen van het centrum uit 1972 en de oostelijke uitbreiding uit 2001.
const westLink = fromPlanes(rect(-16.515,-1.156,-7.10,6.331),[[.002,0,5.243]]);
const mainCentre = fromPlanes([[-7.171,-12.59],[16.419,-12.593],[16.421,-.429],[16.609,-.425],
  [16.612,13.936],[10.931,13.939],[10.933,14.01],[-7.166,14.02]],[[0,-.003,4.684]]);
const eastEntrance = fromPlanes([[15.780,1.318],[16.673,1.320],[16.674,6.325],[15.776,6.328]],[
  [0,.709,3.396],[0,-.704,8.739],[0,0,6.07],
]);
const skylight = fromPlanes([[-5.67,-13.68],[10.74,-13.68],[10.741,-8.785],[-5.668,-8.783]],
  [[.002,.002,5.71]]);
const southCentre = fromPlanes([[-14.088,-20.728],[-5.273,-20.725],[-5.268,-19.228],[9.563,-19.228],
  [9.56,-20.728],[18.058,-20.727],[18.061,-12.19],[-14.09,-12.237]],[
  [.002,1.01,25.507],[.003,-.962,-7.375],[-.979,0,22.067],
]);
const eastSouth = fromPlanes([[9.660,-17.10],[18.052,-17.097],[18.057,-.432],[16.37,-.429],[9.656,-.427]],[
  [.955,-.004,-4.578],[-.979,0,22.067],[-.009,-.905,4.196],
]);

function facadeCut(point,normal,width,sill,head,depth) {
  const shape=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const shifted=shape.map(([w,h])=>[w,h===head?h+1.16:h]);
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,shifted,.51)]);
}
function rose(point,normal,diameter,level,depth) {
  const shape=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+1.10]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.47)]);
}
const cuts = [
  roman([-2.78,23.579],[0,1],1.61,1.26,3.02,.58,.47),
  roman([-5.50,21.129],[0,1],1.19,3.76,5.82,.48,.39),
  roman([-.14,21.129],[0,1],1.16,3.75,5.81,.49,.39),
  roman([-3.95,21.129],[0,1],1.10,4.22,5.86,.47,.42),
  roman([-1.66,21.128],[0,1],1.12,4.19,5.85,.48,.42),
  roman([1.55,19.28],[1,0],1.41,4.19,5.87,.55,.39),
  roman([1.55,17.57],[1,0],1.39,4.23,5.85,.54,.39),
  rose([11.028,10.72],[1,0],1.13,9.91,.37),
  roman([10.955,6.15],[1,0],1.31,4.37,5.79,.54,.39),
  roman([10.956,15.10],[1,0],1.34,4.40,5.86,.52,.39),
  facadeCut([16.67,3.72],[1,0],2.42,1.22,3.94,.39),
  facadeCut([16.666,5.50],[1,0],.92,1.33,3.92,.22),
  facadeCut([16.668,1.91],[1,0],.91,1.34,3.90,.24),
  facadeCut([16.615,10.38],[1,0],1.07,1.87,3.45,.23),
  facadeCut([-16.516,2.38],[-1,0],1.97,1.18,3.62,.36),
];
for (const x of [-11.56,-8.52,-4.33,-.80,2.76,6.12,9.08,13.02,16.07]) {
  const y=x>-5.25&&x<9.55?-19.229:-20.727;
  cuts.push(facadeCut([x,y],[0,-1],1.43,2.03,3.84,.27));
}
for (const y of [-17.79,-13.93,-10.07,-6.21]) {
  cuts.push(facadeCut([18.056,y],[1,0],1.82,2.27,3.93,.29));
}
for (const y of [9.02,12.97]) {
  cuts.push(facadeCut([-13.881,y],[-1,0],1.46,2.80,4.41,.29));
}

const church = union([nave,eastArm,westArm,eastFront,finial,northPorch,westLink,mainCentre,eastEntrance,
  eastGableRoof,upperEastLink,skylight,southCentre,eastSouth]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Open Hofkerk (Katwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-18,4],[-18,1],[-18,-3],[-12,-5],[-10,-9],[-15,-11],[-16,-16],[-16,-21],
    [-13,-22.3],[-9,-22.2],[-5,-22.3],[-1,-21],[3,-21],[7,-21],[11,-22.4],[15,-22.4],[19.9,-21.5],
    [20,-16],[20,-11],[20,-6],[19.4,-1],[18.3,3],[18.4,6],[18.4,10],[18,15],[12.5,17.4],[8,18.3],
    [5,18.9],[3.3,22.2],[1,24.5],[-3,25.1],[-7.3,23.2],[-10,19.3],[-14,18.8],[-15.8,14],[-15.8,9]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000025'],
  description:'Open Hofkerk, voorheen Eben Haëzer, met T-vormige kerkzaal, schildkappen, tuitgevel en de aangebouwde kerkelijke zalen.',
  realWorld:{address:'Rijnstraat 18, Katwijk aan den Rijn',historicalName:'Eben Haëzer',builtYearBAG:1891,
    transeptYear:1926,churchCentreYears:[1972,2001],bagFootprintM2:1130.2,groundNapM:groundNap,
    mainRoofNapM:11.62,highestAHN5NapM:12.159,gableNapM:gableNap},
  sources:['https://openhofkerkkatwijk.nl/home/',
    'https://extra.katwijk.nl/fileadmin/user_upload/20230525_Kerkenvisie_Katwijk.pdf#page=62',
    'https://gereformeerdekerken.info/2019/02/19/uit-de-pers-40-1962-nieuws-uit-de-kerken/',
    'https://www.archimon.nl/zuidholland/katwijk.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000025',
    'https://www.ahn.nl/ahn-viewer'],
}});
