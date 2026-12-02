import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "evangelisch-lutherse-gemeente-het-gooi-bussum";
const origin = [139649,477037];
const angle = 1.40*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.29;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(20)));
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
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.81)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

// Kruiskerk met de in 1937 verlengde westarm en twee lage aanbouwen aan de Brinklaan.
const westRoof=[[-.031,-.995,9.872],[.038,.983,11.401]];
const eastRoof=[[-.035,-1.001,9.834],[.029,.995,11.401]];
const westNave=roofed([
  [-9.60,-3.78],[-.34,-3.72],[-.29,2.77],[-9.52,2.63],
],westRoof);
const eastNave=roofed([
  [-.60,-4.40],[8.88,-4.48],[8.88,2.19],[-.57,2.47],
],eastRoof);
const transept=roofed([
  [-3.80,-8.73],[2.67,-8.73],[3.25,-3.96],[3.21,6.81],[-3.34,6.80],
  [-3.34,4.00],[-5.06,4.00],[-5.08,-3.77],[-5.29,-3.86],[-5.30,-5.47],[-3.80,-5.48],
],[[.989,-.034,10.848],[-1.011,.043,10.358]]);
const longAnnex=roofed(rect(2.42,-8.34,7.56,-4.23),[[-.445,.020,7.547]]);
const shortAnnex=roofed(rect(3.03,2.03,8.03,6.58),[[-.450,.010,7.556]]);
const northLink=roofed([
  [3.15,6.11],[7.46,6.12],[7.46,8.99],[3.22,8.99],[3.22,6.70],[2.97,6.68],
],[[-.027,-.028,4.762]]);

// Westfront met de oplopende reeks smalle nissen en de kleine kap boven de ingang.
const front=roofed(rect(-9.66,-3.79,-9.24,2.63),[
  [-.029,-.995,10.018],[.038,.983,11.637],
]);
const porch=roofed(rect(-10.29,-1.81,-9.35,.67),[
  [0,1.08,6.89],[0,-1.05,5.67],
]);
const sidePorch=roofed(rect(-5.65,2.44,-4.61,4.19),[
  [.75,0,9.18],[-.72,0,1.74],[0,-.24,5.08],
]);
const frontCornice=[[-3.88,-3.35],[2.29,2.76]].map(([v0,v1])=>loft(
  rect(-9.57,v0+.125,-9.32,v1-.155),7.04,rect(-9.77,v0,-9.28,v1),7.45,
));
const step=loft(rect(-10.56,-1.71,-10.04,.61),groundNap+base,rect(-10.39,-1.66,-10.05,.56),1.69);

// Midden op het kruis staat een houten dakruiter met vier gelamelleerde zijden.
const u=-.27;
const v=-.75;
const turretBody=loft(rect(u-1.06,v-1.05,u+1.06,v+1.05),9.33,
  rect(u-.91,v-.89,u+.91,v+.89),11.70);
const turretCornice=loft(rect(u-.81,v-.81,u+.81,v+.81),11.22,
  rect(u-1.23,v-1.19,u+1.23,v+1.19),11.92);
const turretShoulder=rect(u-1.15,v-1.12,u+1.15,v+1.12);
const turretFlare=loft(turretShoulder,11.88,rect(u-.88,v-.87,u+.88,v+.87),12.43);
const turretSpire=hull([...ring3(rect(u-.89,v-.88,u+.89,v+.88),z(12.37)),[u,v+.03,z(16.90)]]);

// De kleine kleine klokgevel aan de Brinklaan staat boven de oostgevel.
const eastBell=prism(rect(7.59,-1.82,8.88,-.14),z(9.46),z(11.62));
const bellCap=hull([
  ...ring3(rect(7.62,-1.82,8.83,-.14),z(11.41)),
  [7.65,-.98,z(12.20)],[8.86,-.98,z(12.20)],
]);
const bellRecess=niche([8.89,-.98],[-1,0],.98,10.38,11.67,.28,.52);
const mass=union([
  westNave,eastNave,transept,longAnnex,shortAnnex,northLink,front,porch,sidePorch,...frontCornice,step,
  turretBody,turretCornice,turretFlare,turretSpire,eastBell,bellCap,
]);

const frontWindows=[-3.00,-2.16,-1.32,-.50,.34,1.18,2.04].map((y,i)=>{
  const raise=(3-Math.abs(3-i))*.85;
  return niche([-9.66,y],[1,0],.46,4.83+raise,6.49+raise,.31,.22);
});
const naveSideWindows=[-8.67,-7.54,-6.43].flatMap(x=>[
  niche([x,-3.78],[0,1],.78,4.62,6.95,.36,.33),
  niche([x,2.65],[0,-1],.78,4.63,6.97,.41,.33),
]);
const turretCuts=[
  [[u-.94,v],[1,0]],[[u+.94,v],[-1,0]],
  [[u,v-.92],[0,1]],[[u,v+.92],[0,-1]],
].map(([point,normal])=>niche(point,normal,.99,10.83,11.37,.27));
const church=mass.subtract(union([
  bellRecess,...frontWindows,...naveSideWindows,...turretCuts,
  niche([-10.29,-.58],[1,0],1.50,1.47,4.51,.59,.65),
  niche([-5.65,3.35],[1,0],.93,1.44,3.67,.43,.27),
  niche([8.89,-.95],[-1,0],1.05,1.43,3.63,.37),
  ...[3.16,4.63,5.78].map(y=>niche([8.05,y],[-1,0],.92,1.91,3.64,.36)),
  niche([-.42,-8.74],[0,1],1.53,3.21,7.47,.38,.79),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Evangelisch-Lutherse Gemeente Het Gooi",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11,-2],[-11,1],[-10,4],[-2,8],[9,6],[10,2],[9,-7],[6,-10],[-6,-7],[-8,-5]],
  replacesBuildings:["NL.IMBAG.Pand.0381100000116308"],
  description:"Bussums Witte Kerkje met gekruiste kappen, steile houten dakruiter, westportaal en open klokgevel aan de Brinklaan.",
  realWorld:{heightMetres:15.61,architect:"Nierop, uitbreiding F.B. Jantzen",construction:"1903; uitbreiding 1937"},
  sources:[
    "https://www.elghetgooi.nl/",
    "https://www.elghetgooi.nl/algemeen/bussum/kerkgebouw-bussum",
    "https://www.historischekringbussum.nl/bussums-historisch-tijdschrift/1227-bht-21-2-pag-3-11",
    "https://www.tgooi.info/bussum/luthersekerk.php",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000116308",
  ],
}});
