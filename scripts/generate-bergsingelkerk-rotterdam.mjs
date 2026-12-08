import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'bergsingelkerk-rotterdam';
const origin = [91961,438974];
const angle = 68.20 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.21;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0599100000608307';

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

const hallPlanes = [[-.028,-1.078,16.899],[-.025,1.074,17.312]];
const hall = roofed([[-10.89,-6.49],[9.83,-6.56],[9.90,6.17],[-10.82,6.21]],hallPlanes);
const crossWing = roofed([[-7.02,-12.09],[3.46,-12.11],[5.83,-13.21],[5.88,11.67],
  [3.47,11.79],[-6.99,11.83]],[[1.07,-.001,17.925],[-1.063,0,16.701]]);
const rear = roofed([[8.03,-6.50],[12.35,-6.52],[13.0,-6.07],[14.71,-4.19],
  [15.02,-3.51],[15.82,3.19],[15.74,4.04],[15.0,6.27],[13.71,6.19],[8.03,6.17]],[
  [.004,-1.071,17.018],[.02,1.083,17.508],[-1.244,.029,29.11],
  [-.472,.858,21.809],[-.726,-.709,23.883],
]);
const frontHall = roofed([[-16.74,-5.00],[-10.45,-6.35],[-10.31,6.34],[-16.77,4.88]],[
  [.093,.895,17.581],[-.05,-.682,14.853],[.19,0,19.01],
]);
const frontBand = roofed([[-18.33,4.71],[-18.33,6.96],[-14.2,9.26],[-11.05,9.28],
  [-10.36,5.87],[-10.33,-5.82],[-11.09,-9.55],[-13.96,-9.55],[-18.37,-7.2],
  [-18.37,-4.96],[-19.20,-4.95],[-19.22,-4.07],[-18.70,-4.07],[-18.69,-2.36],
  [-19.22,-2.35],[-19.22,-1.68],[-18.70,-1.68],[-18.67,1.47],[-19.22,1.48],
  [-19.23,2.14],[-18.67,2.14],[-18.64,3.85],[-19.19,3.85],[-19.19,4.71]],[
  [.580,-.006,14.972],[.700,-.014,16.993],[0,0,7.23],
]);
const entryGable = roofed([[-19.06,-2.34],[-15.72,-2.31],[-15.71,2.12],[-19.06,2.13]],[
  [.13,1.06,8.35],[.13,-1.04,8.22],
]);
const sideEntries = [
  roofed([[-18.36,-8.60],[-15.30,-8.58],[-15.32,-5.67],[-18.37,-5.66]],[[.676,0,16.507]]),
  roofed([[-18.30,5.41],[-15.43,5.35],[-15.44,8.12],[-17.13,7.94],[-18.31,6.85]],
    [[.682,.011,16.02]]),
  roofed([[3.44,-15.62],[6.38,-16.98],[8.88,-11.36],[5.83,-10.54],[3.50,-11.86]],[
    [.77,1.554,29.169],[1.52,.119,4.087],[-1.03,-.20,13.12],
  ]),
  roofed([[12.31,4.14],[13.87,3.59],[15.16,4.17],[15.0,6.27],
    [13.84,6.21],[13.73,6.74],[13.02,6.74],[12.63,6.14]],[
    [-.127,-.966,14.727],[-1.159,-.17,25.228],
  ]),
];
const sideRooms = [
  roofed([[-12.22,-9.73],[-11.09,-9.55],[-8.55,-11.21],[-7.02,-11.19],
    [-6.91,-5.85],[-12.26,-5.85]],[[-.010,.007,10.435]]),
  roofed([[-11.05,9.28],[-8.50,10.95],[-7.0,10.94],[-6.95,6.13],[-11.10,6.13]],
    [[-.007,-.009,10.489]]),
  roofed([[3.41,6.0],[10.90,6.05],[10.90,9.17],[10.19,11.55],[3.48,11.78]],
    [[-.001,-.009,10.528]]),
  roofed([[4.53,-13.54],[9.95,-13.72],[9.95,-6.56],[4.53,-6.54]],
    [[-.009,.008,10.623]]),
];
const houseLink = roofed([[3.45,11.65],[3.45,14.51],[7.26,16.66],[10.78,15.42],
  [10.94,9.07],[7.99,9.91],[7.62,11.53]],[[-.001,-.006,7.729]]);
const house = roofed([[5.25,20.23],[10.77,23.3],[16.44,13.97],[14.98,13.15],
  [16.50,10.21],[12.92,8.35],[12.16,9.82],[10.68,9.05]],[
  [-.841,-.462,28.785],[.837,.463,-4.829],
]);
const houseChimneys = [
  roofed(rectangle(12.55,13.47,17.67,18.55),[[0,0,12.58]],height(7.80)),
  roofed(rectangle(9.06,9.95,20.82,21.69),[[0,0,12.54]],height(8.50)),
];

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const bigCentre=[-13.00,6.83];
const smallCentre=[-13.89,-6.47];
const bigRing=(r,z)=>ring3(octagon(...bigCentre,r),height(z));
const smallRing=(r,z)=>ring3(octagon(...smallCentre,r),height(z));
const bigShaft = hull([
  ...ring3(rectangle(-16.79,-10.45,3.99,9.22),base),
  ...bigRing(2.84,12.73),...bigRing(2.72,29.64),
]);
const bigSpire = hull([
  ...bigRing(2.62,28.88),...bigRing(2.80,29.47),...bigRing(2.49,30.50),
  ...ring3(octagon(-13.02,6.86,1.86),height(34.56)),
  ...ring3(octagon(-13.05,6.89,1.04),height(38.83)),
  ...ring3(octagon(-13.07,6.88,.53),height(40.60)),
  [-13.10,6.90,height(42.90)],
]);
const lowShaft = hull([
  ...ring3(rectangle(-16.66,-11.32,-9.13,-4.19),base),
  ...smallRing(2.14,12.53),...smallRing(2.10,20.36),
]);
const lowSpire = hull([
  ...smallRing(2.075,20.01),...smallRing(2.21,20.44),...smallRing(1.93,21.31),
  ...smallRing(1.47,22.64),...smallRing(.83,24.00),[-13.87,-6.42,height(25.38)],
]);
const lowCollar = hull([
  ...smallRing(2.03,19.80),...smallRing(2.22,20.30),
  ...smallRing(2.21,20.50),...smallRing(2.10,20.60),
]);
const shaftDetails=[];
for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const pos=(r,t,z)=>[bigCentre[0]+r*dx-t*dy,bigCentre[1]+r*dy+t*dx,height(z)];
  shaftDetails.push(hull([
    pos(2.55,-1.13,28.22),pos(2.55,1.13,28.22),
    pos(2.35,-1.11,28.23),pos(2.35,1.11,28.23),
    pos(2.80,-1.10,29.23),pos(2.80,1.10,29.23),
    pos(2.60,0,30.79),pos(1.98,0,30.78),
  ]));
  shaftDetails.push(hull([
    pos(1.12,-.40,35.81),pos(1.12,.41,35.81),
    pos(.97,-.39,35.82),pos(.97,.41,35.82),
    pos(1.58,-.40,37.83),pos(1.58,.41,37.83),
    pos(1.29,0,39.46),pos(.77,0,39.35),
  ]));
}
const frontPiers=[];
for(const y of [-4.33,4.20]){
  frontPiers.push(hull([
    ...ring3(rectangle(-17.96,-16.25,y-.40,y+.41),base),
    ...ring3(rectangle(-17.92,-16.25,y-.34,y+.36),height(6.89)),
    ...ring3(rectangle(-17.15,-16.31,y-.26,y+.27),height(11.62)),
    [-16.70,y,height(14.03)],
  ]));
}

const hollows=[];
const mainFace=facade([-16.75,4.89],[-16.74,-5.00]);
hollows.push(roundArch(mainFace,4.95,7.17,6.59,10.48,2.54,.47),
  oculus(mainFace,4.94,10.36,1.73,.79),
  roundArch(mainFace,4.61,.46,13.69,14.53,.28,.31),
  roundArch(mainFace,5.30,.46,13.69,14.53,.28,.31));
const frontDoor=facade([-19.04,2.12],[-19.04,-2.32]);
hollows.push(roundArch(frontDoor,2.23,2.50,.43,3.06,1.10,.62));
for(const [a,b] of [[[-18.66,3.85],[-18.67,1.47]],[[-18.70,-1.68],[-18.70,-4.07]]]){
  hollows.push(roundArch(facade(a,b),1.20,1.34,.40,2.31,.61,.52));
}
const tallOct=octagon(...bigCentre,2.72);
for(let i=0;i<tallOct.length;i+=1){
  const a=tallOct[i];
  const b=tallOct[(i+1)%tallOct.length];
  const m=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face=facade(a,b);
  if(i%2===1){
    hollows.push(roundArch(face,m,1.07,16.12,23.14,.66,.68),
      roundArch(face,m,.63,24.65,25.65,.45,.43),oculus(face,m,28.33,.79,.43));
  } else {
    hollows.push(roundArch(face,m,.64,24.93,25.60,.35,.34));
  }
}
const smallOct=octagon(...smallCentre,2.107);
for(let i=0;i<smallOct.length;i+=1){
  const a=smallOct[i];
  const b=smallOct[(i+1)%smallOct.length];
  const m=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face=facade(a,b);
  for(const d of [-.40,.41]) hollows.push(roundArch(face,m+d,.59,16.30,19.04,.45,.23));
}
const wingSides=[
  facade([-7.01,-12.09],[3.46,-12.11]),
  facade([3.47,11.79],[-6.98,11.83]),
];
for(const face of wingSides){
  for(const m of [1.71,3.49,5.24,6.97,8.72]){
    hollows.push(roundArch(face,m,1.17,5.36,8.26,.59,.56),
      roundArch(face,m,.73,1.12,2.63,.37,.38));
  }
}
for(const [a,b,m] of [[[12.35,-6.52],[14.71,-4.19],1.61],
  [[15.02,-3.51],[15.82,3.19],3.08],[[15.74,4.04],[15.0,6.27],1.07]]) {
  hollows.push(roundArch(facade(a,b),m,1.79,4.84,8.01,.71,.49));
}
for(const [a,b,positions] of [
  [[5.25,20.23],[10.77,23.3],[1.49,4.36]],
  [[10.77,23.3],[16.44,13.97],[1.72,4.76,8.34]],
]){
  const face=facade(a,b);
  for(const m of positions) {
    hollows.push(lintel(face,m,1.05,1.11,3.02,.37),lintel(face,m,1.07,4.13,6.10,.38));
  }
}

const building = union([hall,crossWing,rear,frontHall,frontBand,entryGable,...sideEntries,
  ...sideRooms,houseLink,house,...houseChimneys,bigShaft,bigSpire,lowShaft,lowSpire,
  lowCollar,...shaftDetails,...frontPiers]).subtract(union(hollows));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Bergsingelkerk (Rotterdam)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-20.59,-4.94],[-20.65,-2.27],[-20.64,.01],[-20.63,2.31],
      [-20.57,4.71],[-19.28,7.55],[-16.77,9.76],[-14.24,10.69],[-11.25,10.61],
      [-9.34,12.05],[-6.25,13.22],[-2.81,13.22],[.80,13.40],[2.12,15.32],
      [5.50,17.81],[3.92,20.37],[6.65,22.70],[10.19,24.61],[13.12,21.61],
      [15.02,18.63],[17.31,14.92],[17.71,10.00],[16.45,7.37],[17.73,4.79],
      [17.36,1.48],[17.10,-2.28],[16.93,-5.45],[14.31,-7.22],[11.28,-7.64],
      [9.56,-8.17],[8.07,-10.24],[5.88,-13.71],[5.14,-17.35],[1.94,-16.17],
      [1.80,-13.37],[-2.15,-13.38],[-5.66,-13.39],[-8.61,-12.65],[-10.90,-11.24],
      [-14.04,-10.90],[-16.54,-9.71],[-19.01,-8.26]],
    replacesBuildings: [bag],
    description: 'Kruiskerk van Tjeerd Kuipers met twee ongelijke torens, roosvenster, veelhoekige achterbouw en aangebouwde pastorie.',
    realWorld: {
      address: 'Bergsingel 150–152, Rotterdam',
      bagRegisteredYear: 1914, openedYear: 1915, bagFootprintM2: 814.53,
      groundNapM: groundNap, ridgeNapM: 17.39, topAhn5NapM: 44.299,
      modelMainSpireTopNapM: 42.90, modelSmallSpireTopNapM: 25.38, rectoryRidgeNapM: 11.98,
    },
    sources: ['https://omdrotterdam.nl/monument/bergsingelkerk/',
      'https://commons.wikimedia.org/wiki/Category:Bergsingelkerk_(Rotterdam)',
      'https://www.archimon.nl/zuidholland/rotterdambergsingelkerk.html',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/f91d279e-755c-5e9e-9466-67c4c9f008c3',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000608307',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
