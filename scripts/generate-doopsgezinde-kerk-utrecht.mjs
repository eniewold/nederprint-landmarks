import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-utrecht';
const origin = [136850, 455466];
const angle = 18.47 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.221;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(23)));
}

function eastWestNiche(x, y, depth, width, lo, hi, pointed = false) {
  const r = width / 2;
  const contour = pointed
    ? [[-r, lo], [r, lo], [r, hi - 1.16*r], [0, hi], [-r, hi - 1.16*r]]
    : [[-r, lo], [r, lo], [r, hi - depth*.84], [r-depth*.84, hi], [-r+depth*.84, hi], [-r, hi-depth*.84]];
  return hull(contour.flatMap(([u, n]) => [-.26, depth].map(d =>
    [x + d, y + u, relative(n - (pointed ? 0 : 1.18 * (d + .26)))])));
}

const hall = withRoof([[-13.65, -4.78], [14.29, -4.61], [14.16, 5.19], [-13.28, 4.97]], [
  [.009, 1.194, 21.633], [0, -1.19, 21.919], [1.222, -.128, 32.395], [-1.191, -.019, 32.932], [-.002, -.005, 19.486],
]);

const facadeFoot = [[-15.83,-4.78],[-12.14,-4.74],[-12.14,1.86],[-15.46,1.89]];
const front = withRoof(facadeFoot, [[.003,.001,16.217]]);
const northEntry = withRoof([[-14.89,1.69],[-12.23,1.68],[-12.11,4.0],[-13.43,4.04],[-14.52,3.8]], [[.16,-.16,18.6]]);
const sacristy = withRoof([[13.19,1.29],[16.02,1.39],[15.89,5.29],[13.17,5.17]], [[-.128,-.002,8.577]]);
const rearRoofLight = withRoof([[12.31,-.85],[14.20,-.94],[14.24,1.42],[12.25,1.41]], [[-.015,.014,18.108]]);

// De lijst aan de gracht wordt gedragen door de terugliggende zandstenen geveldelen.
const cornice = hull([
  ...ring3([[-15.64,-4.748],[-14.82,-4.74],[-14.62,1.88],[-15.29,1.83]], relative(15.56)),
  ...ring3([[-16.12,-4.745],[-14.86,-4.70],[-14.61,1.87],[-15.73,1.95]], relative(16.24)),
]);
const plinth = hull([
  ...ring3([[-16.02,-4.79],[-14.8,-4.72],[-14.5,1.84],[-15.71,1.89]], base),
  ...ring3([[-15.94,-4.78],[-14.8,-4.72],[-14.5,1.83],[-15.65,1.89]], relative(5.04)),
]);
const pilasters = [[-15.78,-4.20],[-15.49,1.32]].map(([x,y]) =>
  prism(rect(x-.28,y-.46,x+.58,y+.46),base,relative(15.71)));
const portal = hull([
  ...ring3(rect(-16.10,-2.62,-15.08,-.42),base),
  ...ring3(rect(-16.06,-2.57,-15.11,-.45),relative(8.67)),
  ...ring3(rect(-15.89,-2.48,-15.0,-.55),relative(9.02)),
]);
const details = [
  eastWestNiche(-15.95,-1.52,.79,1.57,4.28,8.33,true),
  eastWestNiche(-15.82,-3.56,.63,1.29,10.45,14.01),
  eastWestNiche(-15.67,-1.49,.62,1.48,10.30,14.23),
  eastWestNiche(-15.56,.57,.60,1.3,10.45,14.00),
];

const detailedChurch = union([hall, front, northEntry, sacristy, rearRoofLight, cornice, plinth, portal, ...pilasters])
  .subtract(union(details));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Doopsgezinde kerk (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-18.05,-4.37],[-17.92,-3.33],[-17.84,-2.36],[-17.51,-1.49],[-17.38,-.50],
    [-17.32,.56],[-17.20,1.51],[-16.94,2.38],[-16.80,3.50],[-16.46,4.47],
    [16.81,-3.16],[16.87,-1.03],[16.97,.92],[17.71,2.67],[17.73,4.18]],
  replacesBuildings: ['NL.IMBAG.Pand.0344100000016995'],
  description: 'Schuilkerk achter een classicistische lijstgevel aan de Oudegracht, met doorlopende stompe zaalkap en lage achterbouw.',
  realWorld: {address:'Oudegracht 270, Utrecht', monument:31084, facadeYear:1773, bagRegisteredYear:1450,
    groundNapM:groundNap, enclosedRoofNapM:19.52, maxAhnNapM:19.907},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/31084',
    'https://www.openmonumentendagutrecht.nl/openstellingen/doopsgezinde-kerk/',
    'https://commons.wikimedia.org/wiki/File:Oudegracht_270.JPG','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_westgevel_-_Utrecht_-_20236780_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000016995','https://www.ahn.nl/ahn-viewer'],
}});
