import { box, downFaces, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'stadsgehoorzaal-kampen';
const origin = [190762, 508014];
const angle = 21.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.22;
const base = -.6875;
const h = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0166100000013550';

function rectangle(x0, x1, y0, y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -h(c)/n);
  }, prism(outline, floor, h(25)));
}

function block(x0, x1, y0, y1, nap, floor = base) {
  return box(x0,y0,floor,x1,y1,h(nap));
}

function face(start, end) {
  const size = Math.hypot(end[0]-start[0],end[1]-start[1]);
  return {x:start[0],y:start[1],tx:(end[0]-start[0])/size,ty:(end[1]-start[1])/size};
}

function recess({x,y,tx,ty}, u, w, sill, spring, rise, depth) {
  const r = w / 2;
  const arch = rise ? [[r,spring],[.866*r,spring+.5*rise],[.5*r,spring+.866*rise],
    [0,spring+rise],[-.5*r,spring+.866*rise],[-.866*r,spring+.5*rise],[-r,spring]]
    : [[r,spring],[-r,spring]];
  return prism([[-r,sill],[r,sill],...arch].map(([a,b])=>[a,h(b)]), -depth, .78)
    .transform([tx,ty,0,0, 0,0,1,0, ty,-tx,1.31,0, x+u*tx,y+u*ty,0,1]);
}

// Eén actuele BAG-contour bevat zowel de gehoorzaal als de voormalige school.
// De gekartelde zuidmuur sluit aan op het afzonderlijke kloostercomplex.
const outline = [[-20.38,14.96],[-20.48,-.67],[-20.96,-.68],[-21.01,-11.45],
  [-20.15,-11.28],[-20.37,-17.18],[-21.43,-17.35],[-20.21,-18.28],
  [-14.91,-18.13],[-14.93,-17.14],[-13.87,-17.12],[-13.79,-18.12],
  [-9.33,-17.92],[-9.30,-16.90],[-8.18,-16.89],[-8.15,-17.88],
  [-3.71,-17.84],[-3.70,-16.80],[-2.59,-16.75],[-2.50,-17.80],
  [1.82,-17.64],[1.86,-16.59],[3.02,-16.54],[3.07,-17.60],[5.01,-15.90],
  [4.94,-13.46],[19.67,-13.24],[19.65,4.13],[27.02,4.08],[27.02,14.93],
  [18.40,14.94],[18.41,14.50],[11.28,14.48],[11.23,14.83],
  [7.15,14.81],[7.14,14.48],[.02,14.49],[.03,14.93]];

// Burgwal: middenrisaliet met gemeten frontonnok, met eigen kappen op beide zijtraveeën.
const frontCentre = roofed(rectangle(-21.22,-9.62,-11.62,-.06),
  [[-.004,.374,20.06],[-.004,-.374,15.59]]);
const frontWide = roofed(rectangle(-20.62,-9.22,-.93,15.17),
  [[.810,0,26.75],[-.806,0,1.93],[0,0,13.25]]);
const frontNarrow = roofed(rectangle(-21.55,-8.94,-18.48,-10.98),
  [[.880,0,27.66],[-.742,0,2.77],[0,0,14.06]]);
const frontGutter = block(-20.52,-9.1,-18.45,15.1,9.76);
const frontDormers = [
  roofed(rectangle(-19.68,-15.87,9.96,15.12),[[1.03,-.12,31.12],[0,0,12.72]]),
  roofed(rectangle(-15.27,-11.59,10.48,15.17),[[-.945,-.26,3.54],[0,0,12.41]]),
  block(-13.70,-10.88,-15.26,-12.88,13.10),
];

// Zaal met brede schildkap naast de lagere verbindingsbouw en de platte toneeltoren.
const hall = roofed([[-9.88,-17.96],[5.15,-17.88],[5.32,-13.63],[9.54,-13.52],
  [9.56,.36],[-9.85,.22]],[[.009,-.766,10.90],[.010,.768,21.64],
  [.715,.033,18.19]]);
const link = block(-9.85,9.66,-1.23,5.95,11.08);
const stage = roofed(rectangle(9.02,19.87,-13.6,4.3),[[-.007,.001,13.55]]);
const stageUpper = [
  block(1.57,5.61,-4.21,-.54,14.03),
  prism([[1.61,-2.05],[5.65,-2.06],[5.85,-.59],[9.46,-.57],[9.37,1.67],
    [4.09,1.55],[3.73,2.17],[1.61,1.86]], h(10.77), h(15.21)),
  prism([[11.66,.86],[15.96,.68],[17.31,1.49],[17.09,3.53],[13.74,2.97],
    [11.61,2.63]], h(12.75),h(16.13)),
];

// Nieuwe Markt: schildkap van de voormalige school met een knik in het
// zuidelijke dakschild en twee naar het plein gerichte dakkapellen.
const school = roofed(rectangle(-8.66,27.25,3.62,15.14),[
  [0,.991,9.81],[0,.370,14.35],[0,-.415,22.34],
  [1.59,0,27.06],[-1.60,0,56.67],
]);
const schoolEave = block(-8.26,27.12,5.26,15.07,13.68);
const schoolDormers = [
  roofed(rectangle(-6.48,-2.22,10.65,14.68),[[0,-.48,23.13],[0,0,17.35]]),
  roofed(rectangle(19.15,24.28,10.68,14.69),[[0,-.56,24.70],[0,0,17.45]]),
];
const innerDormer = roofed(rectangle(-6.60,-4.44,2.83,6.52),[[0,.54,11.95]]);
const mask = prism(outline,base-.5,h(25));
const mass = union([frontCentre,frontWide,frontNarrow,frontGutter,...frontDormers,
  hall,link,stage,...stageUpper,school,schoolEave,...schoolDormers,innerDormer]).intersect(mask);

// De uitkragende gevellijsten krijgen een oplopende onderzijde.
function belt(from, to, wallA, wallB, nap, projection) {
  const panel = face(from,to);
  const width = Math.hypot(to[0]-from[0],to[1]-from[1]);
  return prism([[wallA,h(nap-.59)],[-projection,h(nap)],[.18,h(nap+.40)],
    [wallB,h(nap+.40)]],0,width).transform([
    panel.ty,-panel.tx,0,0, 0,0,1,0, panel.tx,panel.ty,0,0, panel.x,panel.y,0,1,
  ]);
}

const facadeBelts = [
  belt([-20.98,-.84],[-21.03,-11.28],.26,.28,9.43,.27),
  belt([-20.40,14.78],[-20.50,-.51],.26,.28,8.94,.25),
  belt([-20.19,-11.61],[-20.34,-16.90],.28,.29,8.94,.24),
];

const detail = [];
const centre = face([-20.96,-.68],[-21.01,-11.45]);
for (const u of [2.28,5.47,8.52]) {
  detail.push(recess(centre,u,1.63,2.38,4.23,.84,.49),
    recess(centre,u,1.49,10.62,13.39,.69,.41));
}
const wide = face([-20.38,14.96],[-20.48,-.67]);
for (const u of [2.31,5.19,9.82,12.72]) {
  detail.push(recess(wide,u,1.27,3.41,5.85,.64,.41));
}
const narrow = face([-20.15,-11.28],[-20.37,-17.18]);
for (const u of [1.39,4.12]) {
  detail.push(recess(narrow,u,1.25,3.39,5.87,.63,.40));
}
const market = face([27.02,14.93],[-8.61,14.93]);
for (const u of [1.91,4.30,6.70,10.23,12.87,15.32,20.98,23.37,25.93,30.01,32.14,34.49]) {
  detail.push(recess(market,u,1.12,3.41,5.89,.38,.72),
    recess(market,u,1.13,7.36,9.89,.38,.70));
}
detail.push(recess(market,18.16,1.46,2.57,5.91,.73,.68));
const main = union([mass,...facadeBelts]).subtract(union(detail));
const unsupported = downFaces(main,base);
console.log('Overhang',unsupported,'verbonden delen',main.decompose().length,'genus',main.genus());
if (unsupported.length || main.decompose().length !== 1 || main.genus() !== 0) {
  throw new Error('Controleer de dakvoet, platte toneeltoren en gevelnissen.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',main]], catalog:{
    name:'Stadsgehoorzaal (Kampen)', origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[-22.06,-16.32],[-22.38,-11.49],[-22.32,-6.62],[-22.24,-1.96],
      [-21.82,3.39],[-21.74,8.66],[-21.81,13.27],[-19.60,16.75],[-15.17,16.92],
      [-10.54,16.83],[-6.13,16.66],[-1.77,16.78],[2.65,16.80],[7.22,16.69],
      [11.79,16.76],[16.27,16.91],[21.03,16.71],[25.80,16.73],[28.68,15.23],
      [28.54,10.44],[28.56,6.37]],
    replacesBuildings:[bag],
    description:'Stadsgehoorzaal aan de Burgwal met neoclassicistische voorgevel, schildkappen, het platte toneelhuis en de voormalige school aan de Nieuwe Markt.',
    realWorld:{
      address:'Burgwal 84, Kampen', schoolHistoricAddress:'Nieuwe Markt 7, Kampen',
      bagRegisteredYear:1891, openedYear:1891, stageTowerBuiltYear:1974,
      monumentNumber:512043, schoolMonumentNumber:512044, monumentComplexNumber:512042,
      groundNapM:groundNap, bagFootprintM2:1322.23, roofRidgeAhn4NapM:18.1,
      sourceAhn4HighestReturnNapM:19.223, stageFlatRoofNapM:13.45,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/complexen/512042',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/512043',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/512044',
      'https://pbta.nl/projecten/stadsgehoorzaal-kampen/',
      'https://www.brugnieuws.nl/nieuws/algemeen/371771/restauratie-toneeltoren-stadsgehoorzaal-gereed',
      'https://kampen-live.nl/2026/06/30/nieuwe-markt-in-kampen-grotendeels-gereed-plein-blijft-deels-afgesloten-tot-oktober/',
      'https://commons.wikimedia.org/wiki/Category:Stadsgehoorzaal,_Kampen',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0b2fcf38-09ba-5ad1-bcc4-833031248f40',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000013550',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
