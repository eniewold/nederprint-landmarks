import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nieuwe-kerk-haarlem";
const origin = [103420,487972];
const angle = -18.40*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.88;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(44)));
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

// Over de brede zaal ligt een langskap, gekruist door zes zijwaartse schildkappen.
const mainWall=rect(-12.42,-3.97,13.34,21.61);
const body=roofed(mainWall,[[0,0,13.13]]);
const longRoof=roofed(rect(-12.43,3.83,13.40,14.02),[
  [-.004,1.001,9.443],[-.006,-.979,26.806],
]);
const northCaps=[
  {ends:[-12.47,-4.55],ridgePlanes:[[1.149,.012,27.228],[-1.203,.012,7.702]]},
  {ends:[-4.60,5.35],ridgePlanes:[[.982,.021,17.485],[-.982,.023,18.198]]},
  {ends:[5.27,13.38],ridgePlanes:[[1.194,.012,6.828],[-1.143,.019,27.908]]},
].map(({ends:[left,right],ridgePlanes})=>roofed(rect(left,8.48,right,21.60),[
  ...ridgePlanes,[-.001,-1.057,35.888],
]));
const southCaps=[
  {ends:[-12.48,-4.54],ridgePlanes:[[1.157,-.025,27.560],[-1.173,.004,8.086]]},
  {ends:[-4.62,5.35],ridgePlanes:[[.967,-.018,17.820],[-.976,-.012,18.580]]},
  {ends:[5.27,13.37],ridgePlanes:[[1.177,-.004,7.092],[-1.147,-.007,28.320]]},
].map(({ends:[left,right],ridgePlanes})=>roofed(rect(left,-4.0,right,8.80),[
  ...ridgePlanes,[-.002,1.054,17.449],
]));
const eaveFrame=loft(rect(-12.38,-3.91,13.28,21.55),11.63,
  rect(-12.67,-4.21,13.59,21.91),12.18);
const eaveCap=loft(rect(-12.45,-4.03,13.40,21.72),12.60,
  rect(-12.80,-4.34,13.76,22.03),13.11);
const eavePlain=prism(rect(-12.51,-4.10,13.51,21.79),z(12.14),z(12.90));

function cornerPiers(u,v) {
  return loft(rect(u-.47,v-.45,u+.47,v+.45),groundNap+base,
    rect(u-.43,v-.41,u+.43,v+.41),12.82);
}
const hallPiers=[-11.78,-4.20,5.29,12.78].flatMap(u=>[
  cornerPiers(u,-4.30),cornerPiers(u,21.98),
]);
const endPiers=[-3.49,3.26,14.48,21.05].flatMap(v=>[
  cornerPiers(-12.81,v),cornerPiers(13.78,v),
]);
const eastFront=roofed([
  [12.90,3.65],[13.24,3.65],[13.24,2.87],[15.65,2.91],[15.65,14.89],
  [13.29,14.89],[13.28,13.98],[12.91,14.02],
],[[.061,.001,18.44]]);
const eastFrame=loft(rect(14.03,3.15,15.55,14.65),18.80,
  rect(13.72,2.74,15.95,15.02),19.43);
const eastDoorFrame=loft(rect(15.41,6.75,15.92,10.85),groundNap+base,
  rect(15.45,6.83,15.89,10.80),5.31);
const southPorch=roofed([[-3.62,-6.29],[-1.62,-6.29],[-1.60,-7.26],[2.43,-7.17],
  [2.46,-6.28],[4.49,-6.24],[4.55,-3.69],[-3.67,-3.69]],
  [[.571,.063,7.068],[-.496,.011,7.036],[0,.74,10.76]]);
const porchCanopy=loft(rect(-1.52,-7.08,2.32,-6.87),4.08,
  rect(-1.70,-7.51,2.46,-6.83),4.63);

// De toren van Lieven de Key heeft een bakstenen romp en twee achtkante lantaarngeledingen.
const tx=-15.92,ty=8.77;
const towerBase=loft(rect(-18.69,5.94,-13.99,11.63),groundNap+base,
  rect(-18.57,6.03,-13.97,11.57),22.49);
const towerShoulders=[
  roofed(rect(-14.18,5.90,-12.20,11.65),[[0,0,18.48]]),
  roofed(rect(-14.76,2.71,-12.23,6.22),[[-.05,-.014,18.607]]),
  roofed(rect(-14.77,11.19,-12.26,14.83),[[-.082,-.008,18.23]]),
];
const towerPiers=[6.29,11.29].map(v=>loft(
  rect(-19.33,v-.48,-18.31,v+.48),groundNap+base,
  rect(-18.91,v-.43,-18.29,v+.43),19.47,
));
const towerHorizontalBands=[4.65,10.25,15.17,20.22].map(height=>
  loft(rect(-18.55,6.08,-14.01,11.50),height-.39,
    rect(-18.73,5.98,-13.96,11.64),height));
const brickCorbels=loft(rect(-18.49,6.13,-14.06,11.45),21.85,
  rect(-19.03,5.50,-13.53,12.03),22.74);
const squareParapet=loft(rect(-18.83,5.70,-13.68,11.83),22.61,
  rect(-18.85,5.73,-13.71,11.79),24.12);
const parapetCrown=loft(rect(-18.70,5.92,-13.83,11.64),23.71,
  rect(-18.96,5.69,-13.60,11.88),24.21);

function octagon(radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  });
}
function taper(radius,bottom,upperRadius,top) {
  return loft(octagon(radius),bottom,octagon(upperRadius),top);
}
const clockDrum=taper(2.40,23.69,2.24,28.96);
const clockCornice=taper(2.18,28.71,2.50,29.24);
const lantern=taper(2.28,29.10,2.20,31.72);
const lanternEaves=taper(2.15,31.28,2.52,31.92);

// Van de onderste lantaarn gaat een ingesnoerde kap naar de kleinere tweede lantaarn.
const lanternHood=union([taper(2.43,31.84,1.93,32.64),taper(1.91,32.60,1.52,34.06)]);
const upperLantern=taper(1.49,33.85,1.22,36.69);
const upperLanternEaves=taper(1.16,36.28,1.46,36.78);
const finial=union([
  taper(1.35,36.74,1.03,37.57),
  taper(1.02,37.55,.59,38.62),
  taper(.57,38.57,.33,40.04),
  taper(.33,39.88,.18,42.18),
]);
const pinnacles=[[-2.25,-2.28],[-2.25,2.28],[1.74,-2.28],[1.74,2.28]].map(([u,v])=>{
  const x=tx+u,y=ty+v;
  const foot=loft(rect(x-.42,y-.42,x+.42,y+.42),23.82,
    rect(x-.40,y-.40,x+.40,y+.40),25.40);
  return foot.add(hull([...ring3(rect(x-.39,y-.39,x+.39,y+.39),z(25.38)),[x,y,z(26.56)]]));
});

const towerPortal=loft(rect(-18.95,7.25,-18.20,10.31),groundNap+base,
  rect(-18.91,7.30,-18.18,10.26),6.28);
const portalCornice=loft(rect(-18.85,7.37,-18.23,10.22),5.84,
  rect(-19.08,7.19,-18.18,10.38),6.32);
const shield=loft(rect(-18.61,7.62,-18.28,9.96),10.18,
  rect(-18.84,7.54,-18.26,10.02),10.69);
const shieldUpper=loft(rect(-18.66,7.61,-18.27,9.95),10.66,
  rect(-18.77,7.88,-18.29,9.67),13.87);
const shieldBead=loft(rect(-18.58,8.21,-18.04,9.33),12.98,
  rect(-18.70,8.23,-18.03,9.31),14.18);
const roofBlocks=[[-4.67,1.38,15.65],[5.75,1.82,15.63],[-4.47,15.89,15.22],[5.38,15.64,15.78]]
  .map(([u,v,h])=>loft(rect(u-.60,v-.56,u+.60,v+.56),h-3.45,rect(u-.47,v-.44,u+.47,v+.44),h+.54));

const churchMass=union([body,longRoof,...northCaps,...southCaps,eaveFrame,eaveCap,eavePlain,
  ...hallPiers,...endPiers,eastFront,eastFrame,eastDoorFrame,southPorch,porchCanopy,...roofBlocks,
  towerBase,...towerShoulders,...towerPiers,...towerHorizontalBands,brickCorbels,squareParapet,
  parapetCrown,clockDrum,clockCornice,lantern,lanternEaves,lanternHood,upperLantern,upperLanternEaves,
  finial,...pinnacles,towerPortal,portalCornice,shield,shieldUpper,shieldBead,
]);
const aisleWindows=[-10.08,-6.21,-2.21,2.62,6.76,10.75].flatMap(u=>[
  niche([u,-3.99],[0,1],1.90,4.35,10.90,.43,.98),
  niche([u,21.61],[0,-1],1.92,4.37,10.88,.43,.98),
]);
const endWindows=[-1.42,1.93,15.72,18.86].flatMap(v=>[
  niche([-12.44,v],[1,0],1.60,4.65,10.69,.44,.89),
  niche([13.37,v],[-1,0],1.62,4.69,10.71,.44,.89),
]);
const eastOpenings=[
  niche([15.65,8.78],[-1,0],2.20,5.18,13.32,.56,1.18),
  niche([15.91,8.78],[-1,0],2.09,2.03,5.05,.48,.30),
];
const crownFrieze=[
  ...Array.from({length:18},(_,i)=>-11.4+i*1.39).filter(u=>[-11.78,-4.2,5.29,12.78].every(p=>Math.abs(u-p)>.56)).flatMap(u=>[
    niche([u,-4.11],[0,1],.62,12.00,12.72,.23),
    niche([u,21.81],[0,-1],.62,12.00,12.72,.23),
  ]),
  ...Array.from({length:17},(_,i)=>-2.82+i*1.45).filter(v=>v<2.55||v>15.20).flatMap(v=>[
    niche([-12.56,v],[1,0],.60,12.02,12.71,.23),
    niche([13.53,v],[-1,0],.60,12.02,12.71,.23),
  ]),
];

const towerFaces=[
  [[-18.63,ty],[1,0]],[[-13.96,ty],[-1,0]],[[tx,6.03],[0,1]],[[tx,11.56],[0,-1]],
];
const bells=towerFaces.flatMap(([p,[nx,ny]])=>[-.91,.91].map(w=>
  niche([p[0]-w*ny,p[1]+w*nx],[nx,ny],.93,17.04,21.77,.57,.60)));
const balustradeNiches=towerFaces.flatMap(([p,[nx,ny]])=>[-1.51,-.52,.52,1.51].map(w=>
  niche([p[0]-.43*nx-w*ny,p[1]-.43*ny+w*nx],[nx,ny],.53,23.15,23.96,.29,.27)));
function octFace(angle,radius) {
  const x=Math.cos(angle),y=Math.sin(angle);
  return [[tx+radius*x,ty+radius*y],[-x,-y]];
}
const clockNiches=[0,1,2,3].map(i=>{
  const [p,n]=octFace(i*Math.PI/2,2.15);
  return roundNiche(p,n,.65,27.43,.34);
});
const lanternNiches=Array.from({length:8},(_,i)=>{
  const [p,n]=octFace(i*Math.PI/4,2.07);
  return niche(p,n,.90,29.61,31.37,.46,.44);
});
const crownNiches=Array.from({length:8},(_,i)=>{
  const [p,n]=octFace(i*Math.PI/4,1.25);
  return niche(p,n,.61,34.62,36.04,.38,.35);
});
const entrances=[
  niche([-18.95,8.77],[1,0],1.92,1.96,5.48,.69,.76),
  niche([.34,-7.30],[0,1],1.43,1.96,4.42,.49,.28),
];
const church=churchMass.subtract(union([
  ...aisleWindows,...endWindows,...eastOpenings,...bells,...balustradeNiches,
  ...clockNiches,...lanternNiches,...crownNiches,...entrances,...crownFrieze,
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Nieuwe Kerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24,5],[-22,7],[-22,12],[-20,15],[-16,22],[-13,24],[-6,24],[0,24],
    [6,24],[12,24],[15,23],[16,18],[16,8],[16,3],[16,-3],[16,-9],[12,-7],[6,-7],[-7,-7]],
  replacesBuildings:["NL.IMBAG.Pand.0392100000036701"],
  description:"Classicistische Nieuwe Kerk in Haarlem met zes schildkappen en de rijk gelede renaissancetoren van Lieven de Key.",
  realWorld:{heightMetres:40.30,architect:"Jacob van Campen; Lieven de Key",construction:"1613; 1645–1649"},
  sources:[
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/19616",
    "https://www.bavo.nl/over-de-bavo-en-de-nieuwe-kerk/nieuwe-kerk/gebouw-en-orgel/",
    "https://www.pghaarlem.nl/activiteit/kerstmorgenviering/",
    "https://commons.wikimedia.org/wiki/Category:Nieuwe_Kerk,_Haarlem",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000036701",
  ],
}});
