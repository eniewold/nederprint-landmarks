import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-nieuwe-kolk';
const origin = [233602,557054];
const xAxis = [1,0];
const groundNap = 11.16;
const base = -1.05;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));
const outline = [[37.259,32.144],[-2.226,76.754],[-16.558,75.575],[-33.192,74.206],
  [-40.779,73.582],[-41.641,46.111],[-42.166,29.376],[-52.591,29.706],
  [-68.304,30.187],[-67.194,15.347],[-68.121,8.594],[-71.191,-13.751],
  [-36.419,-14.854],[-13.372,-15.604],[21.833,-16.731],[21.287,-36.954],
  [37.643,-37.455],[37.209,-54.542],[58.12,-55.183],[57.464,-76.095],
  [63.739,-76.328],[64.385,-55.375],[80.68,-55.874],[81.839,-18.231],
  [66.077,-.416],[62.006,4.185]];
const envelope = prism(outline,base,z(44));
const wallTo = (plan,nap) => prism(plan,base,z(nap)).intersect(envelope);

function shed(plan,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return prism(plan,base,z(43)).trimByPlane([a/size,b/size,-1/size],-z(c)/size).intersect(envelope);
}

// Theater, bioscoop en bibliotheek behoren met de woonvleugels tot één BAG-pand.
const floor = wallTo(outline,14.74);
const westWing = shed([[-72.1,-13.91],[-54.53,-14.58],[-53.79,-10.51],[-54.48,-9.6],
  [-52.03,29.81],[-68.53,30.54]],[-.004,0,26.382]);
const westGlazedLink = shed([[-54.65,-13.97],[-53.56,-10.48],[-50.25,19.24],
  [-50.42,21.78],[-52.64,21.94]], [.021,-.002,18.76]);
const southLibrary = shed([[20.82,-37.16],[37.59,-37.62],[37.08,-54.85],[55.67,-55.41],
  [56.29,-32.46],[25.77,-17.88],[22.24,-16.39]], [.006,.004,21.88]);
const canalGallery = shed([[57.01,-76.51],[64.05,-76.76],[65.05,-55.48],[81.34,-56.2],
  [82.39,-18.23],[65.05,-36.65],[55.84,-32.36],[55.12,-55.36]], [.002,0,20.164]);

// Het driehoekige foyeruiteinde aan het Pelinckhof loopt in de diagonale gevel over.
const culturalDeck = [[-44.72,-15.07],[22.4,-16.98],[25.65,-18.45],[64.80,-36.85],
  [82.49,-18.23],[42.62,26.34],[31.68,16.0],[23.69,25.81],[12.35,38.39],
  [3.58,50.06],[-3.5,58.11],[-5.58,56.84],[-5.31,50.41],[-16.26,52.35],
  [-27.17,51.17],[-39.33,51.59],[-40.13,49.05],[-41.99,25.79],[-44.96,-11.35]];
const culture = shed(culturalDeck,[.00045,-.00068,25.877]);

const auditorium = shed([[-12.17,-5.51],[14.58,-6.32],[15.42,20.87],[-11.26,22.02]],
  [-.0008,-.00035,27.734]);
const auditoriumFold = shed([[14.49,-6.20],[17.22,-6.48],[18.22,23.41],[-1.42,24.27],
  [-2.60,21.64],[15.04,20.82]],[-.004,-.165,30.24]);
const skylight = shed([[-3.21,-9.12],[53.72,-10.98],[53.92,-7.42],[-3.53,-5.53]], [.006,.181,27.892]);

const flyPlan = [[-29.636,-4.812],[-12.047,-5.351],[-11.022,26.084],[-28.656,26.669]];
const flyTower = hull([...ring3(flyPlan,base),...section(flyPlan,39.58),
  ...section([[-29.489,-4.675],[-12.180,-5.217],[-11.157,25.941],[-28.516,26.508]],39.87)]);
const flyEquipment = hull([...section(box(-22.264,-20.655,7.218,8.844),39.73),
  ...section(box(-22.093,-20.837,7.393,8.665),40.94)]);

// Woonvleugel langs de knik om de lager gelegen, open daktuin.
const court = [[-40.94,49.49],[-26.91,50.81],[-18.02,51.79],[-16.57,53.42],
  [-11.42,50.09],[-5.55,49.62],[-5.12,56.03],[-6.05,61.61],[-7.88,62.94],
  [-19.45,61.22],[-30.19,60.09],[-41.32,58.69]];
const courtDeck = shed(court,[-.004,-.018,18.193]);
const northHomes = [[-8.05,62.82],[-3.73,58.23],[3.77,49.76],[6.26,47.02],[23.85,26.97],
  [32.67,17.05],[43.38,25.87],[-2.12,77.06],[-40.98,73.83],[-41.33,59.67],
  [-30.60,60.63],[-22.01,61.67]];
const residence = shed(northHomes,[.00074,.00061,32.35]);
const homeRoofCore = wallTo([[-4.47,72.59],[-2.27,72.50],[-1.21,75.82],[-2.10,76.91],
  [-4.7,76.71]],33.79);
const westService = wallTo([[-64.09,-8.84],[-60.7,-8.79],[-60.72,-6.38],[-64.10,-6.54]],27.84);

const apartmentReturns = [[-29.9,60.4,2.4,1.9],[-21.2,61.1,2.6,1.7],
  [-8.0,61.3,2.1,2.9],[-4.8,58.2,1.6,3.8],[.01,52.87,2.1,1.9],
  [4.64,47.67,2.2,1.7],[9.6,42.23,1.99,2.5],[13.93,38.95,2.1,3.7],
  [19.25,31.82,1.9,2.1],[23.55,26.17,2.4,2.4],[29.24,21.13,2.1,2.6]];
const rearBays = apartmentReturns.map(([x,y,w,d])=>
  wallTo(box(x-w/2,x+w/2,y-d/2,y+d/2),29.39));

const solarBands=[];
for (const x of [-25.61,-22.67,-19.70,-16.64]) {
  for (const [y0,y1] of [[-13.41,-10.75],[-9.77,-6.19],[27.58,31.10],[32.18,34.684]]) {
    solarBands.push(prism(box(x,x+1.23,y0,y1),z(25.71),z(26.19)));
  }
}
for (const [x0,x1,y0,y1] of [[37.20,52.2,-4.77,-3.39],[39.24,53.07,-2.62,-1.23],
  [44.19,54.95,-.43,.97],[53.89,67.0,-14.67,-13.29],[54.1,69.8,-12.49,-11.06],
  [55.44,72.23,-10.22,-8.91],[48.17,61.18,-19.49,-18.19],
  [51.4,65.12,-22.36,-21.03],[55.95,67.04,-24.95,-23.57]]) {
  solarBands.push(prism(box(x0,x1,y0,y1),z(25.71),z(26.19)));
}

// Ramen en de inpandige entree worden ondiep uitgespaard, met oplopende bovenzijden.
function reveal([x,y],[nx,ny],width,sill,head,depth,lift) {
  const edge=(distance,top)=>[-width/2,width/2].flatMap(t=>
    [sill,top].map(nap=>[x+distance*nx+t*ny,y+distance*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,head),...edge(.58,head+lift)]);
}
function wallBays(a,b,spans) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const corners=[dy/length,-dx/length];
  return spans.map(([u,width,sill,head,depth]) =>
    reveal([a[0]+u*dx/length,a[1]+u*dy/length],corners,width,sill,head,depth,depth+.72));
}
const cuts = [];
const diagonalA=[81.837,-18.233], diagonalB=[-2.227,76.752];
const row=[27.1,31.15,35.18,39.22,43.25,47.31,51.34,55.38,59.41,63.44,67.49,
  71.53,75.57,79.61,83.65,87.70,91.74,95.78,99.81,103.86,107.90,111.94,115.98,120.02];
cuts.push(...wallBays(diagonalA,diagonalB,row.map(u=>[u,2.62,13.55,20.17,.76])));
cuts.push(...wallBays(diagonalA,diagonalB,row.map(u=>[u,2.22,21.48,23.71,.56])));
cuts.push(...wallBays(diagonalA,diagonalB,row.slice(9).flatMap(u=>
  [[u,2.17,26.84,28.21,.55],[u,2.17,29.52,30.86,.55]])));
cuts.push(...wallBays(diagonalA,diagonalB,[[3.19,4.58,12.12,17.94,3.92],
  [8.94,4.82,12.12,18.01,4.22],[14.61,4.62,12.16,18.09,4.32],
  [20.10,4.31,12.25,18.32,3.49],[24.14,1.90,12.34,18.47,2.04]]));
cuts.push(...wallBays(diagonalA,diagonalB,[3.19,8.94,14.61,20.10].map(u=>
  [u,4.48,24.22,24.94,.37])));
cuts.push(prism([[30.53,2.44],[38.43,2.22],[38.71,9.27],[36.29,10.38],[29.77,10.56]],
  z(21.94),z(27.5)));

const northA=[-2.226,76.754],northB=[-40.779,73.582];
cuts.push(...wallBays(northA,northB,[4.17,8.43,12.70,16.97,21.22,25.48,29.74,34].flatMap(u=>
  [[u,2.73,12.5,18.69,.67],[u,2.32,22.4,24.33,.53],[u,2.32,26.58,28.23,.55],
   [u,2.34,29.54,30.94,.56]])));
const galleryA=[80.682,-55.86],galleryB=[81.839,-18.233];
cuts.push(...wallBays(galleryA,galleryB,[4.05,8.32,12.6,16.88,21.14,25.42,29.68,33.96].map(u=>
  [u,2.70,14.06,17.1,.71])));
const westRoute=[
  [[-68.304,30.187],[-67.194,15.347],[3.32,7.66,11.98]],
  [[-67.194,15.347],[-68.121,8.594],[3.37]],
  [[-68.121,8.594],[-71.191,-13.751],[2.28,6.51,10.83,15.11,19.40]],
];
for (const [a,b,columns] of westRoute) {
  cuts.push(...wallBays(a,b,columns.flatMap(u=>
    [[u,2.18,13.08,18.7,.73],[u,1.96,21.71,24.44,.63]])));
}

const building=union([floor,westWing,westGlazedLink,southLibrary,canalGallery,culture,
  auditorium,auditoriumFold,skylight,flyTower,flyEquipment,courtDeck,residence,homeRoofCore,
  westService,...rearBays,...solarBands]).subtract(union(cuts)).simplify(.00048);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'De Nieuwe Kolk (Assen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[87,-44],[87,-35],[87,-26],[86,-18],[76,-5],[61,15],[49,29],[37,43],[13,69],
    [-2,83],[-26,80],[-39,79],[-48,65],[-47,47],[-50,34],[-72,34],[-76,23],[-75,5],
    [-76,-7],[-66,-20],[-46,-19],[-20,-20],[8,-22],[19,-24],[30,-42],[53,-60]],
  replacesBuildings:['NL.IMBAG.Pand.0106100000041267'],
  description:'Het cultuurkwartier van Assen met de driehoekige foyer, theater, bioscoop, bibliotheek en de woonvleugel rondom een verlaagd dakhof.',
  realWorld:{address:'Weiersstraat 1, Assen',openedYear:2012,
    architects:'De Zwarte Hond en Greiner Van Goor Huijten Architecten',bagFootprintM2:10751.63,
    groundNapM:groundNap,highestModelPointNapM:40.94},
  sources:['https://dezwartehond.nl/projecten/cultureel-kwartier-de-nieuwe-kolk/',
    'https://www.ggharchitecten.nl/portfolio/theater-de-nieuwe-kolk-assen/',
    'https://denieuwekolk.nl/over-ons/oorsprong-geschiedenis',
    'https://www.architectuur.org/nieuwsitem/2943/Fotoreportage_De_Nieuwe_Kolk_in_Assen.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0106100000041267',
    'https://www.ahn.nl/dataroom'],
}});
