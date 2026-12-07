import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilig-hartkerk-maarssen';
const origin = [131234, 461399];
const angle = 38.72 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.274;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(60)));
}

function arch([x, y], along, inner, width, sill, head, depth = 0.37) {
  const r = width / 2;
  const profile = [
    [-r,sill],[r,sill],[r,head-1.42*r],[0.59*r,head-0.77*r],[0,head],
    [-0.59*r,head-0.77*r],[-r,head-1.42*r],
  ];
  return hull(profile.flatMap(([offset, nap]) => [-0.27, depth].map(d =>
    [x + offset * along[0] + d * inner[0], y + offset * along[1] + d * inner[1], relative(nap)])));
}

// Dakvlakken in meters NAP, passend op het plaatselijke stelsel van BAG en 3DBAG.
const naveRoof = [[-0.005,1.431,33.77],[-0.006,-1.424,19.323]];
const nave = roofed(rect(-27.55,-10.16,14.9,0.98),naveRoof);
const southAisle = roofed(rect(-27.49,-14.94,1.87,-9.88),[[0.001,0.676,20.666]]);
const northAisle = roofed(rect(-27.49,0.52,1.72,4.78),[[-0.002,-0.682,13.821]]);
const southFrontChapel = roofed([[-27.56,-9.61],[-21.45,-9.61],[-21.45,-14.45],
  [-23.09,-16.13],[-25.93,-16.13],[-27.56,-14.61]],
  [[0,1.75,39.75],[1.44,0,50.43],[-1.40,0,-18.04]]);
const northFrontChapel = roofed([[-27.69,-1.43],[-21.68,-1.43],[-21.68,3.98],[-22.89,5.28],
  [-26.18,5.28],[-27.69,3.90]],[[0,-1.64,17.92],[1.44,0,50.43],[-1.38,0,-17.35]]);

const crossRoof = [[1.588,-0.017,17.38],[-1.608,0.007,35.802]];
const southTransept = roofed([[1.33,-5],[1.33,-14.96],[3.69,-17.27],[7.29,-17.27],
  [9.99,-14.68],[10.72,-5]], [...crossRoof,[0,1.34,45.46],
  [0.89,1.06,38.41],[-0.94,1.05,48.06]]);
const northTransept = roofed([[1.22,-5.22],[10.14,-5.22],[10.14,4.55],[7.46,7.77],
  [3.77,7.85],[1.22,5.67]], [...crossRoof,[0,-1.47,30.52],
  [0.88,-1.09,24.33],[-0.91,-1.08,34.33]]);
const choir = roofed([[7.1,-10.31],[17.5,-10.29],[20.5,-7.19],[20.51,-3.39],
  [17.51,-0.29],[15.33,1.08],[7.1,1.08]],
  [...naveRoof,[-1.067,0.862,47.328],[-1.106,-0.843,39.374]]);
const southSacristy = roofed([[9.27,-8.71],[9.45,-13.55],[9.90,-14.68],[12.68,-14.79],
  [14.03,-12.47],[13.46,-10.35],[13.56,-8.68]],
  [[-0.566,1.141,33.543],[0.38,-1.38,-1.65],[-1.30,0.02,31.39]]);
const northSacristy = roofed([[4.33,5.02],[8.95,5.02],[10.26,7.78],[10.01,10.48],
  [7.54,11.06],[5.49,9.33]],
  [[0.397,-1.322,22.011],[-1.30,0.347,20.487],[0,0,14.68]]);

// Het BAG-pand bevat ook de gedraaide pastorie en het lagere verbindingsdeel.
const pastorie = roofed([[-10.19,19.47],[-3.97,30.98],[11.62,22.75],[5.45,11.44]],
  [[0.809,1.522,-11.106],[-0.821,-1.51,53.955],[1.446,-0.779,40.179],
    [-1.57,0.858,9.236],[0,0,13.70]]);
const pastorieBay = roofed([[0.71,27.34],[3.46,25.89],[6.34,25.52],[6.79,26.45],
  [4.15,29.59],[1.44,28.13]],[[0,0,7.53],[-0.22,-0.60,24.20]]);
const pastorieExtension = prism([[8.23,18.34],[11.62,16.48],[14.14,21.19],[10.46,23.03]],base,relative(6.56));
const connector = roofed([[-4.98,3.55],[4.5,2.1],[12.10,0.68],[17.71,0.21],
  [18.96,4.84],[5.62,11.36],[5.10,12.59],[-2.63,15.46],[-3.77,13.23],
  [-1.44,12.00],[-4.47,5.80],[-4.98,5.87]],[[-0.03,0.001,4.828]]);
const eastWing = roofed([[17.01,1.70],[25.54,-2.73],[28.06,2.29],[19.81,6.56]],
  [[-0.694,-1.369,28.543],[0.643,1.304,-7.018],[1.307,-0.699,-15.585],[-1.434,0.704,44.265]]);

// De torenspits volgt AHN en het profiel op foto's van de Breedstraat.
const tower = box(-30.27,-9.37,base,-22.34,-1.21,relative(32.78));
const towerCentre = [-26.27,-5.34];
const spireProfile = [[4.13,32.62],[3.38,36.57],[2.52,40.68],[1.62,46.13],[0.61,52.26],[0,55.25]];
const eavesPitch = hull([
  ...ring3(rect(-30.16,-9.24,-22.46,-1.34),relative(32.65)),
  ...ring3(circle(towerCentre,3.83,8,Math.PI/8),relative(34.15)),
]);
const spire = union(spireProfile.slice(1).map(([upperRadius, upperNap], index) => {
  const [radius, lowerNap] = spireProfile[index];
  const lower = ring3(circle(towerCentre,radius,8,Math.PI/8),relative(lowerNap));
  const upper = upperRadius ? ring3(circle(towerCentre,upperRadius,8,Math.PI/8),relative(upperNap)) :
    [[...towerCentre,relative(upperNap)]];
  return hull([...lower,...upper]);
}));
const towerButtresses = [];
for (const x of [-31.36,-23.51]) {
  for (const y of [-10.03,-2.35]) {
    const toe = rect(x,y,x+1.65,y+1.69);
    const top = rect(x+0.29,y+0.28,x+1.43,y+1.44);
    const mid = rect(x+0.15,y+0.15,x+1.51,y+1.55);
    towerButtresses.push(hull([...ring3(toe,base),...ring3(toe,relative(10.21)),
      ...ring3(mid,relative(18.64)),...ring3(top,relative(32.82))]));
  }
}

const buttresses = [];
for (const x of [-21.82,-16.06,-10.34,-4.59,0.49]) {
  buttresses.push(roofed(rect(x-0.39,-16.01,x+0.40,-14.69),[[0,1.41,30.76]]));
  buttresses.push(roofed(rect(x-0.39,-13.27,x+0.40,-10.07),[[0,1.46,34.41]]));
}
for (const x of [-20.83,-16.93,-10.35,-4.74]) {
  buttresses.push(roofed(rect(x-0.49,4.51,x+0.49,5.93),[[0,-1.37,16.02]]));
  buttresses.push(roofed(rect(x-0.40,0.82,x+0.40,3.18),[[0,-1.83,20.80]]));
}
for (const [x,y,a,b,c] of [
  [1.32,-14.81,0.8,0.6,22.5],[3.71,-17.18,0.3,1.46,42.1],
  [7.21,-17.19,-0.3,1.46,46.08],[9.80,-14.85,-0.8,0.6,30.57],
  [3.69,7.67,0.58,-1.16,24.80],[7.41,7.70,-0.58,-1.16,31.20],
]) {
  buttresses.push(roofed(rect(x-0.37,y-0.40,x+0.37,y+0.40),[[a,b,c]]));
}

const recesses = [
  arch([-30.27,-5.33],[0,1],[1,0],3.08,1.63,8.38,0.61),
  arch([-30.27,-5.33],[0,1],[1,0],2.96,9.95,16.75,0.43),
  arch([5.47,-17.27],[1,0],[0,1],2.04,6.77,14.98,0.44),
  arch([-24.56,-16.13],[1,0],[0,1],1.37,2.13,5.25),
  arch([-24.56,-16.13],[1,0],[0,1],1.47,5.73,9.38),
  arch([20.50,-5.31],[0,1],[-1,0],1.32,7.95,14.81,0.45),
];
for (const x of [-19.0,-13.25,-7.5,-2.05]) {
  recesses.push(arch([x,-14.94],[1,0],[0,1],1.53,3.60,8.45));
}
for (const x of [-18.88,-13.63,-7.55]) {
  recesses.push(arch([x,4.78],[1,0],[0,-1],1.46,4.10,8.36));
}
for (const x of [-19.0,-13.25,-7.5,-2.05]) {
  recesses.push(arch([x,-10.16],[1,0],[0,1],1.67,15.16,18.79));
}
for (const x of [-18.88,-13.63,-7.55,-2.05]) {
  recesses.push(arch([x,0.98],[1,0],[0,-1],1.67,15.05,17.61));
}
for (const [x,y,along,inside] of [
  [-30.27,-5.33,[0,1],[1,0]],
  [-26.28,-9.37,[1,0],[0,1]],[-26.28,-1.21,[1,0],[0,-1]],
]) {
  for (const offset of [-1.82,0,1.82]) {
    const position = [x+along[0]*offset,y+along[1]*offset];
    recesses.push(arch(position,along,inside,1.11,21.80,31.30,0.42));
  }
}

const church = union([nave,southAisle,northAisle,southFrontChapel,northFrontChapel,
  southTransept,northTransept,choir,southSacristy,northSacristy,pastorie,pastorieBay,
  pastorieExtension,connector,eastWing,tower,eavesPitch,spire,
  ...towerButtresses,...buttresses]).subtract(union(recesses));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({genus:church.genus(),sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Heilig Hartkerk (Maarssen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.4,-12.6],[-29.0,-15.95],[-25.6,-16.9],[-21.3,-17],[-16.88,-16.92],
    [-12.5,-17],[-8.13,-17.03],[-3.67,-17],[1.18,-16.65],[3.43,-18.1],[7.55,-18.21],
    [12.69,-15.60],[16.21,-12.56],[19.43,-10.01],[21.52,-6.91],[21.7,-3.63],
    [25.87,-3.68],[29.02,2.65],[20.36,7.56],[16.41,9.42],[13.22,15.55],[15.06,21.42]],
  replacesBuildings:['NL.IMBAG.Pand.0333100000016928'],
  description:'Neogotische driebeukige kruisbasiliek met westtoren, polygonale dwarspandarmen en koor, met de aangebouwde pastorie aan de Vecht.',
  realWorld:{address:'Breedstraat 3, Maarssen',monument:524859,construction:'1884–1885',
    architect:'Alfred Tepe',bagFootprintM2:1370.57,groundNapM:groundNap,naveRidgeNapM:26.6,
    highestAHNNapM:55.074,spireTopNapM:55.25},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/524859',
    'https://monumentenregister.cultureelerfgoed.nl/complexen/524857',
    'https://www.vriendenheilighartkerkmaarssen.nl/historie-kerk.html',
    'https://commons.wikimedia.org/wiki/Category:Heilig_Hartkerk,_Maarssen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0333100000016928',
    'https://www.ahn.nl/ahn-viewer'],
}});
