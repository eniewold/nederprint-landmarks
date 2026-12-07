import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-aloysiuskerk-utrecht';
const origin = [138034, 455115];
const angle = -3.70 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.43;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(height) / length);
  }, prism(outline, base, z(26)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap, upper], i) => {
    const [lowerNap, lower] = stations[i];
    return hull([...ring3(lower, z(lowerNap)), ...ring3(upper, z(upperNap))]);
  }));
}

function regularRing([x, y], radius, sides, phase, yFactor = 1) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = phase + 2 * Math.PI * i / sides;
    return [x + radius * Math.cos(angle), y + yFactor * radius * Math.sin(angle)];
  });
}

function facet(outline, i) {
  const [x0, y0] = outline[i];
  const [x1, y1] = outline[(i + 1) % outline.length];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const length = Math.hypot(dx, dy);
  return [[(x0 + x1) / 2, (y0 + y1) / 2], [dy / length, -dx / length], length];
}

function opening([x, y], [nx, ny], width, sill, shoulder, depth, shift = 0) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill], [half, shoulder],
    [.62 * half, shoulder + .38 * half], [0, shoulder + half],
    [-.62 * half, shoulder + .38 * half], [-half, shoulder]];
  const embed = (distance, rise) => profile.map(([along, h]) =>
    [x + nx * distance - ny * (along + shift), y + ny * distance + nx * (along + shift),
      z(h + (h > shoulder - .7 ? rise : 0))]);
  return hull([...embed(-depth, -.12), ...embed(.23, depth + .31)]);
}

// Zes dakvelden op de centrale romp. De onderbroken zuid- en noordrand
// sluiten aan op de lagere bijgebouwen en de gedaante van de BAG-contour.
const central = fromPlanes([[-19.96,-6.69],[-17.92,-9.36],[-9.37,-14.48],[-3.52,-17.94],
  [-2.30,-21.24],[.03,-19.54],[6.62,-13.52],[13.93,-9.37],[18.79,-6.18],
  [18.79,4.82],[19.49,6.68],[18.39,8.67],[17.10,8.74],[16.99,9.95],[13.17,12.28],
  [10.80,13.69],[2.20,18.75],[.08,20.33],[-16.7,10.76],[-18.17,9.92],[-19.96,5.53]],
  [[.928,0,27.468],[.471,.793,27.057],[-.455,.769,26.288],[-.919,.007,26.675],
    [-.465,-.789,26.969],[.451,-.808,27.474],[0,0,20.1]]);

// Straatportaal met frontschild, de oostelijke absis en zijn gelaagde
// aansluiting op de zuidoostelijke kap van de kerk.
const entrance = fromPlanes(rect(-19.96,-5.80,-12.05,5.56),
  [[.905,-.006,29.211],[.002,-.972,16.639],[.019,1.005,16.205]]);
const entranceGable = fromPlanes(rect(-20.09,-4.75,-16.2,4.78),
  [[0,.690,14.46],[0,-.690,14.46]]);
const apseOutline = [[11.19,-4.55],[17.02,-5.11],[20.26,-4.01],[21.0,-2.86],
  [21.58,-1.77],[21.91,-.48],[21.95,.18],[21.78,1.45],[21.31,2.65],
  [20.55,3.70],[19.57,4.53],[18.54,5.04],[17.50,5.76],[11.19,3.92]];
const apse = fromPlanes(apseOutline, [[-.058,.972,17.014],[-.035,-.964,16.764],
  [-.749,-.529,28.232],[-.895,.402,30.866]]);
const apsePorch = fromPlanes([[16.94,-5.97],[20.16,-5.90],[22.43,-4.56],[21.92,-3.58],
  [20.42,-3.21],[18.47,-3.80]], [[.025,-.087,6.45]]);
const southeastGable = fromPlanes([[6.22,-12.64],[8.45,-13.04],[11.02,-10.97],[14.60,-9.01],
  [12.42,-7.06],[8.82,-8.60]], [[.92,.362,10.80],[-.82,-.43,20.4],[0,0,16.57]]);

const northAnnex = fromPlanes([[.11,18.20],[7.63,13.69],[13.55,11.96],[14.16,13.27],
  [11.03,15.11],[12.98,18.44],[7.98,21.4],[6.66,19.25],[2.06,21.39]], [[-.007,-.009,5.409]]);
const southAnnex = fromPlanes([[-9.37,-14.42],[-9.58,-15.31],[-7.04,-16.97],[-7.58,-18.08],
  [-5.29,-19.43],[-3.48,-21.43],[-1.00,-19.47],[-1.18,-16.87],[-5.63,-14.70]],
  [[-.076,.037,5.981]]);
const southButtress = fromPlanes([[-3.50,-21.42],[-1.14,-19.93],[.44,-17.63],
  [-1.34,-16.40],[-3.79,-19.64]], [[0,0,12.12],[.47,.79,29.70]]);

const northwestVest = [[-21.32,8.14],[-21.31,6.33],[-19.84,5.33],[-18.06,5.53],
  [-17.32,8.94],[-18.23,9.77]];
const southwestVest = [[-21.19,-9.23],[-21.13,-7.17],[-19.92,-6.51],[-18.54,-6.64],
  [-17.96,-9.34],[-19.33,-10.08]];
const westVestibules = union([
  loft([[groundNap + base,northwestVest],[6.32,northwestVest],[10.23,[[-19.65,7.53]]]]),
  loft([[groundNap + base,southwestVest],[6.34,southwestVest],[11.18,[[-19.35,-7.89]]]]),
]);

// Slanke klokkentoren met vier galmgaten als ondiepe bogen.
const towerBase = rect(-19.98,-7.18,-16.93,-3.71);
const tower = loft([[base + groundNap,towerBase],[19.36,towerBase],
  [19.78,rect(-20.12,-7.31,-16.79,-3.57)],
  [23.38,[[-18.36,-5.42]]]]);

// De twaalfkantige venstertrommel en aaneensluitende gekromde dakribben.
// De radii volgen de dwarsmetingen van het AHN, vanaf de goot tot aan de top.
const centre = [-.45,.12];
const ring = radius => regularRing(centre, radius, 12, Math.PI/12, 1.018);
const drumOutline = ring(8.82);
const drum = loft([[16.65,drumOutline],[22.94,drumOutline],[23.22,ring(8.93)]]);
const dome = loft([[22.88,ring(8.78)],[23.25,ring(8.90)],[25.48,ring(8.02)],[28.45,ring(6.73)],
  [31.92,ring(4.66)],[34.06,ring(2.41)],[35.53,ring(.70)],
  [36.12,[centre]]]);

const cuts = [];
for (let i = 0; i < drumOutline.length; i++) {
  const [point, normal, width] = facet(drumOutline, i);
  for (const shift of [-.23 * width, .23 * width]) {
    cuts.push(opening(point, normal, 1.12, 19.93, 22.02, .38, shift));
  }
}
for (const [point, normal] of [
  [[-19.98,-5.45],[-1,0]],[[-16.93,-5.45],[1,0]],
  [[-18.455,-7.18],[0,-1]],[[-18.455,-3.71],[0,1]],
]) {
  cuts.push(opening(point, normal, 1.19, 17.48, 18.74, .41));
  cuts.push(opening(point, normal, .52, 14.20, 15.26, .23));
}
for (const y of [-3.1,0,3.1]) {
  cuts.push(opening([-20.09,y],[-1,0],2.08,2.81,5.45,.46));
  cuts.push(opening([-20.09,y],[-1,0],.77,8.48,10.19,.33));
}
for (const [a,b] of [
  [[-17.70,-9.51],[-9.48,-14.52]], [[-16.70,10.76],[-2.00,19.15]],
  [[2.10,18.80],[13.10,12.31]], [[9.02,-12.16],[15.48,-8.48]],
]) {
  const [point, normal, width] = facet([a,b], 0);
  for (const shift of [-.23 * width, 0, .23 * width]) {
    cuts.push(opening(point, normal, 1.25, 5.26, 8.19, .45, shift));
  }
}

const church = union([central, entrance, entranceGable, apse, apsePorch, southeastGable, northAnnex,
  southAnnex, southButtress, westVestibules, tower, drum, dome])
  .subtract(union(cuts)).simplify(.00008);
const unsupported = downFaces(church, base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part => [part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Sint-Aloysiuskerk (Utrecht)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-24,-8],[-24,-4],[-24,0],[-24,4],[-24,8],[-21.8,11],[-18,14],
    [-14,16],[-10,19],[-6,21],[-2,23],[2,24],[6,24],[11,24],[15,21],[18,17],[21,12],[23,7],[24.8,1]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000062873'],
  description:'Neo-Byzantijnse zeshoekige centraalbouw uit 1924 met hoge koepel, venstertrommel, westelijke klokkentoren en een ronde absis.',
  realWorld:{address:'Adriaen van Ostadelaan 4, Utrecht', architect:'Hendrik Willem Valk',
    builtYear:1924, groundNapM:groundNap, domeEavesNapM:23.22, domeTopNapM:36.12,
    bellTowerTopNapM:23.38, highestAHN5NapM:36.226},
  sources:['https://www.openmonumentendag.nl/monument/st-aloysiuskerk/',
    'https://historischewandelingoost.nl/sint-aloysiuskerk/',
    'https://commons.wikimedia.org/wiki/Category:Sint-Aloysiuskerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000062873',
    'https://www.ahn.nl/ahn-viewer'],
}});
