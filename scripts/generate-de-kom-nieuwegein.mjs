import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-kom-nieuwegein';
const origin = [134259, 448817];
const angle = -18 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.01;
const base = -.8125;
const h = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0356100000098414';

const west = [-67.47, 3.88];
const division = [-11.36, 4.02];
const bend = [4.83, 7.46];
const east = [42.77, 6.08];
const eastBend = [43.52, -8.56];
const backEast = [41.50, -38.43];
const backBend = [20.29, -45.23];
const loading = [-11.27, -45.25];
const backWest = [-67.40, -48.97];
const footprint = [backWest, [-11.03,-48.97], loading, backBend,
  backEast, eastBend, east, bend, division, west];

function volume(points, topNap, bottom = base) {
  return prism(points, bottom, h(topNap));
}

const mask = prism(footprint, base-.4, h(36));
const garage = volume([[-67.80,-49.30],[-10.87,-49.30],[-10.87,4.56],
  [-67.80,4.56]], 21.53);
const garageSouthDeck = volume([[-67.54,-49.09],[-11.34,-49.09],
  [-11.34,-33.16],[-67.54,-33.16]], 23.00, h(19.2));

// De vier meter brede gevelzone vormt een herkenbare dubbele huid.
const garageFront = volume([[-67.60,-.48],[-11.53,-.42],[-11.53,4.18],
  [-67.60,4.04]], 25.40, h(19.0));
const plazaFoyer = volume([[-11.74,-45.74],[20.37,-45.73],[41.95,-38.76],
  [44.03,-8.55],[43.10,6.53],[4.78,7.91],[-11.74,4.47]], 25.29);
const hall = volume([[-11.61,-45.95],[20.47,-45.91],[29.24,-43.05],
  [29.18,2.52],[4.88,4.44],[-11.57,3.75]], 30.62, h(20.0));
const tower = volume([[-5.47,-39.90],[15.25,-39.81],[15.21,-16.42],
  [-5.33,-16.44]], 34.46, h(29.8));

// Twee brede lichtstraten volgen de dragers uit de orthofoto/AHN.
function roofLight(x0,y0,x1,y1,top) {
  return hull([...ring3(rect(x0,y0,x1,y1),h(30.42)),
    ...ring3(rect(x0+.28,y0+.26,x1-.29,y1-.24),h(top))]);
}
const upper = [
  roofLight(16.93,-7.76,20.55,1.66,31.25),
  roofLight(17.37,-32.62,20.63,-28.92,31.20),
];

function faceRecess([x,y],[u,v],start,end,foot,head,depth) {
  const size = Math.hypot(u-x,v-y);
  const tx = (u-x)/size, ty = (v-y)/size;
  return prism([[start,h(foot)],[end,h(foot)],[end,h(head)],[start,h(head)]],
    -depth,.85).transform([tx,ty,0,0, 0,0,1,0, ty,-tx,1.15,0, x,y,0,1]);
}

// De raamstroken zijn ondiepe horizontale insnijdingen met afgeschuinde
// bovenzijde. De eindstroken laten de hoek van iedere gevel leesbaar.
const foyerFaces = [[east,bend],[bend,division],[backEast,eastBend],[eastBend,east]];
const foyerRecesses = foyerFaces.flatMap(([p,q]) => {
  const length = Math.hypot(q[0]-p[0],q[1]-p[1]);
  return [8.44,13.43,18.42,23.20].map(z =>
    faceRecess(p,q,.76,length-.78,z,z+.96,.68));
});
const entrances = [
  faceRecess(east,bend,19.18,25.17,4.74,7.19,.89),
  faceRecess(bend,division,10.22,14.61,4.32,7.23,.86),
  faceRecess(backEast,eastBend,1.34,6.82,1.47,5.75,.87),
  faceRecess(loading,backBend,4.23,11.38,1.81,5.90,1.12),
];

const deckRecesses = [7.85,11.47,15.10,18.70,22.26].flatMap((z,i) => {
  const along = 13.5+8.64*i;
  return [
    faceRecess(division,west,1.26,along-1.42,z,z+1.80,1.48),
    faceRecess(division,west,along+1.69,54.64,z,z+1.80,1.48),
  ];
});
const rearDeck = [6.4,10.36,14.18,18.17].map(z =>
  faceRecess(backWest,[-11.03,-48.97],1.28,54.41,z,z+1.57,1.19));
const garageAccess = [12.78,16.58,20.38,24.18].map(x =>
  faceRecess(backWest,[-11.03,-48.97],x,x+2.86,1.94,5.38,1.22));

const solid = union([garage, garageSouthDeck, garageFront, plazaFoyer, hall, tower, ...upper])
  .intersect(mask).subtract(union([...foyerRecesses,...entrances,...deckRecesses,...rearDeck,...garageAccess]));
const unsupported = downFaces(solid,base);
console.log('Overhang',unsupported,'verbonden delen',solid.decompose().length,'genus',solid.genus());
if (unsupported.length || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error('Controleer de aansluiting van garage, foyer, zaal en toneeltoren.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',solid]],
  catalog:{
    name:'Theater De Kom (Nieuwegein)', origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[-65,-52],[-59,-52],[-51,-52],[-43,-52],[-35,-52],
      [-27,-52],[-19,-52],[-11,-52],[-6,-49],[1,-49],[8,-49],[15,-49],
      [22,-48],[29,-46],[35,-43],[41,-41], [46,-36]],
    replacesBuildings:[bag],
    description:'Stadstheater De Kom met de toneeltoren, de glazen foyer aan het Stadsplein en de vast aangebouwde parkeergarage met cascadetrap.',
    realWorld:{
      address:'Stadsplein 6, Nieuwegein', bagRegisteredYear:2012, openedYear:2012,
      architects:['Frits van Dongen','Patrick Koschuch'],
      groundNapM:groundNap, bagFootprintM2:5683.49, stageRoofNapM:34.46,
      hallRoofNapM:30.62, foyerRoofNapM:25.29, garageCrownNapM:25.40,
      sourceAhn5HighestReturnNapM:37.157, includesTheaterGarage:true,
    },
    sources:[
      'https://www.dekom.nl/algemeen-65fb',
      'https://www.koschuch.com/projects/theatre-de-kom/',
      'https://www.cie.nl/kunstcluster-nieuwegein?lang=en',
      'https://www.nieuwegein.nl/fileadmin/gemeente_nieuwegein/Wonen_en_leefomgeving/Bouwen_en_verbouwen/Nota-ruimtelijke-kwaliteit-deel-2.pdf#page=74',
      'https://architectuurbeeldbank.nl/theater-de-kom/',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/979f95dd-8da7-5110-b6ce-d9a647811544',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0356100000098414',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
