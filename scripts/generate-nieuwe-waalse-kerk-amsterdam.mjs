import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nieuwe-waalse-kerk-amsterdam";
const origin = [121390,486272];
const angle = -102.75*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .76;
const base = -.35;
const z = (nap) => nap-groundNap;
const front = [-1,0], back = [1,0];

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}
function facadeProfile(outline,start,end) {
  return prism(outline,start,end)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]);
}

const hallRidge=20.15;
const mainHall=roofed(rect(-14.05,-7.55,14.18,7.44), [
  [.002,.509,20.074],[-.001,-.526,20.186],
]);

// De stompe hoofdzaalkap draagt de lange, verhoogde lichtkap.
const lightRidge=22.26;
const lightRoof=roofed(rect(-14.03,-3.85,11.02,3.87),[
  [-.007,.512,22.059],[-.013,-.521,22.158],[-2.00,0,42.18],
]);
const lightFrame = [-8.98,-3.72,1.53,6.69].map(u=>{
  const roof=(x,y)=>Math.min(-.007*x+.512*y+22.059,-.013*x-.521*y+22.158,-2*x+42.18);
  const sections=[[-3.85,.04],[.04,3.87]];
  return sections.map(([a,b])=>hull(rect(u-.47,a,u+.47,b).flatMap(([x,y])=>
    [[x,y,z(roof(x,y)-.17)],[x,y,z(roof(x,y)+.13)]])));
}).flat();

const roofHousing=roofed(rect(3.38,-6.03,9.78,-3.65),[[.003,-.051,20.095]]);
const gardenRisalit=roofed(rect(14.03,-1.56,15.37,1.46),[[.04,0,3.82]]);
const rearRoofPost=loft(rect(13.45,-.47,14.16,.47),19.43,rect(13.49,-.43,14.15,.42),20.31);

// De gevelopstand volgt het ontwerp van Godefroy met klauwstukken en vijf bekroningen.
const facadeOutline=[
  [-7.55,base],[7.44,base],[7.44,z(16.81)],[6.79,z(16.81)],[3.36,z(18.63)],
  [3.31,z(21.10)],[.39,z(22.60)],[-.46,z(22.60)],[-3.40,z(21.10)],[-3.44,z(18.63)],
  [-6.91,z(16.81)],[-7.55,z(16.81)],
];
const facade=facadeProfile(facadeOutline,-14.22,-13.80);
const centralPanel=facadeProfile([
  [-3.54,base],[3.49,base],[3.49,z(21.02)],[.39,z(22.61)],[-.46,z(22.61)],[-3.54,z(21.02)],
],-14.42,-13.75);

function belt(v0,v1,face,low,high,depth) {
  return hull([
    ...ring3(rect(face+.04,v0,face+.28,v1),z(low)),
    ...ring3(rect(face-depth,v0,face+.27,v1),z(high-Math.min(.085,(high-low)*.22))),
    ...ring3(rect(face-depth,v0,face+.27,v1),z(high)),
  ]);
}
const facadeBelts = [2.41,4.76,5.62,6.85,13.85,14.58,16.31].flatMap(h=>[
  belt(-7.52,7.42,-14.22,h-.37,h,.18),
  belt(-3.52,3.46,-14.42,h-.40,h,.18),
]);
const stoneBands = [2.82,3.34,3.88,4.38].flatMap(h=>[
  belt(-7.52,-5.95,-14.22,h-.20,h,.08),
  belt(-4.99,-3.51,-14.22,h-.20,h,.08),
  belt(-3.51,-1.35,-14.42,h-.20,h,.08),
  belt(1.34,3.47,-14.42,h-.20,h,.08),
  belt(3.47,4.83,-14.22,h-.20,h,.08),
  belt(5.81,7.41,-14.22,h-.20,h,.08),
]);

function pilaster(v,face,width,low,high) {
  const shaft=rect(face-.11,v-width/2,face+.28,v+width/2);
  const column=hull([
    ...ring3(rect(face+.08,v-width/2,face+.35,v+width/2),z(low-.37)),
    ...ring3(shaft,z(low)),...ring3(shaft,z(high+.06)),
  ]);
  return union([column,belt(v-width*.49,v+width*.49,face-.10,high-.20,high+.11,.11)]);
}
const pilasters = [-3.04,2.95].flatMap(v=>[
  pilaster(v,-14.44,.88,7.00,13.78),pilaster(v,-14.44,.88,14.61,18.61),
]);
function finial(v,w,bottom,bodyTop,capTop) {
  const post=rect(-14.33,v-w/2,-13.45,v+w/2);
  const lip=rect(-14.41,v-(w+.11)/2,-13.37,v+(w+.11)/2);
  const crest=rect(-14.24,v-w*.40,-13.55,v+w*.40);
  return union([
    loft(rect(-14.18,v-w/2,-13.45,v+w/2),bottom-.23,post,bottom),
    prism(post,z(bottom-.01),z(bodyTop)),
    loft(post,bodyTop-.18,lip,bodyTop+.03),
    hull([...ring3(crest,z(bodyTop+.01)),[-13.90,v,z(capTop)]]),
  ]);
}
const frontTop=23.96;
const crowns=[
  finial(-.04,.94,21.75,23.34,frontTop),
  ...[-3.07,2.98].map(v=>finial(v,.93,19.86,21.52,22.22)),
  ...[-7.03,6.95].map(v=>finial(v,.91,16.27,18.72,19.34)),
];

function roundedNiche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:15},(_,i)=>{
    const a=i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.42*depth)]);
}
const apertures=[
  roundedNiche([-14.42,-.04],front,2.36,1.17,4.66,.47,.12),
  ...[-5.48,5.36].map(v=>roundedNiche([-14.22,v],front,1.50,1.13,4.27,.42,.13)),
  roundedNiche([-14.42,-.04],front,2.93,6.90,13.33,.68,1.45),
  ...[-5.48,5.36].map(v=>roundedNiche([-14.22,v],front,1.61,6.91,9.96,.55,.81)),
  ...[-5.98,-4.98,4.86,5.86].map(v=>roundedNiche([-14.22,v],front,.77,11.68,13.01,.36,.38)),
  roundedNiche([-14.42,-.04],front,1.52,16.43,19.80,.44,.74),
  ...[-1.71,1.62].map(v=>roundedNiche([-14.42,v],front,.96,16.43,19.03,.36,.48)),
  ...[-2.21,-1.49,-.76,-.04,.68,1.42,2.16].map(v=>roundedNiche(
    [-14.42,v],front,.53,20.32-Math.abs(v+.04)*.35,21.83-Math.abs(v+.04)*.42,.25,.27)),
  ...[3.77,4.26,4.75,5.24,5.73,6.22,6.71].flatMap(v=>[-1,1].map(s=>roundedNiche(
    [-14.22,s*v-.05],front,.40,15.20,16.15,.23,.20))),
  roundedNiche([14.18,-.07],back,2.88,7.12,13.80,.41,1.44),
  ...[-5.47,5.37].map(v=>roundedNiche([14.18,v],back,1.54,6.91,10.31,.38,.77)),
  ...[-5.83,-4.98,4.86,5.70].map(v=>roundedNiche([14.18,v],back,.66,11.80,12.79,.27,.33)),
  roundedNiche([14.18,-.04],back,1.11,18.10,19.63,.32,.14),
  roundedNiche([15.37,-.06],back,1.73,1.20,3.84,.49,.15),
];

const composition=union([mainHall,lightRoof,...lightFrame,roofHousing,gardenRisalit,rearRoofPost,
  facade,centralPanel,...facadeBelts,...stoneBands,...pilasters,...crowns]);
const church = composition.subtract(union(apertures)).simplify(.004);
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0){
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0363100012179330";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Nieuwe Waalse Kerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-21,-6],[-21,-2],[-21,1],[-21,4],[-19,-7],[-19,0],[-19,3],[-19,6],[17,-3],[17,0],[17,3],[18,5]],
    replacesBuildings:[bag],
    description:"Voormalige zaalkerk aan de Keizersgracht, met zandstenen gevel, vijf bekroningen en een langgerekte lichtkap.",
    realWorld:{groundNapM:groundNap,hallRidgeNapM:hallRidge,lightRoofRidgeNapM:lightRidge,
      facadeCrestNapM:frontTop,facadeCrestLocalMetres:[-13.90,-.04]},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518336",
      "https://commons.wikimedia.org/wiki/File:A.N._Godefroy_Nieuwe_Waalse_Kerk_front_elevation.jpg",
      "https://commons.wikimedia.org/wiki/Category:Nieuwe_Waalse_Kerk,_Amsterdam",
      "https://museumofillusions.nl/contact/",
    ],
  },
});
