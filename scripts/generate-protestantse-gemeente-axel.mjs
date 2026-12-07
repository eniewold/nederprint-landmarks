import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-gemeente-axel';
const origin = [51652,365092];
const angle = 80.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.78;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(32)));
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

// De kruiskerk heeft twee zadeldaken met ieder een doorlopende nok.
const main = fromPlanes([[-9.65,-5.90],[19.59,-6.11],[19.60,7.44],[-9.65,7.55]],
  [[-.002,-1.407,21.60],[.002,1.411,19.423]]);
const crossing = fromPlanes([[.07,-10.77],[13.57,-10.83],[13.54,12.38],[.07,12.31]],
  [[1.413,0,10.76],[-1.427,0,30.28]]);
const olderNave = fromPlanes(rect(-18.78,-4.03,-9.41,5.75),
  [[0,1.55,16.75],[0,-1.63,19.90]]);
const naveLeanTo = fromPlanes([[-13.28,5.64],[-9.31,5.63],[-9.32,7.54],[-12.95,7.54]],
  [[0,-.66,13.50]]);
const vestry = fromPlanes(rect(19.20,-4.24,24.00,5.61),
  [[-1.37,.006,42.234],[1.292,-.008,-14.072],[.005,1.389,15.044],[.016,-1.41,16.992]]);

// De drie torengeledingen verspringen bij de dekstenen en kroonlijsten.
const towerBase = rect(-22.73,-2.20,-18.46,3.90);
const middle = rect(-22.30,-1.45,-18.65,3.20);
const belfry = rect(-21.95,-.63,-18.99,2.38);
const tower = loft([
  [groundNap+base,towerBase],[15.81,towerBase],
  [16.18,rect(-22.79,-2.30,-18.42,4.00)],
  [16.40,rect(-22.79,-2.30,-18.42,4.00)],[16.85,middle],[19.85,middle],
  [20.52,rect(-22.66,-1.84,-18.36,3.62)],
  [20.77,rect(-22.66,-1.84,-18.36,3.62)],[21.12,belfry],[26.24,belfry],
  [26.62,rect(-22.03,-.74,-18.90,2.50)],[26.93,rect(-22.03,-.74,-18.90,2.50)],
]);
const steeple = loft([
  [26.63,rect(-21.89,-.58,-19.05,2.34)],[28.60,rect(-21.48,-.10,-19.48,1.98)],
  [36.28,[[-20.45,.94]]],
]);

// Geveltjes rond de voet van de hoge koperen spits.
const gables = [
  fromPlanes(rect(-22.02,-.73,-21.03,2.48),[[0,1.019,27.50],[0,-1.045,29.24]]),
  fromPlanes(rect(-20.03,-.73,-18.92,2.48),[[0,1.019,27.50],[0,-1.045,29.24]]),
  fromPlanes(rect(-22.01,-.72,-18.91,.54),[[1.05,0,49.87],[-1.05,0,6.91]]),
  fromPlanes(rect(-22.01,1.49,-18.91,2.48),[[1.05,0,49.87],[-1.05,0,6.91]]),
].map(mesh=>mesh.trimByPlane([0,0,1],z(26.65)));

const ornaments = [];
for (const [level,anchors] of [[16.29,[[-22.33,-1.84],[-22.33,3.51],[-18.86,-1.82],[-18.86,3.50]]],
  [20.67,[[-22.10,-1.30],[-22.10,3.05],[-18.89,-1.29],[-18.89,3.05]]]]) {
  for (const [x,y] of anchors) {
    const lower = rect(x-.40,y-.39,x+.40,y+.39);
    const neck = rect(x-.31,y-.30,x+.31,y+.30);
    ornaments.push(loft([[level,lower],[level+.30,lower],[level+.52,neck],
      [level+.83,neck],[level+1.24,[[x,y]]]]));
  }
}

function buttress(x,y,nx,ny,w,d,top) {
  const section = depth => [[-w/2,-.20],[w/2,-.20],[w/2,depth],[-w/2,depth]]
    .map(([along,offset])=>[x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([[groundNap+base,section(d)],[top-d-.18,section(d)],[top,section(.05)]]);
}
const piers = [];
for (const [xs,y,ny,top] of [
  [[-9.01,-5.87,-2.86],-5.92,-1,10.27],[[16.05,18.77],-6.06,-1,10.27],
  [[-8.88,-5.75,-2.73],7.54,1,10.29],[[16.075,18.79],7.43,1,10.29],
  [[-18.33,-17.30,-13.27],-4.03,-1,8.75],[[-18.27,-17.15],5.74,1,8.64],
]) {
  for (const x of xs) piers.push(buttress(x,y,0,ny,top < 9 ? .59 : .46,.53,top));
}
for (const y of [-10.15,11.67]) {
  piers.push(buttress(.07,y,-1,0,.49,.53,10.26),buttress(13.55,y,1,0,.50,.53,10.26));
}

const cuts = [
  opening([-22.73,.85],[-1,0],2.20,4.92,7.92,8.61,.39),
  opening([-22.73,.85],[-1,0],2.13,9.20,13.66,14.57,.32),
  opening([-20.75,-2.20],[0,-1],1.90,6.24,12.74,13.66,.25),
  opening([-20.75,3.90],[0,1],1.90,6.24,12.74,13.66,.25),
];
for (const y of [-.40,.86,2.12]) {
  cuts.push(opening([-22.30,y],[-1,0],.67,16.93,19.30,19.79,.27));
}
for (const [x,y,nx,ny] of [
  [-21.95,.87,-1,0],[-18.99,.87,1,0],[-20.48,-.63,0,-1],[-20.48,2.38,0,1],
]) {
  for (const shift of [-.56,.56]) {
    cuts.push(opening([x-ny*shift,y+nx*shift],[nx,ny],.79,22.27,25.39,25.89,.32));
  }
}
for (const [y,side] of [[-10.805,-1],[12.35,1]]) {
  for (const [x,hi] of [[4.83,13.07],[6.79,14.05],[8.75,13.07]]) {
    cuts.push(opening([x,y],[0,side],1.40,6.52,hi-.76,hi,.33));
  }
  cuts.push(circularRecess([6.80,y],[0,side],.69,16.51,.29));
}
for (const x of [-7.47,-4.35,-1.41,14.72,17.33]) {
  for (const [y,side] of [[x>10?-6.08:-5.94,-1],[x>10?7.43:7.54,1]]) {
    cuts.push(opening([x,y],[0,side],1.16,6.23,9.05,9.70,.30));
  }
}
for (const x of [-16.03,-11.15]) {
  cuts.push(opening([x,-4.03],[0,-1],1.01,6.23,8.90,9.49,.28));
}
cuts.push(opening([19.60,.75],[1,0],2.29,13.48,16.30,17.27,.30));

const church = union([main,crossing,olderNave,naveLeanTo,vestry,tower,steeple,
  ...gables,...ornaments,...piers]).subtract(union(cuts)).simplify(.00010);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Protestantse Gemeente (Axel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.2,-4],[-25.7,-1],[-25.7,1.8],[-25.2,4.8],[-20.5,6.2],
    [-13.9,8.6],[-8.9,9.4],[-3.3,9.6],[-1.9,13.5],[3.1,14.4],[8.1,14.4],
    [13.1,14.3],[15.6,9.8],[20.4,8.4],[25.9,6.0],[26.3,2.9],[26.1,-.8],
    [25.8,-4.8],[19.7,-8.2],[15.2,-8.3],[13.5,-12.5],[8.0,-13.0],
    [2.4,-12.9],[-1.9,-12.0],[-3.4,-8.0],[-9.2,-8.0],[-15.1,-6.3],[-20.0,-5.0]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000002537'],
  description:'Kruiskerk uit 1923 met ouder schipdeel, consistorie en de ranke laatnegentiende-eeuwse toren aan de Koestraat.',
  realWorld:{address:'Koestraat 2, Axel',towerBuiltYear:1865,crossChurchBuiltYear:1923,
    groundNapM:groundNap,naveRidgeNapM:20.50,spireApexNapM:36.28,highestAHN5NapM:36.61},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=99',
    'https://protestantsekerk.nl/kerkzoeker/protestantse-gemeente-axel/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Axel)',
    'https://kerkdienstgemist.nl/stations/2454-Protestantse-Gemeente-Axel',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000002537',
    'https://www.ahn.nl/ahn-viewer'],
}});
