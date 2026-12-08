import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-alblasserdam';
const origin = [104630,430652];
const angle = 70.96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.70;
const base = -1.84;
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

function roundRecess([x,y],normal,width,level,depth) {
  const ring=Array.from({length:20},(_,i) => {
    const a=i*Math.PI/10;
    return [.5*width*Math.cos(a),level+.5*width*Math.sin(a)];
  });
  const shifted=ring.map(([w,h])=>[w,h+1.30*Math.max(0,h-level)]);
  return hull([...reliefProfile([x,y],normal,ring,-depth),
    ...reliefProfile([x,y],normal,shifted,.40)]);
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



const spireNap = 51.24;
// Het samengestelde schilddak heeft vier korte, deels doorlopende nokken.
const nave = fromPlanes(rect(-16.29,-9.45,16.64,7.63),[
  [.009,-.976,24.181],[.010,.974,26.004],[.964,-.006,32.272],
]);
const transeptEast = fromPlanes(rect(-8.23,-16.99,8.89,-.53),[
  [.982,-.020,24.557],[-.960,-.010,25.388],[.002,1.024,34.215],
]);
const transeptWest = fromPlanes(rect(-8.35,-1.13,8.79,15.24),[
  [.987,.018,24.643],[-.944,-.013,25.387],[.011,-1.038,32.309],
]);

const towerX = 16.40;
const towerY = -.86;
const square = (hx,hy) => rect(towerX-hx,towerY-hy,towerX+hx,towerY+hy);
function octagon(radius, shift = 0) {
  const corner = radius*(Math.sqrt(2)-1);
  return [[towerX+shift-radius,towerY-corner],[towerX+shift-corner,towerY-radius],
    [towerX+shift+corner,towerY-radius],[towerX+shift+radius,towerY-corner],
    [towerX+shift+radius,towerY+corner],[towerX+shift+corner,towerY+radius],
    [towerX+shift-corner,towerY+radius],[towerX+shift-radius,towerY+corner]];
}

// De vierkante klokkentoren gaat achter een stevige borstwering over in een achtkant.
const tower = prism([[13.09,-4.13],[19.69,-4.10],[19.72,2.38],[13.07,2.42]],base,z(35.55));
const crown = loft([
  [34.88,square(3.21,3.18)],[35.42,square(3.61,3.55)],
  [36.36,square(3.61,3.55)],[36.56,square(3.53,3.46)],
]);
const drum = prism(octagon(2.40),z(36.22),z(41.45));
const drumCornice = loft([
  [40.44,octagon(2.31,.04)],[40.97,octagon(2.73,.04)],
  [41.38,octagon(2.73,.04)],[41.54,octagon(2.60,.04)],
]);
const spire = loft([
  [41.26,octagon(2.54)],[42.30,octagon(2.18)],
  [50.04,octagon(.46)],[spireNap,[[towerX,towerY]]],
]);

const cornerPiers = [];
function stonePier([x,y], [nx,ny], width, projection, top) {
  const offset = (along,depth) => [x+nx*depth-ny*along,y+ny*depth+nx*along];
  const outline = [offset(-width/2,-.54),offset(width/2,-.54),
    offset(width/2,projection),offset(-width/2,projection)];
  return prism(outline,base,z(top));
}
for (const y of [-8.98,7.17]) {
  cornerPiers.push(stonePier([16.64,y],[1,0],.93,.32,16.40));
  cornerPiers.push(stonePier([-16.29,y],[-1,0],.94,.34,16.10));
}
for (const y of [-3.47,1.77]) {
  cornerPiers.push(stonePier([19.71,y],[1,0],1.02,.37,28.90));
}
for (const x of [-7.72,8.29]) {
  cornerPiers.push(stonePier([x,-16.99],[0,-1],.96,.28,16.48));
  cornerPiers.push(stonePier([x,15.24],[0,1],.96,.28,16.06));
}
for (const y of [-3.20,1.47]) {
  cornerPiers.push(stonePier([-16.29,y],[-1,0],.99,.28,15.86));
}

const steps = prism(rect(19.49,-2.36,20.80,.61),base,z(4.49));

// De vensternissen hebben oplopende neggen om hun bovenkant steunvrij te houden.
const cuts = [
  opening([19.71,-.86],[1,0],2.42,3.98,7.48,8.85,.61),
  opening([19.71,-.86],[1,0],2.37,11.38,15.65,17.38,.54),
  roundRecess([16.64,-6.82],[1,0],1.71,12.58,.42),
  roundRecess([16.64,5.08],[1,0],1.71,12.58,.42),
  opening([-16.29,-.86],[-1,0],2.14,9.40,13.43,14.61,.51),
  opening([-16.29,-6.58],[-1,0],1.52,5.72,9.32,10.48,.42),
  opening([-16.29,4.84],[-1,0],1.52,5.72,9.32,10.48,.42),
];
for (const x of [-4.24,-.05,4.12]) {
  cuts.push(opening([x,-16.99],[0,-1],2.11,7.44,13.02,14.64,.52));
  cuts.push(opening([x,15.24],[0,1],2.11,7.44,12.94,14.47,.52));
}
for (const side of [-1,1]) {
  const y = side<0?-16.99:15.24;
  const naveWall = side<0?-9.44:7.64;
  for (const x of [-6.64,6.72]) {
    cuts.push(opening([x,y],[0,side],1.03,5.83,8.47,9.27,.41));
  }
  for (const x of [-12.18,12.32]) {
    cuts.push(roundRecess([x,naveWall],[0,side],1.55,11.48,.43));
  }
}

for (const [x,y,nx,ny] of [
  [19.71,towerY,1,0],[13.08,towerY,-1,0],
  [towerX,-4.12,0,-1],[towerX,2.40,0,1],
]) {
  for (const offset of [-1.77,0,1.77]) {
    cuts.push(roman([x-ny*offset,y+nx*offset],[nx,ny],1.19,29.03,30.50,.65,.56));
  }
  cuts.push(roundRecess([towerX+nx*2.40,towerY+ny*2.40],[nx,ny],1.27,38.93,.38));
}

const church = union([nave,transeptEast,transeptWest,tower,crown,drum,drumCornice,spire,
  steps,...cornerPiers]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Grote Kerk (Alblasserdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-8.12],[-17.63,-5.62],[-17.63,-3.12],[-17.63,-.62],
    [-17.63,1.88],[-17.63,4.38],[-17.63,6.88],[-15.46,9.02],[-12.96,9.02],
    [-10.46,9.02],[-7.04,16.37],[-4.54,16.37],[-2.04,16.37],[.46,16.37],
    [2.96,16.37],[5.46,16.37],[7.96,16.37],[10.61,9.01],[13.11,9.01],
    [15.61,9.01],[18.00,6.18],[18.00,3.68],[20.95,1.13],[21.21,-1.37],[20.97,-3.87]],
  replacesBuildings:['NL.IMBAG.Pand.0482100001243682'],
  description:'Neogotische kruiskerk aan het Cortgene met samengestelde schildkappen, een vierkante klokkentoren en een achtkantige spits.',
  realWorld:{address:'Cortgene 8, Alblasserdam',builtYearBAG:1898,construction:'1898–1899',
    rijksmonument:516070,bagFootprintM2:842.1,groundNapM:groundNap,naveRidgeNapM:25.21,
    highestAHN5NapM:50.881,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/node/753672',
    'https://grote-kerk-alblasserdam.protestantsekerk.net/geschiedenis/',
    'https://grote-kerk-alblasserdam.protestantsekerk.net/',
    'https://commons.wikimedia.org/wiki/Category:Grote_Kerk_(Alblasserdam)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0482100001243682',
    'https://www.ahn.nl/ahn-viewer'],
}});
