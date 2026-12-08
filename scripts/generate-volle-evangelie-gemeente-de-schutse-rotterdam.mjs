import { downFaces, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'volle-evangelie-gemeente-de-schutse-rotterdam';
const origin = [91805, 438136];
const angle = 118.39 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.27;
const base = -1.24;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0599100010034333';

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(12)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

// De straatgevel sluit schuin op de perceelgrenzen aan. De flauwe
// zadeldakvlakken en de opstaande strook langs de gemene muur volgen 3DBAG.
const frontLeft = [-21.33, 9.25];
const frontRight = [-22.34, -8.55];
const hall = roofed([frontRight, [21.15,-9.29], [21.35,9.31], frontLeft], [
  [.005,-.445,7.484], [-.005,.445,7.167],
]);
const wallRoof = roofed([frontRight, [21.15,-9.29], [21.17,-8.01], [-22.24,-7.95]],
  [[-.002,-.998,-3.56]]);
const sideRoof = roofed([[-11.84,8.13],[-9.50,6.64],[-7.49,8.54],[-5.25,9.253],[-11.37,9.25]],
  [[-.003,-.03,4.76]], height(2.92));

const street = facade(frontLeft, frontRight);
const [xf,yf] = street(0,0);
const [xu,yu] = street(1,0);
const tx = xu-xf;
const ty = yu-yf;

// De witte zaagtandlijst, middenpilaster en beëindiging zijn als gesloten
// profiel benaderd. De ranke vlaggenstok valt onder de printbare maat.
const gableTop = [
  [17.62,3.98],[16.65,4.35],[15.92,4.35],[15.92,4.76],[15.04,4.76],[15.04,5.13],
  [14.17,5.13],[14.17,5.49],[13.27,5.49],[13.27,5.88],[12.35,5.88],[12.35,6.23],
  [11.47,6.23],[11.47,6.59],[10.61,6.59],[10.61,6.94],[9.78,6.94],[9.78,7.30],
  [9.44,7.30],[9.43,8.04],[8.46,8.04],[8.46,7.40],[8.09,7.40],[8.09,7.05],
  [7.23,7.05],[7.23,6.69],[6.36,6.69],[6.36,6.34],[5.49,6.34],[5.49,5.99],
  [4.57,5.99],[4.57,5.61],[3.70,5.61],[3.70,5.24],[2.80,5.24],[2.80,4.87],
  [1.94,4.87],[1.94,4.51],[1.03,4.51],[1.03,4.16],[.27,4.16],[.27,3.68],
];
const gable = prism([[.27,base],[17.62,base], ...gableTop.map(([u,z]) => [u,height(z)])],
  -.34,.42).transform([tx,ty,0,0,0,0,1,0,ty,-tx,0,0,xf,yf,0,1]);

function portal(centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(street,centre,[[-r,sill],[r,sill],[r,head],[-r,head]],depth);
}

const oculus = opening(street,8.94,Array.from({ length: 10 }, (_,i) => {
  const a = i * Math.PI / 5;
  return [.65*Math.cos(a),5.41+.66*Math.sin(a)];
}),.43);
const entrances = [
  portal(3.55,1.79,-.91,2.38,.55),
  portal(9.75,3.28,-1.03,2.42,.66),
  portal(12.95,1.90,-1.04,2.39,.58),
  portal(15.79,1.46,-1.00,2.35,.53),
];
const building = union([hall,wallRoof,sideRoof,gable]).subtract(union([...entrances,oculus]));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (overhangs.length || building.decompose().length !== 1 || building.genus() !== 0) {
  throw new Error('Controleer de verbinding tussen dak, straatgevel en fundering');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]],
  catalog: {
    name: 'Volle Evangelie Gemeente De Schutse (Rotterdam)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23,-7],[-24,-5],[-24,-2],[-24,1],[-23,4],[-23,6],[-22.8,8]],
    replacesBuildings: [bag],
    description: 'Kerkzaal van De Schutse aan de Jacob Loisstraat, in de voormalige remise van Van Gend & Loos uit 1899. De lage straatgevel met getrapte lijst en rondvenster staat naast de hogere hoekbebouwing.',
    realWorld: {
      address: 'Jacob Loisstraat 37, Rotterdam', bagRegisteredYear: 1899,
      currentUse: 'Kerkzaal van de Volle Evangelie Gemeente De Schutse', bagFootprintM2: 788.42,
      groundNapM: groundNap, ridgeNapM: 7.33, gableTopNapM: 8.04,
    },
    sources: [
      'https://schutse.nl/contact/',
      'https://schutse.nl/upperroom-rotterdam/',
      'https://commons.wikimedia.org/wiki/Category:Jacob_Loisstraat_37,_Rotterdam',
      'https://provenierssingel.nl/wp-content/uploads/2014/04/2013-Cultuurhistorische-verkenning-Oude-Noorden-Agniesebuurt-en-Provenierswijk-raadsvoorstel-van-portefeuillehouder-Berndsen.pdf#page=124',
      'https://www.openstreetmap.org/way/255341901',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100010034333',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
