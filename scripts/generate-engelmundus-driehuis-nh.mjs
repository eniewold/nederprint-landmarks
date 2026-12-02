import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "engelmundus-driehuis-nh";
const origin = [103925,495705];
const angle = -11.42*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.90;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(45)));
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

const naveRoof=[[.004,1.493,20.36],[-.004,-1.479,27.69]];
const nave=roofed(rect(-12.15,-1.97,16.20,7.02),naveRoof);
const choir=roofed([
  [15.15,-1.92],[27.83,-1.93],[30.40,.26],[30.72,4.27],
  [28.18,6.91],[15.15,7.04],
],[
  ...naveRoof,[-1.038,1.020,48.556],[-.997,-.987,52.125],[-1.426,.239,60.531],
]);
const transeptSides=[[1.49,0,.68],[-1.49,0,47.51]];
const transept=roofed([
  [10.80,-8.70],[20.97,-8.72],[20.28,14.18],[10.78,14.12],
],transeptSides);
const transeptEnds=[
  roofed(rect(10.82,-8.91,20.96,-8.43),[[1.49,0,.95],[-1.49,0,47.78]]),
  roofed(rect(10.83,13.89,20.35,14.35),[[1.49,0,.95],[-1.49,0,47.78]]),
];
const aisles=[
  roofed(rect(-9.45,-6.00,11.02,-1.65),[[0,.54,15.45]]),
  roofed(rect(-9.65,6.80,11.12,11.32),[[0,-.544,18.24]]),
];
const sideChapels=[
  roofed([[-11.92,-5.84],[-11.82,-6.83],[-9.87,-8.18],[-8.37,-8.24],[-6.93,-6.47],[-6.83,-1.76],[-11.92,-1.85]],
    [[0,.79,18.68],[.93,.071,23.36],[-.87,.158,6.83]]),
  roofed([[-11.71,6.73],[-6.94,6.73],[-6.94,11.61],[-7.58,12.42],[-8.57,13.33],[-10.00,13.38],[-11.27,12.22],[-11.60,11.42]],
    [[0,-.80,23.77],[-.848,-.170,8.03],[.956,-.082,24.02]]),
  roofed([[18.92,6.79],[26.30,6.80],[26.45,9.49],[25.13,11.10],[20.12,11.10],[20.02,13.76],[18.91,13.80]],
    [[-.04,.726,8.98],[-.158,-.773,24.33],[-.712,.151,29.70]]),
  roofed([[18.85,-6.78],[24.97,-6.74],[26.53,-5.02],[26.54,-2.81],[25.53,-1.59],[18.85,-1.72]],
    [[-.074,.842,19.08],[-.16,-.728,15.39],[-.629,.477,31.01]]),
];
const sacristy=[
  roofed(rect(14.03,-14.32,22.94,-8.65),[[.012,1.619,33.05]]),
  roofed(rect(20.40,-11.70,28.92,-5.82),[[0,.005,9.42]]),
  roofed(rect(22.65,-13.57,28.86,-10.65),[[0,.008,7.87]]),
  roofed(rect(9.86,11.13,11.61,13.48),[[.405,.01,4.31]]),
  roofed(rect(9.90,-8.22,11.73,-5.72),[[.438,.013,4.22]]),
];

// Steunberen lopen door tot de grond. De schuine bovenkanten zijn afgeleid uit de foto's.
function pier(u,v,nx,ny,w,d,top) {
  function foot(projection,half) {
    return [[-.31,-half],[projection,-half],[projection,half],[-.31,half]]
      .map(([n,t])=>[u+n*nx-t*ny,v+n*ny+t*nx]);
  }
  return hull([...ring3(foot(d,w/2),base),...ring3(foot(d*.52,w*.48),z(top-.32)),
    ...ring3(foot(.08,w*.45),z(top+.36))]);
}
const aislePiers=[-2.67,2.0,6.78].flatMap(u=>[
  pier(u,-5.98,0,-1,.71,.61,12.18),pier(u,11.31,0,1,.71,.64,12.08),
]);
const endPiers=[
  pier(11.04,-8.75,-.65,-.76,.94,.70,16.6),pier(20.64,-8.74,.65,-.76,.96,.72,16.4),
  pier(11.02,14.15,-.65,.76,.93,.70,16.55),pier(20.28,14.13,.65,.76,.96,.72,16.40),
];
const choirPiers=[
  pier(28.04,-1.77,.35,-.937,.79,.78,15.37),
  pier(30.42,.51,.96,-.28,.88,1.02,16.17),
  pier(30.59,4.47,.85,.53,.85,.81,16.07),
  pier(28.29,6.72,.35,.937,.78,.70,15.44),
];

// Vierkante torengeledingen, met een geknikte voet onder de achtkante naald.
const tx=-14.42,ty=2.73;
const tower=roofed(rect(-17.56,-.39,-11.37,5.87),[[0,0,29.22]]);
const towerPiers=[
  pier(-17.50,.11,-1,0,1.15,.84,23.26),pier(-17.50,5.31,-1,0,1.17,.84,23.26),
  pier(-16.88,-.36,0,-1,1.06,1.06,22.92),pier(-16.84,5.84,0,1,1.07,.91,23.25),
];
const footing=loft(rect(-18.03,-.57,-11.35,6.07),groundNap+base,rect(-17.42,-.33,-11.43,5.84),6.02);
const towerBands=[
  loft(rect(-17.54,-.38,-11.38,5.86),22.59,rect(-17.66,-.48,-11.26,5.96),22.86),
  loft(rect(-17.54,-.38,-11.38,5.86),28.96,rect(-17.81,-.68,-11.08,6.15),29.49),
];
function octagon(u,v,r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [u+r*Math.cos(a),v+r*Math.sin(a)];
  });
}
const spireFoot=rect(tx-3.34,ty-3.39,tx+3.32,ty+3.39);
const spireShoulder=octagon(tx,ty,2.41);
const spireSkirt=loft(spireFoot,29.48,spireShoulder,31.23);
const spireNeedle=hull([...ring3(spireShoulder,z(31.20)),[tx+.01,ty+.03,z(40.61)]]);
const footGables=[[1,0],[-1,0],[0,1],[0,-1]].map(([nx,ny])=>{
  const u=tx+3.25*nx,v=ty+3.28*ny;
  return hull([
    [u-.88*ny,v+.88*nx,z(29.46)],[u+.88*ny,v-.88*nx,z(29.46)],
    [u-1.10*nx,v-1.10*ny,z(29.45)],[u-.56*nx,v-.56*ny,z(31.18)],
  ]);
});
const portal=roofed(rect(-17.90,.98,-17.07,4.45),[[0,1.12,9.18],[0,-1.12,15.29]]);
const portalStep=loft(rect(-18.53,1.03,-17.24,4.40),groundNap+base,rect(-18.25,1.15,-17.24,4.27),5.18);

// De dakruiter en dakkapellen zijn volumes met eigen wand- en kapvlakken.
const rx=15.64,ry=2.50;
const flecheDrum=loft(octagon(rx,ry,1.44),21.33,octagon(rx,ry,1.42),27.17);
const flecheSpire=hull([...ring3(octagon(rx,ry,1.41),z(27.09)),[rx,ry,z(32.64)]]);
function dormer(u,v,sill,width) {
  const end=v>2.5?1:-1;
  return loft(rect(u-width/2,v-.56,u+width/2,v+.56),sill-2.60,
    rect(u-.22,v-.35*end-.27,u+.22,v-.35*end+.27),sill+1.18);
}
const dormers=[
  ...[-6.0,3.0,12.25].flatMap(u=>[dormer(u,-.50,19.64,1.04),dormer(u,5.25,19.90,1.05)]),
  ...[-5.20,4.10].flatMap(u=>[dormer(u,-4.40,13.12,1.31),dormer(u,9.60,13.14,1.28)]),
  dormer(16.88,-5.86,22.72,1.20),dormer(14.45,11.21,22.20,1.14),
  dormer(22.65,-.63,19.54,1.00),dormer(23.03,5.15,20.09,1.06),
];
const mass=union([
  nave,choir,transept,...transeptEnds,...aisles,...sideChapels,...sacristy,
  ...aislePiers,...endPiers,...choirPiers,tower,...towerPiers,footing,
  ...towerBands,spireSkirt,spireNeedle,...footGables,portal,portalStep,
  flecheDrum,flecheSpire,...dormers,
]);

const bellSides=[
  [[-17.57,ty],[1,0]],[[-11.36,ty],[-1,0]],[[tx,-.40],[0,1]],[[tx,5.88],[0,-1]],
];
const bells=bellSides.flatMap(([p,[nx,ny]])=>[-.65,.65].map(w=>
  niche([p[0]-w*ny,p[1]+w*nx],[nx,ny],.98,23.05,26.99,.53,.67)));
const clocks=bellSides.map(([p,n])=>roundNiche(p,n,.68,27.66,.25));
const towerOpenings=[
  niche([-17.90,ty],[1,0],2.42,5.28,10.43,.67,1.32),
  ...[ty-.71,ty,ty+.71].map(v=>niche([-17.56,v],[1,0],.51,11.98,15.67,.35,.58)),
  niche([-17.56,ty],[1,0],2.06,17.00,22.22,.55,1.18),
];
const aisleWindows=[-4.90,-.31,4.43,8.83].flatMap(u=>[
  niche([u,-6.00],[0,1],1.53,6.65,10.95,.43,.76),
  niche([u,11.32],[0,-1],1.53,6.65,10.95,.43,.76),
  niche([u,-1.97],[0,1],1.38,14.60,16.85,.34,.56),
  niche([u,7.02],[0,-1],1.38,14.60,16.85,.34,.56),
]);
const transeptWindows=[
  niche([15.73,-8.91],[0,1],2.91,10.36,19.16,.52,1.71),
  niche([15.73,14.35],[0,-1],2.91,10.45,19.10,.53,1.71),
  ...[13.12,18.28].flatMap(u=>[
    niche([u,14.35],[0,-1],.81,10.30,15.26,.34,.69),
  ]),
];
const choirWindows=[
  niche([29.17,-.78],[-.65,.76],1.32,8.55,15.00,.38,.76),
  niche([30.57,2.49],[-.997,.064],1.47,8.55,15.59,.41,.83),
  niche([29.53,5.53],[-.715,-.70],1.32,8.56,15.00,.38,.76),
];
const flecheWindows=[0,Math.PI/2,Math.PI,3*Math.PI/2].map(a=>{
  const n=[-Math.cos(a),-Math.sin(a)];
  return niche([rx-1.30*n[0],ry-1.30*n[1]],n,.79,25.30,26.63,.43,.38);
});
const church=mass.subtract(union([
  ...bells,...clocks,...towerOpenings,...aisleWindows,...transeptWindows,
  ...choirWindows,...flecheWindows,
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Sint-Engelmunduskerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-21,0],[-20,4],[-18,9],[-14,12],[-4,13],[4,13],[8,14],[12,17],
    [20,16],[29,10],[32,0],[31,-5],[30,-15],[9,-16],[0,-10],[-13,-11]],
  replacesBuildings:["NL.IMBAG.Pand.0453100000023050"],
  description:"Neogotische kruisbasiliek in Driehuis met westtoren, achtkante naaldspits, dakruiter, zijbeuken en driezijdig koor.",
  realWorld:{heightMetres:35.71,architect:"Arnold Bruning",construction:"1893–1894"},
  sources:[
    "https://www.openmonumentendag.nl/monument/engelmunduskerk-2/",
    "https://www.parochiefranciscus.net/st-engelmunduskerk/",
    "https://kerkfotografie.nl/sint-engelmundus-driehuis/nggallery/thumbnails",
    "https://commons.wikimedia.org/wiki/File:Driehuis,_de_Sint_Engelmundskerk_foto1_2011-06-12_14.37.JPG",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000023050",
  ],
}});
