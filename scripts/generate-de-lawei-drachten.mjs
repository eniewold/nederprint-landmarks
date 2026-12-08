import { box, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug='de-lawei-drachten';
const origin=[202550,568666];
const angle=.98*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.46;
const base=-.875;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0090100000612461';

const eastCurve=[[52.89,15.14],[53.15,17.18],[53.34,19.36],[53.49,21.28],[53.56,23.46],
  [53.57,24.77],[53.52,27.18],[53.39,29.24],[53.14,31.76],[52.89,33.77],
  [52.55,35.86],[52.07,38.09],[51.35,41.08]];
const westWave=[[-49.05,13.95],[-48.80,11.52],[-48.51,10.4],[-47.33,6.99],
  [-46.96,5.84],[-46.72,4.66],[-46.64,3.75],[-46.81,1.34],[-47.03,.44],
  [-48.27,-2.94],[-48.65,-4.07],[-48.97,-5.23],[-49.11,-6.43]];
const plan=[[42.67,-.77],[42.45,4.13],[48.17,4.38],[49.52,14.77],...eastCurve,
  [40.44,40.49],[29.76,40.05],[29.73,40.53],[21.56,40.1],[21.58,39.66],
  [8.83,38.99],[8.83,41.84],[4.22,41.81],[4.22,40.54],[-21.77,40.53],
  [-21.77,41.82],[-26.02,41.79],[-26.02,40.41],[-49.13,40.39],[-49.11,22.39],
  [-49.04,21.15],...westWave,[-49.09,-37.73],[-49.07,-47.0],[15.15,-47.03],
  [15.15,-40.52],[21.90,-40.53],[21.90,-16.51],[18.67,-16.51],[18.67,-13.17],
  [24.74,-13.17],[24.75,-2.54],[31.92,-2.56],[31.92,-1.27],[34.20,-1.15],
  [34.25,-2.22],[35.13,-2.18],[35.08,-1.1]];
const whole=prism(plan,base,h(35));

function roofed(outline,[a,b,c]) {
  const n=Math.hypot(a,b,1);
  return prism(outline,base,h(35)).trimByPlane([a/n,b/n,-1/n],-h(c)/n);
}

const block=(x0,x1,y0,y1,z0,z1)=>box(x0,y0,h(z0),x1,y1,h(z1));
const within=(outline,coeffs)=>roofed(outline,coeffs).intersect(whole);

const entranceGallery=within([[-26.14,10.49],[-23.2,10.52],[-22.28,30.77],[4.01,31.17],
  [8.7,31.20],[8.92,42.01],[-26.19,42.02]],[.00196,.01576,4.28123]);
const lowFoyer=roofed([[-23.24,10.45],[-19.18,10.74],[4.1,10.71],[4.13,31.26],[-22.24,30.83]],
  [.00001,-.01495,8.37426]);
const foyerRight=roofed([[3.78,10.77],[8.96,10.70],[8.73,31.26],[3.93,31.23]], [.01382,.00044,5.48197]);
const foyerUpper=roofed([[-21.97,4.27],[-20.21,3.72],[-6.02,6.51],[-2.00,5.88],[3.5,3.83],
  [4.23,3.72],[4.31,10.91],[-.61,11.21],[-2.27,10.68],[-21.94,10.93]],[.0002,.00662,16.89212]);

// De Grote Zaal van Bonnema heeft een afgeronde noordzijde. Het hoogste
// rechthoekige bouwdeel daarachter bevat het toneel van de Grote Zaal.
const hall=roofed([[-20.45,-16.54],[5.36,-16.54],[3.87,-14.74],[2.43,-13.52],
  [2.4,-5.27],[3.49,3.91],[.69,4.82],[-3.14,5.66],[-6.95,6.1],[-10.69,6.17],
  [-14.45,5.86],[-17.77,5.26],[-20.39,4.03]],[.00203,.0062,18.38739]);
const tower=roofed([[-26.10,-33.85],[5.18,-33.88],[5.34,-16.35],[-26.08,-16.35],[-26.24,-25.03]],
  [-.00165,-.00293,25.75694]);
const backstage=roofed([[-25.93,-33.79],[-25.63,-41.59],[9.46,-41.11],[9.33,-36.40],
  [14.61,-35.64],[14.43,-20.4],[9.28,-20.34],[9.20,-17.29],[5.17,-18.31]],
  [-.00197,-.00157,12.12087]);
const eastServices=within([[4.72,-40.88],[22.08,-40.59],[22.02,-16.48],[18.73,-16.55],
  [18.72,-13.06],[15.57,-12.98],[15.47,3.12],[32.18,3.15],[32.41,4.37],
  [31.61,8.21],[20.08,7.99],[18.94,12.16],[13.62,13.34],[13.71,14.96],
  [10.55,14.93],[8.91,9.82],[9.2,-17.29],[9.24,-20.36],[14.44,-20.4],[14.6,-35.63]],
  [.0012,-.00131,13.66132]);
const eastSide=roofed([[2.31,-13.39],[3.86,-13.3],[5.42,-16.30],[9.3,-17.30],[8.96,10.8],
  [4.23,10.78],[4.19,3.65],[3.34,3.78],[2.31,-5.34]],[.01143,-.00182,14.81752]);
const lowService=within([[15.45,3.24],[24.77,3.19],[24.78,-13.17],[15.48,-13.17]],[0,0,10.88]);

// De Meldij bevat ateliers en leslokalen, de vlakkevloerzaal en de filmzaal.
const westNorth=within([[-49.25,40.53],[-25.71,40.51],[-25.68,21.88],[-41.63,10.32],
  [-41.56,-2.56],[-47.07,-5.74],[-49.21,-6.15]],[-.00044,-.00038,10.0731]);
const westSouth=within([[-49.17,-5.55],[-41.70,-5.64],[-40.84,-2.83],[-26.1,-2.74],
  [-24.64,-3.68],[-24.16,-7.95],[-25.76,-12.83],[-24.04,-16.44],[-25.87,-34.06],
  [-25.62,-41.63],[15.17,-41.06],[15.19,-47.1],[-49.14,-47.08]],[-.00043,-.00038,10.0736]);
const smallHall=roofed([[-47.07,-5.75],[-41.78,-5.68],[-41.42,-2.62],[-25.42,-2.62],
  [-26.87,-7.98],[-28.57,-8.22],[-28.57,-13.74],[-25.96,-15.31],[-24.03,-16.4],
  [-25.89,-32.84],[-47.05,-32.80]],[-.00567,-.0006,17.60736]);
const filmHall=roofed([[-41.65,10.39],[-38.74,10.39],[-36.02,10.47],[-33.11,9.30],
  [-27.91,8.44],[-27.40,6.43],[-25.65,6.43],[-25.66,24.45],[-41.65,24.10]],
  [.00111,-.00912,15.8897]);
const westFoyer=within([[-49.28,14.0],[-41.50,13.94],[-41.55,-6.21],[-49.25,-6.51]],[0,0,10.08]);
const westTransition=roofed([[-41.56,-2.65],[-25.37,-2.62],[-25.66,10.44],[-41.56,10.42]],
  [0,0,13.58]);
const westSide=roofed([[-26.23,-9.41],[-20.03,-7.45],[-20.34,4.02],[-21.68,4.02],[-21.81,10.12],
  [-26.05,10.1],[-26.17,5.85],[-25.64,2.38],[-26.98,2.31]],[0,0,14.91]);
const westTransfer=roofed([[-29.0,-15.97],[-26.05,-15.06],[-23.89,-15.94],[-22.81,-12.67],
  [-23.57,-7.94],[-25.75,-7.93],[-25.82,-3.84],[-27.14,-3.87],[-28.2,-7.02],[-28.9,-8.4]],
  [0,0,19.60]);

// De oplopende kap van de Middenzaal ligt achter de dubbele glazen
// foyer. De afgeronde buitenpui is op de luchtfoto ingemeten.
const innerFoyer=within([[42.4,4.02],[49.57,4.35],[50.6,14.88],[50.05,22.94],
  [50.75,31.72],[49.2,32.73],[48.57,41.01],[39.97,40.58],[41.81,15.46]],[-.01183,.00004,10.23085]);
const outerFoyer=within([[48.49,40.96],[49.10,32.7],[50.65,31.72],[49.94,22.89],
  [50.48,14.88],...eastCurve],[0,0,6.06]);
const middleHall=roofed([[30.28,35.08],[31.13,20.56],[31.02,17.11],[33.43,17.55],
  [33.41,12.83],[37.14,12.72],[38.0,15.92],[46.22,15.10],[45.66,37.18],
  [44.04,38.36]],[.23725,.01225,4.82013]);
const middleStage=roofed([[21.29,27.96],[21.77,27.99],[21.34,24.86],[21.90,24.89],
  [22.38,15.41],[31.34,15.98],[31.16,19],[30.40,35.11],[30.30,37.02],[21.38,36.59]],
  [-.00286,-.00044,19.64675]);
const conferenceWing=within([[7.37,31.23],[8.21,38.96],[22.29,39.67],[21.85,36.59],[21.39,30.44],
  [19.25,28.92],[17.31,29.61],[13.42,28.02],[9.42,25.06],[11.51,20.6],[10.49,14.84],
  [8.86,9.83],[8.96,31.20]],[.0013,-.00039,9.87697]);
const cafe=within([[30.92,3.17],[31.95,-2.55],[31.99,-1.29],[42.72,-.78],
  [42.44,4.15],[41.83,15.54],[38.02,15.89],[37.12,12.73],[36.72,11.31],
  [37.34,8.28],[31.86,8.17]],[.00462,-.00055,11.73175]);
const foyerWest=roofed([[24.37,15.67],[29.10,36.92],[40.73,40.49],[41.82,37.78],
  [39.76,15.77],[31.95,11.86],[20.40,9.1],[19.71,15.1]],[0,0,11.88]);

const components=[within(plan,[0,0,4.23]),entranceGallery,lowFoyer,foyerRight,foyerUpper,
  hall,tower,backstage,eastServices,eastSide,lowService,westNorth,westSouth,smallHall,filmHall,
  westFoyer,westTransition,westSide,westTransfer,innerFoyer,outerFoyer,middleHall,middleStage,conferenceWing,cafe,foyerWest];
for(const [x0,x1,y0,y1,z0,z1] of [
  [-12.37,-10.50,-28.87,-25.41,25.71,27.06],[-12.28,-10.84,-27.10,-25.58,26.99,28.41],
  [-35.65,-33.21,10.28,16.20,13.23,17.02],[-35.85,-31.06,4.64,6.71,13.48,16.92],
  [-35.92,-30.83,6.63,10.16,13.48,16.10],[-35.62,-26.91,-1.46,4.24,13.48,16.02],
  [13.95,23.18,12.24,16.47,4.02,15.91],[24.94,29.72,10.55,13.45,4.06,16.26],
  [14.13,20.23,17.09,21.87,4.04,13.64],[11.00,18.10,23.13,26.93,4.08,13.10],
  [15.49,21.80,26.31,30.07,4.04,12.67],[8.20,9.14,28.68,37.55,4.04,10.15],
  [-25.40,-20.66,34.49,37.87,4.70,5.86]
]) components.push(block(x0,x1,y0,y1,z0,z1));

function wall(a,b) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx=(b[0]-a[0])/length;
  const dy=(b[1]-a[1])/length;
  return {length,point:(u,v,z)=>[a[0]+u*dx-v*dy,a[1]+u*dy+v*dx,h(z)]};
}

function pocket(face,u,width,z0,z1,depth,out=.67) {
  const corners=[];
  for(const s of [u-width/2,u+width/2]) for(const d of [-out,depth]) {
    corners.push(face.point(s,d,z0),face.point(s,d,z1-1.22*d));
  }
  return hull(corners);
}

function band(face,u0,u1,start,top,extension) {
  return hull([u0,u1].flatMap(u=>[
    face.point(u,.22,start),face.point(u,.22,top),
    face.point(u,-extension,start+1.23*(extension+.22)),face.point(u,-extension,top),
  ]));
}

const cuts=[];
for(const [points,bottom,top,depth,covered] of [[eastCurve,2.14,5.55,.39,[3,4]],
  [westWave,2.25,5.55,.42,[6,7]]]) {
  for(let i=0;i<points.length-1;i++) {
    if(covered.includes(i))continue;
    const face=wall(points[i],points[i+1]);
    const width=face.length-.35;
    if(width<.92)continue;
    cuts.push(pocket(face,face.length*.50,width,bottom,top,depth));
  }
}
const upperEntrance=[wall([50.56,15.12],[50.02,22.98]),wall([50.10,23.16],[50.64,31.72]),
  wall([49.19,32.77],[48.52,40.80])];
for(const face of upperEntrance) for(const u of [1.32,3.69,6.09]) {
  cuts.push(pocket(face,u,1.69,6.30,9.17,.54,1.34));
}
const door=wall([53.39,21.2],[53.49,25.86]);
components.push(band(door,-.09,4.70,3.84,5.69,1.06));
const westEntry=wall([-46.66,4.19],[-46.85,1.23]);
components.push(band(westEntry,.06,2.83,4.03,5.31,.68));

const exteriorPanels=[
  [wall([-49.13,39.85],[-49.05,14.05]),2.15,5.58,5.83,9.52,3.01],
  [wall([-49.11,-6.43],[-49.07,-46.95]),2.15,5.75,6.43,9.53,3.74],
  [wall([-49.06,-47.01],[14.99,-47.03]),2.30,5.55,6.10,9.40,4.18],
  [wall([-26.20,40.41],[-48.93,40.39]),2.15,5.36,5.93,9.49,3.47],
  [wall([4.02,40.55],[-21.58,40.53]),2.10,4.32,0,0,3.42],
  [wall([42.62,-.79],[42.45,4.09]),2.25,5.48,6.32,10.61,2.71],
  [wall([35.21,-1.12],[42.35,-.78]),2.22,5.44,6.16,10.73,2.82],
];
for(const [face,lo,hi,lo2,hi2,step] of exteriorPanels) for(let u=step*.64;u<face.length-1.45;u+=step) {
  const width=step*.72;
  if(u+width/2>face.length-.18)continue;
  cuts.push(pocket(face,u,width,lo,hi,.34));
  if(hi2>lo2)cuts.push(pocket(face,u,width,lo2,hi2,.31));
}
const rearDoor=wall([-49.05,-46.97],[15.11,-47.02]);
cuts.push(pocket(rearDoor,12.79,6.41,1.32,5.69,.55));
const sideDoor=wall([21.92,-40.48],[21.90,-16.58]);
cuts.push(pocket(sideDoor,17.43,6.12,1.70,5.62,.63));
for(const [x0,x1,y0,y1,z] of [[-21.42,-18.30,14.10,28.76,8.59],[-16.97,-13.93,14.50,28.62,8.59],
  [-12.82,-10.04,14.50,28.70,8.6],[-8.75,-6.15,14.50,28.68,8.6],[-4.82,-1.98,14.50,28.59,8.6],
  [-.66,1.95,14.50,28.50,8.61]]) {
  components.push(block(x0,x1,y0,y1,7.75,z));
}

const building=union(components).subtract(union(cuts));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.status()!=='NoError'||building.decompose().length!==1||building.genus()!==0||unsupported.length) {
  throw new Error('Controleer de aansluiting van voorgevel, zaalblokken en dienstvleugels');
}

await writeLandmark({
  slug,base,nodes:[['building:theater',building]],catalog:{
    name:'Schouwburg De Lawei (Drachten)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-50.25,-44.22],[-50.23,-36.30],[-50.23,-28.66],[-50.22,-20.50],
      [-50.24,-12.52],[-50.28,-4.50],[-48.09,3.13],[-49.55,11.14],[-50.19,18.62],
      [-50.25,26.35],[-50.27,35.42],[-45.42,41.45],[-36.50,41.46],[-28.78,41.46],
      [-22.87,42.87],[-17.11,41.64],[-9.14,41.64],[-.82,41.62],[6.79,42.97],
      [13.12,40.34],[19.63,40.86],[27.83,41.54],[35.60,41.42],[44.47,41.90],
      [52.27,42.11],[54.1,36.19],[54.73,30.44],[54.87,23.70],[54.32,17.12],
      [49.82,12.23],[49.17,5.12],[43.52,1.91],[38.58,-2.22],[31.37,-3.55],
      [25.84,-8.88],[22.99,-18.71],[23.10,-26.50],[23.11,-34.29],[22.78,-41.69],
      [13.47,-48.40],[4.97,-48.32],[-3.52,-48.31],[-12.0,-48.32],[-20.45,-48.30],
      [-28.92,-48.28],[-37.33,-48.27],[-45.80,-48.24]],
    replacesBuildings:[bag],
    description:'Schouwburg met de gebogen glazen foyer aan het Laweiplein, de Grote Zaal en toneeltoren van Bonnema, en de ateliers en zalen van De Meldij.',
    realWorld:{
      address:'Laweiplein 1, Drachten',bagRegisteredYear:1960,openedYear:1960,
      greatHallArchitect:'Abe Bonnema',renovationArchitect:'TenBrasWestinga',
      reopenedYear:2015,foyerUpgradeYear:2022,currentUse:'Schouwburg en centrum voor de kunsten',
      bagFootprintM2:7367.02,groundNapM:groundNap,forecourtNapM:1.96,
      greatHallRoofNapM:18.42,stageRoofNapM:25.90,topAhn4NapM:28.660,
      topAhn5NapM:30.979,modelTopNapM:28.41,
    },
    sources:['https://www.lawei.nl/geschiedenis-b51d','https://tenbraswestinga.nl/project/lawei/',
      'https://www.architectuur.nl/project/transformatie-schouwburg-de-lawei/',
      'https://www.bgdd.nl/projecten/verbouw-grote-foyer-de-lawei-drachten/',
      'https://frisobouwgroep.nl/projecten/afbouw-schouwburg-de-lawei-drachten',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/6dddbf9b-f7e1-52fc-b3cf-8965f3a8ecd7',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0090100000612461',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
