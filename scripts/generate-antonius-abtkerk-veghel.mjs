import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "antonius-abtkerk-veghel";
const origin = [162638,401810];
const angle = 39.04*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.79;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(65)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
const ridge = 31.68;
const ridgeV = -3.07;
const roofPlanes=along(ridgeV,ridge,1.52);
const nave = roofed(rect(-18.78,-8.25,13.21,1.17),roofPlanes);
const northAisle = roofed([
  [-18.39,.58],[-18.41,4.85],[-15.17,5.08],[-14.28,4.96],[2.25,4.93],
  [2.28,5.76],[7.13,5.77],[7.13,.61],
],[[0,-.70,22.07]]);
const southAisle = roofed(rect(-18.62,-11.07,6.85,-6.43),[[0,.682,26.24]]);
const southLowStrip = roofed(rect(-15.35,-12.07,10.03,-10.12),[[0,.378,17.55]]);

// De sluiting heeft schuine koorvlakken en een samengestelde lage verbinding.
const choir = roofed([
  [11.81,-7.77],[14.87,-6.72],[16.65,-4.88],[17.31,-3.78],[17.31,-2.07],
  [15.96,-1.51],[13.74,1.17],[11.81,1.17],
], [...roofPlanes,[-1.09,.75,47.43],[-.98,-.75,40.93]]);
const southSacristy = roofed([
  [6.61,-12.08],[10.03,-12.08],[10.04,-11.20],[12.72,-11.21],[13.11,-10.84],
  [13.11,-8.22],[13.36,-7.08],[6.62,-7.06],
],[[.038,.70,23.54]]);
const northSacristy = roofed([
  [6.69,.67],[13.21,.67],[13.28,4.60],[10.33,4.77],[9.81,4.77],[7.15,4.77],
  [7.15,5.91],[6.69,5.91],
],[[.022,-.70,19.24]]);
const eastConnection = roofed([
  [13.04,.97],[15.47,-2.45],[17.74,-2.02],[20.75,-1.53],
  [20.28,4.95],[20.62,5.17],[15.06,4.74],[13.04,4.58],
],[[0,-.008,15.30]]);

function roofWindow(u,v,sign,w=1.11) {
  const shape=rect(u-w/2,v-.58,u+w/2,v+.58);
  const height=(q)=>ridge-1.52*sign*(q-ridgeV);
  return hull(shape.flatMap(([x,y])=>[[x,y,z(height(y)-.07)],[x,y,z(height(y)+.19)]]));
}
const smallDormers=[-12.14,-4.28,3.98].flatMap(u=>[
  roofWindow(u,-.76,1),roofWindow(u,-5.43,-1),
]);
const choirLight = hull([
  [13.68,-3.77,z(28.72)],[13.74,-2.64,z(28.90)],[15.94,-3.17,z(27.4)],
  [13.74,-3.68,z(29.76)],[13.78,-2.82,z(29.77)],[16.25,-3.15,z(27.2)],
]);

// De westtoren bestaat uit drie gemetselde geledingen en een ingesnoerde naaldspits.
const tower=[-21.18,-2.85];
const baseShaft=rect(-24.44,-6.21,-17.94,.52);
const middleShaft=rect(-24.32,-6.09,-18.04,.43);
const bellShaft=rect(-24.23,-5.96,-18.14,.36);
const towerStages=[
  prism(baseShaft,base,z(25.01)),
  prism(middleShaft,z(24.68),z(32.65)),
  prism(bellShaft,z(32.32),z(39.94)),
];
function cornice(inner,outer,start,cap) {
  return hull([...ring3(inner,z(start)),...ring3(outer,z(cap-.16)),...ring3(outer,z(cap))]);
}
const towerCornices=[
  cornice(baseShaft,rect(-24.56,-6.32,-17.83,.64),24.27,24.68),
  cornice(middleShaft,rect(-24.44,-6.22,-17.92,.56),32.02,32.43),
  cornice(rect(-24.17,-5.90,-18.20,.30),rect(-24.48,-6.19,-17.89,.59),39.30,40.03),
];
const footOctagon = circle(tower,2.77,8,Math.PI/8);
const spireKnee = circle(tower,1.57,8,Math.PI/8);
const spireTip = 56.75;
const spire = union([
  hull([...ring3(bellShaft,z(39.73)),...ring3(footOctagon,z(40.37))]),
  hull([...ring3(footOctagon,z(40.15)),...ring3(spireKnee,z(43.95))]),
  hull([...ring3(spireKnee,z(43.83)),[...tower,z(spireTip)]]),
]);
const stairOutline=circle([-21.02,.52],1.28,8,Math.PI/8);
const stairTower=union([
  prism(stairOutline,base,z(26.63)),hull([...ring3(stairOutline,z(26.52)),[-21.02,.52,z(28.30)]]),
]);
const entrance=roofed(rect(-24.83,-4.51,-24.12,-1.02),along(-2.78,17.46,1.34));

function buttress([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.29,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.29,z(cap))]);
}
function towerBrace([u,v],dx,dy) {
  const face=[u+dx*.53,v+dy*.53];
  return buttress([u,v],[dx,dy],.94,1.25,23.79,31.43)
    .add(prism(rect(face[0]-.43,face[1]-.43,face[0]+.43,face[1]+.43),base,z(22.40)));
}
const towerBraces=[
  towerBrace([-24.12,.27],-.707,.707),towerBrace([-24.15,-5.93],-.707,-.707),
];
const sideBraces=[
  ...[-14.71,-10.32,-6.19,-1.71,2.59,6.76].map((u,i)=>
    buttress([u,i>3?5.39:4.98],[0,1],.94,i>3?.57:1.20,17.70,19.53)),
  ...[-14.24,-9.88,-5.51,-1.14,3.22].map(u=>
    buttress([u,-11.06],[0,-1],.94,1.00,16.20,18.75)),
  buttress([-18.62,-10.71],[-.707,-.707],.96,.97,17.72,19.08),
  buttress([-18.41,4.87],[-.707,.707],.97,1.06,17.62,20.54),
  buttress([12.93,-10.83],[.707,-.707],.90,.92,15.76,17.12),
  buttress([15.29,-6.21],[.707,-.707],.90,1.34,21.13,23.39),
];

function niche([u,v],[nx,ny],w,sill,shoulder,apex,depth) {
  const half=w/2;
  const section=(d,drop)=>[
    [-half,sill],[half,sill],[half,shoulder-drop],[.69*half,shoulder+.48*(apex-shoulder)-drop],
    [0,apex-drop],[-.69*half,shoulder+.48*(apex-shoulder)-drop],[-half,shoulder-drop],
  ].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.39,-.54),...section(0,0),...section(-depth,1.35*depth)]);
}
const west=[-1,0],east=[1,0],south=[0,-1],north=[0,1];
const apertures = [
  niche([-24.83,-2.78],west,2.04,10.88,14.06,15.57,.51),
  niche([-24.44,-2.78],west,2.33,16.64,22.16,24.25,.44),
  niche([-18.61,-8.88],west,1.25,12.07,15.46,17.25,.34),
  niche([-18.41,3.37],west,1.25,12.14,15.46,17.25,.34),
  niche([17.27,-3.15],east,1.18,16.18,21.8,24.55,.37),
  niche([15.09,-6.59],[.5,-.866],1.28,16.74,21.96,24.43,.34),
  niche([13.12,-9.38],east,1.05,11.67,14.14,15.74,.34),
  niche([9.10,4.77],north,1.08,11.9,14.11,15.91,.35),
];
const clockFaces=[
  [[-24.23,-2.81],west],[[-18.14,-2.81],east],[[-21.22,-5.96],south],[[-21.21,.36],north],
];
for (const [[u,v],[nx,ny]] of clockFaces) {
  for (const t of [-1.59,0,1.59]) {
    apertures.push(niche([u-ny*t,v+nx*t],[nx,ny],1.07,33.23,37.28,38.44,.43));
  }
}
const middleFaces=[
  [[-24.32,-2.82],west],[[-21.19,-6.09],south],[[-21.19,.43],north],
];
for (const [[u,v],[nx,ny]] of middleFaces) {
  for (const t of [-1.08,1.08]) {
    apertures.push(niche([u-ny*t,v+nx*t],[nx,ny],1.25,25.61,29.89,31.52,.40));
  }
}
for (const u of [-12.59,-8.27,-3.95,.37,4.68,9.0]) {
  apertures.push(niche([u,1.17],north,1.08,20.01,22.77,24.52,.36));
  apertures.push(niche([u,-8.25],south,1.11,19.58,21.99,23.41,.35));
}
for (const u of [-12.51,-8.15,-3.82,.52,4.72]) {
  apertures.push(niche([u,-11.07],south,1.59,12.35,15.34,17.43,.36));
  const wall=u>2.42?5.77:4.94;
  apertures.push(niche([u,wall],north,1.62,12.31,15.42,17.47,.36));
}
const church = union([nave,northAisle,southAisle,southLowStrip,choir,southSacristy,northSacristy,eastConnection,
  ...smallDormers,choirLight,...towerStages,...towerCornices,spire,stairTower,entrance,
  ...towerBraces,...sideBraces]).subtract(union(apertures)).simplify(.004);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0860100000802495";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Antonius Abtkerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27,0],[-26,-8],[-22,-10],[-18,9],[8,8],[11,8],[17,8],[20,6],[24,6],[15,-14],[9,-14],[0,-14],[-9,-14],[-19,-12]],
    replacesBuildings:[bag],
    description:"Neogotische Antonius Abtkerk in de dorpskern Eerde, met hoge westtoren en ingesnoerde spits, drie beuken en een meerzijdig koor.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:ridge,towerTipNapM:spireTip,
      towerCentreLocalMetres:tower,bellEaveNapM:40.03},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/h-antonius-abt-eerde/",
      "https://www.bhic.nl/ontdekken/verhalen/de-h-antonius-abtkerk-in-eerde",
      "https://www.eerdeopdekaart.nl/historie/1872-kerk",
      "https://la-architecten.nl/project/herbestemming-religieus-erfgoed-antonius-abtkerk-eerde",
      "https://www.lei-import.nl/herbestemming-kerk-eerde/",
    ],
  },
});
