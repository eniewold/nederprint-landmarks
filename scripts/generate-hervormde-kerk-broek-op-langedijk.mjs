import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hervormde-kerk-broek-op-langedijk";
const origin = [115830,521271];
const angle = -3.42*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .19;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill]];
  if(rise) {
    for(let i=0;i<=14;i++) {
      const t=i*Math.PI/14;
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.80)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

// Schip, bredere westgevel en de steilere, iets lagere koorkap.
const nave=roofed([
  [-15.64,-6.30],[3.23,-6.67],[3.28,5.75],[-15.72,5.70],
],[[.024,-1.286,14.706],[-.013,1.323,15.382]]);
const frontNave=roofed(rect(-15.83,-6.24,-15.31,5.69),[
  [.024,-1.286,14.91],[-.013,1.323,15.58],
]);
const choir=roofed([
  [2.91,-5.24],[15.72,-5.36],[18.38,-2.81],[18.62,1.02],
  [16.12,3.98],[16.02,4.14],[2.98,4.14],
],[
  [-.011,1.444,14.692],[-.023,-1.394,13.559],
  [-.960,-.986,26.862],[-1.084,.973,29.665],[-1.406,.138,33.701],
]);
const sacristy=roofed([
  [6.94,3.95],[16.10,3.91],[16.10,4.53],[16.87,4.55],
  [16.85,4.65],[15.95,4.65],[15.95,5.01],[7.38,5.05],[7.37,4.61],[6.94,4.58],
],[[.017,-.476,5.248]]);

// De gemetselde steunberen zijn naar boven toe smaller en lopen in de muur.
const navePiers=[-14.99,-10.46,-6.03,-1.57,2.63].flatMap(u=>[
  loft(rect(u-.48,-7.39,u+.49,-6.16),groundNap+base,rect(u-.47,-6.63,u+.48,-6.16),6.47),
  loft(rect(u-.48,5.54,u+.48,7.06),groundNap+base,rect(u-.47,5.53,u+.47,6.12),6.91),
]);
const frontPiers=[
  loft(rect(-16.94,-6.39,-15.50,-5.37),groundNap+base,rect(-15.96,-6.34,-15.50,-5.40),7.03),
  loft(rect(-16.96,4.83,-15.61,5.84),groundNap+base,rect(-16.07,4.85,-15.60,5.83),7.08),
];
const choirPiers=[3.04,7.30,11.67].map(u=>loft(
  rect(u-.48,-6.12,u+.49,-5.13),groundNap+base,rect(u-.47,-5.53,u+.48,-5.12),6.67,
));
const apsePiers=[
  [[[15.37,-5.57],[15.70,-6.19],[16.65,-5.78],[16.30,-4.76],[15.72,-4.84]],[[15.42,-5.30],[15.75,-5.71],[16.08,-5.57],[16.06,-4.91],[15.68,-4.87]]],
  [[[17.83,-3.04],[19.17,-3.32],[19.47,-2.46],[18.42,-2.12]],[[17.96,-2.94],[18.75,-3.05],[18.90,-2.53],[18.32,-2.22]]],
  [[[18.21,.90],[19.45,1.18],[19.17,1.99],[18.09,1.67]],[[18.24,.93],[18.97,1.13],[18.80,1.72],[18.12,1.58]]],
].map(([foot,top])=>loft(foot,groundNap+base,top,6.71));

// Het naar achteren geplaatste houten klokkenhuis en de uitkragende kaprand.
const towerX=-13.66;
const towerY=-.44;
const towerFoot=rect(-15.58,-2.26,-11.80,1.45);
const towerTop=rect(-15.49,-2.20,-11.89,1.36);
const tower=loft(towerFoot,11.86,towerTop,18.99);
const lowerCornice=loft(rect(-15.49,-2.14,-11.91,1.33),16.61,
  rect(-15.62,-2.32,-11.76,1.51),16.99);
const upperCornice=loft(rect(-15.43,-2.12,-11.94,1.29),18.62,
  rect(-15.72,-2.43,-11.64,1.60),19.09);
const octagonal=[[-1.79,-.79],[-.79,-1.79],[.79,-1.79],[1.79,-.79],[1.79,.79],[.79,1.79],
  [-.79,1.79],[-1.79,.79]].map(([u,v])=>[towerX+u,towerY+v]);
const shoulder=octagonal.map(([u,v])=>[towerX+.68*(u-towerX),towerY+.68*(v-towerY)]);
const flare=loft(octagonal,18.99,shoulder,20.77);
const needle=hull([...ring3(shoulder,z(20.72)),[-13.73,-.56,z(26.35)]]);
const step=loft(rect(-16.15,-1.52,-15.62,.76),groundNap+base,
  rect(-15.91,-1.44,-15.62,.68),.34);
const mass=union([
  nave,frontNave,choir,sacristy,...navePiers,...frontPiers,...choirPiers,...apsePiers,
  tower,lowerCornice,upperCornice,flare,needle,step,
]);

const bellFaces=[
  [[-15.56,towerY],[1,0]],[[-11.83,towerY],[-1,0]],
  [[towerX,-2.23],[0,1]],[[towerX,1.41],[0,-1]],
];
const bells=bellFaces.flatMap(([[u,v],[nx,ny]])=>[-.61,.61].map(w=>
  niche([u-w*ny,v+w*nx],[nx,ny],.91,17.04,18.58,.35,.37)));
const sideNiches=[-12.72,-8.25,-3.94,.39].flatMap(u=>[
  niche([u,-6.58],[0,1],1.53,2.15,5.93,.62,.65),
  niche([u,5.73],[0,-1],1.60,2.14,6.11,.41,.69),
]);
const choirCuts=[5.18,9.52,13.62].map(u=>niche([u,-5.40],[0,1],1.47,2.22,5.82,.47,.69));
const church=mass.subtract(union([
  ...bells,...sideNiches,...choirCuts,
  niche([-15.85,towerY],[1,0],1.79,.27,2.83,.57,.72),
  niche([-15.85,towerY],[1,0],1.70,3.54,8.94,.37,.69),
  niche([-15.56,towerY],[1,0],1.24,15.28,16.58,.34),
  niche([18.70,-.92],[-1,0],1.16,1.63,3.54,.48),
  niche([18.70,.22],[-1,0],1.06,4.07,5.63,.43,.48),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Hervormde kerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-5],[-19,0],[-19,4],[-14,-9],[-8,-9],[-3,-9],[3,-9],[8,-8],
    [13,-7],[19,-5],[21,0],[18,4],[12,7],[7,7],[2,9],[-3,9],[-9,9],[-14,9]],
  replacesBuildings:["NL.IMBAG.Pand.0416100000201868"],
  description:"Laatgotische Hervormde kerk met steunberen, lager driezijdig koor en negentiende-eeuwse houten geveltoren.",
  realWorld:{heightMetres:26.16,construction:"15e–16e eeuw; voorgevel en toren omstreeks 1860"},
  sources:[
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/23923",
    "https://www.hervormdbol.nl/historie",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0041.php",
    "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Broek_op_Langedijk)",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0416100000201868",
  ],
}});
