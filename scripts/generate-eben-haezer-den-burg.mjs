import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "eben-haezer-den-burg";
const origin = [115748.5,563174];
const angle = -69.66*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.33;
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

// Gemeten dakvlakken boven de zaal. Het eerste en tweede vlak zijn de
// beide zijden van hetzelfde zadeldak, uit de 3DBAG-vlakken en AHN-profielen.
const hall=roofed(rect(-7.09,1.18,10.57,9.57),[
  [.002,1.059,3.838],[-.001,-1.070,15.937],
]);
const rearWing=roofed([
  [-10.48,-3.04],[-6.57,-3.04],[-6.57,9.57],[-9.69,9.57],
  [-9.69,6.21],[-10.48,6.21],
],[[.061,.014,5.55]]);
const sideWing=roofed([
  [-6.66,-10.32],[2.82,-10.28],[5.38,-10.27],[5.35,1.45],[-6.66,1.45],
],[[.019,.005,5.30]]);
const entry=roofed([
  [5.26,-2.20],[7.22,-2.19],[8.94,-.41],[8.94,1.55],[5.26,1.55],
],[[0,.003,5.30]]);

// Bakstenen topgevel met middenrisaliet, kleine bekroning en ingebedde penanten.
const gable=roofed(rect(10.27,1.28,10.67,9.57),[
  [0,1.059,3.99],[0,-1.070,16.08],
]);
const risalit=roofed(rect(10.45,4.14,10.83,6.88),[
  [0,.83,3.51],[0,-.83,12.67],
]);
const crest=loft(rect(10.24,5.31,10.62,6.12),9.35,rect(10.23,5.25,10.68,6.18),10.18);
const facadePiers=[1.43,9.40].map(v=>loft(
  rect(10.41,v-.16,10.77,v+.16),groundNap+base,rect(10.49,v-.14,10.71,v+.14),5.81,
));
const skylights=[[-4.30,.42],[-1.75,.43],[.18,.43],[2.12,.43],[-4.64,-4.86],[-4.64,-6.81]].map(([u,v])=>{
  const roofHeight=.019*u+.005*v+5.30;
  return loft(rect(u-.60,v-.56,u+.60,v+.56),roofHeight-.17,
    rect(u-.48,v-.45,u+.48,v+.45),roofHeight+.20);
});
const mass=union([hall,rearWing,sideWing,entry,gable,risalit,crest,...facadePiers,...skylights]);

// Drie spitsbogen in de topgevel, twee kleinere openingen en de glazen zijentree.
const arches=[
  niche([10.67,2.88],[-1,0],1.29,3.22,6.21,.42,.65),
  niche([10.83,5.51],[-1,0],1.58,3.05,6.54,.56,.77),
  niche([10.67,8.05],[-1,0],1.29,3.22,6.21,.42,.65),
  niche([10.67,4.02],[-1,0],.71,6.44,7.89,.32,.49),
  niche([10.67,7.00],[-1,0],.71,6.44,7.89,.32,.49),
];
const entryGlazing=[
  niche([8.94,.52],[-1,0],1.21,2.39,4.87,.33),
  niche([8.07,-1.31],[-.725,.689],1.48,2.42,4.88,.27),
];
const church=mass.subtract(union([...arches,...entryGlazing]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Eben Haëzer",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-1],[-12,3],[-12,8],[-8,10],[12,11],[12,8],[12,5],[12,1],
    [10,-4],[9,-7],[6,-8],[3,-12],[-3,-12]],
  replacesBuildings:["NL.IMBAG.Pand.0448100000004381"],
  description:"Baptistenkerk in Den Burg met zadeldak, bakstenen topgevel en platte aanbouwen aan de Julianastraat.",
  realWorld:{heightMetres:7.85,construction:"1910"},
  sources:[
    "https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=4",
    "https://www.kerkpleintexel.nl/baptisten-gemeente/den-burg",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0051.php",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000004381",
  ],
}});
