// Franciscanessenkapel en de aanbouwen in hetzelfde BAG-pand, Breda.
// De maten staan in meters in een stelsel langs de nok. Positieve x wijst
// naar de blinde zuidkop, negatieve y naar het Franciscanessenplein.
import { box, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'franciscanessenkapel-breda';
const origin = [112457, 399961];
const xAxis = [Math.SQRT1_2, -Math.SQRT1_2];
const groundNap = 2.6;
const base = 0;
const nap = (z) => z - groundNap;

// Verticaal prisma gesneden door de onderste van de opgegeven dakvlakken.
// De hoogtes c in [a,b,c] staan in NAP. De vlakken volgen AHN-dwarsprofielen
// en LoD2.2-nokken. De buitencontouren zijn vereenvoudigd uit BAG.
function roofed(outline, planes) {
  let solid = prism(outline, base, 32);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const naveOutline = [[-16.26, -6.68], [22.62, -6.52], [22.42, 5.41], [-16.30, 5.52]];
const westWall = (x) => -6.68 + (x + 16.26) * 0.16 / 38.88;
const eastWall = (x) => 5.52 - (x + 16.30) * 0.11 / 38.72;
const naveRoofs = [[-0.007, 1.39, 27.68], [0.007, -1.37, 25.60]];
const nave = roofed(naveOutline, naveRoofs);

// Twee lagere koortraveeën en driezijdige absis op het noordelijke einde.
const choirOutline = [[-23.62, -2.13], [-21.39, -4.17], [-15.97, -4.20],
  [-15.98, 3.12], [-21.44, 3.08], [-23.63, 0.49]];
const choirRoofs = [[0.008, 1.35, 22.83], [-0.008, -1.33, 20.25],
  [1.50, -0.02, 51.49]];
const choir = roofed(choirOutline, choirRoofs);

// De risaliet met topgevel en korte dwarskap, met dubbele galmopening in
// de klokkenstoel als ondiep reliëf op een massieve, printbare kern.
const gableCentre = 7.60;
const gableWall = -9.13;
const transom = roofed([[4.30, -6.50], [4.72, -8.97], [10.26, gableWall],
  [11.03, -6.44], [10.07, -3.70], [5.15, -3.70]],
  [[1.50, 0.02, 11.84], [-1.50, 0.02, 34.64]]);
const bellGable = hull([
  ...rect(7.05,-8.94,8.15,-8.41).map(([x,y])=>[x,y,nap(21.83)]),
  ...rect(6.91,-9.18,8.29,-8.31).map(([x,y])=>[x,y,nap(23.41)]),
  ...rect(6.91,-9.18,8.29,-8.31).map(([x,y])=>[x,y,nap(24.28)]),
  [7.6,-9.18,nap(25.15)],[7.6,-8.31,nap(25.15)],
]);

const restaurant = roofed([[-21.70, -12.90], [6.11, -12.60], [6.10, -9.16],
  [5.87, -5.97], [-15.95, -6.16], [-15.95, -4.11], [-21.75, -4.06]],
  [[0, 0, 7.57]]);
const choirAnnex = roofed([[-21.42, 2.93], [-15.67, 2.94], [-15.81, 7.08],
  [-21.42, 7.03]], [[0, 0, 7.47]]);
const lowCloister = roofed([[-12.56, 5.27], [2.67, 5.27], [2.48, 11.87],
  [-12.60, 11.61]], [[0.012, 0, 7.39]]);

// De aanliggende kapel- en hotelvleugels delen één BAG-nummer met de
// hoofdzaal. De aanbouwen blijven onderdeel van het kaartmodel.
const highCloister = roofed([[2.44, 5.39], [15.22, 5.21], [15.10, 12.17],
  [15.03, 16.21], [5.43, 16.19], [5.55, 11.90], [4.35, 11.86],
  [4.38, 9.47], [2.44, 9.65]], [[0, 0, 16.39]]);
const cloisterConduit = roofed(rect(2.42, 5.57, 4.93, 9.66), [[0, 0, 17.22]]);
const northWing = roofed([[5.40, 15.92], [17.30, 16.12], [15.85, 19.16],
  [5.36, 19.15]], [[0, -1.16, 36.06]]);
const lowerConnection = roofed([[14.95, 7.43], [16.31, 7.34], [17.50, 8.83],
  [15.69, 8.84], [15.61, 11.02], [19.80, 10.96], [18.38, 14.33],
  [17.29, 16.42], [14.96, 16.44]], [[0, 1.34, -4.80]]);
const southReturn = roofed([[15.08, 5.09], [22.46, 5.24], [20.77, 8.86],
  [15.15, 8.86]], [[0, 0, 17.10]]);

function dormer(x, y, width, length, eave, peak) {
  const slope = 2 * (peak - eave) / width;
  return roofed(rect(x - width / 2, y - length / 2, x + width / 2, y + length / 2),
    [[slope, 0, peak - slope * x], [-slope, 0, peak + slope * x]]);
}
const westDormers = [-11.56, -5.40, 0.48, 12.35]
  .map((x) => dormer(x, -3.72, 1.37, 2.05, 22.98, 24.02));
const eastDormers = [-11.51, 0.76, 11.96]
  .map((x) => dormer(x, 2.30, 1.37, 2.06, 23.00, 24.05));
const choirDormer = dormer(-21.18, -2.62, 1.05, 1.68, 20.09, 20.96);
const cloisterDormers = [6.48, 8.18]
  .map((x) => dormer(x, 17.73, 1.08, 1.62, 15.83, 17.33));

function pier(x, front, outward, height, width = 0.65) {
  const half = width / 2;
  const reach = Math.abs(outward);
  const direction = Math.sign(outward);
  const profile = [[-0.13, base], [reach, base], [reach, nap(9.37)],
    [reach - 0.19, nap(9.64)], [reach - 0.19, nap(height - 0.54)],
    [-0.13, nap(height)]];
  return hull(profile.flatMap(([offset,z]) => [x - half, x + half]
    .map((u) => [u, front(u) + direction * offset, z])));
}
const westPiers = [-15.75, -12.34, -8.93, -5.32, -1.91, 1.51, 4.51, 10.49, 13.31]
  .map((x) => pier(x, westWall, -0.66, 16.68));
const eastPiers = [-15.45, -11.94, -8.62, -5.20, -1.79, 1.68]
  .map((x) => pier(x, eastWall, 0.62, 16.54));
const apsePiers = [[-23.57,-1.98,-0.75,-0.52],[-23.57,0.44,-0.73,0.51],
  [-21.39,-4.13,-0.19,-0.58],[-21.44,3.01,-0.10,0.60]];
const choirButtresses = apsePiers.map(([x,y,dx,dy]) => {
  const footprint = rect(x - 0.34, y - 0.34, x + 0.34, y + 0.34);
  return hull([...footprint.map(([u,v]) => [u+dx,v+dy,base]),
    ...footprint.map(([u,v]) => [u+dx,v+dy,nap(13.71)]),
    ...footprint.map(([u,v]) => [u,v,nap(14.86)]),
    ...footprint.map(([u,v]) => [u,v,base])]);
});

function recess(center, tangent, inward, width, sill, head, rise, depth = 0.35) {
  const half = width / 2;
  const rim = (offset, bevel) => [[-half,sill],[half,sill],[half,head-rise],
    [half*0.68,head-rise*0.40],[half*0.35,head-rise*0.14],[0,head],
    [-half*0.35,head-rise*0.14],[-half*0.68,head-rise*0.40],[-half,head-rise]]
    .map(([u,z]) => [center[0]+u*tangent[0]+offset*inward[0],
      center[1]+u*tangent[1]+offset*inward[1],nap(z === sill ? sill : z-bevel)]);
  return hull([...rim(-0.15,0), ...rim(depth,(depth+0.15)*1.45)]);
}
const westWindow = (x, width, lower, upper, rise, face = westWall(x)) =>
  recess([x,face],[1,0],[0,1],width,lower,upper,rise);
const eastWindow = (x, width, lower, upper, rise) =>
  recess([x,eastWall(x)],[1,0],[0,-1],width,lower,upper,rise);
const naveWindows = [-14.04,-10.65,-7.16,-3.62,-0.18,3.07]
  .map((x) => westWindow(x,1.73,9.52,15.46,0.94));
naveWindows.push(westWindow(7.59,2.44,8.48,16.18,1.38,gableWall+0.05));
naveWindows.push(...[11.57,14.18].map((x) => westWindow(x,1.56,8.90,15.19,0.95)));
naveWindows.push(...[-13.65,-10.23,-6.86,-3.44,0.04].map((x) => eastWindow(x,1.61,9.57,15.49,0.92)));
const rearWindows = [16.82,19.65,21.26].flatMap((x) =>
  [[4.62,7.36],[9.33,11.43],[13.31,15.86]].map(([sill,head]) => westWindow(x,1.15,sill,head,0.20)));
const pointOnWall = ([ax, ay],[bx, by], ratio) => [ax+(bx-ax)*ratio,ay+(by-ay)*ratio];
const choirWindows = [];
for (const [i,j,ratios] of [[0,1,[0.52]],[1,2,[0.32,0.76]],[3,4,[0.26,0.75]],
  [4,5,[0.52]],[5,0,[0.50]]]) {
  const a=choirOutline[i],b=choirOutline[j];
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const tangent=[(b[0]-a[0])/len,(b[1]-a[1])/len];
  for (const ratio of ratios) choirWindows.push(recess(pointOnWall(a,b,ratio),tangent,
    [-tangent[1],tangent[0]],1.25,8.57,13.50,0.71));
}
const portal = westWindow(gableCentre,1.92,3.04,7.54,0.56,gableWall+0.07);
const statueNiche = westWindow(gableCentre,1.07,17.63,20.36,0.57,gableWall+0.06);
const bellNiche = westWindow(gableCentre,0.68,23.31,24.41,0.34,-9.17);

const shell = union([nave, choir, transom, bellGable, restaurant, choirAnnex,
  lowCloister, highCloister, cloisterConduit, northWing, lowerConnection, southReturn,
  ...westDormers, ...eastDormers, choirDormer, ...cloisterDormers,
  ...westPiers, ...eastPiers, ...choirButtresses]);
const model = shell.subtract(union([...naveWindows, ...rearWindows, ...choirWindows,
  portal, statueNiche, bellNiche]));
if (model.status() !== 'NoError' || model.decompose().length !== 1) {
  throw new Error('De kapel en de aangebouwde volumes moeten één gesloten model vormen');
}
const overhangs = downFaces(model, base);
if (overhangs.length) throw new Error('Steile ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kapel-en-aanbouwen', model]],
  catalog: {
    name: 'Franciscanessenkapel',
    origin, xAxis, groundOffsetMetres: -0.16,
    groundSamplePoints: [[-25, -2], [-24, -4.4], [-17, -13.6], [-8, -13.8], [0, -13.8]],
    replacesBuildings: ['NL.IMBAG.Pand.0758100000105588'],
    description: 'Neogotische kloosterkapel aan het Franciscanessenplein, met lager koor, driezijdige absis, westelijke topgevel en de aanbouwen binnen hetzelfde BAG-pand.',
    realWorld: { naveRidgeMetresAboveNap: 26.65, choirRidgeMetresAboveNap: 21.60,
      transverseGableMetresAboveNap: 23.16, restaurantRoofMetresAboveNap: 7.57 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518933',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/518932',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000105588',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://commons.wikimedia.org/wiki/File:Overzicht_kapel,_noordgevel_-_Breda_-_20347443_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_kapel,_noordoostgevel_-_Breda_-_20347442_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Tuinmuur_met_zicht_op_kapel_-_Breda_-_20347441_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Franciscanessenplein_Breda_P1340011copy.jpg',
    ],
  },
});
