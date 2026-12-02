import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-vituskerk-blaricum";
const origin = [145769,475828];
const angle = 2.56*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.74;
const base = -.75;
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

function octagon(u,v,rx,ry) {
  return [[-rx,-ry*.48],[-rx*.48,-ry],[rx*.48,-ry],[rx,-ry*.48],
    [rx,ry*.48],[rx*.48,ry],[-rx*.48,ry],[-rx,ry*.48]]
    .map(([x,y])=>[u+x,v+y]);
}

// Het verbrede schip met twee schuine dakvlakken en lagere zijbeuken.
const nave=roofed(rect(-14.18,1.30,16.29,22.72),[
  [-.012,-.950,34.225],[.013,.950,11.710],
]);
const naveEnd=roofed(rect(15.85,1.37,16.59,22.69),[
  [-.009,-.941,34.47],[.012,.949,12.04],
]);
const southAisle=roofed(rect(-16.49,-.71,8.25,2.52),[[.005,.533,8.691]]);
const northAisle=roofed(rect(-16.36,20.78,8.04,23.72),[[-.009,-.581,22.415]]);

// Polygonale zijkapellen bij het westelijke portaal.
const southWestChapel=roofed([
  [-16.46,2.43],[-17.13,2.43],[-19.02,3.94],[-18.99,6.70],
  [-17.19,8.39],[-13.20,8.39],[-13.03,5.67],
],[[1.071,.025,28.164],[.171,1.083,8.154],[.048,-1.006,18.55]]);
const northWestChapel=roofed([
  [-16.45,23.77],[-16.53,20.81],[-17.13,20.85],[-18.97,19.26],[-19.04,16.85],
  [-17.16,15.17],[-12.95,15.19],[-12.91,22.10],[-13.41,23.73],
],[[1.139,-.157,32.323],[.10,-1.175,35.037],[-.104,-.670,21.836],[-.14,.91,-4.73]]);
const aislePiers=[-11.72,-6.84,-1.93,2.86,7.53].flatMap(u=>[
  loft(rect(u-.47,-.96,u+.47,-.19),groundNap+base,rect(u-.47,-.88,u+.47,-.20),8.50),
  loft(rect(u-.47,23.48,u+.47,24.00),groundNap+base,rect(u-.47,23.40,u+.47,23.89),8.58),
]);

// Transeptarmen en driehoekige topgevels aan het kerkhof.
const southTransept=roofed(rect(7.68,-1.02,16.63,5.09),[
  [-1.272,-.027,31.76],[1.250,-.063,1.601],
]);
const northTransept=roofed([
  [7.64,18.41],[16.72,18.41],[16.72,24.22],[13.46,24.22],
  [13.42,24.73],[10.07,24.74],[9.94,24.19],[7.81,24.20],
],[[1.241,-.011,1.532],[-1.239,.041,30.652]]);
const southRearBay=roofed([
  [7.99,-7.07],[16.89,-7.06],[17.04,-1.28],[15.65,-.94],[8.03,-.89],
],[[.002,.887,13.578],[-.019,-.812,5.845]]);
const northRearBay=roofed([
  [15.39,19.32],[19.33,18.94],[22.87,18.99],[22.95,24.21],[15.42,24.21],
],[[-.009,-.878,30.219],[0,.855,-7.905],[0,0,10.86]]);

// Lager koor met driezijdige sluiting en de vertrekken aan weerszijden.
const choir=roofed([
  [15.70,6.35],[24.46,6.39],[26.24,8.22],[26.81,8.24],[26.79,12.84],
  [24.49,12.99],[22.04,15.29],[15.77,15.44],
],[
  [-.017,1.300,3.989],[-.024,-1.323,34.643],[-.963,.746,30.198],[-1.071,-.206,43.008],
]);
const choirFlanks=[
  roofed(rect(16.42,3.83,20.23,6.54),[[.004,-.20,9.20]]),
  roofed([[15.23,-1.37],[22.77,-1.39],[23.03,3.62],[19.82,4.76],[15.19,4.50]],
    [[.009,.952,9.729],[-.014,-.93,13.061]]),
  roofed([[19.89,3.56],[25.45,3.55],[25.53,6.42],[26.22,6.40],[26.28,8.28],[26.76,8.26],
    [26.82,12.84],[24.49,12.98],[20.16,12.64]], [[-.007,.005,6.064]]),
  roofed(rect(16.07,14.80,19.32,20.51),[[.020,-.623,22.240]]),
];
const choirPiers=[8.96,11.70].map(v=>loft(
  rect(26.29,v-.48,26.95,v+.48),groundNap+base,rect(26.27,v-.46,26.81,v+.46),10.18,
));

// Verbindingsbouw en gedraaide pastorie met twee aparte daksecties.
const westLink=roofed([
  [-16.47,.73],[-16.49,-.65],[-15.72,-.68],[-15.73,-6.77],[-17.56,-16.04],
  [-10.49,-17.65],[-9.05,-9.87],[-7.85,-10.00],[-7.29,-7.85],[-4.0,-7.76],[-3.97,.94],
],[[0,0,7.48]]);
const rectoryLink=roofed([
  [-16.03,-7.20],[-7.67,-8.32],[-9.07,-10.95],[-10.39,-18.54],[-14.09,-20.02],
  [-18.02,-17.92],
],[[1.091,-.226,24.263],[-1.182,.223,.509],[-.144,-.942,.743],[.116,.721,23.84]]);
const rectory=roofed([
  [-20.36,-16.48],[-26.40,-15.41],[-28.50,-25.69],[-28.25,-25.73],[-28.96,-29.31],
  [-23.96,-30.41],[-23.08,-26.91],[-12.49,-28.92],[-10.37,-18.49],[-12.99,-17.75],
  [-17.63,-15.99],
],[[1.170,-.235,37.334],[-1.218,.244,2.272],[.223,1.168,46.469],[-.229,-1.196,-13.589]]);
const rectoryPorch=roofed([
  [-28.48,-25.71],[-23.12,-26.75],[-23.94,-30.42],[-28.98,-29.34],
],[[-.005,-.010,7.084]]);
const rectoryDormer=roofed(rect(-21.41,-27.09,-18.85,-24.86),[
  [.75,0,28.62],[-.75,0,-1.60],[.22,1.08,48.26],
]);

// Twee torengeledingen, spitsboogfronten en vier ronde hoektorentjes.
const towerX=-16.36;
const towerY=11.88;
const shaft=prism(rect(-19.89,8.45,-13.15,15.22),base,z(21.86));
const plinth=prism(rect(-20.02,8.38,-13.04,15.31),base,z(4.54));
const shaftBand=loft(rect(-19.86,8.50,-13.19,15.15),20.78,rect(-20.08,8.24,-12.97,15.38),21.39);
const bellStage=loft(rect(-19.86,8.48,-13.20,15.20),21.31,rect(-19.73,8.61,-13.29,15.05),30.57);
const belfryFaces=[
  [[-19.72,towerY],[1,0]],[[-13.28,towerY],[-1,0]],
  [[towerX,8.59],[0,1]],[[towerX,15.07],[0,-1]],
];
const crocketedGables=belfryFaces.map(([point,normal])=>hull([
  ...faceProfile(point,normal,[[-2.63,29.13],[2.63,29.13],[0,33.85]],.57),
  ...faceProfile(point,normal,[[-2.45,29.95],[2.45,29.95],[0,33.44]],-.07),
]));
const turretShafts=[[-19.24,8.95],[-19.24,14.82],[-13.60,8.95],[-13.60,14.82]].flatMap(([u,v])=>[
  loft(octagon(u,v,.24,.24),25.20,octagon(u,v,.76,.76),27.29),
  loft(octagon(u,v,.73,.73),27.25,octagon(u,v,.73,.73),33.39),
  hull([...ring3(octagon(u,v,.72,.72),z(33.34)),[u,v,z(38.83)]]),
]);
const spireShoulder=octagon(towerX,towerY,2.93,2.90);
const spireFoot=loft(octagon(towerX,towerY,2.84,2.81),29.86,spireShoulder,31.25);
const spire=hull([...ring3(octagon(towerX,towerY,2.90,2.87),z(31.17)),[-15.97,12.23,z(51.50)]]);
const entranceStep=loft(rect(-20.34,10.64,-19.78,13.14),groundNap+base,rect(-20.03,10.77,-19.79,12.99),3.98);
const mass=union([
  nave,naveEnd,southAisle,northAisle,roofed(rect(-16.46,2.38,-13.95,4.76),[[.07,.42,8.76]]),southWestChapel,northWestChapel,...aislePiers,
  southTransept,northTransept,southRearBay,northRearBay,choir,...choirFlanks,...choirPiers,
  westLink,rectoryLink,rectory,rectoryPorch,rectoryDormer,shaft,plinth,shaftBand,bellStage,
  ...crocketedGables,...turretShafts,spireFoot,spire,entranceStep,
]);

const belfryCuts=belfryFaces.flatMap(([[u,v],[nx,ny]]) => [
  roundNiche([u,v],[nx,ny],.99,29.0,.38),
  ...[-.68,.68].map(w=>niche([u-w*ny,v+w*nx],[nx,ny],.99,24.16,27.90,.43,.72)),
]);
const naveWindowCuts=[-9.78,-4.88,.03,4.88].flatMap(u=>[
  niche([u,-.71],[0,1],1.46,5.51,8.18,.39,.66),
  niche([u,23.72],[0,-1],1.48,5.51,8.33,.39,.66),
]);
const rectoryWindows=[-18.01,-20.71,-23.41].flatMap(v=>{
  const u=-26.40+(v+15.41)*.2043;
  return [
    niche([u,v],[.980,-.200],1.28,4.63,6.65,.37),
    niche([u,v],[.980,-.200],1.25,8.06,9.78,.36),
  ];
});
const church=mass.subtract(union([
  ...belfryCuts,...naveWindowCuts,...rectoryWindows,
  niche([-19.90,towerY],[1,0],2.20,4.0,8.38,.67,1.23),
  niche([-19.90,towerY],[1,0],1.59,10.20,15.40,.51,.73),
  roundNiche([-19.90,towerY],[1,0],1.12,16.93,.44),
  niche([-19.03,5.24],[1,0],1.02,5.25,8.48,.44,.60),
  niche([-19.03,18.03],[1,0],1.03,5.29,8.57,.44,.60),
  ...[11.51,12.85].map(u=>niche([u,24.74],[0,-1],1.02,6.13,13.16,.65,.76)),
  ...[9.9,11.6].map(v=>niche([26.78,v],[-1,0],1.06,5.77,12.11,.45,.69)),
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Sint-Vituskerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22,11],[-21,3],[-20,19],[-15,25],[-8,25],[0,25],[8,26],[16,26],[23,25],
    [28,8],[18,-8],[13,-9],[-18,-14],[-30,-20],[-27,-32],[-17,-31],[-10,-25]],
  replacesBuildings:["NL.IMBAG.Pand.0376100000000656"],
  description:"Blaricumse Sint-Vituskerk van Cuypers met steile naaldspits, vier hoekspitsen, het verbrede schip en de verbonden pastorie.",
  realWorld:{heightMetres:47.76,architect:"P.J.H. Cuypers, uitbreiding C.A. Hardeman",construction:"1870–1871; uitbreiding 1936–1937"},
  sources:[
    "https://vitusblaricum.nl/onze-kerk/historie-2/kerkgebouw/",
    "https://www.openmonumentendag.nl/monument/vituskerk-blaricum/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0037.php",
    "https://www.tgooi.info/blaricum/vituskerk.php",
    "https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Blaricum)",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0376100000000656",
  ],
}});
