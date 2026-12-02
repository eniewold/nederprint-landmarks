import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hervormde-kerk-assendelft";
const origin = [110962,497784];
const angle = 8.59*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .90;
const base = -1;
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

function clockNiche(point,normal,radius,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[.97*w,h-1.42*(depth+.14)]),depth),
  ]);
}

// Zaalkerk met twee gemeten dakvlakken, kopgevels en vlakke noordelijke aanhechting.
const roofPlanes=[[.008,.842,17.437],[-.011,-.836,17.443]];
const nave=roofed(rect(-9.57,-8.60,13.74,8.22),roofPlanes);
const endGables=[
  roofed(rect(-9.66,-8.62,-9.17,8.26),[[.008,.842,17.67],[-.011,-.836,17.68]]),
  roofed(rect(13.45,-8.62,13.91,8.26),[[.008,.842,17.69],[-.011,-.836,17.70]]),
];
const northAnnex=roofed(rect(-13.14,2.24,-9.33,7.10),[[.057,-.001,5.38]]);
const entry=loft(rect(-15.10,-1.19,-14.16,.83),groundNap+base,rect(-14.67,-1.07,-14.16,.71),.84);

// Lesenes op de traveegrenzen hebben een brede aanhechting en een afgeschuinde top.
const bayStrips=[-9.08,-4.70,-.26,4.19,8.63,13.25].flatMap(u=>[
  loft(rect(u-.46,-9.045,u+.46,-8.24),groundNap+base,rect(u-.46,-8.89,u+.46,-8.26),10.02),
  loft(rect(u-.46,7.87,u+.46,8.67),groundNap+base,rect(u-.46,7.91,u+.46,8.51),10.27),
]);
const endStrips=[-8.01,-3.11,2.55,7.55].flatMap(v=>[
  loft(rect(13.60,v-.46,14.23,v+.46),groundNap+base,rect(13.57,v-.46,14.10,v+.46),10.30),
  ...((v<-4||v>4)?[loft(rect(-10.00,v-.46,-9.31,v+.46),groundNap+base,rect(-9.91,v-.46,-9.31,v+.46),10.91)]:[]),
]);
const sideCornices=[
  loft(rect(-9.39,-8.52,13.58,-8.32),9.48,rect(-9.39,-8.80,13.58,-8.24),9.96),
  loft(rect(-9.38,8.00,13.60,8.16),9.84,rect(-9.39,7.96,13.60,8.43),10.34),
];

// Toren, galmzone, wijzerplaten en uitkragende kroonlijst.
const towerX=-11.54;
const towerY=-.16;
const shaft=prism(rect(-14.31,-2.72,-9.34,2.39),base,z(19.43));
const pilasters=[-2.37,2.04].flatMap(v=>[
  loft(rect(-14.76,v-.46,-13.94,v+.46),groundNap+base,rect(-14.60,v-.46,-13.94,v+.46),14.36),
]);
const subCornice=loft(rect(-14.25,-2.65,-9.39,2.31),18.86,rect(-14.49,-2.95,-9.10,2.63),19.53);
const clockBody=prism(rect(-14.24,-2.68,-9.21,2.38),z(19.35),z(23.05));
const crown=loft(rect(-14.18,-2.66,-9.30,2.33),22.30,rect(-14.77,-3.27,-8.55,2.95),23.78);

// De vierzijdige leien kap knikt direct boven de geprofileerde kroonlijst.
const eave=rect(-14.67,-3.17,-8.66,2.80);
const leadShoulder=rect(towerX-2.24,towerY-2.20,towerX+2.24,towerY+2.20);
const tip=[towerX+.11,towerY+.10,z(36.15)];
const spireFoot=loft(eave,23.71,leadShoulder,24.91);
const spire=hull([...ring3(leadShoulder,z(24.87)),tip]);
const dormerFaces=[
  [[-13.33,towerY],[1,0]], [[-9.76,towerY],[-1,0]],
  [[towerX,-1.97],[0,1]], [[towerX,1.64],[0,-1]],
];
const dormers=dormerFaces.map(([point,normal])=>hull([
  ...faceProfile(point,normal,[[-.48,25.96],[.48,25.96],[.48,28.28],[0,29.03],[-.48,28.28]],.35),
  ...faceProfile(point,normal,[[-.48,27.12],[.48,27.12],[.48,28.06],[0,28.69],[-.48,28.06]],-.46),
]));
const mass=union([
  nave,...endGables,northAnnex,entry,...bayStrips,...endStrips,...sideCornices,
  shaft,...pilasters,subCornice,clockBody,crown,spireFoot,spire,...dormers,
]);

const sideWindows=[-6.82,-2.47,1.95,6.42,10.94].flatMap(u=>[
  niche([u,-8.60],[0,1],1.84,4.01,8.71,.42,.90),
  niche([u,8.22],[0,-1],1.84,4.01,8.87,.42,.90),
]);
const upperFaces=[
  [[-14.25,towerY],[1,0]], [[-9.20,towerY],[-1,0]],
  [[towerX,-2.69],[0,1]], [[towerX,2.39],[0,-1]],
];
const bells=[
  [[-14.31,towerY],[1,0]], [[-9.34,towerY],[-1,0]],
  [[towerX,-2.72],[0,1]], [[towerX,2.39],[0,-1]],
].flatMap(([[u,v],[nx,ny]]) => [-.72,.72].map(w=>niche([u-w*ny,v+w*nx],[nx,ny],.93,15.77,18.75,.39,.39)));
const church=mass.subtract(union([
  ...sideWindows,...bells,
  ...upperFaces.map(([point,normal])=>clockNiche(point,normal,.97,21.14,.36)),
  niche([-14.32,towerY],[1,0],1.55,1.11,4.03,.39),
  niche([-14.32,towerY],[1,0],1.40,5.18,7.57,.35),
  niche([-14.32,towerY],[1,0],1.66,8.05,13.73,.41,.82),
  niche([-9.66,-5.43],[1,0],1.55,3.98,8.69,.36,.78),
  niche([-9.66,5.43],[1,0],1.55,5.06,8.74,.35,.77),
  ...[-5.58,5.18].map(v=>niche([13.92,v],[-1,0],1.34,4.35,8.59,.41,.69)),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Hervormde Kerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-5],[-11,-8],[-7,-10],[-3,-10],[2,-10],[6,-10],[11,-10],[14,-10],[16,-6],[15,0],[16,5],[-10,10]],
  replacesBuildings:["NL.IMBAG.Pand.0479100000001730"],
  description:"Neorenaissance-zaalkerk op de kerkterp van Assendelft, met vijf traveeën, kloktoren en steile leien spits. Tegenwoordig Cultuurplein 364.",
  realWorld:{heightMetres:35.25,architect:"N. de Wolf en C. van Foreest",construction:"1894–1895"},
  sources:[
    "https://www.cultuurplein364.nl/het-verhaal/",
    "https://www.openmonumentendag.nl/monument/cultuurplein-364/",
    "https://assendelft.protestantsekerk.net/default.aspx?lIntNavId=14419",
    "https://www.historischgenootschapassendelft.nl/files/Fietsroute%20monumenten%20Assendelft.pdf#page=14",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001730",
  ],
}});
