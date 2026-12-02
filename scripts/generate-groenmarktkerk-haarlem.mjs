import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "groenmarktkerk-haarlem";
const origin = [103699,488593];
const angle = -45.50*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.22;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(41)));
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

// De kap over de drie beuken heeft twee langsvlakken en een schild bij de Zoetestraat.
const roofOutline=[
  [-23.16,-5.95],[-9.10,-7.10],[-9.10,-8.04],[-3.40,-7.83],[-3.58,-10.49],
  [15.61,-10.02],[15.41,-5.08],[15.83,-5.05],[15.76,10.72],[14.84,11.21],
  [14.25,16.49],[-4.04,16.23],[-3.82,13.64],[-20.87,12.89],
];
const roofPlanes=[[.001,.599,22.578],[.009,-.588,25.821],[.749,-.091,34.933]];
const hall=roofed(roofOutline,roofPlanes);
const annex=roofed([
  [-20.94,12.46],[-8.48,12.44],[-8.39,15.52],[-8.73,17.50],[-9.25,18.19],
  [-9.97,18.47],[-18.93,18.16],[-20.13,18.04],
],[[.002,-.019,7.362]]);

function wallRect(u1,v1,u2,v2,offset) {
  function bias(v) { return offset*(v-3.04); }
  return [[u1+bias(v1),v1],[u2+bias(v1),v1],[u2+bias(v2),v2],[u1+bias(v2),v2]];
}
const frontRect=(rear,front,left,right)=>wallRect(rear,left,front,right,-.037);
const facadeX=(u,v)=>u-.037*(v-3.04);
const inward=[-.999,-.037];
const facade=roofed(frontRect(14.20,15.75,-5.06,11.22),[[0,0,20.18]]);
const pedestal=loft(frontRect(14.93,16.01,-5.08,11.26),groundNap+base,
  frontRect(14.94,15.99,-5.07,11.26),3.24);
const pilasters=[-4.54,.12,6.01,10.68].map(v=>loft(
  frontRect(15.43,16.03,v-.51,v+.51),groundNap+base,
  frontRect(15.48,15.98,v-.46,v+.46),19.63,
));
const sideBelts=[[-5.03,.68],[5.49,11.18]].map(([left,right])=>
  loft(frontRect(15.35,15.68,left+.16,right-.16),8.38,
    frontRect(15.40,16.15,left,right),8.89));
const entablature=loft(frontRect(14.91,15.69,-4.97,11.13),19.27,
  frontRect(14.88,16.17,-5.17,11.30),20.01);
const tympanumPlanes=[[0,.447,22.46],[0,-.447,25.18]];
const tympanum=roofed(frontRect(14.68,15.88,-4.95,11.04),tympanumPlanes);

// Het fronton heeft een geprofileerde rand en een vereenvoudigd centraal wapen.
function facadeShape(u,profile) {
  return profile.map(([v,h])=>[facadeX(u,v),v,z(h)]);
}
const pedimentMouldings=[
  [[-5.03,20.00],[-4.93,20.56],[3.04,24.07],[3.04,23.47]],
  [[3.04,23.47],[3.04,24.07],[11.13,20.56],[11.18,20.00]],
].map(profile=>hull([...facadeShape(15.53,profile.map(([v,h])=>[v,h-.27])),
  ...facadeShape(16.06,profile.map(([v,h])=>[v,h+.30]))]));
const coatOfArms=hull([
  ...facadeShape(15.74,[[2.04,20.42],[4.05,20.42],[4.00,21.72],[3.04,22.03],[2.12,21.68]]),
  ...facadeShape(16.15,[[2.27,20.86],[3.81,20.86],[3.78,21.58],[3.04,21.83],[2.32,21.54]]),
]);

const entrance=roofed(frontRect(15.52,16.29,.82,5.25),[
  [0,.47,10.51],[0,-.47,13.36],
]);
const entranceMoulding=loft(frontRect(15.92,16.22,1.00,5.09),10.43,
  frontRect(16.03,16.51,.59,5.49),11.13);
const steps=loft(frontRect(15.85,17.08,.96,5.11),groundNap+base,
  frontRect(15.81,16.77,1.10,4.97),2.64);

// Het vierkante geveltorentje draagt een koperen naald met een verbrede voet.
const tx=13.46,ty=2.94;
function towerFoot(halfU,halfV) {
  return rect(tx-halfU,ty-halfV,tx+halfU,ty+halfV);
}
const towerBase=loft(towerFoot(2.28,2.52),21.69,towerFoot(2.19,2.35),25.57);
const shaft=loft(towerFoot(2.04,2.10),24.98,towerFoot(1.94,2.00),29.25);
const lowerCornice=loft(towerFoot(1.96,2.03),25.17,towerFoot(2.19,2.24),25.68);
const upperCornice=loft(towerFoot(1.92,1.98),28.96,towerFoot(2.16,2.22),29.48);
const towerGables=[[1,0],[-1,0],[0,1],[0,-1]].map(([nx,ny])=>{
  const u=tx+2.10*nx,v=ty+2.15*ny;
  return hull([
    [u-.82*ny,v+.82*nx,z(29.35)],[u+.82*ny,v-.82*nx,z(29.35)],
    [u-.64*nx,v-.64*ny,z(29.36)],[u-.44*nx,v-.44*ny,z(30.22)],
  ]);
});
function copperFoot(halfU,halfV,clip) {
  return [[-halfU+clip,-halfV],[halfU-clip,-halfV],[halfU,-halfV+clip],[halfU,halfV-clip],
    [halfU-clip,halfV],[-halfU+clip,halfV],[-halfU,halfV-clip],[-halfU,-halfV+clip]]
    .map(([u,v])=>[tx+u,ty+v]);
}
const skirt=loft(copperFoot(1.81,1.86,.19),29.44,copperFoot(1.25,1.29,.17),30.50);
const spire=hull([...ring3(copperFoot(1.25,1.29,.17),z(30.47)),[13.56,2.91,z(38.08)]]);

function roofLight(u,v,height,slopeU,slopeV) {
  const box=rect(u-.77,v-.66,u+.77,v+.66);
  const lip=rect(u-.67,v-.55,u+.67,v+.55);
  const lowered=box.map(([x,y])=>[x,y,z(height-.34+slopeU*(x-u)+slopeV*(y-v))]);
  const raised=lip.map(([x,y])=>[x,y,z(height+.27+slopeU*(x-u)+slopeV*(y-v))]);
  return hull([...lowered,...raised]);
}
const lights=[roofLight(.21,-9.44,16.92,.001,.599),roofLight(.27,15.32,16.81,.009,-.588),
  roofLight(-19.42,3.10,20.12,.749,-.091)];
const churchMass=union([hall,annex,facade,pedestal,...pilasters,...sideBelts,entablature,
  tympanum,...pedimentMouldings,coatOfArms,entrance,entranceMoulding,steps,
  towerBase,shaft,lowerCornice,upperCornice,...towerGables,skirt,spire,...lights,
]);

function frontNiche(u,v,width,sill,head,depth,rise=0) {
  return niche([facadeX(u,v),v],inward,width,sill,head,depth,rise);
}
const facadeOpenings=[
  frontNiche(16.29,3.04,2.79,2.69,10.33,.55),
  frontNiche(15.75,3.04,4.69,11.60,17.84,.39,2.29),
  frontNiche(15.35,3.04,2.10,12.10,16.91,.37,1.00),
  ...[-2.20,8.36].flatMap(v=>{
    const u=v<0?15.77:16.05;
    return [
      frontNiche(u,v,1.65,3.81,6.65,.53),
      frontNiche(u,v,1.37,10.02,11.71,.50),
      frontNiche(u,v,1.62,13.00,17.05,.56,.82),
    ];
  }),
  ...[-7.66,13.25].flatMap(v=>[4.13,8.73,12.70,15.55].map((sill,i)=>
    frontNiche(15.46,v,i===0?1.31:.87,sill,sill+(i===0?3.47:1.55),.55,.47))),
];
const towerFaces=[
  [[tx+1.98,ty],[-1,0]],[[tx-1.98,ty],[1,0]],
  [[tx,ty+2.03],[0,-1]],[[tx,ty-2.03],[0,1]],
];
const bells=towerFaces.flatMap(([p,n],i)=>[
  niche(p,n,1.38,26.01,28.76,.49,.59),
  ...(i===1?[]:[roundNiche(p,n,.47,28.05,.32)]),
]);
const endSign=niche([-22.35,1.70],[.993,-.120],2.42,13.17,16.66,.35,.27);
const rearOpenings=[
  endSign,niche([-22.22,2.62],[.993,-.120],1.61,8.94,11.46,.36),
  ...[[-13.20,-6.84],[-7.55,-8.00],[-1.70,-10.48]].map(p=>niche(p,[0,1],1.32,11.90,15.13,.37,.53)),
];
const statuePlinth=loft(rect(14.78,2.53,14.95,3.54),12.49,rect(14.81,2.52,15.21,3.55),13.05);
const statueBody=loft(rect(14.79,2.70,15.09,3.37),12.96,rect(14.79,2.62,15.15,3.46),14.72);
const statueHead=loft(rect(14.85,2.83,15.08,3.22),14.66,rect(14.85,2.79,15.14,3.26),15.39);
const entranceRelief=union([statuePlinth,statueBody,statueHead]);
const church=churchMass.subtract(union([...facadeOpenings,...bells,...rearOpenings])).add(entranceRelief);
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Groenmarktkerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25,-7],[-25,-3],[-25,3],[-25,8],[-23,13],[-22,16],[-22,19],
    [17,13],[17,9],[17,0],[17,-3],[17,-11],[-3,-11]],
  replacesBuildings:["NL.IMBAG.Pand.0392100000064380"],
  description:"Neoclassicistische Groenmarktkerk in Haarlem met pilastergevel, fronton, houten geveltoren en koperen spits.",
  realWorld:{heightMetres:35.86,architect:"Tilman-François Suys",construction:"1843–1844"},
  sources:[
    "https://www.monumenten.nl/monument/19610",
    "https://groenmarktkerk.com/english/",
    "https://groenmarkt-gemeenschap.nl/gebouw-toekomst/gebouw/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php",
    "https://commons.wikimedia.org/wiki/Category:Groenmarktkerk",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000064380",
  ],
}});
