import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-marcellinus-broekland';
const origin = [210354, 486436];
const angle = 68.61 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.39;
const base = -.81;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const naveRidge = 21.26;
const navePlanes = [[-.001,1.128,17.516],[-.002,-1.136,24.984]];
const nave = roofed([[-14.28,-2.16],[-6.71,-1.69],[12.75,-1.66],[13.17,8.35],
  [-3.23,8.33],[-13.20,8.88],[-14.28,5.46]],navePlanes);
const crossRidge = 21.33;
const crossPlanes = [[1.360,-.002,12.612],[-1.343,.004,29.692]];
const cross = roofed([[2.20,-5.58],[10.61,-5.57],[10.64,11.86],[2.30,11.97]],crossPlanes);
const crossGables = [
  roofed(rect(2.22,-5.94,10.55,-5.47),crossPlanes.map(([a,b,c])=>[a,b,c+.17])),
  roofed([[2.28,11.74],[10.55,11.67],[10.56,12.05],[2.29,12.00]],
    crossPlanes.map(([a,b,c])=>[a,b,c+.20])),
];

const choirWall = [[14.99,-1.14],[17.63,1.62],[17.61,4.98],[14.76,7.79]];
const choir = roofed([[10.36,-1.62],[14.97,-1.62],...choirWall,[12.47,9.56],
  [10.42,9.57]],[
  ...navePlanes,[-.846,-.740,33.965],[-.869,.680,29.487],[-.965,.013,32.185],
]);

const northAisle = roofed([[-13.04,8.09],[2.33,8.18],[2.30,11.57],[-2.28,11.51],
  [-2.29,11.99],[-13.05,11.85]],[
  [-.001,1.147,.095],[-.005,-1.015,21.938],[1.079,.010,23.936],[-1.025,.008,11.874],
]);
const southAisle = roofed([[-13.93,-6.37],[-7.04,-6.16],[-2.89,-5.40],[2.29,-5.33],
  [2.26,-1.31],[-13.90,-1.21]],[
  [-.003,1.052,15.456],[.009,-1.279,4.670],[.116,.018,11.688],
]);
const northChapel = roofed([[10.39,9.38],[12.53,9.37],[13.53,10.63],
  [13.20,11.86],[10.57,11.84]],[
  [-.131,-1.334,28.330],[-1.316,-.106,31.292],[.462,-1.054,24.511],
]);
const sacristy = roofed([[9.22,-7.84],[16.27,-8.53],[16.21,-4.18],
  [14.93,-3.04],[10.56,-3.25]],[
  [.007,1.254,18.517],[.009,-1.280,4.666],[1.153,.148,-1.523],[-1.263,.013,29.999],
]);
const flatWing = roofed([[-7.04,-6.07],[-5.37,-4.72],[16.32,-5.15],
  [16.33,-11.43],[6.76,-11.43],[6.76,-10.25],[-1.27,-10.23],[-1.26,-9.02],
  [-4.59,-9.02],[-5.76,-7.81],[-7.00,-7.84]],[[-.018,.005,7.588]]);
const northLowPorch = roofed(rect(4.96,11.75,7.62,13.28),[[-.022,-.228,10.188]]);

const westLinkPlanes = [[1.230,.010,30.221],[-1.153,.001,-6.059]];
const westLink = roofed([[-17.36,-6.46],[-13.84,-6.37],[-13.91,1.16],[-17.35,.76]],westLinkPlanes);
const westDormer = roofed(rect(-16.76,-3.76,-14.94,-2.53),[
  [0,1.32,16.98],[0,-1.32,8.69],[-1.22,0,-6.67],
]);

const tc = [-15.18,3.20];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const oct = (hx,hy) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[tc[0]+x*hx,tc[1]+y*hy]);

const lowerTower = loft([[towerRect(2.44,2.44),floor],
  [towerRect(2.44,2.44),16.41],[towerRect(2.38,2.38),18.44]]);
const belfry = box(-17.56,.82,z(18.14),-12.80,5.58,z(24.93));
const cornice = loft([[towerRect(2.37,2.37),24.73],
  [towerRect(2.53,2.51),24.96],[towerRect(2.53,2.51),25.18]]);
const spire = union([
  loft([[towerRect(2.48,2.46),25.12],[oct(1.86,1.84),27.22],[oct(1.54,1.52),29.22]]),
  loft([[oct(1.54,1.52),29.18],[oct(.79,.77),34.45],[oct(.30,.29),38.76],[[tc],41.03]]),
]);
const stairCentre = [-16.47,5.94];
const stairOct = r=>circle(stairCentre,r,8,Math.PI/8);
const stairTower = loft([[stairOct(1.07),floor],[stairOct(1.07),17.20],
  [stairOct(1.07),20.01],[[stairCentre],22.12]]);
const porchCentre = [-14.53,7.57];
const porchOct = r=>circle(porchCentre,r,8,Math.PI/8);
const lowPorch = loft([[porchOct(1.58),floor],[porchOct(1.58),9.91],
  [porchOct(1.58),10.18],[[porchCentre],12.87]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}

function pier(project,width,reach,shoulder,head) {
  const section = (half,front) => [
    project(-half,-.26),project(half,-.26),project(half,front),project(-half,front),
  ];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.44,.17),head-.62],
    [section(width*.44,-.13),head],
  ]);
}

function aisleBrace(x,wallY,edgeY) {
  const side=Math.sign(edgeY-wallY);
  return hull([
    [x-.40,edgeY+side*.30,base],[x+.40,edgeY+side*.30,base],
    [x-.40,wallY-side*.64,base],[x+.40,wallY-side*.64,base],
    [x-.40,edgeY+side*.30,z(9.54)],[x+.40,edgeY+side*.30,z(9.54)],
    [x-.33,wallY-side*.48,z(14.98)],[x+.33,wallY-side*.48,z(14.98)],
  ]);
}

const d = Math.SQRT1_2;
const piers = [
  aisleBrace(-8.31,8.32,11.70),aisleBrace(-3.17,8.32,11.70),
  aisleBrace(-8.20,-1.70,-6.28),aisleBrace(-3.39,-1.55,-5.52),
  pier(face(-12.84,11.63,0,1),.64,.32,9.13,10.65),
  ...[-1,1].flatMap(side=>[
    pier(face(2.53,side===1?11.78:-5.52,-d,side*d),.93,.75,12.72,15.00),
    pier(face(10.27,side===1?11.72:-5.55,d,side*d),.93,.75,12.80,15.03),
  ]),
  pier(face(17.39,1.34,d,-d),.76,.88,12.64,15.02),
  pier(face(17.37,5.15,d,d),.77,.87,12.92,15.25),
  pier(face(14.80,7.68,d,d),.70,.57,12.38,14.57),
  pier(face(13.13,10.69,d,d),.64,.45,10.43,12.15),
  pier(face(-17.59,1.12,-1,0),.57,.14,15.95,19.41),
  pier(face(-17.59,5.29,-1,0),.57,.14,15.95,19.41),
];

const naveDormers = [roofed(rect(-4.83,6.37,-3.40,8.67),[
  [.995,0,23.00],[-.995,0,14.81],[0,-.644,23.62],
]),roofed(rect(-4.73,-.60,-3.31,1.52),[
  [.980,0,22.64],[-.980,0,14.76],[0,.72,17.61],
])];

function recess(project,profile,depth) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=true) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.50:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.51*h,spring+.85*r],[0,head],[-.51*h,spring+.85*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const towerFaces = [face(-17.56,3.20,-1,0),face(-12.80,3.20,1,0),
  face(-15.18,.82,0,-1),face(-15.18,5.58,0,1)];
const west = face(-17.62,3.18,-1,0);
const cuts = [
  arch(west,2.04,4.54,7.34,7.73,.62,false),
  arch(west,2.22,8.94,14.14,16.16,.63),
  ...[-.86,-.43,0,.43,.86].map(u=>arch(offset(west,u),.37,7.94,8.26,8.69,.29)),
  ...towerFaces.flatMap(project=>[
    arch(project,.91,18.58,21.88,22.80,.58),
    ...[-1.02,1.02].map(u=>arch(offset(project,u),.54,18.20,21.72,22.44,.32)),
    ...[-1.44,-.72,0,.72,1.44].map(u=>arch(offset(project,u),.57,23.99,24.34,24.69,.31)),
    recess(project,circle([0,23.36],.69,14),.29),
  ]),
];
for (const x of [-10.49,-5.63,-.82]) {
  cuts.push(arch(face(x,8.43,0,1),1.34,10.17,12.55,13.69,.44),
    arch(face(x,-1.69,0,-1),1.34,9.84,12.52,13.55,.43));
}
for (const [x,y,w] of [[-10.69,11.88,.65],[-5.84,11.88,.65],[-.91,11.53,.65],
  [-10.62,-6.25,.64],[-5.75,-5.95,.64],[-.89,-5.54,.65]]) {
  const project=face(x,y,0,Math.sign(y));
  cuts.push(arch(offset(project,-.46),w,6.21,8.44,9.09,.32),
    arch(offset(project,.46),w,6.21,8.44,9.09,.32));
}
for (const [x,y,side] of [[6.44,-5.94,-1],[6.45,12.01,1]]) {
  const project=face(x,y,0,side);
  cuts.push(arch(project,2.40,8.58,13.61,15.32,.56));
  for (const [u,h] of [[-2.94,16.01],[-2.0,17.18],[-1.0,18.09],[0,19.43],
    [1.0,18.09],[2.0,17.18],[2.94,16.01]]) {
    cuts.push(arch(offset(project,u),.57,14.77,h-.44,h,.28));
  }
}
for (let i=0;i<choirWall.length-1;i++) {
  cuts.push(arch(edgeFace(choirWall[i],choirWall[i+1]),1.50,8.07,12.34,13.68,.49));
}
for (const [x,y,nx,ny] of [[-14.53,9.03,0,1],[-15.72,8.35,-d,d],[-13.50,8.38,d,d]]) {
  cuts.push(arch(face(x,y,nx,ny),.67,6.04,8.37,9.07,.34));
}
for (const nap of [6.61,10.07,13.40,16.30]) {
  cuts.push(arch(face(-17.45,5.94,-1,0),.40,nap,nap+.63,nap+.79,.22,false));
}
for (const [x,y,nx,ny] of [[-17.45,5.94,-1,0],[-16.47,6.92,0,1]]) {
  cuts.push(arch(face(x,y,nx,ny),.51,18.04,19.13,19.51,.29));
}
for (const [x,y,nx,ny] of [[11.29,11.84,0,1],[12.89,11.86,0,1],[13.38,10.87,1,0]]) {
  cuts.push(arch(face(x,y,nx,ny),.62,6.74,9.20,9.86,.34));
}
for (const y of [-5.47,-3.25,-1.13]) {
  cuts.push(arch(face(-17.35,y,-1,0),1.09,5.88,8.28,8.81,.38,false));
}

const entranceStep = box(-18.05,1.97,base,-17.42,4.40,z(4.63));
const solid = union([nave,cross,...crossGables,choir,northAisle,southAisle,northChapel,sacristy,
  flatWing,northLowPorch,westLink,westDormer,lowerTower,belfry,cornice,spire,stairTower,
  lowPorch,...piers,...naveDormers,entranceStep]);
const landmark = solid.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Sint Marcellinus (Broekland)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-18.72,-5.38],[-18.75,-2.15],[-18.81,.25],[-18.92,3.32],[-18.83,6.36],
      [-18.02,7.67],[-16.64,9.04],[-14.99,10.09],[-14.28,11.75],[-13.40,12.93],[-10.86,13.13],
      [-7.58,13.18],[-4.43,13.19],[-1.41,12.96],[.91,13.41],[3.57,13.20],[5.01,14.27],
      [7.60,14.31],[9.85,13.47],[12.39,13.31],[14.05,13.20],[15.15,10.93],[15.56,8.94],
      [17.36,7.13],[19.31,5.52],[19.41,2.71],[18.88,.14],[17.68,-2.42],[17.33,-4.69],
      [17.49,-7.12],[17.44,-10.91],[16.05,-12.52],[12.73,-12.44],[8.95,-12.47],
      [6.01,-11.44],[2.20,-11.38],[-.64,-11.33],[-2.02,-10.10],[-4.23,-10.10],
      [-7.91,-8.80],[-7.99,-7.57]],
    replacesBuildings:['NL.IMBAG.Pand.0177100000204342'],
    description:'Neogotische kerk met westtoren, hoge naaldspits met ingesnoerde voet, achtkantig traptorentje, lage zijbeuken en driezijdig gesloten koor.',
    realWorld:{
      address:'Van Dongenstraat 10, Broekland',construction:1912,architect:'Herman Kroes',
      aisleExpansion:1931,monumentStatus:'Gemeentelijk monument',bagFootprintM2:688.75,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,crossRidgeNapM:crossRidge,
      highestAhn6ReturnNapM:40.966,spireTipNapM:41.03,
    },
    sources:[
      'https://parochieheiligkruis.nl/broekland-historie/',
      'https://raalte.bestuurlijkeinformatie.nl/Document/View/70f46cbc-dd2e-4707-912e-9745fc3fcfe1',
      'https://raalte.bestuurlijkeinformatie.nl/Document/View/a6bb2f36-9866-440e-8126-d761af6785e1',
      'https://kerkfotografie.nl/heilige-marcellinus-broekland/',
      'https://www.destentor.nl/salland/wat-moet-er-gebeuren-met-pareltje-van-broekland-twee-studenten-van-saxion-broeden-op-nieuw-leven-voor-kerk~a54a5272/179501599/',
      'https://www.raalte.nl/gemeenteraad-keurt-bijdrage-nieuwe-plannen-h-marcellinuskerk-in-broekland-goed',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000204342',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
