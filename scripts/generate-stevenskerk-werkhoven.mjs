import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'stevenskerk-werkhoven';
const origin = [145258, 448458];
const angle = 14.51 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.02;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.7*half,shoulder + .65*(apex-shoulder)],[0,apex],
    [-.7*half,shoulder + .65*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.3?depth+.37:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.22)]);
}

function rectangularRecess(point,normal,width,bottom,top,depth) {
  const profile = roof => [[-width/2,bottom],[width/2,bottom],[width/2,roof],[-width/2,roof]];
  return hull([...reliefProfile(point,normal,profile(top-depth-.10),-depth),
    ...reliefProfile(point,normal,profile(top+.20),.22)]);
}

function lintel(point,normal,width,nap,reach) {
  const inset = [[-width/2,nap-.32],[width/2,nap-.32],[width/2,nap],[-width/2,nap]];
  const edge = [[-width/2,nap-.065],[width/2,nap-.065],[width/2,nap-.02],[-width/2,nap-.02]];
  return hull([...reliefProfile(point,normal,inset,-.16),...reliefProfile(point,normal,edge,reach)]);
}

// Het kerkschip heeft een steiler dakvlak aan beide lage dakranden.
const navePlanes = [[-.005,.636,20.983],[.005,-.652,13.231],[-.014,1.66,30.77],[.012,-1.80,10.82]];
const nave = fromPlanes([[-11.36,-11.23],[8.42,-11.26],[8.445,-.28],[-11.23,-.28]],navePlanes);
const endGable = fromPlanes(rect(8.15,-11.21,8.62,-.30),
  [[-.005,.636,21.13],[.005,-.652,13.40],[-.014,1.66,30.88],[.012,-1.80,10.99]]);
const frontPorch = fromPlanes(rect(-2.908,-13.665,.012,-11.06),[[.012,.014,8.176]]);
const porchCornice = lintel([-1.45,-13.65],[0,-1],2.70,8.12,.09);
const consistory = fromPlanes([[8.36,-8.60],[15.86,-8.6],[15.88,-3.025],[8.36,-3.025]],
  [[.004,-.982,6.188],[-.016,.980,18.148]]);

// Stevenshoek en de lage verbinding liggen binnen hetzelfde BAG-pand.
const connector = fromPlanes(rect(8.30,-3.24,11.23,4.14),[[.002,.005,8.024]]);
const stevenshoek = fromPlanes([[-4.47,3.75],[8.46,3.832],[16.42,3.87],
  [15.58,11.835],[-4.47,9.95]], [[.001,-.010,12.248],[.158,-1.669,26.158],[-.011,1.693,2.838]]);

// Tufstenen torenschacht met lichte verjonging boven de gevelbanden.
const shaft = rect(-17.415,-9.455,-11.22,-2.115);
const lowerShaft = rect(-17.41,-9.455,-11.24,-2.12);
const upperShaft = rect(-17.31,-9.37,-11.30,-2.24);
const tower = loft([[groundNap+base,shaft],[9.70,lowerShaft],[10.03,upperShaft],
  [14.00,upperShaft],[14.28,rect(-17.36,-9.42,-11.25,-2.19)],
  [14.54,rect(-17.30,-9.36,-11.31,-2.24)],[22.24,upperShaft],
  [22.52,rect(-17.51,-9.59,-11.07,-2.01)]]);

// De vier brede dakvoeten lopen over in de octogonale naald.
const spireFoot = rect(-17.49,-9.56,-11.10,-2.04);
const waist = [[-16.45,-7.41],[-15.17,-8.83],[-12.98,-8.86],[-11.86,-7.38],
  [-11.86,-5.24],[-13.09,-3.70],[-15.30,-3.71],[-16.45,-5.17]];
const apexXY = [-14.18,-6.28];
const upperSpire = scale => waist.map(([x,y]) =>
  [apexXY[0] + scale*(x-apexXY[0]),apexXY[1] + scale*(y-apexXY[1])]);
const spire = loft([[22.20,rect(-17.295,-9.35,-11.32,-2.26)],[22.53,spireFoot],[25.46,waist],[30.70,upperSpire(.52)],
  [34.85,upperSpire(.13)],[36.56,[apexXY]]]);

const front = {point:[-17.33,-5.80],normal:[-1,0]};
const back = {point:[-11.31,-5.80],normal:[1,0]};
const south = {point:[-14.30,-9.37],normal:[0,-1]};
const north = {point:[-14.30,-2.24],normal:[0,1]};
const cuts = [
  opening([-17.415,-5.80],[-1,0],1.53,5.04,7.23,8.03,.47),
  opening([-14.49,-9.37],[0,-1],.54,10.88,12.37,12.63,.29),
  opening([-17.31,-5.80],[-1,0],.46,10.58,12.48,12.68,.27),
  opening([-1.45,-13.665],[0,-1],1.93,5.11,7.46,7.62,.39),
];
for (const {point,normal} of [front,back,south,north]) {
  const [x,y]=point;
  const [nx,ny]=normal;
  for (const shift of [-.61,.61]) {
    const offset = [x - ny*shift,y + nx*shift];
    cuts.push(opening(offset,normal,1.03,18.23,19.94,20.49,.38));
  }
}
for (const [x,sill] of [[-8.09,7.38],[-1.45,7.93],[5.01,7.34]]) {
  cuts.push(opening([x,-11.247],[0,-1],1.80,sill,10.01,10.92,.40));
}
for (const x of [-7.93,-1.11,5.22]) {
  cuts.push(opening([x,-.28],[0,1],1.54,7.11,9.86,10.61,.42));
}
cuts.push(opening([15.864,-5.78],[1,0],1.42,6.00,8.10,8.72,.38));
cuts.push(rectangularRecess([-4.47,5.36],[-1,0],2.62,5.80,7.56,.24));
cuts.push(rectangularRecess([-4.47,6.88],[-1,0],1.14,9.43,10.94,.26));
cuts.push(rectangularRecess([-2.63,3.763],[0,-1],3.05,5.80,7.56,.27));
cuts.push(rectangularRecess([16.03,7.57],[1,.105],2.30,5.72,7.82,.33));

// Ondiepe lisenen en een compacte wijzerplaat blijven aan de wand gehecht.
const details = [porchCornice];
for (const {point,normal} of [front,south,north]) {
  const [x,y]=point;
  const [nx,ny]=normal;
  for (const shift of [-2.27,2.27]) {
    const p=[x - ny*shift,y + nx*shift];
    const inside=[[-.13,14.48],[.13,14.48],[.13,20.82],[-.13,20.82]];
    const outside=[[-.11,14.70],[.11,14.70],[.11,20.73],[-.11,20.73]];
    details.push(hull([...reliefProfile(p,normal,inside,-.12),...reliefProfile(p,normal,outside,.055)]));
  }
}
const clockPoint = [-14.30,-9.35];
const clockOutline=[[-.77,21.18],[.77,21.18],[.77,22.17],[-.77,22.17]];
const clockRaised=[[-.72,21.64],[.72,21.64],[.72,22.09],[-.72,22.09]];
details.push(hull([...reliefProfile(clockPoint,[0,-1],clockOutline,-.16),
  ...reliefProfile(clockPoint,[0,-1],clockRaised,.17)]));

const church = union([nave,endGable,frontPorch,consistory,connector,stevenshoek,tower,spire,...details])
  .subtract(union(cuts)).simplify(.00007);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Stevenskerk (Werkhoven)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-19.8,-10],[-19.8,-7],[-19.8,-4],[-19.8,-1],[-17,-12],
    [-13.7,-13.5],[-10,-14],[-7,-14],[-4,-15.5],[1,-15.5],[4,-14],
    [7,-14],[10.5,-12],[14,-11],[17,-10.4],[18.5,-7],[18.5,-4],[17.5,0]],
  replacesBuildings:['NL.IMBAG.Pand.0312100000003353'],
  description:'Romaanse tufstenen toren met ingesnoerde naaldspits, witgepleisterd schip, consistorie en aangebouwde Stevenshoek.',
  realWorld:{address:'Brink 5, Werkhoven', rijksmonument:11292,
    towerPeriod:'12e eeuw', stevenshoekYear:2018, groundNapM:groundNap,naveRidgeNapM:17.16,
    towerEavesNapM:22.52, towerRoofNapM:36.56, highestAHN5NapM:38.21},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/11292',
    'https://werkhoven.protestantsekerk.net/geschiedenis',
    'https://www.openmonumentendag.nl/monument/stevenskerk/',
    'https://www.bunnik.nl/fileadmin/bestanden/Projecten/Kerkenvisie/Programma_Kerken_naar_de_Toekomst_-_bijlagen.pdf#page=21',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0312100000003353',
    'https://www.ahn.nl/ahn-viewer'],
}});
