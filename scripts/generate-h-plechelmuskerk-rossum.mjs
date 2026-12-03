import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'h-plechelmuskerk-rossum';
const origin = [259588,486024];
const angle = -30.40 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 27.25;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(53)));
}

const naveRidge = 44.52;
const navePlanes = [[-.001,1.040,41.895],[.001,-1.035,47.140]];
const nave = roofed(rect(-23.06,-6.02,12.49,10.96),navePlanes);
const southEaves = roofed(rect(-23.06,-7.04,12.49,-5.80),[[0,.494,38.839]]);
const northEaves = roofed(rect(-23.06,10.72,12.49,12.14),[[.001,-.476,41.408]]);
const gableVerge = roofed(rect(11.62,-5.99,12.60,10.96),
  navePlanes.map(([a,b,c])=>[a,b,c+.15]));

const transeptSouthPlanes = [[1.292,.002,38.438],[-1.295,-.009,43.976]];
const transeptNorthPlanes = [[1.297,.004,38.447],[-1.310,.003,43.995]];
const southArm = roofed(rect(-3.13,-9.54,8.17,.13),transeptSouthPlanes);
const northArm = roofed(rect(-3.06,5.10,8.18,14.70),transeptNorthPlanes);
const transeptGables = [
  roofed(rect(-3.19,-9.62,8.23,-9.18),transeptSouthPlanes.map(([a,b,c])=>[a,b,c+.19])),
  roofed(rect(-3.12,14.35,8.20,14.76),transeptNorthPlanes.map(([a,b,c])=>[a,b,c+.18])),
];

const choirRidge = 42.55;
const highChoirOutline = [[12.12,-2.83],[18.80,-2.83],[21.60,-1.85],
  [23.49,.40],[23.43,4.97],[21.20,7.77],[18.05,8.65],[12.10,8.65]];
const choir = roofed(highChoirOutline,[
  [-.018,.993,40.196],[-.015,-1.015,45.216],[-.985,-.007,59.67],
  [-.759,.579,53.96],[-.641,-.630,54.86],
]);
const lowChoirOutline = [[15.63,-3.39],[18.80,-4.55],[21.62,-4.01],[21.62,-2.85],
  [23.10,-2.47],[24.42,.51],[24.40,4.97],[21.89,8.40],
  [18.02,9.73],[15.81,10.06],[15.07,5.55]];
const lowChoir = roofed(lowChoirOutline,[[0,.503,34.99],[0,-.583,38.02],
  [-.357,.204,41.54],[-.363,-.309,42.80]]);

const northernVestry = roofed(rect(12.13,8.27,17.69,16.14),[
  [1.128,.002,17.42],[-1.142,-.001,51.25],
]);
const southernVestry = roofed(rect(11.27,-10.98,18.16,-2.28),[
  [1.130,.002,17.69],[-1.139,-.004,51.39],
]);
const aula = roofed(rect(-18.03,-14.99,-2.79,-6.45),[
  [.001,1.116,46.085],[.002,-1.119,21.393],
]);
const lowLinks = [
  box(7.43,12.07,base,12.20,14.56,z(29.83)),
  box(7.49,-9.55,base,11.38,-6.92,z(29.85)),
  box(16.42,-12.24,base,18.82,-8.70,z(31.23)),
  box(18.05,-12.54,base,19.12,-9.73,z(30.76)),
  box(17.60,-10.07,base,18.77,-2.62,z(30.76)),
  box(18.59,-5.95,base,21.62,-2.62,z(30.76)),
  box(21.54,-2.84,base,24.62,-.54,z(29.55)),
  box(-13.08,11.95,base,-7.60,13.13,z(30.11)),
];

function chapel(outline,eaves,shoulder,peak) {
  const centre = outline.reduce((sum,p)=>[sum[0]+p[0]/outline.length,
    sum[1]+p[1]/outline.length],[0,0]);
  const shoulderRing = outline.map(([x,y])=>[centre[0]+.73*(x-centre[0]),centre[1]+.73*(y-centre[1])]);
  return union([
    prism(outline,base,z(eaves+.03)),
    loft([[outline,eaves],[shoulderRing,shoulder]]),
    loft([[shoulderRing,shoulder-.10],[[peak],34.91]]),
  ]);
}
const northChapel = chapel([[-23.05,8.31],[-24.16,9.43],[-24.16,11.00],
  [-23.05,12.12],[-20.93,12.12],[-20.93,8.04]],31.15,32.14,[-21.99,10.11]);
const southChapel = chapel([[-23.07,-7.00],[-24.16,-5.88],[-24.16,-4.31],
  [-23.05,-3.20],[-20.93,-3.01],[-20.93,-7.00]],31.10,32.00,[-21.97,-5.17]);

const tc = [-21.67,2.54];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const tower = loft([
  [rect(-25.63,-1.47,-17.35,6.57),floor],
  [rect(-25.63,-1.47,-17.35,6.57),30.29],
  [towerRect(4.01,4.03),51.14],
]);
const towerCornice = loft([
  [towerRect(3.92,3.98),50.66],[towerRect(4.53,4.55),51.36],
  [towerRect(4.53,4.55),51.63],
]);
const pitchedBase = loft([[towerRect(4.51,4.53),51.59],[towerRect(2.40,2.38),52.83]]);
const tip = 65.23;
const needleCentre = [-21.71,2.54];
const spire = loft([[towerRect(2.46,2.45),52.57],[towerRect(2.19,2.18),53.97],
  [towerRect(.40,.39),63.02],[[needleCentre],tip]]);

// Het gemetselde klokkestoeltje staat boven de overgang van de schipnok naar de koorkap.
const gableProfile = [[1.45,z(43.19)],[3.64,z(43.19)],[3.64,z(46.13)],
  [3.26,z(46.79)],[2.55,z(47.44)],[1.84,z(46.80)],[1.45,z(46.13)]];
const bellGable = prism(gableProfile,11.28,12.55)
  .rotate([90,0,0]).rotate([0,0,90]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function edgeFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/len,-dx/len);
}

function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.46,.27),head-.62],
    [section(width*.45,-.08),head],
  ]);
}

const d = Math.SQRT1_2;
const navePiers = [
  ...[-17.85,-13.02,-7.64].map(x=>pier(face(x,12.13,0,1),.92,.93,33.42,35.42)),
  ...[-18.02,-13.03,-7.51].map(x=>pier(face(x,-7.04,0,-1),.92,.77,33.39,35.43)),
  pier(face(-3.05,14.65,-d,d),.93,.84,32.39,34.63),
  pier(face(8.15,14.65,d,d),.93,.84,32.42,34.62),
  pier(face(-3.11,-9.54,-d,-d),.93,.84,32.36,34.58),
  pier(face(8.17,-9.54,d,-d),.93,.84,32.39,34.54),
];
const choirPiers = [
  pier(face(18.80,-2.83,.20,-.98),.91,.54,35.74,36.98),
  pier(face(21.60,-1.85,.56,-.825),.94,.56,35.64,36.97),
  pier(face(23.41,.48,.96,-.28),.92,.56,35.61,36.90),
  pier(face(23.39,4.97,.94,.33),.92,.54,35.62,36.86),
  pier(face(21.21,7.75,.54,.84),.93,.54,35.42,36.76),
  pier(face(18.07,8.63,.18,.98),.91,.54,35.43,36.72),
  pier(face(24.40,.63,.95,-.31),.91,.51,31.49,32.85),
  pier(face(24.40,4.93,.95,.31),.91,.53,31.49,32.86),
  pier(face(21.91,8.37,.60,.80),.93,.49,31.35,32.65),
];

function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function arch(project,width,sill,spring,head,depth,pointed=true,extent=.56) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.49:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+flank*r],
    [.50*h,spring+.84*r],[0,head],[-.50*h,spring+.84*r],[-.88*h,spring+flank*r],
    [-h,spring]],depth,extent);
}
const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const west = face(-25.65,2.54,-1,0);
const belfryFaces = [face(-25.68,2.54,-1,0),face(-17.66,2.54,1,0),
  face(-21.67,-1.49,0,-1),face(-21.67,6.57,0,1)];
const cuts = [
  arch(west,3.61,27.67,30.17,32.11,.83),
  arch(west,2.06,28.08,29.52,30.04,1.19,false),
  recess(west,circle([0,36.97],1.45,24),.78),
  ...belfryFaces.flatMap(project=>[
    ...[-1.24,1.24].map(u=>arch(offset(project,u),1.31,44.30,46.17,47.20,.95)),
    recess(project,circle([0,48.69],.93,20),.26),
  ]),
  arch(face(11.28,2.55,-1,0),1.05,45.46,46.25,46.82,.33),
  arch(face(12.55,2.55,1,0),1.05,45.46,46.25,46.82,.33),
  ...[-16.45,-14.44,-11.75,-9.59,-6.32,-4.69,9.41,10.88].flatMap(x=>[
    arch(face(x,12.14,0,1),1.22,29.58,33.49,34.85,.52),
    arch(face(x,-7.04,0,-1),1.22,29.58,33.48,34.82,.53),
  ]),
  ...[-.72,2.19,5.16].flatMap((x,i)=>[
    arch(face(x,14.76,0,1),1.38,29.27,i===1?36.74:34.79,i===1?38.49:36.43,.63),
    arch(face(x,-9.62,0,-1),1.38,29.27,i===1?36.71:34.76,i===1?38.45:36.39,.63),
  ]),
  ...highChoirOutline.slice(1,6).map((p,i)=>
    arch(edgeFace(p,highChoirOutline[i+2]),1.31,33.63,36.26,37.10,.44)),
  ...lowChoirOutline.slice(5,8).map((p,i)=>
    arch(edgeFace(p,lowChoirOutline[i+6]),1.02,28.30,30.44,31.19,.46)),
  ...[13.39,14.88,16.33].flatMap((x,i)=>[
    arch(face(x,16.14,0,1),.92,28.84,i===1?31.41:30.54,i===1?32.00:31.05,.43),
    arch(face(x,-10.98,0,-1),.92,28.84,i===1?31.41:30.54,i===1?32.00:31.05,.43),
  ]),
  ...[face(-24.13,10.18,-1,0),face(-24.12,-5.10,-1,0),
    face(-22.62,12.12,0,1),face(-22.62,-7.00,0,-1)]
    .map(project=>arch(project,.95,28.55,29.94,30.65,.43)),
];

const entranceStep = box(-25.99,.91,base,-25.34,4.18,z(27.35));
const blank = union([nave,southEaves,northEaves,gableVerge,southArm,northArm,...transeptGables,choir,
  lowChoir,northernVestry,southernVestry,aula,...lowLinks,northChapel,southChapel,
  tower,towerCornice,pitchedBase,spire,bellGable,...navePiers,...choirPiers,entranceStep]);
const landmark = blank.subtract(union(cuts));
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
    name:'H. Plechelmuskerk (Rossum)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27.35,-2.10],[-27.10,.25],[-27.16,3.22],[-27.17,6.45],
      [-24.67,8.37],[-24.90,11.34],[-23.16,13.07],[-20.06,13.09],[-17.84,14.11],
      [-14.45,13.45],[-11.47,14.03],[-7.99,14.18],[-4.98,13.23],[-3.61,15.77],
      [-.17,15.67],[3.19,15.75],[6.79,16.50],[10.07,15.67],[12.03,17.21],
      [15.32,17.25],[18.82,16.57],[18.92,13.80],[18.89,10.58],[22.60,9.99],
      [25.27,7.03],[25.90,3.15],[25.81,.06],[18.42,-13.38],[15.13,-12.02],
      [11.77,-11.98],[8.93,-10.79],[5.86,-10.91],[2.60,-10.64],[-.54,-10.77],
      [-3.34,-15.99],[-6.93,-16.01],[-10.15,-15.97],[-13.55,-15.97],[-17.07,-15.91],
      [-18.96,-13.98],[-19.11,-10.22],[-20.56,-8.11],[-23.95,-7.87],[-25.05,-5.88]],
    replacesBuildings:['NL.IMBAG.Pand.1774100000241831'],
    description:'Kruiskerk van Clemens Hardeman met geknikte langskap, lager transept, vijfzijdig koor, twee westkapellen en een rechthoekige toren met terugliggende leien spits.',
    realWorld:{
      address:'Thijplein 3, Rossum',construction:'1939–1940, ingewijd 1941',architect:'Clemens Hardeman',
      monumentStatus:'Rijksmonument 511937',bagRegisteredYear:1925,bagFootprintM2:1152.54,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,choirRidgeNapM:choirRidge,
      highestAhn6ReturnNapM:64.395,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/511937',
      'https://www.geloofsgemeenschap-rossum.nl/gebouwen/r-k-plechelmuskerk-is-een-rijksmonument/',
      'https://commons.wikimedia.org/wiki/Category:Plechelmuskerk,_Rossum,_Dinkelland',
      'https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Rossum_-_20190959_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Zicht_op_de_noordoostgevel_van_de_kerk_met_de_omgeving_-_Rossum_-_20413883_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1774100000241831',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
