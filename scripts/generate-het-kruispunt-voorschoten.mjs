import { downFaces, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'het-kruispunt-voorschoten';
const origin = [90667, 460272];
const angle = -41.77 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .79;
const base = -.69;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0626100000005988';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, base, height(32)));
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
  // De achterkant van een nis ligt lager, zodat de boog zonder steun print.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.22,0, x,y,0,1,
  ]);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
}

const longitudinal = [[-.002,.997,15.698],[.004,-.983,12.738]];
const transept = [[-.972,-.016,10.605],[.974,.018,17.881]];
const rear = roofed([[-18.62,-7.27],[-7.16,-7.27],[-7.16,4.48],[-18.62,4.48]],
  [...longitudinal,[.599,.016,19.422]]);
const nave = roofed([[-12.7,-7.27],[14.29,-7.30],[14.53,4.47],[-12.7,4.48]],longitudinal);
const cross = roofed([[-7.23,-11.43],[2.46,-11.43],[2.50,-7.17],[2.51,8.79],
  [-9.79,8.79],[-9.76,4.42],[-9.76,-7.16],[-7.23,-7.16]],transept);

// Aan de Schoolstraat bestaat de lagere aanbouw uit één aansluitend dak en drie
// afzonderlijke dwarskapjes boven de bogen.
const porch = roofed(rectangle(14.03,20.07,-5.60,6.90),[[-.271,0,10.06]]);
const porches = [[-5.62,-1.62,-3.71],[-1.69,2.77,.67],[2.70,6.91,4.86]];
const porchedGables = porches.map(([y0,y1,c]) =>
  roofed(rectangle(15.28,20.09,y0,y1),[[0,.735,6.13-.735*c],[0,-.735,6.13+.735*c]]));

const centre = [13.08,5.94];
const square = rectangle(11.41,14.68,4.31,7.51);
function octagon(radius) {
  return Array.from({length:8},(_,i) => {
    const a = (i+.5)*Math.PI/4;
    return [centre[0]+radius*Math.cos(a), centre[1]+radius*Math.sin(a)];
  });
}
// De geprofileerde muur, galmzone, banden en spits delen doorlopende vlakken.
const chamfered = [[14.68,4.46],[14.68,7.36],[14.53,7.51],[11.56,7.51],
  [11.41,7.36],[11.41,4.46],[11.56,4.31],[14.53,4.31]];
const profile = [
  ring3(chamfered,base),ring3(chamfered,height(13.45)),
  ...[[1.632,15.38],[1.632,18.86],[1.69,19.15],[1.632,19.41],[1.632,21.04],
    [1.73,21.39],[1.68,21.64],[1.10,25.28],[.49,28.43]]
    .map(([r,z]) => ring3(octagon(r),height(z))),
];
const towerPoints = [...profile.flat(),[...centre,base],[...centre,height(29.48)]];
const lowerCentre = towerPoints.length-2;
const upperCentre = towerPoints.length-1;
const triangles = [];
for (let row=0; row<profile.length-1; row++) {
  for (let i=0; i<8; i++) {
    const a=8*row+i;
    const b=8*row+(i+1)%8;
    triangles.push(a,b,b+8,a,b+8,a+8);
  }
}
for (let i=0; i<8; i++) {
  const j=(i+1)%8;
  triangles.push(lowerCentre,j,i,lowerCentre-8+i,lowerCentre-8+j,upperCentre);
}
const Mesh = rear.getMesh().constructor;
const tower = new Manifold(new Mesh({
  numProp:3,vertProperties:new Float32Array(towerPoints.flat()),triVerts:new Uint32Array(triangles),
}));

const details = [];
const entry = facade([20.09,-5.60],[20.09,6.90]);
for (const [, ,c] of porches) {
  details.push(roundArch(entry,c+5.60,2.80,1.19,2.64,1.03,.78));
}

function clusteredWindows(face, centre, sill) {
  for (const [shift,head] of [[-2.23,9.43],[-1.12,10.56],[0,11.02],[1.12,10.56],[2.23,9.43]]) {
    details.push(roundArch(face,centre+shift,.72,sill,head,.36,.48));
  }
  details.push(roundArch(face,centre,.43,12.26,12.98,.22,.28));
}
clusteredWindows(facade([14.29,-7.30],[14.53,4.47]),5.91,6.82);
clusteredWindows(facade([2.51,8.79],[-9.79,8.79]),6.37,3.55);
clusteredWindows(facade([-7.23,-11.43],[2.46,-11.43]),3.55,3.46);
for (const u of [1.32,3.42,5.52,7.63]) {
  details.push(roundArch(facade([2.46,-7.27],[14.29,-7.30]),u,1.04,2.49,6.77,.48,.45));
  details.push(roundArch(facade([11.10,4.47],[2.51,4.47]),u,.99,2.49,6.77,.46,.42));
}
const back = facade([-18.62,4.48],[-18.62,-7.27]);
for (const u of [2.41,4.82,7.16,9.52]) {
  details.push(roundArch(back,u,.97,2.73,6.20,.46,.41));
}
const towerSide = facade(square[2],square[3]);
const towerFront = facade(square[1],square[2]);
for (const side of [towerSide,towerFront]) {
  for (const u of [.86,2.32]) {
    details.push(roundArch(side,u,.67,7.20,9.07,.35,.42),
      roundArch(side,u,.63,10.52,12.13,.33,.40));
  }
}
const oct = octagon(1.632);
for (const [i,a] of oct.entries()) {
  const b = oct[(i+1)%oct.length];
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  details.push(roundArch(facade(a,b),mid,.83,16.23,18.05,.44,.33));
}

const pieces = [rear,nave,cross,porch,...porchedGables,tower];
const building = union(pieces).subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de nissen, dakovergangen en torenspits op printbaarheid');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Het Kruispunt (Voorschoten)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[20.81,-4.88],[20.83,-2.14],[20.84,.84],[20.82,3.59],[20.85,6.38],
      [18.91,7.59],[16.19,7.64],[13.46,8.06],[10.61,5.52],[7.49,5.57],[4.32,5.64],
      [1.82,9.43],[-1.53,9.39],[-5.48,9.41],[-9.45,9.36],[-10.86,7.17],[-12.31,5.21],
      [-15.48,5.17],[-19.32,4.16],[-19.31,1.55],[-19.31,-1.62],[-19.31,-4.74],
      [-1.87,-12.14],
      [1.71,-12.17],[3.58,-8.29],[6.03,-8.56],[9.30,-8.55],[12.68,-8.51]],
    replacesBuildings: [bag],
    description: 'Gereformeerde kruiskerk uit 1924 aan de Schoolstraat, met drie laag overkapte entreebogen en een hoekklokkentoren met slanke achtkantige spits.',
    realWorld: {
      address: 'Schoolstraat 2, Voorschoten', bagRegisteredYear: 1925, openedYear: 1924,
      architect: 'Herman Onvlee', heritageStatus: 'Gemeentelijk monument',
      currentUse: 'Voormalige kerk, voorbereiding herbestemming tot cultureel centrum',
      bagFootprintM2: 565.69, groundNapM: groundNap, ridgeNapM: 14.25,
      topAhn5NapM: 29.52, topAhn4NapM: 28.059, modelTopNapM: 29.48,
    },
    sources: ['https://www.voorschoten.nl/kruispuntkerk',
      'https://www.voorschoten.nl/gemeente-voorschoten-officieel-eigenaar-van-de-kruispuntkerk',
      'https://pg-voorschoten.protestantsekerk.net/kruispunt/',
      'https://cuatro.sim-cdn.nl/voorschoten/uploads/bijlage_2_ruimtelijke_verkenning_woonprogramma_locatie_kruispuntkerk.pdf?cb=7Uw3UZhv#page=4',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0626100000005988',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
