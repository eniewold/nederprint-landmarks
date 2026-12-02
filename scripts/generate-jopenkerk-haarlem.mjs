// Jopenkerk, voormalige Vestekerk of Jacobskerk te Haarlem.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'jopenkerk-haarlem';
const origin = [103432, 488419];
const angle = Math.atan2(-0.3304, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.77;
const ridgeNap = 15.92;
const spireNap = 22.26;
const base = 0;
const nap = z => z - groundNap;

function roofed(plan, planes, bottom = base) {
  let solid = prism(plan, bottom, 24);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const plan = [[-11.79,-6.94],[12.50,-6.94],[12.50,6.70],[-12.16,6.70]];
const roofPlanes = [[0,0.990,ridgeNap + 0.990 * 0.21],[0,-0.980,ridgeNap - 0.980 * 0.21]];
const nave = roofed(plan, roofPlanes);

// Gemetselde topgevels lopen boven de leien vlakken door.
const raisedGable = roofPlanes.map(([a,b,c]) => [a,b,c + 0.33]);
const rearGable = roofed([[-11.79,-6.95],[-11.46,-6.95],[-11.83,6.70],[-12.16,6.70]], raisedGable);
const frontGable = roofed(rect(12.19,-6.99,12.55,6.72), raisedGable);
const southGable = roofed(rect(-2.01,-7.11,1.52,-3.69),
  [[0.932,-0.083,11.88],[-0.954,-0.071,12.18]], nap(5.84));
const southGableKerb = hull([...ring3(rect(-2.01,-6.84,1.52,-3.69),nap(5.43)),
  ...ring3(rect(-2.01,-7.11,1.52,-3.69),nap(5.82)),
  ...ring3(rect(-2.01,-7.11,1.52,-3.69),nap(5.92))]);

// Twee lage ruimten van de brouwerij staan aan het plein binnen dezelfde BAG-contour.
const lower = roofed([[1.605,6.61],[5.23,6.61],[5.19,8.36],[1.605,8.33]],
  [[0.015,-0.311,5.331]]);
const higher = roofed([[5.185,6.62],[10.89,6.62],[10.89,9.23],[5.19,9.21]],
  [[-0.004,-0.038,4.416]]);
const details = [nave, rearGable, frontGable, southGable, southGableKerb, lower, higher];

function facadeRing(center, normal, profile, offset) {
  const [x,y] = center;
  const [nx,ny] = normal;
  return profile.map(([u,z]) => [x + nx * offset - ny * u, y + ny * offset + nx * u, nap(z)]);
}

function cut(center, normal, profile, depth = 0.39) {
  const [,low] = profile.reduce((a,b) => a[1] < b[1] ? a : b);
  const dev = (d, shift) => facadeRing(center, normal,
    profile.map(([u,z]) => [u,z + (z > low + 0.03 ? shift : 0)]),d);
  return hull([...dev(0.52,0.58), ...dev(-depth,-1.37 * depth)]);
}

function semicircle(width, foot, head) {
  const r = width / 2;
  const vertices = [[-r,foot],[r,foot]];
  for (let i=0; i<=10; i++) {
    const theta=Math.PI * i / 10;
    vertices.push([r*Math.cos(theta),head - r * (1 - Math.sin(theta))]);
  }
  return vertices;
}

function oculus(width, z) {
  return Array.from({length: 16}, (_,i) => [
    width * 0.5 * Math.cos(i*Math.PI/8), z + width * 0.5 * Math.sin(i*Math.PI/8),
  ]);
}

const windowCuts = [];
for (const [side,edge] of [[-1,-6.94],[1,6.70]]) {
  const [a,b]=[edge - 0.34 * side, edge + 0.28 * side].sort((a,b)=>a-b);
  const inset = [edge - 0.58 * side,edge - 0.04 * side].sort((a,b)=>a-b);
  const lip = [edge - 0.48 * side,edge + 0.28 * side].sort((a,b)=>a-b);
  details.push(hull([...ring3(rect(-11.47,inset[0],12.46,inset[1]),nap(8.81)),
    ...ring3(rect(-11.47,lip[0],12.46,lip[1]),nap(9.25)),
    ...ring3(rect(-11.47,lip[0],12.46,lip[1]),nap(9.48))]));
  for (const x of [-8.80,-5.25,-1.72,1.77,5.33,8.82,12.33]) {
    const high = side === 1 && x === 5.33 ? 9.91 : 9.24;
    details.push(prism(rect(x - 0.16,a,x + 0.16,b), base, nap(high)));
  }
  for (const x of [-10.30,-7.02,-3.49,0.02,3.54]) {
    windowCuts.push(cut([x,edge],[0,side],semicircle(1.95,3.24,8.16),0.50));
  }
  for (const x of [7.03,10.64]) {
    windowCuts.push(cut([x,edge],[0,side],oculus(1.91,7.18),0.45));
  }
}
windowCuts.push(cut([0.11,-7.11],[0,-1],oculus(0.94,10.54),0.31));
for (const [x, width] of [[-10.31,1.85],[-7.03,1.87],[-3.45,1.87],[0.06,2.13]]) {
  windowCuts.push(cut([x,6.70],[0,1],semicircle(width,0.90,2.88),0.35));
}

// Oorspronkelijke ingang aan de Vestestraat en het ronde raam in het timpaan.
windowCuts.push(cut([12.55,-0.16],[1,0],semicircle(3.21,0.92,4.83),0.50),
  cut([12.55,-0.17],[1,0],oculus(2.27,8.42),0.46));
for (const y of [-3.34,-2.36,2.01,2.99]) {
  windowCuts.push(cut([12.55,y],[1,0],semicircle(0.64,1.0,2.33),0.29));
}
for (const y of [-6.74,6.46]) {
  details.push(roofed(rect(12.35,y - 0.22,12.64,y + 0.22),raisedGable));
}

// Gebogen gevelband boven het roosvenster, met een onderste velling tegen de gevel.
const archCenter = [12.46,-0.15];
const archSpan = 2.81;
const archTilt = 3.25;
const archSpring = 7.79;
for (let i=0;i<12;i++) {
  const a=Math.PI * i/12;
  const b=Math.PI * (i+1)/12;
  const point=(t,w,z) => [w*Math.cos(t),archSpring + z*Math.sin(t)];
  const band = [point(a,archSpan,archTilt),point(b,archSpan,archTilt),
    point(b,archSpan+0.38,archTilt+0.39),point(a,archSpan+0.38,archTilt+0.39)];
  const seated = band.map(([u,z])=>[u,z-0.38]);
  const blended = band.map(([u,z])=>[u,z+0.16]);
  details.push(hull([...facadeRing(archCenter,[1,0],seated,0),
    ...facadeRing(archCenter,[1,0],blended,0),
    ...facadeRing(archCenter,[1,0],band,0.28)]));
}

// Drie sleuven in de voorste topgevel, de schoorsteen aan het plein en de nokstenen.
for (const y of [-0.70,-0.18,0.34]) {
  const high = 13.89 - Math.abs(y + 0.18) * 0.65;
  windowCuts.push(cut([12.55,y],[1,0],[
    [-0.15,12.42],[0.15,12.42],[0.15,high],[-0.15,high],
  ],0.35));
}
for (const x of [-11.81,12.38]) {
  details.push(prism(rect(x - 0.13,-0.40,x + 0.13,-0.02),nap(15.91),nap(16.52)));
}
details.push(prism(rect(4.93,6.27,5.63,6.95),base,nap(10.64)));

// De vierkante dakruiter begint in de nok, heeft galmgaten en een ingesnoerde spits.
const [tx,ty] = [0.06,-0.24];
const towerFoot = r => rect(tx-r,ty-r,tx+r,ty+r);
details.push(taper(towerFoot(1.07),towerFoot(0.79),14.45,17.21),
  prism(towerFoot(0.79), nap(17.16), nap(18.64)),
  hull([...ring3(towerFoot(0.79),nap(18.30)),...ring3(towerFoot(1.05),nap(18.63)),
    ...ring3(towerFoot(1.05),nap(18.68))]),
  taper(towerFoot(1.05),towerFoot(0.52),18.63,19.73),
  taper(towerFoot(0.52),towerFoot(0.13),19.71,21.94),
  taper(towerFoot(0.13),towerFoot(0.085),21.90,spireNap));
for (const normal of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const [nx,ny]=normal;
  windowCuts.push(cut([tx + nx * 0.79,ty + ny * 0.79],normal,
    [[-0.47,17.37],[0.47,17.37],[0.47,18.25],[-0.47,18.25]],0.25));
}

// Loopdeur en installatieopeningen in de huidige, lage pleingevel.
windowCuts.push(cut([3.43,8.34],[0,1],[[-1.42,0.91],[1.42,0.91],[1.42,2.57],[-1.42,2.57]],0.30),
  cut([8.02,9.22],[0,1],[[-2.15,0.91],[2.15,0.91],[2.15,3.49],[-2.15,3.49]],0.32));

const church = union(details).subtract(union(windowCuts));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length + ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:jopenkerk', church]],
  catalog: {
    name: 'Jopenkerk (Haarlem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-5,8],[-2,8],[2,9.7],[6,10.2],[9,10.2],[13,8],
      [13,-1],[13,-4],[13,-8],[9,-8],[5,-8],[2,-8],[-2,-8],[-9,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000063573'],
    description: 'Voormalige Vestekerk, later Jacobskerk, met ronde vensters, gemetselde fronten en een kleine dakruiter. Sinds 2010 brouwerij en horeca.',
    realWorld: {
      naveRidgeMetresAboveNap: ridgeNap, estimatedSpireMetresAboveNap: spireNap,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000063573',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.jopenkerk.nl/',
      'https://www.architectuurhaarlem.nl/activiteit/dag-van-de-architectuur-zelf-verzonnen-zelf-bedacht',
      'https://commons.wikimedia.org/wiki/File:2015_0512_Jopenkerk.jpg',
      'https://commons.wikimedia.org/wiki/File:Raakskerk_flickr.jpg',
      'https://isoglas.nl/portfolio/jopenkerk/',
      'https://www.tastytales.tv/breweries/jopen-bier/',
    ],
  },
});
