import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'brugkerk-nieuwerbrug-aan-den-rijn';
const origin = [115599,454561];
const angle = -26.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .38;
const base = -.55;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0497100000008317';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(17)));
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

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

const naveOutline = rectangle(-9.15,9.05,-6.03,4.87);
const roofPlanes = [[-.002,-.936,11.272],[.005,.950,12.385],[-.824,.011,17.055]];
const nave = roofed(naveOutline,roofPlanes);
const gable = roofed(rectangle(-9.25,-8.84,-5.95,4.77),[
  [-.002,-.936,11.385],[.005,.950,12.505],
]);

// De peperbus steunt op een uitkragende console die in de voorgevel begint.
const corbel = hull([
  ...ring3(rectangle(-9.20,-8.95,-.90,-.27),height(10.25)),
  ...ring3(rectangle(-9.82,-8.91,-1.22,.04),height(11.62)),
  ...ring3(rectangle(-10.04,-8.74,-1.32,.12),height(12.04)),
  ...ring3(rectangle(-10.02,-8.73,-1.30,.10),height(12.23)),
]);
const lantern = hull([
  ...ring3(rectangle(-9.97,-8.78,-1.24,.05),height(12.14)),
  ...ring3(rectangle(-9.82,-8.90,-1.08,-.10),height(13.46)),
]);
const lanternCap = hull([
  ...ring3(rectangle(-9.80,-8.92,-1.07,-.10),height(13.32)),
  ...ring3(rectangle(-9.96,-8.75,-1.23,.06),height(13.61)),
  ...ring3(rectangle(-9.95,-8.76,-1.22,.05),height(13.76)),
  ...ring3(rectangle(-9.67,-9.03,-.94,-.24),height(14.20)),
  [-9.36,-.595,height(14.34)],
]);

const portalSteps = hull([
  ...ring3(rectangle(-9.83,-8.97,-1.72,.53),base),
  ...ring3(rectangle(-9.82,-8.97,-1.72,.53),height(.61)),
  ...ring3(rectangle(-9.55,-8.95,-1.58,.40),height(.83)),
  ...ring3(rectangle(-9.37,-8.95,-1.51,.33),height(1.02)),
]);
const ribs = [];
for (const x of [-6.04,-3.04,.02,3.04,6.12]) {
  ribs.push(roofed(rectangle(x-.26,x+.25,-6.23,-5.91),[[0,.96,12.67]]));
  ribs.push(roofed(rectangle(x-.25,x+.25,4.72,5.08),[[0,-.96,11.53]]));
}
for (const y of [-2.81,1.66]) {
  ribs.push(roofed(rectangle(-9.27,-9.00,y-.25,y+.24),[
    [-.002,-.936,11.300],[.005,.950,12.410],
  ]));
}

const hollows = [];
const front = facade([-9.25,4.77],[-9.25,-5.95]);
hollows.push(roundArch(front,5.37,1.42,5.10,8.52,.68,.44));
for (const shift of [-1.34,1.34]) {
  hollows.push(roundArch(front,5.37+shift,.82,5.12,7.88,.43,.33));
}
for (const u of [1.01,2.25,8.46,9.70]) hollows.push(roundArch(front,u,.66,5.05,6.90,.32,.32));
hollows.push(roundArch(front,5.37,1.67,1.12,3.17,.32,.46),
  roundArch(front,1.78,1.07,1.76,3.11,.48,.41),
  roundArch(front,9.10,1.07,1.76,3.11,.48,.41));

const south = facade([-9.13,-6.03],[9.04,-6.03]);
const north = facade([9.04,4.87],[-9.13,4.87]);
for (const [face,frontAtStart] of [[south,true],[north,false]]) {
  const pos = u => frontAtStart ? u : 18.17-u;
  for (const u of [1.01,2.34]) hollows.push(roundArch(face,pos(u),.88,4.23,5.38,.42,.42));
  for (const u of [3.84,5.52,6.96,8.70,10.05,11.82,13.07]) {
    hollows.push(roundArch(face,pos(u),.97,2.66,5.48,.49,.43));
  }
  for (const u of [15.15,16.79]) hollows.push(roundArch(face,pos(u),.92,2.64,5.49,.47,.23));
  hollows.push(lintel(face,pos(14.48),1.03,1.03,4.01,.35));
}
const back = facade([9.05,-6.03],[9.05,4.87]);
hollows.push(roundArch(back,5.44,1.11,4.87,6.89,.50,.30));

for (const [a,b] of [
  [[-9.88,-1.17],[-8.84,-1.17]],[[-8.84,-.03],[-9.88,-.03]],
  [[-9.88,-.03],[-9.88,-1.17]],
]) {
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(roundArch(facade(a,b),mid,.56,12.48,12.98,.24,.15));
}

const building = union([nave,gable,corbel,lantern,lanternCap,portalSteps,...ribs])
  .subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Brugkerk (Nieuwerbrug aan den Rijn)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-11.18,-5.25],[-11.26,-2.62],[-11.31,-.27],[-11.20,2.17],
      [-11.01,5.10],[-8.23,6.29],[-5.60,6.33],[-2.89,6.36],[.16,6.42],[3.07,6.39],
      [6.26,6.40],[8.95,6.30],[10.61,4.88],[10.58,2.26],[10.63,-.44],[10.61,-3.00],
      [10.50,-5.68],[8.53,-7.47],[5.49,-7.51],[2.65,-7.53],[-.54,-7.49],[-3.63,-7.50],
      [-6.69,-7.46],[-9.60,-7.41]],
    replacesBuildings: [bag],
    description: 'Zaalkerk van Cornelis Zaal met rondboogvensters, afgesnoten zadeldak en de peperbus boven de entree aan de Bruggemeestersstraat.',
    realWorld: {
      address: 'Bruggemeestersstraat 14, Nieuwerbrug aan den Rijn', bagRegisteredYear: 1917,
      openedYear: 1918, bagFootprintM2: 198.46, groundNapM: groundNap, ridgeNapM: 11.83,
      nearCupolaTopAhn5NapM: 14.238, nearCupolaTopAhn4NapM: 14.185, modelCupolaTopNapM: 14.34,
    },
    sources: ['https://rhcrijnstreek.nl/bronnen/lokale-historie/bodegraven-reeuwijk/nieuwerbrug-aan-den-rijn/brugkerk/',
      'https://www.brugkerk.nl/gemeente/historie',
      'https://commons.wikimedia.org/wiki/Category:Brugkerk_(Nieuwerbrug)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0497100000008317',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
