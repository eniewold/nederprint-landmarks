import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pancratiuskerk-haaksbergen';
const origin = [247724, 463805];
const angle = -10.7 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 26.84;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap]) => ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline, base,z(82)));
}

const naveRidge = 44.52;
const navePlanes = [[-.002,1.651,47.932],[-.001,-1.636,41.094]];
const choirWall = [[16.29,-7.00],[22.33,-3.02],[22.32,-.64],[18.73,2.96],[16.27,2.96]];
const nave = roofed([[-14.64,-6.93],[15.42,-7.01],...choirWall,[16.17,3.25],
  [-14.74,3.22]],[
  ...navePlanes,[-1.064,-1.169,60.1],[-1.643,-.035,72.656],[-1.286,.960,68.445],
]);

const southPlanes = [[-.010,1.236,52.538],[.018,-1.194,28.793],[1.361,-.034,62.205]];
const southAisle = roofed([[-19.92,-13.51],[16.28,-13.24],[16.07,-6.76],
  [-19.90,-6.57]],southPlanes);
const southChoirWall = [[15.26,-13.27],[16.24,-13.25],[19.40,-11.70],
  [19.55,-7.03],[16.02,-6.99]];
const southChoir = roofed([[13.75,-13.29],...southChoirWall,[13.75,-6.94]],[
  ...southPlanes,[-1.112,.029,56.482],[-.824,.783,59.746],[-.805,-1.013,42.293],
]);
const southWestCorner = roofed([[-20.85,-13.96],[-19.76,-13.12],[-19.70,-7.80],
  [-17.15,-7.72],[-17.13,-13.68],[-19.65,-13.67]],
southPlanes);
const southThreshold = roofed([[7.11,-15.01],[13.07,-14.86],[13.11,-13.13],
  [7.09,-13.10]],[[.006,.64,42.54]]);

const northPlanes = [[-.003,1.710,31.710],[-.001,-1.659,51.232],[1.646,.044,67.815]];
const northAisle = roofed([[-19.87,1.83],[9.90,2.97],[10.23,9.91],
  [-19.87,9.93]],northPlanes);
const northChoirWall = [[10.14,9.95],[14.07,7.46],[15.70,6.42],[16.26,2.83]];
const northChoir = roofed([[8.76,9.95],...northChoirWall,[8.73,2.95]],[
  ...northPlanes,[-1.101,-1.108,57.274],[-.259,-1.470,50.047],
  [-1.258,-.890,60.181],[-1.159,.953,49.655],
]);
const northWest = roofed([[-19.50,8.13],[-8.37,8.79],[-8.42,15.26],
  [-19.42,15.34],[-20.07,13.50],[-20.09,10.92]],[
  [.005,-1.657,62.153],[-.002,1.677,21.726],[1.462,-.408,71.244],[-1.628,.019,22.492],
]);
const baptismWall = [[-21.38,11.44],[-20.57,10.82],[-19.12,10.83],
  [-18.93,13.61],[-20.17,13.59],[-21.38,12.95]];
const baptistry = union([
  prism(baptismWall,base,z(34.15)),
  hull([...ring3(baptismWall,z(34.10)),[-19.46,12.11,z(38.26)]]),
]);

const sacristy = roofed([[19.32,-14.60],[26.10,-14.51],[25.91,-6.65],
  [19.40,-6.91]],[[1.677,0,-2.934],[-1.679,.029,73.59]]);
const vestryLinks = [
  roofed([[16.88,-14.41],[19.42,-14.28],[19.45,-11.51],[16.84,-11.56]],
    [[-.04,.055,31.07]]),
  roofed([[19.19,-7.08],[25.95,-7.06],[25.87,-6.31],[22.98,-4.04],
    [20.29,-4.50],[19.27,-5.22]],[[.013,.001,29.254]]),
];

const towerBounds = [-22.04,-5.96,-14.13,1.91];
const towerRect = (inset=0) => {
  const [x0,y0,x1,y1] = towerBounds;
  return rect(x0+inset,y0+inset,x1-inset,y1-inset);
};
const stages = [[0,floor,34.70],[.11,34.57,40.90],[.24,40.77,46.84],[.32,46.70,50.10]];
const tower = stages.map(([inset,sill,head]) => loft([
  [towerRect(inset),sill],[towerRect(inset),head-.37],
  [towerRect(inset-.17),head-.11],[towerRect(inset-.16),head],
]));

// De spiltrap zit tegen de zuidelijke torenmuur en blijft afleesbaar boven het zijbeukdak.
const stairs = loft([
  [rect(-17.40,-6.57,-14.30,-5.67),floor],
  [rect(-17.36,-6.49,-14.31,-5.67),46.12],
  [rect(-17.28,-6.39,-14.36,-5.61),46.80],
]);

const tc = [-18.26,-2.29];
const oct = (center,half) => circle(center,half/Math.cos(Math.PI/8),8,Math.PI/8);
const spireTip = 76.22;
const towerSpire = union([
  loft([[towerRect(.22),49.77],[oct(tc,3.02),52.74]]),
  loft([[oct(tc,3.02),52.70],[oct(tc,2.55),56.15]]),
  loft([[oct(tc,2.55),56.11],[oct(tc,1.96),61.56],
    [oct(tc,.99),67.45],[oct(tc,.47),72.98],[[tc],spireTip]]),
]);

const turretCentre = [11.77,-2.08];
const turretBase = half => rect(turretCentre[0]-half,turretCentre[1]-half,
  turretCentre[0]+half,turretCentre[1]+half);
const turretTip = 53.73;
const turret = union([
  loft([[turretBase(.92),42.48],[turretBase(.88),47.14],[turretBase(1.02),47.57]]),
  loft([[turretBase(.99),47.52],[oct(turretCentre,.53),49.06],
    [[turretCentre],turretTip]]),
]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx = b[0]-a[0];
  const dy = b[1]-a[1];
  const length = Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}

function pier(project,width,reach,shoulder,head) {
  const profile = (half,front) => [project(-half,-.39),project(half,-.39),
    project(half,front),project(-half,front)];
  return union([
    loft([[profile(width/2,reach),floor],[profile(width/2,reach),shoulder-.47],
      [profile(width/2,.72*reach),shoulder]]),
    loft([[profile(width*.46,.72*reach),shoulder-.04],
      [profile(width*.46,.72*reach),head-.95],
      [profile(width*.43,-.15),head]]),
  ]);
}

const southPiers = [[-13.95,-13.55],[-8.74,-13.50],[-3.46,-13.43],
  [2.07,-13.33],[7.54,-13.27],[12.68,-13.27],[16.26,-13.20]];
const northPiers = [-7.71,-3.27,1.96,7.36];
const wingPiers = [-18.90,-14.04,-9.24];
const endPiers = [
  pier(face(-20.09,-13.61,-Math.SQRT1_2,-Math.SQRT1_2),1.04,1.00,30.05,34.09),
  pier(face(-19.89,-9.58,-1,0),1.04,.66,30.22,34.57),
  pier(face(-19.86,9.64,-1,0),1.05,.48,30.55,35.04),
  pier(face(-19.40,14.54,-1,0),.99,.64,30.55,35.05),
  pier(face(23.01,-3.77,.72,-.694),1.08,.56,31.15,35.16),
  pier(face(22.28,-.35,.72,.694),1.03,1.06,31.06,35.13),
  pier(face(19.04,2.76,.72,.694),1.03,.86,31.04,35.28),
  pier(face(14.03,7.52,.47,.883),1.10,.81,31.23,34.51),
  pier(face(15.73,6.49,.47,.883),1.04,.86,31.02,34.63),
];
const buttresses = [
  ...southPiers.map(([x,y])=>pier(face(x,y,0,-1),1.13,1.53,30.38,35.51)),
  ...northPiers.map(x=>pier(face(x,9.90,0,1),1.10,1.46,31.59,35.35)),
  ...wingPiers.map(x=>pier(face(x,15.28,0,1),1.00,.84,30.92,35.00)),
  ...endPiers,
];

function recess(project,profile,depth) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.25*d)])));
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.81*h,spring+.49*r],
    [.46*h,spring+.83*r],[0,head],[-.46*h,spring+.83*r],[-.81*h,spring+.49*r],[-h,spring]],depth);
}

function clock(project,centre,radius,depth) {
  const profile = circle([0,centre],radius,16,Math.PI/16);
  return hull([[-depth,-.144],[.52,-.144]].flatMap(([d,slope])=>
    profile.map(([u,nap])=>[...project(u,d+slope*(nap-centre)),z(nap+1.27*d)])));
}

const towerFaces = [face(-21.75,-2.03,-1,0),face(-14.45,-2.03,1,0),
  face(-18.10,-5.65,0,-1),face(-18.10,1.58,0,1)];
const clockFaces = [face(tc[0]-2.93,tc[1],-1,0),face(tc[0]+2.98,tc[1],1,0),
  face(tc[0],tc[1]-2.93,0,-1),face(tc[0],tc[1]+2.93,0,1)];

function roofDormer(x,y,sill,shoulder,tip) {
  const outline = rect(x-.54,y-.49,x+.54,y+.49);
  return union([
    prism(outline,z(sill),z(shoulder)),
    hull([...ring3(outline,z(shoulder-.04)),[x,y,z(tip)]]),
  ]);
}
const dormers = [
  roofDormer(17.25,.84,38.00,41.73,43.04),
  roofDormer(17.36,-5.04,37.78,41.54,42.84),
  roofDormer(24.33,-12.07,30.50,34.02,35.02),
  roofDormer(24.33,-8.93,30.56,34.02,35.02),
  roofDormer(-16.43,13.65,37.41,40.93,42.00),
  roofDormer(-11.49,13.63,37.41,40.84,41.95),
];

const solid = union([nave,southAisle,southChoir,southWestCorner,southThreshold,
  northAisle,northChoir,northWest,baptistry,sacristy,...vestryLinks,
  ...tower,stairs,towerSpire,turret,...buttresses,...dormers]);

const cuts = [
  ...[-16.47,-11.33,-6.10,-.72,4.78,10.11,14.68].map((x,i)=>
    arch(face(x,-13.56+.042*i,0,-1),i===5?2.36:2.48,29.43,33.24,35.32,.65)),
  ...[-5.73,-.60,4.64].map(x=>arch(face(x,9.92,0,1),2.40,29.67,32.85,34.49,.63)),
  ...[-16.50,-11.57].map(x=>arch(face(x,15.30,0,1),2.18,30.19,33.89,35.67,.66)),
  arch(face(-19.91,-11.01,-1,0),2.33,29.65,33.54,35.51,.63),
  arch(face(-19.87,6.94,-1,0),2.23,29.59,33.32,35.19,.67),
  arch(face(-21.32,12.17,-1,0),1.40,30.19,32.20,33.51,.54),
  ...choirWall.slice(0,4).filter((_,i)=>i!==3).map((a,i)=>arch(edgeFace(a,choirWall[i+1]),
    1.80,30.39,34.39,36.03,.59)),
  arch(edgeFace(northChoirWall[0],northChoirWall[1]),2.13,29.87,33.63,35.18,.64),
  arch(edgeFace(southChoirWall[1],southChoirWall[2]),1.62,29.53,32.69,34.18,.52),
  ...[-2.05,0,2.00].map(u=>arch(face(22.70+u,-14.55,0,-1),u===0?1.04:.90,
    28.63,u===0?32.06:31.06,u===0?33.59:32.08,.53)),
  arch(face(-22.04,-2.03,-1,0),2.62,27.09,31.13,33.20,.60),
  ...towerFaces.map(p=>arch(p,2.28,41.47,44.50,46.43,.68)),
  ...towerFaces.map(p=>arch(p,1.81,47.24,48.53,49.61,.56)),
  ...clockFaces.map(p=>clock(p,53.42,.97,.28)),
  ...[face(12.65,-2.08,1,0),face(10.89,-2.08,-1,0),
    face(11.77,-1.19,0,1),face(11.77,-2.97,0,-1)].map(p=>arch(p,.94,45.21,46.33,46.94,.27)),
];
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
    name:'Pancratiuskerk (Haaksbergen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23.6,-7.3],[-23.5,-4.1],[-23.5,-.5],[-23.3,3.2],[-21.3,4.3],
      [-21.2,7.6],[-22.3,10.6],[-23,13.0],[-21.1,16.0],[-18.7,17.4],[-14.0,17.3],
      [-9.1,17.6],[-6.4,15.2],[-6.3,12.0],[-3.1,12.6],[2.0,12.8],[7.4,12.8],
      [10.5,12.0],[14.8,9.9],[17.9,8.3],[19.4,5.6],[23.8,2.1],[24.8,-1.4],[25.1,-4.2],
      [27.2,-6.1],[27.5,-9.3],[27.5,-13.0],[26.3,-16.2],[22.3,-16.2],[18.5,-15.9],
      [15.9,-16.6],[12.3,-16.6],[8.2,-16.6],[4.3,-15.2],[2.0,-16.2],[-3.7,-16.6],
      [-8.7,-16.6],[-13.7,-16.7],[-17.7,-15.5],[-21.2,-16.0],[-22.7,-13.6],[-21.3,-9.8]],
    replacesBuildings:['NL.IMBAG.Pand.0158100000018586'],
    description:'Driebeukige hallenkerk met vierledige westtoren, ingesnoerde achtzijdige spits, dakruiter en driezijdig gesloten koren.',
    realWorld:{
      address:'Markt 9, Haaksbergen',construction:'Middeleeuws, westtoren 1565, vergroot in 1888',
      monumentStatus:'Rijksmonumenten 18873 (kerk) en 18874 (toren)',extensionArchitect:'Alfred Tepe',
      bagFootprintM2:1086.32,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      highestAhn4ReturnNapM:76.687,highestAhn6ReturnNapM:68.073,
      publishedTowerHeightM:48,spireTipNapM:spireTip,roofTurretTipNapM:turretTip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18873',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18874',
      'https://www.historischekringhaaksbergen.nl/foto-vd-week/2024-06-15_mip_collectie_deel_06/',
      'https://www.rkzuidoosttwente.nl/locatie/pancratiuskerk/historie-1777',
      'https://www.dbnl.org/tekst/kuil005prov01_01/kuil005prov01_01_0013.php',
      'https://commons.wikimedia.org/wiki/Category:Pancratiuskerk,_Haaksbergen',
      'https://www.haaksbergennatuurlijk.nl/wat-te-doen/cultuur-erfgoed/1349-pancratiuskerk/',
      'https://kerkdienstgemist.nl/stations/2326-Pancratiuskerk-Haaksbergen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0158100000018586',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
