import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'musis-arnhem';
const origin = [191179,443929];
const angle = 110.93 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 15.78;
const base = Math.fround(-1.48);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

const plan = [
  [43.47,-26.16],[43.56,-16.85],[47.51,-16.32],[51.21,-14.84],[54.44,-12.50],[57.00,-9.44],
  [58.73,-5.85],[59.25,-3.92],[59.53,-1.95],[59.35,2.04],[58.19,5.85],[57.27,7.63],
  [54.82,10.77],[51.67,13.21],[49.89,14.12],[46.06,15.25],[43.42,15.46],[43.42,16.58],
  [39.02,16.60],[39.05,22.17],[37.02,22.18],[36.18,23.67],[34.47,23.66],[33.58,22.19],
  [31.25,22.15],[30.95,23.29],[30.22,24.31],[29.31,24.81],[28.01,24.92],[28.02,26.22],
  [16.38,26.19],[16.42,24.82],[15.19,24.70],[14.28,24.19],[13.56,23.16],[13.28,22.02],
  [11.83,22.00],[10.41,24.21],[8.24,24.22],[7.91,24.21],[6.58,21.92],[-53.42,22.06],
  [-53.42,-23.78],[-7.33,-23.74],[-7.33,-20.74],[5.47,-20.70],[5.49,-23.64],[31.76,-23.55],
  [31.76,-26.18],[43.47,-26.16],
];

function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(45)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const bottom=Math.min(...shape.map(([,z])=>z));
  const inner=shape.map(([w,z])=>[w*.96,z>bottom+.10? z-1.42*depth:z]);
  const outer=shape.map(([w,z])=>[w*1.02,z>bottom+.10? z+.65:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.62)]);
}

function arch(width,sill,spring) {
  const r=width/2;
  return [[-r,sill],[r,sill],...Array.from({length:9},(_,i) => [
    r*Math.cos(i*Math.PI/8),spring+r*Math.sin(i*Math.PI/8),
  ])];
}

function window(p,n,width,sill,head,depth) {
  return recess(p,n,rect(-width/2,sill,width/2,head),depth);
}

const bounds = prism(plan,base,rel(45));
const plinth = above(plan,[[0,-.001,21.371]]);
const crescent = above(rect(38.45,-16.51,59.56,15.42),[[-.003,0,21.614]]).intersect(bounds);
const entrance = above([[-8.26,-15.99],[12.10,-15.96],[12.10,13.56],[-8.12,13.59]],
  [[.001,.001,25.058]]);

function roundedRect(x0,y0,x1,y1,r) {
  const corners=[[x1-r,y1-r],[x0+r,y1-r],[x0+r,y0+r],[x1-r,y0+r]];
  return corners.flatMap(([x,y],corner)=>Array.from({length:7},(_,step)=>{
    const a=corner*Math.PI/2+step*Math.PI/12;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  }));
}
const parkRoofPlane = [-.002,.001,33.276];
const parkHall = above(roundedRect(-53.32,-14.96,-7.10,14.04,3.55),[parkRoofPlane]);
const parkRoofDetails = [
  above(rect(-45.72,-2.74,-32.86,3.05),[[.001,-.004,34.82]],rel(32.8)),
  above(rect(-28.42,-2.17,-16.11,2.40),[[.007,-.001,35.298]],rel(32.8)),
  above([[-19.17,-2.08],[-15.17,-4.18],[-9.65,5.37],[-12.21,6.11]],[[.002,.007,34.31]],rel(32.65)),
  above(rect(-13.38,-4.36,-7.68,-2.31),[[0,0,34.18]],rel(32.8)),
];
const solar = [
  rect(-50.89,9.17,-11.69,11.06),rect(-48.74,5.07,-13.95,7.65),
  rect(-49.94,-10.90,-16.17,-7.73),rect(-49.13,-13.31,-14.37,-11.51),
].map(p=>above(p,[[-.002,.001,33.53]],rel(32.5)));

const sideWingEast = above([[12.31,-19.37],[30.58,-19.49],[30.90,-14.07],[12.39,-14.04]],
  [[0,.054,29.536]]);
const sideWingWest = above([[13.26,14.15],[31.15,14.14],[31.13,22.50],[13.18,22.21]],
  [[-.001,-.130,30.221]]);
const oldWing = above([[5.31,-23.64],[42.91,-23.51],[43.51,-16.87],[43.52,16.56],
  [38.95,16.67],[39.04,22.04],[5.30,21.93]],[[.002,0,29.279]]).intersect(bounds);

const mansard = above([[12.86,-16.40],[32.01,-16.39],[32.05,14.64],[12.89,14.66]],[
  [1.128,.002,14.623],[-1.146,-.003,65.528],[.240,-.002,31.384],[-.229,0,41.822],
  [-.005,1.165,48.057],[.006,-1.144,45.864],
]);
const frontRoof = above(rect(32.23,-8.81,43.53,7.93),[
  [1.605,.008,-22.097],[-1.541,.062,95.304],[-.003,1.598,43.953],[-.014,-1.581,42.213],
]);
const frontPediment = above(rect(41.45,-5.13,43.65,4.41),[[0,1.315,42.07],[0,-1.315,41.07],[0,0,37.88]]);
const oldAdditions = [
  above(rect(9.68,16.55,12.12,20.06),[[.003,-.051,34.01]]),
  above(rect(31.03,5.55,33.81,8.82),[[.004,.005,33.44]]),
  above(rect(39.89,5.91,43.10,7.76),[[.007,.010,33.264]]),
  above(rect(29.12,-16.56,31.97,-14.31),[[.027,-.013,32.632]]),
  above(rect(13.06,-16.63,14.79,-14.47),[[-.011,-.005,33.642]]),
  above(rect(12.69,12.86,14.79,14.84),[[.007,.007,33.416]]),
  above(rect(19.51,11.21,24.87,14.59),[[.052,.040,30.778]]),
  above(rect(47.47,-8.09,49.70,-2.19),[[-.010,-.004,23.099]],rel(21.3)),
];

const turretCenters = [
  { center:[9.06,19.22],radius:[3.97,4.50],peak:40.49 },
  { center:[9.20,-19.67],radius:[3.83,3.93],peak:40.31 },
  { center:[35.40,19.31],radius:[3.66,4.24],peak:40.48 },
  { center:[35.60,-19.87],radius:[3.88,3.83],peak:40.66 },
];
function domeShell(outline, profile) {
  const mesh = plinth.getMesh();
  const rings = profile.map(([z,r])=>ring(outline(r),z));
  const size = rings[0].length;
  const vertices = rings.flat(2);
  const triangles = [];
  for (let k=1;k<rings.length;k++) {
    const lower = (k-1)*size;
    const upper = k*size;
    for (let i=0;i<size;i++) {
      const j = (i+1)%size;
      triangles.push(lower+i,lower+j,upper+j,lower+i,upper+j,upper+i);
    }
  }
  const last = (rings.length-1)*size;
  for (let i=1;i<size-1;i++) {
    triangles.push(0,i+1,i,last,last+i,last+i+1);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}

const turrets = [];
const cuts = [];
for(const {center:[x,y],radius:[rx,ry],peak} of turretCenters) {
  const outline=(scale)=>circle([0,0],1,8,Math.PI/8)
    .map(([u,v])=>[x+rx*scale*u,y+ry*scale*v]);
  const shaft=outline(1);
  turrets.push(prism(shaft,base,rel(32.43)));
  const faces = [
    [31.89,.94],[32.34,1.018],[32.64,1.035],[33.56,.99],
    [34.66,.88],[35.80,.65],[36.79,.43],[37.22,.25],
    [37.67,.17],[38.00,.14],[38.33,.195],[38.82,.21],
    [39.18,.16],[39.43,.10],[peak-.32,.06],[peak,.033],
  ];
  turrets.push(domeShell(outline,faces));
  const sign = Math.sign(y);
  cuts.push(recess([x,y+sign*.92387953*ry],[0,sign],arch(1.69,27.78,30.27),.53));
  cuts.push(recess([x+rx*.92387953,y],[1,0],arch(1.31,28.12,30.28),.41));
}

const portal = [
  recess([43.55,-.39],[1,0],arch(3.21,22.32,25.63),.65),
  recess([43.58,-.34],[1,0],circle([0,34.28],.75,16),.32),
  recess([-53.34,-.53],[-1,0],rect(-8.33,21.23,8.33,29.04),.85),
];
for (const y of [-20.88,-17.29,17.07,20.68]) {
  portal.push(window([-53.42,y],[-1,0],2.96,16.20,20.45,.42));
}
for (const x of [-47.90,-42.82,-37.72,-32.62,-27.52,-22.42,-17.32,-12.22,-7.76]) {
  portal.push(window([x,21.99],[0,1],3.71,16.20,20.32,.43));
}
for (const x of [-46.98,-41.90,-36.82,-31.74,-26.66,-21.58,-16.50,-11.42]) {
  portal.push(window([x,-23.765],[0,-1],3.66,16.22,20.29,.44));
}
for (const y of [-13.03,-9.10,7.50,11.42]) {
  portal.push(recess([43.51,y],[1,0],arch(2.28,22.15,25.28),.53));
}
for (const x of [14.77,18.42,22.09,25.77,29.41]) {
  const terraceY = x<16.38?24.36:x>28.02?24.75:26.21;
  cuts.push(recess([x,terraceY],[0,1],arch(2.07,17.10,19.39),.37));
  cuts.push(recess([x,22.42],[0,1],arch(2.04,23.23,25.44),.43));
  cuts.push(recess([x,-23.61],[0,-1],arch(2.05,17.14,19.41),.36));
  cuts.push(recess([x,-23.60],[0,-1],arch(2.00,23.03,25.19),.43));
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
const solid = union([plinth,crescent,entrance,parkHall,...parkRoofDetails,...solar,sideWingEast,sideWingWest,
  oldWing,mansard,frontRoof,frontPediment,...oldAdditions,...turrets]).subtract(union([...portal,...cuts]));
const theater = weldExportSolid(solid.simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[theater.status(),theater.decompose().length,theater.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Musis Sacrum (Arnhem)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-56.14,-23.62],[-56.71,-14.18],[-56.43,-3.16],[-56.09,10.62],
    [-56.15,21.29],[-48.14,25.33],[-36.86,25.43],[-24.24,25.50],[-11.41,25.28],[-1.42,25.52],
    [11.13,27.20],[23.58,28.99],[35.75,26.9],[44.6,20.2],[51.83,17.54],[57.4,12.70],
    [61.80,5.27],[62.33,-4.44],[58.21,-13.82],[49.68,-19.77],[45.17,-29.17],[33.21,-29.17],
    [12.26,-26.49],[-3.14,-24.12],[-17.13,-27.27],[-31.93,-27.14],[-44.33,-27.14]],
  replacesBuildings:['NL.IMBAG.Pand.0202100000225985'],
  description:'Het Arnhemse Musis Sacrum met de vier koepeltorens en mansardekap van de Muzenzaal naast het afgeronde Parkzaalvolume op een gemeenschappelijke glazen plint.',
  realWorld:{address:'Velperbinnensingel 15, Arnhem',opening:1847,historicFacade:1890,
    parkHallOpening:2017,renovationCompletion:2018,municipalMonument:true,
    architects:['H.W. Fromberg','M.W. Smijtink','van Dongen–Koschuch'],
    groundNapM:groundNap,parkHallRoofNapM:33.35,muzHallRidgeNapM:36.82,highestAHNNapM:40.44},
  sources:['https://www.musisenstadstheater.nl/nl/geschiedenis',
    'https://www.musisenstadstheater.nl/nl/jouw-bezoek/contact',
    'https://www.arcgis.com/apps/instant/sidebar/index.html?appid=735b2ae77a43446ba19ec095c42c45da',
    'https://www.archdaily.com/901011/musis-sacrum-van-dongen-koschuch',
    'https://bna.nl/gebouw-van-het-jaar/inzendingen/2018/musis-sacrum/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000225985',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
