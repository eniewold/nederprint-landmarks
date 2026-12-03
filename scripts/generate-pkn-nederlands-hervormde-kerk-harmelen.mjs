import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pkn-nederlands-hervormde-kerk-harmelen';
const origin = [126027,455980];
const angle = 11.30 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.80;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(44)));
}

// Het brede eenbeukige schip en de lagere oostpartij volgen de gemeten dakvlakken.
const navePlanes = [[-.015,-1.231,17.050],[.059,1.245,19.050]];
const nave = roofed([[-20.11,-6.49],[-4.31,-7.07],[-.27,-6.98],
  [.05,6.11],[-18.02,6.13],[-18.68,6.14],[-19.42,5.04],[-19.68,3.54],
  [-19.93,2.50]],navePlanes);
const westChapel = roofed([[-20.24,4.62],[-19.66,4.43],[-19.75,2.94],
  [-16.49,2.56],[-16.44,6.13],[-18.59,6.12],[-19.38,5.12]],[
  [1.274,-.464,36.801],[-.015,-1.231,17.110],
]);
const choirPlanes = [[.010,-1.401,15.804],[-.040,1.422,18.320]];
const easternNave = roofed([[3.28,-4.71],[11.27,-4.65],[15.58,-4.58],
  [16.12,-4.27],[16.19,3.70],[15.75,3.99],[6.58,3.78],[3.32,3.79]],choirPlanes);
const choir = roofed([[14.22,-4.57],[15.59,-4.59],[16.16,-4.31],[18.15,-2.23],
  [18.43,-1.74],[18.44,1.19],[18.22,1.71],[16.22,3.69],
  [15.67,3.88],[14.22,3.86]],[
  ...choirPlanes,[-1.449,.193,37.579],[-.907,-1.044,28.882],[-1.115,1.055,33.579],
]);

const northWingPlanes = [[1.695,-.011,12.340],[-1.654,.040,21.288]];
const southWingPlanes = [[1.636,-.017,12.088],[-1.638,.037,21.674]];
const northWing = roofed([[-.81,5.32],[-.81,8.80],[-.64,11.59],[-.16,12.07],
  [6.26,12.04],[6.71,11.57],[6.65,8.54],[6.56,5.29],[6.53,-.42],[-.83,-.44]],
  northWingPlanes);
const southWing = roofed([[-.96,-11.65],[-1.05,-12.74],[-.55,-13.21],
  [6.10,-13.16],[6.53,-12.64],[6.54,-9.86],[6.66,-6.78],[6.59,.18],
  [-.91,.12]],southWingPlanes);
const northGable = roofed(rect(-.16,11.68,6.27,12.19),
  northWingPlanes.map(([a,b,c])=>[a,b,c+.12]));
const southGable = roofed(rect(-.55,-13.32,6.10,-12.77),
  southWingPlanes.map(([a,b,c])=>[a,b,c+.12]));
const transeptJunction = roofed(rect(-.42,-3.77,3.93,3.87),
  [[-.051,1.398,18.048],[-.018,-1.245,16.366]]);

const northPorch = roofed([[-4.20,6.08],[-.63,6.09],[-.65,8.81],[-4.20,8.80]],
  [[1.21,.006,11.45],[-1.28,-.002,5.48]]);
const southAddition = roofed([[-4.20,-6.76],[-4.22,-11.56],[-.94,-11.65],
  [-.94,-6.78],[-.35,-6.76]],[[1.115,-.031,9.108]]);
const eastAddition = roofed([[6.50,-9.85],[7.38,-9.85],[7.38,-9.29],[9.81,-9.27],
  [9.80,-7.14],[11.02,-7.09],[11.03,-4.51],[6.51,-4.51]],
  [[-1.025,.018,14.978]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function strip(f,u0,u1,d0,d1) {
  return [f(u0,d0),f(u1,d0),f(u1,d1),f(u0,d1)];
}
function buttress(f,width,reach,shoulder,head) {
  const section=(half,r)=>strip(f,-half,half,-.26,r);
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.47,reach*.48),shoulder+.46],
    [section(width*.47,reach*.48),head],
  ]);
}
const supports = [
  ...[-13.98,-10.61,-7.31].map(x=>
    buttress(face(x,6.13,0,1),.93,.96,6.99,10.43)),
  ...[-17.36,-14.50,-11.13,-7.62,-4.18].map(x=>
    buttress(face(x,-6.62-.034*(x+17.36),0,-1),.93,1.01,6.79,10.45)),
  ...[9.73,12.64,15.05].map(x=>
    buttress(face(x,3.83,0,1),.94,.97,7.36,11.51)),
  buttress(face(12.54,-4.64,0,-1),.93,1.02,7.35,11.49),
  ...[
    [18.41,1.47,.90,.43],[18.34,-2.00,.92,-.40],[16.03,3.91,.54,.84],
    [15.96,-4.49,.47,-.88],[-.56,-13.09,-.50,-.86],[6.08,-13.05,.55,-.84],
    [-.56,12.02,-.52,.85],[6.31,11.95,.59,.79],[6.64,8.40,1,0],
  ].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),.93,.94,7.38,11.45)),
];
function dormer(x) {
  return loft([[rect(x-.57,2.96,x+.57,4.20),11.38],
    [rect(x-.57,2.99,x+.57,4.15),14.10],
    [[[x,2.98],[x,4.14]],14.90]]);
}
const dormers = [-12.87,-7.85].map(dormer);

const tc = [-17.72,-.55];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = loft([
  [rect(-20.78,-3.32,-14.60,2.98),floor],
  [rect(-20.78,-3.32,-14.60,2.98),10.85],
  [towerRect(3.12,3.19),11.64],
]);
const upperTower = loft([
  [towerRect(3.09,3.08),11.42],[towerRect(3.10,3.13),21.28],
]);
// De stenen galerij is als massieve rand uitgevoerd.
const cornice = loft([
  [towerRect(3.09,3.12),20.50],[towerRect(3.53,3.59),21.24],
  [towerRect(3.53,3.59),21.70],[towerRect(3.46,3.53),22.10],
]);
const spireFoot = loft([
  [towerRect(3.06,3.10),21.92],[towerOct(2.07),25.85],[towerOct(1.95),26.42],
]);
const spireTip = 40.12;
const spire = loft([[towerOct(1.96),26.29],[towerOct(1.72),28.28],
  [towerOct(1.34),31.24],[towerOct(1.03),33.47],[towerOct(.53),36.30],
  [towerOct(.28),38.81],[[tc],spireTip]]);

const towerFaces = [face(-20.82,-.55,-1,0),face(-14.62,-.55,1,0),
  face(-17.72,-3.68,0,-1),face(-17.72,2.58,0,1)];
function clockGable(f) {
  return loft([
    [strip(f,-1.27,1.27,-.88,.18),21.66],
    [strip(f,-1.22,1.22,-.78,.26),22.23],
    [strip(f,-.74,.74,-.70,.22),23.16],
    [[f(0,-.57),f(0,.14)],23.85],
  ]);
}
const clockGables = towerFaces.map(clockGable);
const westFace = face(-20.78,-.17,-1,0);
const gate = loft([
  [strip(westFace,-1.66,1.66,-.20,.12),floor],
  [strip(westFace,-1.66,1.66,-.33,.25),5.91],
  [[westFace(0,-.40),westFace(0,.23)],8.99],
]);

function recess(f,u,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.23*d)])));
}
function arch(f,u,width,sill,spring,head,depth,pointed=true) {
  const w=width/2,r=head-spring;
  const mid=pointed?.69:.88;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[mid*w,spring+.59*r],
    [0,head],[-mid*w,spring+.59*r],[-w,spring]],depth);
}
const towerDetails = [
  arch(westFace,0,1.86,1.88,4.64,6.61,.39),
  arch(westFace,0,1.40,12.01,14.27,15.53,.28,false),
  arch(westFace,0,.91,8.68,9.78,10.20,.23,false),
  ...towerFaces.map(f=>arch(f,0,1.46,17.74,19.31,20.18,.37,false)),
  ...towerFaces.map(f=>recess(f,0,circle([0,22.86],.67,12),.18)),
];
const southWall = face(-11.57,-6.82,0,-1);
const northWall = face(-11.53,6.13,0,1);
const naveWindows = [
  ...[-7.17,-4.44,-1.14,2.22,5.60].map(u=>arch(southWall,u,1.75,4.24,7.76,9.82,.33)),
  ...[-5.78,-2.57,.74,4.52].map(u=>arch(northWall,u,1.78,4.31,7.61,9.66,.35)),
];
const transeptWindows = [
  arch(face(2.81,12.19,0,1),0,3.16,4.95,9.67,12.14,.42),
  arch(face(2.82,-13.32,0,-1),0,3.24,4.68,9.56,12.06,.43),
  arch(face(-2.41,8.80,0,1),0,1.59,1.72,4.02,5.56,.36),
];
const choirWindows = [
  [18.44,-.28,1,0],[17.31,2.62,.70,.70],[17.28,-3.16,.71,-.70],
  [13.96,3.87,0,1],[10.78,3.84,0,1],[13.84,-4.62,0,-1],
].map(([x,y,nx,ny])=>arch(face(x,y,nx,ny),0,1.79,4.70,8.50,10.58,.36));

const whole = union([nave,westChapel,easternNave,choir,northWing,southWing,northGable,southGable,
  transeptJunction,northPorch,southAddition,eastAddition,...supports,...dormers,
  baseTower,upperTower,cornice,spireFoot,spire,...clockGables,gate]);
const landmark = whole.subtract(union([...towerDetails,...naveWindows,...transeptWindows,...choirWindows]));
const parts=landmark.decompose();
if(landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(landmark,base);
if(unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'PKN Nederlands Hervormde Kerk (Harmelen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22.50,-6.71],[-22.38,-3.66],[-22.35,-.65],[-22.31,2.38],
      [-22.26,5.40],[-20.70,8.15],[-17.56,8.60],[-14.64,8.75],[-11.75,8.74],
      [-8.80,8.72],[-5.84,8.61],[-2.90,9.95],[-2.40,12.95],[-.36,14.36],
      [2.77,14.48],[5.91,14.49],[8.46,13.50],[8.31,10.62],[8.53,7.70],
      [11.11,6.28],[14.17,6.26],[17.13,6.35],[19.68,4.52],[20.54,1.64],
      [20.52,-1.39],[19.33,-4.33],[17.07,-6.80],[14.01,-7.21],[11.94,-9.22],
      [9.51,-11.05],[8.42,-14.47],[5.14,-14.82],[2.12,-14.79],[-.94,-14.96],
      [-3.88,-13.12],[-5.60,-10.62],[-8.37,-9.54],[-11.40,-9.43],[-14.41,-9.31],
      [-17.43,-9.22],[-20.46,-8.70]],
    replacesBuildings:['NL.IMBAG.Pand.0632100000021285'],
    description:'Laatgotische eenbeukige kruiskerk met breed schip, halfingebouwde westtoren, stenen galerij en driehoekige klokopbouwen.',
    realWorld:{
      address:'Kerkplein 1, Harmelen',construction:'circa 15e eeuw',fire:1900,
      rebuilding:'1901–1902',rebuildingArchitects:'E.G. en J.C. Wentinck',
      monumentStatus:'Rijksmonument 20825',bagFootprintM2:589.35,groundNapM:groundNap,
      naveRidgeNapM:18.23,highestAhn5SpireReturnNapM:41.106,spireTipNapM:spireTip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/20825',
      'https://www.hervormd-harmelen.nl/onze-gemeente/geschiedenis-en-kerkgebouw.html',
      'https://rhcrijnstreek.nl/bronnen/lokale-historie/woerden/harmelen/nederlands-hervormde-kerk-2/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Harmelen',
      'https://www.reliwiki.nl/index.php/Harmelen,_Kerkplein_1_-_Hervormde_Kerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0632100000021285',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
