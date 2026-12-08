import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'bonifatiuskerk-rijswijk';
const origin = [82451,452117];
const angle = -57.92 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .88;
const base = Math.fround(-.85);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(45)));
}

function slopeFrom([x,y],[nx,ny],height,slope) {
  const d = Math.hypot(nx,ny);
  const a = slope*nx/d,b = slope*ny/d;
  return [a,b,height-a*x-b*y];
}

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function centred(x,y,hx,hy=hx) {
  return rect(x-hx,y-hy,x+hx,y+hy);
}

const naveRoof = [[-.034,1.375,32.544],[.033,-1.39,19.747]];
const nave = roofed([[-29.70,-10.65],[8.75,-10.34],[8.75,1.28],[-29.70,.96]],naveRoof);
const leftAisle = roofed([[-30.80,-.13],[3.56,.67],[3.49,8.23],[-3.61,8.47],[-3.60,6.65],
  [-26.04,6.14],[-26.05,7.14],[-30.80,7.11]], [[.013,-.586,14.855]]);
const rightAisle = roofed([[-30.83,-17.60],[-13.77,-17.26],[-13.79,-16.15],[2.98,-15.77],
  [2.98,-9.64],[-30.83,-10.17]], [[-.015,.573,20.127]]);
const lowAisleRoofs = [
  roofed(rect(-21.00,6.25,-14.34,7.49),[[.018,-.607,8.882]]),
  roofed(rect(-13.89,6.42,-9.30,6.64),[[.015,-.586,14.855]]),
  roofed(rect(-3.55,7.83,2.50,9.12),[[.017,-.607,8.883]]),
  roofed(rect(-3.08,-18.14,2.99,-15.67),[[-.011,.582,14.043]]),
];
const transeptRoof = [[1.387,.032,14.37],[-1.392,-.044,37.76]];
const southArm = roofed([[2.72,-17.61],[14.68,-16.92],[14.54,-4.73],[2.53,-4.58]],transeptRoof);
const northArm = roofed([[2.51,-4.77],[14.51,-4.62],[14.32,8.38],[2.48,8.33]],transeptRoof);
const crossGables = [
  roofed([[2.73,-17.90],[14.67,-17.50],[14.68,-16.73],[2.71,-17.31]],
    transeptRoof.map(([a,b,c])=>[a,b,c+.36])),
  roofed([[3.47,8.11],[14.32,8.24],[14.33,8.70],[3.47,8.57]],
    transeptRoof.map(([a,b,c])=>[a,b,c+.30])),
];

const choirRoof = [[-.017,1.364,32.174],[.033,-1.39,19.748],[-1.353,-.029,47.634],
  [-.879,.985,44.187],[-.934,-1.001,36.909]];
const choir = roofed([[8.58,-11.34],[18.58,-11.13],[21.43,-6.87],[21.76,-5.80],[21.63,-1.00],
  [21.54,2.31],[8.49,2.08]],choirRoof);
// Aanbouw naast het koor en de doorlopende sacristie naar de pastorie.
const sacristy = roofed([[13.96,2.00],[21.80,2.20],[21.86,8.60],[18.89,8.54],[18.81,10.03],[13.93,9.93]],
  [[-.047,1.307,6.863],[.021,-1.28,19.373],[-1.342,-.019,38.539]]);
const southChapel = roofed([[14.22,-16.99],[18.80,-16.87],[18.69,-11.13],[14.21,-11.08]],
  [[-.046,1.228,32.378],[-.046,-1.24,-1.376],[-1.389,-.059,36.221]]);
const sacristyProjection = roofed([[14.46,-21.76],[17.65,-21.70],[17.62,-16.77],[14.48,-16.82]],
  [[.964,.063,-3.832],[-.968,-.02,25.817],[.011,.892,28.093]]);

// De pastorie is monument 518122 en deelt het BAG-pand met de kerk.
const parishRoof = [[0,.002,13.342],[.051,-1.672,51.374],[1.606,.035,-7.065],
  [-1.687,-.039,58.031],[-.042,1.726,-6.003]];
const parish = roofed([[12.31,9.78],[28.33,9.93],[28.31,26.61],[23.10,26.51],
  [23.08,25.65],[9.98,25.34],[10.23,13.25],[10.78,13.25],[10.85,10.04],
  [12.31,10.07]],parishRoof);
const parishFront = roofed([[10.74,8.29],[14.71,8.39],[14.66,11.50],[10.71,11.48]],
  [[1.679,.055,-8.918],[-1.45,-.04,32.59]]);
const parishRear = roofed([[28.22,9.94],[30.88,9.98],[30.49,22.07],[37.00,22.20],
  [36.90,26.62],[27.58,26.54]], [[-.025,.001,5.624]]);
const parishRearRoof = roofed([[28.35,21.73],[30.41,21.80],[36.99,22.21],[36.90,26.62],
  [27.67,26.55]],[[.034,-1.028,31.274],[-.013,1.008,-16.559],[-.956,-.059,42.181]]);
const eastConnection = roofed([[3.37,8.22],[11.03,8.32],[10.87,10.42],[3.39,9.18]],
  [[.039,-1.033,12.856]]);
const parishGables = [
  roofed(rect(10.04,20.25,12.48,25.40),[[-.138,1.609,-9.589],[-.094,-1.557,37.936]]),
  roofed(rect(21.86,9.81,26.03,13.53),[[-.042,1.726,-6.003],[.042,-1.34,29.52]]),
];

const northEntry = [[-32.98,1.11],[-31.34,.27],[-28.17,.23],[-26.04,2.31],[-26.04,7.38],
  [-31.01,7.68],[-31.01,5.31],[-32.99,4.27]];
const southEntry = [[-32.67,-11.83],[-31.16,-11.13],[-28.18,-10.42],[-26.21,-12.04],
  [-26.18,-17.70],[-30.50,-17.94],[-30.49,-15.79],[-32.67,-14.72]];
function chapelRoof(outline,cx,cy) {
  return roofed(outline,[[0,0,15.75],slopeFrom([cx-3.32,cy],[1,0],7.83,1.52),
    slopeFrom([cx,cy-3.73],[0,1],8.87,1.64),slopeFrom([cx,cy+3.48],[0,-1],8.93,1.67)]);
}
const entryChapels = [chapelRoof(northEntry,-29.68,3.54),chapelRoof(southEntry,-29.30,-14.50)];
const roundStair = circle([-29.69,1.22],1.28,18);
entryChapels.push(prism(roundStair,base,rel(15.85)),
  hull([...ring(roundStair,15.82),[-29.69,1.22,rel(20.20)]]),
  roofed(rect(-30.70,-18.21,-25.49,-15.72),[[-.117,.48,10.999]]),
  roofed(rect(-29.70,-12.06,-26.91,-9.92),[[0,-.43,11.14]]));

const tc = [-32.40,-5.20];
const plinth = rect(-36.82,-9.76,-27.86,-1.13);
const shaft = rect(-36.27,-9.13,-28.37,-1.42);
const cornice = centred(...tc,4.28);
const spireFoot = centred(...tc,4.21);
const spireLow = centred(-32.39,-5.21,3.21);
const spireMiddle = centred(-32.32,-5.28,1.74);
const tower = [
  prism(plinth,base,rel(12.52)),
  taper(rect(-36.81,-9.75,-27.88,-1.14),12.40,shaft,14.32),
  prism(shaft,rel(14.20),rel(37.72)),
  taper(rect(-36.24,-9.10,-28.40,-1.45),37.42,cornice,38.18),
  taper(spireFoot,38.14,spireLow,43.32),
  taper(centred(-32.39,-5.21,3.19),43.27,spireMiddle,56.35),
  hull([...ring(centred(-32.32,-5.28,1.72),56.27),[-32.23,-5.36,rel(74.50)]]),
];
const crossCentre = [8.52,-4.84];
const crossingTurret = [
  prism(circle(crossCentre,1.28,8),rel(22.8),rel(29.20)),
  taper(circle(crossCentre,1.27,8),29.10,circle(crossCentre,1.35,8),29.51),
  prism(circle(crossCentre,1.32,8),rel(29.45),rel(31.62)),
  taper(circle(crossCentre,1.31,8),31.53,circle(crossCentre,1.45,8),31.99),
  hull([...ring(circle(crossCentre,1.41,8),31.94),[...crossCentre,rel(39.15)]]),
];

const dormers = [];
for (const x of [-24.14,-18.60,-12.76,-7.03,-1.24]) {
  for (const [y,n,plane] of [[-8.67,-1,naveRoof[0]],[-1.94,1,naveRoof[1]]]) {
    const [a,b,c] = plane;
    const floor = a*x+b*y+c-2.08;
    const inner = y-.64*n;
    const outer = y+.55*n;
    const foot = [[x-.52,inner],[x+.52,inner],[x+.52,outer],[x-.52,outer]];
    dormers.push(hull([...ring(foot,floor),
      [x-.52,outer,rel(floor+2.25)],[x+.52,outer,rel(floor+2.25)],
      [x,outer,rel(floor+3.00)],[x,inner,rel(floor+3.76)]]));
  }
}
function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,cap) {
  const inner = shape.map(([w,z])=>[w,cap(z)?z-1.85*depth:z]);
  const outer = shape.map(([w,z])=>[w,cap(z)?z+.93:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.68)]);
}

function pointed(point,normal,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.67*w,head-.53*rise],
    [.34*w,head-.23*rise],[0,head],[-.34*w,head-.23*rise],[-.67*w,head-.53*rise],[-w,head-rise]];
  return recess(point,normal,shape,depth,z=>z>sill+.02);
}

function oculus(point,normal,diameter,centre,depth) {
  return recess(point,normal,circle([0,centre],diameter/2,20),depth,z=>z>centre);
}

function buttress(point,normal,width,top,depth) {
  const foot = groundNap+base;
  const hw = width/2;
  return hull([...facePoints(point,normal,rect(-hw,foot,hw,top),-.32),
    ...facePoints(point,normal,rect(-hw,foot,hw,top-depth*1.65),depth)]);
}

function belt(point,normal,width,bottom,top,depth) {
  const w = width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.18),
    ...facePoints(point,normal,rect(-w,bottom+1.57*(depth+.18),w,top),depth)]);
}

const volumes = [nave,leftAisle,rightAisle,...lowAisleRoofs,southArm,northArm,...crossGables,choir,
  sacristy,southChapel,sacristyProjection,parish,parishFront,parishRear,parishRearRoof,eastConnection,
  ...parishGables,...entryChapels,...tower,...crossingTurret,...dormers];
const cuts = [
  pointed([-36.82,-5.36],[-1,0],4.15,1.18,10.97,2.25,.84),
  pointed([-36.27,-5.34],[-1,0],3.72,14.94,23.76,2.27,.77),
  oculus([-36.27,-5.25],[-1,0],1.42,25.05,.34),
  pointed([8.69,-17.60],[0,-1],4.50,12.29,23.98,2.70,.86),
  pointed([8.70,8.64],[0,1],4.42,12.63,23.93,2.74,.81),
];
for (const x of [5.66,11.67]) {
  cuts.push(pointed([x,-17.58],[0,-1],1.37,14.76,20.17,1.17,.54),
    pointed([x,8.57],[0,1],1.37,14.68,19.91,1.15,.52));
}
for (const [x,yn,ys,yl,yr] of [
  [-24.14,6.19,-17.53,1.00,-10.61],[-18.60,6.39,-17.45,1.07,-10.53],
  [-12.76,6.45,-16.12,1.11,-10.50],[-7.03,6.59,-15.98,1.16,-10.44],
  [-1.24,6.79,-15.80,1.21,-10.39],
]) {
  cuts.push(pointed([x,yn],[0,1],2.42,3.46,10.12,1.39,.60),
    pointed([x,ys],[0,-1],2.43,3.46,10.21,1.40,.63),
    oculus([x,yl],[0,1],2.37,16.58,.59),oculus([x,yr],[0,-1],2.37,16.62,.59));
}
for (const [x,y1,y2] of [[-26.50,6.66,-17.65],[-20.54,6.80,-17.42],[-14.09,6.47,-17.22],
  [-8.98,6.54,-16.07],[-3.43,6.66,-15.95]]) {
  volumes.push(buttress([x,y1],[0,1],.90,12.10,.99),buttress([x,y2],[0,-1],.90,12.14,.96));
}
for (const [x,y,w] of [[-32.99,2.74,1.65],[-32.67,-13.21,1.68]]) {
  cuts.push(pointed([x,y],[-1,0],w,2.83,10.65,1.12,.52));
}
for (const [p,n] of [[[21.49,-4.21],[1,0]],[[20.05,-8.87],[.80,-.60]],[[20.87,-1.01],[.89,.45]]]) {
  cuts.push(pointed(p,n,1.85,7.40,18.42,1.88,.50));
}
for (const [p,n] of [[[21.72,-6.23],[.79,-.61]],[[21.69,-1.75],[.98,.19]],
  [[18.71,-10.79],[.68,-.73]],[[22.00,2.06],[.77,.64]]]) {
  volumes.push(buttress(p,n,1.08,16.96,.97));
}
for (const [pt,n] of [[[-36.27,-5.28],[-1,0]],[[-28.37,-5.28],[1,0]],
  [[-32.21,-9.13],[0,-1]],[[-32.21,-1.42],[0,1]]]) {
  for (const w of [-2.32,0,2.32]) {
    const p = [pt[0]-w*n[1],pt[1]+w*n[0]];
    cuts.push(pointed(p,n,1.40,29.44,w===0?34.63:36.54,1.30,.59),
      pointed(p,n,1.42,20.02,27.50,1.61,.48));
  }
  if(n[0]!==1) cuts.push(oculus(pt,n,1.50,36.10,.39));
  volumes.push(belt(pt,n,7.36,28.48,29.14,.22));
}
for (const x of [-35.68,-29.12]) {
  volumes.push(buttress([x,-9.11],[0,-1],1.18,18.12,.94),
    buttress([x,-1.50],[0,1],1.13,18.51,.92));
}
for (const [p,n] of [[[-36.79,-1.79],[-1,0]],[[-36.75,-9.13],[-1,0]]]) {
  volumes.push(buttress(p,n,1.26,17.92,.47));
}
for (const [p,n] of [[[15.25,25.43],[0,1]],[[20.37,25.55],[0,1]],[[25.70,26.54],[0,1]],
  [[28.04,22.48],[1,0]],[[28.14,17.69],[1,0]],[[28.24,13.95],[1,0]]]) {
  cuts.push(pointed(p,n,1.20,2.43,5.21,.38,.38),pointed(p,n,1.20,6.05,8.72,.35,.37));
}
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}

const church = weldExportSolid(union(volumes).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Bonifatiuskerk (Rijswijk)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-39.5,-11],[-39.7,-5.5],[-39.7,1.6],[-35.9,6.9],[-30.9,9.7],
    [-24.3,9.4],[-18.5,9.6],[-12.6,8.75],[-6.22,8.81],[.22,11.75],[5.50,11.91],
    [8.19,15.29],[8.34,21.14],[8.24,27.18],[16.62,28.20],[23.57,28.46],[31.75,28.38],[38.95,23.85],
    [33.10,18.82],[32.96,12.07],[25.29,7.21],[24.32,-1.52],[23.94,-8.96],[20.82,-13.75],
    [19.66,-20.47],[13.52,-23.32],[8.11,-19.80],[1.44,-20.08],[-5.19,-18.84],[-13.01,-20.01],
    [-20.95,-19.58],[-28.85,-19.87],[-34.82,-16.58]],
  replacesBuildings:['NL.IMBAG.Pand.0603100000008821'],
  description:'Neogotische driebeukige kruisbasiliek met ingesnoerde naaldspits, dakruiter, koor en aangebouwde pastorie.',
  realWorld:{address:'Van Vredenburchweg 69, Rijswijk',construction:1897,bagConstruction:1900,
    architect:'Nicolaas Molenaar',monument:518121,parishMonument:518122,complex:518120,
    groundNapM:groundNap,naveRidgeNapM:26.21,transeptRidgeNapM:26.32,
    highestAHNNapM:72.516,towerRoofTopNapM:74.50,crossingSpireTopNapM:39.15},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/518121',
    'https://monumentenregister.cultureelerfgoed.nl/complexen/518120',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0603100000008821',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    'https://commons.wikimedia.org/wiki/Category:Sint-Bonifatiuskerk_(Rijswijk)',
    'https://www.openmonumentendag.nl/monument/bonifatiuskerk-4/'],
}});
