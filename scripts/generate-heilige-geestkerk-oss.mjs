import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "heilige-geestkerk-oss";
const origin = [164831,420148];
const angle = 53.91*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.23;
const base = -.40;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(49)));
}
const ridgeAlongX = (v,h,left,right=left) => [[0,left,h-left*v],[0,-right,h+right*v]];
const ridgeAlongY = (u,h,front,back=front) => [[front,0,h-front*u],[-back,0,h+back*u]];
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}

// Breed, laag doorgetrokken zadeldak met de rechte achtergevel van 1997.
const naveRidge = 27.91;
const nave = roofed([
  [-14.48,-9.43],[-12.90,-9.43],[-12.88,-11.57],[12.60,-11.81],
  [12.59,11.94],[-12.87,11.61],[-12.89,9.42],[-14.48,9.42],
],ridgeAlongX(.02,naveRidge,1.296,1.294));
const frontProjection = roofed(rect(-16.58,-2.035,-12.63,2.025),ridgeAlongX(.02,28.39,1.23));
const frontWingBase = [
  [-15.80,-2.77],[-13.50,-2.78],[-13.50,2.76],[-15.79,2.76],
];
const frontWing = roofed(frontWingBase,ridgeAlongX(.02,27.90,1.285));

// Zes zijkapellen staan haaks op het doorgaande dak met elk een topgevel.
const chapelAxes = [-6.58,.96,8.48];
const chapelRidge = 17.73;
const chapels = chapelAxes.flatMap(u => [
  roofed(rect(u-3.78,7.40,u+3.78,11.90),ridgeAlongY(u,chapelRidge,1.32)),
  roofed(rect(u-3.77,-11.82,u+3.78,-7.40),ridgeAlongY(u,chapelRidge,1.32)),
]);
const annexes = [
  roofed(rect(-8.51,11.77,-4.64,12.97),[[0,-.59,17.00]]),
  roofed(rect(6.54,11.79,10.46,13.03),[[0,-.62,17.40]]),
  roofed(rect(-8.09,-12.92,-4.63,-11.72),[[0,.61,17.27]]),
  roofed(rect(6.56,-12.91,10.39,-11.73),[[0,.63,17.52]]),
  roofed(rect(-12.90,9.41,-10.72,11.58),[[0,-1.02,22.45],[0,0,12.54]]),
  roofed(rect(-12.91,-11.59,-10.72,-9.40),[[0,.83,20.23],[0,0,12.34]]),
];

// Het portaal is een zelfstandig zadeldak met een diepe rondboogopening.
const porch = roofed(rect(-17.22,-1.52,-16.22,1.55),ridgeAlongX(.01,13.34,1.53));
const steps = hull([
  ...ring3(rect(-17.52,-1.86,-16.24,1.87),base),
  ...ring3(rect(-17.02,-1.62,-16.24,1.62),z(7.54)),
]);
const roofLights = chapelAxes.flatMap(u => [
  roofed(rect(u-.66,4.78,u+.66,6.04),ridgeAlongY(u,22.78,1.37),z(19.45)),
  roofed(rect(u-.66,-6.04,u+.66,-4.76),ridgeAlongY(u,22.66,1.35),z(19.45)),
]);

// Achtkante gemetselde schacht, kleine lantaarn met koppelzuiltjes en naaldspits.
const towerCentre = [-13.16,-.05];
const towerBody = circle(towerCentre,2.59,8,Math.PI/8);
const towerShoulder = circle(towerCentre,2.37,8,Math.PI/8);
const lantern = circle(towerCentre,2.12,8,Math.PI/8);
const eave = circle(towerCentre,2.51,8,Math.PI/8);
const spireFoot = circle(towerCentre,2.05,8,Math.PI/8);
const tower = prism(towerBody,base,z(32.75));
const transition = loft([[towerBody,32.66],[towerShoulder,33.47],[lantern,33.74]]);
const lanternCore = prism(lantern,z(33.52),z(34.84));
const eaveProfile = loft([[lantern,34.49],[eave,35.00],[eave,35.19],[spireFoot,35.49]]);
const towerTip = 47.91;
const spire = hull([...ring3(spireFoot,z(35.43)),[...towerCentre,z(towerTip)]]);

function buttress([u,v],[nx,ny],width,depth,top) {
  const edge = (d,h) => [-width/2,width/2].map(w=>[u+nx*d-ny*w,v+ny*d+nx*w,h]);
  return hull([...edge(-.28,base),...edge(depth,base),...edge(depth,z(top-depth-.31)),...edge(-.28,z(top))]);
}
const south = [0,-1], north = [0,1], west = [-1,0];
const buttresses = [];
for (const x of [-10.03,-2.77,4.69,11.89]) {
  buttresses.push(buttress([x,11.84],north,.91,.57,13.48),buttress([x,-11.74],south,.91,.57,13.46));
}

function archedNiche([u,v],[nx,ny],width,sill,apex,depth,crownHeight=width/2) {
  const r = width/2;
  const edge = (d,drop) => [[-r,sill],[r,sill],
    ...Array.from({length:13},(_,i)=>[r*Math.cos(i*Math.PI/12),apex-crownHeight+crownHeight*Math.sin(i*Math.PI/12)-drop]),
  ].map(([w,h]) => [u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...edge(.41,-.49),...edge(0,0),...edge(-depth,1.29*depth)]);
}
function pointedNiche([u,v],[nx,ny],width,sill,apex,depth,crownHeight) {
  const r = width/2;
  const edge = (d,drop) => [[-r,sill],[r,sill],[r,apex-crownHeight-drop],
    [.62*r,apex-.32*crownHeight-drop],[0,apex-drop],[-.62*r,apex-.32*crownHeight-drop],[-r,apex-crownHeight-drop],
  ].map(([w,h]) => [u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...edge(.34,-.41),...edge(0,0),...edge(-depth,1.26*depth)]);
}
function circleNiche([u,v],[nx,ny],height,radius,depth) {
  const rim = (d,r) => circle([0,height],r,28).map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.26,radius+.18),...rim(0,radius),...rim(-depth,radius-1.28*depth)]);
}
function verticalRecess([u,v],[nx,ny],width,sill,top,depth) {
  const rim = (d,drop) => [[-width/2,sill],[width/2,sill],[width/2,top-drop],[-width/2,top-drop]]
    .map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.31,-.42),...rim(0,0),...rim(-depth,1.27*depth)]);
}
const niches = [
  archedNiche([-17.22,.01],west,1.93,7.45,11.56,1.04,1.21),
  circleNiche([-14.48,5.75],west,14.57,.83,.37),
  circleNiche([-14.48,-5.75],west,14.58,.83,.37),
  archedNiche([-16.58,.02],west,.64,20.71,23.20,.34,.47),
  circleNiche([-16.58,.02],west,15.11,.57,.30),
  verticalRecess([-16.58,.02],west,.57,13.43,16.47,.22),
  verticalRecess([-16.58,.02],west,1.62,14.80,15.49,.21),
  archedNiche([-11.60,-11.57],south,1.11,7.47,9.81,.31,.59),
  archedNiche([-11.66,11.57],north,1.11,9.42,12.24,.27,.54),
];
for (const y of [-7.82,-6.36,-4.89,4.83,6.31,7.80]) {
  niches.push(archedNiche([-14.48,y],west,1.01,9.06,12.43,.34,.56));
}
for (const y of [-1.17,.01,1.19]) {
  niches.push(pointedNiche([-16.58,y],west,.72,17.46,20.05,.26,.56));
}
for (const x of chapelAxes) {
  niches.push(pointedNiche([x,11.90],north,3.55,9.65,15.42,.51,1.56));
  niches.push(pointedNiche([x,-11.82],south,3.57,9.65,15.44,.55,1.58));
}

for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const normal=[Math.cos(a),Math.sin(a)];
  const face = (r) => towerCentre.map((p,j)=>p+r*Math.cos(Math.PI/8)*normal[j]);
  const [u,v] = face(2.59);
  if(i%2===0) {
    niches.push(circleNiche([u,v],normal,31.43,.91,.31));
    for (const w of [-.70,.70]) {
      niches.push(verticalRecess([u-normal[1]*w,v+normal[0]*w],normal,.43,28.25,29.88,.21));
    }
  }
  niches.push(archedNiche(face(2.12),normal,.90,33.81,34.74,.22,.35));
}

const church = union([nave,frontProjection,frontWing,...chapels,...annexes,porch,steps,...roofLights,
  tower,transition,lanternCore,eaveProfile,spire,...buttresses]).subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0828100001484071";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Heilige Geestkerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,0],[-19,7],[-14,12],[-4,13],[7,13],[14,12],[18,6],[18,0],[16,-6],
      [11,-13],[3,-14],[-4,-13],[-18,-9]],
    replacesBuildings: [bag],
    description: "Visserskerk in Oss met zes zijkapellen onder dwarskapjes, een steil dak, achtkante geveltoren en de rechte achtergevel van de verkleinde kerk.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,chapelRidgeNapM:chapelRidge,
      towerTipNapM:towerTip,towerCentreLocalMetres:towerCentre},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.bhic.nl/ontdekken/verhalen/de-visserskerk-in-oss",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-gerardus-majellakerk-2/",
      "https://commons.wikimedia.org/wiki/File:Visserskerk,_Oss_4.jpg",
      "https://padelkapel.nl/",
      "https://zoek.officielebekendmakingen.nl/gmb-2026-122431.html",
    ],
  },
});
