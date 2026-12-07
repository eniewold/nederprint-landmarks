import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'koepelkerk-renswoude';
const origin = [165628, 453751];
const angle = -7.78 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 8.54;
const base = -.75;
const z = nap => nap - groundNap;
const centre = [2.53,.81];

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline,floor,z(43)));
}

function loft(stations) {
  return union(stations.slice(1).map(([zTop, top],i) => {
    const [zBottom,bottom] = stations[i];
    return hull([...ring3(bottom,z(zBottom)),...ring3(top,z(zTop))]);
  }));
}

function octagon(radius) {
  return circle(centre,radius/Math.cos(Math.PI/8),8,Math.PI/8);
}

function ringAt([x,y], [nx,ny], profile, d) {
  return profile.map(([w,h]) => [x - ny*w + nx*d,y + nx*w + ny*d,z(h)]);
}

function opening(point, normal, width, sill, head, rise, depth = .34) {
  const half = width/2;
  const round = Array.from({length:9},(_,i) => {
    const a = i * Math.PI / 8;
    return [half*Math.cos(a), head-rise+Math.sin(a)*rise];
  });
  const face = [[-half,sill],[half,sill],...round];
  const inner = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h-1.42*depth])];
  const outer = [[-half,sill],[half,sill],...round.map(([x,h]) => [x,h+.35])];
  return hull([...ringAt(point,normal,inner,-depth),...ringAt(point,normal,face,0),
    ...ringAt(point,normal,outer,.28)]);
}

function buttress([x,y], [nx,ny], width, reach, height) {
  const plan = (w,d) => [[-w/2,-.37],[w/2,-.37],[w/2,d],[-w/2,d]]
    .map(([l,s]) => [x-l*ny+s*nx,y+l*nx+s*ny]);
  return loft([[base+groundNap,plan(width,reach)],[10.00,plan(width,reach)],
    [13.60,plan(width*.94,reach*.66)],[height-1.41,plan(width*.87,reach*.31)],
    [height,plan(width*.77,.13)]]);
}

const coreFoot = rect(-3.64,-5.24,8.73,7.13);
const core = loft([[base+groundNap,coreFoot],[24.84,coreFoot],
  [25.32,rect(-3.80,-5.40,8.89,7.29)]]);
const north = roofed(rect(-3.89,6.86,8.90,10.76),
  [[.007,-.95,28.854],[1.035,-.039,23.094],[-1.061,-.036,28.255]]);
const south = roofed(rect(-3.80,-9.19,8.84,-5.03),
  [[-.003,.978,27.520],[1.028,.053,22.987],[-1.180,-.037,28.732]]);
const east = roofed(rect(8.43,-5.22,12.33,7.41),
  [[-.987,-.007,30.848],[-.075,1.051,25.264],[.004,-1.082,26.410]]);
const west = roofed(rect(-7.91,-6.93,-3.47,7.01),
  [[.936,.007,25.668],[.013,1.009,24.342],[.004,-1.082,26.412]]);
const westLower = roofed(rect(-8.99,-5.35,-7.75,5.91),
  [[.936,.007,25.668],[.013,1.009,24.342],[.004,-1.082,26.412]]);
const consistory = roofed([[-12.665,-4.65],[-8.75,-4.66],[-7.61,-4.54],[-7.78,4.21],[-12.67,4.15]],
  [[1.014,.008,25.148],[-.019,1.215,17.55],[.008,-1.285,17.879]]);
const stairTowerFoot = rect(-5.71,-.53,-3.27,2.18);
const stairTower = loft([[base+groundNap,stairTowerFoot],[30.80,stairTowerFoot],
  [31.12,rect(-5.83,-.65,-3.15,2.30)],[32.08,[[-4.49,.78]]]]);
const lowerStair = roofed(rect(-9.33,-.80,-6.67,2.18),
  [[1.024,-.026,29.949],[-.88,-.025,14.619],[-.079,1.133,20.382],[.056,-1.127,23.252]]);

const drum = loft([[24.91,octagon(5.96)],[28.73,octagon(5.96)],
  [29.12,octagon(6.14)],[29.34,octagon(6.14)]]);
// Langs de acht graten is het buitenprofiel gewelfd tussen dakvoet en lantaarn.
const dome = loft([[29.22,octagon(6.127)],[29.78,octagon(5.96)],[30.46,octagon(5.44)],
  [31.30,octagon(4.79)],[31.97,octagon(4.11)],[32.66,octagon(3.30)],
  [33.30,octagon(2.53)],[34.05,octagon(1.68)]]);
const lantern = loft([[33.73,octagon(1.56)],[36.46,octagon(1.56)],
  [36.83,octagon(1.74)],[36.97,octagon(1.74)]]);
const lanternRoof = loft([[36.87,octagon(1.719)],[37.34,octagon(1.57)],[38.20,octagon(1.14)],
  [38.98,octagon(.64)],[39.53,[[2.56,.80]]]]);

const buttresses = [];
for (const [x,y,nx,ny,w,d,top] of [
  [-3.34,-9.14,0,-1,.91,1.24,17.80],[8.23,-9.15,0,-1,1.04,1.32,17.81],
  [-3.34,10.72,0,1,1.06,1.40,17.58],[8.24,10.70,0,1,1.13,1.35,17.70],
  [-3.78,10.13,-1,0,1.04,1.62,17.90],[-3.73,-8.61,-1,0,1.02,1.22,17.91],
  [8.78,10.18,1,0,1.00,1.12,17.72],[8.79,-8.34,1,0,.95,1.35,17.83],
  [12.29,-4.67,1,0,1.11,1.40,17.98],[12.31,6.79,1,0,1.20,1.42,17.89],
  [11.80,-5.18,0,-1,.96,1.48,17.91],[11.86,7.36,0,1,.96,1.26,17.95],
  [8.75,-5.67,1,0,1.17,1.48,19.60],[8.80,7.96,1,0,1.23,1.44,19.49],
  [-3.77,-6.33,-1,0,1.14,1.66,19.63],[-3.82,7.74,-1,0,1.12,1.59,19.56],
  [-6.98,-6.82,0,-1,.88,.13,17.57],[-7.02,6.95,0,1,.72,1.29,17.76],
  [-7.87,-6.17,-1,0,.87,.96,17.80],[-7.90,6.44,-1,0,1.12,1.08,17.88],
]) buttresses.push(buttress([x,y],[nx,ny],w,d,top));

// Vier gebogen schoren begeleiden de vierkante onderbouw boven de armkappen.
for (const [x,y,nx,ny] of [[-3.54,-5.16,-.707,-.707],[-3.54,7.04,-.707,.707],
  [8.64,-5.16,.707,-.707],[8.64,7.04,.707,.707]]) {
  const plan = (outer,w) => [[-w/2,-.56],[w/2,-.56],[w/2,outer],[-w/2,outer]]
    .map(([a,b]) => [x-a*ny+b*nx,y+a*nx+b*ny]);
  buttresses.push(loft([[base+groundNap,plan(2.23,1.84)],[17.04,plan(2.23,1.827)],[21.21,plan(1.97,1.69)],
    [23.38,plan(1.04,1.49)],[24.40,plan(.57,1.37)],[25.13,plan(.32,1.27)]]));
}

const eastDormer = roofed(rect(9.50,-.09,11.31,1.69),[[0,1.11,22.77],[0,-1.11,24.57]],z(19.45));
const southDormer = roofed(rect(1.61,-8.39,3.21,-6.12),[[1.25,0,19.76],[-1.25,0,25.79]],z(18.47));
const northDormer = roofed(rect(1.63,7.76,3.25,9.85),[[1.18,0,19.73],[-1.18,0,25.45]],z(18.12));

const relief = [];
for (const [reach,high] of [[1.25,8.86],[.94,9.11],[.65,9.36],[.36,9.68]]) {
  relief.push(prism(rect(12.25,-.78,12.36+reach,2.34),base,z(high)));
}
relief.push(hull([...ringAt([12.33,.79],[1,0],[[-.68,13.63],[.68,13.63],[.68,14.86],[-.68,14.86]],-.10),
  ...ringAt([12.33,.79],[1,0],[[-.58,13.82],[.58,13.82],[.58,14.74],[-.58,14.74]],.080)]));
relief.push(hull([...ringAt([4.081,.81],[1,0],circle([0,36.06],.69,20),-.09),
  ...ringAt([4.081,.81],[1,0],circle([0,36.06],.46,20),.105)]));

const cuts = [opening([12.32,.79],[1,0],1.61,9.68,13.31,.78,.49),
  opening([12.32,-3.01],[1,0],1.40,12.33,14.93,.70),
  opening([12.32,4.65],[1,0],1.40,12.33,14.93,.70),
  opening([11.30,.82],[1,0],.95,20.17,23.01,.047,.30),
  opening([2.42,-8.384],[0,-1],.93,19.76,22.23,.050,.30),
  opening([2.44,9.843],[0,1],.93,19.40,22.15,.050,.30),
  opening([-5.705,.83],[-1,0],.96,28.31,30.23,.085,.32),
  opening([-5.706,.83],[-1,0],.93,24.19,25.91,.083,.32)];
for (const [y,side] of [[-9.186,-1],[10.758,1]]) {
  for (const x of [-1.34,2.53,6.35]) cuts.push(opening([x,y],[0,side],1.44,11.65,14.74,.71));
}
for (const y of [-3.25,.25,3.35]) {
  cuts.push(opening([-12.657,y],[-1,0],1.30,9.62,11.64,.63));
}
for (const [x,y,nx,ny] of [
  [-8.976,-4.98,-1,0],[-8.976,5.17,-1,0],[-3.809,-7.94,-1,0],[8.833,-7.37,1,0],
  [-3.873,9.09,-1,0],[8.898,9.14,1,0],[10.42,-5.217,0,-1],[10.42,7.401,0,1],
]) cuts.push(opening([x,y],[nx,ny],.99,10.81,14.31,.45,.25));

for (let i=0;i<8;i++) {
  const a = i*Math.PI/4;
  const normal = [Math.cos(a),Math.sin(a)];
  const p = radius => [centre[0]+radius*normal[0],centre[1]+radius*normal[1]];
  if (i !== 4) cuts.push(opening(p(5.947),normal,1.17,26.33,28.61,.62,.34));
  if (i !== 0) cuts.push(opening(p(1.546),normal,.90,34.72,36.25,.29,.22));
  if (i === 0) cuts.push(opening(p(1.546),normal,1.04,34.72,36.22,.29,.22));
}

const church = union([core,north,south,east,west,westLower,consistory,stairTower,lowerStair,drum,dome,
  lantern,lanternRoof,eastDormer,southDormer,northDormer,...buttresses,...relief])
  .subtract(union(cuts)).simplify(.00006);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Koepelkerk (Renswoude)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15,-6],[-15,-2],[-15,3],[-13,7],[-10,9],[-6,12.5],[-2,13.8],[3,12.7],[8,14],
    [11,12],[13,10],[15,8.5],[15,5],[16,1],[15,-4],[14,-7],[11,-10],[8,-12],[4,-11],[-2,-12],[-6,-11],[-10,-9]],
  replacesBuildings:['NL.IMBAG.Pand.0339100000000985'],
  description:'Kerk op een Grieks kruis met vier schilddaken, uitzwenkende steunberen, achtkante tamboer, gewelfde leien koepel en houten lantaarn.',
  realWorld:{address:'Kerkstraat 3, Renswoude',builtYear:1641,architectAttribution:'Waarschijnlijk Jacob van Campen',
    monumentNumber:32450,groundNapM:groundNap,lanternTopNapM:39.53,highestAHN4NapM:39.514},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/32450',
    'https://www.hervormdrenswoude.nl/gemeente-gebouwen/',
    'https://www.delfgou.nl/projecten/koepelkerk-renswoude/',
    'https://www.dbnl.org/tekst/_jaa030199001_01/_jaa030199001_01_0007.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0339100000000985',
    'https://www.ahn.nl/ahn-viewer'],
}});
