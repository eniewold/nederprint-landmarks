import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-francisca-romanakerk-de-cocksdorp";
const origin = [120360,574372];
const angle = -35.62*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.27;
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

// Zaalkerk met gemeten zadeldak en het lagere halfrond gesloten koor.
const nave=roofed(rect(-6.34,-4.93,11.65,3.98),[
  [-.005,.900,12.993],[-.004,-.914,11.714],
]);
const front=roofed(rect(11.44,-4.91,11.80,3.97),[
  [-.005,.898,13.19],[-.004,-.912,11.92],
]);
const choirArc=Array.from({length:15},(_,i)=>{
  const t=(i+7)*Math.PI/14;
  return [-9.39+1.46*Math.cos(t),-.48+2.49*Math.sin(t)];
});
const choir=roofed([
  [-5.62,2.44],...choirArc,[-5.62,-4.01],
],[[.906,.112,16.901],[.118,.858,11.149],[.169,-.886,10.303]]);
const lowerRooms=[
  roofed(rect(-9.45,-7.17,-5.75,-3.91),[[-.012,.005,4.597]]),
  roofed(rect(-9.44,1.91,-5.76,6.20),[[-.001,.003,4.590]]),
  roofed([[-1.73,-7.94],[.30,-7.94],[.32,-5.60],[1.04,-5.61],[1.04,-4.75],[-1.73,-4.73]],
    [[.007,-.006,3.454]]),
];
const sideLesenes=[-5.50,-2.16,1.20,4.52,7.79,11.03].flatMap(u=>[
  loft(rect(u-.46,-5.23,u+.46,-4.67),groundNap+base,rect(u-.46,-5.11,u+.46,-4.62),7.92),
  loft(rect(u-.46,3.74,u+.46,4.32),groundNap+base,rect(u-.46,3.70,u+.46,4.20),7.91),
]);

// Half ingebouwde toren en de geprofileerde kroonlijst onder het koperen tentdak.
const towerX=11.70;
const towerY=-.52;
const tower=loft(rect(9.92,-2.28,13.48,1.22),groundNap+base,rect(10.03,-2.20,13.40,1.13),15.43);
const towerPiers=[-2.27,1.16].map(v=>loft(
  rect(12.62,v-.39,13.53,v+.39),groundNap+base,rect(12.63,v-.36,13.36,v+.36),11.17,
));
const towerBand=loft(rect(10.18,-2.11,13.35,1.05),10.75,
  rect(9.98,-2.33,13.55,1.28),11.23);
const crown=loft(rect(10.07,-2.15,13.35,1.09),15.10,
  rect(9.81,-2.46,13.70,1.39),15.69);
const roofFoot=rect(9.91,-2.36,13.58,1.29);
const roofShoulder=rect(10.48,-1.80,13.00,.75);
const tentFoot=loft(roofFoot,15.62,roofShoulder,16.53);
const tent=hull([...ring3(roofShoulder,z(16.48)),[11.74,-.51,z(20.25)]]);
const portal=roofed(rect(13.23,-1.59,13.68,.53),[
  [0,1.20,5.84],[0,-1.20,4.59],
]);
const step=loft(rect(13.50,-1.28,14.01,.26),groundNap+base,
  rect(13.53,-1.21,13.78,.19),1.69);
const mass=union([
  nave,front,choir,...lowerRooms,...sideLesenes,tower,...towerPiers,towerBand,crown,tentFoot,tent,portal,step,
]);

const sideWindows=[-4.11,-.72,2.85,6.16,9.34].flatMap(u=>[
  niche([u,-4.95],[0,1],1.26,3.27,7.29,.40,.65),
  niche([u,4.00],[0,-1],1.25,3.26,7.26,.41,.65),
]);
const towerFaces=[
  [[13.45,towerY],[-1,0]],[[9.99,towerY],[1,0]],
  [[towerX,-2.24],[0,1]],[[towerX,1.17],[0,-1]],
];
const bells=towerFaces.map(([point,normal])=>niche(point,normal,1.32,11.69,14.10,.43,.57));
const clockFaces=towerFaces.slice(0,1).map(([point,normal])=>roundNiche(point,normal,.60,14.30,.30));
const church=mass.subtract(union([
  ...sideWindows,...bells,...clockFaces,
  niche([13.69,-.53],[-1,0],1.53,1.58,4.50,.48,.73),
  roundNiche([13.46,-.53],[-1,0],.82,8.35,.42),
  ...[-3.61,2.74].map(v=>niche([11.82,v],[-1,0],.96,2.93,6.74,.36,.57)),
  niche([-10.88,-.48],[1,0],.90,3.72,6.14,.42,.49),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Sint Francisca Romanakerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-3],[-12,0],[-12,3],[-10,7],[-2,5],[2,5],[6,5],[9,5],[12,5],
    [14,2],[15,-.5],[14,-3],[12,-5],[2,-7],[-2,-9],[-6,-8]],
  replacesBuildings:["NL.IMBAG.Pand.0448100000003409"],
  description:"Neoromaanse kerk in De Cocksdorp met half ingebouwde toren en tentdak, halfrond koor en rondboogvensters.",
  realWorld:{heightMetres:18.98,architect:"IJ. Bijvoets Gzn.",construction:"1875–1877"},
  sources:[
    "https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=13",
    "https://www.rkparochietexel.nl/de-parochiekerken/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0047.php",
    "https://commons.wikimedia.org/wiki/Category:Francisca_Romanakerk,_De_Cocksdorp",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000003409",
  ],
}});
