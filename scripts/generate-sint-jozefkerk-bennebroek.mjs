import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-jozefkerk-bennebroek";
const origin = [101375,481544];
const angle = -45.5*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .63;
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

// Grieks kruis van de lange middenbeuk en het dwarsschip, met de afgeschuinde uiteinden.
const nave=roofed(rect(-3.29,-10.51,8.46,14.54),[
  [.974,.021,16.368],[-.982,-.017,21.835],[.008,-.943,30.958],
]);
const transept=roofed([
  [-8.31,-4.83],[8.65,-4.55],[13.62,-3.85],[14.78,1.02],
  [14.93,3.98],[13.46,4.24],[13.37,8.02],[-8.23,7.99],
],[
  [-.019,.980,17.386],[.017,-.979,20.789],
  [.999,.025,24.927],[-.98,-.043,30.281],
]);
const southAisle=roofed([
  [7.95,-12.02],[11.90,-12.12],[11.79,-8.23],[13.57,-8.16],[13.63,-3.66],
  [12.42,-3.31],[8.17,-3.48],
],[[-.982,-.021,21.850],[-1.176,.013,22.357]]);
const eastNorthAisle=roofed([
  [7.65,7.56],[13.32,7.55],[13.34,8.03],[12.79,8.04],[12.63,12.67],
  [7.82,12.65],[7.78,14.66],[7.24,14.60],
],[[-.982,-.014,21.813]]);
const eastChapel=roofed(rect(7.85,7.87,12.77,12.64),[
  [.008,-1.696,30.526],[-.023,1.669,-2.032],[-.878,0,24.94],
]);
const westNorthAisle=roofed([
  [-10.80,2.52],[-7.87,2.58],[-3.14,4.64],[-3.17,14.54],[-5.58,12.50],[-10.97,12.28],
],[[.969,.027,16.373],[.092,-.325,16.100]]);
const westChapel=roofed(rect(-8.04,7.85,-3.12,12.43),[
  [.072,-1.68,30.264],[-.063,1.707,-2.332],[.912,0,21.54],
]);
const westSouthAisle=roofed([
  [-8.62,-9.43],[-6.34,-11.99],[-4.65,-12.09],[-2.97,-10.10],
  [-2.46,-3.63],[-8.16,-3.53],
],[[.979,.014,16.362],[.025,1.14,22.14]]);

// Het driezijdig gesloten priesterkoor en de lagere ruimten erachter.
const choir=roofed([
  [-6.25,-11.75],[-5.31,-13.80],[-3.98,-15.60],[-3.12,-16.55],[5.50,-16.24],
  [5.50,-15.67],[5.96,-15.29],[5.72,-15.00],[8.86,-12.22],[8.63,-10.08],[-2.91,-9.63],
],[[.017,.924,28.080],[-.697,.691,28.201],[.787,.439,20.842]]);
const choirAnnex=roofed([
  [-5.20,-13.33],[-3.92,-15.60],[-1.33,-18.31],[5.52,-18.05],[5.51,-13.17],
],[[.012,.02,4.593]]);
const choirWestChapel=roofed([
  [-6.75,-10.87],[-5.83,-12.88],[-4.96,-14.26],[-2.81,-12.28],[-2.84,-8.95],[-6.32,-8.54],
],[[1.184,.038,15.668],[-.966,.07,6.932],[.032,1.086,22.167]]);

// Lagere sacristie aan de kloosterzijde en de lage doorgang richting pastorie.
const sacristy=roofed([
  [-15.30,-3.90],[-14.99,-11.92],[-8.07,-11.94],[-6.15,-11.71],[-6.55,-8.70],
  [-7.90,-3.19],[-10.70,-2.65],
],[
  [-.032,1.301,19.429],[.018,-1.298,-.491],[1.326,.039,24.812],[-1.263,-.037,-5.943],
  [0,0,7.58],
]);
const westLink=roofed([
  [-16.72,-4.02],[-15.17,-4.02],[-14.19,-4.40],[-8.01,-4.31],[-7.39,3.30],
  [-7.70,12.38],[-10.97,12.28],[-10.75,2.59],[-16.84,2.40],
],[[.102,.010,4.618]]);

// Trapgeleding in de frontgevel en de kleine uitbouw boven de ingang.
const frontOutline=[
  [-3.23,base],[7.78,base],[7.78,z(11.04)],[6.62,z(11.04)],
  [6.62,z(12.35)],[5.27,z(12.35)],[5.27,z(13.71)],[4.01,z(13.71)],
  [4.01,z(15.15)],[3.32,z(16.88)],[1.01,z(16.88)],[.18,z(15.18)],
  [-.94,z(13.77)],[-.94,z(12.36)],[-2.13,z(12.36)],[-2.13,z(11.05)],[-3.23,z(11.05)],
];
const frontGable=prism(frontOutline,-14.77,-14.10)
  .transform([1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1]);
const porch=roofed(rect(.79,14.33,3.76,16.63),[
  [1.01,0,3.59],[-1.01,0,8.11],[.009,-1.696,30.533],
]);
const eastGable=roofed(rect(13.32,.68,15.03,3.91),[
  [-.019,.980,17.41],[.017,-.979,20.85],[-.98,-.043,30.34],
]);
const eastPiers=[-7.64,-3.02,4.06,7.77].map(v=>loft(
  rect(13.10,v-.46,14.09,v+.46),groundNap+base,rect(13.08,v-.46,13.89,v+.46),8.35,
));
const frontPiers=[-2.85,.26,4.33,7.36].map(u=>loft(
  rect(u-.46,14.26,u+.46,14.89),groundNap+base,rect(u-.46,14.25,u+.46,14.80),9.33,
));

// De slanke dakruiter staat op de viering. De kapbasis is afgeschuind naar acht zijden.
const turretX=2.76;
const turretY=1.79;
const octagon=(rx,ry)=>[
  [-rx,-ry*.52],[-rx*.52,-ry],[rx*.52,-ry],[rx,-ry*.52],
  [rx,ry*.52],[rx*.52,ry],[-rx*.52,ry],[-rx,ry*.52],
].map(([u,v])=>[u+turretX,v+turretY]);
const turretBody=loft(octagon(1.48,1.44),17.09,octagon(1.23,1.20),20.31);
const turretCornice=loft(octagon(1.19,1.17),19.85,octagon(1.36,1.34),20.38);
const turretRoof=loft(octagon(1.31,1.28),20.34,octagon(.64,.62),21.39);
const turretNeedle=hull([...ring3(octagon(.65,.63),z(21.33)),[2.81,1.79,z(26.10)]]);
const mass=union([
  nave,transept,southAisle,eastNorthAisle,eastChapel,westNorthAisle,westChapel,westSouthAisle,
  choir,choirAnnex,choirWestChapel,sacristy,westLink,frontGable,porch,eastGable,...eastPiers,...frontPiers,
  turretBody,turretCornice,turretRoof,turretNeedle,
]);
const church=mass.subtract(union([
  niche([2.31,14.77],[0,-1],1.53,4.35,11.02,.52,.78),
  roundNiche([2.31,14.77],[0,-1],.62,12.43,.44),
  niche([2.28,16.65],[0,-1],1.62,1.17,3.92,.47,.54),
  ...[-1.43,5.92].map(u=>niche([u,14.77],[0,-1],.94,1.08,4.12,.34,.45)),
  ...[-4.84,9.98].map(u=>niche([u,12.62],[0,-1],1.23,3.71,7.32,.37,.66)),
  niche([15.06,2.29],[-1,0],1.77,5.06,11.66,.47,.91),
  niche([14.12,-2.69],[-1,0],1.18,4.28,8.68,.74,.69),
  niche([13.38,6.04],[-1,0],1.18,4.28,8.68,.37,.69),
  ...[.18,2.32,4.42].map(u=>niche([u,-16.48],[0,1],1.04,6.02,10.81,.49,.69)),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Sint-Jozefkerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-2],[-16,4],[-13,3],[-13,10],[-7,14],[-1,17],[2,18],[6,16],[14,9],[15,5],[16,2],[15,-4],[10,-14],[7,-19],[-6,-15]],
  replacesBuildings:["NL.IMBAG.Pand.0377100000002728"],
  description:"Neogotische Sint-Jozefkerk van Nicolaas Nelis met Grieks kruis, getrapte voorgevel, driezijdig priesterkoor en dakruiter.",
  realWorld:{heightMetres:25.47,architect:"Nicolaas Nelis",construction:"1900"},
  sources:[
    "https://hvhb.nl/cpt_erfgoed/st-jozefkerk/",
    "https://www.heiligefamilie.nl/sint-jozef",
    "https://www.canonvannederland.nl/nl/noord-holland/heemstede-en-bennebroek/het-rijke-roomse-leven/de--32589182",
    "https://ilibrariana.wordpress.com/2018/10/23/rie-van-helden-zuster-sophia-schrijfster-rie-van-ipenburg/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000002728",
  ],
}});
