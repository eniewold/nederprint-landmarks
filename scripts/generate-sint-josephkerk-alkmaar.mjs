import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-josephkerk-alkmaar";
const origin = [111198,516174];
const angle = 131.80*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .84;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}
const naveRidge = 19.73;
const naveAxis = -.64;
const crossAxis = .21;
const nave = roofed(rect(-26.66,-6.40,9.79,6.07),along(naveAxis,naveRidge,1.02));
const transept = roofed([
  [-5.91,-13.57],[5.49,-14.08],[6.06,-6.53],[6.49,-5.24],[6.49,5.08],
  [5.94,12.42],[-4.87,12.73],[-5.66,6.16],[-6.30,5.89],[-6.30,-6.50],
], [...across(crossAxis,naveRidge,1.023),[-.020,-1.359,30.858],[.015,1.379,32.66]]);

// De middenrisalieten hebben een zadeldak dat uitloopt in het schilddak.
const positiveGable = roofed([
  [-3.11,8.85],[4.53,8.78],[4.50,12.51],[-2.90,12.84],
],across(.49,18.19,1.051));
const negativeGable = roofed([
  [-3.04,-9.41],[4.79,-9.31],[4.83,-14.04],[-2.96,-13.66],
],across(.09,18.18,1.034));

const choir = roofed([
  [8.52,-5.39],[11.68,-5.45],[14.78,-2.91],[14.91,-2.24],
  [14.80,2.77],[13.17,4.70],[8.49,4.69],
], [[-.105,.996,20.494],[-.152,-.977,19.512],[-.808,.564,27.160],[-.806,-.534,26.296]]);
const rearLink = roofed([
  [13.81,-2.43],[16.74,-2.06],[16.74,.61],[18.94,1.20],[19.06,2.31],
  [15.47,1.30],[13.40,4.79],
], [[-.965,.015,28.243]]);
const rearLow = roofed([
  [10.20,3.37],[14.20,4.36],[13.41,8.42],[9.85,7.44],[8.65,8.43],[7.56,7.63],
], [[-.009,.018,5.348]]);
const chapels = [
  roofed([[5.53,4.48],[9.48,4.33],[10.78,5.22],[10.00,7.46],[8.54,8.56],[6.07,8.99]],
    [...along(6.34,11.02,.76),[-.73,0,17.74]]),
  roofed([[5.48,-12.97],[8.22,-14.21],[8.39,-10.17],[9.76,-8.76],[9.85,-6.88],[5.53,-6.01]],
    [[-.014,.002,8.823]]),
];
const baptistery = roofed([
  [5.49,-13.94],[7.10,-14.13],[8.22,-14.20],[8.26,-11.68],[6.92,-11.52],[5.50,-12.35],
], [[-1.245,.203,17.707],[.209,.981,17.198],[0,-.83,-3.98]]);
const southAisle = roofed([
  [-25.52,-6.06],[-24.98,-7.88],[-22.12,-9.61],[-14.43,-9.50],[-14.42,-12.59],
  [-7.06,-12.59],[-6.52,-12.20],[-4.24,-12.42],[-4.23,-5.82],[-25.51,-5.71],
],[[.001,.008,8.733]]);
const northAisle = roofed([
  [-25.22,5.23],[-25.11,6.86],[-22.50,8.84],[-7.72,8.77],[-7.70,11.47],
  [-4.56,11.46],[-4.39,4.79],[-25.20,4.90],
],[[.001,-.003,8.704]]);
const northFlatLedge = roofed(rect(-7.74,8.62,-4.59,11.55),[[0,0,8.73]]);

const front = [-1,0], left = [0,1], right = [0,-1];
function pier([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.23,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.23,z(cap))]);
}

const forePort = roofed(rect(-30.05,-2.56,-26.05,1.96),[
  [0,1.103,7.78],[0,-.981,7.25],
]);
const frontGable = roofed(rect(-26.74,-5.10,-26.36,3.99),along(-.62,20.04,1.06));
const towerSites = [
  {centre:[-25.73,-4.70],tip:24.82},
  {centre:[-25.81,4.15],tip:24.34},
];
const spiralTowers = towerSites.flatMap(({centre,tip})=>{
  const foot=circle(centre,1.53,8,Math.PI/8);
  const shaft=circle(centre,1.38,20);
  const lip=circle(centre,1.46,20);
  const roofWaist=circle(centre,1.11,20);
  return [
    prism(foot,base,z(10.47)),
    loft(foot,10.36,shaft,10.70),
    prism(shaft,z(10.57),z(18.45)),
    loft(shaft,18.22,lip,18.49),
    loft(circle(centre,1.455,20),18.488,roofWaist,19.13),
    hull([...ring3(roofWaist,z(19.09)),[...centre,z(tip)]]),
  ];
});

// De achtzijdige vieringtoren heeft een open ogende lantaarn met blind uitgevoerde nissen.
const lanternSite = [.20,-.59];
const turretBase = circle(lanternSite,1.54,8,Math.PI/8);
const turretBody = circle(lanternSite,1.39,8,Math.PI/8);
const turretLip = circle(lanternSite,1.56,8,Math.PI/8);
const turretWaist = circle(lanternSite,1.14,8,Math.PI/8);
const spireTip = 31.72;
const lantern = [
  prism(turretBase,z(17.91),z(21.33)),
  loft(turretBase,21.21,turretBody,21.62),
  prism(turretBody,z(21.43),z(24.43)),
  loft(turretBody,24.26,turretLip,24.55),
  loft(circle(lanternSite,1.552,8,Math.PI/8),24.548,turretWaist,25.24),
  hull([...ring3(turretWaist,z(25.20)),[...lanternSite,z(spireTip)]]),
];
const lanternGables = Array.from({length:8},(_,i)=>{
  const a = i*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  const points=(d,w,h)=>[-w/2,w/2].map(t=>[lanternSite[0]+nx*d-ny*t,lanternSite[1]+ny*d+nx*t,z(h)]);
  return hull([...points(1.05,.96,23.58),...points(1.42,.96,24.20),...points(1.32,.93,24.46),
    [lanternSite[0]+nx*1.14,lanternSite[1]+ny*1.14,z(25.42)]]);
});

function arch([u,v],[nx,ny],w,sill,apex,depth) {
  const half=w/2;
  const outline=[[-half,sill],[half,sill],[half,apex-half*1.08],
    [half*.58,apex-half*.51],[0,apex],[-half*.58,apex-half*.51],[-half,apex-half*1.08]];
  const section=(d,drop)=>outline.map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h-drop)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.42*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const section=(d,r)=>circle([0,height],r,24).map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.26,radius+.37),...section(0,radius),...section(-depth,radius-1.43*depth)]);
}
const windows = [
  arch([-30.05,-.30],front,2.23,1.33,5.47,.60),
  arch([-26.74,-.62],front,3.05,8.44,15.10,.51),
  ...[-3.14,1.90].map(v=>arch([-26.74,v],front,1.20,8.46,13.07,.42)),
  ...[-1.95,-.62,.71].map(v=>arch([-26.74,v],front,1.00,15.63,18.17-Math.abs(v+.62)*.73,.34)),
  roundNiche([.55,12.68],left,13.08,1.34,.51),
  roundNiche([.15,-13.84],right,13.08,1.34,.51),
];
for (const [v,normal] of [[12.72,left],[-13.84,right]]) {
  for (const u of [-1.57,.52,2.62]) windows.push(arch([u,v],normal,1.16,4.42,11.64-Math.abs(u-.52)*.38,.54));
}
const sideWindows = [-17.19,-12.14,-7.08];
for (const u of sideWindows) {
  for (const [v,normal] of [[6.07,left],[-6.40,right]]) {
    const sill = u === -12.14 && v > 0 ? 9.94 : 9.10;
    windows.push(arch([u,v],normal,2.28,sill,13.58,.51));
  }
  for (const [v,normal] of [[8.76,left],[u<-14.68?-9.37:-12.60,right]]) {
    if (u === -7.08 && v > 0) continue;
    const sill = u === -12.14 && v > 0 ? 4.54 : 2.39;
    for (const d of [-1.29,0,1.29]) windows.push(arch([u+d,v],normal,d===0?1.12:.96,sill,d===0?6.86:5.82,.38));
  }
}
for (const [u,v,n] of [[13.21,-4.20,[.64,-.77]],[13.98,3.73,[.76,.65]]]) {
  windows.push(arch([u,v],n,1.24,6.22,12.82,.41));
}
for (const {centre:[u,v]} of towerSites) {
  for (const h of [6.68,11.74,15.72]) windows.push(arch([u-1.38,v],front,.86,h,h+1.80,.31));
}
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  windows.push(arch([lanternSite[0]+1.284*nx,lanternSite[1]+1.284*ny],[nx,ny],.78,21.98,24.03,.31));
}

const sidePiers = [-19.47,-14.52,-9.56,-4.52].flatMap(u=>[
  pier([u,8.76],left,.95,.58,8.23,9.13),
  pier([u,u<-14.57?-9.38:-12.59],right,.95,.57,8.19,9.05),
  pier([u,6.07],left,.96,.29,12.89,13.94),
  pier([u,-6.40],right,.96,.28,13.15,14.01),
]);
const endPiers = [
  pier([-2.90,12.68],left,.96,.53,10.94,14.04),
  pier([4.47,12.38],left,.96,.53,10.94,14.04),
  pier([-3.04,-13.64],right,.96,.52,10.92,13.88),
  pier([4.80,-13.97],right,.96,.52,10.92,13.88),
];

function dormer(u,v,dx,dy,height) {
  const point=(d,t,h)=>[u+dx*d-dy*t,v+dy*d+dx*t,z(h)];
  return hull([
    point(-.67,-.58,height-1.80),point(-.67,.58,height-1.80),
    point(.64,-.58,height-1.80),point(.64,.58,height-1.80),
    point(.64,-.58,height+.06),point(.64,.58,height+.06),point(.64,0,height+.85),
    point(-.49,0,height+1.14),
  ]);
}
const dormers = [
  ...[-17.63,-7.28,7.43].flatMap(u=>[
    dormer(u,3.23,0,1,naveRidge-1.02*(3.23-naveAxis)),
    dormer(u,-4.32,0,-1,naveRidge-1.02*(naveAxis+4.32)),
  ]),
  ...[-7.93,7.00].flatMap(v=>[
    dormer(-3.43,v,-1,0,naveRidge-1.023*(crossAxis+3.43)),
    dormer(3.43,v,1,0,naveRidge-1.023*(3.43-crossAxis)),
  ]),
  dormer(12.40,-.68,1,0,18.45-.81*(12.40-10.74)),
];

// De terrassen hebben aaneengesloten lage randen. Twee balkonplaten zijn als
// kleine, aan de gevel verankerde volumes met afgeschuinde onderzijde opgenomen.
const parapet = [
  hull([...ring3(rect(-22.55,8.30,-8.00,8.76),z(8.42)),
    ...ring3(rect(-22.55,8.25,-8.00,8.82),z(9.18))]),
  hull([...ring3(rect(-21.29,-9.40,-14.45,-8.93),z(8.42)),
    ...ring3(rect(-21.29,-9.40,-14.45,-8.86),z(9.17))]),
];
function balcony(u,v,width,depth,deck) {
  return hull([
    ...ring3(rect(u-width/2,v-.72,u+width/2,v-.13),z(deck-depth-.25)),
    ...ring3(rect(u-width/2,v-.68,u+width/2,v+depth),z(deck)),
    ...ring3(rect(u-width/2,v-.68,u+width/2,v+depth),z(deck+.24)),
  ]);
}
const balconies = [balcony(-11.74,6.07,2.35,.72,9.59),balcony(-11.88,8.76,3.20,.69,4.20)];

const composition = union([nave,transept,positiveGable,negativeGable,choir,rearLink,rearLow,
  ...chapels,baptistery,southAisle,northAisle,northFlatLedge,forePort,frontGable,
  ...spiralTowers,...lantern,...lanternGables,...sidePiers,...endPiers,...dormers,...parapet]);
const church = union([composition.subtract(union(windows)),...balconies]).simplify(.004);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0361100000100424";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Josephkerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-32,-4],[-30,4],[-8,-14],[19,-10],[24,3],[12,17],[-1,20],[-8,16],[-24,11]],
    replacesBuildings:[bag],
    description:"Neogotische kruisbasiliek met houten achtzijdige vieringtoren en twee ronde traptorens, bewaard bij woningverbouwing.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:naveRidge,crossingTipNapM:spireTip,
      crossingCentreLocalMetres:lanternSite,stairTowerTipsNapM:towerSites.map(site=>site.tip)},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.monumenten.nl/monument/524889",
      "https://www.erfgoedalkmaar.nl/monumentenkaart/sint-josephkerk/",
      "https://www.dvua.nl/projecten/restauratie-en-herbestemming-st-josephkerk-alkmaar/",
      "https://www.vinkbouw.nl/projecten/joseph",
    ],
  },
});
