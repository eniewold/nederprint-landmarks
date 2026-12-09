import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  box, downFaces, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'regenboogkerk-honselersdijk';
const origin = [75522.50,447415.70];
const angle = 118.73 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .86;
const base = -.29;
const z = nap => nap - groundNap;

function throughProfile(from, to, silhouette) {
  return union(silhouette.slice(1).map(([right,high], i) => {
    const [left,low] = silhouette[i];
    return hull([from,to].flatMap(x => [
      [x,left,base],[x,right,base],[x,left,z(low)],[x,right,z(high)],
    ]));
  }));
}
function roofMass(plan, eave, ridge) {
  return hull([...ring3(plan,base),...ring3(plan,z(eave)),...ridge]);
}
const nave = throughProfile(-15.53,7.18,[[-6.02,6.81],[-.37,13.16],[5.75,6.50]]);
const southWestWing = roofMass(rect(-7.23,-.83,4.27,12.19),6.70,[
  [-1.17,-.28,z(13.13)],[-1.17,6.25,z(13.11)],
]);
const northEastWing = roofMass(rect(-7.22,-12.28,4.63,.02),6.61,[
  [-1.10,-6.80,z(13.06)],[-1.10,-.31,z(13.14)],
]);
const roofCap = hull([
  ...ring3(rect(-2.39,-1.69,.13,.96),z(11.62)),
  ...ring3(rect(-2.36,-1.66,.08,.91),z(13.55)),
  [-1.23,-.41,z(15.34)],
]);

// De voorbouw bestaat uit een lage kap met een gemetselde fronton in het midden.
const lobby = roofMass(rect(-18.31,-5.17,-15.27,4.83),3.89,[
  [-15.35,-2.25,z(5.89)],[-15.35,1.77,z(5.93)],
]);
const lobbyGable = throughProfile(-18.34,-15.25,[[-2.08,4.36],[-.28,6.07],[1.54,4.43]]);
const porchCrown = roofMass(rect(-18.42,-.75,-17.98,.12),5.87,[
  [-18.22,-.33,z(6.26)],
]);
const gableCrown = roofMass(rect(-15.65,-.88,-14.96,.14),12.54,[
  [-15.53,-.37,z(13.68)],[-15.02,-.37,z(13.68)],
]);

// Het achterste ontmoetingscentrum staat onder hetzelfde BAG-pand als de kerk.
const rearHall = roofMass(rect(7.02,-6.76,12.04,6.59),5.68,[
  [7.03,-.39,z(8.67)],[7.94,-.39,z(8.61)],
]);
const sideHall = roofMass(rect(4.44,-8.99,6.88,-6.18),3.58,[
  [4.51,-6.51,z(4.80)],[6.79,-6.51,z(4.71)],
]);
const rearLink = prism([[6.42,5.08],[12.95,5.08],[12.95,4.21],[15.77,4.21],
  [15.77,5.10],[35.82,5.10],[35.82,16.0],[34.90,16.0],[34.65,26.92],
  [18.46,26.92],[18.46,23.34],[16.03,23.34],[16.03,22.09],[6.42,22.09]],base,z(4.57));
const rearMiddle = hull([
  ...ring3([[17.75,22.32],[20.56,22.75],[21.73,14.68],[35.79,15.68],
    [35.73,26.92],[20.62,26.92],[18.47,23.90]],base),
  [17.75,22.32,z(5.74)],[20.56,22.75,z(5.77)],[21.73,14.68,z(5.97)],
  [35.79,15.68,z(6.05)],[35.73,26.92,z(5.82)],[20.62,26.92,z(5.68)],[18.47,23.90,z(5.72)],
]);
const rearUpper = hull([
  ...ring3(rect(35.75,15.92,43.13,26.92),base),
  [35.75,15.92,z(6.67)],[43.13,15.92,z(6.56)],
  [43.13,26.92,z(6.56)],[35.75,26.92,z(6.67)],
]);

// De buitenopening timmert de bovenzijde van de nis schuin op voor 1:1000.
function archNiche([x,y],[nx,ny],width,sill,spring,peak,depth) {
  function ring(fromWall,rise) {
    const top = Array.from({length:7},(_,i) => {
      const t=i*Math.PI/6;
      return [width/2*Math.cos(t),spring+(peak-spring)*Math.sin(t)+rise];
    });
    return [[-width/2,sill],[width/2,sill],...top]
      .map(([u,h])=>[x+nx*fromWall-ny*u,y+ny*fromWall+nx*u,z(h)]);
  }
  return hull([...ring(-depth,0),...ring(.37,depth+.53)]);
}
const cuts = [
  archNiche([-18.34,-.29],[-1,0],2.20,.91,3.54,4.62,.45),
  archNiche([-15.53,-.37],[-1,0],1.22,7.00,10.05,10.96,.39),
  archNiche([-15.53,-1.72],[-1,0],.89,7.07,9.42,10.12,.34),
  archNiche([-15.53,.98],[-1,0],.89,7.06,9.42,10.12,.34),
  archNiche([-15.53,-2.91],[-1,0],1.01,6.83,8.35,8.91,.37),
  archNiche([-15.53,2.14],[-1,0],1.01,6.85,8.34,8.91,.37),
  archNiche([3.95,12.19],[0,1],1.10,2.02,4.47,5.53,.34),
  archNiche([12.03,2.92],[1,0],1.43,1.06,3.80,4.58,.41),
];
for (const y of [-4.18,-3.22,-2.25,1.71,2.68,3.65]) {
  cuts.push(archNiche([-18.31,y],[-1,0],.67,1.06,2.51,3.06,.27));
}
for (const y of [-10.49,-7.55,7.25,10.22]) {
  const x = y<0?-7.22:-7.23;
  cuts.push(archNiche([x,y],[-1,0],1.28,1.92,5.20,6.07,.38));
}
for (const x of [-4.96,-1.32,2.24]) {
  cuts.push(archNiche([x,-12.28],[0,-1],1.49,1.88,4.97,5.99,.39),
    archNiche([x,12.19],[0,1],1.52,1.88,4.97,5.96,.39));
}
for (const x of [-12.96,-9.54]) {
  cuts.push(archNiche([x,-6.01],[0,-1],1.34,1.78,4.83,5.80,.37),
    archNiche([x,5.75],[0,1],1.33,1.78,4.82,5.75,.39));
}
const church = union([
  nave,southWestWing,northEastWing,roofCap,lobby,lobbyGable,porchCrown,gableCrown,
  rearHall,sideHall,rearLink,rearMiddle,rearUpper,
]).subtract(union(cuts)).simplify(.00012);

// De houten klokkenstoel is een los onderdeel op het kerkplein. De brugjes
// tussen de staanders hebben een schuine onderkant zodat de openingen printen.
const stoolCentre = [-23.38,-7.30];
const [bx,by] = stoolCentre;
const half = 1.53;
const inner = .59;
const stoolBase = box(bx-1.72,by-1.72,base,bx+1.72,by+1.72,z(1.48));
const posts = [];
for (const ix of [-1,1]) {
  for (const iy of [-1,1]) {
    const [x0,x1] = ix<0?[bx-half,bx-inner]:[bx+inner,bx+half];
    const [y0,y1] = iy<0?[by-half,by-inner]:[by+inner,by+half];
    posts.push(box(x0,y0,z(1.39),x1,y1,z(12.16)));
  }
}
function rakedBeam(cross, acrossX, bottom, top) {
  function at(axis, distance, height) {
    return acrossX ? [bx+axis,by+distance,z(height)] : [bx+distance,by+axis,z(height)];
  }
  return union([-1,1].map(side=>hull([cross-.42,cross+.42].flatMap(dist=>[
    at(side*(half-.10),dist,bottom),
    at(side*(inner+.02),dist,bottom),
    at(-side*.05,dist,bottom+inner+.15),
    at(-side*.05,dist,top),
    at(side*(half-.10),dist,top),
  ]))));
}
const bell = union([-1,1].map(side=>hull([
  [bx-.63,by+side*.69,z(9.20)],[bx+.63,by+side*.69,z(9.20)],
  [bx-.63,by+side*.92,z(9.20)],[bx+.63,by+side*.92,z(9.20)],
  [bx-.68,by-side*.04,z(10.09)],[bx+.68,by-side*.04,z(10.09)],
  [bx-.43,by-side*.04,z(11.19)],[bx+.43,by-side*.04,z(11.19)],
])));
const stool = union([
  stoolBase,...posts,
  ...[-1.03,1.03].flatMap(cross=>[
    rakedBeam(cross,true,8.28,9.49),rakedBeam(cross,false,8.28,9.49),
    rakedBeam(cross,true,10.04,11.23),rakedBeam(cross,false,10.04,11.23),
  ]),
  bell,
]).simplify(.00012);
for (const [label,solid] of [['kerk',church],['klokkenstoel',stool]]) {
  const unsupported=downFaces(solid,base).filter(face=>face.area>.01);
  if(solid.status()!=='NoError'||solid.decompose().length!==1||unsupported.length) {
    throw new Error(JSON.stringify({
      label,status:solid.status(),genus:solid.genus(),
      parts:solid.decompose().map(part=>part.boundingBox()),unsupported,
    }));
  }
}

await writeLandmark({
  slug,base,nodes:[['building:kerk',church],['building:klokkenstoel',stool]],
  catalog:{
    name:'Regenboogkerk (Honselersdijk)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.50,2.05],[-8.26,-13.55],[-8.47,13.17],
      [8.14,-8.22],[16.60,3.55],[30.40,27.85]],
    replacesBuildings:['NL.IMBAG.Pand.1783100000042653'],
    description:'Rehobothkerk uit 1923 met voorportaal, kruisende kappen en vrijstaande houten klokkenstoel.',
    realWorld:{
      address:'Endeldijk 5, Honselersdijk', groundNapM:groundNap, churchRoofNapM:13.16,
      crossingCapNapM:15.34, bellFrameNapM:12.16,
    },
    sources:[
      'https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=125',
      'https://gereformeerdekerken.info/2023/04/11/kerk-te-honselersdijk-honderd-jaar/',
      'https://www.hemelsblauw.org/zaalverhuur/kerkzaal-Regenboogkerk',
      'https://www.openstreetmap.org/way/529801725',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000042653',
      'https://www.ahn.nl/dataroom',
    ],
  },
});

// Eén onderplaat voor los printen van gebouw en klokkenstoel, alleen in deze STL.
const platePlan = [[-26.2,-13.7],[13.2,-13.7],[44.5,4.0],[44.5,28.3],
  [17.8,28.3],[-9.0,13.53],[-26.2,6.4]];
const plate = prism(platePlan,base-1.45,base+.14);
const combined = union([plate,church,stool]).translate([0,0,-base+1.45]);
if(combined.status()!=='NoError'||combined.decompose().length!==1) {
  throw new Error('De grondplaat sluit niet aan op kerk en klokkenstoel');
}
const outDir = path.join(path.resolve(flag('--out',path.join(import.meta.dirname,'../models'))),slug);
const plateFile = slug + '-grondplaat-1-' + scale + '.stl';
const {buffer}=toStl(combined,'NederPrint Regenboogkerk met grondplaat');
await writeFile(path.join(outDir,plateFile),buffer);
const catalogFile=path.join(outDir,slug+'.json');
const catalog=JSON.parse(await readFile(catalogFile,'utf8'));
catalog.printFiles.push(plateFile);
await writeFile(catalogFile,JSON.stringify(catalog,null,2));

