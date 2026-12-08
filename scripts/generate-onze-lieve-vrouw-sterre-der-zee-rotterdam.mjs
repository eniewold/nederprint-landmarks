import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-sterre-der-zee-rotterdam';
const origin = [90517,437300];
const angle = 110.20*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.04;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(58)));
}

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function centred(x,y,hx,hy=hx) {
  return rect(x-hx,y-hy,x+hx,y+hy);
}

const naveRoof = [[-.004,1.342,28.601],[.004,-1.347,26.225]];
const frontRoof = [[-.007,1.305,24.286],[.001,-1.336,21.875]];
const crossingRoof = [[-.019,1.353,24.718],[-.010,-1.353,22.016]];
const choirRoof = [[-.004,1.331,16.351],[.004,-1.327,13.902]];

const nave = roofed([[-9.57,-11.33],[10.78,-11.23],[10.80,9.43],[-9.55,9.28]],naveRoof);
const front = roofed([[-17.46,-9.64],[-9.43,-9.60],[-9.38,8.05],[-17.42,7.53]],frontRoof);
const crossing = roofed([[10.65,-11.27],[14.93,-10.65],[14.93,9.13],[10.63,9.51]],crossingRoof);
const choir = roofed([[14.73,-6.84],[22.75,-6.72],[22.57,5.08],[21.94,6.18],[14.72,6.19]],choirRoof);
const gables = [
  roofed(rect(-17.61,-9.52,-17.29,7.38),frontRoof.map(([a,b,c])=>[a,b,c+.36])),
  roofed(rect(-9.51,-9.04,-9.20,7.47),naveRoof.map(([a,b,c])=>[a,b,c+.36])),
  roofed(rect(10.61,-10.37,10.94,8.91),naveRoof.map(([a,b,c])=>[a,b,c+.25])),
  roofed([[14.63,-10.37],[14.98,-10.21],[14.98,7.70],[14.61,8.45]],
    crossingRoof.map(([a,b,c])=>[a,b,c+.32])),
];

const westAisle = roofed([[-17.65,6.99],[-13.48,6.99],[-13.48,16.72],[-7.43,16.74],[-7.43,15.03],
  [10.82,15.06],[10.85,6.99]],[[0,0,7.21]]);
const eastAisle = roofed([[-9.59,-16.97],[11.68,-16.96],[11.68,-10.96],[-9.57,-10.55]],[[0,0,7.17]]);
const transept = [
  roofed([[-7.37,9.10],[6.79,9.11],[6.75,15.08],[-7.36,15.06]],
    [[1.296,.001,14.689],[-1.277,.011,16.045]]),
  roofed([[-6.22,-16.95],[7.09,-16.95],[7.09,-10.57],[-6.19,-10.54]],
    [[1.313,-.002,14.586],[-1.292,.01,16.404]]),
  roofed([[-1.88,7.41],[2.98,7.49],[2.98,9.45],[-1.90,9.45]],
    [[1.326,.05,15.865],[-1.183,.01,17.534]]),
  roofed([[-1.62,-10.96],[3.18,-10.92],[3.19,-8.92],[-1.62,-8.85]],
    [[1.359,.073,16.946],[-1.256,.021,18.024]]),
];
const rearWings = [
  roofed(rect(21.86,5.30,22.60,6.61),[[0,0,8.42]]),
  roofed([[10.69,-16.96],[22.77,-16.92],[22.58,-6.64],[10.68,-6.81]], [[-.002,.009,3.849]]),
  roofed([[10.64,4.76],[22.51,4.91],[24.28,12.36],[12.10,15.06],[10.65,15.06]],
    [[-.009,-.011,4.078]]),
  roofed([[19.46,5.88],[22.10,5.93],[23.58,9.34],[20.16,9.34]],[[.193,1.161,-5.557],[0,0,9.21]]),
  roofed([[20.12,8.69],[23.62,8.67],[24.28,12.36],[20.81,13.12]], [[-.009,.007,9.413]]),
  roofed([[22.17,4.40],[22.85,4.53],[23.31,7.27],[22.38,7.00]], [[.27,1.222,-3.847]]),
];
const frontWings = [
  roofed(rect(-17.54,6.92,-13.30,9.21),[[.006,.011,11.955]]),
  roofed([[-21.26,3.88],[-17.40,3.88],[-17.39,20.55],[-21.26,20.55]],[[1.338,-.002,32.037]]),
  roofed([[-17.50,8.89],[-13.48,8.87],[-13.45,20.54],[-17.51,20.55]], [[-1.36,.002,-14.97]]),
  roofed([[-21.17,-16.88],[-9.33,-16.96],[-9.35,-9.57],[-21.18,-9.60]],
    [[-.015,.043,12.076],[1.347,-.015,36.921]]),
  roofed([[-17.19,-16.91],[-14.99,-16.89],[-15.04,-10.52],[-17.19,-10.43]], [[-1.275,0,-7.842]]),
  roofed(rect(-21.18,-16.83,-20.71,-12.52),[[-.008,-.003,10.311]]),
  roofed([[-21.22,-10.39],[-17.38,-10.37],[-17.40,4.23],[-21.23,4.20]], [[0,0,3.08]]),
];
const entrance = roofed(rect(-21.48,-4.75,-17.39,2.88),
  [[.011,1.355,9.665],[-.010,-1.324,6.575],[1.66,0,43.32]]);
const entranceGable = roofed(rect(-21.57,-4.75,-20.98,2.88),
  [[.011,1.355,10.04],[-.010,-1.324,6.92]]);

// De vierkante klokkentoren staat links naast de lagere voorste kap.
// De korte hoekopstanden horen bij de gemetselde kroon onder de koperen spits.
const towerX = -11.42,towerY = 11.46;
const towerFoot = rect(-14.55,8.28,-8.78,14.76);
const towerShaft = centred(towerX,towerY,2.51,2.70);
const towerHead = centred(towerX,towerY,2.28,2.44);
const cornice = centred(towerX,towerY,2.43,2.57);
const tower = [
  prism(towerFoot,base,rel(13.85)),
  taper(rect(-14.53,8.30,-8.80,14.74),13.64,towerShaft,16.28),
  prism(towerShaft,rel(16.13),rel(31.52)),
  taper(centred(towerX,towerY,2.49,2.68),31.37,towerHead,32.87),
  prism(towerHead,rel(32.76),rel(38.26)),
  taper(centred(towerX,towerY,2.25,2.41),38.08,cornice,38.52),
  taper(centred(towerX,towerY,2.34,2.49),38.49,centred(-11.39,11.44,1.63),40.80),
  taper(centred(-11.39,11.44,1.61),40.74,centred(-11.37,11.40,1.09),43.37),
  hull([...ring(centred(-11.37,11.40,1.07),43.28),[-11.36,11.16,rel(54.60)]]),
];
for (const x of [-13.39,-9.45]) {
  for (const y of [9.32,13.59]) {
    const post = centred(x,y,.44);
    const root = centred(x+.19*Math.sign(towerX-x),y+.20*Math.sign(towerY-y),.38);
    tower.push(taper(root,36.98,post,37.63),prism(post,rel(37.63),rel(39.15)),
      hull([...ring(post,39.06),[x,y,rel(39.97)]]));
  }
}
const stair = [-14.45,13.08];
const stairOutline = circle(stair,1.19,16);
const stairTower = [
  prism(stairOutline,base,rel(15.18)),
  taper(circle(stair,1.18,16),15.04,circle(stair,1.29,16),15.44),
  hull([...ring(circle(stair,1.26,16),15.36),[...stair,rel(22.18)]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,rise) {
  const inner = shape.map(([w,z])=>[w,rise(z)?z-1.72*depth:z]);
  const outer = shape.map(([w,z])=>[w,rise(z)?z+1.01:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.68)]);
}

function pointed(point,normal,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.74*w,head-.63*rise],
    [.46*w,head-.34*rise],[0,head],[-.46*w,head-.34*rise],
    [-.74*w,head-.63*rise],[-w,head-rise]];
  return recess(point,normal,shape,depth,z=>z>sill+.02);
}

function oculus(point,normal,diameter,centre,depth) {
  return recess(point,normal,circle([0,centre],diameter/2,20),depth,z=>z>centre);
}

function pier(point,normal,width,head,depth) {
  const low = groundNap+base,w=width/2;
  return hull([...facePoints(point,normal,rect(-w,low,w,head),-.31),
    ...facePoints(point,normal,rect(-w,low,w,head-depth*1.67),depth)]);
}

function belt(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.14),
    ...facePoints(point,normal,rect(-w,bottom+1.42*(.14+depth),w,top),depth)]);
}

const parts = [nave,front,crossing,choir,...gables,westAisle,eastAisle,...transept,
  ...rearWings,...frontWings,entrance,entranceGable,...tower,...stairTower];
const cuts = [
  pointed([-17.61,-.94],[-1,0],7.80,10.94,19.94,4.03,.91),
  pointed([-21.58,-.92],[-1,0],3.71,-1.08,7.08,1.86,.72),
  pointed([-21.22,-6.35],[-1,0],2.20,-1.19,2.18,.34,.54),
  pointed([-21.26,4.90],[-1,0],1.90,-1.16,2.15,.42,.49),
  pointed([22.74,-.71],[1,0],4.22,5.40,12.24,2.32,.68),
  pointed([14.97,5.34],[1,0],3.40,10.14,17.14,2.40,.56),
  pointed([14.98,-6.55],[1,0],3.49,10.14,17.27,2.41,.57),
];
for (const y of [6.64,8.04,9.43,10.82,12.22,13.61,15.0,16.38,17.77,19.13]) {
  cuts.push(pointed([-21.26,y],[-1,0],.92,1.51,5.26,.68,.44));
}
for (const y of [-15.36,-13.02,-10.61]) {
  cuts.push(pointed([-21.18,y],[-1,0],1.31,1.14,6.54,.70,.46));
}
for (const x of [-8.08,-2.61,.12,2.85,5.58,8.38]) {
  cuts.push(pointed([x,-16.96],[0,-1],1.54,1.77,6.34,.83,.47));
  if(x>-7.3) cuts.push(pointed([x,15.06],[0,1],1.50,1.75,6.28,.84,.48));
}
for (const [y,n] of [[15.08,1],[-16.96,-1]]) {
  for (const x of [-2.16,-.33,1.54,3.37]) {
    cuts.push(pointed([x,y],[0,n],1.22,7.77,12.14,.97,.48));
  }
}
for (const x of [-5.10,6.43]) {
  parts.push(pier([x,15.06],[0,1],.96,12.19,1.07),pier([x,-16.96],[0,-1],.98,11.95,.79));
}
for (const [p,n] of [[[-13.93,11.46],[-1,0]],[[-8.91,11.46],[1,0]],
  [[-11.42,8.76],[0,-1]],[[-11.42,14.16],[0,1]]]) {
  cuts.push(pointed(p,n,1.45,21.64,31.42,1.68,.74));
  const top = [p[0]-.23*n[0],p[1]-.25*n[1]];
  cuts.push(oculus(top,n,2.33,35.88,.45));
  parts.push(belt(top,n,4.05,33.42,34.02,.16));
}
for (const y of [-9.09,7.94]) parts.push(pier([-17.42,y],[-1,0],1.18,13.12,.87));
parts.push(belt([-21.34,-.88],[-1,0],8.06,2.83,3.46,.24));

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

const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Onze Lieve Vrouw Sterre der Zee (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-23.77,-17.4],[-23.73,-12.4],[-23.70,-7.5],[-23.66,-2.5],
    [-23.63,2.5],[-23.61,7.4],[-23.58,12.3],[-23.55,17.4],[-21.33,22.64],
    [-17.32,22.55],[-13.34,18.95],[-9.30,18.58],[-4.31,18.43],[.69,18.39],[5.70,18.46],
    [10.74,17.53],[15.48,16.22],[19.63,15.20],[24.54,13.97],[26.45,8.65],
    [25.84,3.33],[25.18,-2.21],[25.18,-8.49],[25.21,-14.41],[21.36,-19.05],
    [13.51,-19.05],[5.87,-19.08],[-2.00,-19.06],[-9.50,-19.07],[-17.89,-19.11]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000609250'],
  description:'Voormalige Sint-Willibrorduskerk met breed schip onder zadeldak, gestileerde spitsbogen, slanke zijtoren en koperen spits.',
  realWorld:{address:'Beukelsdijk 177–179, Rotterdam',construction:'1927–1928',bagConstruction:1925,
    architects:['Piet Buskens','H. Thunnissen'],municipalMonument:'C-349a',groundNapM:groundNap,
    naveRidgeNapM:27.43,entranceBayRidgeNapM:23.15,choirRidgeNapM:15.14,
    highestAHNNapM:52.797,spireRoofTopNapM:54.60},
  sources:['https://bonas.nl/archiwijzer/gegevens.php?inr=0146.00053',
    'https://zoek.officielebekendmakingen.nl/gmb-2024-3262.html',
    'https://www.bisdomrotterdam.nl/nieuws/inspiratie-nieuws/bisschop-bezoekt-poolse-parochie-aan-de-dorpsweg-in-rotterdam',
    'https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Rotterdam)',
    'https://rondje-om-de-kerk.blogspot.com/2026/04/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000609250',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
