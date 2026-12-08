import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gooiland-hilversum';
const origin = [140671,470427];
const angle = -13.83*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.70;
const base = -1.92;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const streetArc = [[29.9475,17.431],[24.5459,20.9241],[21.1634,23.1264],
  [18.2663,24.8756],[15.6325,26.3374],[12.9303,27.6711],[10.168,28.8726],
  [7.3509,29.9412],[4.4863,30.8724],[1.5796,31.6646],[-1.1364,32.3646],
  [-3.8826,32.9316],[-6.653,33.3629],[-9.4416,33.6589],[-12.2421,33.8191],
  [-14.1115,33.8491],[-25.5069,33.8326]];
const outline = [
  [-25.5069,33.8326],[-25.5069,21.5629],[-26.7271,21.5622],[-26.727,2.5274],
  [-25.5075,2.5269],[-25.5075,-3.6728],[-23.2068,-3.6729],[-23.2064,-16.6387],
  [-27.1515,-16.7489],[-26.533,-36.0239],[-21.2125,-35.8284],[-10.1416,-35.4933],
  [6.1572,-34.9339],[6.9458,-34.5647],[17.0123,-34.2956],[17.0501,-35.725],
  [18.3206,-36.1754],[19.0804,-35.5136],[19.1856,-34.5268],[18.7291,-33.7895],
  [17.629,-33.4919],[17.6759,-32.7285],[18.2332,-30.6624],[19.0552,-29.1614],
  [20.1206,-27.6407],[21.0459,-26.9649],[21.7899,-25.9125],[22.1677,-26.1923],
  [22.6142,-26.3409],[23.0837,-26.3448],[23.5317,-26.2026],[23.9441,-25.8992],
  [24.8875,-24.2509],[26.0106,-22.3122],[27.0595,-20.6658],[29.1869,-17.6652],
  [26.9357,-15.8333],[28.224,-14.0383],[26.7429,-11.8664],[32.7333,-4.5276],
  [35.2565,-1.5203],[23.5893,8.3942],[22.3637,10.5198],[24.1167,11.5817],
  [25.4201,12.4154],[26.6399,13.3676],[27.7659,14.4285],[28.7888,15.5907],
  [29.9475,17.431],...streetArc.slice(1,-1),
];
const envelope=prism(outline,base,z(30));

function level(plan,nap) {
  return prism(plan,base,z(nap)).intersect(envelope);
}
function face(plan,a,b,c) {
  const n=Math.hypot(a,b,1);
  return level(plan,29).trimByPlane([a/n,b/n,-1/n],-z(c)/n);
}
const section=(plan,nap)=>ring3(plan,z(nap));

// Het lage café-restaurant en dakterras volgen de buitenbocht aan de Emmastraat.
const terrace = face([[-18.02,12.01],[-9.17,11.0],[2.25,10.91],[13.88,27.46],
  [17.90,30.82],[-18.21,39.16]],-.002,.001,10.904);
const lobby = face([[-23.39,-16.83],[-3.97,-16.69],[7.08,-18.54],[11.28,-17.01],
  [23.96,-26.56],[29.32,-17.63],[26.78,-15.80],[26.67,-11.79],[35.42,-1.44],
  [22.24,10.57],[18.02,8.88],[12.39,4.90],[2.83,-5.58],[-23.58,-4.35]],
  -.005,.002,10.636);
const terraceSteps = [
  level([[-11.26,30.35],[-6.31,29.64],[-.22,29.71],[2.80,31.30],[-5.66,33.31],
    [-12.58,33.91]],11.202),
  level([[-12.66,25.64],[-6.58,24.25],[-3.23,27.27],[-7.13,29.69],[-12.78,29.79]],11.18),
];
const northHotel = face([[-25.64,34.01],[-17.42,34.01],[-16.57,19.37],[-17.30,15.51],
  [-16.18,13.02],[-15.72,10.85],[-17.31,-3.92],[-23.13,-3.00],[-23.11,-4.51],
  [-25.65,-4.19],[-26.88,2.04],[-26.90,21.63],[-25.64,21.65]],
  0,-.001,19.668);
const gallery = face([[-17.51,-4.02],[-9.73,-3.86],[-5.54,-5.68],[-2.81,-6.12],
  [1.71,-8.51],[6.16,-1.17],[7.48,.46],[8.49,2.51],[14.93,11.79],[11.27,13.67],
  [7.88,13.41],[2.42,9.94],[-6.11,11.41],[-14.40,13.25],[-16.49,13.08]],
  0,-.001,19.668);
const eastHotel = face([[2.31,9.90],[11.23,12.28],[14.81,11.77],[19.37,8.82],
  [20.67,9.17],[22.35,10.46],[29.22,16.04],[30.08,17.49],
  ...streetArc.slice(1,5),[13.99,27.15]],0,-.001,19.663);
const innerBalcony = level([[-17.60,34.12],[-16.113,33.79],[-16.03,26.35],[-15.75,24.71],
  [-16.28,19.46],[-15.91,15.27],[-13.20,13.94],[-11.97,13.30],[-9.16,12.02],
  [2.28,9.86],[14.06,27.29],[12.31,28.07],[1.80,11.53],[-8.75,13.62],
  [-13.84,15.31],[-15.83,20.62],[-15.94,24.78],[-14.89,33.85],[-17.52,33.97]],16.333);

// Aan de terraszijde staan het trappenhuis en de hogere ventilatiekoker.
const lift = level([[-12.62,13.50],[-11.50,12.10],[-10.40,11.97],[-8.89,13.34],
  [-7.87,14.25],[-5.47,15.94],[-6.11,16.44],[-7.29,16.16],[-8.11,15.25],
  [-10.22,15.10]],22.415);
const liftVent = face([[-12.449,12.76],[-11.32,12.51],[-10.78,14.51],[-11.95,14.93]],
  -.018,-.006,25.215);
const terraceVent = level([[-7.12,16.18],[-3.9,15.93],[-3.59,18.43],[-5.35,18.81],[-7.18,17.19]],12.731);

// De schouwburg heeft een afgeronde aansluiting op de voorbouw en een hoger toneelhuis.
const stage = face([[-24.12,-16.67],[-19.01,-16.53],[-18.36,-15.91],[-12.25,-16.49],
  [-12.48,-17.49],[-8.71,-24.48],[-9.23,-31.97],[-11.45,-31.78],[-11.28,-33.02],
  [-12.31,-35.68],[-23.46,-36.08]],-.006,0,22.413);
const stageCowl = level([[-19.90,-29.91],[-15.63,-29.18],[-16.39,-20.37],[-20.07,-20.42]],23.915);
const stageStack = level(box(-14.35,-13.21,-28.02,-26.71),24.896);
const stageSide = face([[-27.21,-36.05],[-23.46,-35.98],[-24.03,-16.66],[-27.4,-16.79]],
  -.052,-.002,11.73);
const hall = face([[-12.34,-35.7],[6.01,-35.00],[7.62,-34.44],[8.26,-31.05],[9.55,-29.32],
  [9.88,-26.69],[9.89,-21.76],[8.23,-21.87],[7.20,-17.71],[6.10,-15.93],
  [1.16,-15.91],[-.38,-15.36],[-12.26,-16.42],[-12.38,-17.45],[-8.47,-24.47],
  [-9.26,-31.92],[-11.34,-31.76],[-11.29,-33.12]],.004,.003,19.222);
const hallMonitor=face([[-8.81,-27.39],[9.90,-26.66],[9.91,-23.84],[-8.62,-24.44]],
  .002,.019,20.862);
const stageSideTower=level([[-8.79,-24.57],[-10.91,-20.14],[-9.36,-17.86],[-8.25,-18.35],
  [-7.85,-23.55]],22.884);
const nightClub = face([[-.09,-16.02],[.49,-15.55],[.88,-13.11],[4.68,-8.45],[6.09,-8.44],
  [7.45,-7.12],[8.09,-8.30],[10.70,-7.99],[11.19,-16.55],[14.12,-21.83],
  [11.77,-21.86],[9.96,-20.13],[8.55,-21.86],[7.99,-21.42],[6.69,-16.89],
  [1.98,-16.05]],-.002,0,16.741);
const rehearsal = face([[7.29,-34.61],[18.14,-34.30],[18.94,-33.25],[18.26,-30.74],[19.24,-29.11],
  [21.20,-26.94],[14.58,-22.53],[13.82,-21.75],[15.11,-27.41],[17.12,-28.60],
  [15.99,-30.02],[14.73,-28.96],[9.03,-28.95]],-.002,0,16.741);
const frontTower = face([[9.74,-28.72],[15.10,-28.71],[15.32,-28.31],[14.24,-21.78],
  [9.93,-21.84]],-.002,.009,22.458);
const annex = face([[11.59,-20.24],[12.48,-17.61],[23.24,-26.48],[21.61,-26.09],
  [20.97,-27.03],[15.21,-22.87],[14.72,-21.79],[13.78,-21.87]],-.054,-.059,12.887);

// De ronde glazen trappenhuiswand en de lage luifel aan de Luitgardeweg.
function disc(x,y,rx,ry) {
  return Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;return [x+rx*Math.cos(a),y+ry*Math.sin(a)];
  });
}
const roundStair = level(disc(22.716,-24.629,1.581,1.728),13.323);
const exit = level(disc(18.127,-34.609,1.235,1.557),11.815);
const theatreCanopy = hull([
  ...section([[21.18,-21.97],[26.37,-16.03],[25.83,-15.58],[20.64,-21.46]],6.35),
  ...section([[21.91,-22.49],[27.52,-16.74],[26.33,-15.41],[20.60,-21.50]],7.72),
  ...section([[21.83,-22.44],[27.43,-16.69],[26.32,-15.46],[20.63,-21.48]],8.10),
]);
const minorVolumes = [
  level([[-10.90,-13.04],[-4.92,-14.00],[-3.51,-11.26],[-4.13,-9.60],[-11.31,-10.65]],11.95),
  level([[-19.9,-4.40],[-23.12,-4.49],[-23.12,-2.93],[-15.53,-3.91],[-12.17,-4.60],
    [-12.23,-5.28],[-18.49,-5.42]],13.30),
  level([[4.56,-8.69],[6.91,-7.12],[8.51,-5.18],[8.24,-3.72],[6.02,-1.09],
    [4.67,-3.05]],12.663),
  level([[.36,-19.57],[5.65,-19.48],[5.25,-16.02],[.46,-15.51]],20.741),
  face([[8.11,1.71],[13.47,-2.32],[20.66,5.13],[17.69,7.99],[15.98,7.16],
    [12.73,8.62]],-.007,.007,11.372),
];

function niche([x,y],[nx,ny],wide,sill,head,depth) {
  const edge=(outside,lift)=>[-wide/2,wide/2].flatMap(across=>[
    [x+outside*nx+across*ny,y+outside*ny-across*nx,z(sill)],
    [x+outside*nx+across*ny,y+outside*ny-across*nx,z(head+lift)],
  ]);
  return hull([...edge(-depth,0),...edge(.55,depth+.57)]);
}

function alongWall(a,b,inset,bay,start,sill,head,depth) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const direction=[dx/length,dy/length],normal=[direction[1],-direction[0]];
  const holes=[];
  for(let t=start;t<length-bay*.6;t+=bay+inset) {
    const point=[a[0]+t*direction[0],a[1]+t*direction[1]];
    holes.push(niche(point,normal,bay,sill,head,depth));
  }
  return holes;
}

const glazing=[];
for (const [sill,head] of [[14.17,16.05],[17.13,18.533]]) {
  glazing.push(...alongWall([-16.37,19.83],[-17.11,32.95],1.08,2.20,1.68,sill,head,.65));
  glazing.push(...alongWall([2.16,9.92],[-13.91,13.32],.99,2.26,1.63,sill,head,.52));

  glazing.push(...alongWall([-26.735,20.98],[-26.735,4.02],1.15,2.61,1.72,sill,head,.48));
}
glazing.push(...alongWall([12.89,26.43],[1.98,10.18],1.09,2.28,1.61,17.13,18.533,.56));
for(const [a,b] of [[[-14.1,33.79],[-4.89,33.10]],[[-4.72,33.08],[4.46,30.82]],
  [[4.56,30.81],[12.93,27.63]],[[13.00,27.64],[19.06,24.33]]]) {
  glazing.push(...alongWall(b,a,1.07,2.30,1.652,5.86,8.92,.47));
}
for (const [x,y] of [[24.65,-24.51],[26.04,-22.33],[27.49,-20.01]]) {
  glazing.push(niche([x,y],[.86,-.51],1.34,6.25,8.61,.481));
}
glazing.push(niche([27.05,-15.89],[.72,-.695],1.65,5.83,7.48,.465));
for (const x of [-21.12,-15.82,-10.46,-5.13,.185]) {
  glazing.push(niche([x,-35.53+(x+10.14)*.0345],[.035,-.999],1.49,6.13,9.02,.52));
}

const foundation=level(outline,6.18);
const body=union([foundation,terrace,lobby,...terraceSteps,northHotel,gallery,eastHotel,innerBalcony,
  lift,liftVent,terraceVent,stage,stageCowl,stageStack,stageSide,hall,hallMonitor,stageSideTower,
  nightClub,rehearsal,frontTower,annex,roundStair,exit,theatreCanopy,...minorVolumes]);
const building=body.subtract(union(glazing)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater-en-hotel',building]],catalog:{
  name:'Gooiland (Hilversum)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-27.38,36.91],[-22.44,36.95],[-17.44,37.05],[-12.41,37.06],
    [-7.36,36.88],[-2.42,36.52],[2.76,35.88],[7.86,34.92],[12.92,33.03],
    [17.60,30.99],[22.27,28.42],[26.48,25.27],[30.38,22.47]],
  replacesBuildings:['NL.IMBAG.Pand.0402100001481244'],
  description:'Hotel en schouwburg Gooiland van Jan Duiker en Bernard Bijvoet, met gebogen dakterras, glazen trappenhuis en toneelhuis.',
  realWorld:{address:'Emmastraat 2, Hilversum',openedYear:1936,rijksmonument:348807,
    bagFootprintM2:3432.10,groundNapM:groundNap,highestModelPointNapM:25.363},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/348807',
    'https://dudokarchitectuurcentrum.nl/andere-werken/gooiland-grand-hotel-en-schouwburg-1936-j-duiker-b-bijvoet/',
    'https://gooilandevents.nl/geschiedenis-gooiland/',
    'https://commons.wikimedia.org/wiki/Category:Gooiland',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001481244',
    'https://www.ahn.nl/ahn-viewer'],
}});
