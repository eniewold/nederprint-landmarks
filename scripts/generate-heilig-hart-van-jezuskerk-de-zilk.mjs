import path from 'node:path';
import { readFile,writeFile } from 'node:fs/promises';
import { downFaces, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilig-hart-van-jezuskerk-de-zilk';
const origin = [97818,479427];
const angle = 64.35 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .52;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(33)));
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
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const spireNap = 42.24;
const navePlanes = [[.001,-.986,19.942],[.001,1.0,18.564]];
// De langskap ligt over het schip en de beide zijbeuken.
const nave = fromPlanes([[-21.74,-5.43],[-19.32,-5.46],[-19.28,-7.72],[-19.24,-9.43],
  [-11.79,-9.48],[-11.77,-9.93],[-6.31,-10.04],[-6.29,-9.48],[-3.70,-9.47],
  [.52,-9.48],[6.71,-9.50],[8.65,-9.50],[11.74,-4.24],[11.70,6.70],
  [10.33,9.82],[5.01,10.64],[4.95,11.50],[-.77,11.42],[-.76,12.12],
  [-3.61,12.11],[-3.63,10.94],[-11.89,10.97],[-11.89,12.65],
  [-15.08,12.64],[-15.17,6.47],[-21.74,6.63]],navePlanes);
const westGable = fromPlanes(rect(-22.12,-4.82,-21.50,6.83),[
  [.001,-1.035,20.129],[.001,1.04,18.806],
]);
const choir = fromPlanes([[6.69,-4.96],[10.78,-4.52],[13.17,-3.69],
  [15.58,-1.56],[15.58,2.52],[14.13,4.31],[12.10,5.55],[10.13,6.60],[6.72,7.36]],
  [...navePlanes,[-.955,.019,29.122],[-.676,.673,25.794],[-.679,-.693,26.862]]);
const westPortal = fromPlanes([[-24.37,-2.74],[-25.17,-1.32],[-25.48,.16],[-25.48,1.25],
  [-24.81,3.66],[-24.37,4.19],[-24.40,5.77],[-23.20,7.00],[-21.55,7],
  [-21.55,-5.43],[-23.22,-5.43],[-24.41,-4.23]],
  [[.36,-.004,14.401],[.007,-1.161,14.595],[.381,1.026,20.531]]);
const portalNorth = fromPlanes([[-24.40,4.14],[-24.40,5.76],[-23.19,7.01],[-21.35,7.01],
  [-21.36,3.49],[-23.70,4.26]],
  [[.389,1.045,12.185],[1.086,-.493,35.410],[-.015,-1.161,14.14]]);
const portalSouth = fromPlanes([[-24.42,-4.22],[-23.24,-5.43],[-21.51,-5.43],[-21.56,-2.94],
  [-23.63,-3.49],[-24.39,-3.44]],
  [[.381,1.026,20.531],[.479,-.888,16.159],[1.08,-.42,30.74]]);
const westStairs = prism(rect(-26.01,-1.32,-24.69,2.98),base,z(.83));

const stairTurret = fromPlanes([[-21.25,-5.40],[-21.24,-6.02],[-20.93,-6.05],[-20.89,-6.96],
  [-20.17,-7.74],[-19.24,-7.75],[-19.24,-9.43],[-16.59,-9.40],[-16.24,-7.61],[-14.28,-5.47]],
  [[1.50,.867,46.29],[-1.619,.767,-15.636],[.988,.042,25.518],[.061,.978,16.402]]);
const turretPorch = fromPlanes([[-18.15,-9.31],[-18.11,-11.46],[-16.62,-11.48],
  [-16.59,-9.31]],[[.011,.888,13.07]]);
const southPorch = fromPlanes([[-15.64,-9.31],[-15.63,-10.49],[-14.49,-11.58],[-12.91,-11.58],
  [-11.77,-10.43],[-11.77,-9.35]],[[.579,.615,21.654],[-.608,.584,4.966],[-.018,.90,18.13]]);
const northBay = fromPlanes(rect(-15.27,10.62,-11.89,12.65),[[.058,-.762,17.646]]);
const middleBay = fromPlanes([[-3.62,10.71],[-.76,10.71],[-.76,11.40],[4.99,11.48],
  [4.94,12.28],[1.24,11.72],[-.77,11.70],[-.76,12.12],[-3.6,12.11]], [[-.013,-.055,4.102]]);
const southMiddleBay = fromPlanes(rect(-3.69,-10.70,-.84,-9.32),[[.007,.079,4.283]]);

// Het koor wordt omringd door lagere kapellen, sacristie en platte nevenruimten.
const northAisle = fromPlanes([[4.92,10.10],[4.92,13.28],[12.92,13.19],[14.79,11.30],
  [14.80,9.75],[17.31,7.12],[15.35,2.80],[13.91,3.87],[10.81,5.60],[7.0,6.19]],
  [[.001,-.986,19.942],[-1.081,.207,20.681],[-.806,-.809,27.802]]);
const northRooms = fromPlanes([[13.61,6.68],[16.16,4.56],[17.78,4.36],[18.68,4.59],
  [18.72,6.66],[17.91,6.63],[17.94,10.06],[14.72,10.16],[14.67,7.68]],
  [[-.020,.002,3.447]]);
const northLink = fromPlanes([[11.33,6.83],[14.17,6.22],[16.19,4.58],[16.06,7.75],
  [14.57,7.83],[13.38,7.48],[11.40,7.67]], [[-.27,.005,8.609]]);
const eastSacristy = fromPlanes([[14.63,-2.60],[17.28,-2.38],[17.54,-1.92],[17.31,-1.77],
  [17.31,3.13],[17.60,3.27],[17.20,4.34],[16.04,4.61],[14.65,3.29]],
  [[-.629,.020,17.795]]);
const southAisle = fromPlanes([[5.70,-9.50],[7.1,-9.50],[8.69,-10.55],[11.56,-10.46],
  [11.48,-6.10],[13.2,-6.24],[13.19,-5.81],[17.14,-2.32],
  [14.87,-1.94],[12.62,-2.94],[8.21,-4.24],[6.34,-5.24]],
  [[-.072,.035,8.681],[-.629,.020,17.795]]);
const southeastPorch = fromPlanes([[7.04,-9.43],[8.78,-9.94],[11.56,-10.34],
  [13.55,-10.46],[13.6,-12.43],[10.37,-12.42],[10.37,-12.83],[7.39,-12.46]],
  [[-.006,1.105,19.118],[-1.163,.016,21.082],[1.082,.117,-.693]]);
const southeastRoom = fromPlanes([[5.66,-9.27],[10.41,-9.48],[10.41,-16.20],[5.66,-16.23]],
  [[.021,.004,4.444]]);

// De vierkante klokkentoren staat links van het ingangsportaal.
const towerX = -18.85;
const towerY = 9.79;
const tower = loft([
  [base+groundNap,[[-21.99,6.40],[-15.07,6.35],[-15.08,13.16],[-21.95,13.19]]],
  [12.42,rect(-21.95,6.36,-15.15,13.15)],
  [13.17,rect(-21.79,6.55,-15.23,13.07)],
  [18.55,rect(-21.78,6.56,-15.24,13.061)],
  [18.98,rect(-21.63,6.72,-15.42,12.90)],
  [28.85,rect(-21.63,6.72,-15.42,12.90)],
]);
const cornice = loft([[28.22,rect(-21.59,6.75,-15.48,12.88)],
  [28.84,rect(-22.00,6.35,-15.08,13.22)],[29.21,rect(-22.00,6.35,-15.08,13.22)],
  [29.46,rect(-21.83,6.48,-15.21,13.09)]]);
function square(radius) {
  return rect(towerX-radius,towerY-radius,towerX+radius,towerY+radius);
}
const spire = loft([[29.22,square(2.84)],[30.13,square(2.35)],
  [31.40,square(1.78)],[37.92,square(.80)],[40.73,square(.34)],[spireNap,[[towerX,towerY]]]]);
const choirNeedle = loft([[17.14,rect(9.30,-.20,10.84,1.34)],[19.37,rect(9.30,-.20,10.84,1.34)],
  [19.93,rect(9.21,-.29,10.93,1.43)],[20.82,rect(9.41,-.09,10.73,1.23)],
  [23.38,[[10.07,.57]]]]);

function pilaster([x,y],[nx,ny],width,depth,top) {
  const face = (along,reach) => [x+nx*reach-ny*along,y+ny*reach+nx*along];
  return prism([face(-width/2,-.37),face(width/2,-.37),face(width/2,depth),
    face(-width/2,depth)],base,z(top));
}
const pilasters = [
  pilaster([-5.34,-9.53],[0,-1],.72,.58,8.68),
  pilaster([.81,-9.53],[0,-1],.69,.61,8.70),
  pilaster([-5.35,10.96],[0,1],.73,.54,8.81),
  pilaster([.82,11.42],[0,1],.71,.20,8.93),
];

const cuts = [
  opening([-22.12,1.12],[-1,0],4.35,8.02,12.40,14.13,.53),
  roman([-25.21,-.31],[-1,0],1.53,.81,4.14,.42,.45),
  roman([-25.20,1.98],[-1,0],1.52,.81,4.14,.42,.43),
  opening([-21.97,9.71],[-1,0],1.73,.88,4.04,5.10,.54),
  opening([-23.35,5.92],[-1,0],1.06,3.14,5.47,6.20,.42),
  opening([-23.36,-4.36],[-1,0],1.09,3.14,5.37,6.07,.43),
  opening([-13.76,-11.57],[0,-1],1.04,.80,3.87,4.88,.45),
  opening([15.58,.44],[1,0],1.60,9.16,13.55,15.10,.49),
  opening([14.51,-2.51],[.72,-.69],1.55,9.14,13.35,14.83,.48),
  opening([14.43,3.87],[.78,.626],1.57,9.13,13.45,14.87,.48),
  opening([17.32,.93],[1,0],1.14,2.79,5.05,5.90,.43),
  roman([10.40,-14.45],[1,0],1.19,.99,3.11,.07,.29),
  roman([18.70,5.61],[1,0],1.03,.82,2.55,.08,.23),
];
for (const x of [-10.65,-6.75,-2.20,3.91]) {
  cuts.push(opening([x,-9.49],[0,-1],1.93,3.36,6.44,7.58,.43));
  cuts.push(opening([x,x< -3.58?10.97:11.42],[0,1],1.90,3.46,6.55,7.66,.47));
}
for (const [p,n] of [
  [[-21.63,9.79],[-1,0]],[[-15.42,9.79],[1,0]],
  [[towerX,6.72],[0,-1]],[[towerX,12.90],[0,1]],
]) {
  cuts.push(opening(p,n,1.48,23.01,25.74,26.90,.59));
  cuts.push(opening(p,n,.99,15.45,18.12,18.70,.41));
}
const clocks = [];
for (const [p,n] of [
  [[-21.63,9.79],[-1,0]],[[-15.42,9.79],[1,0]],
  [[towerX,6.72],[0,-1]],[[towerX,12.90],[0,1]],
]) {
  const dial = Array.from({length:16},(_,i) => {
    const a=i*Math.PI/8;
    return [.91*Math.cos(a),21.28+.91*Math.sin(a)];
  });
  const rim = dial.map(([x,h]) => [.83*x,21.48+.83*(h-21.28)]);
  clocks.push(hull([...reliefProfile(p,n,dial,-.099),...reliefProfile(p,n,rim,.091)]));
}

const church = union([nave,westGable,choir,westPortal,portalNorth,portalSouth,westStairs,
  stairTurret,turretPorch,southPorch,northBay,middleBay,southMiddleBay,northAisle,northRooms,northLink,
  eastSacristy,southAisle,southeastPorch,southeastRoom,tower,cornice,spire,choirNeedle,
  ...pilasters,...clocks]).subtract(union(cuts)).simplify(.00012);

// De lange lage schuur is een los 3DBAG-bouwdeel met hetzelfde BAG-nummer.
const shed = fromPlanes([[29.72,-10.16],[18.26,-9.68],[18.21,-6.33],[17.66,-6.19],
  [18.16,-3.61],[21.43,-3.78],[21.38,-4.66],[29.97,-5.09]],
  [[-.03,-.508,.977],[.024,.54,7.518]]).simplify(.00012);
const nodes = [['building:kerk',church],['building:schuur',shed]];
for (const [name,solid] of nodes) {
  const unsupported = downFaces(solid,base);
  if (solid.status() !== 'NoError' || solid.decompose().length !== 1 || solid.genus() !== 0 || unsupported.length) {
    throw new Error(JSON.stringify({name,unsupported,genus:solid.genus(),
      parts:solid.decompose().map(part=>[part.volume(),part.boundingBox()])}));
  }
}
await writeLandmark({slug,base,nodes,catalog:{
  name:'Heilig Hart van Jezuskerk (De Zilk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-27,-5],[-27,-2.5],[-27,0],[-27,2.5],[-27,5],
    [-24,8],[-23.5,12],[-20,14.5],[-17.5,14.5],[-14,14.5],[-11.5,14],
    [-9,12.7],[-6.5,12.7],[-1,13.5],[1.5,13.2],[4,14.5],[6.5,14.5],
    [9,14.5],[11.5,14.5],[14,14.4],[16,12.5],[18,11.5],[19.5,8.5],[19.5,5],
    [-20.5,-11],[-17.5,-12.8],[-15,-13.1],[-12,-13],[-9,-11.5],[-6.5,-11.7],[-4,-12]],
  replacesBuildings:['NL.IMBAG.Pand.0576100000000472'],
  description:'Neogotische driebeukige kerk met asymmetrische portaalgevel, zijtoren en veelhoekig koor.',
  realWorld:{address:'Beeklaan 13, De Zilk',builtYearBAG:1920,construction:'1919–1920',
    towerYear:1928,architect:'Jos Margry',heritageStatus:'Gemeentelijk monument',
    bagFootprintM2:1005.5,groundNapM:groundNap,naveRidgeNapM:19.53,
    highestAHN5NapM:45.083,spireApexNapM:spireNap},
  sources:['https://willibrordusbollenstreek.nl/heilig-hart-van-jezus/',
    'https://api1.ibabs.eu/publicdownload.aspx?id=2425f1a1-7574-4ff8-9ff6-7158a19534c4&site=Noordwijk',
    'https://archimon.nl/zuidholland/dezilkhhart.html',
    'https://kerkfotografie.nl/heilig-hart-van-jezus-de-zilk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0576100000000472',
    'https://www.ahn.nl/ahn-viewer'],
}});

// De optionele plaat houdt kerk en schuur in hun onderlinge positie voor losse prints.
const plateBase = base - 1.10;
const plate = prism(rect(-27.56,-17.83,31.57,14.88),plateBase,base+.09);
const plateModel = union([plate,church,shed]);
if (plateModel.status() !== 'NoError' || plateModel.decompose().length !== 1 ||
    plateModel.genus() !== 0 || downFaces(plateModel,plateBase).length) {
  throw new Error('Controleer de verbinding tussen kerk, schuur en grondplaat');
}
const outDir = path.resolve(flag('--out',path.join(import.meta.dirname,'../models')),slug);
const plateName = slug+'-grondplaat-1-'+scale+'.stl';
await writeFile(path.join(outDir,plateName),
  toStl(plateModel.translate([0,0,-plateBase]),'NederPrint De Zilk met grondplaat').buffer);
const catalogPath = path.join(outDir,slug+'.json');
const catalog = JSON.parse(await readFile(catalogPath,'utf8'));
catalog.printFiles.push(plateName);
await writeFile(catalogPath,JSON.stringify(catalog,null,2));
