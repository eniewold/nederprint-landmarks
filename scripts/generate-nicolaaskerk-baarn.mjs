import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nicolaaskerk-baarn';
const origin = [148672,469559];
const angle = 74.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.09;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

// Drie zelfstandige kappen, met de nok van het middenschip boven de twee zijbeuken.
const navePlanes = [[.002,-1.464,16.536],[-.002,1.456,33.228]];
const nave = roofed([[-23.57,-10.65],[21.79,-10.59],[24.99,-10.93],
  [25.64,-10.34],[26.29,-.61],[21.88,-.43],[21.54,-.74],[-23.59,-.60]],navePlanes);
const frontGable = roofed(rect(-23.76,-10.47,-23.14,-1.11),
  navePlanes.map(([a,b,c])=>[a,b,c+.17]));
const choir = roofed([[21.04,-10.91],[25.01,-10.93],[25.83,-10.44],
  [28.15,-8.19],[28.51,-7.37],[28.52,-4.18],[28.17,-3.28],
  [26.03,-.66],[26.26,-.32],[21.06,-.44]],[
  ...navePlanes,[-.970,-.971,42.018],[-1.166,.803,56.908],
]);

const north = roofed([[-23.52,-.72],[-22.85,.35],[-21.66,2.32],
  [-21.11,2.86],[-18.47,2.97],[-18.39,3.54],[-12.65,3.75],[-6.42,3.99],
  [-6.46,5.55],[22.20,5.20],[22.70,4.43],[21.70,-1.20],[-17.92,-1.15]],[
  [.003,-1.445,25.040],[-.002,1.470,19.442],
  [1.468,.022,44.071],[-1.564,-.002,52.382],
]);
const south = roofed([[-18.13,-16.88],[21.84,-16.74],[21.85,-10.48],
  [-18.16,-10.28]],[[-.003,1.441,41.562],[.002,-1.454,2.823],
  [1.49,.013,43.021],[-1.461,-.038,49.691]]);

// Lage dagkapel, platte verbindingsbouw en het Trefpunt met zadeldak.
const chapel = roofed([[-21.38,2.56],[-18.48,2.81],[-18.51,3.52],[-6.33,3.85],
  [-6.54,7.66],[-2.50,7.83],[-2.47,9.25],[11.03,9.00],[10.98,5.15],
  [-6.56,5.36],[-11.74,3.59],[-18.10,3.40]],[[-.002,.001,7.018]]);
const veranda = roofed([[-2.47,8.85],[11.05,8.66],[12.10,10.22],[11.10,12.23],
  [10.47,12.23],[10.47,11.13],[-2.47,11.15]],[[.002,-.521,12.610]]);
const rearLink = roofed([[10.91,5.18],[21.14,4.63],[21.34,-.53],[26.02,-.64],
  [26.29,-.27],[27.33,-.27],[27.44,9.90],[16.05,9.91],[16.05,10.14],
  [11.02,10.21]],[[-.003,-.008,8.60]]);
const trefpunt = roofed([[10.49,10.09],[12.17,10.08],[15.14,10.07],[16.05,10.08],
  [16.05,12.44],[18.44,12.44],[18.47,25.42],[10.52,25.43]],[
  [1.157,-.001,-5.411],[-1.159,0,28.376],[-.005,2.374,-22.738],[-.005,-2.417,68.872],
]);
const lowLink = roofed(rect(11.02,10.02,16.29,12.97),[[.013,.012,7.66]]);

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
    [section(width*.47,reach*.48),shoulder+.52],
    [section(width*.47,reach*.48),head],
  ]);
}
const southButtresses = [-11.98,-6.20,-.44,5.30,11.07,16.84,21.51].map((x,i)=>
  buttress(face(x,-16.857+.0029*(x+12),0,-1),.92,1.01,i===6?10.3:12.38,15.77));
const extraPortal = roofed(rect(12.46,-18.54,15.56,-16.67),
  [[1.14,0,-1.55],[-1.14,0,30.38]]);
const northButtresses = [
  [-21.62,2.72,-.49,.87],[-18.16,3.56,0,1],[-12.27,3.78,0,1],
].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),.93,.89,10.63,14.18));
const choirButtresses = [
  [25.35,-10.87,.56,-.83],[28.11,-8.02,.92,-.40],[28.45,-3.83,.92,.40],
  [26.03,-.66,.58,.81],[21.80,-15.73,1,0],
].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),.94,1.03,12.69,16.35));

// De geplande grote vierkante toren is in werkelijkheid laag gebleven.
const towerOutline = [[-25.05,-17.88],[-17.71,-17.86],[-17.70,-16.85],
  [-15.80,-15.52],[-16.47,-13.38],[-17.21,-10.34],
  [-23.53,-10.31],[-23.54,-10.49],[-25.03,-10.59]];
const squareTower = roofed(towerOutline,[[.001,.001,20.922]]);
const cap = roofed([[-25.10,-17.92],[-23.56,-17.94],[-17.66,-17.92],
  [-17.65,-16.78],[-16.54,-15.57],[-17.29,-10.60],
  [-23.55,-10.66],[-25.09,-10.55]],[[.174,.005,25.923]]);
const towerEaves = loft([
  [rect(-25.035,-17.85,-23.56,-10.66),20.50],
  [rect(-25.27,-18.03,-23.56,-10.49),20.77],
  [rect(-25.27,-18.03,-23.56,-10.49),21.25],
]);

// De werkelijke toren aan de linkerzijde heeft een gemetselde achtkant en leien naaldspits.
const tc = [-22.55,-.15];
const oct = radius=>circle(tc,radius,8,Math.PI/8);
const roundTower = loft([[oct(1.50),floor],[oct(1.50),17.93],
  [oct(1.59),18.21],[oct(1.59),23.31]]);
const roundCornice = loft([[oct(1.58),23.04],[oct(1.77),23.27],[oct(1.73),23.52]]);
const tip = 31.52;
const spire = loft([[oct(1.65),23.45],[oct(.49),29.15],[[tc],tip]]);

function roofDormer(x,y) {
  return loft([[rect(x-.66,y-.78,x+.66,y+.65),19.15],
    [rect(x-.66,y-.68,x+.66,y+.70),21.09],
    [[[x,y-.62],[x,y+.64]],22.18]]);
}
const dormers = [-11.3,-1.6,8.1].map(x=>roofDormer(x,-14.53));

function recess(f,u,profile,depth,extent=.59) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.24*d)])));
}
function window(f,u,width,sill,head,depth) {
  const w=width/2;
  return recess(f,u,[[-w,sill],[w,sill],[w,head],[-w,head]],depth);
}
function lancet(f,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[.69*w,spring+.59*r],
    [0,head],[-.69*w,spring+.59*r],[-w,spring]],depth);
}
const mainFace = face(-23.76,-5.71,-1,0);
const mainDetail = [
  lancet(mainFace,0,2.35,4.49,8.02,9.52,.38),
  lancet(mainFace,0,3.44,10.81,15.16,18.48,.47),
  ...[-1.31,0,1.30].map((u,i)=>lancet(mainFace,u,.91,20.25,21.20,22.30+Number(i===1)*.86,.34)),
];
const squareFace = face(-25.05,-14.26,-1,0);
const towerFrontDetail = [
  lancet(squareFace,0,2.32,4.53,7.26,9.02,.39),
  ...[-1.56,0,1.56].map(u=>lancet(squareFace,u,1.06,10.23,17.35,18.25,.25)),
  ...[-1.56,0,1.56].map(u=>window(squareFace,u,.97,19.04,20.32,.32)),
];
const towerSide = face(-21.61,-17.88,0,-1);
const towerSideDetail = [-1.52,0,1.52].flatMap(u=>[
  lancet(towerSide,u,1.06,10.21,17.30,18.21,.31),
  window(towerSide,u,.94,19.03,20.16,.30),
]);
const southFace = face(1.25,-16.81,-.0029,-.999996);
const southWindows = [-14.80,-9.09,-3.32,2.42,8.19,13.95,19.18].map(x=>
  lancet(southFace,x-1.25,2.56,7.85,13.43,16.05,.34));
const northFace = face(8.43,5.42,.008,1);
const northWindows = [-12.22,-6.51,-.85,4.81,10.44].map(u=>
  lancet(northFace,u,2.46,8.71,13.52,16.00,.31));
const choirWindows = [
  [27.12,-9.17,.71,-.70],[28.51,-6.04,1,0],[27.32,-2.08,.78,.62],
].map(([x,y,nx,ny])=>lancet(face(x,y,nx,ny),0,1.80,9.29,16.24,18.43,.37));
const roundCuts = oct(1.59).map((a,i,p)=>{
  const b=p[(i+1)%p.length], dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy);
  return lancet(face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/l,-dx/l),0,.92,19.67,21.70,22.56,.25);
});
const whole = union([nave,frontGable,choir,north,south,chapel,veranda,rearLink,trefpunt,lowLink,
  ...southButtresses,...northButtresses,...choirButtresses,extraPortal,squareTower,cap,towerEaves,
  roundTower,roundCornice,spire,...dormers]);
const landmark = whole.subtract(union([...mainDetail,...towerFrontDetail,...towerSideDetail,
  ...southWindows,...northWindows,...choirWindows,...roundCuts]));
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
    name:'Nicolaaskerk (Baarn)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27.06,-16.84],[-26.65,-13.58],[-26.94,-10.02],
      [-26.18,-6.31],[-26.27,-2.83],[-25.90,.69],[-24.92,3.31],
      [-22.89,5.54],[-20.27,6.03],[-16.91,6.46],[-13.55,6.53],
      [-10.44,6.62],[-7.75,8.78],[-4.74,9.16],[-3.61,12.27],[.27,12.76],
      [3.91,12.73],[7.74,13.70],[9.19,17.11],[9.14,21.21],[9.16,25.97],
      [12.69,26.86],[16.38,26.90],[19.85,26.16],[20.01,22.69],[20.01,18.52],
      [20.10,14.12],[23.36,11.74],[26.85,11.45],[29.02,8.99],
      [28.93,5.23],[28.78,1.45],[30.40,-1.47],[30.79,-5.47],[30.28,-9.60],
      [27.15,-13.10],[24.64,-14.91],[23.77,-18.75],[19.63,-19.08],
      [15.91,-20.28],[12.44,-20.27],[8.95,-19.03],[5.16,-19.11],
      [1.43,-19.10],[-2.35,-19.17],[-6.23,-19.21],[-10.01,-19.27],
      [-13.48,-19.30],[-17.02,-19.22],[-20.84,-19.19],[-24.19,-19.21]],
    replacesBuildings:['NL.IMBAG.Pand.0308100000010022'],
    description:'Neogotische driebeukige hallenkerk met onvoltooide vierkante geveltoren, achtkante spits en laag Trefpunt.',
    realWorld:{
      address:'Kerkstraat 19, Baarn',construction:1904,consecration:1905,
      architect:'W.G. Welsing',monumentStatus:'Gemeentelijk monument Baarn',bagFootprintM2:1378.70,
      groundNapM:groundNap,naveRidgeNapM:24.90,aisleRidgeNapM:22.25,
      highestAhn4SpireReturnNapM:31.07,spireTipNapM:tip,
    },
    sources:[
      'https://www.baarn.nl/monumenten-in-baarn',
      'https://parochienet.nl/nicbaarn/index.php?Nav=44',
      'https://parochienet.nl/nicbaarn/index.php?Nav=2',
      'https://www.groenesteijn.nl/st-nicolaas/',
      'https://www.reliwiki.nl/index.php/Baarn,_Kerkstraat_19_-_Nicolaas',
      'https://commons.wikimedia.org/wiki/Category:Heilige_Nicolaaskerk_(Baarn)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0308100000010022',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
