import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "wilhelminakerk-bussum";
const origin = [139708,476452];
const angle = -.88*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.37;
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

function roundNiche(point,normal,radius,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[.97*w,h-1.42*(depth+.14)]),depth),
  ]);
}

// Langskap en dwarsschip, met afgeschuinde achterkant boven de lage zalen.
const navePlanes=[[1.685,-.007,22.098],[-1.669,.007,21.113],[.013,2.768,46.098]];
const nave=roofed(rect(-7.74,-13.19,7.69,20.44),navePlanes);
const northGable=roofed(rect(-7.89,20.05,7.55,20.61),[
  [1.681,-.007,22.32],[-1.669,.007,21.335],
]);
const crossingWest=roofed(rect(-10.06,-5.24,-1.47,6.74),[
  [-.018,1.684,17.777],[.003,-1.663,20.326],
]);
const crossingEast=roofed([
  [1.07,-5.09],[9.62,-5.10],[9.62,-5.52],[10.38,-5.52],[10.38,-4.50],
  [10.10,-4.50],[10.10,5.42],[10.43,5.43],[10.43,6.43],[9.61,6.43],
  [9.61,6.82],[1.09,6.82],
],[[.021,1.68,17.839],[-.002,-1.673,20.255]]);
const sideWings=[
  roofed(rect(-10.05,6.49,-7.55,20.44),[[.024,-.001,9.307]]),
  roofed(rect(7.10,6.39,9.62,15.01),[[-.019,-.005,9.313]]),
  roofed(rect(-10.06,-9.41,-7.18,-4.97),[[.640,-.008,11.833]]),
  roofed(rect(-10.06,-12.80,-7.21,-9.29),[[.022,.002,4.586]]),
  roofed(rect(6.56,-12.93,9.59,-4.94),[[-.541,.008,10.797]]),
];

// Lage zalen aan de zuidkant en de hogere achterste bouwdelen met kap.
const rearHall=roofed([
  [-10.06,-20.44],[4.32,-20.45],[4.31,-13.12],[-4.67,-12.84],[-4.67,-9.16],
  [-7.47,-9.23],[-7.44,-12.37],[-10.06,-12.37],
],[[.007,-.007,12.655],[.021,2.259,56.076],[2.391,-.025,33.510]]);
const rearWesternRoom=roofed(rect(-10.06,-17.91,-4.53,-12.28),[[.014,-.002,9.998]]);
const rearCentralRoof=roofed(rect(-4.83,-15.10,4.53,-12.07),[[-.002,-2.091,-17.093],[.013,2.768,46.098]]);
const rearEasternRoom=roofed(rect(3.69,-20.45,9.57,-12.61),[
  [-.041,1.612,42.048],[-.005,-1.653,-12.391],[-1.127,-.086,18.222],
]);
const eastLink=roofed(rect(5.41,-13.02,9.59,-10.51),[[.014,0,6.25]]);

// De vierkante toren, met een geprofileerde aansluiting op de leien spits.
const towerFoot=rect(3.68,14.64,9.63,20.53);
const towerTop=rect(3.91,14.88,9.45,20.39);
const tower=loft(towerFoot,groundNap+base,towerTop,32.61);
const towerShoulder=loft(rect(3.96,14.91,9.40,20.33),31.84,
  rect(3.89,14.81,9.48,20.43),32.67);
const spireFoot=rect(3.97,14.91,9.38,20.32);
const spire=hull([...ring3(spireFoot,z(32.60)),[7.31,17.70,z(40.32)]]);
const step=loft(rect(-2.41,20.34,1.12,21.23),groundNap+base,
  rect(-2.30,20.37,1.01,20.97),1.83);
const mass=union([
  nave,northGable,crossingWest,crossingEast,...sideWings,
  rearHall,rearWesternRoom,rearCentralRoof,rearEasternRoom,eastLink,
  tower,towerShoulder,spire,step,
]);

const towerFaces=[
  [[3.92,17.63],[1,0]],[[9.46,17.63],[-1,0]],
  [[6.66,14.87],[0,1]],[[6.66,20.39],[0,-1]],
];
const towerCuts=towerFaces.flatMap(([[u,v],[nx,ny]])=>[
  roundNiche([u,v],[nx,ny],.79,30.38,.35),
  ...[-.65,.65].map(w=>niche([u-w*ny,v+w*nx],[nx,ny],.91,25.51,28.99,.48)),
  niche([u,v],[nx,ny],.43,19.19,20.74,.35),
]);
const frontLights=[-3.85,-2.42,-.97,.46,1.89].map(u=>
  niche([u,20.63],[0,-1],.91,8.35,15.54,.50));
const transeptLights=[-2.29,-.78,.74,2.27,3.83].map(v=>
  niche([10.11,v],[-1,0],.92,7.34,13.43,.43));
const westLights=[-2.25,-.73,.79,2.32,3.85].map(v=>
  niche([-10.08,v],[1,0],.92,7.34,13.48,.46));
const church=mass.subtract(union([
  ...towerCuts,...frontLights,...transeptLights,...westLights,
  niche([-.66,20.62],[0,-1],3.80,1.73,6.15,.66,1.53),
  niche([-.66,20.62],[0,-1],3.01,1.74,5.69,1.03,1.31),
  niche([-7.14,20.47],[0,-1],1.29,1.78,4.05,.48,.60),
  niche([8.24,20.55],[0,-1],1.17,1.73,4.11,.42,.55),
  ...[8.91,11.21,13.50].map(v=>niche([9.64,v],[-1,0],1.08,4.73,7.29,.40)),
  ...[-8.26,-6.69,-5.12].map(u=>niche([u,-20.46],[0,1],.93,3.73,6.02,.37)),
  niche([6.36,-20.46],[0,1],1.31,5.39,8.27,.40),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Wilhelminakerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-19],[-11,-14],[-11,-8],[-11,-2],[-11,3],[-11,9],[-11,15],[-11,22],[-7,22],[-3,22],
    [2,22],[8,22],[11,19],[11,12],[12,7],[12,1],[11,-11],[11,-16],[11,-20]],
  replacesBuildings:["NL.IMBAG.Pand.0381100000117812"],
  description:"Bussumse Wilhelminakerk van Tjeerd Kuipers met steile kruiskappen, asymmetrische vierkante toren en rondboogportaal.",
  realWorld:{heightMetres:38.95,architect:"Tjeerd Kuipers",construction:"1925–1926"},
  sources:[
    "https://www.wilhelminakerkbussum.nl/gebouw/",
    "https://www.openmonumentendag.nl/monument/wilhelminakerk/",
    "https://www.historischekringbussum.nl/publicaties/foto-van-de-maand/3347-oktober-2025",
    "https://www.tgooi.info/bussum/wilhelminakerk.php",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000117812",
  ],
}});
