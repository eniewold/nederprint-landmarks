import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-lopik';
const origin = [124772,443071];
const angle = 6.96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .89;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap]) => ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function ridgeAcross(x,nap,left,right = left) {
  return [[left,0,nap-left*x],[-right,0,nap+right*x]];
}

const naveRidge = 15.68;
const westRoof = [[0,1.34,15.58],[0,-1.40,15.69]];
const eastRoof = [[-.004,1.444,15.551],[.027,-1.397,15.592]];
const westNave = roofed(rect(-14.19,-6.28,-6.02,5.69),westRoof);
const crossingNave = roofed(rect(-9.24,-4.48,8.98,4.43),eastRoof);
const choir = roofed([[8.41,-4.48],[9.81,-4.48],[12.84,-1.96],
  [12.85,1.48],[9.52,3.82],[9.37,4.43],[8.41,4.43]],[
  ...eastRoof,[-1.67,.082,30.195],[-.943,-1.364,24.056],[-.677,1.032,20.231],
]);

const transeptRidge = 15.75;
const transeptRoof = ridgeAcross(-3.13,transeptRidge,1.57,1.47);
const northArm = roofed([[-7.66,4.95],[1.36,4.81],[1.36,10.82],[-6.79,10.84],
  [-6.79,5.92],[-7.66,5.92]],transeptRoof);
const southArm = roofed([[-7.66,-6.58],[-6.96,-6.58],[-6.96,-11.04],
  [1.32,-11.04],[1.32,-4.39],[-7.66,-4.39]],transeptRoof);
const northCrossing = roofed(rect(-7.65,3.23,1.34,5.40),transeptRoof);

const northLink = roofed([[.99,4.32],[3.55,4.32],[3.55,9.43],[1.36,9.43],
  [1.36,10.06],[.96,10.52]],[[-.001,0,6.20]]);
const northAnnex = roofed([[2.31,4.25],[9.24,4.25],[9.26,12.10],[3.40,12.10],
  [3.40,9.42],[3.00,9.42],[3.00,5.32],[2.31,5.32]],
  ridgeAcross(6.11,10.84,1.49));
const southLink = roofed([[1.25,-7.07],[4.17,-7.07],[4.16,-4.48],
  [8.98,-4.48],[8.98,-4.13],[1.25,-4.13]],[[-.157,.076,5.058]]);

const tower = [-12.83,-.18];
const towerFoot = rect(-14.19,-1.62,-11.49,1.26);
const towerTop = rect(-14.19,-1.56,-11.51,1.20);
const towerCornice = rect(-14.46,-1.79,-11.27,1.43);
const steeple = loft([[towerFoot,11.50],[towerFoot,17.92],[towerTop,19.36]]);
const cornice = loft([[towerTop,18.96],[towerCornice,19.31],[towerCornice,19.55]]);
const tip = 24.18;
const spire = loft([[towerCornice,19.50],[rect(-13.59,-.98,-12.07,.62),21.28],
  [rect(-13.20,-.56,-12.46,.20),22.82],[[tower],tip]]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}
function edgeFace(a,b) {
  const dx = b[0]-a[0], dy = b[1]-a[1];
  const length = Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}
function buttress(surface,u,width,depth,head) {
  const w = width/2;
  const section = (half,rear,front) => [
    surface(u-half,rear),surface(u+half,rear),surface(u+half,front),surface(u-half,front),
  ];
  return loft([[section(w,-.26,depth),floor],[section(w,-.26,depth),head-.68],
    [section(.89*w,-.23,.17),head]]);
}
function corner(x,y,dx,dy,height) {
  return buttress(face(x,y,dx,dy),0,.92,.79,height);
}
const q = Math.SQRT1_2;
const buttresses = [
  corner(-6.92,-10.88,-q,-q,8.97),corner(1.23,-10.95,q,-q,9.04),
  corner(-6.75,10.74,-q,q,9.09),corner(1.26,10.73,q,q,8.95),
  buttress(face(9.47,-4.36,0,-1),0,.89,.84,8.80),
  corner(12.71,-1.95,q,-q,8.72),corner(12.72,1.57,q,q,8.73),
];

function niche(surface,u,profile,depth) {
  return hull([-depth,.32].flatMap(d=>profile.map(([v,nap])=>[...surface(u+v,d),z(nap+1.24*d)])));
}
function pointed(surface,u,width,sill,spring,head,depth) {
  const w = width/2, r = head-spring;
  return niche(surface,u,[[-w,sill],[w,sill],[w,spring],[.64*w,spring+.58*r],
    [0,head],[-.64*w,spring+.58*r],[-w,spring]],depth);
}
function rectangle(surface,u,width,bottom,top,depth) {
  const w = width/2;
  return niche(surface,u,[[-w,bottom],[w,bottom],[w,top],[-w,top]],depth);
}
const west = face(-14.19,-.18,-1,0);
const southNave = face(-10.88,-6.28,0,-1);
const northNave = face(-10.88,5.69,0,1);
const southTransept = face(-3.05,-11.04,0,-1);
const northTransept = face(-3.04,10.83,0,1);
const southChoir = face(6.32,-4.48,0,-1);
const choirFaces = [
  edgeFace([9.81,-4.48],[12.84,-1.96]),edgeFace([12.84,-1.96],[12.85,1.48]),
  edgeFace([12.85,1.48],[9.52,3.82]),
];
const bellFaces = [face(-14.22,-.18,-1,0),face(-11.49,-.18,1,0),
  face(-12.83,-1.59,0,-1),face(-12.83,1.23,0,1)];
const cuts = [
  pointed(west,0,1.21,1.83,5.00,5.53,.28),
  ...[-1.65,1.54].map(u=>pointed(southNave,u,1.11,3.33,5.95,6.90,.24)),
  ...[-1.60,1.62].map(u=>pointed(northNave,u,1.16,3.28,6.17,7.15,.24)),
  pointed(northTransept,0,2.52,2.73,9.01,11.70,.30),
  pointed(southTransept,0,2.36,2.66,8.79,11.55,.30),
  ...[-1.36,1.36].map(u=>pointed(southChoir,u,1.39,4.22,7.01,8.50,.24)),
  ...choirFaces.map(f=>pointed(f,0,1.68,2.73,7.02,8.56,.29)),
  ...bellFaces.map(f=>rectangle(f,0,1.25,16.75,18.44,.22)),
  rectangle(face(5.96,12.10,0,1),-.87,1.07,2.61,4.26,.17),
  rectangle(face(5.96,12.10,0,1),.87,1.07,2.61,4.26,.17),
];

const volume = union([westNave,crossingNave,choir,northArm,southArm,northCrossing,
  northLink,northAnnex,southLink,steeple,cornice,spire,...buttresses]);
const landmark = volume.subtract(union(cuts));
const parts = landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported = downFaces(landmark,base);
if (unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Hervormde Kerk (Lopik)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15.45,-5.30],[-15.47,-2.62],[-15.51,.01],[-15.45,2.65],[-15.48,5.25],
      [-12.94,7.04],[-10.28,7.06],[-8.12,8.51],[-7.10,12.82],[-4.34,12.15],[-1.75,12.18],
      [.94,12.55],[4.50,13.43],[6.76,13.45],[9.05,13.41],[10.61,11.14],[10.59,8.02],
      [10.77,5.49],[13.17,3.81],[14.15,.74],[14.16,-.95],[13.30,-3.96],[10.11,-6.32],
      [6.66,-5.80],[3.60,-8.34],[1.47,-12.72],[-1.14,-12.41],[-3.73,-12.41],[-6.43,-12.54],
      [-8.32,-10.09],[-8.64,-7.65],[-10.76,-7.66],[-13.44,-7.63]],
    replacesBuildings:['NL.IMBAG.Pand.0331100000259073'],
    description:'Eenbeukige laatgotische kruiskerk met veelzijdig koor, twee dwarsarmen en de vierkante westtoren met piramidespits uit de negentiende eeuw.',
    realWorld:{
      address:'Dorpstraat 32, Lopik',constructionFrom:1464,constructionTo:1469,
      westFrontFrom:1818,monumentStatus:'Rijksmonument 26233',bagFootprintM2:426.48,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,transeptRidgeNapM:transeptRidge,
      highestAhn5SpireReturnNapM:23.90,estimatedSpireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/26233',
      'https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/lopik/nederlands-hervormde-kerk/',
      'https://www.hervormdlopik.nl/weetwaarjeloopt',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Lopik',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000259073',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
