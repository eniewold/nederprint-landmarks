import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johannes-de-doper-mijdrecht';
const origin = [119921, 468118];
const angle = 10.95 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.62;
const base = -0.75;
const z = nap => nap - groundNap;

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline, floor, z(58)));
}

function alongX(centre, height, pitch) {
  return [[0,pitch,height-pitch*centre],[0,-pitch,height+pitch*centre]];
}

function alongY(centre, height, pitch) {
  return [[pitch,0,height-pitch*centre],[-pitch,0,height+pitch*centre]];
}

function loft(stations) {
  return union(stations.slice(1).map(([z1,p1],i) => {
    const [z0,p0] = stations[i];
    return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
  }));
}

function octagon(c, width) {
  return circle(c,width/(2*Math.cos(Math.PI/8)),8,Math.PI/8);
}

function square(c, hx, hy = hx) {
  return rect(c[0]-hx,c[1]-hy,c[0]+hx,c[1]+hy);
}

function niche(point, normal, width, bottom, crown, depth = 0.41) {
  const [nx,ny] = normal;
  const [x,y] = point;
  const half = width/2;
  const profile = [[-half,bottom],[half,bottom],[half,crown-1.6*half],[.60*half,crown-.76*half],
    [0,crown],[-.60*half,crown-.76*half],[-half,crown-1.6*half]];
  return hull(profile.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x-lateral*ny+d*nx,y+lateral*nx+d*ny,z(nap)])));
}

function buttress(point, outward, width, depth, crown) {
  const [x,y] = point;
  const [nx,ny] = outward;
  const corners = (w,front) => [[-w/2,-.34],[w/2,-.34],[w/2,front],[-w/2,front]]
    .map(([l,d]) => [x-l*ny+d*nx,y+l*nx+d*ny]);
  const foot = corners(width,depth);
  const mid = corners(width*.92,depth*.76);
  const top = corners(width*.82,depth*.35);
  return union([hull([...ring3(foot,base),...ring3(foot,z(crown-3.15)),...ring3(mid,z(crown-2.67))]),
    hull([...ring3(mid,z(crown-2.68)),...ring3(mid,z(crown-.64)),...ring3(top,z(crown))])]);
}

const axis = -2.13;
const ridge = 17.14;
const nave = roofed(rect(-17.7,-6.56,20.80,2.34),alongX(axis,ridge,1.56));

const choirOutline = [[13.91,-6.57],[21.5,-6.13],[22.33,-5.66],[24.34,-3.65],[24.57,-1.05],
  [22.25,1.39],[18.61,1.57],[13.91,2.28]];
const choir = roofed(choirOutline,[...alongX(axis,ridge-.03,1.55),
  [-1.305,.885,45.52],[-1.360,-.890,43.21]]);

// De langsdaken van de lagere zijbeuken sluiten aan op de afzonderlijke transeptkappen.
const northAisle = roofed([[-17.85,1.25],[6.36,1.25],[6.24,6.42],[-2.5,6.41],[-2.54,8.94],
  [-8.52,9.12],[-9.30,8.07],[-17.48,7.99],[-21.81,5.75],[-22.1,3.98],[-21.59,1.31]],
  [...alongX(4.16,12.92,1.5),[.627,-1.432,31.61],[1.607,.254,43.209]]);
const southAisle = roofed([[-17.11,-5.86],[6.32,-5.86],[6.27,-11.16],[-2.56,-11.23],
  [-2.51,-13.80],[-7.91,-13.77],[-7.87,-11.35],[-16.80,-10.90]],
  [...alongX(-8.37,12.88,1.50),[1.577,-.054,33.984]]);
const northAisleGable = roofed(rect(-7.93,3.55,-1.91,9.39),alongY(-4.86,14.18,1.56));
const southAisleGable = roofed(rect(-7.92,-13.79,-2.51,-6.2),alongY(-4.73,14.31,1.59));

const transeptNorth = roofed([[6.13,-2.36],[14.78,-2.36],[14.35,10.72],[6.23,10.85]],
  [...alongY(10.43,17.13,1.54),[.011,-1.513,28.042]]);
const transeptSouth = roofed([[6.23,-15.65],[13.79,-15.64],[15.20,-13.92],[15.18,-2.17],[6.20,-2.17]],
  [...alongY(10.76,17.63,1.53),[-.006,1.44,33.236]]);
const northTranseptGable = roofed(rect(7.78,7.77,13.07,10.84),alongY(10.43,14.61,1.50));
const southTranseptGable = roofed(rect(7.76,-15.65,13.12,-12.07),alongY(10.44,14.88,1.62));

const northChapel = roofed([[14.29,1.02],[18.71,1.39],[18.79,4.56],[19.01,10.49],[17.71,11.98],
  [16.18,12.35],[14.34,10.76]],
  [...alongY(16.44,12.59,1.57),[-.21,1.484,9.488],[.21,-1.55,30.85]]);
const southSacristy = roofed([[13.23,-12.24],[16.70,-12.25],[17.17,-11.03],[18.35,-10.59],
  [18.82,-6.21],[13.65,-6.14]], [[-.138,1.332,25.544],[-1.197,.160,32.555],[-.161,-1.269,4.33]]);
const passage = roofed([[-23.94,10.54],[-16.59,17.15],[-9.19,8.93],[-7.36,8.89],[-7.39,5.44],
  [-19.94,5.41],[-22.24,6.41],[-22.10,8.47]], [[-.021,-.021,2.754]]);

const towerFoot = rect(-23.74,-5.86,-16.67,1.49);
const tower = prism(towerFoot,base,z(26.76));
const towerCentre = [-20.25,-2.20];
const towerTip = [-20.33,-2.63];
const towerRoof = loft([[26.68,rect(-23.727,-5.847,-16.683,1.477)],[30.08,octagon(towerCentre,5.45)],
  [53.26,[towerTip]]]);

const towerStair = [-18.02,-6.36];
const stairWest = loft([[-1.37,octagon(towerStair,2.63)],[21.70,octagon(towerStair,2.60)],
  [27.85,[[-18.02,-6.36]]]]);
const transeptStair = [5.66,-15.00];
const stairSouth = loft([[-1.37,octagon(transeptStair,2.53)],[11.52,octagon(transeptStair,2.53)],
  [19.25,[[5.62,-15.08]]]]);
const chapelStair = [18.86,5.41];
const stairEast = loft([[-1.37,octagon(chapelStair,2.34)],[10.78,octagon(chapelStair,2.32)],
  [14.92,[[18.88,5.43]]]]);
const crossing = [10.47,-2.14];
const angelusTower = loft([[12.85,square(crossing,1.20)],[18.14,square(crossing,.99)],
  [20.29,square(crossing,.99)],[21.38,octagon(crossing,1.92)],[29.02,[[10.43,-2.28]]]]);

const buttresses = [];
for (const [x,y,s] of [[-12.31,-11.14,-1],[1.79,-11.14,-1],[-7.12,-13.77,-1],[-3.14,-13.77,-1],
  [-7.58,9.09,1],[-2.65,9.08,1],[2.12,6.41,1],[6.31,10.6,1],[14.28,10.64,1],
  [14.15,-15.24,-1],[16.18,12.12,1],[17.69,11.89,1],[-16.81,-10.55,-1]]) {
  buttresses.push(buttress([x,y],[0,s],1.03,1.15,8.78));
}
for (const [x,y,nx,ny] of [[21.44,-6.07,.42,-.91],[24.15,-3.67,.68,-.73],
  [24.45,-1.0,.89,.45],[21.95,1.43,.44,.90]]) {
  buttresses.push(buttress([x,y],[nx,ny],.99,1.68,9.18));
}
buttresses.push(buttress([-22.05,3.66],[-1,0],.99,1.66,7.85));

const dormers = [];
for (const [x,y,s,cap] of [[-11.48,-10.45,-1,10.10],[-.67,-10.39,-1,10.2],[3.75,-10.37,-1,10.20],
  [-12.49,6.98,1,10.18],[-.87,5.74,1,11.58],[3.68,5.75,1,11.57],
  [10.42,-12.96,-1,14.55],[10.43,9.52,1,14.47],[16.48,10.83,1,11.37]]) {
  const wallY = y+.055*s;
  dormers.push(roofed(rect(x-.55,Math.min(wallY,y-1.4*s),x+.55,Math.max(wallY,y-1.4*s)),
    alongY(x,cap,1.83),z(cap-2.7)));
}

const cuts = [];
for (const [x,y,nx,ny,w,lo,hi] of [
  [-23.74,-2.20,1,0,2.42,-.26,4.70], [-23.74,-2.20,1,0,2.78,4.90,11.23],
  [-23.74,-2.20,1,0,1.88,12.09,18.55],[-23.74,-2.20,1,0,2.03,20.60,25.72],
  [-23.74,.35,1,0,.98,19.74,25.03],[-23.74,-4.75,1,0,.98,19.74,25.03],
  [-20.62,1.49,0,-1,1.93,20.06,25.81],[-20.62,-5.86,0,1,1.87,20.06,25.81],
  [-16.67,-2.18,-1,0,1.90,20.10,25.72],[-20.55,1.49,0,-1,1.65,12.0,18.7],
  [-20.75,-5.86,0,1,1.52,11.87,18.82],
  [-4.78,-13.79,0,1,2.30,-.20,4.35],[-4.73,-13.79,0,1,2.48,4.74,9.23],
  [-4.86,9.39,0,-1,1.92,-.10,4.32],[-4.86,9.39,0,-1,2.10,4.65,9.30],
  [10.67,-15.64,0,1,3.16,4.15,12.58],[10.41,10.83,0,-1,3.12,3.17,12.35],
  [10.62,-15.64,0,1,1.10,11.86,14.42],[10.4,10.79,0,-1,1.12,11.80,14.23],
  [24.48,-2.42,-1,0,1.35,2.65,9.74],[23.43,-4.56,-.68,.73,1.54,2.69,9.56],
  [23.49,.00,-.75,-.66,1.52,2.65,9.63],[16.49,12.28,0,-1,1.34,2.33,8.55],
  [5.60,-16.24,0,1,.99,8.13,10.96],[5.60,-16.24,0,1,.96,4.12,6.86],
  [-18.01,-7.66,0,1,.98,17.50,20.84],[18.87,6.56,0,-1,.98,7.65,9.95],
  [10.47,-3.13,0,1,.99,18.15,19.94],[10.47,-1.15,0,-1,.99,18.15,19.94],
]) cuts.push(niche([x,y],[nx,ny],w,lo,hi));
for (const [x,y,s] of [[-14.33,-11.06,-1],[-10.15,-11.22,-1],[-.14,-11.20,-1],[4.29,-11.14,-1],
  [-14.14,8.03,1],[-10.34,8.04,1],[.12,6.42,1],[4.14,6.40,1]]) {
  cuts.push(niche([x,y],[0,-s],1.72,2.55,7.68));
}
for (const x of [8.14,13.07]) {
  cuts.push(niche([x,-15.64],[0,1],1.02,4.19,9.98),niche([x,10.82],[0,-1],1.03,3.18,9.95));
}

// De wijzerplaat ligt verdiept in het westelijke overgangsvlak onder de insnoering.
const clockRim = (radius, depth) => Array.from({length:16},(_,i) => {
  const a = i * Math.PI/8;
  const nap = 28.27+radius*Math.sin(a);
  return [-23.727+.221*(nap-26.68)+depth,-2.20+radius*Math.cos(a),z(nap)];
});
cuts.push(hull([...clockRim(1.13,-.30),...clockRim(.56,.23)]));

const church = union([nave,choir,northAisle,southAisle,northAisleGable,southAisleGable,
  transeptNorth,transeptSouth,northTranseptGable,southTranseptGable,northChapel,southSacristy,passage,tower,towerRoof,stairWest,stairSouth,
  stairEast,angelusTower,...buttresses,...dormers]).subtract(union(cuts)).simplify(0.00006);
const unsupported = downFaces(church,base);
if (church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Johannes de Doper (Mijdrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-27,-6],[-26,-9],[-22,-11],[-18,-14],[-13,-16],[-8,-17],[-3,-17],
    [1,-16],[4,-18],[9,-18],[13,-18],[17,-18],[19,-15],[21,-12],[24,-9],[26,-7],
    [28,-4],[28,-1],[26,1],[25,3],[23,5],[22,9],[21,12],[18,15],[14,14],[10,13],
    [5,13],[0,11],[-4,12],[-9,12],[-13,17],[-17,19],[-21,16],[-26,13],[-26,8],[-26,4],[-26,0]],
  replacesBuildings:['NL.IMBAG.Pand.0736100000003183'],
  description:'Neogotische driebeukige kruiskerk van Alfred Tepe met westtoren, polygonale koorsluiting, traptorens en een angelustoren op de viering.',
  realWorld:{address:'Driehuisplein 1, Mijdrecht',architect:'Alfred Tepe',builtYear:1876,
    monumentNumber:39002,groundNapM:groundNap,naveRidgeNapM:ridge,crossingSpireNapM:29.02,
    westSpireNapM:53.26,highestAHN5NapM:52.55},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/39002',
    'https://www.vriendenmonument-johdedoper.nl/rijksmonument/',
    'https://www.vriendenmonument-johdedoper.nl/rondgang-exterieur-kerk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0736100000003183',
    'https://www.ahn.nl/ahn-viewer'],
}});
