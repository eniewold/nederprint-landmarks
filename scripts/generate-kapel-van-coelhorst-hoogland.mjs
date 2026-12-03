import { downFaces, hull, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kapel-van-coelhorst-hoogland';
const origin = [152312,466176];
const angle = -.96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.38;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

// Dwarsprofiel uit AHN5, langs de lengteas doorgetrokken tussen de puntgevels.
const ridge = 11.55;
const profile = [[-4.90,floor],[-4.90,6.69],[-.44,ridge],[4.18,6.53],[4.18,floor]];
function along(profile,x0,x1) {
  return hull([x0,x1].flatMap(x=>profile.map(([y,nap])=>[x,y,z(nap)])));
}
const chapel = along(profile,-5.14,5.28);
const gableProfile = [[-4.90,floor],[-4.90,6.76],[-.88,11.38],
  [-.88,11.81],[.02,11.81],[.02,11.38],[4.18,6.62],[4.18,floor]];
const west = along(gableProfile,-5.18,-4.88);
const east = along(gableProfile,5.04,5.32);
const step = loft([
  [rect(-5.96,-1.43,-5.06,.53),floor],
  [rect(-5.96,-1.43,-5.06,.53),2.51],
  [rect(-5.58,-1.38,-5.06,.48),2.69],
]);

// De houten dakruiter staat aan de westzijde van de nok.
const tower = [-3.75,-.53];
const rooflet = (halfX,halfY)=>rect(tower[0]-halfX,tower[1]-halfY,tower[0]+halfX,tower[1]+halfY);
const belfry = loft([[rooflet(.74,.67),10.32],[rooflet(.74,.67),12.92]]);
const belfryCornice = loft([
  [rooflet(.74,.67),12.65],[rooflet(.86,.80),12.86],[rooflet(.86,.80),13.01],
]);
const tip = 15.43;
const spire = loft([[rooflet(.85,.79),12.94],[rooflet(.46,.43),13.47],
  [rooflet(.20,.20),14.48],[[tower],tip]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function recess(f,u,profile,depth,extent=.44) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.24*d)])));
}
function pointed(f,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[.69*w,spring+.59*r],
    [0,head],[-.69*w,spring+.59*r],[-w,spring]],depth);
}
const westFace = face(-5.18,-.43,-1,0);
const eastFace = face(5.32,-.43,1,0);
const southFace = face(.07,-4.90,0,-1);
const northFace = face(.07,4.18,0,1);
const portals = [
  pointed(westFace,0,1.67,2.65,4.85,5.70,.31),
  ...[-1.88,1.88].map(u=>pointed(eastFace,u,.91,4.28,5.46,6.04,.22)),
  recess(eastFace,0,[[0,6.37],[.44,6.81],[0,7.27],[-.44,6.81]],.16),
];
const sideWindows = [southFace,northFace].flatMap(f=>
  [-2.04,2.09].map(u=>pointed(f,u,.92,4.43,5.42,5.93,.27)));
const towerFaces = [face(-4.49,-.53,-1,0),face(-3.01,-.53,1,0),
  face(-3.75,-1.20,0,-1),face(-3.75,.14,0,1)];
const towerCuts = towerFaces.map(f=>pointed(f,0,.91,11.69,12.41,12.73,.17));

const solid = union([chapel,west,east,step,belfry,belfryCornice,spire]);
const landmark = solid.subtract(union([...portals,...sideWindows,...towerCuts]));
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
    name:'Kapel van Coelhorst (Hoogland)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-6.50,-4.81],[-6.54,-2.61],[-6.50,-.43],[-6.51,1.74],[-6.50,3.98],
      [-4.47,5.37],[-2.15,5.42],[.12,5.48],[2.43,5.45],[4.69,5.37],[6.58,4.01],
      [6.63,1.79],[6.58,-.46],[6.61,-2.69],[6.59,-4.92],[4.71,-6.18],[2.39,-6.21],
      [.07,-6.21],[-2.25,-6.21],[-4.56,-6.18]],
    replacesBuildings:['NL.IMBAG.Pand.0307100000338534'],
    description:'Rechthoekige gepleisterde kapel met zadeldak tussen puntgevels, spitsboogvensters en houten dakruiter bij het westelijke portaal.',
    realWorld:{
      address:'Coelhorsterweg 35, Hoogland',firstDocumented:1363,
      roofAndEndGables:1759,restored:2002,monumentStatus:'Rijksmonument 38592',
      bagFootprintM2:94.58,groundNapM:groundNap,ridgeNapM:ridge,
      highestAhn5SpireReturnNapM:15.26,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38592',
      'https://www.kapelvancoelhorst.nl/geschiedenis/',
      'https://www.kapelvancoelhorst.nl/renovatiefotos/',
      'https://historisch-amersfoort.nl/wp-content/uploads/2024/07/Flehite-Jaarboek-2003-103-114-jaaroverzicht-Monumentenzorg-in-2002-1.pdf',
      'https://commons.wikimedia.org/wiki/Category:Kapel_van_Coelhorst',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000338534',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
