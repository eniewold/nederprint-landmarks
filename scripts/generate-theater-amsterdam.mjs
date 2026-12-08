import { box, downFaces, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug='theater-amsterdam';
const origin=[120282,490030];
const angle=15.91*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.07;
const base=-.6875;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0363100012242100';
const block=(x0,x1,y0,y1,z0,z1)=>box(x0,y0,z0,x1,y1,z1);

function profileAlongY(section,y0,y1) {
  return prism(section.map(([x,nap])=>[x,h(nap)]),y0,y1)
    .transform([1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1]);
}

function profileAlongX(section,x0,x1) {
  return prism(section.map(([y,nap])=>[y,h(nap)]),x0,x1)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
}

const foot=groundNap+base;
const hallOutline=[[-34.28,-33.90],[-23.61,-33.93],[-23.61,-33.50],[-19.58,-33.48],
  [-19.58,-33.91],[26.30,-33.91],[26.30,36.52],[-19.58,36.52],[-19.58,36.09],
  [-23.61,36.09],[-23.61,36.52],[-34.28,36.51]];
// Het AHN-profiel is over de zaal uitgetrokken. De tweede doorsnede
// begrenst de gestrekte kap bij de lagere lange dakranden.
const arch=[[-34.31,16.91],[-32,16.94],[-29,17.07],[-26,17.20],[-23,17.34],
  [-20,17.47],[-17,17.61],[-14,17.75],[-11,17.89],[-8,18.03],[-5.21,18.20],
  [-3.61,18.17],[-1.9,18.11],[1,17.98],[4,17.83],[7,17.70],[10,17.55],
  [13,17.42],[16,17.28],[19,17.14],[22,17.02],[24.40,16.93],[26.34,16.9]];
const sides=[[-34.1,16.86],[-32,17.23],[-28,17.79],[-24,18.44],[26,18.44],
  [30,17.96],[33,17.45],[36.62,16.87]];
const hall=profileAlongY([[arch[0][0],foot],[arch.at(-1)[0],foot],...arch.toReversed()],-34.18,36.75)
  .intersect(profileAlongX([[sides[0][0],foot],[sides.at(-1)[0],foot],...sides.toReversed()],-35,27))
  .intersect(prism(hallOutline,base,h(19)));
function underSlope(solid,a,b,c) {
  const n=Math.hypot(a,b,1);
  return solid.trimByPlane([-a/n,-b/n,1/n],h(c)/n);
}

const foyer=block(26.02,48.87,-31.75,11.42,base,h(17.37));
const porch=block(48.40,51.94,-12.63,-7.72,base,h(5.1));
const plateau=prism([[26.08,-31.89],[48.60,-31.89],[50.42,-30.94],[50.42,10.48],
  [49.62,11.67],[26.08,11.67]],base,h(1.89));
// De werkelijke luifelcontour blijft behouden. Afschuiningen vanaf de
// vliesgevel en de zijwanden zorgen voor geleidelijke uitkraging.
let canopy=profileAlongY([[26.15,7.26],[57.83,7.26],[57.83,17.54],[26.15,17.42]],-33.54,14.24);
canopy=underSlope(canopy,1.055,0,16.94-1.055*57.83);
canopy=underSlope(canopy,0,1.08,16.89-1.08*14.24);
canopy=underSlope(canopy,0,-1.08,16.90-1.08*33.54);

const plant=prism([[23.96,-3.78],[27.33,-3.82],[27.58,-4.20],[36.21,-4.24],
  [36.20,1.42],[29.86,1.45],[29.78,4.09],[24.06,4.08]],h(16.74),h(20.13));
const plantParts=[
  block(24.34,27.50,-6.91,-3.53,h(16.74),h(18.74)),
  block(27.30,30.05,-10.77,-7.04,h(17.30),h(19.65)),
  block(34.84,36.81,-14.24,-5.62,h(17.30),h(19.76)),
  block(37.09,39.00,-14.68,4.01,h(17.32),h(18.45)),
  block(35.62,37.18,-27.76,-13.80,h(17.32),h(18.71)),
  block(33.64,36.47,-27.94,-25.39,h(17.30),h(18.73)),
  block(30.87,33.75,-24.83,-21.04,h(17.31),h(18.94)),
  block(30.02,33.13,3.83,6.42,h(17.34),h(18.93)),
];

function wallPocket(u0,u1,sill,head,depth) {
  const profile=[[u0,h(sill)],[u1,h(sill)],[u1,h(head)],[u0,h(head)]];
  return prism(profile,-depth,.69).transform([0,1,0,0, 0,0,1,0, 1,0,1.21,0, 48.87,0,0,1]);
}
const glazing=[];
for(let i=0;i<11;i++) {
  const y=-30.66+i*3.62;
  for(const [sill,head] of [[2.27,5.30],[5.90,8.35]]) {
    if(sill<5.4 && y< -7.52 && y+3.06> -12.83) continue;
    glazing.push(wallPocket(y,y+3.06,sill,head,.22));
  }
}
const rearDoors=[[-29.80,-26.85],[-17.01,-13.20],[6.68,9.20],[27.33,30.39]]
  .map(([a,b])=>prism([[a,h(1.29)],[b,h(1.29)],[b,h(4.32)],[a,h(4.32)]],-.38,.69)
    .transform([0,1,0,0, 0,0,1,0, -1,0,1.21,0, -34.28,0,0,1]));
const building=union([hall,foyer,porch,plateau,canopy,plant,...plantParts])
  .subtract(union([...glazing,...rearDoors]));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de dakranden, foyerluifel en aansluiting van het zaalvolume');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',building]], catalog:{
    name:'Theater Amsterdam',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-35.24,-35.02],[-35.25,-28.30],[-35.24,-21.73],[-35.24,-14.31],
      [-35.23,-6.47],[-35.25,.84],[-35.23,7.82],[-35.23,15.58],[-35.22,23.64],
      [-35.20,30.72],[-35.18,37.45],[-28.17,37.39],[-20.37,37.41],[-13.20,37.36],
      [-6.11,37.38],[1.37,37.42],[8.46,37.48],[15.81,37.44],[23.97,37.42],[27.12,35.88],
      [27.14,28.27],[27.14,19.71],[27.18,15.18],[34.65,15.14],[42.75,15.13],
      [51.82,15.05],[58.68,14.51],[58.69,5.32],[58.67,-3.83],[58.73,-14.41],
      [58.72,-24.83],[58.71,-34.30],[50.42,-34.52],[42.67,-34.50],[34.92,-34.49],
      [26.92,-34.70],[18.88,-34.74],[9.35,-34.74],[.15,-34.74],[-9.15,-34.76],
      [-18.16,-34.76],[-27.01,-34.77]],
    replacesBuildings:[bag],
    description:'Theater uit 2014 aan de Danzigerkade met een gesloten theaterhal onder een flauw gebogen kap, een glazen foyer aan het water en een brede entreeluifel.',
    realWorld:{
      address:'Danzigerkade 5, Amsterdam',bagRegisteredYear:2014,openedYear:2014,
      architect:'Dedato Ontwerpers en Ingenieurs',currentUse:'Theater en evenementenlocatie',
      bagFootprintM2:5253.90,groundNapM:groundNap,forecourtNapM:1.88,
      hallWidthM:60.58,hallLengthM:70.45,hallRoofNapM:18.20,foyerRoofNapM:17.45,
      entranceCanopyProjectionM:8.96,topAhn5NapM:20.201,topAhn4NapM:20.182,modelTopNapM:20.13,
    },
    sources:['https://www.theateramsterdam.nl/plan-je-bezoek',
      'https://dedato.com/project/een-theater-voor-anne-frank/',
      'https://www.kooijdekker.nl/portfolio-items/theater-amsterdam/',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-428889.html',
      'https://www.amsterdam-dance-event.nl/en/venues/theater-amsterdam/50217/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012242100',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
