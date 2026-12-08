import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pro-rege-rotterdam';
const origin = [94758, 437965];
const angle = -34.04 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.815;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(22)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Het voormalige kerkelijk centrum heeft een schilddak met een hoge middenrisaliet.
const main = fromPlanes([[-10.989,-8.193],[-3.296,-8.128],[-3.002,-8.407],[10.849,-8.031],
  [10.809,1.392],[11.425,6.463],[11.363,9.285],[-11.003,9.248]],
  [[.003,-.748,17.381],[-.006,.746,16.907],[-.817,-.005,19.584],[.822,.006,19.897]]);
const risalite = fromPlanes([[-3.643,-8.438],[-.142,-8.403],[3.882,-8.354],[3.801,-1.689],
  [-3.534,-1.641]],[
  [-.457,-.031,15.913],[.513,-.022,16.137],
  [1.107,-.012,17.426],[-1.145,.004,17.417],
]);
const westPorch = fromPlanes([[-13.466,2.833],[-12.326,1.158],[-10.845,1.155],
  [-10.839,6.363],[-12.541,6.432],[-13.476,5.071]],[[.595,-.08,14.388]]);
const eastPorch = fromPlanes([[10.237,1.389],[14.12,1.392],[14.112,6.426],[10.324,6.482]],
  [[-.534,-.013,12.9]]);

const frontFace = (x,h) => [x,-8.507,z(h)];
const crown = [
  [-2.26,12.52],[-2.25,14.61],[-1.89,15.22],[-1.28,15.71],[-.14,16.32],
  [.97,15.91],[1.82,15.38],[2.25,14.72],[2.27,12.52],
];
const frontCrest = hull([
  ...crown.map(([x,h])=>frontFace(x,h)),
  ...crown.map(([x,h])=>[x,-7.839,z(h-(h<13 ? .72 : .04))]),
]);

function chimney(x,y,w,d,top) {
  const ring = k => rectangle(x-w*k/2,x+w*k/2,y-d*k/2,y+d*k/2);
  return loft([
    [15.32,ring(.93)],[top-.47,ring(.95)],[top-.19,ring(1.09)],[top,ring(1.06)],
  ]);
}
const chimneyWest = chimney(-2.885,-.123,.932,.889,18.22);
const chimneyEast = chimney(2.437,-.072,.956,.944,18.29);

function dormer(x,y,high) {
  const width = .91;
  const back = y+1.285;
  const front = y-.618;
  return hull([
    [x-width,front,z(high-1.68)],[x+width,front,z(high-1.68)],
    [x-width,front,z(high-.62)],[x+width,front,z(high-.62)],
    [x-.479,front,z(high)],[x+.479,front,z(high)],
    [x-width,back,z(high-.61)],[x+width,back,z(high-.61)],
    [x-.479,back,z(high+.04)],[x+.479,back,z(high+.04)],
  ]);
}
const dormers = [dormer(-6.991,-6.69,12.63),dormer(6.521,-6.675,12.67)];
const doorCanopy = hull([
  [ -1.625,-8.153,z(1.515)],[1.376,-8.151,z(1.519)],
  [ -1.625,-9.084,z(2.482)],[1.376,-9.084,z(2.486)],
  ...ring3(rectangle(-1.625,1.376,-9.083,-8.16),z(2.83)),
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=true) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.70*r,shoulder+.61*rise],[.33*r,shoulder+.90*rise],
    [0,shoulder+rise],[-.33*r,shoulder+.90*rise],[-.70*r,shoulder+.61*rise],[-r,shoulder]] :
    Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/8;
      return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
    });
  const outline=[[-r,sill],[r,sill],...curve];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.76 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.53)]);
}



function niche(point, normal, width, sill, head, depth) {
  return arch(point, normal, width, sill, head-.155, .155, depth, false);
}
const recesses = [
  arch([-.138,-8.414],[0,-1],2.08,-.24,1.65,.24,.63,false),
  arch([-.114,-8.507],[0,-1],2.43,14.56,14.73,.17,.22,false),
  niche([14.119,3.892],[1,0],1.22,-.32,2.64,.52),
  niche([-13.473,4.032],[-1,0],1.08,-.31,2.61,.48),
];
for (const x of [-8.235,-5.531,5.288,8.12]) {
  const y = x < 0 ? -8.159 : -8.088;
  recesses.push(niche([x,y],[0,-1],1.72,-.23,1.86,.42),
    niche([x,y],[0,-1],1.71,2.91,5.87,.52),
    niche([x,y],[0,-1],1.71,6.97,10.05,.51));
}
for (const x of [-1.203,-.116,1.052]) {
  recesses.push(niche([x,-8.416],[0,-1],.91,3.11,5.86,.53),
    niche([x,-8.416],[0,-1],.91,6.75,10.58,.50),
    niche([x,-8.507],[0,-1],.91,11.44,13.89,.51));
}
for (const [x,side] of [[-11.001,-1],[10.837,1]]) {
  for (const y of [-5.62,-2.14,7.752]) {
    recesses.push(niche([x,y],[side,0],1.37,2.78,5.77,.43),
      niche([x,y],[side,0],1.38,6.64,9.39,.45));
  }
}
for (const x of [-8.1,-4.06,.08,4.1,8.14]) {
  recesses.push(niche([x,9.257],[0,1],1.49,.14,2.24,.39),
    niche([x,9.257],[0,1],1.45,3.44,6.24,.44),
    niche([x,9.257],[0,1],1.46,7.24,9.61,.44));
}
for (const [x,y] of [[-6.99,-7.307],[6.522,-7.293]]) {
  recesses.push(arch([x,y],[0,-1],1.12,11.68,12.08,.24,.28,false));
}

const church = union([main,risalite,westPorch,eastPorch,frontCrest,chimneyWest,chimneyEast,
  ...dormers]).subtract(union(recesses)).add(doorCanopy).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Pro Rege (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.1,-8.67],[-16.40,-5.69],[-16.50,-2.50],[-16.52,.68],
    [-16.49,3.9],[-16.39,7.14],[-14.28,9.65],[-12.51,11.65],[-9.17,11.71],
    [-5.9,11.74],[-2.60,11.85],[.64,11.80],[3.87,11.79],[7.09,11.80],[10.38,11.78],
    [13.71,11.50],[16.18,8.51],[16.85,5.19],[16.81,1.93],[15.27,-1.12],[13.74,-4.29],
    [13.58,-7.59],[12.72,-10.51],[9.42,-10.97],[6.05,-10.99],[2.76,-10.98],
    [-.59,-11.03],[-3.92,-10.91],[-7.27,-10.98],[-10.62,-10.94],[-13.77,-11.01]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000659635'],
  description:'Voormalig kerkelijk verenigingsgebouw Pro Rege van Willem Coepijn, met hoog schilddak, brede middenrisaliet en lage zijuitbouwen aan de Oudedijk.',
  realWorld:{address:'Oudedijk 113, Rotterdam',architect:'Willem Coepijn',builtYearBAG:1923,
    openedYear:1924,municipalMonument:true,bagFootprintM2:410.1,groundNapM:groundNap,
    mainRidgeNapM:17.15,highestAHN5NapM:18.294,noLongerUsedForWorshipSince:'2023-06-18'},
  sources:['https://pkn-kralingen.nl/historie-pro-rege/',
    'https://vergetenzaken.nl/vergeten-zaken/prorege/',
    'https://www.desteronline.nl/zal-ik-voor-je-komen-spelen/',
    'https://gereformeerdekerken.info/2023/06/13/afscheid-van-pro-rege-en-elim-op-18-juni-2023/',
    'https://dagblad010.nl/Rotterdam%20%26%20Regio/pro-rege-aan-oudedijk-in-kralingen-wordt-woonzorgcentrum',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000659635',
    'https://www.ahn.nl/ahn-viewer'],
}});
