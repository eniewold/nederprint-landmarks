import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "waalse-kerk-haarlem";
const origin = [104068,488558];
const angle = -4.10*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.45;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill]];
  if(rise) {
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.89)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

// Het lage, verbouwde schip en het aanzienlijk hogere koor hebben elk hun eigen kap.
const naveSlope=[[-.007,1.295,14.279],[.001,-1.323,15.704]];
const nave=roofed([
  [-17.79,-4.58],[-.17,-4.83],[-.20,6.31],[-17.93,6.01],
],naveSlope);
const westGable=roofed(rect(-18.05,-4.63,-17.63,6.02),[
  [-.007,1.295,14.46],[.001,-1.323,15.90],
]);
const choirSlope=[[-.042,1.525,21.118],[.005,-1.526,22.722]];
const choir=roofed([[-.30,-4.94],[16.65,-4.80],[16.60,6.68],[-.23,6.52]],choirSlope);
const highGable=roofed(rect(-.53,-5.02,.08,6.58),[
  [-.042,1.525,21.36],[.005,-1.526,23.01],
]);
const highGableCrest=loft(rect(-.49,.62,.06,1.31),20.80,
  rect(-.47,.60,.06,1.29),22.78);
const apseOutline=[
  [14.00,-4.84],[15.11,-4.78],[17.56,-3.86],[18.33,-3.30],[19.89,-1.29],
  [20.24,-.43],[20.16,2.38],[19.86,5.19],[18.50,6.39],[14.12,6.69],
];
const apse=roofed(apseOutline,[
  ...choirSlope,[-1.33,-.717,41.208],[-1.42,.725,41.58],[-.521,1.422,27.858],
]);

// De consistorie aan de noordkant heeft een eigen schildkap en bakstenen schoorsteen.
const vestry=roofed([
  [12.42,5.93],[18.60,5.94],[18.47,12.57],[18.79,13.43],[12.72,13.36],
],[[1.546,-.035,-10.991],[-1.518,-.065,36.744],[.033,-1.570,28.096]]);
const vestryChimney=loft(rect(16.45,11.38,17.54,12.50),7.51,
  rect(16.53,11.46,17.43,12.35),13.38);
const chimneyCoping=loft(rect(16.56,11.50,17.38,12.29),13.08,
  rect(16.45,11.38,17.54,12.46),13.52);
const sideRooms=[
  roofed([[-2.35,-8.25],[.10,-8.28],[.15,-4.64],[-2.36,-4.68]],
    [[-1.196,.044,4.442],[1.36,-.059,6.765]]),
  roofed([[.03,-8.50],[3.92,-8.52],[5.09,-8.17],[5.21,-4.73],[.04,-4.66]],
    [[.006,1.019,13.174]]),
  roofed(rect(2.16,-8.58,4.77,-7.07),[[.95,0,4.14],[-.95,0,10.72]]),
  roofed([[18.48,4.75],[19.82,5.11],[20.91,3.55],[21.08,2.57],[20.11,2.11],[18.70,2.42]],
    [[-.603,-.451,17.603]]),
];

// Steunberen met een afgeschuinde afdekking.
function pier(u,v,nx,ny,w,d,top) {
  function foot(projection,half) {
    return [[-.31,-half],[projection,-half],[projection,half],[-.31,half]]
      .map(([n,t])=>[u+n*nx-t*ny,v+n*ny+t*nx]);
  }
  return hull([...ring3(foot(d,w/2),base),...ring3(foot(d*.79,w*.47),z(top-.48)),
    ...ring3(foot(.08,w*.43),z(top+.36))]);
}
const navePiers=[-17.50,-13.75,-10.18,-6.74,-3.24].flatMap(u=>[
  pier(u,-4.85-.014*u,0,-1,.60,.59,7.54),pier(u,6.35+.019*u,0,1,.65,.64,7.47),
]);
const choirPiers=[
  pier(5.96,-4.96,0,-1,.74,.66,11.89),pier(9.71,-4.93,0,-1,.76,1.04,12.14),
  pier(14.64,-4.83,0,-1,.85,1.03,12.02),pier(18.14,-3.53,.59,-.81,.80,1.01,12.07),
  pier(20.07,-.98,.96,-.27,.85,.96,12.40),pier(20.10,2.83,.93,.36,.83,.97,12.51),
  pier(19.49,5.26,.65,.76,.82,.59,12.25),
  pier(.22,6.54,0,1,.84,1.06,12.32),pier(4.90,6.62,0,1,.83,1.00,12.15),
  pier(9.54,6.70,0,1,.84,1.01,12.23),
];
const naveEaves=[
  {side:-1,line:u=>-4.826-.0142*(u+.17),low:7.45,high:8.28},
  {side:1,line:u=>6.305+.0170*(u+.20),low:7.16,high:7.99},
].map(({side,line,low,high})=>{
  function strip(a,b,stretch) {
    return [[a,line(a)-side*.34],[b,line(b)-side*.34],[b,line(b)+side*stretch],[a,line(a)+side*stretch]];
  }
  return loft(strip(-17.62,-.31,-.06),low,strip(-17.76,-.22,.25),high);
});
const roofLight=loft(rect(-8.88,1.85,-7.69,2.95),11.67,
  rect(-8.78,1.95,-7.77,2.85),12.79);

// De vierkante westtoren draagt een ingesnoerde, licht gefacetteerde spits.
const tx=-17.75,ty=.57;
const tower=loft(rect(-18.83,-1.35,-16.07,2.34),groundNap+base,
  rect(-18.74,-1.20,-16.44,2.28),20.80);
const towerCornerPiers=[-.59,1.92].map(v=>loft(
  rect(-19.28,v-.41,-18.48,v+.41),groundNap+base,
  rect(-19.08,v-.33,-18.54,v+.33),11.52,
));
const towerBands=[5.55,11.52,16.51].map(h=>
  loft(rect(-18.71,-1.16,-16.47,2.18),h-.36,
    rect(-18.94,-1.35,-16.25,2.38),h+.12));
const crown=loft(rect(-18.65,-1.14,-16.46,2.21),20.58,
  rect(-18.91,-1.38,-16.24,2.43),21.01);
function clippedRect(halfU,halfV,clip) {
  return [[-halfU+clip,-halfV],[halfU-clip,-halfV],[halfU,-halfV+clip],[halfU,halfV-clip],
    [halfU-clip,halfV],[-halfU+clip,halfV],[-halfU,halfV-clip],[-halfU,-halfV+clip]]
    .map(([u,v])=>[tx+u,v+ty]);
}
const spireFoot=rect(-18.87,-1.35,-16.28,2.40);
const spireHigh=clippedRect(.84,1.07,.15);
const spireSkirt=loft(spireFoot,20.98,spireHigh,22.18);
const needle=hull([...ring3(spireHigh,z(22.15)),[-17.83,.48,z(27.03)]]);
const entranceArch=loft(rect(-19.02,-.31,-18.47,1.26),groundNap+base,
  rect(-19.03,-.33,-18.50,1.27),4.63);

const churchMass=union([nave,westGable,choir,highGable,highGableCrest,apse,vestry,vestryChimney,
  chimneyCoping,...sideRooms,...navePiers,...choirPiers,...naveEaves,roofLight,
  tower,...towerCornerPiers,...towerBands,crown,spireSkirt,needle,entranceArch,
]);

const southNaveWindows=[
  ...[-16.35,-15.31].map(u=>niche([u,-4.61],[0,1],.53,4.90,7.50,.34,.30)),
  ...[-11.92,-8.55,-5.03,-1.45].map(u=>niche([u,-4.84-.014*u],[0,1],1.22,5.12,7.78,.41)),
  ...[-8.61,-5.11].map(u=>niche([u,-4.84-.014*u],[0,1],1.08,2.43,4.12,.36)),
  niche([-12.04,-4.68],[0,1],1.43,1.63,4.50,.43,.58),
  niche([-15.85,-4.64],[0,1],1.26,2.18,4.41,.29,.69),
];
const northNaveWindows=[-12.14,-8.52,-5.08,-1.49].flatMap(u=>[
  niche([u,6.34+.017*u],[0,-1],1.17,5.09,7.61,.39),
  niche([u,6.34+.017*u],[0,-1],1.05,2.47,4.16,.33),
]);
const choirWindows=[
  ...[7.45,12.22].map(u=>niche([u,-4.95],[0,1],1.98,4.70,11.74,.47,1.05)),
  ...[2.62,7.12,11.12].map(u=>niche([u,6.54+.010*u],[0,-1],1.98,4.70,11.88,.45,1.04)),
  niche([19.11,-2.36],[-.78,.61],1.61,4.57,11.72,.47,1.03),
  niche([20.20,.95],[-1,0],1.75,4.62,11.85,.49,1.07),
  niche([19.99,3.88],[-.99,-.11],1.67,4.65,11.79,.45,1.07),
];
const gableNiches=[
  niche([-.53,.90],[1,0],8.93,11.46,18.19,.28,2.49),
  ...[.17,1.40].map(v=>niche([-.54,v],[1,0],.36,19.12,20.55,.29,.31)),
];
const towerFaces=[
  [[-18.75,ty],[1,0]],[[-16.43,ty],[-1,0]],
  [[tx,-1.23],[0,1]],[[tx,2.30],[0,-1]],
];
const bells=towerFaces.flatMap(([p,[nx,ny]])=>[-.39,.39].map(w=>
  niche([p[0]-w*ny,p[1]+w*nx],[nx,ny],.60,17.55,20.39,.40,.50)));
const westTowerDetails=[
  niche([-18.78,ty],[1,0],.86,12.74,16.09,.38,.54),
  niche([-18.84,ty],[1,0],1.04,7.25,11.30,.38,.64),
  niche([-19.04,.48],[1,0],1.03,1.61,4.38,.47,.69),
];
const lowerDoors=[
  niche([3.48,-8.58],[0,1],1.30,1.60,4.35,.39,.61),
  niche([-1.21,-8.26],[0,1],.85,1.78,3.64,.35),
  niche([15.49,13.40],[0,-1],1.13,3.72,6.34,.42,.55),
];
const church=churchMass.subtract(union([
  ...southNaveWindows,...northNaveWindows,...choirWindows,...gableNiches,
  ...bells,...westTowerDetails,...lowerDoors,
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Waalse Kerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22,-7],[-22,0],[-22,4],[-17,8],[-13,8],[-8,8],[-4,8],[0,9],[5,9],[10,9],
    [21,12],[22,9],[22,5],[22,0],[22,-3],[20,-6],[13,-7],[10,-7],[6,-7],
    [-5,-7],[-9,-7],[-13,-7],[-17,-7]],
  replacesBuildings:["NL.IMBAG.Pand.0392100000036697"],
  description:"Voormalige Begijnhofkapel in Haarlem met slanke westtoren, laag schip, hoog gotisch koor en noordelijke consistorie.",
  realWorld:{heightMetres:25.58,construction:"middeleeuws"},
  sources:[
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/18975",
    "https://waalsekerkhaarlem.nl/de-begijnhofkapel/",
    "https://www.burgy.nl/project/waalse-kerk",
    "https://commons.wikimedia.org/wiki/Category:Waalse_Kerk,_Haarlem",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000036697",
  ],
}});
