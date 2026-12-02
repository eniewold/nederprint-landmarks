import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "vredeskerk-amsterdam";
const origin = [121120,484777];
const angle = 4.02 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.05;
const base = -.5;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function gableX(outline,centre,ridge,slope) {
  return roofed(outline,[[0,slope,ridge-centre*slope],[0,-slope,ridge+centre*slope]]);
}

function gableY(outline,centre,ridge,slope) {
  return roofed(outline,[[slope,0,ridge-centre*slope],[-slope,0,ridge+centre*slope]]);
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half = width/2;
  const profile = [[-half,sill],[half,sill]];
  if (rise) {
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.sin(t)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h]) => [w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

function roundNiche(point,normal,radius,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return hull([
    ...faceProfile(point,normal,profile,-.15),
    ...faceProfile(point,normal,profile.map(([w,h])=>[.97*w,h-1.44*(depth+.15)]),depth),
  ]);
}

// Langskap, lage zijbeuken en drieledig front aan het Vredeskerkplein.
const nave = gableX(rect(-21.46,-6.91,18.75,11.21),2.13,23.36,1.15);
const front = gableX(rect(-25.08,-3.61,-21.03,7.89),2.13,18.94,1.15);
const frontPortal = gableX([
  [-25.52,-.65],[-24.82,-.65],[-24.82,4.87],[-25.51,4.87],
],2.12,8.94,1.18);
const frontNorthChapel = roofed([
  [-24.68,6.94],[-21.08,6.98],[-21.08,11.60],[-22.78,11.59],[-24.68,10.22],
],[[.18,-.99,22.64],[1.00,-.56,34.4]]);
const southAisle = roofed(rect(-21.24,-11.39,9.33,-6.52),[[.004,1.153,17.784]]);
const northAisle = roofed(rect(-21.12,10.83,9.40,15.65),[[-.001,-1.167,22.765]]);

// Puntvormige uitbouwen en de twee kortere kapellen naast het transept.
const southBays = [
  [-18.47,2.77,-11.10,-13.90,10.60],
  [-4.08,2.14,-10.65,-13.12,8.95],
].map(([u,w,inside,outside,top]) => gableY([
  [u-w,inside],[u+w,inside],[u+w,outside+1.66],[u,outside],[u-w,outside+1.66],
],u,top,1.11));
const northBays = [
  [-18.38,2.75,15.28,18.18,10.63],
  [-4.02,2.11,14.57,17.38,9.14],
].map(([u,w,inside,outside,top]) => gableY([
  [u-w,inside],[u+w,inside],[u+w,outside-1.58],[u,outside],[u-w,outside-1.58],
],u,top,1.10));
const chapels = [
  gableY(rect(5.05,-12.80,9.19,-8.18),7.21,13.10,1.10),
  gableY(rect(5.09,12.67,9.25,17.06),7.25,13.14,1.09),
];
const aisleButtresses = [-12.96,-9.98,-6.7,-1.76,1.86,5.08].flatMap(u=>[
  loft(rect(u-.47,-11.59,u+.45,-10.78),groundNap+base,rect(u-.47,-11.23,u+.45,-10.75),5.41),
  loft(rect(u-.47,15.02,u+.45,15.87),groundNap+base,rect(u-.47,15.00,u+.45,15.53),5.37),
  prism(rect(u-.44,-11.52,u+.43,-10.77),base,z(1.25)),
  prism(rect(u-.44,15.04,u+.43,15.84),base,z(1.25)),
]);

// Noordelijke en zuidelijke transeptarmen met afschuining aan de topgevel.
const crossing = gableY(rect(8.67,-12.98,20.00,16.98),14.35,18.34,1.14);
const southTransept = roofed([
  [9.13,-17.50],[12.15,-17.51],[14.16,-19.13],[16.18,-17.51],[19.25,-17.51],
  [19.25,-9.51],[9.13,-9.46],
],[[1.131,-.002,2.020],[-1.156,-.003,34.817],[-.002,1.28,34.870]]);
const northTransept = roofed([
  [9.16,12.47],[19.82,12.46],[19.90,21.72],[17.78,21.77],[16.70,22.15],
  [11.33,22.45],[9.16,21.73],
],[[1.143,0,1.836],[-1.152,0,34.830],[-.006,-1.292,40.520]]);
const transeptGable = gableY(rect(9.14,-17.65,19.24,-17.09),14.35,16.76,1.10);
const centralFinial = hull([
  ...ring3(rect(13.45,1.05,15.10,3.10),z(21.57)),
  ...ring3(rect(13.47,1.10,15.09,3.06),z(25.15)),
  ...ring3(rect(13.84,1.73,14.72,2.61),z(25.42)),
]);
const chimney = loft(rect(17.94,.74,19.48,3.34),16.65,rect(18.17,.92,19.25,3.12),22.42);

// Koorpolygonen en lagere zijruimten.
const choir = roofed([
  [17.90,-6.91],[24.00,-6.91],[24,-2.70],[27.36,2.12],[24.01,6.95],
  [24.01,11.13],[17.91,11.15],
],[
  [-.098,1.099,17.818],[-.034,-1.114,21.067],[-1.053,.758,40.025],[-1.059,-.723,43.199],
]);
const choirFlanks = [
  roofed(rect(19.22,-12.79,26.61,-6.86),[
    [-.008,1.124,20.993],[.005,-1.117,-1.471],[-1.084,-.001,35.414],
  ]),
  roofed([[19.22,10.96],[26.68,11.11],[26.71,17.00],[24.03,17.02],[24.03,21.71],[18.20,21.72]],
    [[0,.003,6.856]]),
  roofed(rect(19.52,6.67,24.04,11.15),[[.002,-.002,9.033]]),
  roofed(rect(19.50,-8.18,24.01,-2.41),[[.003,-.009,8.942]]),
];

// Lage verbindingsbouw en gedraaide pastorie aan de Pijnackerstraat.
const link = roofed([
  [9.14,20.80],[18.10,20.80],[18.19,24.20],[20.45,25.75],[20.80,26.87],
  [20.24,27.62],[18.72,30.96],[8.49,30.28],[6.62,28.67],[9.14,25.06],
],[[0,-.005,13.05],[1.086,-.033,.405],[.874,.472,-9.922],[.630,-.845,29.621]]);
const linkEast = roofed([
  [16.84,21.66],[20.17,21.69],[20.49,25.75],[20.82,26.87],[20.25,27.74],[23.43,29.96],[18.72,30.99],
  [16.88,27.52],
],[[.015,-.011,5.65]]);
const rectory = roofed([
  [5.24,34.73],[8.45,30.12],[12.34,28.77],[17.23,29.94],[20.29,27.60],
  [24.32,30.43],[18.98,38.04],[21.38,39.76],[18.58,43.78],[16.12,42.14],[16.03,42.29],
],[[.894,.611,-16.356],[-.640,.905,-5.226],[-.90,-.62,50.512],[.622,-.90,37.665]]);
const rectoryPorch = roofed([
  [15.92,36.57],[18.82,38.08],[21.39,39.78],[18.57,43.78],[16.04,42.12],[15.18,39.88],
],[[-.909,-.642,54.955],[-.647,.903,-12.15]]);
const rectoryAnnex = roofed([
  [18.12,26.24],[20.35,27.57],[24.30,30.42],[22.24,33.38],[17.69,30.32],
],[[-.020,.040,8.608]]);

// Gedrongen schachten, lisenen en vier topgevels onder de steile leien torenkap.
const towerX = -24.33;
const towerY = -7.19;
const towerFoot = rect(-27.83,-10.73,-20.88,-3.64);
const towerTop = rect(towerX-3.40,towerY-3.37,towerX+3.40,towerY+3.37);
const towerShaft = loft(towerFoot,groundNap+base,towerTop,37.81);
const towerPlinth = prism(rect(-27.89,-10.78,-20.82,-3.60),base,z(2.35));
const towerFaces = [[[-27.80,towerY],[1,0]], [[-20.87,towerY],[-1,0]],
  [[towerX,-10.70],[0,1]], [[towerX,-3.66],[0,-1]]];
const naveDormers = [-8.0,-.8,6.65].map(u => roofed(rect(u-.81,-5.24,u+.81,-3.48),[
  [.73,0,16.91-.73*u],[-.73,0,16.91+.73*u],
]));
const towerRibs = towerFaces.flatMap(([point,normal])=>[-2.65,2.65].map(w=>hull([
  ...faceProfile(point,normal,[[w-.46,2.10],[w+.46,2.10],[w+.46,36.74],[w-.46,36.74]],.11),
  ...faceProfile(point,normal,[[w-.46,2.57],[w+.46,2.57],[w+.46,36.67],[w-.46,36.67]],-.22),
])));
const cornerHeights=[37.72,37.69,37.78,37.79];
const corners = towerTop.map(([u,v],i) => [u,v,z(cornerHeights[i])]);
const top = [towerX,towerY,z(49.36)];
const shoulders = corners.map((corner,i) => {
  const next = corners[(i+1)%4];
  return [(corner[0]+next[0])/2,(corner[1]+next[1])/2,z(41.47)];
});
const roof = corners.map((corner,i)=>hull([
  [towerX,towerY,z(37.52)],[corner[0],corner[1],z(37.52)],
  [shoulders[i][0],shoulders[i][1],z(37.52)],
  [shoulders[(i+3)%4][0],shoulders[(i+3)%4][1],z(37.52)],
  corner,shoulders[i],shoulders[(i+3)%4],top,
]));
const mass = union([
  nave,front,frontPortal,frontNorthChapel,southAisle,northAisle,...southBays,...northBays,...chapels,...aisleButtresses,
  crossing,southTransept,northTransept,transeptGable,centralFinial,chimney,choir,...choirFlanks,
  link,linkEast,rectory,rectoryPorch,rectoryAnnex,
  towerShaft,towerPlinth,...towerRibs,...naveDormers,...roof,
]);

const towerNiches = towerFaces.flatMap(([[u,v],[nx,ny]]) => [-1.57,0,1.57].flatMap(w => {
  const at=[u-w*ny,v+w*nx];
  return [niche(at,[nx,ny],.98,33.15,36.85,.49,.52),niche(at,[nx,ny],.92,11.3,25.75,.39,.45)];
}));
const sideWindows = [-13.48,-7.21,-.85,4.03].flatMap(u=>[
  niche([u,-6.92],[0,1],1.38,11.17,15.04,.46,.54),
  niche([u,11.22],[0,-1],1.38,11.29,15.05,.45,.54),
]);
const bayWindows = [-18.46,-4.08].flatMap((u,i)=>[-.65,.65].flatMap(d=>[
  niche([u+d,[-13.50,-12.78][i]],[0,1],.91,2.42,5.97,.56,.47),
  niche([u+d,[17.81,16.96][i]],[0,-1],.91,2.42,6.01,.56,.47),
]));
const rectoryFront = [11.91,39.408];
const rectoryNormal = [.574,-.819];
const rectoryWindows = [-5.28,-3.47,-1.69,0,1.71,3.54,5.25].flatMap(w => {
  const centre = [rectoryFront[0]-w*rectoryNormal[1],rectoryFront[1]+w*rectoryNormal[0]];
  return [
    niche(centre,rectoryNormal,1.06,2.50,4.52,.32),
    niche(centre,rectoryNormal,1.07,5.91,8.35,.32),
  ];
});
const church = mass.subtract(union([
  ...towerNiches,...sideWindows,...bayWindows,...rectoryWindows,
  niche([-25.54,2.12],[1,0],3.08,1.10,7.37,.64,2.04),
  niche([-25.12,-2.48],[1,0],1.10,1.28,5.21,.38,.60),
  niche([-25.12,6.64],[1,0],1.11,1.30,5.23,.38,.60),
  roundNiche([-25.09,2.12],[1,0],1.69,12.33,.43),
  roundNiche([-27.80,towerY],[1,0],.84,29.82,.33),
  roundNiche([towerX,-10.70],[0,1],.84,29.82,.33),
  roundNiche([14.25,-17.65],[0,1],1.52,13.23,.41),
  ...[11.09,17.39].map(u=>niche([u,-17.67],[0,1],1.36,4.25,9.30,.43,.70)),
  niche([14.16,-19.19],[0,1],1.36,4.25,9.30,.68,.70),
  niche([27.25,2.12],[-1,0],1.21,6.13,11.24,.49,.62),
]));
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Vredeskerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-31,-10],[-29,3],[-25,12],[4,-15],[13,-21],[29,2],[25,24],[19,45],[3,34],[1,20],[-11,18]],
  replacesBuildings:["NL.IMBAG.Pand.0363100012107328"],
  description:"Amsterdamse Vredeskerk van Jos Bekkers met asymmetrische fronttoren, driebeukige kruiskerk en schuin aangebouwde pastorie.",
  realWorld:{heightMetres:48.31,architect:"Jos Bekkers",construction:"1922–1924"},
  sources:[
    "https://amsterdamopdekaart.nl/1850-1940/Vredeskerkplein/Vredeskerk",
    "https://allesover020.nl/monument/vredeskerk-amsterdam-gm200461/",
    "https://bisdomhaarlem-amsterdam.nl/?id=6231&p=news",
    "https://vredeskerk.nl/",
    "https://commons.wikimedia.org/wiki/Category:Vredeskerk_(Amsterdam)",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012107328",
  ],
}});
