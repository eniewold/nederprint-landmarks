import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-kerk-charlois-rotterdam';
const origin = [91590,434204];
const angle = -11.82 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .30;
const base = -.60;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0599100000616635';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(49)));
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
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
}

function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const navePlanes = [[.002,-.566,18.805],[-.004,.561,14.042]];
const nave = roofed([[-14.08,-5.27],[15.71,-5.23],[15.75,13.80],[-13.83,13.76]],navePlanes);
const annex = roofed([[-8.69,-13.99],[10.46,-14.28],[10.45,-6.08],[10.66,-5.13],
  [-8.71,-5.12]],[[-.003,-.010,5.187]]);
const westLink = roofed([[-13.43,-9.13],[-10.58,-11.01],[-8.58,-10.97],[-8.59,-5.24],
  [-13.94,-5.04]],[[.016,.012,3.026]]);
const westSides = [
  roofed([[-19.29,-1.34],[-13.91,-1.27],[-13.98,.49],[-19.30,.53]],
    [[.028,1.476,9.511]]),
  roofed([[-19.34,6.70],[-13.87,6.70],[-13.95,9.06],[-19.28,9.10]],
    [[.051,-1.468,21.94]]),
];

const shaft = hull([
  ...ring3(rectangle(-19.33,-13.78,-.44,8.69),base),
  ...ring3(rectangle(-19.33,-13.76,.57,7.23),height(10.24)),
  ...ring3(rectangle(-19.34,-13.81,.68,6.91),height(17.67)),
]);
function towerBelt(nap,amount) {
  return hull([
    ...ring3(rectangle(-19.28,-13.87,.76,6.83),height(nap-1.72*amount-.12)),
    ...ring3(rectangle(-19.34-amount,-13.80+amount,.67-amount,6.91+amount),height(nap)),
    ...ring3(rectangle(-19.32-amount,-13.82+amount,.69-amount,6.89+amount),height(nap+.14)),
  ]);
}
const towerBelts = [towerBelt(13.71,.105),towerBelt(17.59,.17)];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const capFoot = hull([
  ...ring3(octagon(-16.88,3.72,2.13),height(17.65)),
  ...ring3(octagon(-16.90,3.70,1.57),height(19.05)),
  ...ring3(octagon(-16.91,3.70,1.43),height(20.20)),
]);
const capTop = hull([
  ...ring3(octagon(-16.91,3.70,1.50),height(19.71)),
  ...ring3(octagon(-16.97,3.66,1.01),height(21.86)),
  ...ring3(octagon(-17.02,3.64,.52),height(24.34)),
  [-17.02,3.63,height(26.19)],
]);
function pier(outline, top) {
  const x = outline.reduce((sum,p)=>sum+p[0],0)/outline.length;
  const y = outline.reduce((sum,p)=>sum+p[1],0)/outline.length;
  return hull([
    ...ring3(outline,base),
    ...ring3(outline.map(([x0,y0])=>[.97*x0+.03*x,.96*y0+.04*y]),height(top-1.04)),
    ...ring3(rectangle(x-.31,x+.30,y-.22,y+.23),height(top)),
  ]);
}
const towerPiers = [
  pier([[-20.03,-1.19],[-19.52,-1.91],[-18.76,-1.42],[-19.19,-.09]],7.41),
  pier([[-20.11,9.38],[-19.69,9.84],[-18.89,9.12],[-19.09,8.33]],7.64),
  pier(rectangle(-16.79,-15.76,-2.16,-.98),6.90),
  pier(rectangle(-16.60,-15.66,8.80,10.01),7.21),
];
const wallPiers = [];
for (const [x0,x1,y0,y1,z] of [
  [-9.33,-8.27,13.59,14.57,10.37],[-4.40,-3.18,13.60,14.58,10.42],
  [.50,1.69,13.59,14.59,10.43],[5.45,6.55,13.60,14.59,10.43],
  [10.02,10.76,13.60,14.59,10.47],
  [-9.32,-8.40,-6.13,-5.08,10.41],[-4.41,-3.21,-6.14,-5.08,10.44],
  [.51,1.69,-6.17,-5.08,10.46],[5.48,6.56,-6.15,-5.08,10.40],
  [10.06,10.85,-6.05,-5.05,10.42],
  [15.40,16.42,-1.15,-.08,13.38],[15.55,16.57,8.40,9.22,13.12],
]) wallPiers.push(pier(rectangle(x0,x1,y0,y1),z));
wallPiers.push(
  pier([[-14.78,13.69],[-13.86,14.43],[-13.16,13.58],[-13.86,12.70]],10.61),
  pier([[-14.82,-5.86],[-14.32,-6.58],[-13.38,-5.69],[-13.79,-4.91]],10.44),
  pier([[15.28,-5.24],[16.01,-5.93],[16.55,-5.38],[15.83,-4.64]],10.53),
  pier([[15.11,13.63],[15.95,14.55],[16.50,14.00],[15.73,13.23]],10.62),
);
const eastPortal = roofed([[15.55,2.24],[17.71,2.28],[17.78,6.09],[15.53,6.12]],
  [[-.025,0,6.52]]);
const annexBand = hull([
  ...ring3([[-8.63,-13.92],[10.39,-14.19],[10.39,-13.76],[-8.63,-13.57]],height(4.94)),
  ...ring3([[-8.70,-14.08],[10.46,-14.35],[10.46,-13.68],[-8.70,-13.52]],height(5.31)),
  ...ring3([[-8.67,-14.06],[10.45,-14.33],[10.45,-13.71],[-8.67,-13.55]],height(5.59)),
]);
const annexPiers = [];
for (const x of [-8.58,-4.69,.13,4.63,10.29]) {
  annexPiers.push(hull([
    ...ring3(rectangle(x-.27,x+.27,-14.02-.015*(x+8.6),-13.45),base),
    ...ring3(rectangle(x-.25,x+.25,-14.12-.015*(x+8.6),-13.46),height(5.90)),
    [x,-13.79,height(6.10)],
  ]));
}

const hollows=[];
const west=facade([-19.34,8.62],[-19.34,-.42]);
hollows.push(roundArch(west,4.80,1.95,.55,2.03,.82,.59),
  lintel(west,4.70,.96,4.77,6.36,.40));
const bellFaces=[
  [facade([-19.34,6.91],[-19.34,.66]),3.12],
  [facade([-13.80,.67],[-13.80,6.91]),3.15],
  [facade([-13.80,6.91],[-19.34,6.91]),2.72],
  [facade([-19.34,.66],[-13.80,.67]),2.72],
];
for(const [face,mid] of bellFaces){
  for(const d of [-.65,.66]) {
    hollows.push(roundArch(face,mid+d,1.03,14.25,16.42,.58,.64));
    if (face !== bellFaces[1][0]) hollows.push(roundArch(face,mid+d,1.05,11.02,12.53,.61,.33));
  }
}
const north=facade([15.73,13.80],[-13.82,13.76]);
const south=facade([-14.07,-5.27],[15.71,-5.23]);
for(const [face,positions] of [[north,[2.36,7.46,12.42,17.42,22.26,27.23]],
  [south,[2.63,7.58,12.55,17.29,22.21,27.36]]]){
  for (const m of positions) hollows.push(pointed(face,m,2.10,face===south && m>5 && m<24 ? 5.79 : 1.91,7.19,9.37,.54));
}
const east=facade([15.70,-5.22],[15.73,13.79]);
hollows.push(pointed(east,9.47,2.29,5.78,10.23,12.48,.57),oculus(east,9.51,14.73,.63,.40));
for(const m of [3.04,16.21]){
  hollows.push(pointed(east,m,2.04,1.71,7.16,8.95,.52));
}
hollows.push(pointed(facade([17.71,2.29],[17.78,6.08]),1.86,2.09,.49,2.53,4.10,.58));
const southAnnex=facade([-8.67,-13.99],[10.45,-14.28]);
for(const m of [2.26,6.51,10.19,13.30,17.15]){
  hollows.push(pointed(southAnnex,m,m===10.19 ? 1.79 : 1.95,m===10.19 ? .54 : 1.18,3.26,4.52,.46));
}
hollows.push(lintel(facade([10.45,-14.22],[10.45,-6.14]),4.67,1.18,1.07,3.17,.44));

const building = union([nave,annex,westLink,...westSides,shaft,...towerBelts,capFoot,
  capTop,...towerPiers,...wallPiers,eastPortal,annexBand,...annexPiers]).subtract(union(hollows));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Oude Kerk Charlois (Rotterdam)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-21.17,-2.15],[-21.08,1.17],[-21.08,4.60],[-21.25,8.13],
      [-20.72,10.66],[-17.63,11.42],[-15.86,12.05],[-15.89,14.76],[-12.42,15.48],
      [-8.45,15.74],[-4.49,15.72],[-.42,15.73],[3.58,15.75],[8.49,15.75],
      [12.87,15.08],[16.98,15.38],[17.16,12.47],[17.74,9.66],[18.88,6.66],
      [18.91,2.95],[17.82,.48],[17.14,-2.21],[17.57,-5.32],[15.08,-6.84],
      [12.51,-6.91],[11.54,-8.68],[11.59,-12.49],[11.61,-15.34],[7.49,-15.55],
      [3.52,-15.49],[-.63,-15.49],[-4.60,-15.45],[-8.92,-15.26],[-9.87,-12.13],
      [-13.93,-10.76],[-14.68,-7.98],[-15.80,-6.21],[-16.10,-3.49],[-19.55,-3.04]],
    replacesBuildings: [bag],
    description: 'Neogotische kerk van J. Visser met Tudorvensters, lage zuidelijke aanbouw en zeventiende-eeuwse westtoren met ingesnoerde spits.',
    realWorld: {
      address: 'Charloisse Kerksingel 35, Rotterdam', churchMonumentNumber: 529863,
      towerMonumentNumber: 32859, bagRegisteredYear: 1900, naveYear: 1868,
      historicSpireYear: 1660, bagFootprintM2: 835.52, groundNapM: groundNap,
      ridgeNapM: 16.43, topAhn5NapM: 27.724, modelSpireTopNapM: 26.19,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/529863',
      'https://zoek.officielebekendmakingen.nl/gmb-2025-382921.html',
      'https://oudekerkcharlois.nl/historie-gebouw/',
      'https://verbouwing.oudekerkcharlois.nl/',
      'https://commons.wikimedia.org/wiki/Category:Oude_kerk_Charlois_(Rotterdam)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000616635',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
