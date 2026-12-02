import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "gummarus-en-pancratiuskerk-enkhuizen";
const origin = [148729,523951];
const angle = .40*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.73;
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

// De zaal en het lagere koor liggen achter de topgevel aan de Breedstraat.
const nave=roofed([
  [-3.75,-4.08],[9.67,-3.89],[9.92,3.10],[-3.63,3.22],
],[[-.020,1.344,14.801],[.027,-1.375,13.575]]);
const choir=roofed([
  [-7.73,-3.45],[-3.42,-3.40],[-3.44,2.77],[-7.72,2.77],
],[[.014,1.397,13.743],[.029,-1.404,12.340]]);
const rearRoom=roofed(rect(-10.63,-3.41,-7.42,.65),[[-.232,-.003,2.599]]);
const connectors=[
  roofed([[-7.65,2.68],[.46,2.73],[.45,7.88],[-3.43,7.88],[-3.41,4.72],[-7.64,4.68]],
    [[.012,.008,6.464]]),
  roofed(rect(.29,2.88,9.85,7.93),[[0,-.001,9.638]]),
];

// De pastorie heeft een hoge platte kern met korte steile vlakken voor en achter.
const parishHouse=roofed([
  [-3.83,7.78],[-3.49,7.78],[-3.49,6.35],[9.94,6.71],[9.76,12.47],[-3.83,12.35],
],[
  [-.001,-.003,11.914],[2.226,.022,18.359],[-2.035,-.028,30.000],
]);
const frontCornice=loft(rect(9.54,6.59,9.76,12.36),9.34,
  rect(9.60,6.49,10.05,12.46),9.87);
const houseChimneys=[6.98,12.00].map(y=>{
  const shaft=loft(rect(8.67,y-.43,9.70,y+.43),9.44,
    rect(8.87,y-.43,9.31,y+.43),12.71);
  const chimneyCap=loft(rect(8.90,y-.40,9.29,y+.40),12.57,
    rect(8.82,y-.48,9.40,y+.48),12.84);
  return shaft.add(chimneyCap);
});
const houseDormer=roofed(rect(8.76,8.29,9.38,10.43),[[-.67,0,17.1]]);
const parishPilaster=loft(rect(9.51,11.98,9.89,12.43),groundNap+base,
  rect(9.53,12.03,9.97,12.39),9.50);

// De topgevel heeft een vooruitstekende straatkant met een drievoudig venster.
const front=roofed([
  [9.18,-3.83],[9.79,-3.83],[10.02,3.02],[9.24,3.02],
],[[0,1.359,14.807],[0,-1.368,13.706]]);
const finial=loft(rect(9.39,-.71,9.82,-.10),13.44,
  rect(9.43,-.70,9.84,-.09),14.93);
const entranceSteps=loft(rect(9.76,-1.73,10.17,.73),groundNap+base,
  rect(9.75,-1.62,10.04,.61),3.12);

function octagon(u,v,radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [u+radius*Math.cos(a),v+radius*Math.sin(a)];
  });
}
function cornerTurret(u,v,top) {
  const lower=loft(rect(u-.79,v-.74,u+.69,v+.74),groundNap+base,
    rect(u-.77,v-.66,u+.68,v+.66),9.43);
  const shaft=loft(octagon(u,v,.69),8.06,octagon(u,v,.83),12.65);
  const spireFoot=octagon(u,v,1.00);
  const cornice=loft(octagon(u,v,.80),12.36,spireFoot,12.79);
  const shoulder=octagon(u,v,.79);
  const skirt=loft(octagon(u,v,.975),12.78,shoulder,13.07);
  const spire=hull([...ring3(shoulder,z(13.05)),[u+.04,v,z(top)]]);
  const blindArcades=Array.from({length:6},(_,i)=>{
    const a=(i-2)*Math.PI/4;
    const nx=Math.cos(a),ny=Math.sin(a);
    return niche([u+.769*nx,v+.769*ny],[-nx,-ny],.41,10.91,12.40,.23,.30);
  });
  const lancets=[4.41,6.53,8.71].map(sill=>niche([u+.65,v],[-1,0],.41,sill,sill+1.10,.32,.28));
  return union([lower,shaft,cornice,skirt,spire]).subtract(union([...blindArcades,...lancets]));
}
const turrets=[cornerTurret(9.22,-3.29,15.76),cornerTurret(9.38,2.43,15.72)];

const facadeLisenes=[-2.52,1.93].map(v=>loft(
  rect(9.63,v-.12,10.03,v+.12),groundNap+base,
  rect(9.64,v-.12,10.03,v+.12),10.40,
));
const churchMass=union([nave,choir,rearRoom,...connectors,parishHouse,frontCornice,parishPilaster,...houseChimneys,houseDormer,
  front,finial,entranceSteps,...turrets,...facadeLisenes]);
const churchWindows=[
  niche([9.90,-.43],[-1,0],.99,7.38,12.28,.51,.73),
  niche([9.86,-1.63],[-1,0],.92,7.35,11.37,.48,.68),
  niche([9.94,.83],[-1,0],.92,7.35,11.37,.48,.68),
  niche([9.89,-.46],[-1,0],1.90,3.11,6.70,.57,.97),
  ...[-1.88,1.09].map(v=>niche([9.90,v],[-1,0],.57,4.08,5.51,.35,.37)),
  ...[-.87,-.42,.03].map(v=>niche([9.90,v],[-1,0],.20,13.01,13.73,.27)),
  ...[-.94,2.63,6.19].map(u=>niche([u,-4.02+.014*u],[0,1],1.05,4.71,8.30,.40,.65)),
  niche([-7.73,-1.13],[1,0],1.20,6.51,10.42,.40,.67),
];
const houseWindows=[
  ...[7.71,9.45,11.23].map(v=>niche([9.88,v],[-1,0],1.13,7.03,9.05,.40)),
  niche([9.91,7.55],[-1,0],1.02,3.06,6.21,.39),
  niche([9.87,10.58],[-1,0],2.20,4.16,6.19,.40),
  ...[4.13,4.91,5.69].flatMap(v=>[
    niche([9.85,v],[-1,0],.65,4.15,6.19,.37),niche([9.85,v],[-1,0],.65,7.12,9.12,.37),
  ]),
  niche([9.38,9.37],[-1,0],1.70,10.23,10.65,.26),
];
const church=churchMass.subtract(union([...churchWindows,...houseWindows]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Gummarus en Pancratiuskerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-4],[-12,-1],[-12,1],[-11,3],[-9,5],[-8,6],[-7,6],[-5,7],[-5,11],
    [11,12],[11,9],[11,6],[11,3],[11,0],[11,-3],[-10,-4]],
  replacesBuildings:["NL.IMBAG.Pand.0388100000208779"],
  description:"Neogotische zaalkerk in Enkhuizen met twee achtkante hoektorentjes, drie hoge spitsboogvensters en aangebouwde pastorie.",
  realWorld:{heightMetres:13.03,construction:"1908"},
  sources:[
    "https://enkhuizen.oudkatholiek.nl/wie-zijn-wij/parochie/",
    "https://www.openmonumentendag.nl/monument/oud-katholieke-kerk-7/",
    "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/15011",
    "https://commons.wikimedia.org/wiki/File:Breedstraat_82-84,_Enkhuizen.jpg",
    "https://commons.wikimedia.org/wiki/File:Breedstraat_82,_Enkhuizen.jpg",
    "https://www.rodi.nl/enkhuizen/uit/424550/kerst-vieren-in-vernieuwde-oudkatholieke-kerk",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0388100000208779",
  ],
}});
