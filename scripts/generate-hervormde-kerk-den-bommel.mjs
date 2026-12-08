import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-den-bommel';
const origin = [78604,414717];
const angle = 1.70 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .45;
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




const spireNap = 25.56;
// De zaal ligt onder een doorgaande hoge kap met aan beide zijden een driezijdige sluiting.
const hall = fromPlanes([[-12.08,-1.55],[-11.83,-2.61],[-8.75,-5.30],[-4.67,-5.26],
  [-3.84,-5.22],[4.29,-5.22],[7.09,-2.42],[7.98,-1.58],[7.96,2.95],
  [7.03,3.51],[4.31,6.21],[3.42,6.35],[-8.77,6.35],[-11.93,3.10],[-12.11,2.45]],[
  [-.003,1.317,13.376],[.008,-1.276,14.929],[.918,-.883,19.987],
  [.888,.903,18.774],[1.263,.033,21.528],[-1.294,-.035,16.28],
  [-.963,.912,15.138],[-.881,-.919,16.137],
]);

// Het westportaal staat voor de zaal; een korte verbinding en consistorie sluiten de oostzijde af.
const westPorch = fromPlanes([[-15.17,-1.04],[-11.96,-1.01],[-12.02,1.87],[-15.16,1.90]],
  [[-.068,1.398,3.546],[.006,-1.465,6.288]]);
const entryFronton = loft([
  [base+groundNap,rect(-15.27,-1.02,-15.04,1.89)],
  [3.44,rect(-15.27,-1.02,-14.99,1.89)],
  [3.81,rect(-15.27,-.88,-14.99,1.73)],
  [4.33,rect(-15.27,-.52,-14.99,1.37)],
  [4.63,rect(-15.27,-.35,-14.99,1.20)],
  [5.06,rect(-15.27,-.15,-14.88,1.02)],
  [5.25,rect(-15.26,.04,-14.84,.85)],
]);
const eastLink = fromPlanes([ [7.77,-1.35],[11.28,-1.30],[11.29,2.86],[7.75,2.82]],
  [[-.021,1.405,4.776],[.014,-1.381,7.143]]);
const eastRoom = fromPlanes([[11.09,-2.38],[16.06,-2.38],[16.05,3.78],[11.10,3.74]],
  [[1.324,-.007,-10.588],[-1.338,.007,25.884],[-.020,1.511,7.951],[-.018,-1.51,10.862]]);

function buttress([x,y],[nx,ny],w,projection,top) {
  const profile = (width,d) => [[-width/2,-.44],[width/2,-.44],[width/2,d],[-width/2,d]]
    .map(([along,reach]) => [x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,profile(w,projection)],[top-1.42,profile(w,projection)],
    [top-.62,profile(w*.95,projection*.62)],[top,profile(w*.87,.15)]]);
}
const piers=[
  ...[-8.41,-4.28,-.16,3.90].map(x=>buttress([x,6.35],[0,1],.91,.63,5.86)),
  ...[-8.39,-4.27,-.17,3.91].map(x=>buttress([x,-5.26],[0,-1],.91,.73,5.37)),
  buttress([-11.85,2.99],[-.808,.589],.94,.76,5.47),
  buttress([-11.82,-2.37],[-.767,-.641],.93,.79,5.38),
  buttress([7.24,3.25],[.719,.695],.95,.72,5.70),
  buttress([7.19,-2.24],[.742,-.671],.96,.68,5.48),
];

const towerX = -2.29;
const towerY = .57;
function octagon(radius, shift = 0) {
  const corner = radius*(Math.sqrt(2)-1);
  const x = towerX+shift;
  return [[x-radius,towerY-corner],[x-corner,towerY-radius],
    [x+corner,towerY-radius],[x+radius,towerY-corner],
    [x+radius,towerY+corner],[x+corner,towerY+radius],
    [x-corner,towerY+radius],[x-radius,towerY+corner]];
}
// De open klokkenstoel is op printschaal als slank gesloten achtkant met diepe nissen uitgevoerd.
const towerFoot = loft([[11.88,octagon(1.38)],[14.58,octagon(1.34)],
  [15.07,octagon(1.38)]]);
const belfry = loft([[14.81,octagon(1.26)],[15.18,octagon(1.32)],
  [16.80,octagon(1.32)]]);
const cornice = loft([[16.48,octagon(1.26,.022)],[16.81,octagon(1.52,.022)],
  [16.97,octagon(1.52,.022)],[17.12,octagon(1.38,.022)]]);
const spire = loft([[16.93,octagon(1.34)],[17.71,octagon(.89)],
  [20.82,octagon(.42)],[24.78,octagon(.14)],[spireNap,[[-2.25,.56]]]]);

const cuts = [
  roman([-15.27,.39],[-1,0],1.58,.51,2.64,.52,.45),
  opening([-10.16,4.89],[-.704,.710],1.74,2.43,4.14,5.05,.47),
  opening([-10.06,-4.12],[-.680,-.733],1.77,2.30,4.03,4.98,.44),
  opening([5.64,4.82],[.693,.721],1.75,2.41,4.15,5.06,.47),
  opening([5.63,-3.84],[.716,-.698],1.76,2.31,4.04,4.91,.41),
  roman([16.06,.58],[1,0],1.32,1.22,3.55,.09,.30),
  roman([13.25,3.74],[0,1],1.11,1.49,3.41,.10,.27),
  roman([13.22,-2.38],[0,-1],1.11,1.49,3.41,.10,.27),
  roman([9.64,-1.31],[0,-1],1.25,1.01,2.72,.10,.28),
];
for (const x of [-6.31,-2.15,1.90]) {
  cuts.push(opening([x,6.35],[0,1],1.83,2.46,4.38,5.19,.47));
  cuts.push(opening([x,-5.25],[0,-1],1.84,2.34,4.22,5.06,.45));
}
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const normal=[Math.cos(a),Math.sin(a)];
  const p = [towerX+1.32*normal[0],towerY+1.32*normal[1]];
  cuts.push(roman(p,normal,.76,15.16,15.92,.34,.30));
}
const clockPoint=[towerX,-.773];
const dial = Array.from({length:16},(_,i) => {
  const a=i*Math.PI/8;
  return [.48*Math.cos(a),14.03+.48*Math.sin(a)];
});
const rim = dial.map(([x,h]) => [.83*x,14.18+.83*(h-14.03)]);
const clock = hull([...reliefProfile(clockPoint,[0,-1],dial,-.105),
  ...reliefProfile(clockPoint,[0,-1],rim,.078)]);

const church = union([hall,westPorch,entryFronton,eastLink,eastRoom,towerFoot,belfry,cornice,
  spire,clock,...piers]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Den Bommel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-3.8],[-17,-1.3],[-17,1.2],[-17,3.7],[-14,5.6],[-11.5,7.1],
    [-9,8.4],[-6.5,8.4],[-4,8.4],[-1.5,8.4],[1,8.4],[3.5,8.4],[6,7.1],[8.5,5.8],
    [11,5.4],[13.5,5.4],[16,5.4],[17.7,2.9],[17.7,.4],[17.7,-2.1],
    [13.5,-4],[11,-4],[8.5,-5.2],[6,-7.2],[3.5,-7.8],[1,-7.8],[-1.5,-7.8],[-4,-7.8],
    [-6.5,-7.8],[-9,-7.8],[-11.5,-6.5],[-14,-4.5]],
  replacesBuildings:['NL.IMBAG.Pand.0580100000240364'],
  description:'Zeventiende-eeuwse zaalkerk, aan beide einden driezijdig gesloten, met slanke houten dakruiter en Lodewijk XV-portaal.',
  realWorld:{address:'Voorstraat 25, Den Bommel',builtYearBAG:1647,construction:'1646–1647',
    monumentNumber:31706,portalYear:1779,bagFootprintM2:266.6,groundNapM:groundNap,naveRidgeNapM:14.22,
    highestAHN5NapM:27.186,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/31706',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0031.php',
    'https://www.digibron.nl/viewer/collectie/Digibron/id/Eilanden-Nieuws_19850910_005_ART_S003_CID001',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Den_Bommel)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000240364',
    'https://www.ahn.nl/ahn-viewer'],
}});
