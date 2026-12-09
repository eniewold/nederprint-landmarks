import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-veen';
const origin = [135682, 421259];
const angle = 3.1 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.05;
const base = -.5;
const z = nap => nap - groundNap;

// Dakhellingen uit AHN en 3D BAG (TU Delft/3DGI, CC BY 4.0).
function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a / n,b / n,-1 / n], -z(c) / n);
  }, prism(outline,base,z(36)));
}

function gable(outline, centre, ridge, pitch) {
  return roofed(outline, [[0,pitch,ridge - pitch * centre],[0,-pitch,ridge + pitch * centre]]);
}

function loft(low, high, bottom, top) {
  return hull([...ring3(low,z(bottom)),...ring3(high,z(top))]);
}

const axis = .58;
const ridge = 14.11;
const westBay = gable(rect(-14.65,-3.91,-8.13,4.62),axis,ridge,1.40);
const nave = gable(rect(-8.17,-3.77,3.83,4.58),axis,ridge,1.40);
const choir = gable(rect(3.76,-3.54,14.18,4.72),axis,ridge,1.39);
const choirGable = gable(rect(13.92,-3.49,14.20,4.71),axis,14.37,1.43);

// De dwarsarm heeft aan de westzijde een knik in het dakvlak en een
// westelijk lager dakvlak. De nok loopt naar het zuidoosten.
const southArm = roofed([[-.93,-3.46],[7.20,-3.46],[7.34,-11.19],[-.50,-11.46]],
  [[.938,.066,10.313],[-1.035,-.082,16.244]]);
const southAisle = roofed([[-3.57,-3.38],[-.16,-3.31],[.32,-11.40],[-3.00,-11.63]],
  [[.522,.034,10.141]]);
const southGable = roofed([[-.49,-11.47],[7.34,-11.20],[7.34,-10.93],[-.50,-11.20]],
  [[.938,.066,10.64],[-1.035,-.082,16.57]]);

// De noordelijke consistorie: oud oostdeel met doorgang en westelijke
// uitbreiding volgens de actuele luchtfoto en BAG-voetafdruk.
const northPassage = roofed(rect(3.58,4.45,9.045,6.51),[[.012,-1.03,13.13]]);
const oldConsistory = gable(rect(1.76,6.25,9.32,11.23),8.95,9.75,1.24);
const newConsistory = gable(rect(-4.60,6.24,1.79,11.19),8.76,9.66,1.20);

const towerFoot = rect(-20.78,-2.83,-13.80,4.23);
const lowerTower = rect(-20.74,-2.81,-13.86,4.18);
const upperTower = rect(-20.69,-2.77,-13.92,4.13);
const upperCornice = rect(-20.85,-2.94,-13.76,4.30);
const lowerCornice = rect(-20.84,-2.91,-13.76,4.28);
const squareEave = rect(-20.79,-2.88,-13.82,4.25);
const shoulder = circle([-17.36,.63],1.90,8,Math.PI / 8);
const needle = circle([-17.36,.61],.68,8,Math.PI / 8);
const tower = union([
  prism(towerFoot,base,z(9.43)),
  loft(towerFoot,lowerTower,9.33,9.90),
  prism(lowerTower,z(9.82),z(16.74)),
  loft(lowerTower,lowerCornice,16.48,16.76),
  loft(lowerCornice,upperTower,16.76,16.97),
  prism(upperTower,z(16.94),z(22.40)),
  loft(upperTower,upperCornice,22.17,22.51),
  loft(upperCornice,squareEave,22.51,22.71),
  loft(squareEave,shoulder,22.69,24.49),
  loft(shoulder,needle,24.47,29.24),
  hull([...ring3(needle,z(29.22)),[-17.46,.57,z(31.46)]]),
]);

// Een klein entreeportaal aan de torenvoet. De twee dakkapellen aan de
// zuidkant blijven binnen de hellende dakvlakken.
const westEntry = gable(rect(-22.07,-.71,-20.56,1.95),.62,6.85,1.12);
const dormers = [-4.25,10.03].map(x =>
  roofed(rect(x - .53,-2.32,x + .53,-1.08),
    [[1.20,0,12.28 - 1.20 * x],[-1.20,0,12.28 + 1.20 * x],[0,1.28,14.32]]));

function buttress([x,y], [nx,ny], width, projection, shoulderNap) {
  const edge = (depth, height) => [-width / 2,width / 2].map(s =>
    [x + nx * depth - ny * s,y + ny * depth + nx * s,z(height)]);
  return hull([
    ...edge(-.25,groundNap + base),...edge(projection,groundNap + base),
    ...edge(projection,shoulderNap - .87),...edge(-.25,shoulderNap),
  ]);
}
const supports = [
  buttress([-2.94,-11.48],[-.28,-.96],.99,.63,8.48),
  buttress([7.24,-11.16],[.27,-.96],.98,.65,9.75),
  buttress([14.16,-3.38],[.707,-.707],.95,.59,8.60),
  buttress([14.10,4.62],[.707,.707],.95,.60,8.64),
];

function recess([x,y], [nx,ny], profile, depth) {
  const ring = (dist, lift) => profile.map(([s,h]) =>
    [x + nx * dist - ny * s,y + ny * dist + nx * s,z(h + lift)]);
  return hull([...ring(-depth,0),...ring(.37,depth + .43)]);
}
function arch(at, normal, width, sill, spring, tip, depth, round = true) {
  const w = width / 2;
  const mid = round
    ? [[.75 * w,spring + .66 * (tip - spring)],[0,tip],[-.75 * w,spring + .66 * (tip - spring)]]
    : [[0,tip]];
  return recess(at,normal,[[-w,sill],[w,sill],[w,spring],...mid,[-w,spring]],depth);
}

const openings = [
  arch([-22.07,.62],[-1,0],1.33,3.13,5.43,5.96,.41),
  arch([14.18,.58],[1,0],1.55,4.65,7.88,9.40,.44,false),
  arch([3.80,-11.31],[0,-1],2.08,4.92,8.20,9.64,.42,false),
  arch([.09,-11.49],[0,-1],1.20,4.71,7.20,8.19,.40,false),
  arch([9.90,-3.53],[0,-1],1.36,4.60,7.03,8.16,.41,false),
  arch([12.53,-3.51],[0,-1],1.26,4.65,7.03,8.09,.40,false),
  arch([-4.59,8.72],[-1,0],1.13,4.04,5.85,6.30,.32),
  arch([9.32,8.80],[1,0],1.25,4.16,6.01,6.43,.34),
];
for (const x of [-11.21,-8.12,-4.76,-1.60,1.19]) {
  openings.push(arch([x,4.59],[0,1],.87,5.68,7.34,7.85,.29));
}
for (const x of [-10.91,-7.87,-4.98]) {
  openings.push(arch([x,-3.80],[0,-1],1.16,4.95,7.00,7.76,.36));
}
for (const x of [-2.84,.22,4.23,7.33]) {
  openings.push(arch([x,11.20],[0,1],1.07,4.20,5.78,6.28,.32));
}
for (const [[cx,cy],[nx,ny]] of [
  [[-20.69,.67],[-1,0]],[[-13.92,.67],[1,0]],
  [[-17.35,-2.77],[0,-1]],[[-17.35,4.13],[0,1]],
]) {
  for (const shift of [-.60,.60]) {
    const at = [cx - ny * shift,cy + nx * shift];
    openings.push(arch(at,[nx,ny],.91,17.41,19.37,19.92,.40));
  }
  openings.push(arch([cx,cy],[nx,ny],1.50,12.82,14.24,15.00,.30));
}
for (const [at,normal] of [
  [[-20.69,.67],[-1,0]],[[-17.35,-2.77],[0,-1]],[[-17.35,4.13],[0,1]],
]) openings.push(recess(at,normal,circle([0,21.10],.78,14),.25));

const church = union([westBay,nave,choir,choirGable,southArm,southAisle,southGable,northPassage,
  oldConsistory,newConsistory,tower,westEntry,...dormers,...supports]).subtract(union(openings)).simplify(.00015);
const unsupported = downFaces(church,base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({
    status: church.status(), genus: church.genus(), parts: church.decompose().map(part => part.boundingBox()), unsupported,
  }));
}
await writeLandmark({
  slug, base, nodes: [['building:kerk-en-westtoren',church]],
  catalog: {
    name: 'Hervormde Kerk (Veen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23,0],[-19,7],[-19,-8],[-4,14],[0,-15],[18,0],[16,-9]],
    replacesBuildings: ['NL.IMBAG.Pand.0738100000003201','NL.IMBAG.Pand.0738100000003202'],
    description: 'Middeleeuws schip en rechtgesloten koor, brede zuidelijke dwarsarm, noordelijke consistorie en vierkante westtoren met ingesnoerde spits.',
    realWorld: {
      address: 'Grotestraat 19 en 21, Veen',monumentNumber: 6822,groundNapM:groundNap,
      naveRidgeNapM:ridge,towerShoulderNapM:22.71,towerPeakNapM:31.46,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6822',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=22',
      'https://www.hervormdveen.nl/assets/files/beleidsplan.pdf',
      'https://commons.wikimedia.org/wiki/Category:Exterior_of_Hervormde_Kerk_(Veen)',
      'https://www.gemeentealtena.nl/fileadmin/Altena_bestanden/Afbeeldingen/Gemeentepagina/Gemeentepagina_2024/10_oktober_2024/GemPag_Altena_wk_42_-_17_oktober_2024.pdf#page=4',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000003201',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000003202',
    ],
  },
});
