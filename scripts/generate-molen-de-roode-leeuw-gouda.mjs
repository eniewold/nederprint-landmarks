import { circle, downFaces, flag, hull, prism, ring3, scale, toStl, union, writeLandmark } from './efteling-kit.mjs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'molen-de-roode-leeuw-gouda';
const origin = [108343.60, 446806.51];
const angle = -132 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.96;
const base = -0.55;
const collarBottom = 8.15;
const galleryLevel = 12.52;
const capSeat = 24.35;
const axleHeight = 25.72;
const rotorX = 5.54;
const rotorDepth = 1.10;
const flight = 27.20;

const ring = (radius, segments = 48, phase = 0) => circle([0, 0], radius, segments, phase);
const oct = radius => ring(radius, 8, Math.PI / 8);
const frustum = (lower, z0, upper, z1) => hull([...ring3(lower,z0), ...ring3(upper,z1)]);

// De stenen romp staat precies in het ronde BAG-pand. De houten stelling
// is een dichte omloop op een schuine kraag ter vervanging van de fijne schoren.
const body = frustum(ring(5.84), base, ring(3.43), capSeat);
const gallery = frustum(ring(4.90), collarBottom, oct(8.35), galleryLevel - 0.55)
  .add(prism(oct(8.35), galleryLevel - 0.55, galleryLevel));
const capLower = ring(3.40);
const capEave = ring(1).map(([x,y]) => [x * 4.0, y * 3.42]);
const capShoulder = ring(1).map(([x,y]) => [x * 3.45, y * 2.64]);
const cap = union([
  frustum(capLower, 24.26, capEave, 25.06),
  frustum(capEave, 25.06, capShoulder, 27.42),
  frustum(capShoulder, 27.42, [[-2.25,0],[1.84,0]], 29.18),
]);
const tail = hull([
  ...ring3([[-7.55,-0.48],[-6.59,-0.48],[-6.59,0.48],[-7.55,0.48]], galleryLevel-0.18),
  ...ring3([[-4.0,-0.48],[-3.04,-0.48],[-3.04,0.48],[-4.0,0.48]], 25.76),
]);
const axle = hull([
  [2.53,-0.63,21.95], [2.53,0.63,21.95], [2.53,-0.63,26.35], [2.53,0.63,26.35],
  [5.55,-0.63,25.09], [5.55,0.63,25.09], [5.55,-0.63,26.35], [5.55,0.63,26.35],
]);

// Gevlucht in een gekozen X-stand, onder gelijke hoeken. Per end maakt de
// verspringing in breedte het verschil tussen de roede en het hekwerk leesbaar.
const tipSupports = [];
const blades = [];
for (const degrees of [45, 135, 225, 315]) {
  const phi = degrees * Math.PI / 180;
  const [dy,dz] = [Math.cos(phi),Math.sin(phi)];
  const point = (r, side) => [r * dy - side * dz, axleHeight + r * dz + side * dy];
  const outline = [
    point(-0.2,-0.50), point(2.4,-0.57), point(4.4,-0.91),
    point(flight/2-0.42,-1.0), point(flight/2,-0.47), point(flight/2,0.52),
    point(flight/2-0.56,0.75), point(5.0,0.77), point(2.25,0.53), point(-0.2,0.50),
  ];
  const onRotor = (y,z) => [[rotorX-rotorDepth/2,y,z],[rotorX+rotorDepth/2,y,z]];
  blades.push(hull(outline.flatMap(([y,z]) => onRotor(y,z))));
  if (dz < 0) {
    // De afbreekstut staat uitsluitend in het STL-bestand voor losse prints.
    const tip = [point(flight/2-0.98,-0.46),point(flight/2-0.98,0.46),
      point(flight/2-0.12,-0.46),point(flight/2-0.12,0.46)];
    tipSupports.push(hull(tip.flatMap(([y,z]) => [...onRotor(y,z+0.07),...onRotor(y,base)])));
  }
}
const hub = hull([
  [4.75,-0.55,24.88], [4.75,0.55,24.88], [6.43,0,26.61],
  [4.80,-0.84,25.39], [4.80,0.84,25.39], [6.08,-0.84,26.02], [6.08,0.84,26.02],
  [4.80,-0.73,26.55], [4.80,0.73,26.55],
]);
const mill = union([body,gallery,cap,tail,axle,hub,...blades]).simplify(0.00015);
if (mill.status() !== 'NoError' || mill.decompose().length !== 1 || mill.genus() !== 1) {
  throw new Error(JSON.stringify({status:mill.status(),genus:mill.genus(),
    parts:mill.decompose().map(part => part.boundingBox()), faces:downFaces(mill,base)}));
}

const catalog = {
  name: 'De Roode Leeuw (Gouda)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[8.0,0],[6.3,5.1],[6.3,-4.8],[1.5,8.5]],
  replacesBuildings: ['NL.IMBAG.Pand.0513100011116158'],
  description: 'Ronde stenen stellingmolen aan de Vest in Gouda, met een houten omloop, kap, staartbalk en gevlucht van 27,2 m.',
  realWorld: { address: 'Vest 65, Gouda', monumentNumber: 16957, flightM: flight,
    groundNapM: groundNap, bagRadiusM: 5.84, modelGalleryHeightM: galleryLevel },
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/16957',
    'https://www.molens.nl/ontdek-molens/alle-molens/de-roode-leeuw-te-gouda',
    'https://legacy.molendatabase.nl/nederland/molen.php?nummer=971',
    'https://commons.wikimedia.org/wiki/Category:De_Roode_Leeuw',
    'https://www.ahn.nl/ahn-viewer'],
};
await writeLandmark({slug, base, nodes: [['building:molen', mill]], catalog});

// De kaart krijgt geen afbreekstutten. De losse STL bevat dezelfde molen
// met uitsluitend afbreekstutten onder het onderste paar wieken.
const out = path.join(path.resolve(flag('--out', path.join(import.meta.dirname,'../models'))),slug);
const printName = `${slug}-1-${scale}.stl`;
const supported = union([mill,...tipSupports]);
if (supported.status() !== 'NoError' || supported.decompose().length !== 1) {
  throw new Error('Afbreekstutten sluiten niet aan op het gevlucht');
}
const {buffer, triangles} = toStl(supported.translate([0,0,-base]), 'NederPrint De Roode Leeuw met afbreekstutten');
await writeFile(path.join(out,printName),buffer);
console.log(JSON.stringify({supportedStl:printName, triangles, status:supported.status(), removableSupports:tipSupports.length}));
