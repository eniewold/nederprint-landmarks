// Evangelisatiegebouw, Zaandam. Lengteas van de Botenmakersstraat naar het erf.
// Kerkzaal, consistorie en kosterij zijn afgeleid uit AHN, BAG en 3DBAG.
// De Jugendstil-voorgevel, de achtergevels en de dakkapel volgen de foto's.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'zaankerk-zaandam';
const origin = [116192.09, 495003.86];
const direction = Math.atan2(23.591, -11.164);
const xAxis = [Math.cos(direction), Math.sin(direction)];
const groundNap = .04;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline, base, 30));
}
const hallOutline = [[-13.055,-6.00],[3.16,-6.00],[3.31,-.08],[3.38,6.01],[-13.055,6.01]];
const hall = roofed(hallOutline, [[.004,.847,12.765],[.004,-.844,12.630]]);
const consistory = roofed([
  [3.03,-4.58],[9.53,-4.46],[9.37,6.01],[3.16,6.01],
], [[-.008,.001,4.234]]);
const vestibule = roofed([[3.02,-6.00],[5.53,-6.00],[6.02,-4.49],[3.11,-4.47]], [[-.009,.048,3.98]]);

// De straatgevel heeft rechte buitenpilasters en een gebogen overgang
// naar de verhoogde middenpartij. De doorsnede wordt langs X geëxtrudeerd.
const shoulder = [[6.0,9.49],[4.34,9.49],[4.34,9.15],[3.91,9.32],[3.42,9.64],
  [2.91,10.06],[2.48,10.55],[2.33,10.74],[2.33,12.72],[1.97,12.72],[1.97,12.47]];
const parapet = [...shoulder, ...shoulder.slice().reverse().map(([y,h]) => [-y,h])];
const frontProfile = [[-6,base],[6,base], ...parapet.map(([y,h]) => [y,z(h)])];
const front = prism(frontProfile,-13.21,-12.78).transform([
  0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1,
]);
const rearRidgeCap = hull([
  ...ring3(rect(2.74,-.45,3.30,.30),z(12.05)),
  [2.99,-.07,z(12.76)],
]);

const keeperOutline = [
  [-13.008,-11.982],[-4.08,-11.982],[-4.12,-10.44],[-4.27,-10.44],
  [-4.26,-5.95],[-12.99,-5.95],
];
const keeperHouse = roofed(keeperOutline, [
  [.017,-.970,1.37],[.013,.962,18.79],[.959,-.010,19.525],
]);
const keeperKitchen = roofed([
  [-4.23,-11.982],[-1.72,-11.982],[1.52,-11.98],[1.60,-9.27],
  [-3.03,-9.24],[-3.03,-10.45],[-4.29,-10.44],
], [[-.033,-.008,3.394]]);
const dormer = hull([
  ...ring3(rect(-13.04,-9.43,-11.12,-7.95),z(7.11)),
  [-13.04,-9.43,z(8.96)],[-13.04,-7.95,z(8.96)],
  [-11.12,-9.23,z(9.48)],[-11.12,-8.13,z(9.48)],
]);

const face = (x,y,nx,ny) => (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
const street = face(-13.21,0,-1,0);
const shift = (at, offset) => (u,d) => at(u+offset,d);

function recess(at, width, sill, shoulder, crown, depth=.43) {
  const arch = Array.from({length:9}, (_,i) => {
    const a = i*Math.PI/8;
    return [width/2*Math.cos(a), shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline = [[-width/2,sill],[width/2,sill],...arch];
  const section = (d, rise) => outline.map(([u,h],i) => [...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.37), ...section(.40,.50)]);
}
function pane(at,width,sill,head,depth=.34) {
  const outline = [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const section = (d,rise) => outline.map(([u,h],i) => [...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.44), ...section(.38,.52)]);
}
function moulding(at,width,level,reach) {
  const section = (d,h) => ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([
    ...section(-.16,level-.42),...section(reach,level),
    ...section(reach,level+.13),...section(-.16,level+.24),
  ]);
}
function pier(at,width,top) {
  const section=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([
    ...section(-.15,groundNap+base),...section(.16,groundNap+base),
    ...section(-.15,top),...section(.16,top-.10),
  ]);
}
const pilasters = [-5.64,-2.36,2.36,5.64].map(u => pier(shift(street,u),.58,Math.abs(u)<4?12.31:9.35));
const plate = moulding(street,3.86,9.69,.16);
const keeperStreet = face(-13.005,-8.99,-1,0);
const keeperCornice = moulding(keeperStreet,5.75,7.08,.18);

const niches = [];
for (const [u,width,sill,shoulder,crown] of [
  [-3.75,1.35,3.80,6.02,6.76],[-1.39,1.05,3.81,7.19,7.87],
  [0,1.29,3.81,7.25,8.05],[1.40,1.05,3.81,7.16,7.87],[3.76,1.35,3.79,6.02,6.75],
]) {
  niches.push(recess(shift(street,u),width,sill,shoulder,crown));
}
for (const u of [-3.75,3.75]) niches.push(recess(shift(street,u),1.52,.20,2.58,2.83,.41));
for (const u of [-5.30,-1.23,1.24,5.28]) niches.push(recess(shift(street,u),.91,.95,2.52,2.74,.34));
for (const u of [-1.52,-.76,0,.76,1.52]) {
  niches.push(recess(shift(street,u),.52,10.92,11.67,12.03,.22));
}

const rear = face(3.30,0,1,0);
for (const [u,head] of [[-4.50,7.48],[-2.85,7.51],[-.918,9.63],[.92,9.56],[2.83,7.59],[4.48,7.45]]) {
  niches.push(recess(shift(rear,u),1.28,4.77,head-.22,head,.37));
}
for (const u of [-3.38,-1.72,0,1.73,3.44,5.15]) {
  niches.push(pane(face(9.51-.014*(u+4.46),u,1,.014),1.13,1.83,3.65,.31));
}
for (const u of [-.3,1.77]) {
  niches.push(pane(face(u,-6,0,-1),1.33,4.75,7.31,.42));
}
for (const u of [-9.72,-6.18,-2.52,1.05]) {
  niches.push(pane(face(u,6.01,0,1),1.38,4.71,7.22,.39));
}
for (const u of [-9.71,-6.18,-2.52,1.05]) {
  niches.push(pane(face(u,6.01,0,1),1.08,1.08,2.63,.37));
}

for (const u of [-1.89,.01,1.88]) {
  const at = shift(keeperStreet,u);
  niches.push(pane(at,1.25,4.09,6.23,.36));
  if (u===1.88) niches.push(recess(at,1.02,.16,2.54,2.72,.35));
  else niches.push(pane(at,1.29,.87,2.68,.37));
}
niches.push(pane(face(-13.04,-8.68,-1,0),.95,7.48,8.57,.32));
niches.push(
  pane(face(-4.25,-8.93,1,0),.91,7.37,8.70,.31),
  pane(face(-4.25,-7.44,1,0),1.12,3.88,6.04,.34),
  pane(face(-4.25,-10.44,1,0),1.08,3.88,6.09,.34),
  pane(face(-4.25,-8.20,1,0),.91,.28,2.56,.36),
);

const church = union([
  hall,consistory,vestibule,front,rearRidgeCap,keeperHouse,keeperKitchen,dormer,
  plate,keeperCornice,...pilasters,
]).subtract(union(niches));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({
    status:church.status(), genus:church.genus(),
    parts:church.decompose().map(part => [part.volume(),part.boundingBox()]),
  }));
}
const steepFaces = downFaces(church,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes:[['building:kerk',church]],
  catalog:{
    name:'Zaankerk (Zaandam)', origin, xAxis, groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-14.3,-11.8],[-14.5,-8.5],[-14.67,-4.5],[-14.7,0],
      [-14.45,3.5],[-14.2,6.5],[-10,7.2],[-7,7.3],[-4,7.2],[-1,7.3],[2.5,7.4],
      [6,7.0],[9.6,7.2],[11,5.4],[11,2],[11,-1],[10.5,-4],[8,-6.2],
      [8,-9],[5,-10.9],[2,-12.9],[-1,-13.0],[-5,-12.8],[-9,-12.7]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000002919','NL.IMBAG.Pand.0479100000013791'],
  },
  title:'Zaankerk in Zaandam',
});
