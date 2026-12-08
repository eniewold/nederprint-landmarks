import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pkn-ned-hervormd-ammerstol';
const origin = [115221,437766];
const angle = 10.04 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.61;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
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

function roundRecess([x,y],normal,width,level,depth) {
  const ring=Array.from({length:20},(_,i) => {
    const a=i*Math.PI/10;
    return [.5*width*Math.cos(a),level+.5*width*Math.sin(a)];
  });
  const shifted=ring.map(([w,h])=>[w,h+1.30*Math.max(0,h-level)]);
  return hull([...reliefProfile([x,y],normal,ring,-depth),
    ...reliefProfile([x,y],normal,shifted,.40)]);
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



const spireNap = 20.89;
const navePlanes = [[-.003,.993,10.676],[.001,-.985,10.311],[1.242,0,9.236]];
const nave = fromPlanes([[-3.40,-5.39],[19.42,-5.42],[19.42,4.96],[-3.38,4.98]],navePlanes);
const gable = fromPlanes(rect(19.28,-4.95,19.65,4.74),
  [[-.003,1.033,10.875],[.001,-1.005,10.511]]);

// De lage achterbouw bestaat uit een deel met zadeldak en een plat afgedekte zaal.
const rearHall = fromPlanes([[-11.26,-5.04],[-4.18,-5.04],[-4.18,-5.39],[-3.27,-5.39],
  [-3.28,4.93],[-3.98,4.94],[-3.98,4.55],[-11.25,4.55]],[[.003,.551,5.535],[-.010,-.544,5.280]]);
const rearExtension = fromPlanes(rect(-20.43,-5.04,-11.06,4.55),[[-.002,.001,5.847]]);

const towerX = 20.07;
const towerY = -.44;
const towerOutline = [[18.67,-2.14],[21.503,-2.184],[21.501,1.337],[18.58,1.282]];
const tower = prism(towerOutline,base,z(10.49));
const bellShaft = loft([[9.96,rect(18.72,-2.08,21.48,1.28)],
  [10.47,rect(18.55,-2.21,21.62,1.41)],[10.61,rect(18.58,-2.12,21.52,1.31)],
  [11.77,rect(18.58,-2.12,21.52,1.31)]]);
const frontTop = fromPlanes(rect(20.13,-2.14,21.53,1.33),
  [[0,1.15,13.43],[0,-1.16,12.41],[-.27,0,19.24]]);
const backTop = fromPlanes(rect(18.605,-2.14,20.13,1.33),[[0,1.07,13.17],[0,-1.10,12.22]]);
const northTop = fromPlanes(rect(18.55,-.52,21.51,1.36),[[1.27,0,-12.55],[-1.28,0,38.67]]);
const southTop = fromPlanes(rect(18.55,-2.13,21.51,-.36),[[1.22,0,-11.63],[-1.30,0,39.12]]);
function octagon(radius) {
  const corner = radius*(Math.sqrt(2)-1);
  return [[towerX-radius,towerY-corner],[towerX-corner,towerY-radius],
    [towerX+corner,towerY-radius],[towerX+radius,towerY-corner],
    [towerX+radius,towerY+corner],[towerX+corner,towerY+radius],
    [towerX-corner,towerY+radius],[towerX-radius,towerY+corner]];
}
const spire = loft([[10.30,octagon(1.47)],[12.72,octagon(1.38)],
  [14.10,octagon(1.04)],[19.55,octagon(.27)],[spireNap,[[20.05,-.36]]]]);

// De aanzetten van de steunberen zijn gemeten in BAG. De schuine koppen volgen de foto's.
function buttress([x,y],[nx,ny],w,projection,top) {
  const profile = (width,d) => [[-width/2,-.37],[width/2,-.37],[width/2,d],[-width/2,d]]
    .map(([along,reach]) => [x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,profile(w,projection)],
    [top-1.10,profile(w,projection)],[top-.52,profile(w*.93,projection*.62)],
    [top,profile(w*.86,.15)]]);
}

const piers = [];
for (const [y,side,line] of [[-5.39,-1,[-3.15,.42,4.21,8.02,11.70,15.35,19.19]],
    [4.99,1,[-3.10,.44,4.32,8.05,11.84,15.44,19.14]]]) {
  for (const [i,x] of line.entries()) {
    piers.push(buttress([x,y],[0,side],i===0||i===6?.63:.53,.72,i===0||i===6?5.03:4.71));
  }
}
for (const [x,y,nx,ny,w,d,h] of [
  [19.42,-5.17,1,0,.62,.69,4.93],[19.42,4.67,1,0,.63,.74,4.98],
  [21.37,-1.95,1,0,.67,.75,9.35],[21.37,1.09,1,0,.67,.70,9.41],
  [21.16,-2.17,0,-1,.58,.61,9.34],[21.25,1.29,0,1,.59,.52,9.26],
]) piers.push(buttress([x,y],[nx,ny],w,d,h));
const stairs = [prism(rect(21.33,-2.12,23.04,1.23),base,z(-.33)),
  prism(rect(21.31,-2.06,22.58,1.17),base,z(-.20)),
  prism(rect(21.26,-2.02,22.15,1.12),base,z(-.07))];

const cuts = [
  roman([21.52,-.43],[1,0],1.43,-.14,2.78,.53,.42),
  roundRecess([21.52,-.43],[1,0],1.17,6.14,.33),
  opening([19.65,-3.91],[1,0],1.41,1.27,3.83,4.51,.44),
  opening([19.65,3.16],[1,0],1.41,1.27,3.83,4.51,.44),
  roman([-20.43,-3.30],[-1,0],1.31,-.28,1.92,.1,.25),
  roman([-20.43,2.81],[-1,0],1.27,.13,2.14,.1,.26),
];
for (const [y,side] of [[-5.39,-1],[4.99,1]]) {
  for (const x of [-1.34,2.28,6.12,9.86,13.49,17.29]) {
    cuts.push(opening([x,y],[0,side],1.47,1.02,3.55,4.32,.42));
  }
}
for (const [cx,cy,nx,ny] of [
  [21.53,-.42,1,0],[18.57,-.42,-1,0],[towerX,1.31,0,1],[towerX,-2.12,0,-1],
]) {
  for (const along of [-.54,.56]) {
    cuts.push(roman([cx-ny*along,cy+nx*along],[nx,ny],.91,8.85,10.62,.50,.40));
  }
}
const clockPoint=[21.53,-.43];
const clock = Array.from({length:16},(_,i) => {
  const a=i*Math.PI/8;
  return [.62*Math.cos(a),12.07+.62*Math.sin(a)];
});
const clockBevel=clock.map(([d,h])=>[.90*d,12.32+.90*(h-12.07)]);
const dial = hull([...reliefProfile(clockPoint,[1,0],clock,-.125),
  ...reliefProfile(clockPoint,[1,0],clockBevel,.081)]);

const church = union([nave,gable,rearHall,rearExtension,tower,bellShaft,frontTop,backTop,northTop,
  southTop,spire,dial,...piers,...stairs]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'PKN Ned Hervormd (Ammerstol)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[24,-4],[24,-1.5],[24,1],[24,3.5],[22.75,6.3],[19,7.3],
    [16,-7.2],[13.5,-7.2],[11,-7.2],[8.5,-7.2],[6,-7.2],[3.5,-7.2],[1,-7.2],
    [-1.5,-7.2],[-4,-7.2],[-6.5,-7.2],[-9,-7.2],[-11.5,-7.2],[-14,-7.2],
    [-16.5,-7.2],[-19,-7.2],[-21.9,-4.5],[-21.9,-2],[-21.9,.5],[-21.9,3]],
  replacesBuildings:['NL.IMBAG.Pand.0491100001309916'],
  description:'Neogotische eenbeukige dorpskerk met spitsboogvensters, steunberen en oosttoren met klok en naaldspits.',
  realWorld:{address:'Kerkplein 4, Ammerstol',builtYearBAG:1880,construction:'1880–1881',
    architect:'Redeker',monumentNumber:8102,bagFootprintM2:414.7,groundNapM:groundNap,
    naveRidgeNapM:10.49,highestAHN5NapM:21.269,highestAHN4NapM:21.351,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8102',
    'https://kerkvanammerstol.nl/over-de-kerk/archeologisch-rapport-bij-funderingherstel/',
    'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/8102',
    'https://reliwiki.nl/index.php/Ammerstol,_Kerkplein_4_-_Dorpskerk',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Ammerstol',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0491100001309916',
    'https://www.ahn.nl/ahn-viewer'],
}});
