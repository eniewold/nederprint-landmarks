// Lutherse kerk op de hoek van Putterstraat en Lombardstraat in Heusden.
// Lokale X volgt het zadeldak naar de noordwestelijke klokkenstoel.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'lutherse-kerk-heusden';
const origin = [137888,416104];
const angle = 145.99*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.95;
const base = -0.30;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,14);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const walls = [[-5.52,-3.81],[-3.70,-3.72],[6.72,-2.72],
  [6.74,2.94],[-5.52,2.93]];
const navePlanes = [[-0.007,1.08,12.77],[-0.001,-1.30,12.89]];
const nave = roofed(walls,navePlanes);
const gable = roofed(rect(6.39,-2.74,6.76,2.96),
  [[0,1.26,12.97],[0,-1.26,13.07]]);
const chimneyPlan = rect(-5.46,-0.46,-4.55,0.45);
const chimney = prism(chimneyPlan,z(12.00),z(13.78));

// Gemetselde klokkenstoel aan het uiteinde van de nok. Een vaste kern
// met een blinde opening draagt de lage stenen afdekking zonder steun.
const bell = prism(rect(5.77,-0.47,6.69,0.66),z(11.86),z(14.20));
const bellCap = hull([
  ...ring3(rect(5.79,-0.45,6.67,0.64),z(14.07)),
  ...ring3(rect(5.72,-0.53,6.75,0.73),z(14.19)),
  [5.82,0.10,z(14.52)],[6.65,0.10,z(14.52)],
]);

function sill(x) {
  const shape = [[2.86,4.67],[3.07,4.89],[3.10,5.08],[2.86,5.12]];
  return hull(shape.flatMap(([y,h])=>[[x-0.66,y,z(h)],[x+0.66,y,z(h)]]));
}

function recess([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const r = width/2;
  const arch = apex === spring ? [[r,apex],[-r,apex]]
    : [[r,spring],[r*0.83,spring+(apex-spring)*0.55],
      [r*0.48,spring+(apex-spring)*0.85],[0,apex],
      [-r*0.48,spring+(apex-spring)*0.85],[-r*0.83,spring+(apex-spring)*0.55],[-r,spring]];
  const ring = (d,drop) => [[-r,sill],[r,sill],...arch.map(([s,h])=>[s,h-drop])]
    .map(([s,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...ring(0.13,0),...ring(-depth,1.55*(depth+0.13))]);
}

const windowCentres = [-3.47,0.22,3.98];
const windows = windowCentres.map((x)=>recess([x,2.94],[0,1],
  1.15,5.07,7.77,8.48,0.33));
const entrance = recess([6.76,0.12],[1,0],1.29,3.01,4.52,5.04,0.42);
const bellRecess = recess([6.70,0.10],[1,0],0.74,13.22,13.80,13.98,0.28);
const model = union([nave,gable,chimney,bell,bellCap,...windowCentres.map(sill)])
  .subtract(union([...windows,entrance,bellRecess]));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map((part)=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Lutherse Kerk (Heusden)',
    origin,xAxis,groundOffsetMetres:-0.05,
    groundSamplePoints: [[-5,5],[0,5],[4,5],[-8,-5],[-3,-5]],
    replacesBuildings: ['NL.IMBAG.Pand.0797100000000378'],
    description: 'Kleine wederopbouwkerk op de hoek van de Putterstraat en Lombardstraat met drie rondboogvensters en een gemetselde klokkenstoel.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:12.81,bellGableTopNapM:14.52,bagFootprintM2:76.31},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000378',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/408720',
      'https://heusden.nieuws.nl/historisch-heusden/historisch-heusden-evangelisch-lutherse-gemeente-heusden',
      'https://www.lutherszuidnederland.nl/elg-znl/heusden/vieringen-heusden/',
      'https://www.svenskakyrkan.se/platser/7360-svenska-kyrkan-nederlanderna-lutherse-kerk-heusden',
    ],
  },
});
