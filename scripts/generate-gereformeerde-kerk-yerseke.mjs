import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-yerseke';
const origin = [62044,390393];
const angle = 20.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .65;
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

// De zaalkerk heeft een lang zadeldak achter de verhoogde Damstraatgevel.
const nave = fromPlanes([[-10.87,-5.84],[12.14,-5.84],[12.07,7.27],[-11.47,7.24],
  [-11.47,-4.65],[-10.86,-4.65]],
  [[-.018,.829,12.138],[.018,-.822,13.49]]);
const leftFront = fromPlanes(rect(11.13,-5.69,12.22,-.28),[[0,.674,11.94],[0,0,13.64]]);
const rightFront = fromPlanes(rect(11.14,2.63,12.18,7.24),[[0,-.725,13.78]]);
const centralFront = fromPlanes(rect(11.22,-.68,12.27,3.04),[[0,.015,13.51]]);

// De vier pinakels staan op gemetselde schachten. Een verdikte
// sokkel en verjongingen houden de spitsen vast aan de gevelwand.
function pinnacle(x,y,width,shaftTop,tip) {
  function section(w) {
    return rect(x-w/2,y-w/2,x+w/2,y+w/2);
  }
  return loft([
    [groundNap+base,section(width+.16)],[2.25,section(width+.16)],[2.48,section(width)],
    [shaftTop-.60,section(width)],[shaftTop-.23,section(width+.19)],
    [shaftTop-.05,section(width+.19)],[shaftTop+.46,section(width-.04)],
    [shaftTop+.68,section(width-.21)],[tip,[[x,y]]],
  ]);
}
const pinnacles=[
  pinnacle(11.75,-5.37,.96,10.02,12.13),pinnacle(11.77,6.83,.96,10.04,12.10),
  pinnacle(11.84,-.63,1.04,14.18,16.48),pinnacle(11.82,2.92,1.03,14.16,16.44),
];

// De lage aansluiting en de schildkap van het achterhuis zijn gemeten
// aan de uitbreiding uit 1972, die een eigen BAG-pand vormt.
const rearFlat = fromPlanes([[-26.33,11.10],[-26.28,6.04],[-19.03,5.99],[-18.94,-4.61],
  [-10.54,-4.66],[-10.51,7.06],[-10.75,7.06],[-10.67,11.02]], [[-.005,0,3.513]]);
const rearHall = fromPlanes([[-19.02,-4.61],[-12.68,-4.65],[-12.77,6.05],[-19.08,6.20]],
  [[1.100,.020,26.278],[-1.044,-.015,-8.813],[.023,-1.081,11.715],[-.014,1.091,9.926]]);

// De gemetselde lisenen tussen de boogvensters blijven op printschaal zichtbaar.
function pilaster(x,y,direction) {
  function outline(depth) {
    return rect(x-.40,Math.min(y-.24*direction,y+depth*direction),
      x+.40,Math.max(y-.24*direction,y+depth*direction));
  }
  return loft([[groundNap+base,outline(.18)],[2.11,outline(.18)],[2.36,outline(.13)],
    [6.82,outline(.13)],[7.15,outline(0)]]);
}
const piers=[];
for (const x of [-10.41,-7.10,-3.91,-.76,2.42,5.60,8.78]) {
  piers.push(pilaster(x,-5.82,-1),pilaster(x,7.22,1));
}

function oculus(point,level,radius) {
  const ring=Array.from({length:16},(_,i) => {
    const theta=i*Math.PI/8;
    return [radius*Math.cos(theta),level+radius*Math.sin(theta)];
  });
  const outer=ring.map(([y,h])=>[y,h+1.26*Math.max(0,h-level)]);
  return hull([...reliefProfile(point,[1,0],ring,-.25),
    ...reliefProfile(point,[1,0],outer,.27)]);
}

const windows=[
  opening([12.27,1.15],[1,0],1.90,1.12,3.23,4.39,.53),
  opening([12.27,1.15],[1,0],1.80,5.19,8.16,9.48,.41),
  oculus([12.27,1.14],11.23,.57),
  opening([12.22,-3.10],[1,0],1.73,2.13,5.52,6.69,.41),
  opening([12.18,5.30],[1,0],1.69,2.13,5.45,6.64,.41),
];
for (const [y,d] of [[-5.84,-1],[7.26,1]]) {
  for (const x of [-8.77,-5.52,-2.34,.83,4.0,7.18]) {
    windows.push(opening([x,y],[0,d],1.74,2.09,5.52,6.69,.41));
  }
  windows.push(opening([10.30,y],[0,d],1.64,2.16,5.51,6.61,.22));
}

const church = union([nave,leftFront,rightFront,centralFront,...pinnacles,
  rearFlat,rearHall,...piers]).subtract(union(windows)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Kerk (Yerseke)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-28.50,7.44],[-28.50,10.16],[-26.28,12.81],[-21.45,12.76],[-16.72,12.47],
    [-13.84,8.91],[-8.12,7.92],[-4.67,7.95],[-1.40,8.08],[1.84,7.98],
    [5.20,8.02],[8.46,8.47],[12.20,9.75],[15.78,8.62],[15.87,5.22],[16.19,1.49],
    [16.04,-2.03],[15.67,-5.10],[13.93,-7.12],[10.78,-7.73],[7.56,-8.29],[4.12,-8.24],
    [.86,-8.35],[-2.63,-8.19],[-6.12,-8.21],[-9.50,-8.12],[-12.63,-6.59],[-15.98,-6.64],
    [-18.89,-6.27],[-21.31,-3.17],[-23.05,4.84],[-26.17,4.83]],
  replacesBuildings:['NL.IMBAG.Pand.0703100000030685','NL.IMBAG.Pand.0703100000029388'],
  description:'Zaalkerk uit 1885–1886 aan de Damstraat met vier gevelpinakels, rondboogvensters en het lagere achterhuis.',
  realWorld:{address:'Damstraat 20, Yerseke',builtYearBAG:1896,builtPeriod:'1885–1886',
    contractor:'Essenberg',extensionYear:1972,groundNapM:groundNap,naveRidgeNapM:12.82,
    pinnacleApexNapM:16.48,highestAHN5NapM:16.696},
  sources:['https://www.gereformeerdekerkyerseke.nl/beleidsplan',
    'https://www.hkdebevelanden.nl/uploads/files/Kleine%20Monumenten/Kleine%20monumenten%20Yerseke%20MJ%20de%20Regt.pdf#page=11',
    'https://www.reliwiki.nl/index.php/Yerseke,_Damstraat_20_-_Gereformeerde_Kerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000030685',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000029388',
    'https://www.ahn.nl/ahn-viewer'],
}});
