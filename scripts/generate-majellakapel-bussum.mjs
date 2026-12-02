import { box, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'majellakapel-bussum';
const origin = [139385, 475876];
const angle = 55.33 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.09;
const base = -0.55;
const localZ = nap => nap - groundNap;
const outline = [
  [13.729,-4.212],[13.729,-1.618],[15.344,-1.618],[15.345,3.045],[13.892,3.045],
  [13.892,5.984],[-5.161,5.987],[-5.162,8.415],[-13.220,8.417],[-13.222,-6.485],
  [-5.306,-6.485],[-5.305,-4.211],
];
const envelope = prism(outline, base, 16);

function roof(bounds, planes) {
  const [x0, y0, x1, y1] = bounds;
  const volume = envelope.intersect(box(x0, y0, base - 0.1, x1, y1, 16));
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -localZ(c) / n);
  }, volume);
}
// De kap van de kerkzaal, met twee dwarse puntgevels aan het portaal.
const hall = roof([-9.33,-4.22,13.90,6.00], [[-.001,1.20,13.36],[-.001,-1.16,15.14]]);
const crossRoof = roof([6.70,-4.22,13.60,6.00], [[1.155,0,.24],[-1.140,0,24.27]]);
const rear = roof([-13.25,-6.50,-5.07,8.43], [
  [.635,0,15.42],[-.635,0,3.55],[0,.70,11.50],[0,-.70,12.88],
]);
const rearDormer = roof([-10.72,-2.36,-7.16,2.52], [[1.14,0,20.80],[0,1.08,13.07],[0,-1.02,12.76]]);
const entrance = roof([13.58,-1.62,15.36,3.06], [[-.22,1.16,11.75],[-.22,-1.16,13.46]]);
const stairTower = roof([-9.06,5.47,-5.14,8.43], [[1.09,0,23.98],[-1.09,0,8.69]]);

function niche(width, sill, head, rise, depth, project) {
  const w = width / 2;
  const upper = rise > 0
    ? Array.from({ length: 11 }, (_, i) => {
        const a = i * Math.PI / 10;
        return [w * Math.cos(a), head - rise + rise * Math.sin(a)];
      })
    : [[w,head],[-w,head]];
  const path = [[-w,sill],[w,sill],...upper];
  const face = (d, drop) => path.map(([u,z]) => [...project(u,d),localZ(z === sill ? z : z - drop)]);
  return hull([...face(.66,-.83), ...face(-depth,depth + .12)]);
}
const front = (x,y) => (u,d) => [x+d,y+u];
const back = (x,y) => (u,d) => [x-d,y+u];
const longSide = (y,x,sign) => (u,d) => [x+u,y+sign*d];
const portal = [
  niche(1.70,3.19,7.23,.81,.38,front(15.344,.73)),
  niche(.83,9.44,11.12,.35,.23,front(13.755,-1.94)),
  niche(.83,9.44,11.12,.35,.23,front(13.859,3.37)),
  niche(.82,12.21,13.13,.40,.23,front(13.85,.74)),
];
const hallWindows = [-2.7,.45,3.6,6.4].flatMap(x => [
  niche(1.14,4.78,8.31,.53,.27,longSide(-4.211,x,-1)),
  niche(1.14,4.78,8.18,.53,.27,longSide(5.986,x,1)),
]);
const annexWindows = [-4.18,-.34,3.34,6.48]
  .map(y => niche(1.21,4.08,6.20,.10,.24,back(-13.220,y)));
const towerSlits = [8.14,10.05,12.06]
  .map(z => niche(.52,z,z+1.00,.12,.19,longSide(8.416,-7.0,1)));
const crossWindows = [9.58,11.31].flatMap(x => [
  niche(.91,5.08,9.95,.49,.28,longSide(-4.211,x,-1)),
  niche(.91,5.08,9.95,.49,.25,longSide(5.986,x,1)),
]);
const finial = hull([
  [13.23,.37,localZ(13.71)],[13.74,.37,localZ(13.71)],[13.74,1.10,localZ(13.71)],
  [13.23,1.10,localZ(13.71)],[13.35,.53,localZ(14.55)],[13.74,.53,localZ(14.55)],
  [13.74,.94,localZ(14.55)],[13.35,.94,localZ(14.55)],
]);
const chapel = union([hall,crossRoof,rear,rearDormer,entrance,stairTower,finial])
  .subtract(union([...portal,...hallWindows,...annexWindows,...towerSlits,...crossWindows]));

if (chapel.status() !== 'NoError' || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error('Verwacht één gesloten kapel');
}
const steepFaces = downFaces(chapel, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kapel',chapel]],
  catalog: {
    name: 'Majellakapel (Bussum)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-15,-5],[-15,0],[-15,6],[-8,10],[-3,8],[3,8],[9,8],[16,5],
      [17,1],[16,-4],[10,-6],[5,-6],[-1,-6],[-9,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0381100000118720'],
    description: 'Voormalige NPB-kerk met een noordoostelijk puntportaal, dwarse zijgevels, achterlokaal en een traptoren aan de noordhoek.',
    realWorld: { naveRidgeMetresAboveNap: 14.27, towerRidgeMetresAboveNap: 16.33, referenceGroundMetresAboveNap: groundNap },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000118720',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://majellakapel.nl/kerkgebouw/',
      'https://www.historischekringbussum.nl/bussums-historisch-tijdschrift/2024-bht-9-2-pag-44-48',
      'https://www.historischekringbussum.nl/images/Krant/08062022_BUS_017.pdf#page=1',
    ],
  },
});
