import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'groote-kerk-maassluis';
const origin = [76835, 437679];
const angle = 2.85 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.16;
const base = -.72;
const z = nap => nap - groundNap;

const outline = [[22.7,.21],[23.86,.21],[23.87,1.35],[22.63,1.35],[22.63,7.67],
  [23.64,8.69],[22.79,9.53],[21.85,8.57],[10.99,19.31],[11.93,20.25],[11.24,20.94],
  [10.20,19.89],[4.04,19.90],[3.99,20.88],[2.92,20.84],[2.92,19.79],[-3.61,19.79],
  [-4.47,20.64],[-5.23,19.86],[-4.38,19.03],[-15.11,8.17],[-16.02,9.06],[-16.76,8.31],
  [-15.82,7.39],[-15.82,5.38],[-16.41,5.38],[-16.42,4.01],[-20.28,4.01],[-20.28,5.31],
  [-21.53,5.31],[-21.54,4.02],[-21.93,4.02],[-21.92,3.51],[-23.25,3.52],[-23.26,2.4],
  [-21.86,2.4],[-21.87,-1.41],[-23.08,-1.41],[-23.08,-2.49],[-21.82,-2.49],[-21.83,-3.01],
  [-21.28,-3.01],[-21.29,-4.32],[-20.08,-4.32],[-20.09,-3.04],[-16.16,-3.03],[-15.77,-6.22],
  [-16.81,-7.27],[-16.09,-7.99],[-17.03,-8.94],[-5.96,-19.86],[-4.95,-18.84],[-4.34,-19.44],
  [-3.33,-18.42],[3,-18.42],[2.99,-19.63],[4.07,-19.63],[4.08,-18.52],[10.29,-18.52],
  [11.35,-19.56],[12.16,-18.74],[11.26,-17.84],[22.10,-6.88],[23.07,-7.84],[23.85,-7.05],[22.70,-5.92]];
const plan = prism(outline,base,z(65));

function roof(area, planes, bottom = base) {
  return planes.reduce((mesh,[a,b,h]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(h)/length);
  }, prism(area,bottom,z(33)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De vier kruisarmen delen twee elkaar snijdende kappen. Elke schuine hoek heeft een eigen laag dakvlak.
const nave = roof([[-16.35,-7.41],[-.70,-7.26],[23.91,-7.18],[23.91,8.94],[4.20,8.82],[-16.35,8.04]],[
  [-.016,1.500,28.57],[.019,-1.511,29.23],
]);
const transept = roof([[-4.34,-20.18],[11.79,-20.18],[11.98,-.52],[12.25,21.48],[-4.43,21.48],[-4.52,.62]],[
  [1.50,.006,23.317],[-1.512,-.002,34.81],
]);
const corners = [
  roof([[-16.08,5.20],[-2.8,6.70],[-2.93,19.52],[-4.76,21.5],[-17.50,9.74]],[[.667,-.662,25.206]]),
  roof([[-18.02,-9.72],[-5.55,-20.72],[-2.83,-18.99],[-2.72,-6.18],[-15.77,-5.96]],[[.692,.703,25.112]]),
  roof([[10.48,6.95],[22.75,7.38],[23.97,9.69],[11.83,21.7],[10.30,19.75]],[[-.664,-.675,30.677]]),
  roof([[10.34,-19.12],[11.98,-20.27],[23.99,-8.19],[23.07,-6.19],[10.34,-6.42]],[[-.703,.680,30.683]]),
];
const wall = prism(outline,base,z(7.23));
const towerX = -17.91;
const towerY = -.24;
const square = (x,y,r) => rect(x-r,y-r,x+r,y+r);
function octagon(x,y,r) {
  const corner = r*(Math.sqrt(2)-1);
  return [[-r,-corner],[-corner,-r],[corner,-r],[r,-corner],
    [r,corner],[corner,r],[-corner,r],[-r,corner]].map(([u,v])=>[x+u,y+v]);
}
const bellRing = r => octagon(towerX,towerY,r);
const tower = loft([
  [base+groundNap,rect(-21.86,-3.033,-13.93,4.014)],
  [35.98,rect(-21.73,-2.96,-14.13,3.920)],
  [37.16,rect(-21.78,-3.01,-14.07,3.978)],
  [38.07,rect(-21.76,-2.99,-14.10,3.943)],
]);
const piers = [
  [-22.596,2.94,1.11,1.12,12.6],[-22.473,-1.95,1.23,1.07,13.4],
  [-20.925,4.37,1.24,1.86,22.0],[-20.678,-3.50,1.22,1.60,20.9],
  [23.081,.781,1.55,1.14,30.29],[3.46,20.28,1.07,1.48,30.29],[3.52,-19.0,1.09,1.30,30.20],
];
function pier(x,y,width,depth,top) {
  const ring = k => rect(x-width*k/2,y-depth*k/2,x+width*k/2,y+depth*k/2);
  return loft([[base+groundNap,ring(1)],[top-2.8,ring(1)],[top-1.6,ring(.76)],[top,ring(.47)]]);
}
const cornerPiers = [
  [-16.00,8.24,.98,1.68,13.77],[-16.21,-7.87,1.36,1.55,14.18],
  [-4.52,19.66,1.56,1.36,14.35],[-5.174,-18.936,1.693,1.51,13.76],
  [11.13,19.97,1.53,1.48,14.19],[11.20,-18.61,1.73,1.35,14.38],
  [22.64,8.55,1.68,1.34,14.62],[22.91,-6.97,1.68,1.45,14.29],
];

// De houten bovenbouw bestaat uit een klokverdieping en twee achtkante lantaarns.
const clockBase = loft([
  [36.12,square(towerX,towerY,2.54)],[38.82,square(towerX,towerY,3.31)],
  [42.94,square(towerX,towerY,3.23)],[43.50,square(towerX,towerY,3.30)],
  [43.76,square(towerX,towerY,3.27)],[44.04,bellRing(3.14)],
]);
const lowerBell = loft([
  [43.64,bellRing(3.16)],[44.17,bellRing(3.17)],[48.28,bellRing(3.23)],
  [49.02,bellRing(3.79)],[49.56,bellRing(3.78)],
]);
const bulb = loft([
  [49.39,bellRing(3.74)],[49.91,bellRing(3.48)],[50.66,bellRing(2.72)],
  [51.20,bellRing(2.31)],[51.80,bellRing(2.42)],[52.30,bellRing(2.53)],
  [52.86,bellRing(2.43)],[53.48,bellRing(2.08)],[53.79,bellRing(1.88)],
]);
const upperBell = loft([
  [53.60,bellRing(1.87)],[53.95,bellRing(1.98)],[55.83,bellRing(1.98)],
  [56.24,bellRing(2.34)],[56.59,bellRing(2.34)],
]);
const towerCap = loft([
  [56.42,bellRing(2.28)],[56.98,bellRing(1.82)],[57.63,bellRing(1.31)],
  [58.26,bellRing(.73)],[58.68,bellRing(.48)],[59.04,bellRing(.61)],
  [59.43,bellRing(.60)],[59.96,bellRing(.45)],[63.63,[[-17.98,-.352]]],
]);

const riderX = 3.74;
const riderY = .53;
const riderRing = r => octagon(riderX,riderY,r);
const roofRider = loft([
  [25.91,square(riderX,riderY,1.15)],[30.66,square(riderX,riderY,1.14)],
  [31.02,riderRing(1.04)],[33.05,riderRing(1.03)],[33.40,riderRing(1.21)],
  [33.78,riderRing(1.14)],[34.48,riderRing(.70)],[35.06,riderRing(.29)],
  [36.58,[[3.77,.54]]],
]);
const stairX = 19.67;
const stairY = -7.51;
const stairRing = r => octagon(stairX,stairY,r);
const stairTower = loft([
  [base+groundNap,stairRing(1.12)],[19.17,stairRing(1.13)],[19.50,stairRing(1.34)],
  [19.75,stairRing(1.36)],[20.33,stairRing(.94)],[21.72,stairRing(.35)],
  [22.35,[[19.66,-7.48]]],
]);

// De dakkapellen aan de zuidoostkant staan op afzonderlijke dakhellingen.
const dormers = [
  roof(rect(7.84,-3.69,9.08,-1.89),[[1.27,0,16.40],[-1.27,0,37.88]], z(21.3)),
  roof(rect(5.36,-6.79,7.15,-5.51),[[0,1.31,34.60],[0,-1.31,18.48]], z(22.8)),
];
function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,raised=true) {
  const a=width/2;
  const ring = [[-a,sill],[a,sill],...Array.from({length:9},(_,i)=>{
    const t=i*Math.PI/8;
    return [a*Math.cos(t),shoulder+rise*Math.sin(t)];
  })];
  const front = ring.map(([x,h])=>[x,h+(raised && h>=shoulder ? depth+.71 : 0)]);
  return hull([...relief(point,normal,ring,-depth),...relief(point,normal,front,.66)]);
}
function clock(point,normal,level) {
  const ring = shift => Array.from({length:18},(_,i)=>{
    const t=i*Math.PI/9;
    return [1.43*Math.cos(t),level+shift+1.43*Math.sin(t)];
  });
  return hull([...relief(point,normal,ring(0),-.20),...relief(point,normal,ring(.65),.39)]);
}
const cuts = [
  arch([-15.83,-4.84],[-1,0],2.65,7.68,16.56,2.49,.53),
  arch([-15.82,5.62],[-1,0],2.71,7.65,16.58,2.54,.56),
  arch([22.68,-3.02],[1,0],3.05,7.32,16.62,2.58,.59),
  arch([22.64,4.54],[1,0],3.07,7.33,16.63,2.58,.61),
  arch([-.35,19.86],[0,1],2.92,7.48,16.56,2.46,.57),
  arch([7.04,19.90],[0,1],2.93,7.48,16.56,2.47,.56),
  arch([-.29,-18.47],[0,-1],2.97,7.26,16.59,2.52,.62),
  arch([7.13,-18.49],[0,-1],2.98,7.27,16.58,2.52,.60),
  arch([-21.85,.56],[-1,0],2.72,3.55,7.48,1.49,.65),
  arch([-21.77,.53],[-1,0],2.38,29.07,32.10,1.47,.56),
  arch([-14.06,.53],[1,0],2.38,29.07,32.17,1.49,.55),
  arch([-18.26,-2.98],[0,-1],2.38,29.08,32.22,1.46,.56),
  arch([-18.16,3.94],[0,1],2.38,29.1,32.18,1.49,.54),
];
for (const [px,py,nx,ny] of [[-10.87,-12.94,-.703,-.711],[-10.56,12.80,-.713,.701],
  [16.35,14.03,.703,.711],[16.18,-13.00,.705,-.709]]) {
  for (const step of [-2.32,2.29]) cuts.push(arch([px-ny*step,py+nx*step],[nx,ny],2.09,5.32,9.11,1.24,.57));
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  cuts.push(clock([towerX+3.235*nx,towerY+3.235*ny],[nx,ny],40.81));
}
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const n=[Math.cos(a),Math.sin(a)];
  cuts.push(arch([towerX+n[0]*3.166,towerY+n[1]*3.166],n,1.73,44.30,46.94,.83,.76));
  cuts.push(arch([towerX+n[0]*1.98,towerY+n[1]*1.98],n,.91,54.19,55.10,.42,.31));
  if(i%2===0) cuts.push(arch([riderX+n[0]*1.035,riderY+n[1]*1.035],n,.83,31.28,32.45,.31,.23));
}

const roofMass = union([nave,transept,...corners]).intersect(plan);
const church = union([wall,roofMass,...dormers,tower,...[...piers,...cornerPiers].map(values=>pier(...values)),
  clockBase,lowerBell,bulb,upperBell,towerCap,roofRider,stairTower]).subtract(union(cuts)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Groote Kerk (Maassluis)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-24.9,-4.3],[-25.4,-1.9],[-25.2,1.86],[-23.3,5.68],[-19.8,6.31],
    [-17.2,10.03],[-15.6,11.82],[-12.6,14.95],[-9.23,18.02],[-6.43,21.21],[-3.45,22.36],
    [1.14,22.29],[6,22.31],[10.2,22.35],[13.2,21.40],[15.2,18.65],[18.53,15.46],[21.97,11.62],
    [24.9,9.94],[24.99,4.92],[25.02,2.5],[25.09,-2.6],[25.04,-6.1],[22.43,-10.07],
    [19.79,-13.55],[16.63,-16.88],[13.53,-20.21],[9.80,-21.56],[5.28,-21.60],[.41,-21.41],
    [-4.47,-21.85],[-7.99,-20.98],[-10.97,-17.53],[-13.55,-14.82],[-16.28,-11.91],[-19.9,-6.44]],
  replacesBuildings:['NL.IMBAG.Pand.0556100000014196'],
  description:'Protestantse kerk op Kerkeiland, met vier kruisarmen, schuine hoekvullingen, houten vieringruiter en slanke westtoren met dubbele lantaarn.',
  realWorld:{address:'Kerkplein 2, Maassluis',builtYearBAG:1639,monumentNumber:26609,
    bagFootprintM2:1283.7,groundNapM:groundNap,naveRidgeNapM:29.20,highestAHN5NapM:63.742,
    towerApexNapM:63.63,riderApexNapM:36.58},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/26609',
    'https://www.openmonumentendag.nl/monument/groote-of-nieuwe-kerk/',
    'https://archief.wos.nl/rubrieken/item/20240114-een-nieuwe-kerktoren-voor-de-groote-kerk',
    'https://commons.wikimedia.org/wiki/Category:Groote_Kerk,_Maassluis',
    'https://maassluis24.nl/artikel/boerendansen-vanaf-toren-van-groote-kerk',
    'https://www.ad.nl/maassluis/vrijwilligers-poetsen-kroonluchters-in-groote-kerk-maassluis~a8becebb/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0556100000014196','https://www.ahn.nl/ahn-viewer'],
}});
