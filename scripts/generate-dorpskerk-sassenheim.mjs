import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'dorpskerk-sassenheim';
const origin = [95916,471369];
const angle = 8.68*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.26;
const base = Math.fround(-.78);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(45)));
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function centred(x,y,hx,hy=hx) {
  return rect(x-hx,y-hy,x+hx,y+hy);
}

function octagon(x,y,hx,hy,r) {
  return [[-hx+r,-hy],[hx-r,-hy],[hx,-hy+r],[hx,hy-r],
    [hx-r,hy],[-hx+r,hy],[-hx,hy-r],[-hx,-hy+r]].map(([u,v])=>[x+u,y+v]);
}

const naveRoof = [[-.022,1.639,22.098],[.029,-1.650,13.620]];
const nave = roofed([[-10.15,-7.77],[2.43,-7.77],[2.51,2.52],[-10.11,2.61]],naveRoof);
const easternGable = roofed([[2.12,-7.71],[2.70,-7.66],[2.70,2.35],[2.12,2.55]],
  naveRoof.map(([a,b,c])=>[a,b,c+.42]));
const westernGable = roofed(rect(-10.23,-7.68,-9.98,2.51),
  naveRoof.map(([a,b,c])=>[a,b,c+.13]));
const gableCap = loft(rect(2.14,-2.94,2.67,-2.19),17.19,rect(2.20,-2.86,2.61,-2.29),18.56);

// De latere consistorie gebruikt de plek van het vroegere koor.
const choirOutline = [[2.28,-7.35],[12.25,-7.34],[15.18,-4.31],[15.19,-.55],
  [12.43,2.12],[2.28,2.13]];
const choirRoof = [[-.018,1.124,16.573],[-.008,-1.073,10.607],
  [-.831,-.637,20.418],[-1.042,.391,25.491],[-.727,.803,23.101]];
const consistory = roofed(choirOutline,choirRoof);
const gardenRoom = roofed([[-2.70,2.08],[4.51,2.05],[4.45,12.10],[-2.68,12.07]],[[.005,0,4.853]]);
const gardenRoof = roofed(rect(-2.77,3.00,4.55,12.17),[[.004,0,4.96]]);

const towerFoot = rect(-14.76,-5.34,-9.85,.22);
const lowerShaft = rect(-14.66,-5.22,-9.96,.14);
const upperShaft = rect(-14.64,-5.20,-9.99,.11);
const cornice = rect(-14.95,-5.47,-9.71,.41);
const spireFoot = rect(-14.88,-5.40,-9.78,.34);
const narrowSpire = octagon(-12.29,-2.70,1.61,1.70,.47);
const slenderSpire = octagon(-12.34,-2.91,.73,.77,.24);
const tower = [
  prism(towerFoot,base,rel(8.52)),
  loft(rect(-14.75,-5.33,-9.86,.21),8.35,lowerShaft,9.12),
  prism(lowerShaft,rel(9.03),rel(18.03)),
  loft(rect(-14.64,-5.20,-9.98,.12),17.87,rect(-14.77,-5.33,-9.87,.24),18.13),
  loft(rect(-14.77,-5.33,-9.87,.24),18.13,upperShaft,18.42),
  prism(upperShaft,rel(18.33),rel(23.41)),
  loft(rect(-14.62,-5.18,-10.01,.09),23.06,cornice,23.62),
  loft(spireFoot,23.59,narrowSpire,26.75),
  loft(octagon(-12.29,-2.70,1.59,1.68,.46),26.67,slenderSpire,36.03),
  hull([...ring(octagon(-12.34,-2.91,.71,.75,.23),35.94),[-12.36,-3.16,rel(44.08)]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,rise) {
  const inner = shape.map(([w,z])=>[w,rise(z)?z-1.77*depth:z]);
  const outer = shape.map(([w,z])=>[w,rise(z)?z+.77:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.68)]);
}

function roundArch(point,normal,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    shape.push([w*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return recess(point,normal,shape,depth,z=>z>sill+.02);
}

function window(point,normal,width,sill,head,depth) {
  return recess(point,normal,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function clock(point,normal,diameter,centre,depth) {
  return recess(point,normal,circle([0,centre],diameter/2,22),depth,z=>z>=centre);
}

function buttress(point,normal,width,head,depth) {
  const low = groundNap+base,w=width/2;
  return hull([...facePoints(point,normal,rect(-w,low,w,head),-.27),
    ...facePoints(point,normal,rect(-w,low,w,head-depth*1.63),depth)]);
}

function belt(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.14),
    ...facePoints(point,normal,rect(-w,bottom+1.54*(.14+depth),w,top),depth)]);
}

const parts = [nave,easternGable,westernGable,gableCap,consistory,gardenRoom,gardenRoof,...tower];
const cuts = [
  roundArch([-14.76,-2.45],[-1,0],1.63,2.27,5.51,.76,.62),
  roundArch([-14.67,-2.55],[-1,0],.92,12.40,14.82,.48,.41),
  roundArch([2.70,-2.55],[1,0],.97,13.42,15.48,.46,.39),
  window([2.70,-.83],[1,0],.64,10.75,11.86,.32),
  roundArch([-3.25,-7.77],[0,-1],1.43,2.51,5.41,.63,.52),
  window([-7.75,-7.77],[0,-1],.96,3.67,4.77,.36),
];
for (const x of [-7.43,-4.02,-.58]) {
  cuts.push(roundArch([x,-7.77],[0,-1],2.96,4.21,8.48,1.56,.36),
    roundArch([x+.12,-7.77],[0,-1],.89,6.54,8.08,.44,.49));
}
for (const x of [-8.45,-5.33,-2.00,1.26]) {
  cuts.push(roundArch([x,2.59],[0,1],2.89,4.45,8.72,1.50,.36),
    roundArch([x+.10,2.59],[0,1],.87,6.50,8.14,.42,.49));
}
for (const [point,n] of [[[-14.64,-2.53],[-1,0]],[[-9.99,-2.52],[1,0]],
  [[-12.32,-5.2],[0,-1]],[[-12.32,.11],[0,1]]]) {
  cuts.push(roundArch(point,n,1.29,18.87,22.13,.73,.73));
  cuts.push(roundArch([point[0]+.41*n[1],point[1]-.41*n[0]],n,1.00,13.37,16.46,.57,.41));
}
for (const [point,n] of [[[-14.29,-2.63],[-1,0]],[[-10.30,-2.65],[1,0]],
  [[-12.25,-4.97],[0,-1]],[[-12.25,-.27],[0,1]]]) {
  cuts.push(clock(point,n,1.04,24.78,.36));
}
for (const x of [4.57,7.37,10.18]) {
  cuts.push(window([x,-7.34],[0,-1],1.62,3.64,7.09,.46),
    window([x,2.11],[0,1],1.62,3.63,7.05,.44));
}
for (const [point,n] of [[[13.61,-5.92],[.72,-.70]],[[13.77,.80],[.71,.70]],
  [[15.18,-2.40],[1,0]]]) {
  cuts.push(window(point,n,1.73,3.65,7.04,.45));
}
for (const y of [4.44,6.52,8.59,10.65]) {
  cuts.push(window([4.47,y],[1,0],1.44,2.88,4.48,.37),
    window([-2.69,y],[-1,0],1.44,2.89,4.48,.37));
}
for (const x of [-1.56,.84,3.14]) cuts.push(window([x,12.17],[0,1],1.62,2.85,4.49,.40));
for (const [point,n,w,h,d] of [
  [[-14.74,-4.69],[-1,0],1.03,7.66,.94], [[-14.72,-.35],[-1,0],1.10,7.06,.87],
  [[-14.28,-5.33],[0,-1],.91,7.28,.82],[[-14.16,.19],[0,1],.93,7.31,.91],
]) parts.push(buttress(point,n,w,h,d));
parts.push(belt([-10.09,-2.54],[1,0],4.91,18.02,18.48,.12));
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
  name:'Dorpskerk (Sassenheim)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.18,-6.18],[-17.31,-3.22],[-17.41,-.49],[-15.04,2.71],
    [-11.74,4.16],[-8.75,4.43],[-5.58,4.57],[-4.08,7.53],[-4.05,10.52],[-3.93,13.61],
    [-.98,13.70],[2.36,13.74],[5.87,13.56],[6.02,10.46],[6.22,7.69],[6.20,4.07],
    [9.56,3.87],[13.15,3.64],[16.70,1.53],[17.04,-1.44],[16.89,-4.64],[14.40,-8.19],
    [11.77,-8.82],[8.49,-8.93],[5.20,-9.14],[1.61,-9.24],[-2.01,-9.48],[-5.52,-9.45],
    [-9.36,-9.50],[-12.75,-8.59],[-15.14,-7.38]],
  replacesBuildings:['NL.IMBAG.Pand.1525100000000570'],
  description:'Romaanse eenbeukige Dorpskerk met bakstenen toren, ingesnoerde naaldspits, lagere oostelijke consistorie en lage noordelijke aanbouw.',
  realWorld:{address:'Hoofdstraat 217, Sassenheim',bagConstruction:1350,
    monument:33032,groundNapM:groundNap,naveRidgeNapM:17.88,
    consistoryRidgeNapM:13.49,annexRoofNapM:4.88,highestAHNNapM:42.896,towerRoofTopNapM:44.08},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33032',
    'https://www.pgsassenheim.nl/kerk/',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Sassenheim)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000570',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
