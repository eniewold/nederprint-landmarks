import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'bethelkerk-nieuwdorp';
const origin = [40506,388160];
const angle = 2.08 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.67;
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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

// De hoge leien langskap ligt tussen het lagere koor en de
// toren, met lessenaarskappen op de twee lage voorbouwdelen.
const southRoof = [-.003,1.192,15.541];
const northRoof = [-.004,-1.182,17.048];
const nave = fromPlanes([[-8.08,-6.25],[-3.85,-6.14],[-.79,-6.15],[-.79,-5.62],
  [8.14,-5.62],[8.14,-6.15],[11.68,-6.15],[11.67,2.38],[12.24,3.05],[12.27,7.52],[8.24,7.52],
  [8.24,6.99],[-3.91,7.00],[-3.91,7.53],[-7.82,7.52],[-7.78,3.78],[-7.72,.47]], [southRoof,northRoof]);
const rearChoir = fromPlanes([[-14.10,-1.44],[-12.74,-2.60],[-9.02,-2.62],
  [-9.04,4.14],[-12.73,4.13],[-14.10,2.79]],
  [[.102,1.155,12.446],[.147,-1.137,14.477],[1.186,-.071,24.995]]);
const southRear = fromPlanes(rect(-12.72,-6.33,-7.77,-2.58),[[0,.003,5.50]]);
const southShoulder = fromPlanes(rect(-12.73,-5.12,-7.53,.81),[[0,1.12,12.03],[0,0,12.31]]);
const northRear = fromPlanes([[-10.96,4.0],[-9.37,3.96],[-9.38,.36],[-7.44,.36],
  [-7.46,7.53],[-10.95,7.54]], [[0,-1.03,13.28],[0,0,11.86]]);
const southFront = fromPlanes(rect(11.04,-6.145,15.21,-1.21),[[.006,1.124,13.43]]);
const northFront = fromPlanes(rect(9.78,2.35,15.26,7.51),[[0,-1.201,14.428]]);

// De noord- en zuidgevels hebben met het metselwerk verbonden steunberen.
function pilaster(x,y,width,direction) {
  function outline(depth) {
    return rect(x-width/2,Math.min(y-.21*direction,y+depth*direction),
      x+width/2,Math.max(y-.21*direction,y+depth*direction));
  }
  return loft([[groundNap+base,outline(.56)],[7.33,outline(.56)],[8.36,outline(.12)]]);
}
const piers = [
  ...[-1.02,2.15,5.34].map(x=>pilaster(x,6.99,.64,1)),
  ...[2.10,5.28].map(x=>pilaster(x,-5.64,.65,-1)),
];

// De oorspronkelijke torenschacht en de vernieuwde leien torenhelm.
// De klokkengeleding heeft op elke zijde drie verdiepte galmvelden.
const towerBody = rect(11.42,-1.61,15.20,3.00);
const belfry = rect(11.30,-1.76,15.31,3.17);
const tower = loft([
  [groundNap+base,towerBody],[18.65,towerBody],
  [18.91,rect(11.28,-1.77,15.33,3.18)],[19.10,rect(11.28,-1.77,15.33,3.18)],
  [19.42,belfry],[22.08,belfry],[22.40,rect(11.13,-1.92,15.47,3.33)],
  [22.56,rect(11.13,-1.92,15.47,3.33)],
]);
const spire = loft([
  [22.44,rect(11.17,-1.87,15.43,3.27)],[22.94,rect(11.55,-1.53,15.11,2.96)],
  [23.80,rect(11.82,-1.20,14.89,2.64)],[30.78,[[13.68,.74]]],
]);

// Twee aaneengesloten kolommen dragen het lage, aan drie zijden
// hellende portiek boven de oude straatentree.
const entryRoof = loft([
  [4.71,rect(14.98,-.78,17.04,2.12)],[5.00,rect(14.97,-.90,17.28,2.26)],
  [6.69,[[14.75,.65],[15.48,.65]]],
]);
const entryFrame = prism(rect(14.87,-.81,17.06,2.14),base,z(4.95));
const entryStep = prism(rect(15.05,-.85,17.46,2.15),base,z(1.95));

// Bij de verbouwing zijn panelen in het zuidelijke dakvlak geïntegreerd.
const pvOutline = rect(-7.44,-5.51,10.63,-.44);
const sunlightRoof = fromPlanes(pvOutline,[[southRoof[0],southRoof[1],southRoof[2]+.105]])
  .trimByPlane([0,0,1],z(8.68));

function squareRecess(point,normal,w,sill,top,depth) {
  return opening(point,normal,w,sill,top-.24,top,depth);
}
const cuts = [
  opening([17.06,.665],[1,0],1.61,1.99,4.12,4.95,.49),
  opening([15.21,-4.76],[1,0],1.37,1.94,4.35,5.09,.47),
  opening([15.26,6.03],[1,0],1.17,2.02,3.91,4.54,.40),
];
for (const [x,y,nx,ny] of [
  [15.31,.705,1,0],[11.30,.705,-1,0],[13.305,-1.76,0,-1],[13.305,3.17,0,1],
]) {
  for (const shift of [-1.12,0,1.12]) {
    const pt=[x-ny*shift,y+nx*shift];
    cuts.push(squareRecess(pt,[nx,ny],.78,19.65,21.88,.41));
  }
}
for (const [x,y,nx,ny] of [[15.20,.705,1,0],[11.42,.705,-1,0],[13.30,-1.61,0,-1],[13.30,3.00,0,1]]) {
  const pt=[x,y];
  cuts.push(squareRecess(pt,[nx,ny],1.08,17.65,18.75,.26));
  cuts.push(squareRecess(pt,[nx,ny],.25,12.71,16.98,.22));
}
for (const [xs,y,side] of [[[-2.57,.49,3.74,6.93],6.99,1],[[.47,3.70,6.91],-5.62,-1]]) {
  for (const x of xs) {
    for (const dx of [-.69,0,.69]) {
      cuts.push(squareRecess([x+dx,y],[0,side],.50,2.26,7.91,.37));
    }
  }
}
for (const [x,y,side] of [[9.02,-6.15,-1],[9.90,-6.15,-1],[10.78,-6.15,-1],
  [9.02,7.52,1],[9.90,7.52,1],[10.78,7.52,1]]) {
  cuts.push(squareRecess([x,y],[0,side],.47,5.45,7.56,.34));
  cuts.push(squareRecess([x,y],[0,side],.47,2.57,4.28,.32));
}
for (const y of [-.74,.22,1.19,2.13]) {
  cuts.push(squareRecess([-14.10,y],[-1,0],.70,2.48,5.05,.34));
}

const church = union([nave,rearChoir,southRear,southShoulder,northRear,southFront,northFront,
  ...piers,tower,spire,entryRoof,entryFrame,entryStep,sunlightRoof]).subtract(union(cuts)).simplify(.00010);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Bethelkerk (Nieuwdorp)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.1,-3.3],[-16.5,.9],[-16.4,3.7],[-13.8,5.9],[-11.9,8.35],
    [-8.5,9.1],[-4.5,9.11],[-1.1,9.14],[2.5,9],[6.0,9.12],[9.1,9.33],[12.5,9.42],
    [16.4,9.42],[17.7,7.25],[18.4,4.12],[19.1,1.70],[19.1,-1.32],[17.9,-4.37],
    [17.42,-6.72],[14.68,-8.6],[11.02,-8.9],[7.67,-8.07],[4.3,-7.95],[1.25,-8.05],
    [-2.7,-8.10],[-5.8,-7.99],[-8.75,-8.30],[-12.1,-7.89]],
  replacesBuildings:['NL.IMBAG.Pand.0654100000035936'],
  description:'Expressionistische zaalkerk uit 1917–1918 met vierkante toren, hoog tentdak en ingangsportiek, sinds 2025 onderdeel van MFA ’t Hart.',
  realWorld:{address:'Coudorp 1, Nieuwdorp',builtPeriod:'1917–1918',builtYearBAG:1918,
    architect:'Herman van der Kloot Meijburg',mfaOpeningYear:2025,groundNapM:groundNap,
    naveRidgeNapM:16.31,spireApexNapM:30.78,highestAHN4NapM:30.756},
  sources:['https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=85',
    'https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0063.php',
    'https://www.vgarchitecten.nl/werk/mfa-nieuwdorp/',
    'https://www.bouwgroepschrijver.nl/projecten/mfa-nieuwdorp/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000035936',
    'https://www.ahn.nl/ahn-viewer'],
}});
