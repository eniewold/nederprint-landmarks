import { circle, downFaces, hull, prism, rect, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hersteld-hervormde-kerk-heesbeen";
const origin = [136523,415701];
const angle = 16.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.43;
const base = -.35;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(30)));
}

// De zaal heeft één lang zadeldak en een rechte oostelijke sluiting.
const naveRidge = 13.75;
const ridgeY = -.11;
const nave = roofed([
  [-11.23,-3.98],[12.64,-3.98],[12.64,-2.61],[13.07,-2.61],
  [13.25,.04],[13.02,4.27],[12.96,3.81],[-11.68,3.81],[-11.54,2.13],[-11.23,1.66],
], [[0,1.319,naveRidge-1.319*ridgeY],[0,-1.333,naveRidge+1.333*ridgeY]]);
const annexRoof = 6.56;
const annex = roofed([
  [12.49,-2.61],[13.98,-2.61],[13.98,.08],[16.15,.08],[16.35,4.60],[13.02,4.73],[12.62,3.67],
], [[-.018,-.012,annexRoof+.018*14.12]]);

// De middeleeuwse bakstenen toren leunt naar de kerk. De verschuiving
// varieert lineair over de schacht en blijft boven de schouder gelijk.
const towerFoot = [[-15.20,-2.68],[-10.19,-2.68],[-10.23,2.20],[-15.14,2.20]];
const towerCenter = [-12.69,-.24];
const shaftEave = 14.72;
function leaningPoint([x,y], height) {
  const t = Math.min(1, (height-base)/(z(shaftEave)-base));
  return [x+.53*t,y+.17*t,height];
}
function level(outline, height) {
  return outline.map((v) => leaningPoint(v,height));
}
const towerShaft = hull([...level(towerFoot,base),...level(towerFoot,z(shaftEave))]);
function bevelledTowerFoot(x,y,dir) {
  const section = (reach,h) => [-.48,.48].map((w) => [x-reach,y+dir*w,h]);
  return hull([...section(-.22,base),...section(.42,base),
    ...section(.32,z(4.72)),...section(-.24,z(6.03))]);
}
const towerButtresses = [bevelledTowerFoot(-15.13,1.70,1),bevelledTowerFoot(-15.18,-2.11,-1)];
const roofBase = rect(-15.34,-2.78,-10.07,2.31);
const flare = circle(towerCenter,1.63,8,Math.PI/8);
const spireFoot = circle(towerCenter,1.02,8,Math.PI/8);
const towerTip = 23.18;
const roofFlare = union([
  hull([...level(towerFoot,z(14.55)),...level(roofBase,z(14.80)),...level(flare,z(15.67))]),
  hull([...level(flare,z(15.62)),...level(spireFoot,z(16.81))]),
]);
const spire = hull([...level(spireFoot,z(16.76)),leaningPoint(towerCenter,z(towerTip))]);

// Een klein uurwerkhuisje steekt aan de noordkant uit de gerende dakvoet.
const clockX = -12.16;
const clockY = 2.26;
const clock = roofed(rect(clockX-.63,1.10,clockX+.63,clockY),[
  [1.01,0,16.33-1.01*clockX],[-1.01,0,16.33+1.01*clockX],
],z(14.50));

function recess([x,y],[nx,ny],width,sill,apex,depth,crown,tower = false) {
  const transform = tower ? leaningPoint : ([u,v],height) => [u,v,height];
  const radius = width/2;
  const rim = (d,drop) => {
    const arch = Array.from({length:11},(_,i) => {
      const a = i*Math.PI/10;
      return [radius*Math.cos(a),apex-crown*(1-Math.sin(a))-drop];
    });
    return [[-radius,sill],[radius,sill],...arch].map(([w,h]) =>
      transform([x+nx*d-ny*w,y+ny*d+nx*w],z(h)));
  };
  return hull([...rim(.18,-.21),...rim(0,0),...rim(-depth,1.22*depth)]);
}
function clockFace() {
  const rim = (d,r) => circle([clockX,15.41],r,20).map(([x,h]) => [x,clockY+d,z(h)]);
  return hull([...rim(.13,.50),...rim(0,.37),...rim(-.16,.17)]);
}

// Rondboogvensters op beide lange gevels, twee hoge koorvensters en de
// dichtgemetselde westdeur met een ondiepe trachieten lijst.
const openings = [
  recess([-10.52,3.81],[0,1],1.22,3.54,5.79,.37,.45),
  recess([2.71,3.81],[0,1],1.40,3.56,6.11,.34,.51),
  recess([13.15,-1.52],[1,0],.99,6.62,8.07,.27,.39),
  recess([13.13,1.53],[1,0],.99,6.62,8.19,.28,.39),
  recess([15.58,4.63],[0,1],1.43,4.39,5.85,.29,.12),
  recess([16.26,3.24],[1,0],1.43,4.19,5.82,.31,.14),
  recess([13.98,-1.35],[1,0],1.16,4.08,5.68,.29,.12),
  recess([-15.18,-.18],[-1,0],1.76,3.60,6.34,.25,.61,true),
  recess([-15.17,-.18],[-1,0],.54,8.15,9.20,.23,.26,true),
  recess([-12.72,2.20],[0,1],1.20,11.50,13.51,.45,.60,true),
  recess([-12.68,-2.68],[0,-1],1.26,11.37,13.28,.45,.59,true),
  clockFace(),
];
for (const x of [-7.88,-3.58,.74,5.08,9.42]) {
  openings.push(recess([x,-3.98],[0,-1],1.24,5.03,7.77,.33,.51));
  openings.push(recess([x,3.81],[0,1],1.21,5.00,7.69,.34,.50));
}
const church = union([nave,annex,towerShaft,...towerButtresses,roofFlare,spire,clock])
  .subtract(union(openings)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0797100000001295";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Hersteld Hervormde kerk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16,-3],[-13,-7],[-8,-5],[-3,-5],[4,-5],[10,-5],[14,-3],[9,6],[1,6],[-8,6]],
    replacesBuildings: [bag],
    description: "Dorpskerk aan de Grotestraat in Heesbeen, met een naar het schip hellende middeleeuwse westtoren, achtkantige spits, rondboogvensters en platte oostaanbouw. +X loopt langs de kerknok naar het oosten.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,annexRoofNapM:annexRoof,towerRoofTipNapM:towerTip},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/22118",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_hervormde_kerk,_Heesbeen",
      "https://breda-en-omgeving.nl/fotos-oudheusden-heesbeen-doeveren.htm",
      "https://heusden.nieuws.nl/historisch-heusden/historisch-heusden-de-hersteld-hervormde-kerk-van-heesbeen",
    ],
  },
});
