import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-antoniuskerk-valkenswaard";
const origin = [160060,373958];
const angle = -12.52*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 25.03;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(47)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
const naveRidge = 43.93;
const ridgeV = 3.64;
const mainRoof = along(ridgeV,naveRidge,.979);
const nave = roofed(rect(-16.42,-7.16,13.94,14.07),mainRoof);
const backRoof = roofed([
  [-21.08,-1.28],[-16.21,-3.18],[-16.03,9.95],[-21.04,9.50],
], [...mainRoof,[1,0,57.09]]);
const southBackWing = roofed(rect(-21.09,-10.22,-16.29,-1.02),[
  ...across(-18.69,32.24,1.10),[0,1.28,42.41],
]);
const northBackWing = roofed(rect(-21.03,9.03,-16.22,18.16),[
  ...across(-18.64,32.26,1.09),[0,-1.18,50.79],
]);
const southRearAnnex = prism(rect(-16.44,-10.40,-11.08,-6.76),base,z(29.67));
const northRearAnnex = prism(rect(-16.36,13.95,-10.91,18.16),base,z(29.69));

// Bestaande noordelijke gevel en lagere woonaanbouw volgen de verspringende pandgrens.
const northAisle = prism([
  [-15.74,13.62],[13.93,13.58],[13.95,14.06],[9.04,14.07],[9.05,16.84],
  [4.06,16.85],[4.05,17.92],[-11.36,18.14],[-11.36,14.33],[-15.74,14.34],
],base,z(30.98));
const northAisleRoofEnd = roofed(rect(7.86,13.28,9.06,16.85),[[.58,-1.02,44.16],[-.61,-1.02,54.24]]);
const northRearRoofEnd = roofed(rect(-12.31,13.26,-10.90,18.15),[[0,-.90,47.41]]);

// Kapel onder een eigen dwarsdoorsnede en de iets verhoogde voor- en achtergevelpunten.
const porchRidge = 35.05;
const porch = roofed(rect(13.71,-2.05,19.82,8.94),along(3.47,porchRidge,.996));
const porchGable = roofed(rect(19.68,-2.06,19.88,8.95),along(3.47,35.27,1.012));
const frontGable = roofed(rect(13.61,-7.11,14.00,14.07),along(3.65,44.11,.996));
const highest = 44.57;
const gableFinials = [
  prism(rect(13.54,3.24,13.96,4.19),z(42.86),z(highest)),
  prism(rect(-16.39,3.27,-15.86,4.22),z(42.48),z(44.40)),
  prism(rect(19.44,3.11,19.85,3.87),z(34.42),z(35.62)),
];

// De vier vlakke vloeren aan de zuidkant volgen de huidige terugliggende terrassen.
const courtyard = prism(rect(-11.15,-14.76,8.34,-5.95),base,z(28.55));
const firstFloor = prism(rect(-11.17,-12.86,8.34,-5.62),base,z(31.62));
const secondFloor = prism(rect(-11.23,-11.61,8.33,-5.53),base,z(34.73));
const topFloor = prism(rect(-11.41,-10.04,8.31,-2.15),base,z(37.96));
const terraceTiers = [
  {v:-12.86,low:28.55,top:31.62},
  {v:-11.61,low:31.62,top:34.73},
  {v:-10.04,low:34.73,top:37.96},
];
function terraceFascia({v,top}) {
  return hull([
    ...ring3(rect(-11.13,v+.035,8.30,v+.30),z(top-.63)),
    ...ring3(rect(-11.13,v-.16,8.30,v+.30),z(top-.38)),
    ...ring3(rect(-11.13,v-.16,8.30,v+.30),z(top-.18)),
  ]);
}
const terraceFascias = terraceTiers.map(terraceFascia);
const solarRows = [[-9.83,-7.43,7.36,-6.22],[-10.30,-5.97,7.36,-4.73],[-9.82,-4.48,5.98,-3.45]]
  .map(([u0,v0,u1,v1])=>prism(rect(u0,v0,u1,v1),z(37.90),z(38.07)));

function northWallProfile(u0,u1,profile) {
  const section=[
    [profile[0][0],base],[profile.at(-1)[0],base],
    ...profile.slice().reverse().map(([v,h])=>[v,z(h)]),
  ];
  return prism(section,u0,u1).transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
}
const bellButtress = northWallProfile(-12.15,-10.99,[
  [9.44,40.10],[11.27,40.10],[11.27,38.44],[13.73,37.83],
  [13.73,39.06],[14.67,39.06],[15.25,38.37],[15.25,31.0],
]);
const northButtresses = [
  [-6.55,-5.58,37.20,16.38],[-.53,.47,36.69,16.34],[5.41,6.41,37.10,16.34],
].map(([u0,u1,h,end])=>northWallProfile(u0,u1,[[9.82,h],[10.78,h],[15.29,32.25],[end,32.25]]));

function niche([u,v],[nx,ny],w,sill,shoulder,apex,depth) {
  const half=w/2;
  const section=(d,drop)=>[
    [-half,sill],[half,sill],[half,shoulder-drop],[.69*half,shoulder+.48*(apex-shoulder)-drop],
    [0,apex-drop],[-.69*half,shoulder+.48*(apex-shoulder)-drop],[-half,shoulder-drop],
  ].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.50),...section(0,0),...section(-depth,1.32*depth)]);
}
function boxNiche([u,v],[nx,ny],w,sill,lintel,depth) {
  const cut=(d,drop)=>[[-w/2,sill],[w/2,sill],[w/2,lintel-drop],[-w/2,lintel-drop]]
    .map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...cut(.29,-.39),...cut(0,0),...cut(-depth,1.34*depth)]);
}
function roundNiche(u,v,height,radius,depth) {
  const rim=(d,r)=>circle([v,height],r,28).map(([y,h])=>[u+d,y,z(h)]);
  return hull([...rim(.29,radius+.40),...rim(0,radius),...rim(-depth,radius-1.42*depth)]);
}
const west=[-1,0],east=[1,0],south=[0,-1],north=[0,1];
const apertures = [
  roundNiche(14.00,3.65,40.97,.88,.36),
  boxNiche([14.00,-3.67],east,.86,33.52,35.86,.34),
  boxNiche([14.00,-2.40],east,.86,33.52,35.86,.34),
  niche([19.88,3.47],east,2.50,25.09,27.47,29.52,.62),
  ...[1.89,3.47,5.05].map(v=>niche([19.88,v],east,.88,30.30,32.01,33.05,.34)),
  niche([15.46,-2.05],south,1.14,25.14,27.05,28.27,.38),
  ...[16.99,18.46].map(u=>niche([u,-2.05],south,.88,26.35,27.72,28.78,.32)),
  niche([-10.99,14.22],east,1.04,33.78,36.94,38.11,.38),
  niche([-19.00,-10.22],south,.98,26.52,28.52,29.42,.34),
  ...[-19.42,-18.04,-16.66].map(u=>niche([u,18.16],north,.91,25.32,27.92,29.11,.34)),
];
for (const u of [-9.95,-8.12,-6.28,-4.43,-2.57,-.72,1.11,2.94]) {
  const wall=18.14-(u+11.36)*.0142;
  apertures.push(niche([u,wall],north,1.14,25.26,28.78,30.23,.38));
}
for (const u of [4.82,6.29,7.73]) apertures.push(niche([u,16.85],north,1.18,25.25,28.74,30.22,.39));
for (const u of [9.92,11.39,12.85]) apertures.push(niche([u,14.07],north,1.00,27.13,30.30,31.82,.35));
for (const v of [.42,3.52,6.64]) apertures.push(niche([-21.055,v],west,1.27,28.22,32.09,34.38,.35));
for (const {v,low,top} of terraceTiers) {
  for (const u of [-8.65,-4.08,.58,5.21]) {
    apertures.push(boxNiche([u,v],south,3.56,low+.10,top-.69,.41));
  }
}

function skylight(u,v,sign,w=1.13) {
  const ring=rect(u-w/2,v-.59,u+w/2,v+.59);
  const height=(q)=>naveRidge-.979*sign*(q-ridgeV);
  return hull(ring.flatMap(([x,y])=>[[x,y,z(height(y)-.07)],[x,y,z(height(y)+.18)]]));
}
const skylights = [
  ...[-12.8,-7.4,-2.15,3.49,8.91,12.22].map(u=>skylight(u,10.22,1)),
  ...[-9.8,-4.3,1.25,7.70].map(u=>skylight(u,6.44,1)),
  ...[-13.55,-.91,4.75,10.19,12.10].map(u=>skylight(u,-2.04,-1)),
];
const church = union([nave,backRoof,southBackWing,northBackWing,southRearAnnex,northRearAnnex,
  northAisle,northAisleRoofEnd,northRearRoofEnd,porch,porchGable,frontGable,...gableFinials,
  courtyard,firstFloor,secondFloor,topFloor,...terraceFascias,...solarRows,bellButtress,
  ...northButtresses,...skylights]).subtract(union(apertures)).simplify(.004);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0858100000002960";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Antoniuskerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-24,-6],[-24,0],[-24,11],[-20,20],[-13,21],[-2,21],[8,20],
      [13,17],[16,13],[22,9],[22,3],[21,-4],[15,-8],[4,-17],[-13,-14],[-22,-13]],
    replacesBuildings:[bag],
    description:"Valkenswaardse voormalige kerk met behouden voorgevel en kapel, een gemetselde kloknis en de in 2023 gerealiseerde woonterrassen.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:naveRidge,highestGableNapM:highest,
      porchRidgeNapM:porchRidge,porchCentreLocalMetres:[19.88,3.47],topTerraceNapM:37.96},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.valkenswaard.nl/_flysystem/media/register-beschermde-gemeentelijke-monumenten.pdf#page=265",
      "https://www.bhic.nl/ontdekken/verhalen/antonius-van-paduakerk-in-valkenswaard",
      "https://cravastgoed.nl/projecten/transformatie-antonius-van-paduakerk-valkenswaard",
      "https://huybregts-relou.nl/projecten/transformatie-de-antonius-valkenswaard",
    ],
  },
});
