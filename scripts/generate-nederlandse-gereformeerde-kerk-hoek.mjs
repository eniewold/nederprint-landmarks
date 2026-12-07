import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-gereformeerde-kerk-hoek';
const origin = [42943,370166];
const angle = -70.12 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.41;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(20)));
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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

function circularRecess(point,normal,r,centre,depth) {
  const outline = Array.from({length:12},(_,i) => {
    const angle = 2*Math.PI*i/12;
    return [r*Math.cos(angle),centre+r*Math.sin(angle)];
  });
  const lifted = outline.map(([w,h]) => [w,h + (h>centre+.25*r?depth+.38:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.24)]);
}

// De straatgevel is licht scheef en de entreezijde van het schip is smaller.
const frontX = y => -12.45 - .019*y;
const frontNormal = [-.99982,-.019];
const frontFace = (y,offset = 0) => [frontX(y)+offset,y];
const nave = fromPlanes([frontFace(-4.42),[5.115,-4.35],[5.165,5.87],frontFace(5.87)],
  [[.003,1.076,12.05],[-.003,-1.082,13.55]]);
const meetingRoom = fromPlanes([[.36,-9.86],[10.71,-9.79],[10.73,5.86],[.36,5.90]],
  [[-.001,.001,6.932],[-.988,.011,15.537],[.010,.998,14.543],
    [-.008,-.966,10.522],[.997,-.011,4.326]]);

// De trapgevel is een enkele gemetselde schijf. De stenen treden zijn
// deel van het silhouet en de zijvleugels sluiten schuin aan op de kap.
const gableProfile = [
  [-4.47,groundNap+base],[5.92,groundNap+base],[5.92,7.23],[2.46,10.94],
  [2.46,11.38],[2.05,11.38],[2.05,12.15],[1.60,12.15],[1.60,12.84],
  [1.13,12.84],[1.13,13.47],[.70,13.47],[.70,14.02],
  [-.03,14.02],[-.03,13.47],[-.47,13.47],[-.47,12.84],
  [-.90,12.84],[-.90,12.15],[-1.33,12.15],[-1.33,11.38],
  [-1.76,11.38],[-1.76,10.94],[-4.47,7.78],
];
const gable = prism(gableProfile.map(([w,h])=>[w,z(h)]),-.11,.61)
  .transform([-.019,1,0,0, 0,0,1,0, 1,0,0,0, -12.45,0,0,1]);

function facadePier(y,half,top) {
  const section = (offset,width)=>[
    frontFace(y-width,offset),frontFace(y-width,.37),
    frontFace(y+width,.37),frontFace(y+width,offset),
  ];
  return loft([[groundNap+base,section(-.22,half)],[top-.34,section(-.22,half)],
    [top-.14,section(-.31,half+.08)],[top,section(-.31,half+.08)]]);
}
const frontPiers = [
  facadePier(-4.37,.27,7.74),facadePier(5.78,.30,7.39),
  facadePier(-1.43,.30,11.50),facadePier(2.13,.30,11.50),
];

function wallPier(x,y,side) {
  const a = rect(x-.277,y-.16,x+.277,y+.16);
  const b = rect(x-.279,y-.21,x+.279,y+.21);
  const c = rect(x-.277,y-.15*side-.16,x+.277,y-.15*side+.16);
  return loft([[groundNap+base,a],[6.79,a],[7.02,b],[7.21,c]]);
}
const sidePiers = [
  ...[-9.09,-5.71,-2.29,1.08,4.54].map((x,i)=>wallPier(x,5.90-.012*i,1)),
  ...[-8.89,-5.49,-2.08].map((x,i)=>wallPier(x,-4.46+.012*i,-1)),
];

const cuts = [
  opening(frontFace(.345,-.11),frontNormal,3.04,1.47,10.05,11.44,.17),
  opening(frontFace(.345,-.11),frontNormal,1.52,1.54,4.05,4.77,.43),
  opening(frontFace(.345,-.11),frontNormal,1.53,5.29,8.35,9.25,.42),
  circularRecess(frontFace(.345,-.11),frontNormal,.59,10.39,.40),
  opening(frontFace(-2.87,-.11),frontNormal,1.12,3.02,5.83,6.50,.40),
  opening(frontFace(3.65,-.11),frontNormal,1.12,3.00,5.65,6.32,.40),
];
for (const x of [-7.40,-4.00,-.59,2.77]) {
  cuts.push(opening([x,5.867],[0,1],1.28,3.10,5.42,6.23,.37));
}
for (const x of [-7.18,-3.79,-.56]) {
  cuts.push(opening([x,-4.405],[0,-1],1.20,3.14,5.49,6.29,.34));
}
// De noordkop van de aanbouw en de straatzijde hebben lage rechthoekige ramen.
for (const y of [-8.52,-6.69]) {
  cuts.push(opening([.36,y],[-1,0],.90,2.34,3.69,3.83,.26));
}
for (const x of [6.8,9.16]) {
  cuts.push(opening([x,5.87],[0,1],1.27,2.38,3.71,3.86,.31));
}

const church = union([nave,meetingRoom,gable,...frontPiers,...sidePiers])
  .subtract(union(cuts)).simplify(.00010);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlandse Gereformeerde Kerk (Hoek)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.3,-4.5],[-14.6,-2.2],[-14.6,0],[-14.6,2.6],[-14.3,5.7],
    [-11.9,7.38],[-8.5,7.59],[-5.0,7.64],[-1.3,7.75],[2.2,7.85],[5.55,7.85],[8.65,7.87],
    [11.7,7.82],[12.15,-3.25],[12.4,-5.30],[12.4,-7.90],[12.35,-10.65],[8.75,-11.60],
    [5.0,-11.68],[1.35,-11.67],[-.55,-10.91],[-1.0,-6.66],[-4.68,-5.31],[-8.89,-5.23],[-12.02,-5.84]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000030714'],
  description:'Zaalkerk uit 1903 aan Tramstraat 1 met een getrapte entreegevel, rondboognissen en de lagere vergaderzaal uit de jaren zeventig.',
  realWorld:{address:'Tramstraat 1, Hoek',builtYear:1903,municipalMonument:true,
    meetingRoomPeriod:'jaren 1970',groundNapM:groundNap,naveRidgeNapM:12.80,gableTopNapM:14.02},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=83',
    'https://www.ngkhoek.nl/algemeen/historie',
    'https://commons.wikimedia.org/wiki/File:Hoek_-_Gereformeerde_Kerken_Vrijgemaakt_1.jpg',
    'https://nos.nl/artikel/2011724-je-bent-een-stukje-van-jezelf-kwijt',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000030714',
    'https://www.ahn.nl/ahn-viewer'],
}});
