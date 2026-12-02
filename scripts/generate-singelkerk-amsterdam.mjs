import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "singelkerk-amsterdam";
const origin = [121020, 486744];
const angle = 40.25 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.25;
const base = -.5;
const z = (nap) => nap - groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

function cornice(x,y0,y1,low,high,direction) {
  const lip = x+.22*direction;
  const inner = x-.25*direction;
  return hull([
    ...ring3(rect(Math.min(x-.155*direction,inner),y0,Math.max(x-.155*direction,inner),y1),z(low)),
    ...ring3(rect(Math.min(inner,lip),y0,Math.max(inner,lip),y1),z(high-.07)),
    ...ring3(rect(Math.min(inner,lip),y0,Math.max(inner,lip),y1),z(high)),
  ]);
}

function niche([u,v],[nx,ny],width,sill,head,depth,archRise=0) {
  const half = width/2;
  const face = [[-half,sill],[half,sill]];
  if (archRise) {
    for(let i=0;i<=12;i++) {
      const t = i*Math.PI/12;
      face.push([half*Math.cos(t),head-archRise+archRise*Math.sin(t)]);
    }
  } else {
    face.push([half,head],[-half,head]);
  }
  return hull([[-.10,0],[depth,1.30*(depth+.10)]].flatMap(([d,drop]) => face.map(([w,h]) => [
    u+d*nx-w*ny,v+d*ny+w*nx,z(h-(h>sill?drop:0)),
  ])));
}

// Kerkzaal en oplopende zuidelijke dakvlakken. De nok loopt mee met de lengteas.
const main = roofed([
  [-13.48,-12.91],[11.42,-12.91],[11.48,-8.40],
  [11.40,-4.75],[10.78,4.27],[-13.50,3.98],
],[
  [.005,1.111,20.173],[.012,-1.088,16.288],[-1.191,-.006,24.153],
  [-.001,.167,16.277],
]);
// Boven de zijbeuk verandert de helling bij de knik boven de zuidelijke zijmuur.
const centralRidge = roofed(rect(-13.29,-4.10,10.6,4.03),[
  [.005,1.111,20.173],[.012,-1.088,16.288],[-1.191,-.006,24.153],
]);
const herengrachtUpper = roofed([
  [-18.49,-12.91],[-12.28,-12.91],[-12.25,-8.70],[-12.49,4.02],
  [-18.44,3.82],[-18.39,-2.16],[-18.56,-7.21],
],[[-.162,-.03,14.285],[-.047,.298,19.37]]);
const herengrachtRisalits = [
  prism(rect(-18.69,-12.90,-17.9,-9.60),base,z(16.82)),
  prism(rect(-18.68,.64,-17.97,3.83),base,z(16.82)),
];
const porch = roofed([
  [-20.18,-7.07],[-18.42,-7.27],[-17.85,-7.26],[-17.84,-2.26],
  [-18.42,-2.20],[-20.10,-2.27],
],[[.025,-.007,6.12]]);
const lowerFrieze = roofed(rect(-18.57,-9.68,-17.80,.72),[[.06,0,6.75]]);
const westBands = [
  cornice(-18.68,-12.89,-9.6,16.26,16.91,-1),
  cornice(-18.53,-9.60,.63,16.22,16.91,-1),
  cornice(-18.67,.64,3.81,16.26,16.91,-1),
  cornice(-20.12,-6.97,-2.39,5.08,5.65,-1),
  cornice(-18.54,-9.65,.68,5.06,5.52,-1),
];

// Geknikte, lage noordwestvleugel en de lagere ruimten aan het binnenterrein.
const northwest = roofed([
  [-18.69,3.66],[-13.94,3.81],[-10.84,7.44],[-11.98,12.19],[-9.02,12.15],
  [-9.09,15.10],[-13.12,15.03],[-13.35,14.63],[-18.93,13.43],
  [-17.79,8.69],[-18.82,8.43],[-18.11,5.63],
],[[0,-.05,11.44]]);
const roofedWestBay = roofed([
  [-18.66,3.53],[-16.82,3.63],[-16.68,6.41],[-16.74,9.33],[-18.92,8.44],[-18.11,5.62],
],[[-1.408,-.274,-11.415]]);
const northwestCourtEdge = roofed([
  [-13.91,3.62],[-5.55,3.79],[-5.70,6.54],[-8.26,6.54],[-8.28,7.58],
  [-11.10,7.59],[-12.05,12.15],[-9.00,12.13],[-9.05,14.99],[-12.97,15.00],
  [-12.50,12.09],[-11.15,7.35],[-13.94,4.27],
],[[.01,-.02,5.58]]);
const northwestRoom = roofed([
  [-5.66,3.63],[.65,3.73],[.10,7.76],[-5.69,7.76],[-5.83,6.45],[-5.75,4.89],
],[[.002,-.118,12.545]]);
const northLowRooms = [
  roofed([[.03,3.81],[11.43,3.87],[11.33,5.64],[12.10,6.42],[9.90,6.61],[.06,6.93]],
    [[-.006,-.051,5.42]]),
  roofed([[.07,6.53],[10.05,6.22],[11.46,6.53],[11.45,11.59],[.14,11.83]],
    [[-.002,.126,5.956]]),
  roofed([[9.84,4.62],[13.84,-5.34],[13.84,4.75],[18.26,4.64],[17.74,6.53],
    [11.32,6.64],[11.43,11.53],[10.32,11.60]],[[ -.429,.167,12.568]]),
  roofed([[10.74,-12.90],[11.44,-12.90],[11.46,-8.39],[13.83,-8.39],
    [13.88,4.67],[10.55,4.23],[10.65,-5.20]], [[-.211,-.031,9.667]]),
];

// De BAG bevat aan het Singel een smalle dienststrook en verbindingsgang.
const singelRooms = [
  roofed(rect(16.16,4.58,20.01,6.58), [[0,-.063,11.21]]),
  roofed(rect(17.94,4.59,21.78,6.57), [[.018,-.036,12.681]]),
  roofed(rect(20.96,4.57,32.61,6.51), [[.01,1.531,4.791]]),
];
const entranceWall = prism(rect(32.04,4.57,32.63,6.51),base,z(15.10));
const singelBands = [
  cornice(32.60,4.58,6.50,3.95,4.48,1),
  cornice(32.60,4.58,6.50,14.56,15.10,1),
];

// Dakkapel op het oostelijke dakschild, met een gekanteld dakvlak.
const dormer = roofed(rect(8.27,-4.04,9.68,-2.69),[[ -.49,0,18.75],[0,1.10,17.92],[0,-1.10,10.49]]);
const mass = union([
  main,centralRidge,herengrachtUpper,...herengrachtRisalits,porch,lowerFrieze,...westBands,
  northwest,roofedWestBay,northwestCourtEdge,northwestRoom,...northLowRooms,
  ...singelRooms,entranceWall,...singelBands,dormer,
]);

const herengrachtWindows = [-8.44,-4.62,-.52,2.25].flatMap(v => [
  niche([v>1 ? -18.70 : -18.53,v],[1,0],1.61,6.33,10.47,.38,.76),
  niche([v>1 ? -18.70 : -18.53,v],[1,0],1.02,11.56,13.90,.34,.49),
]);
const choirSideWindows = [-9.42,-5.92,-2.06,1.80].map(v=>niche([11.51,v],[-1,0],1.66,8.05,10.66,.47,.77));
const church = mass.subtract(union([
  ...herengrachtWindows,
  ...choirSideWindows,
  niche([-20.17,-4.66],[1,0],1.96,1.23,4.35,.37),
  niche([32.67,5.53],[-1,0],1.13,1.15,4.12,.34,.50),
  niche([32.67,5.53],[-1,0],1.09,5.01,7.24,.31),
  niche([32.67,5.53],[-1,0],1.09,8.09,10.22,.31),
  niche([32.67,5.53],[-1,0],1.04,11.06,12.84,.31),
]));
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${church.decompose().length} delen | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox(),"genus",church.genus());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Singelkerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24,-10],[-24,-4],[-23,0],[-5,9],[35,5.5]],
  replacesBuildings:["NL.IMBAG.Pand.0363100012171741"],
  description:"Amsterdamse doopsgezinde schuilkerk Het Lam achter de grachtenpanden, met verspringende kap, Herengrachtgevel en verbindingsgang naar het Singel.",
  realWorld:{heightMetres:17.0,architect:"Martinus Gerardus Tétar van Elven (verbouwing)",construction:"1639; huidige kap en gevel 1839–1841"},
  sources:[
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/5402",
    "https://www.doopsgezindamsterdam.nl/historie/singelkerk-4/",
    "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=10337",
    "https://kerkfotografie.nl/doopsgezinde-singelkerk-amsterdam/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171741",
  ],
}});
