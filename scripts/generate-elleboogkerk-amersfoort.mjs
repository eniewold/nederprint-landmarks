import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'elleboogkerk-amersfoort';
const origin = [154966,463232];
const angle = 22.50 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.05;
const base = -.86;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

// De twee dakschilden sluiten op de vlakke glazen middenstrook van de herbouwde kap aan.
const roofDeck = [.001,.004,18.901];
const hall = roofed([[-14.28,-9.20],[-7.05,-9.09],[23.48,-9.78],
  [24.92,-3.39],[25.72,.22],[27.18,7.90],[18.00,7.88],[18.01,8.19],
  [15.25,8.15],[15.86,6.83],[13.46,6.17],[-14.18,6.11]],[
  [.035,1.401,24.727],[.002,-1.421,20.697],roofDeck,[-1.388,.298,47.172],
]);

// De ongelijke dwarse dakvlakken en het lagere, smallere koor aan de Breestraat.
const southWest = roofed([[-19.26,-9.52],[-14.28,-9.58],[-11.10,-9.51],
  [-9.69,-9.38],[-9.65,-4.20],[-14.30,-1.62],[-18.15,-3.17],[-19.25,-6.92]],
  [[1.764,-.057,43.435],[-1.732,.008,-5.783],[.008,-1.577,16.585],roofDeck]);
const northWest = roofed([[-18.05,-1.40],[-14.14,-1.28],[-10.33,1.70],[-10.35,6.88],
  [-10.75,7.24],[-14.58,6.88],[-18.03,6.75]],
  [[1.776,.009,43.779],[-1.755,.059,-6.120],[.025,1.55,21.04],roofDeck]);
const choir = roofed([[-21.08,-5.50],[-18.06,-5.70],[-14.28,-4.06],
  [-13.84,2.38],[-17.63,2.80],[-18.79,4.04],[-21.09,3.07]],
  [[1.285,-.026,41.952],[.033,1.535,21.058],[-.004,-1.556,16.542],roofDeck]);

// Platte lagere zijbeuken en achterbouw binnen dezelfde pandgrens.
const rear = roofed([[-27.90,-3.39],[-27.58,-3.64],[-22.06,-6.51],[-22.21,-7.03],
  [-20.77,-6.92],[-20.77,-9.30],[-19.30,-9.41],[-19.30,-10.85],
  [-16.59,-10.95],[-16.57,-9.33],[-14.41,-9.30],[-14.46,-5.19],
  [-13.96,-2.14],[-13.78,4.40],[-9.03,6.11],[-8.99,10.30],
  [-18.09,10.37],[-21.92,6.18],[-25.02,1.67]],[[-.006,-.008,6.96]]);
const southLong = roofed([[-17.32,-10.91],[-16.59,-10.94],[-16.60,-11.63],
  [-12.35,-11.83],[-12.28,-10.95],[-11.92,-10.94],[-11.85,-9.48],
  [-14.14,-9.44],[-17.89,-9.29]],[[.007,.025,7.18]]);
const southLow = roofed([[-12.27,-10.96],[-7.07,-10.97],[-7.08,-8.99],
  [-8.84,-9.00],[-10.00,-9.05],[-11.92,-9.31],[-12.31,-10.02]],[[.001,-.017,5.31]]);
const northLow = roofed([[-9.08,6.05],[13.48,6.09],[15.86,6.83],[15.34,8.15],
  [-8.96,7.81]],[[-.001,-.061,5.77]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function strip(project,u0,u1,d0,d1) {
  return [project(u0,d0),project(u1,d0),project(u1,d1),project(u0,d1)];
}
function block(project,u0,u1,d0,d1,low,high) {
  return loft([[strip(project,u0,u1,d0,d1),low],[strip(project,u0,u1,d0,d1),high]]);
}
const front = face(25.30,-1.60,.9765,-.2155);
const middle = (u,d)=>front(u,d+1.15);
const frontWall = loft([
  [strip(front,-8.22,9.45,-.41,.014),floor],
  [strip(front,-8.22,9.45,-.41,.014),11.23],
  [strip(front,-8.20,9.43,-.41,.17),11.50],
  [strip(front,-8.20,9.43,-.41,.17),11.75],
]);
const risalit = loft([
  [strip(front,-1.82,1.82,-.33,1.19),floor],
  [strip(front,-1.82,1.82,-.33,1.19),13.30],
  [strip(middle,-2.16,2.16,-.54,.22),13.73],
  [strip(middle,-2.16,2.16,-.54,.22),13.98],
  [[middle(0,-.55),middle(0,.15)],15.03],
]);
const portalCornice = loft([
  [strip(middle,-1.82,1.82,-.35,-.06),6.86],
  [strip(middle,-1.82,1.82,-.35,.32),7.28],
  [strip(middle,-1.82,1.82,-.35,.32),7.52],
]);
const portalSupports = [-1.46,1.46].map(u=>
  block(middle,u-.47,u+.47,-.28,.19,floor,7.08));

const tower = face(24.18,-1.57,.9765,-.2155);
const towerRect = half=>strip(tower,-half,half,-half,half);
function octagon(half) {
  const corner=half*(Math.SQRT2-1);
  return [[-corner,-half],[corner,-half],[half,-corner],[half,corner],
    [corner,half],[-corner,half],[-half,corner],[-half,-corner]].map(([u,d])=>tower(u,d));
}
const towerBase = block(front,-1.81,1.81,-3.34,.12,10.62,14.05);
const masonry = loft([[towerRect(1.53),floor],[towerRect(2.16),14.13],[towerRect(2.16),20.50]]);
const belfryFoot = loft([
  [towerRect(2.15),19.85],[towerRect(2.36),20.16],[towerRect(2.36),20.52],
  [octagon(1.97),22.30],
]);
const louvres = loft([[octagon(1.97),22.19],[octagon(1.97),26.21]]);
const belt = loft([
  [octagon(1.94),25.98],[octagon(2.15),26.24],[octagon(2.15),26.56],
  [octagon(1.65),26.83],
]);
const lantern = loft([[octagon(1.65),26.72],[octagon(1.65),29.37]]);
const upperCornice = loft([
  [octagon(1.64),29.10],[octagon(1.86),29.35],[octagon(1.86),29.62],
]);
const spireNap = 35.20;
const spire = loft([[octagon(1.78),29.58],[octagon(.43),33.39],[[tower(0,0)],spireNap]]);

function recess(project,u,profile,depth,extent=.50) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...project(u+du,d),z(nap+1.22*d)])));
}
function window(project,u,width,sill,head,depth) {
  const h=width/2;
  return recess(project,u,[[-h,sill],[h,sill],[h,head],[-h,head]],depth);
}
function arch(project,u,width,sill,spring,head,depth,pointed=false) {
  const h=width/2,r=head-spring;
  const round=pointed ? .63 : .88;
  return recess(project,u,[[-h,sill],[h,sill],[h,spring],[round*h,spring+.58*r],
    [0,head],[-round*h,spring+.58*r],[-h,spring]],depth);
}

const doors = [
  arch(middle,0,1.62,2.35,4.93,6.28,.36),
  arch(middle,0,2.10,7.86,10.00,12.41,.34,true),
];
const frontWindows = [-5.64,5.51].map(u=>arch(front,u,2.49,3.29,8.54,10.99,.31,true));
const south = face(6.10,-9.425,-.023,-.999735);
const sideWindows = [-12.2,-6.26,-.04,6.00,12.13].map(u=>
  arch(south,u,2.18,4.45,8.55,10.97,.31,true));
const choirWindow = arch(face(-21.09,-1.20,-1,0),0,3.15,7.38,11.32,14.18,.34,true);

function octagonFaces(half) {
  const polygon=octagon(half);
  return polygon.map((p,i)=>{
    const q=polygon[(i+1)%polygon.length];
    const axis=[q[0]-p[0],q[1]-p[1]];
    const length=Math.hypot(...axis);
    const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2];
    const normal=[(mid[0]-24.18)/half,(mid[1]+1.57)/half];
    return face(...mid,normal[0],normal[1]);
  });
}
const louvreCuts = octagonFaces(1.97).flatMap(f=>[23.03,24.03,25.03].map(h=>
  window(f,0,1.18,h,h+.52,.24)));
const lanternCuts = octagonFaces(1.65).map(f=>arch(f,0,.98,27.17,28.27,28.81,.30));

const whole = union([hall,southWest,northWest,choir,rear,southLong,southLow,northLow,
  frontWall,risalit,portalCornice,...portalSupports,
  towerBase,masonry,belfryFoot,louvres,belt,lantern,upperCornice,spire]);
const landmark = whole.subtract(union([...doors,...frontWindows,...sideWindows,choirWindow,
  ...louvreCuts,...lanternCuts]));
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
    name:'Elleboogkerk (Amersfoort)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-28.85,-3.38],[-27.89,-4.86],[-25.99,-5.45],[-24.12,-6.46],
      [-23.14,-7.43],[-21.99,-9.87],[-19.60,-11.81],[-17.57,-11.89],[-15.98,-12.56],
      [-13.54,-12.72],[-11.12,-12.16],[-8.81,-12.15],[-6.29,-10.97],[-3.63,-10.60],
      [-.63,-10.56],[2.43,-10.63],[5.49,-10.72],[8.49,-10.85],[11.52,-10.90],
      [14.50,-10.98],[17.56,-11.24],[20.63,-11.24],[23.28,-11.23],[24.39,-9.82],
      [25.01,-7.42],[25.58,-5.20],[26.95,-3.82],[27.57,-1.10],[27.24,2.19],
      [27.77,4.86],[-18.70,11.55],[-21.87,8.28],[-24.47,5.17],[-27.08,1.58]],
    replacesBuildings:['NL.IMBAG.Pand.0307100000338646'],
    description:'Neoclassicistische kerk aan de Langegracht met schuine timpaanvoorgevel, achtkante toren en afgeplat kerkendak met lichtstrook, naar de toestand na de herbouw.',
    realWorld:{
      address:'Langegracht 36, Amersfoort',construction:1820,fire:2007,
      rebuilding:'2011–2014',monumentStatus:'Rijksmonument 7955',bagFootprintM2:912.93,
      groundNapM:groundNap,glassRoofNapM:18.90,highestAhn5ReturnNapM:35.811,
      spireTipNapM:spireNap,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/7955',
      'https://vberfgoedarchitectuur.nl/top/elleboogkerk-amersfoort/',
      'https://luning.nl/wp-content/uploads/2023/12/2012-10-01-Elleboogkerk-Amersfoort-Bouwwereld-1.pdf',
      'https://www.tijdvooramersfoort.nl/nl/locaties/2713961292/elleboogkerk',
      'https://commons.wikimedia.org/wiki/Category:Elleboogkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000338646',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
