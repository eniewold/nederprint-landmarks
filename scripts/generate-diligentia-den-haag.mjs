import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'diligentia-den-haag';
const origin = [81181, 455330];
const angle = 25.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.68;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const outline = [[10.766,21.166],[4.802,21.149],[4.802,21.239],[1.931,21.231],
  [1.931,21.313],[-.671,21.306],[-.670,21.223],[-3.490,21.215],[-3.491,21.125],
  [-9.210,21.084],[-10.913,-18.662],[-10.982,-19.951],[-11.017,-20.615],[9.275,-22.604]];
const envelope = prism(outline,base,z(25));

function roof(plan, ...planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(plan,base,z(25))).intersect(envelope);
}
const level = (plan, nap) => roof(plan,[0,0,nap]);

// Het historische voorhuis aan het Lange Voorhout heeft een langskap achter het gebogen fronton.
const frontHouse = roof([[-9.556,14.509],[4.138,13.725],[10.619,13.856],
  [10.976,21.346],[-9.275,21.354]], [.010,-1.363,44.598],[-.007,1.644,-7.593]);
const frontSkylight = roof([[-9.055,14.622],[-8.950,16.090],[-7.526,16.372],[-6.701,14.514]],
  [-.036,.033,18.541]);
const innerWest = roof([[-10.184,-1.443],[-8.804,-2.116],[-7.186,-1.646],
  [-5.726,-1.800],[-5.352,8.589],[-9.756,8.607]],
  [1.114,-.025,21.894],[-1.349,.042,4.243]);
const upperWest = roof([[-9.762,8.451],[-5.333,8.424],[-5.150,14.555],[-9.491,14.940]],
  [.006,-.011,17.109]);

// De glazen foyer overspant de voormalige binnenplaats. De oostvleugel houdt een eigen zadeldak.
const foyer = roof([[-5.784,-.272],[2.990,-.489],[3.322,4.038],[4.334,6.646],[3.570,7.435],
  [3.809,10.580],[3.343,11.418],[4.023,13.716],[2.980,14.296],[-5.222,14.434]],
  [-.044,.002,17.538]);
const foyerLink = roof([[-5.814,-2.697],[-2.711,-2.740],[-.496,-2.287],[2.922,-1.248],
  [3.032,-.360],[-5.719,-.112]], [.003,-.019,12.625]);
const eastHouse = roof([[2.815,-1.219],[10.065,-.874],[10.592,14.064],[4.504,13.907],
  [3.222,11.389],[3.735,10.444],[3.493,7.392],[4.261,6.638]],
  [1.442,-.061,10.522],[-1.426,.064,29.268],[.028,-1.747,39.540]);
const eastSkylight = roof([[3.810,10.087],[4.942,7.739],[5.450,8.556],[5.498,9.295],
  [5.100,11.249]], [.004,-.001,17.872]);

// De vernieuwde toneeltoren grenst aan de Hoge Nieuwstraat, naast de lagere zaalkappen.
const stageTower = roof([[-11.073,-20.680],[-2.144,-21.539],[-1.036,-20.576],
  [-3.355,-20.195],[-2.625,-2.607],[-3.638,-2.596],[-6.583,-1.341],
  [-8.778,-2.036],[-8.985,-.287],[-9.699,.034],[-10.176,-1.444]], [-.0003,.002,22.532]);
const stageEastSlope = roof([[-3.434,-20.332],[-.877,-19.671],[-.458,-2.750],
  [-1.157,-2.735],[-.937,-2.136],[-2.721,-1.891]], [-1.070,.041,20.203]);
const stageBackSlope = roof([[-11.105,-20.826],[-2.056,-21.865],[-1.032,-20.535],
  [2.390,-17.756],[5.570,-18.002],[8.467,-21.286],[9.388,-21.366],[9.421,-22.651]],
  [.105,1.174,37.633]);

const hallMain = roof([[-1.098,-20.681],[-.551,-20.703],[2.459,-17.826],
  [2.965,-4.820],[-.061,-1.545],[-.533,-1.728]], [1.215,-.048,13.178]);
const hallSide = roof([[2.300,-17.877],[5.502,-18.195],[6.095,-5.560],[4.132,-5.956],[2.837,-4.918]],
  [-1.069,.041,20.202],[-.102,-1.161,-3.502],[.406,-.017,13.694]);
const hallEastWing = roof([[5.471,-18.041],[8.402,-21.450],[8.689,-13.528],[6.660,-13.391],
  [7.169,-7.444],[8.987,-5.641],[9.041,-4.814],[7.843,-3.224],[6.667,-4.128],[6.003,-4.981]],
  [-1.188,.05,24.462]);
const flatHallService = roof([[4.406,-1.835],[4.890,-4.239],[6.922,-4.219],[7.859,-3.292],
  [9.038,-4.844],[9.016,-5.556],[7.147,-7.426],[6.578,-13.493],[9.635,-13.696],
  [10.086,-.759],[6.015,-.492]], [-.026,-.04,15.554]);
const serviceShed = roof([[8.313,-21.481],[9.455,-21.557],[9.688,-13.550],[8.588,-13.539]],
  [.036,.005,13.256]);
const angledAtriumLink = roof([[-.153,-1.594],[2.796,-4.904],[3.543,-5.013],[3.444,-6.087],
  [6.127,-5.681],[6.709,-4.162],[3.931,-1.642],[2.967,-1.142]],
  [-.014,-1.182,11.273],[.079,1.467,24.008],
);
const lobbyService = roof([[3.661,-4.191],[4.998,-4.228],[4.451,-1.831],[5.281,-1.216],
  [4.131,-1.187],[3.821,-1.437]], [-.029,.015,16.341]);

// Lage dakranden en brede opbouwen, gemeten in de recente hoogtegegevens.
const roofDetails = [
  level([[-10.798,-20.508],[-2.317,-21.391],[-1.790,-20.520],[-10.688,-19.590]],23.153),
  level([[-9.621,-2.701],[-3.704,-2.672],[-2.678,-1.968],[-8.493,-1.528]],23.246),
  level(box(-2.513,-1.202,-6.007,-4.031),23.655),
  level(box(-7.835,-5.722,-8.200,-5.561),22.826),
];

const streetY = x => 21.114+.0044*x;
const rearY = x => -21.694-.0980*x;

function fascia(x0,x1,nap,width) {
  const section = (out, height, shift) => [
    [x0+shift,streetY(x0+shift)-.59,z(height)],[x1-shift,streetY(x1-shift)-.59,z(height)],
    [x1-shift,streetY(x1-shift)+out,z(height)],[x0+shift,streetY(x0+shift)+out,z(height)],
  ];
  return hull([...section(-.24,nap-width-.28,.02),...section(width,nap,0),
    ...section(width-.04,nap+.198,.024)]);
}

const entranceMouldings = [
  fascia(-9.166,10.711,8.646,.319),fascia(-9.153,10.735,15.441,.351),
  fascia(-.657,2.273,11.933,.382),fascia(-3.550,4.921,3.862,.291),
];

// Gebogen empirefronton met een doorlopend onderste lijstprofiel.
const pedimentBase = 15.650;
const pedimentWidth = 4.430;
const pedimentProfile = Array.from({length:11}, (_,i) => {
  const t = -1+i/5;
  return [.780+t*pedimentWidth,pedimentBase+2.130*(1-t*t)];
});
const pedimentSection = (offset, raise) => pedimentProfile.map(([x,nap]) =>
  [x,streetY(x)+offset,z(nap+raise)]);
const pediment = hull([...pedimentSection(-.884,0),...pedimentSection(.263,.092),
  [-3.650,streetY(-3.650)-.539,z(14.842)],
  [5.210,streetY(5.210)-.539,z(14.842)],
]);
const pedimentSill = fascia(-3.763,5.223,pedimentBase-.061,.391);

const portalPiers = [-3.062,4.620].map(x => hull([
  ...ring3(box(x-.372,x+.381,streetY(x)-.412,streetY(x)+.103),base),
  ...ring3(box(x-.365,x+.373,streetY(x)-.396,streetY(x)+.232),z(8.691)),
]));

function niche([x,y],[nx,ny],width,sill,shoulder,rise,depth) {
  const w = width/2;
  const section = [[-w,sill],[w,sill],[w,shoulder],[.70*w,shoulder+.78*rise],
    [0,shoulder+rise],[-.70*w,shoulder+.78*rise],[-w,shoulder]];
  const edge = (off,lift) => section.map(([across,nap]) =>
    [x+off*nx+across*ny,y+off*ny-across*nx,z(nap+(nap>=shoulder?lift:0))]);
  return hull([...edge(-depth,0),...edge(.55,depth+.57)]);
}

const cuts = [];
const bays = [-7.236,-4.579,-1.919,.773,3.453,6.133,8.805];
for (const [i,x] of bays.entries()) {
  const y = streetY(x);
  const doorway = i>=2 && i<=4;
  cuts.push(niche([x,y],[0,1],doorway?1.67:1.55,doorway?3.873:4.639,7.908,.091,.47),
    niche([x,y],[0,1],1.53,9.147,11.837,.077,.44));
  if(i!==3) cuts.push(niche([x,y],[0,1],1.38,13.381,14.598,.078,.379));
}
cuts.push(niche([.774,streetY(.774)],[0,1],1.22,13.196,14.683,.08,.23));
cuts.push(niche([-5.763,rearY(-5.763)],[-.098,-.995],5.24,3.916,9.743,.045,.58));
cuts.push(niche([3.315,rearY(3.315)],[-.098,-.995],1.46,3.985,6.53,.081,.42));
cuts.push(niche([5.589,rearY(5.589)],[-.098,-.995],1.03,7.227,9.057,.115,.27));

const rearSign = hull([
  ...ring3(box(-4.15,-3.15,rearY(-3.60)+.125,rearY(-3.60)-.034),z(10.03)),
  ...ring3(box(-4.19,-3.12,rearY(-3.60)+.152,rearY(-3.60)-.326),z(11.02)),
  ...ring3(box(-4.17,-3.13,rearY(-3.60)+.129,rearY(-3.60)-.312),z(22.727)),
]);

const building = union([level(outline,10.72),frontHouse,frontSkylight,innerWest,upperWest,
  foyer,foyerLink,eastHouse,eastSkylight,stageTower,stageEastSlope,stageBackSlope,hallMain,
  hallSide,hallEastWing,flatHallService,serviceShed,angledAtriumLink,lobbyService,
  ...roofDetails,...entranceMouldings,pediment,pedimentSill,...portalPiers,rearSign])
  .subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Diligentia (Den Haag)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-9.683,22.482],[-7.881,22.513],[-6.036,22.523],[-4.174,22.571],
    [-2.349,22.616],[-.501,22.639],[1.386,22.668],[3.236,22.704],[5.089,22.724],
    [6.955,22.739],[8.809,22.721],[10.654,22.719],[-9.334,-22.419],[-7.412,-22.590],
    [-5.457,-22.852],[-3.508,-23.067],[-1.505,-23.265],[.467,-23.478],[2.461,-23.601],
    [4.465,-23.853],[6.433,-24.051],[8.389,-24.262]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000240683'],
  description:'Haags cabarettheater met empirefronton aan het Lange Voorhout, de overkapte foyer en de vernieuwde toneeltoren aan de Hoge Nieuwstraat.',
  realWorld:{address:'Lange Voorhout 5, Den Haag',builtYearBAG:1650,facadeYear:1810,
    auditoriumYear:1853,renovationYear:2004,rijksmonument:17675,groundNapM:groundNap,
    bagFootprintM2:862.7,highestRoofPointNapM:23.655,frontRidgeNapM:20.97},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/17675',
    'https://hve-architecten.nl/projecten/theater-diligentia/',
    'https://bernsarchitectuur.nl/portfolio/restauratie-en-nieuwe-foyer-voor-theater-diligentia/',
    'https://www.architectuur.nl/project/diligentia-verbouwd-tot-intiem-stadstheater/',
    'https://commons.wikimedia.org/wiki/Category:Diligentia_(The_Hague)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000240683',
    'https://www.ahn.nl/ahn-viewer'],
}});
