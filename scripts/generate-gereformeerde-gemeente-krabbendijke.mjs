import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-krabbendijke';
const origin = [66361,383062];
const angle = -12.25 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.93;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(30)));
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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

// Langskap en dwarsschip vormen een kruis. De lagere straat- en
// achtergevels hebben eigen zadeldaken, met ieder een eigen nok.
const main = fromPlanes([[-23.27,-.82],[1.38,-.88],[1.94,-.13],[5.06,-.13],
  [5.06,15.46],[1.56,15.52],[1.37,15.9],[-23.27,15.92]],
  [[.003,1.159,9.08],[.003,-1.157,26.55]]);
const crossArm = fromPlanes([[-14.16,-5.80],[-14.17,-6.27],[1.36,-6.27],
  [1.36,21.39],[-14.39,21.37],[-14.39,20.84],[-15.17,20.84],[-15.18,-5.82]],
  [[1.190,-.007,26.035],[-1.170,.004,9.755]]);
const porch = fromPlanes([[-32.88,2.19],[-30.80,2.19],[-23.0,1.91],
  [-23.0,13.16],[-31.00,12.83],[-32.88,12.83]],
  [[.003,1.153,5.111],[0,-1.15,22.293]]);
const backGable = fromPlanes([[4.93,-.14],[13.07,-.10],[13.04,15.1],[9.13,15.03],
  [9.13,14.46],[5.34,14.46],[5.34,15.40],[4.93,15.40]],
  [[.014,1.163,5.139],[.013,-1.199,23.128]]);

// De lage zijvleugels uit 2009–2010 omzomen het voorportaal.
const southFrontWing = fromPlanes(rect(-30.79,-5.83,-14.92,2.26),[[0,.009,5.391]]);
const northFrontWing = fromPlanes(rect(-31.01,12.74,-14.51,20.85),[[0,-.009,5.525]]);
const sideEntrances = [
  fromPlanes([[-19.31,-2.79],[-18.24,-5.42],[-14.97,-5.34],[-14.98,-.78],[-18.61,-.77]],
    [[-.016,.052,7.87]]),
  fromPlanes([[-19.07,15.89],[-14.91,15.88],[-14.91,20.23],[-18.81,20.23]],
    [[.005,-.014,8.333]]),
];

// De lagere ruimten achter de kerkzaal maken deel uit van hetzelfde BAG-pand.
const rearSouth = fromPlanes([[9.33,-19.64],[30.46,-19.85],[30.43,-7.33],
  [31.04,-7.32],[31.04,-7.02],[9.35,-6.76]],[[.001,.004,5.811]]);
const rearNorth = fromPlanes([[9.35,-3.44],[22.43,-3.43],[22.39,7.65],
  [22.18,18.39],[9.09,18.50],[9.14,14.42],[9.33,.75],[9.35,.72],[9.05,-.10]],
  [[-.009,-.001,5.321]]);
const rearCentre = fromPlanes([[9.35,-6.86],[31.21,-7.32],[31.15,7.65],
  [22.34,7.63],[22.41,-3.40],[9.35,-3.38]],[[.003,.001,4.63]]);

// De houten dakruiter heeft een vierkante romp met dubbele galmnissen.
const turretBody = rect(-8.27,6.27,-5.73,8.87);
const turret = loft([[15.7,turretBody],[19.85,turretBody],
  [20.10,rect(-8.44,6.10,-5.58,9.04)],[20.26,rect(-8.44,6.10,-5.58,9.04)],
  [20.64,rect(-8.03,6.48,-5.98,8.66)],[25.56,[[-7.01,7.66]]]]);
const chimneyBody = rect(4.44,6.98,5.41,8.22);
const chimney = loft([[12.64,chimneyBody],[18.68,chimneyBody],
  [18.85,rect(4.37,6.90,5.49,8.31)],[19.05,rect(4.37,6.90,5.49,8.31)]]);

// De brede stoep bij de dubbele ingang bestaat uit drie volle treden.
const stairs = union([
  prism(rect(-34.34,3.54,-32.30,11.50),base,z(1.13)),
  prism(rect(-34.03,3.56,-32.30,11.48),z(1.08),z(1.34)),
  prism(rect(-33.70,3.58,-32.30,11.46),z(1.30),z(1.55)),
  prism(rect(-33.34,3.59,-32.30,11.45),z(1.51),z(1.76)),
]);

function window(point,normal,w,sill,top,depth) {
  return opening(point,normal,w,sill,top-.24,top,depth);
}
const cuts = [
  opening([-32.88,5.89],[-1,0],2.42,1.66,3.54,4.63,.43),
  opening([-32.88,9.13],[-1,0],2.42,1.66,3.54,4.63,.43),
  window([-23.27,7.53],[-1,0],.49,14.45,16.01,.22),
];
for (const [y,high] of [[5.47,8.72],[6.47,10.03],[7.49,11.25],[8.51,10.03],[9.51,8.72]]) {
  cuts.push(window([-32.88,y],[-1,0],.68,6.95,high,.36));
}
for (const [x,ys] of [[-30.79,[-4.73,-3.65,-2.57,.78]],[-31.01,[14.32,16.75,17.83,18.91]]]) {
  for (const y of ys) cuts.push(window([x,y],[-1,0],.67,1.68,4.02,.37));
}
for (const [y,side] of [[-6.27,-1],[21.38,1]]) {
  for (const [x,high] of [[-10.83,12.20],[-8.95,14.32],[-7.02,16.47],[-5.09,14.32],[-3.20,12.20]]) {
    cuts.push(window([x,y],[0,side],.98,8.67,high,.39));
    cuts.push(window([x,y],[0,side],.98,2.86,7.84,.39));
  }
}
for (const [y,side] of [[-.82,-1],[15.92,1]]) {
  for (const x of [-21.92,-20.71]) {
    cuts.push(window([x,y],[0,side],.66,5.65,7.31,.33));
  }
}
for (const [x,y,sx,sy] of [[-8.27,7.57,-1,0],[-5.73,7.57,1,0],[-7.0,6.27,0,-1],[-7.0,8.87,0,1]]) {
  for (const along of [-.54,.54]) {
    cuts.push(window([x-sy*along,y+sx*along],[sx,sy],.72,19.02,19.76,.29));
  }
}
for (const [y,hi] of [[5.76,9.39],[7.53,11.90],[9.30,9.39]]) {
  cuts.push(window([13.05,y],[1,0],.85,5.70,hi,.36));
}
for (const [x,y,nx,ny] of [
  [14.1,-19.69,0,-1],[18.4,-19.73,0,-1],[22.7,-19.77,0,-1],[27.0,-19.81,0,-1],
  [14.0,18.42,0,1],[17.6,18.41,0,1],[21.0,18.39,0,1],
  [31.18,-5.00,1,0],[31.18,-1.2,1,0],[31.18,3.22,1,0],
]) {
  cuts.push(window([x,y],[nx,ny],1.45,2.15,3.77,.31));
}

const church = union([main,crossArm,porch,backGable,southFrontWing,northFrontWing,
  ...sideEntrances,rearSouth,rearNorth,rearCentre,turret,chimney,stairs])
  .subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Gemeente (Krabbendijke)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-36.7,1.8],[-36.7,5.7],[-36.7,9.4],[-36.7,13.1],[-33.2,-4.8],
    [-26.0,-7.6],[-20.8,-7.85],[-13.0,-8.0],[-8.1,-8.0],[-3.3,-8.0],[3.3,-5.5],
    [6.9,-4.8],[7.7,-12.1],[7.7,-16.2],[11.3,-21.5],[17.2,-21.5],[24.3,-21.6],[30.0,-21.5],
    [33.3,-17.2],[33.5,-11.3],[33.5,-5.5],[33.1,1.9],[31.1,9.5],[25.2,9.6],
    [24.2,15.0],[21.9,20.2],[15.7,20.6],[8.4,20.9],[3.2,23.0],[-3.7,23.2],
    [-10.0,23.1],[-16.4,22.8],[-23.5,22.6],[-29.7,22.6],[-33.2,20.0]],
  replacesBuildings:['NL.IMBAG.Pand.0703100000021689'],
  description:'Kerk van de Gereformeerde Gemeente uit 1929–1930 aan de Johan Willem Frisostraat, met dubbel ingangsportaal, kruisende zadeldaken en een vierkante dakruiter.',
  realWorld:{address:'Johan Willem Frisostraat 1, Krabbendijke',builtPeriodHistoricalSource:'1929–1930',
    builtYearBAG:1924,renovationPeriod:'2009–2010',groundNapM:groundNap,naveRidgeNapM:17.84,
    spireApexNapM:25.56,highestAHN5NapM:26.155},
  sources:['https://reliwiki.nl/index.php/Krabbendijke,_Johan_Willem_Frisostraat_1_-_Gereformeerde_Gemeente',
    'https://www.gergemkrabbendijke.nl/',
    'https://commons.wikimedia.org/wiki/Category:Gereformeerde_Gemeente,_Krabbendijke',
    'https://www.rd.nl/artikel/kerk-gg-krabbendijke-vernieuwd-1',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000021689',
    'https://www.ahn.nl/ahn-viewer'],
}});
