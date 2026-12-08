import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'andreaskerk-katwijk';
const origin = [87005,468739];
const angle = -.42 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.83;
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




const cupolaNap=33.18;
// De brede dubbele westbeuk heeft hellende buitenvlakken rond het vlakke middendak.
const naveRoof = [[-.011,-.007,18.883],[.002,1.005,24.064],[-.008,-.997,23.836]];
const nave = fromPlanes([[-16.34,-9.843],[5.60,-9.797],[5.61,10.03],[-16.34,10.08]],
  naveRoof);
const westSouthGable = fromPlanes([[-16.908,-9.835],[-15.98,-9.834],[-15.99,-1.152],[-16.907,-1.155]],
  [[.002,1.005,24.064],[.006,-.994,14.31]]);
const westNorthGable = fromPlanes([[-16.862,1.60],[-15.97,1.62],[-15.98,10.07],[-16.866,10.078]],
  [[-.008,-.997,23.836],[.005,1.015,14.263]]);
const westGableLink = fromPlanes([[-16.90,-2.588],[-16.22,-2.52],[-16.22,2.669],[-16.875,2.649]],[[0,0,16.91]]);

// De dwarspanden steken voorbij de zijbeuken en dragen bijna even hoge zadeldaken.
const southTransept = fromPlanes([[.414,-15.796],[11.115,-15.852],[11.164,-10.90],
  [13.7,-10.20],[13.62,-.705],[.10,-.72],[.41,-10.2]],[
  [.965,-.009,13.639],[-.928,0,24.419],
]);
const northTransept = fromPlanes([[.412,9.25],[.425,16.069],[11.211,16.043],
  [11.241,10.94],[13.15,10.16],[13.18,.79],[.16,.83]],[
  [.95,.005,13.722],[-.889,.009,24.165],
]);
const crossing=fromPlanes([[.20,-2.14],[13.17,-2.14],[13.20,2.38],[.22,2.39]],[
  [.955,-.004,13.69],[-.909,.002,24.34],
]);
const eastMass=fromPlanes([[9.83,-10.95],[16.189,-10.96],[16.371,11.02],[9.82,11.04]],[
  [.006,.9,19.29],[.013,-.838,18.826],
]);
const southChoirAisle=fromPlanes([[9.84,-11.33],[15.18,-11.02],[16.172,-10.92],
   [16.179,-5.22],[13.03,-5.15],[9.84,-8.80]],[
  [-.718,-.09,21.243],[.852,1.411,18.77],[.006,.9,19.29],
]);
const northChoirAisle=fromPlanes([[9.89,9.78],[10.78,11.52],[15.32,11.49],
  [16.367,10.96],[16.223,5.47],[12.15,5.39],[9.87,7.23]],[
  [-.728,.166,20.764],[.013,-.838,18.826],
]);

// Driezijdig koor met aangekapte zijmuren en lagere portalen in de vier oksels.
const choir = fromPlanes([[10.95,-8.70],[16.186,-5.37],[19.552,-2.605],[19.932,-1.74],
  [19.94,1.813],[19.606,2.673],[16.216,5.51],[10.95,8.52]],[
  [.0,.899,19.278],[.013,-.838,18.826],[-.883,.152,31.83],
  [-.645,-.633,28.277],[-.645,.654,28.495],
]);
const southWest = fromPlanes([[-3.72,-14.064],[.423,-14.272],[.432,-9.623],[-3.78,-9.68]],
  [[.98,-.016,11.786],[-1.027,-.025,8.535]]);
const northWest = fromPlanes([[-3.584,10.01],[-3.59,14.251],[.442,14.423],[.454,9.90]],
  [[1.007,.002,11.873],[-1.032,-.001,8.965]]);
const southEast = fromPlanes([[10.75,-14.065],[15.201,-14.061],[15.205,-10.50],[10.68,-10.49]],
  [[.059,-.022,7.497]]);
const northEast = fromPlanes([[10.82,10.64],[15.322,10.65],[15.33,14.415],[10.80,14.42]],
  [[.083,.013,7.273]]);

function buttress([x,y],[nx,ny],width,depth,top) {
  const shape=(w,d)=>[[-w/2,-.55],[w/2,-.55],[w/2,d],[-w/2,d]]
    .map(([along,reach])=>[x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,shape(width,depth)],[top-4.0,shape(width,depth)],
    [top-3.10,shape(width*.96,depth*.72)],[top-1.42,shape(width*.96,depth*.72)],
    [top-.62,shape(width*.92,depth*.42)],[top,shape(width*.86,.13)]]);
}
const piers = [
  ...[-11.63,-7.63,-3.62].map(x=>buttress([x,-9.84],[0,-1],.91,1.11,14.39)),
  ...[-11.59,-7.58,-3.87].map(x=>buttress([x,10.04],[0,1],.92,1.16,14.18)),
  buttress([-16.71,-9.63],[-.678,-.735],.99,1.09,14.51),
  buttress([-16.68,9.83],[-.679,.734],1.00,1.17,14.29),
  buttress([.47,-15.55],[-.71,-.704],1.03,1.04,13.38),
  buttress([11.10,-15.63],[.717,-.696],1.03,1.02,13.37),
  buttress([.49,15.79],[-.703,.712],1.02,1.10,13.39),
  buttress([11.15,15.75],[.709,.706],1.04,1.13,13.38),
  buttress([16.18,-10.46],[.710,-.705],.93,.89,12.91),
  buttress([16.29,10.68],[.704,.710],.95,.94,12.93),
  buttress([16.55,-4.73],[.906,-.424],1.04,1.86,14.43),
  buttress([19.71,-2.11],[.921,-.389],1.03,1.82,14.65),
  buttress([19.70,2.23],[.921,.389],1.04,1.82,14.59),
  buttress([16.54,5.02],[.905,.427],1.03,1.86,14.30),
];

const towerX=-17.62;
const towerY=.06;
function square(radius,dx=0,dy=0) {
  return rect(towerX+dx-radius,towerY+dy-radius,towerX+dx+radius,towerY+dy+radius);
}
function octagon(radius,dx=0,dy=0) {
  const corner=radius*(Math.sqrt(2)-1);
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([x,y])=>[x+towerX+dx,y+towerY+dy]);
}
const tower = loft([
  [base+groundNap,rect(-20.106,-2.306,-15.146,2.458)],
  [20.95,rect(-20.093,-2.284,-15.153,2.434)],
  [21.24,square(2.40)],[22.38,square(2.40)],[27.87,square(2.408)],
]);
const towerPiers=[
  buttress([-19.94,-1.90],[-.709,-.706],1.03,1.45,22.58),
  buttress([-19.92,2.097],[-.707,.707],1.08,1.44,22.58),
];
const belt = loft([[21.77,square(2.357,.013,.008)],[22.04,square(2.509,.013,.008)],
  [22.17,square(2.509,.013,.008)],[22.35,square(2.434,.013,.008)]]);
const cornice = loft([[27.35,square(2.34,.024,.002)],[27.83,square(2.683,.024,.002)],
  [28.21,square(2.676,.024,.003)],[28.51,square(2.511,.024,.003)]]);
// Klokbekroning met een insnoerende kroon en een achtzijdige koepel.
const clockCrown = loft([[28.22,octagon(2.277,.014,-.023)],[28.91,octagon(2.21,.021,-.019)],
  [29.18,octagon(1.81,.022,-.018)],[29.60,octagon(1.72,.023,-.017)],
  [30.74,octagon(1.51,.021,-.016)],[31.50,octagon(1.44,.022,-.017)]]);
const dome = loft([[31.20,octagon(1.37,.012,-.007)],[31.64,octagon(1.59,.013,-.009)],
  [31.98,octagon(1.47,.007,-.004)],[32.40,octagon(1.24,.006,-.004)],
  [32.72,octagon(.85,.002,-.009)],[32.96,octagon(.45,.003,-.008)],
  [33.09,octagon(.18,.002,-.010)],[cupolaNap,[[-17.616,.05]]]]);

function roundWindow(point,normal,diameter,level,depth) {
  const shape=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.86]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  opening([-20.105,.06],[-1,0],2.20,5.90,8.92,10.37,.57),
  roman([-20.086,.072],[-1,0],.52,13.8,15.24,.34,.31),
  roman([-20.085,.076],[-1,0],.54,17.32,18.92,.34,.30),
  roundWindow([-16.866,3.54],[-1,0],1.18,14.21,.31),
  roman([-16.908,-4.48],[-1,0],1.55,7.53,10.07,.62,.40),
  opening([5.75,-15.853],[0,-1],4.24,8.21,13.11,16.28,.68),
  opening([5.84,16.062],[0,1],4.27,8.17,13.29,16.28,.68),
  opening([19.94,.04],[1,0],2.49,8.8,12.59,14.29,.49),
  opening([17.82,4.259],[.697,.717],2.58,8.84,12.93,14.40,.53),
  opening([17.75,-4.242],[.682,-.731],2.48,8.67,12.76,14.32,.53),
  opening([16.196,-8.22],[1,0],2.46,8.41,12.13,13.36,.40),
  opening([16.254,8.285],[1,0],2.30,8.38,12.02,13.37,.42),
  roman([-1.57,-14.18],[0,-1],1.61,5.98,8.38,.47,.40),
  roman([-1.44,14.33],[0,1],1.57,5.92,8.57,.48,.41),
  roman([15.20,-12.56],[1,0],1.68,5.91,7.50,.54,.39),
  roman([15.32,12.66],[1,0],1.66,5.92,7.52,.53,.38),
];
for (const x of [-14.04,-9.62,-5.59,-1.72]) {
  cuts.push(opening([x,-9.846],[0,-1],2.46,7.84,11.18,13.34,.50));
  cuts.push(opening([x+.12,10.061],[0,1],2.46,7.87,11.22,13.31,.50));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const px=towerX+2.408*nx;
  const py=towerY+2.408*ny;
  cuts.push(opening([px,py],[nx,ny],1.34,23.30,25.69,26.37,.52));
  cuts.push(roundWindow([towerX+1.585*nx,towerY+1.585*ny],[nx,ny],1.08,30.23,.27));
}
const church = union([nave,westSouthGable,westNorthGable,westGableLink,southTransept,northTransept,
  crossing,eastMass,southChoirAisle,northChoirAisle,choir,southWest,northWest,southEast,northEast,...piers,tower,...towerPiers,belt,cornice,
  clockCrown,dome]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Andreaskerk (Katwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.7,-7],[-23,-4],[-23,.5],[-22.8,5.2],[-20.8,10.4],[-18.5,12.6],
    [-14,12.4],[-10,13.1],[-6.3,12.1],[-5.2,15.7],[-1.3,18.1],[2,18.3],[6,18.3],[10,18.7],
    [13.5,17.7],[16.7,16],[18.3,12.1],[18.7,8.7],[20.7,5.9],[23.6,3],[23.6,.4],[23.6,-2.8],
    [21.2,-6.2],[19.1,-9],[18.4,-12],[16.8,-15.5],[13.5,-17.5],[9.7,-18.4],[5.6,-18.3],
    [1.4,-18.4],[-2.2,-17],[-5.2,-14.7],[-7.9,-12.7],[-12,-13],[-17,-12.7],[-21,-10.5]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000105'],
  description:'Witte laatgotische tweebeukige kruiskerk aan de Boulevard met driezijdig koor, forse steunberen en vierkante westtoren met achtzijdig koepeldak.',
  realWorld:{address:'Boulevard 109, Katwijk aan Zee',builtYearBAG:1460,monumentNumber:23535,bagFootprintM2:922.6,
    groundNapM:groundNap,naveRoofNapM:18.9,highestAHN5NapM:33.175,cupolaNapM:cupolaNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23535',
    'https://www.hervormdkatwijk.nl/andreas/historie-andreaskerk/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0072.php',
    'https://commons.wikimedia.org/wiki/Category:Andreaskerk_(Katwijk)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000105',
    'https://www.ahn.nl/ahn-viewer'],
}});
