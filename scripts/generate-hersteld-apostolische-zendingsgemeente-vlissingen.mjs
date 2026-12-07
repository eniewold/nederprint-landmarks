import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hersteld-apostolische-zendingsgemeente-vlissingen';
const origin = [29116,385310];
const angle = 43.5 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.10;
const base = -.53;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0718100000000782';

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(23)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const profile = [[-r,sill],[r,sill]];
  for (let i = 0; i <= 8; i++) {
    const theta = i * Math.PI / 8;
    profile.push([r*Math.cos(theta),spring+rise*Math.sin(theta),true]);
  }
  return opening(face,centre,profile,depth);
}

const hall = roofed([[11.77,-1.18],[13.53,8.71],[4.42,9.44],[-4.85,9.32],
  [-4.91,.16],[-3.14,.17],[-3.17,-1.38]],
  [[-.030,-1.299,22.494],[.008,1.312,12.168],[1.525,-.015,17.835],[-1.402,.244,27.936]]);
const westAnnex = roofed([[-13.20,.13],[-13.13,-5.06],[-2.98,-5.23],
  [-3.15,-1.27],[-3.08,.19]],
  [[-.001,1.330,16.653],[.002,-1.334,10.210]]);
const link = roofed([[-15.01,-3.86],[-14.99,-5.03],[-12.95,-5.03],[-12.94,-3.86]], [[.004,-.007,9.118]]);
const front = facade([11.77,-1.18],[13.53,8.71]);
const rear = facade([-4.91,9.32],[-4.91,.16]);
const mid = 5.01;

function cornice(face, from, to, startNap, lipNap, endNap, projection) {
  const footprint = (inset, outside) =>
    [face(from,inset),face(to,inset),face(to,outside),face(from,outside)];
  return hull([
    ...ring3(footprint(-.31,-.062),height(startNap)),
    ...ring3(footprint(-.29,projection),height(lipNap)),
    ...ring3(footprint(-.28,projection-.014),height(endNap)),
  ]);
}

const frieze = cornice(front,.13,9.91,10.23,10.54,10.71,.14);
const crown = cornice(front,.12,9.92,10.65,11.06,11.19,.25);
const portal = prism([front(mid-1.10,-.27),front(mid+1.10,-.27),front(mid+1.10,.17),
  front(mid-1.10,.17)],base,height(5.15));
const portalHood = cornice(front,mid-1.077,mid+1.071,4.58,5.06,5.22,.245);
const plaque = hull([
  ...ring3([front(mid-.43,-.15),front(mid+.43,-.15),front(mid+.43,.16),
    front(mid-.43,.16)],height(5.10)),
  [...front(mid-.38,.13),height(5.45)],[...front(mid+.38,.13),height(5.45)],
  [...front(mid,-.09),height(5.65)],[...front(mid,.115),height(5.64)],
]);

function dormer(face, centre, sill, head, near, far, halfWidth, spread) {
  return hull([
    [...face(centre-halfWidth-spread,near),height(sill)],
    [...face(centre+halfWidth+spread,near),height(sill)],
    [...face(centre-halfWidth-spread,far),height(sill+.04)],
    [...face(centre+halfWidth+spread,far),height(sill+.04)],
    [...face(centre-halfWidth,near),height(head)],
    [...face(centre+halfWidth,near),height(head)],
    [...face(centre-halfWidth,far),height(head-.12)],
    [...face(centre+halfWidth,far),height(head-.12)],
  ]);
}

const frontDormer = dormer(front,mid,10.97,12.83,-.08,-1.56,.57,.17);
const rearDormer = dormer(rear,5.23,10.42,12.60,-.11,-1.47,.65,.16);
const dormerFront = facade(front(mid-.56,-.08),front(mid+.56,-.08));
const recesses = [
  roundArch(front,mid,1.53,2.03,4.19,.72,.54),
  lintel(dormerFront,.56,.81,11.31,12.54,.27),
];
for (const centre of [1.32,3.76,6.21,8.66]) {
  recesses.push(roundArch(front,centre,1.59,5.21,8.76,.84,.46));
}
const building = union([hall,westAnnex,link,frieze,crown,portal,portalHood,plaque,frontDormer,rearDormer])
  .subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hersteld Apostolische Zendingsgemeente (Vlissingen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[13.48,-.75],[13.81,.92],[14.12,2.68],[14.42,4.35],[14.67,6.02],
      [15.05,7.99],[16.77,1.48],[17.22,5.14],[-6.08,2.21],[-6.55,5.43],[-6.38,7.83]],
    replacesBuildings: [bag],
    description: 'Voormalige Lutherse kerk met schilddak, vier rondboogvensters in de lijstgevel aan de Walstraat en een lage achtervleugel.',
    realWorld: {
      address: 'Walstraat 23, Vlissingen', rijksmonument: 37807, constructionYear: 1735,
      enlargementYear: 1778, bagFootprintM2: 237.40, groundNapM: groundNap,
      ridgeNapM: 17.36, highestAhn5ReturnNapM: 17.393, annexRidgeNapM: 13.43,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/37807',
      'https://www.openmonumentendag.nl/monument/kerk-apostolische-zendinggemeente/',
      'https://www.zeeland.com/nl-nl/visit/601_nl/hersteld-apostolisch-zendingsgemeenschap-in-vlissingen',
      'https://commons.wikimedia.org/wiki/File:1095_Walstraat_23_37807.JPG',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0718100000000782',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
