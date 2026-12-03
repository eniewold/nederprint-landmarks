import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'cultureel-centrum-bullekerk-zaandam';
const groundNap = 0.67;
const base = -0.78;
const elevation = value => value - groundNap;
const roofed = (plan, planes) => planes.reduce((mesh, [a, b, z]) => {
  const magnitude = Math.hypot(a, b, 1);
  return mesh.trimByPlane([a / magnitude, b / magnitude, -1 / magnitude], -elevation(z) / magnitude);
}, prism(plan, base, 32));
const westRoof = [[-0.021, 1.522, 20.628], [0, -1.515, 21.065]];
const eastRoof = [[0.019, 1.481, 20.534], [0.005, -1.507, 21.281]];
const transeptRoof = [[1.521, 0.013, 18.59], [-1.430, -0.015, 22.82]];
const westNave = [[-22.72, -6.48], [2.78, -6.41], [2.76, 6.05], [-22.69, 6.17]];
const eastNave = [[0, -6.41], [24.70, -6.20], [24.60, 6.25], [0, 5.99]];
const transept = [[-4.98, -12.25], [7.89, -12.22], [7.53, 12.19], [-4.94, 12.12]];
const southAnnex = [[-20.67,-11.08], [-4.88,-11.27], [-4.93,-6.42], [-20.72,-6.45]];
const northWing = [[-13.77,5.86], [-4.83,5.86], [-4.90,11.86], [-13.79,11.71]];

function pier(x, y, angle, reach, nap, width = 1.05) {
  const lower = rect(-width * 0.51, -0.42, width * 0.51, reach);
  const mid = rect(-width / 2, -0.42, width / 2, reach * 0.77);
  const upper = rect(-width / 2, -0.42, width / 2, reach * 0.31);
  return hull([...ring3(lower, base), ...ring3(lower, elevation(2.40)),
    ...ring3(mid, elevation(4.35)), ...ring3(upper, elevation(nap))])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}
function opening(x, y, axis, bottom, width, tall, depth = 0.42, arch = 0.90) {
  const half = width / 2;
  const spring = tall - half * arch;
  const profile = [[-half,0], [half,0], [half,spring],
    [half*0.68,tall-half*0.34], [0,tall], [-half*0.68,tall-half*0.34], [-half,spring]];
  const near = profile.map(([a,b]) => [a,b,-0.23]);
  const far = profile.map(([a,b]) => [a*0.93,Math.max(0,b-(depth+0.23)*1.22),depth]);
  return hull([...near, ...far]).rotate([90, 0, axis]).translate([x, y, elevation(bottom)]);
}

function dial(x, y, axis, bottom) {
  const radius = 0.68;
  const outline = Array.from({length:16},(_,index)=> {
    const angle = index * Math.PI / 8;
    return [radius * Math.cos(angle), radius + radius * Math.sin(angle)];
  });
  const front = outline.map(([u,v])=>[u,v,-0.23]);
  const back = outline.map(([u,v])=>[u*0.88,Math.max(0,v-0.58),0.23]);
  return hull([...front,...back]).rotate([90,0,axis]).translate([x,y,elevation(bottom)]);
}

const bodies = [
  roofed(westNave, westRoof),
  roofed(eastNave, eastRoof),
  roofed(transept, transeptRoof),
  roofed(southAnnex, [[-0.007,-1.009,-2.687],[0.005,1.004,16.328],
    [1.267,-0.005,30.735],[-1.188,-0.021,-2.044]]),
  roofed(northWing, [[0.010,0.969,3.156],[0.001,-0.998,21.431],[1.366,0.005,28.189]]),
  roofed(rect(-25.94,-2.22,-22.61,2.07), [[-0.004,0.715,9.598],[0.003,-0.765,9.601]]),
  roofed(rect(24.55,-2.37,27.98,2.31), [[-0.26,0.94,16.89],[-0.26,-0.96,16.88]]),
  roofed(rect(0.13,-14.24,2.92,-12.05), [[-0.391,-0.046,4.972],[0.458,-0.046,3.765]]),
  roofed(rect(0.16,12.02,2.95,14.24), [[0.42,-0.027,4.65],[-0.39,-0.025,5.77]]),
];

// De tuitgevels steken met schouders en een gemetselde bekroning boven de kappen uit.
for (const [x0, x1, roof] of [[-22.79,-21.89,westRoof],[23.88,24.78,eastRoof]]) {
  bodies.push(
    roofed(rect(x0,-6.19,x1,6.14), roof.map(([a,b,z])=>[a,b,z+0.43])),
    box(x0,-0.62,elevation(19.25),x1,0.40,elevation(22.30)),
  );
}
for (const [a,b] of [[-12.31,-11.38],[11.27,12.24]]) {
  bodies.push(
    roofed(rect(-4.89,a,7.63,b),transeptRoof.map(([x,y,z])=>[x,y,z+0.43])),
    box(0.93,a,elevation(19.65),1.87,b,elevation(21.83)),
  );
}

for (const x of [-22.09,-18.13,-14.17,-10.07]) {
  bodies.push(pier(x,6.15,0,1.18,7.98),pier(x,-6.44,180,1.17,7.95));
}
for (const x of [11.77,15.72,19.83,23.98]) {
  bodies.push(pier(x,6.07,0,1.15,7.93),pier(x,-6.26,180,1.16,7.99));
}
for (const [x,y,axis] of [[-22.69,-5.85,90],[-22.69,5.68,90],[24.64,-5.78,-90],[24.64,5.73,-90],
  [-4.92,11.63,90],[7.56,11.66,-90],[-4.92,-11.85,90],[7.76,-11.85,-90]]) {
  bodies.push(pier(x,y,axis,1.08,8.35));
}

// Dubbele achtzijdige kloklantaarn met blinde openingen en afgesloten kernen.
const tx = 1.46;
const ty = -0.12;
const square = (width) => rect(tx-width/2,ty-width/2,tx+width/2,ty+width/2);
const octagonal = width => {
  const radius = width/(2*Math.cos(Math.PI/8));
  return Array.from({length:8},(_,index)=>{
    const angle=Math.PI/8+index*Math.PI/4;
    return [tx+radius*Math.cos(angle),ty+radius*Math.sin(angle)];
  });
};
const loft = (lower, upper, bottom, top) => hull([
  ...ring3(lower,elevation(bottom)), ...ring3(upper,elevation(top)),
]);
bodies.push(
  prism(square(5.83),elevation(14.55),elevation(26.55)),
  loft(square(5.77),square(6.11),26.40,26.80),
  loft(square(6.08),octagonal(3.55),26.79,28.30),
  prism(octagonal(3.55),elevation(28.26),elevation(31.52)),
  loft(octagonal(3.52),octagonal(3.74),31.40,31.72),
  loft(octagonal(3.72),octagonal(2.14),31.70,32.33),
  prism(octagonal(2.14),elevation(32.27),elevation(34.85)),
  loft(octagonal(2.11),octagonal(1.28),34.73,35.87),
  hull([...ring3(octagonal(1.29),elevation(35.81)),[1.32,-0.06,elevation(37.45)]]),
);

const cuts = [
  opening(-25.94,-0.13,90,1.05,1.63,4.20),
  opening(27.98,-0.06,-90,1.05,1.68,4.28),
  opening(1.53,14.24,0,0.94,1.05,2.54,0.33),
  opening(1.50,-14.24,180,0.94,1.05,2.54,0.33),
  dial(tx-2.915,ty,90,24.49), dial(tx+2.915,ty,-90,24.49),
  dial(tx,ty+2.915,0,24.49), dial(tx,ty-2.915,180,24.49),
];
for (const x of [-20.10,-16.10,-12.20,9.45,13.75,17.74,21.77]) {
  const north = x < 0 ? 6.10 : 6.01+(x-9.5)*0.012;
  const south = x < 0 ? -6.44 : -6.40+(x-9.5)*0.012;
  cuts.push(opening(x,north,0,3.72,1.97,6.40,0.49), opening(x,south,180,3.68,1.98,6.39,0.49));
}
for (const y of [-3.61,3.64]) {
  cuts.push(opening(-22.78,y,90,3.22,2.03,7.19,0.53),
    opening(24.77,y,-90,3.15,2.04,7.15,0.54));
}
for (const x of [-1.80,4.62]) {
  cuts.push(opening(x,12.23,0,3.42,2.15,6.66,0.48),
    opening(x,-12.30,180,3.39,2.17,6.64,0.48));
}
for (const x of [-18.76,-15.08,-11.33,-7.53]) {
  cuts.push(opening(x,-11.13,180,1.74,1.12,2.22,0.36,0.60));
}
for (const offset of [-0.95,0.95]) {
  cuts.push(opening(tx-2.915,ty+offset,90,21.77,1.03,2.22,0.47,0.53),
    opening(tx+2.915,ty+offset,-90,21.77,1.03,2.22,0.47,0.53),
    opening(tx+offset,ty+2.915,0,21.77,1.03,2.22,0.47,0.53),
    opening(tx+offset,ty-2.915,180,21.77,1.03,2.22,0.47,0.53));
}
for (const [x,y,angle] of [[tx-1,ty,90],[tx+1,ty,-90],[tx,ty+1,0],[tx,ty-1,180]]) {
  const a = angle * Math.PI / 180;
  const shift = (distance) => [x - Math.sin(a) * distance,y + Math.cos(a) * distance];
  const [xl,yl] = shift(0.775);
  cuts.push(opening(xl,yl,angle,28.55,0.96,2.54,0.53));
  const [xu,yu] = shift(0.07);
  cuts.push(opening(xu,yu,angle,32.50,0.92,1.80,0.32));
}

let church = union(bodies);
for (const cut of cuts) church = church.subtract(cut);
console.log('Overhang', downFaces(church, base));
if (church.decompose().length !== 1) throw new Error('Kerk bestaat uit losse delen');

const angle = 8.62 * Math.PI / 180;
await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Cultureel Centrum Bullekerk (Zaandam)',
    origin: [116356, 495349],
    xAxis: [Math.cos(angle), Math.sin(angle)],
    groundHeight: groundNap,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-27.0,-2.8],[-26.8,2.9],[-21.1,-11.9],[-10.8,-12.29],
      [4.1,-13.1],[12.5,-8.7],[22.8,-8.4],[29.1,1.22],[22.94,8.18],
      [12.49,7.7],[4.4,13.1],[-12.4,12.78],[-21.95,8.02]],
    replacesBuildings: ['NL.IMBAG.Pand.0479100000000964'],
    description: 'Verlengde renaissancekruiskerk met bakstenen tuitgevels, historische portalen, een consistorie en houten vieringtoren met dubbele lantaarn.',
    realWorld: {
      construction: '1638–1640',
      eastExtension: 1680,
      westExtension: 1672,
      nationalMonument: 40064,
      consistory: 1861,
      bagFootprintM2: 925.73,
      groundNapM: groundNap,
      mainRidgeNapM: 21.2,
      highestAhnReturnNapM: 37.696,
      modelledCrownNapM: 37.45,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/40064',
      'https://stadsherstel.nl/monumenten/westzijde-75-westzijderkerk-bullekerk/',
      'https://www.openmonumentendag.nl/monument/westzijderkerk-bullekerk/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000964',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
