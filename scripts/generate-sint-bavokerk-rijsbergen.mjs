import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-bavokerk-rijsbergen";
const origin = [107288,391972];
const angle = 124.27*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.82;
const base = -.70;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(70)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
function loft(ringA,hA,ringB,hB) {
  return hull([...ring3(ringA,z(hA)),...ring3(ringB,z(hB))]);
}
function facet(a,b,h,slope) {
  const width = Math.hypot(b[0]-a[0],b[1]-a[1]);
  const nx = slope*(a[1]-b[1])/width;
  const ny = slope*(b[0]-a[0])/width;
  return [nx,ny,h-nx*a[0]-ny*a[1]];
}
const hallAxis = 1.55;
const naveRidge = 30.57;
const nave = roofed(rect(-20.50,-4.88,22.94,7.99),along(hallAxis,naveRidge,1.59));

// Beide lagere zijbeuken hebben een doorlopende onderkap en dwarskapjes per travee.
const southWall = -10.36, northWall = 13.55;
const northAisle = roofed(rect(-.74,5.75,16.56,northWall),[[0,-.17,22.53]]);
const southAisle = roofed(rect(-.74,southWall,19.65,-2.64),[[0,.17,22.14]]);
const bays = [1.93,7.68,13.43];
const gabledBays = bays.flatMap(u=>[
  roofed(rect(u-2.95,southWall,u+2.95,-2.63),[...across(u,25.22,1.59),[0,1.56,36.63]]),
  roofed(rect(u-2.95,5.55,u+2.95,northWall),[...across(u,25.22,1.59),[0,-1.55,41.82]]),
]);
const endBay = roofed([[15.97,southWall],[19.85,southWall],[22.75,-6.25],[22.91,-3.85],[16.01,-3.85]],
  [...across(18.86,26.36,1.93),[0,1.67,37.68],[-1.88,1.04,69.48]]);

// Transept onder twee hoofddakvlakken en beide schuine schilden.
const crossRidge = -6.66;
const transept = roofed([
  [-12.85,-10.20],[-9.87,-15.60],[-3.85,-15.60],[-.47,-10.32],
  [-.44,13.45],[-3.93,18.79],[-9.36,18.80],[-12.84,13.01],
], [...across(crossRidge,30.68,1.61),[0,1.73,47.87],[0,-1.73,53.42]]);
const southDoorBay = roofed(rect(-8.58,-16.60,-4.76,-15.24),[[0,1.08,28.66]]);
const northDoorBay = roofed(rect(-8.51,18.56,-4.74,19.82),[[0,-1.14,34.60]]);

// Vijf zijden van de koorsluiting en twee schuine kapellen tegen het koor.
const choirWalls = [[-26.02,0.30],[-24.40,-2.74],[-21.00,-4.66],[-17.85,-4.66],
  [-17.85,7.75],[-21.04,7.75],[-24.47,5.91],[-26.04,2.88]];
const choirEave = 20.25;
const choir = roofed(choirWalls,[
  ...along(hallAxis,naveRidge,1.59),
  ...[0,1,6,7].map(i=>facet(choirWalls[i],choirWalls[(i+1)%choirWalls.length],choirEave,1.57)),
]);
const southChoirOutline = [[-21.15,-7.42],[-20.10,-7.45],[-18.63,-10.25],[-12.36,-10.41],
  [-12.16,-4.40],[-18.83,-4.40]];
const northChoirOutline = [[-21.15,10.48],[-21.13,9.82],[-20.10,9.83],[-18.73,7.51],
  [-12.49,7.50],[-12.49,13.58],[-18.40,13.61],[-20.09,10.48]];
const chapels = [
  roofed(southChoirOutline,[...across(-16.24,27.29,1.90),[0,2.04,41.89],[0,-2.48,10.20]]),
  roofed(northChoirOutline,[...across(-16.06,27.29,1.92),[0,2.01,6.99],[0,-2.00,47.47]]),
];
const vestry = roofed(rect(-21.51,13.93,-10.00,19.78),
  [...along(16.88,16.76,1.41),[1.16,0,37.43]]);
const vestryEntry = roofed(rect(-12.93,19.45,-9.93,21.69),[[0,-.015,12.25]]);
const flatAnnex = roofed(rect(-18.65,-15.50,-11.00,-9.75),[[0,0,10.95]]);

// De geveltoren staat naast het middenportaal. Het bovendeel heeft galmnissen,
// een gemetselde schouder met hoekpinakels en een geknikte achtkantige spits.
const tower = [19.90,10.82];
const square = ([u,v],r) => rect(u-r,v-r,u+r,v+r);
const towerFoot = rect(15.97,7.08,23.68,14.73);
const towerWall = rect(16.00,7.14,23.65,14.68);
const belfry = square(tower,3.54);
const bellCap = square(tower,3.65);
const towerLower = prism(towerFoot,base,z(30.80));
const belfryApron = loft(towerWall,29.52,belfry,31.12);
const towerBelfry = prism(belfry,z(29.95),z(39.57));
const belt = hull([...ring3(belfry,z(38.52)),...ring3(bellCap,z(38.75)),...ring3(bellCap,z(39.01))]);
const spireFoot = circle(tower,3.19,8,Math.PI/8);
const spireKnee = circle(tower,1.06,8,Math.PI/8);
const towerTip = 62.40;
const spire = union([
  loft(belfry,39.06,spireFoot,39.99),
  loft(spireFoot,39.86,spireKnee,54.24),
  hull([...ring3(spireKnee,z(54.16)),[...tower,z(towerTip)]]),
]);
const clockHousings = [[1,0],[0,1],[-1,0],[0,-1]].map(([nx,ny])=>{
  const front=3.55, back=2.78, half=1.00;
  const point=(d,t,h)=>[tower[0]+nx*d-ny*t,tower[1]+ny*d+nx*t,z(h)];
  return hull([
    ...[front,back].flatMap(d=>[-half,half].map(t=>point(d,t,38.94))),
    ...[front,back].flatMap(d=>[-half,half].map(t=>point(d,t,40.90))),
    point(front-.11,0,41.68),point(back,0,41.68),
  ]);
});
const pinnacles = [-1,1].flatMap(a=>[-1,1].map(b=>{
  const c=[tower[0]+a*3.13,tower[1]+b*3.13];
  const foot=square(c,.49);
  return union([prism(foot,z(38.92),z(40.61)),hull([...ring3(foot,z(40.58)),[...c,z(41.47)]])]);
}));

// Kleine flankeertoren tegenover de grote toren en het portaal in de topgevel.
const stairCentre = [22.10,-5.32];
const stairBase = rect(20.64,-6.85,23.68,-3.85);
const stairRoof = circle(stairCentre,1.47,8,Math.PI/8);
const stairTower = union([
  prism(stairBase,base,z(26.56)),
  loft(stairBase,26.46,stairRoof,27.16),
  hull([...ring3(stairRoof,z(27.10)),[...stairCentre,z(31.14)]]),
]);
const frontGable = roofed(rect(22.84,-3.75,23.17,7.37),along(hallAxis,30.80,1.59));
const porch = roofed(rect(22.90,-.73,23.65,3.66),along(1.47,14.77,1.19));

function buttress([u,v],[nx,ny],w,depth,lower,cap) {
  const section = (reach,h)=>[-w/2,w/2].map(t=>[u+nx*reach-ny*t,v+ny*reach+nx*t,z(h)]);
  return hull([...section(-.22,groundNap+base),...section(depth,groundNap+base),...section(depth,lower),...section(-.22,cap)]);
}
function pointedNiche([u,v],[nx,ny],w,sill,shoulder,apex,depth) {
  const half=w/2;
  const profile = (d,drop) => [[-half,sill],[half,sill],[half,shoulder-drop],[.72*half,shoulder+.48*(apex-shoulder)-drop],
    [0,apex-drop],[-.72*half,shoulder+.48*(apex-shoulder)-drop],[-half,shoulder-drop]]
    .map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...profile(.38,-.50),...profile(0,0),...profile(-depth,1.32*depth)]);
}
const west=[-1,0],east=[1,0],south=[0,-1],north=[0,1];
const braces=[];
const windows=[];
for (const [v,normal] of [[southWall,south],[northWall,north]]) {
  for (const u of [4.83,10.61,16.26]) braces.push(buttress([u,v],normal,.91,1.15,18.75,20.05));
  for (const u of bays) windows.push(pointedNiche([u,v],normal,2.90,12.27,17.64,20.06,.38));
}
windows.push(pointedNiche([18.80,southWall],south,2.35,12.27,17.72,20.17,.38));
for (const [v,normal] of [[-15.60,south],[18.79,north]]) {
  for (const u of [-9.42,-4.05]) braces.push(buttress([u,v],normal,.94,.87,18.80,20.12));
  windows.push(pointedNiche([crossRidge,v],normal,3.58,12.82,17.98,22.81,.42));
}
const choirSides = [0,1,5,6,7];
for (const i of choirSides) {
  const [u,v]=choirWalls[i];
  const [x,y]=choirWalls[(i+1)%choirWalls.length];
  const width=Math.hypot(x-u,y-v);
  const normal=[(y-v)/width,(u-x)/width];
  const centre=[(u+x)/2,(v+y)/2];
  windows.push(pointedNiche(centre,normal,1.85,12.22,17.40,19.57,.35));
  if (i!==7) braces.push(buttress([u,v],normal,.91,.72,17.26,18.10));
}
windows.push(
  pointedNiche([23.66,1.47],east,2.66,8.05,10.97,13.21,.55),
  pointedNiche([23.17,1.46],east,3.08,15.77,21.84,25.74,.44),
  pointedNiche([23.17,1.46],east,1.34,26.46,27.38,29.08,.29),
  pointedNiche([23.17,-1.64],east,1.41,12.62,17.24,20.42,.34),
  pointedNiche([23.17,4.76],east,1.41,12.62,17.24,20.42,.34),
  pointedNiche([23.68,-5.33],east,1.39,15.48,20.70,23.74,.38),
  pointedNiche([-16.02,13.58],north,2.23,12.85,19.06,22.75,.38),
  pointedNiche([-16.20,-10.41],south,2.23,12.42,19.06,22.75,.38),
  pointedNiche([-16.62,19.78],north,1.55,9.32,11.02,12.73,.32),
);
for (const [nx,ny] of [east,north,south,west]) {
  const face=[tower[0]+nx*3.54,tower[1]+ny*3.54];
  for (const s of [-1.76,0,1.76]) {
    const pos = [face[0]-ny*s,face[1]+nx*s];
    windows.push(pointedNiche(pos,[nx,ny],s===0?1.26:1.04,32.01,36.78,38.21,.40));
  }
  if (nx>=0 && ny>=0) {
    const lowerFace=[tower[0]+nx*3.82,tower[1]+ny*3.85];
    windows.push(pointedNiche(lowerFace,[nx,ny],3.02,13.25,19.37,22.52,.40));
    windows.push(pointedNiche(lowerFace,[nx,ny],1.53,24.09,27.41,29.06,.32));
  }
}
const church = union([nave,northAisle,southAisle,...gabledBays,endBay,transept,southDoorBay,northDoorBay,
  choir,...chapels,vestry,vestryEntry,flatAnnex,towerLower,belfryApron,towerBelfry,belt,spire,...pinnacles,...clockHousings,
  stairTower,frontGable,porch,...braces]).subtract(union(windows)).simplify(.004);
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0879100000002668";
await writeLandmark({
  slug, base, nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Bavokerk", origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[26,0],[26,8],[16,18],[0,20],[-7,23],[-14,-18],[0,-19],[14,-18],[25,-9]],
    replacesBuildings:[bag],
    description:"Neogotische kruisvormige kerk in Rijsbergen met asymmetrische fronttorens, gekoppelde traveekappen en een veelhoekig koor.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:naveRidge,towerTipNapM:towerTip,
      towerCentreLocalMetres:tower,belfryWidthMetres:7.08,stairTowerTipNapM:31.14},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://christuskoningzundert.nl/ontstaan-van/",
      "https://www.zundert.nl/fileadmin/Zundert/Documenten/Monumenten/Monumentenlijst_Zundert_2023.pdf",
      "https://commons.wikimedia.org/wiki/Category:Sint_Bavo_(Rijsbergen)",
      "https://rijsbergendigitaal.nl/events/behoud-bavokerk-rijsbergen/",
    ],
  },
});
