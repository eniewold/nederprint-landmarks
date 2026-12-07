import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-gemeente-sint-annaland';
const origin = [65974,402024];
const angle = 69.85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.29;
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

// De hoge langskap en beide dwarskapdelen snijden elkaar in het kruis.
const nave = fromPlanes([[-5.25,-5.51],[-2.2,-5.51],[-2.2,-5.53],[19.14,-5.53],
  [19.14,-3.04],[19.12,6.31],[19.12,8.85],[-4.82,8.85],[-5.25,8.98]],
  [[-.002,1.003,15.49],[-.004,-.997,18.857]]);
const westTransept = fromPlanes([[-1.52,1.67],[11.28,1.67],[11.26,8.9],[11.14,16.52],
  [7.19,16.52],[7.18,17.72],[2.54,17.72],[2.54,16.52],[-1.41,16.52]],
  [[.996,.016,11.219],[-.989,.010,21.115]]);
const eastTransept = fromPlanes([[-1.35,-13.18],[2.61,-13.18],[2.61,-14.38],[7.24,-14.38],
  [7.24,-13.18],[11.18,-13.18],[11.27,-5.45],[11.29,1.68],[-1.53,1.68],[-1.48,-5.52]],
  [[1.009,-.016,11.206],[-.990,-.002,21.171]]);

// De brede dwarskap van Het Trefpunt sluit via een lagere langskap aan.
const hall = fromPlanes([[-21.79,-5.56],[-14.16,-5.55],[-14.16,-6.22],[-10.61,-6.22],
  [-10.57,6.40],[-10.85,9.81],[-14.15,9.82],[-14.16,9.16],[-21.79,9.18]],
  [[.999,.005,27.593],[-.989,0,-6.122]]);
const link = fromPlanes(rect(-16.46,-3.07,-5.05,6.77),
  [[.008,.954,8.503],[-.004,-.974,11.903]]);
const hallEntrance = fromPlanes(rect(-10.85,6.10,-4.88,11.14),[[0,-.011,4.503]]);
const front = fromPlanes(rect(18.9,-3.04,22.01,5.51),
  [[-.03,1.342,11.418],[-1.112,.022,32.357],[0,-1.34,15.75]]);

function sidePier(x,y,dx,dy,height) {
  function outline(depth) {
    return rect(x-.40-Math.max(-dx*depth,0),y-.40-Math.max(-dy*depth,0),
      x+.40+Math.max(dx*depth,0),y+.40+Math.max(dy*depth,0));
  }
  return loft([[groundNap+base,outline(.12)],[height-.48,outline(.12)],[height,outline(0)]]);
}
const piers = [];
for (const x of [14.89,18.91]) {
  piers.push(sidePier(x,8.70,0,1,9.59),sidePier(x,-5.36,0,-1,9.61));
}
for (const x of [-1.17,10.92]) piers.push(sidePier(x,16.39,0,1,9.63));
for (const x of [-1.14,10.96]) piers.push(sidePier(x,-13.04,0,-1,9.63));

// Vierkante bakstenen toren met lijsten, houten lantaarn en ingezwenkte spits.
const tx = 20.48;
const ty = 1.68;
const square = (w,dx=0,dy=0) => rect(tx+dx-w/2,ty+dy-w/2,tx+dx+w/2,ty+dy+w/2);
const brick = rect(18.93,-.12,22.10,3.54);
const tower = loft([
  [groundNap+base,brick],[17.71,brick],[18.10,square(3.88)],[18.28,square(3.88)],
  [18.78,square(3.16)],[21.21,square(3.16)],[21.47,square(3.64)],[21.62,square(3.64)]
]);
const needle = loft([[21.50,square(3.55)],[22.08,square(2.84)],[22.74,square(2.44)],
  [26.42,[[20.55,1.68]]]]);
const cornerPiers = [sidePier(21.91,.37,1,0,10.00),sidePier(21.92,2.96,1,0,10.00)];
const entry = loft([
  [groundNap+base,rect(21.18,.29,22.63,3.04)],[4.52,rect(21.18,.29,22.63,3.04)],
  [4.72,rect(21.13,.14,22.75,3.19)],[6.79,[[21.04,1.67],[22.70,1.67]]],
]);
const sideEntry = loft([
  [groundNap+base,rect(2.68,-14.38,7.19,-13.08)],[4.29,rect(2.68,-14.38,7.19,-13.08)],
  [6.63,[[4.94,-14.34],[4.94,-12.93]]],
]);

// De wijzerplaat blijft als ronde verdieping in het metselwerk leesbaar.
const clock = Array.from({length:16},(_,i) => {
  const a = i * Math.PI / 8;
  return [.65 * Math.cos(a),16.58 + .65 * Math.sin(a)];
});
const clocks = [[[22.10,1.66],[1,0]],[[20.49,3.54],[0,1]],[[20.49,-.12],[0,-1]]]
  .map(([point,normal]) => hull([
    ...reliefProfile(point,normal,clock,-.23),
    ...reliefProfile(point,normal,clock.map(([w,h]) => [w,h + Math.max(0,h-16.58)*1.61]),.29),
  ]));
const cuts = [
  ...clocks,
  opening([22.63,1.67],[1,0],1.27,1.99,3.62,4.72,.46),
  opening([4.94,-14.38],[0,-1],1.36,1.94,3.12,4.61,.42),
  opening([4.94,17.72],[0,1],1.51,1.96,3.37,4.68,.46),
];
for (const [x,y,nx,ny] of [
  [tx+1.58,ty,1,0],[tx-1.58,ty,-1,0],[tx,ty+1.58,0,1],[tx,ty-1.58,0,-1],
]) {
  for (const shift of [-.65,.65]) {
    cuts.push(opening([x-ny*shift,y+nx*shift],[nx,ny],.91,19.10,20.27,20.77,.38));
  }
}
cuts.push(opening([22.10,1.68],[1,0],.48,7.15,9.36,9.81,.31));
cuts.push(opening([22.10,1.68],[1,0],.53,12.05,14.67,15.10,.27));
for (const [y,d] of [[17.72,1],[-14.38,-1]]) {
  for (const [x,height] of [[1.46,8.90],[3.48,10.13],[4.94,11.72],[6.38,10.13],[8.46,8.90]]) {
    const insetY = x<2.54 || x>7.19 ? (d>0 ? 16.52 : -13.18) : y;
    cuts.push(opening([x,insetY],[0,d],.75,7.17,height-.50,height,.33));
  }
}
for (const [[x,y],nx,ny] of [
  [[14.99,8.85],0,1],[[17.52,8.85],0,1],[[14.97,-5.53],0,-1],[[17.53,-5.53],0,-1],
  [[-1.45,11.92],-1,0],[[-1.43,14.40],-1,0],[[11.20,11.92],1,0],[[11.17,14.40],1,0],
  [[-1.38,-9.20],-1,0],[[-1.36,-11.52],-1,0],[[11.23,-9.20],1,0],[[11.20,-11.52],1,0],
]) {
  cuts.push(opening([x,y],[nx,ny],.84,4.51,7.18,7.94,.37));
}
for (const y of [-3.61,-.94,1.79,4.57,7.30]) {
  cuts.push(opening([-21.79,y],[-1,0],1.43,2.36,4.30,4.62,.31));
}

const church = union([nave,westTransept,eastTransept,hall,link,hallEntrance,front,
  ...piers,tower,needle,...cornerPiers,entry,sideEntry]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Gemeente Sint Annaland (Sint-Annaland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24,-5.8],[-24,-.7],[-24.2,4.2],[-23.8,9.8],[-18.6,11.4],
    [-13.4,12.7],[-9.2,12.7],[-5.6,12.9],[-3.4,16.9],[.1,19.3],[5.3,20.1],[9.1,19.1],
    [13.2,16.6],[14,12.7],[18.2,11.1],[21.9,8.6],[24.6,5.8],[25.7,1.73],
    [24.9,-2.36],[21.8,-6.52],[17.8,-8.02],[13.2,-10.0],[12.9,-14.1],
    [8.9,-15.58],[4.9,-16.63],[1.0,-15.6],[-3.0,-13.9],[-4.2,-9.0],
    [-8.32,-5.23],[-12.1,-8.42],[-17,-7.3],[-21.2,-7.81]],
  replacesBuildings:['NL.IMBAG.Pand.0716100000070750'],
  description:'Neoromaanse kruiskerk uit 1899–1900 met bakstenen geveltoren, houten lantaarn, steile leien spits en lager kerkelijk centrum Het Trefpunt.',
  realWorld:{address:'Ring 1, Sint-Annaland',builtPeriod:'1899–1900',builtYearBAG:1899,
    architect:'Cornelis Bruijnzeel',postwarExtensionArchitect:'H. Kooij',groundNapM:groundNap,naveRidgeNapM:17.2,spireApexNapM:26.42,highestAHN5NapM:26.886},
  sources:['https://www.erfgoedzeeland.nl/media/3xnnaw2g/kerkenvisie-tholen-aangepast-20042023.pdf#page=68',
    'https://www.kerk-en-orgel.nl/record.php?action=display&id=6736&item=433&page_num=22&province=zld',
    'https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01.pdf#page=418',
    'https://reliwiki.nl/index.php/Sint_Annaland,_Ring_1_-_Hervormde_Kerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000070750',
    'https://www.ahn.nl/ahn-viewer'],
}});
