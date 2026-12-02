import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "onze-lieve-vrouw-visitatiekerk-t-zand";
const origin = [112430,539039];
const angle = 43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .74;
const base = -.45;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}
function pier([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.23,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.23,z(cap))]);
}

const axis = .33;
const naveRidge = 15.68;
const naveOutline = [
  [-16.84,-7.69], [14.13,-7.53], [14.13,-4.43], [14.49,-4.40],
  [14.49,4.14], [15.80,4.14], [15.80,8.52], [-16.84,8.52],
];
const nave = roofed(naveOutline, [...along(axis,naveRidge,.933),[-1.38,0,31.90]]);
const sacristy = roofed(rect(14.03,-4.54,17.48,4.15), [[-.011,0,3.55]]);
const higherRearAnnex = roofed(rect(14.16,3.69,15.82,8.52), [[-.02,.009,4.43]]);
const rearStep = roofed(rect(15.72,3.69,17.36,4.51), [[-.023,.009,4.45]]);
const exteriorPorchOutline = [
  [-15.54,-7.53],[-15.54,-9.07],[-14.45,-10.20],[-12.61,-10.20],
  [-11.50,-9.12],[-11.50,-7.53],
];
const lowerPorch = prism(exteriorPorchOutline,base,z(4.05));
const porchRoof = hull([...ring3(exteriorPorchOutline,z(4.01)),[-13.49,-8.22,z(5.78)]]);

// De geveltoren is opgenomen in de topgevel. Het vierkante dak gaat via een
// ingesnoerde schouder over in de lange naaldspits.
const tower = [-15.43,.34];
const capRect = (a,b) => rect(tower[0]-a,tower[1]-b,tower[0]+a,tower[1]+b);
const lowerTower = prism(rect(-17.10,-2.61,-13.51,3.28),base,z(13.71));
const towerWall = rect(-17.03,-1.40,-13.83,2.08);
const belfry = prism(towerWall,z(13.38),z(19.25));
const shoulder = loft(rect(-17.10,-2.61,-13.51,3.28),13.56,
  rect(-17.08,-2.53,-13.56,3.20),13.77);
const cornice = loft(towerWall,18.99,capRect(1.76,1.91),19.33);
const spireFoot = capRect(1.75,1.90);
const spireKnee = capRect(1.00,1.03);
const spireFootNap = 19.32;
const spireKneeNap = 20.45;
const spireTipNap = 25.80;
const spireFlare = loft(spireFoot,spireFootNap,spireKnee,spireKneeNap);
const spire = hull([...ring3(spireKnee,z(spireKneeNap-.03)),[...tower,z(spireTipNap)]]);

const front = [-1,0], rear = [1,0], left = [0,1], right = [0,-1];
const southWall = (u) => -7.69 + (u+16.84)*.16/30.97;
const southBayPiers = [-11.36,-6.20,-1.16,3.95,9.08,13.07];
const sidePiers = [...southBayPiers.map(u=>pier([u,southWall(u)],right,1.13,.77,7.36,8.27)),
  ...[-5.28,-.17,4.98,10.05,14.74].map(u=>pier([u,8.52],left,.98,.46,7.31,8.22)),
  pier([-16.75,-7.34],front,.96,.29,7.16,8.05),
  pier([-16.75,8.05],front,.96,.29,7.47,8.47),
];
const facadePiers = [
  pier([-17.04,-2.18],front,.96,.25,12.41,13.35),
  pier([-17.04,2.83],front,.96,.25,12.48,13.43),
];

function archedNiche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half = w/2;
  const section = (d,drop) => [[-half,sill],[half,sill],...Array.from({length:15},(_,i) => {
    const a = i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h]) => [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.40*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const section = (d,r) => circle([0,height],r,24).map(([t,h]) =>
    [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.26,radius+.37),...section(0,radius),...section(-depth,radius-1.42*depth)]);
}

const windows = [
  archedNiche([-17.10,.34],front,2.37,1.14,4.91,.56,1.12),
  archedNiche([-17.10,.34],front,2.05,7.12,11.44,.55,1.03),
  archedNiche([-16.84,-5.27],front,1.75,4.01,8.37,.43,.87),
  archedNiche([-16.84,5.73],front,1.75,4.01,8.65,.43,.87),
  archedNiche([-16.84,5.73],front,1.05,1.46,2.77,.28,.23),
  archedNiche([17.48,-1.23],rear,1.32,1.03,3.02,.37,.45),
  archedNiche([-13.63,-10.20],right,.97,2.03,3.51,.27,.25),
];
for (const [site,normal] of [
  [[-17.03,.34],front], [[-13.83,.34],rear], [[tower[0],2.08],left], [[tower[0],-1.40],right],
]) {
  windows.push(archedNiche(site,normal,1.33,15.36,17.70,.47,.66));
  windows.push(roundNiche(site,normal,18.29,.53,.27));
}
for (const u of [-8.80,-3.69,1.40,6.51,11.02]) {
  windows.push(archedNiche([u,southWall(u)],right,1.86,3.20,7.11,.47,.93));
}
for (const u of [-2.81,2.39,7.48,12.37]) {
  windows.push(archedNiche([u,8.52],left,1.86,3.20,7.15,.47,.93));
}

const church = union([nave,sacristy,higherRearAnnex,rearStep,lowerPorch,porchRoof,
  lowerTower,belfry,shoulder,cornice,spireFlare,spire,...sidePiers,...facadePiers])
  .subtract(union(windows)).simplify(.004);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0476100000003265";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Onze Lieve Vrouw Visitatiekerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,-1],[-20,6],[-14,-11],[-7,-11],[0,-11],[7,-11],[15,-11],[19,-5],[19,4],[12,10],[4,10]],
    replacesBuildings: [bag],
    description: "Driebeukige kerk met ingebouwde vierkante geveltoren, ingesnoerde naaldspits en recht gesloten koor.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,towerTipNapM:spireTipNap,
      towerCentreLocalMetres:tower,publishedTowerHeightM:26},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.rkkerktzand.nl/algemeen/",
      "https://www.schagen.nl/erfgoedlijst",
      "https://kerkfotografie.nl/onze-lieve-vrouw-visitatie-het-zand/",
      "https://commons.wikimedia.org/wiki/Category:R.K._Kerk_OLV_Visitatie_('t_Zand)",
    ],
  },
});
