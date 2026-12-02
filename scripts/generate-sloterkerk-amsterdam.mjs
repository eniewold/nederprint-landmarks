// Sloterkerk, Osdorperweg 28 in Sloten. De lokale +X-as wijst naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sloterkerk-amsterdam';
const origin = [114836, 483970];
const angle = 15.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.29;
const base = -.50;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, z(35));
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }
  return solid;
}

const nave = roofed(rect(-12.54, -5.62, 10.65, 6.64), [
  [-.001, -.791, 14.428], [-.001, .797, 13.639],
]);

// De consistorie heeft een driezijdige sluiting en een eigen lage kap.
const vestry = roofed([
  [10.45,-4.11],[13.54,-4.11],[13.54,-3.12],[15.56,-1.07],
  [15.56,2.08],[13.55,4.13],[13.55,5.12],[10.45,5.12],
], [
  [-.668,.029,14.767],[-.235,-.614,9.748],[-.282,.55,9.631],
]);

const tx = -14.43;
const ty = .475;
const squareAt = (x, y, half) => rect(x - half, y - half, x + half, y + half);
const squareCourse = (x, y, widths) => hull(widths.flatMap(([nap, half]) =>
  ring3(squareAt(x, y, half), z(nap))));
const tower = prism(rect(-16.29,-1.39,-12.49,2.34), base, z(16.23));
const stringCourse = squareCourse(tx,ty,[[5.87,1.66],[6.26,1.97],[6.39,1.97]]);
const cornice = squareCourse(tx,ty,[[15.78,1.70],[16.19,2.03],[16.43,2.03]]);
const oct = radius => circle([tx,ty],radius,8,Math.PI / 8);
const lantern = hull([
  ...ring3(oct(1.70),z(16.36)), ...ring3(oct(1.63),z(20.96)),
]);
const spire = hull([
  ...ring3(oct(1.60),z(20.60)), ...ring3(oct(1.67),z(20.86)),
  [tx,ty,z(29.82)],
]);

// Vier grotere frontalen verbinden de lantaarn met de naald.
const frontals = [[-1,0],[1,0],[0,-1],[0,1]].map(([nx,ny]) => {
  const edge = (nap, radius, half) => [-half, half].map(cross => [
    tx + nx * radius - ny * cross, ty + ny * radius + nx * cross, z(nap),
  ]);
  return hull([
    ...edge(20.20,1.05,.51), ...edge(20.20,1.50,.51),
    ...edge(20.99,1.65,.52), [tx+1.33*nx,ty+1.33*ny,z(22.40)],
  ]);
});

// De gemetselde hoeken zijn plaatsvaste penanten onder aparte kapjes.
const piers = [];
for (const x of [-12.17,10.30]) {
  for (const y of [-5.24,6.27]) {
    const height = x < 0 ? 11.57 : 10.65;
    piers.push(prism(squareAt(x,y,.49),base,z(height)));
    const tip = x < 0 ? height + 1.03 : height + .42;
    piers.push(squareCourse(x,y,[[height-.16,.48],[height+.11,.51],[tip,.17]]));
  }
}

function recess([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const half = width / 2;
  const outline = [
    [-half,sill],[half,sill],[half,spring],[.84*half,spring+.51*(apex-spring)],
    [.47*half,spring+.89*(apex-spring)],[0,apex],[-.47*half,spring+.89*(apex-spring)],
    [-.84*half,spring+.51*(apex-spring)],[-half,spring],
  ];
  const section = (offset, drop) => outline.map(([cross,height], i) => [
    x + nx * offset - ny * cross,
    y + ny * offset + nx * cross,
    z(height - (i < 2 ? 0 : drop)),
  ]);
  return hull([...section(.25,0),...section(-depth,1.58*(.25+depth))]);
}
function roundRecess([x,y],[nx,ny],nap,radius) {
  const section = (offset,r,drop) => circle([0,nap-drop],r,16).map(([cross,height]) => [
    x + nx * offset - ny * cross, y + ny * offset + nx * cross, z(height),
  ]);
  return hull([...section(.25,radius,0),...section(-.22,.81*radius,.65)]);
}
const relief = [
  recess([-16.29,ty],[-1,0],2.20,-.26,2.92,4.01,.50),
  recess([-16.29,ty],[-1,0],1.28,7.28,10.83,11.67,.35),
  roundRecess([-16.29,ty],[-1,0],13.84,.56),
  roundRecess([tx,-1.39],[0,-1],13.85,.56),
  roundRecess([tx,2.34],[0,1],13.86,.56),
  recess([15.56,.52],[1,0],1.31,1.08,2.52,3.16,.32),
];
for (const x of [-9.57,-5.34,-1.12,3.11,7.33]) {
  relief.push(recess([x,-5.62],[0,-1],1.83,2.60,6.74,7.62,.35));
  relief.push(recess([x,6.64],[0,1],1.80,2.58,6.71,7.58,.35));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  relief.push(recess([tx+1.53*nx,ty+1.53*ny],[nx,ny],1.08,16.79,19.36,20.15,.42));
}
const model = union([nave,vestry,tower,stringCourse,cornice,lantern,spire,...frontals,...piers])
  .subtract(union(relief));
if (model.status() !== 'NoError' || model.decompose().length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten kerkvolume');
}
const overhangs = downFaces(model, base);
if (overhangs.length) throw new Error('Steile neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', model]],
  catalog: {
    name: 'Sloterkerk (Amsterdam-Sloten)',
    origin, xAxis,
    groundSamplePoints: [[-19,-4],[-19,4],[-7,-8],[-7,8],[6,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012137946'],
    description: 'Waterstaatskerk met vierkante westtoren, achtzijdige lantaarn en driezijdige consistoriekamer.',
    category: 'kerk',
  },
});
