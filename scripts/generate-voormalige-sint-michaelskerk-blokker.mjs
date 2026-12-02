import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "voormalige-sint-michaelskerk-blokker";
const origin = [135139,519431];
const angle = 119.95*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.07;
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
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.sin(t)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

// Langskap en de lagere langsbeuk, met een doorlopend vlak aansluitend op de kerkzaal.
const roofPlanes=[[.009,-.944,14.028],[-.007,.877,11.899]];
const nave=roofed([
  [-14.04,-4.41],[16.29,-4.42],[16.28,6.90],[3.3,6.81],[-14.04,6.61],
],roofPlanes);
const rearGable=roofed(rect(-14.11,-4.49,-13.75,6.64),[
  [.009,-.942,14.198],[-.007,.878,12.053],
]);
const sideAisle=roofed(rect(-14.03,-8.13,10.81,-3.11),[[-.001,.367,9.931]]);
const shoulderRoom=roofed([
  [10.33,-7.59],[14.28,-7.61],[14.28,-4.31],[9.90,-4.27],
],[[.068,.875,8.416]]);
const backRoom=roofed(rect(-14.04,6.36,-9.12,9.46),[[.005,-.039,3.862]]);
const aislePiers=[-12.09,-7.69,-3.36,.96,5.30,9.54].map(u=>loft(
  rect(u-.46,-8.26,u+.46,-7.80),groundNap+base,rect(u-.46,-8.18,u+.46,-7.80),6.88,
));
const cornice=loft(rect(-13.96,-8.09,10.63,-7.85),6.42,rect(-13.96,-8.36,10.63,-7.77),6.83);

// Neoclassicistische voorgevel met rondboognissen en hoekpinakels.
const facade=roofed(rect(15.91,-4.51,16.43,6.90),[
  [.009,-.952,14.45],[-.007,.885,12.30],
]);
const towerProjected=roofed(rect(16.08,-.20,17.22,2.88),[[0,0,10.92]]);
const facadePiers=[-4.20,6.55].map(v=>loft(
  rect(15.17,v-.56,16.60,v+.56),groundNap+base,rect(15.22,v-.55,16.57,v+.55),7.51,
));
const facadeBands=[
  loft(rect(17.02,-.20,17.21,2.87),7.15,rect(16.98,-.28,17.38,2.95),7.51),
  loft(rect(17.02,-.20,17.21,2.87),3.12,rect(16.97,-.27,17.36,2.93),3.52),
];
const pinnacles=[-4.20,6.55].flatMap((v,i)=>{
  const u=15.96;
  const start=[7.48,7.44][i];
  const body=rect(u-.52,v-.51,u+.52,v+.51);
  const ledge=rect(u-.54,v-.53,u+.54,v+.53);
  return [
    loft(rect(u-.58,v-.54,u+.57,v+.54),start-.34,rect(u-.67,v-.64,u+.66,v+.64),start+.02),
    loft(body,start-.08,rect(u-.48,v-.47,u+.48,v+.47),start+2.42),
    loft(rect(u-.41,v-.41,u+.41,v+.41),start+2.06,ledge,start+2.34),
    hull([...ring3(rect(u-.515,v-.505,u+.515,v+.505),z(start+2.315)),[u,v,z(start+4.50)]]),
  ];
});

// Vier houten frontalen en de gereconstrueerde leien spits.
const towerX=15.65;
const towerY=1.36;
const square=rect(14.03,-.18,17.19,2.865);
const shaft=prism(square,z(9.50),z(12.05));
const belfry=prism(rect(14.11,-.11,17.12,2.81),z(11.93),z(14.67));
const belfryBand=loft(rect(14.11,-.11,17.12,2.81),11.68,rect(13.96,-.27,17.27,2.99),12.04);
const towerFaces=[
  [[17.12,towerY],[-1,0]],[[14.10,towerY],[1,0]],
  [[towerX,-.12],[0,1]],[[towerX,2.81],[0,-1]],
];
const towerGables=towerFaces.map(([point,normal])=>hull([
  ...faceProfile(point,normal,[[-1.42,14.02],[1.42,14.02],[0,16.24]],.43),
  ...faceProfile(point,normal,[[-1.44,14.51],[1.44,14.51],[0,16.03]],-.04),
]));
const shoulder=[
  [towerX-1.36,towerY-.62],[towerX-.62,towerY-1.36],[towerX+.62,towerY-1.36],[towerX+1.36,towerY-.62],
  [towerX+1.36,towerY+.62],[towerX+.62,towerY+1.36],[towerX-.62,towerY+1.36],[towerX-1.36,towerY+.62],
];
const smallerShoulder=shoulder.map(([u,v])=>[towerX+.76*(u-towerX),towerY+.76*(v-towerY)]);
const spireFoot=loft(shoulder,14.59,smallerShoulder,16.07);
const spire=hull([...ring3(smallerShoulder,z(16.01)),[15.57,1.34,z(20.37)]]);
const step=loft(rect(17.10,.25,17.66,2.45),groundNap+base,rect(17.10,.38,17.42,2.32),.25);
const mass=union([
  nave,rearGable,sideAisle,shoulderRoom,backRoom,...aislePiers,cornice,
  facade,towerProjected,...facadePiers,...facadeBands,...pinnacles,shaft,belfry,belfryBand,
  ...towerGables,spireFoot,spire,step,
]);

const bellCuts=towerFaces.map(([point,normal])=>niche(point,normal,1.56,12.23,14.97,.45,.70));
const aisleCuts=[-9.86,-5.51,-1.20,3.13,7.44].map(u=>niche([u,-8.14],[0,1],1.50,2.10,6.13,.37,.70));
const clerestoryCuts=[-10.50,-5.91,-1.37,3.12,7.69].map(u=>niche([u,6.81], [0,-1],1.24,4.32,7.19,.47,.59));
const church=mass.subtract(union([
  ...bellCuts,...aisleCuts,...clerestoryCuts,
  niche([17.23,1.35],[-1,0],1.85,.21,4.32,.56,.82),
  niche([17.23,1.35],[-1,0],1.54,7.82,10.97,.48,.70),
  ...[-2.62,4.86].map(v=>niche([16.44,v],[-1,0],1.48,2.25,6.63,.43,.72)),
  niche([-14.12,1.35],[1,0],2.08,4.39,9.83,.49,.93),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Voormalige Sint-Michaëlskerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15,-9],[-15,-6],[-15,0],[-15,5],[-15,9],[-12,-10],[-8,-10],[-4,-10],
    [0,-10],[4,-10],[8,-10],[12,-9],[16,-6],[18,-3],[18,1],[18,5],[16,8]],
  replacesBuildings:["NL.IMBAG.Pand.0405100000551781"],
  description:"Neoclassicistische Blokkerk van Theo Molkenboer met rondboogvensters, in 2014 teruggeplaatste torenspits en twee pinakels.",
  realWorld:{heightMetres:20.44,architect:"Theo Molkenboer",construction:"1852–1853; spits herplaatst in 2014"},
  sources:[
    "https://www.openmonumentendag.nl/monument/sint-michaelkerk-2/",
    "https://www.blokkerk.nl/",
    "https://pronkbouw.nl/projecten/blokker-voormalige-sint-michaelskerk",
    "https://mooinoord-holland.nl/wp-content/uploads/2025/01/KV_boekje_2021_A5_defdef_mail.pdf#page=48",
    "https://erfgoedstem.nl/feestelijke-plaatsing-toren-op-molkenboer-kerk-st-michael-te-blokker/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551781",
  ],
}});
