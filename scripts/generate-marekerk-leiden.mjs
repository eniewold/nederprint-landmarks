import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'marekerk-leiden';
const origin = [93664,464137];
const angle = -1.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .45;
const base = -.62;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0546100000037813';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(58)));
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

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const aisleOutline = [
  [-16.03,-4.57],[-6.50,-14.73],[6.36,-14.68],[16.15,-4.35],
  [16.42,7.08],[6.68,17.90],[-5.48,18.64],[-15.72,8.42],
];
const drumOutline = [
  [-9.24,-2.08],[-3.76,-7.76],[4.92,-7.14],[9.83,-1.89],
  [9.84,5.56],[4.67,11.02],[-3.72,11.19],[-9.24,5.29],
];

// De lage omgang heeft bij de goten steilere dakvlakken dan naast de trommel.
const aislePlanes = [];
for (const [i,a] of aisleOutline.entries()) {
  const b = aisleOutline[(i+1)%aisleOutline.length];
  const dx = b[0]-a[0];
  const dy = b[1]-a[1];
  const len = Math.hypot(dx,dy);
  const inward = [-dy/len,dx/len];
  const origin = inward[0]*a[0]+inward[1]*a[1];
  aislePlanes.push([1.62*inward[0],1.62*inward[1],14.03+.009*i-1.62*origin],
    [.130*inward[0],.130*inward[1],16.86+.008*i-.130*origin]);
}
const aisle = roofed(aisleOutline,aislePlanes);
const drum = prism(drumOutline,height(16.33),height(29.59));
const domeCentre = [.338,1.473];

function scaledRing(polygon,centre,scale,nap) {
  return ring3(polygon.map(([x,y])=>[centre[0]+(x-centre[0])*scale,centre[1]+(y-centre[1])*scale]),height(nap));
}
const drumCornice = hull([
  ...scaledRing(drumOutline,domeCentre,.997,28.80),
  ...scaledRing(drumOutline,domeCentre,1.038,29.24),
  ...scaledRing(drumOutline,domeCentre,1.038,29.52),
  ...scaledRing(drumOutline,domeCentre,1.012,29.73),
]);
const dome = hull([
  ...scaledRing(drumOutline,domeCentre,1.010,29.50),
  ...scaledRing(drumOutline,domeCentre,.928,30.98),
  ...scaledRing(drumOutline,domeCentre,.814,32.50),
  ...scaledRing(drumOutline,domeCentre,.686,33.78),
  ...scaledRing(drumOutline,domeCentre,.551,34.80),
  ...scaledRing(drumOutline,domeCentre,.411,35.53),
  ...scaledRing(drumOutline,domeCentre,.273,36.03),
  ...scaledRing(drumOutline,domeCentre,.110,36.40),
]);
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const towerRing = (r,nap) => ring3(octagon(...domeCentre,r),height(nap));
const clockBase = hull([
  ...towerRing(2.20,35.50),...towerRing(2.56,36.28),...towerRing(2.54,36.75),
  ...towerRing(2.29,38.52),...towerRing(1.91,40.55),
]);
const lantern = hull([
  ...towerRing(1.90,39.96),...towerRing(1.91,40.72),...towerRing(1.87,44.88),
]);
const lanternRoof = hull([
  ...towerRing(1.86,44.43),...towerRing(2.21,44.95),...towerRing(2.20,45.34),
  ...towerRing(1.95,46.13),...towerRing(1.54,46.68),
  ...towerRing(.94,47.26),...towerRing(.63,47.79),...towerRing(.58,48.25),
]);
const ornament = hull([
  ...towerRing(.48,48.03),...towerRing(.49,48.80),...towerRing(.91,49.58),
  ...towerRing(.87,50.43),...towerRing(.53,51.57),
  ...towerRing(.32,52.60),[.463,1.340,height(54.02)],
]);

// De gebogen schoren lopen van buitenste steunpunten door tot aan de trommel.
const outerPiers = [[-16.02,-4.91],[-6.85,-14.46],[6.15,-14.90],[15.79,-5.20],
  [16.06,7.82],[6.33,17.88],[-6.18,18.23],[-15.92,8.57]];
const buttresses = [];
for (const [i,inner] of drumOutline.entries()) {
  const outer = outerPiers[i];
  const dx = outer[0]-inner[0];
  const dy = outer[1]-inner[1];
  const len = Math.hypot(dx,dy);
  const tx = dx/len;
  const ty = dy/len;
  const profile = [[-.54,13.4],[len+.16,13.4]];
  for (let step=10; step>=0; step--) {
    const t=step/10;
    profile.push([len*t,15.94+12.02*(1-t)**3.23]);
  }
  profile.push([-.54,27.98]);
  buttresses.push(prism(profile.map(([r,z])=>[r,height(z)]),-.56,.56).transform([
    tx,ty,0,0,0,0,1,0,ty,-tx,0,0,inner[0],inner[1],0,1,
  ]));
  const pier = roofed(rectangle(outer[0]-.83,outer[0]+.83,outer[1]-.76,outer[1]+.76),[[0,0,16.08]]);
  const pilaster = roofed(rectangle(inner[0]-.53,inner[0]+.53,inner[1]-.54,inner[1]+.54),[[0,0,28.95]],height(16.42));
  buttresses.push(pier,pilaster);
}

const porticoBody = roofed([[-16.39,-3.95],[-15.83,-4.02],[-12.02,-3.89],[-11.83,7.42],
  [-15.91,7.52],[-16.23,7.51]],[[-.014,-.438,17.077],[0,.446,15.682]]);
const portalWall = roofed(rectangle(-16.53,-15.58,-3.99,7.59),[[0,0,13.89]]);
const portalPediment = roofed(rectangle(-16.67,-15.72,-4.05,7.67),[
  [0,.449,15.77],[0,-.441,17.31],
]);
const doorGable = roofed(rectangle(-16.79,-16.08,-.13,3.98),[
  [0,.51,6.43],[0,-.49,8.36],
],height(5.76));
const doorFrame = roofed(rectangle(-16.81,-15.95,-.15,4.00),[[0,0,6.68]]);
const portalPiers = [
  roofed(rectangle(-16.54,-15.32,-3.87,-2.92),[[0,0,13.55]]),
  roofed(rectangle(-16.28,-15.32,6.04,7.12),[[0,0,13.56]]),
];
const entryStairs = hull([
  ...ring3(rectangle(-17.05,-15.99,-.67,4.52),base),
  ...ring3(rectangle(-17.05,-16.02,-.59,4.44),height(.75)),
  ...ring3(rectangle(-16.74,-15.98,-.40,4.25),height(1.00)),
]);

const southernAnnex = roofed([[-10.89,-14.27],[-9.83,-20.02],[-4.17,-19.34],
  [-3.88,-21.89],[.49,-21.21],[1.37,-17.35],[.78,-14.12],
  [-1.62,-14.54],[-1.71,-16.35],[-8.26,-17.26],[-9.95,-15.58],[-9.52,-14.21]],[
  [.154,-.729,-6.902],[-.162,1.144,29.034],[-1.379,-.199,2.314],[-2.018,-.128,-16.775],
]);
const southRearPorch = roofed([[-4.22,-19.13],[-3.87,-21.88],[2.91,-20.91],
  [2.33,-17.25],[-1.49,-17.23]],[
  [-.361,-.038,2.998],
]);
const annexLink = roofed([[-1.52,-14.43],[4.46,-14.33],[6.61,-14.08],[5.49,-17.04],
  [2.30,-17.38],[.36,-18.04],[-1.88,-17.16]],[[-.031,.624,15.442]]);
const annexJoin = roofed([[-10.58,-15.53],[-8.56,-17.35],[-1.48,-16.63],
  [-.82,-14.45],[-6.95,-13.89],[-9.93,-13.26]],[[.01,0,4.83]]);

// Kleine dakkapellen aan de lage omgang, onder de grote trommelramen.
const dormers = [];
for (const [x,y,t,nap] of [[.42,14.23,90,17.22],[12.25,1.54,0,17.18],[-9.03,10.36,134,17.19],
  [.32,-10.80,-90,17.22],[-9.13,-7.10,-134,17.23],[9.42,-7.39,-43,17.34]]) {
  const a=t*Math.PI/180;
  const nx=Math.cos(a);
  const ny=Math.sin(a);
  const p=(u,v,z)=>[x+u*nx-v*ny,y+u*ny+v*nx,height(z)];
  dormers.push(hull([
    p(-1.06,-.70,nap-.84),p(-1.06,.70,nap-.84),p(.56,-.70,nap-.84),p(.56,.70,nap-.84),
    p(.54,0,nap+1.23),p(-1.04,0,nap+1.47),
  ]));
}

const hollows = [];
for (const [i,a] of drumOutline.entries()) {
  const b = drumOutline[(i+1)%drumOutline.length];
  const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
  hollows.push(roundArch(facade(a,b),length/2,3.14,18.69,23.99,1.82,.79));
}
for (const [i,a] of aisleOutline.entries()) {
  if (i===7) continue; // de monumentale voorgevel staat voor dit vlak
  const b = aisleOutline[(i+1)%aisleOutline.length];
  const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
  const face = facade(a,b);
  hollows.push(roundArch(face,length/2,3.00,5.92,10.57,1.50,.54));
}
const front = facade([-16.50,7.66],[-16.50,-4.00]);
hollows.push(lintel(facade([-16.81,4.00],[-16.81,-.15]),2.075,1.93,1.02,5.65,.58));
for (const mid of [2.70,9.02]) hollows.push(roundArch(front,mid,1.18,2.86,5.55,.59,.32));
hollows.push(lintel(front,5.72,2.81,7.48,10.33,.23));
const clockOutline = octagon(...domeCentre,2.37);
const lanternOutline = octagon(...domeCentre,1.894);
for (const [i,a] of lanternOutline.entries()) {
  const b = lanternOutline[(i+1)%lanternOutline.length];
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(roundArch(facade(a,b),mid,1.00,41.00,43.46,.67,.40));
  if (i%2===1) {
    const c=clockOutline[i];
    const d=clockOutline[(i+1)%clockOutline.length];
    hollows.push(oculus(facade(c,d),Math.hypot(d[0]-c[0],d[1]-c[1])/2,38.35,.86,.46));
  }
}

const building = union([aisle,drum,drumCornice,dome,clockBase,lantern,lanternRoof,
  ornament,...buttresses,porticoBody,portalWall,portalPediment,doorGable,doorFrame,
  ...portalPiers,entryStairs,southernAnnex,southRearPorch,annexLink,annexJoin,
  ...dormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Marekerk (Leiden)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-18.2,-4.86],[-18.15,-2.17],[-18.24,.07],[-18.23,2.33],
      [-18.27,4.77],[-18.15,7.12],[-18.21,9.23],[-16.90,11.03],[-14.28,12.79],
      [-12.71,14.06],[-10.04,16.46],[-8.62,18.37],[-2.46,20.13],[.82,20.30],
      [3.62,20.21],[6.28,19.93],[8.93,17.49],[10.61,15.50],[13.31,13.46],
      [15.15,11.57],[17.78,9.77],[18.48,7.25],[18.13,4.37],[18.13,1.63],
      [18.23,-1.19],[18.31,-3.54],[17.63,-6.99],[14.79,-8.70],[13.32,-10.02],
      [11.77,-11.59],[9.89,-13.35],[8.16,-15.18],[6.63,-17.43],[3.96,-20.18],
      [3.65,-22.05],[1.07,-22.29],[-1.29,-22.89],[-4.61,-22.64],
      [-10.45,-16.87],[-12.55,-13.92],[-14.03,-12.09],[-16.18,-10.40],[-17.01,-8.25]],
    replacesBuildings: [bag],
    description: 'Achtzijdige classisistische centraalbouw met lage omgang, gebogen schoren, hoge trommel, koepel en natuurstenen portaal aan de Lange Mare.',
    realWorld: {
      address: 'Lange Mare 48, Leiden', bagRegisteredYear: 1649, bagFootprintM2: 964.82,
      groundNapM: groundNap, drumCorniceNapM: 29.65, mainDomeNapM: 36.40,
      nearTopAhn5NapM: 55.878, ornamentTopNapM: 54.02,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/25069',
      'https://www.visitleiden.nl/nl/locaties/300230734/marekerk',
      'https://commons.wikimedia.org/wiki/Category:Marekerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000037813',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
