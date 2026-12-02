// Sint-Barbarakapel, begraafplaats St. Barbara te Haarlem, 1892 (Nelis).
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-barbarakapel-haarlem';
const origin = [104352, 490389];
const angle = Math.atan2(-0.413, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.86;
const base = 0;
const majorRidge = 16.77;
const towerTop = 31.52;
const naveY = -0.40;
const nap = z => z - groundNap;

function cutRoof(body, planes) {
  for (const [a,b,c] of planes) {
    const length = Math.hypot(a,b,1);
    body = body.trimByPlane([a / length,b / length,-1 / length],-nap(c) / length);
  }
  return body;
}

function roofed(plan, planes, lo = groundNap) {
  return cutRoof(prism(plan,nap(lo),nap(34)),planes);
}

function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

const naveRoof = [[0.014,1.102,17.042],[0.014,-1.108,16.172]];
const church = roofed([[-7.44,-6.44],[8.39,-6.40],[8.39,-6.08],[9.06,-6.08],
  [9.08,-4.07],[10.96,-4.035],[11.03,-3.69],[11.25,-3.69],[11.22,2.918],
  [10.63,3.05],[10.63,3.17],[9.17,3.195],[9.07,5.15],[8.45,5.23],
  [8.44,5.51],[-7.43,5.63]],naveRoof);

// Koorsluiting met vijfzijdige buitenmuur en een schild tussen de nokken.
const choir = roofed([[-7.20,-3.78],[-10.084,-3.71],[-12.015,-1.70],[-11.977,0.99],
  [-10.12,2.93],[-7.20,3.00]],[
  [0.118,1.512,17.858],[0.121,-1.475,16.708],[1.070,1.033,25.837],[1.522,-0.416,29.160],
]);

const transeptRidge = -3.55;
const transeptRoof = [[1.155,0,15.87 - 1.155 * transeptRidge],
  [-1.482,0,15.87 + 1.482 * transeptRidge]];
const southArm = roofed(rect(-7.40,-6.46,0.46,-0.13),transeptRoof);
const northArm = roofed(rect(-7.42,-0.68,0.44,5.65),transeptRoof);
const transeptGableRoof = transeptRoof.map(([a,b,c])=>[a,b,c+0.29]);
const southGable = roofed(rect(-7.37,-6.53,0.46,-6.18),transeptGableRoof);
const northGable = roofed(rect(-7.39,5.35,0.45,5.72),transeptGableRoof);

const details = [church,choir,southArm,northArm,southGable,northGable];

// Verbonden houten portiek op gemetselde staanders vóór de hoofdgevel.
const porchRoof = [[0,1.135,7.40-1.135*naveY],[0,-1.135,7.40+1.135*naveY]];
details.push(roofed(rect(10.98,-1.75,12.39,0.95),porchRoof));
details.push(taper(rect(11.02,-1.68,12.43,0.86),rect(11.02,-1.68,12.30,0.86),groundNap,2.20));
const entranceTurret = rect(8.43,-1.92,11.27,1.13);
details.push(prism(entranceTurret,base,nap(18.86)));

const [tx,ty] = [10.03,-0.40];
const towerFoot = (r) => rect(tx-r,ty-r,tx+r,ty+r);
const masonryTop = 19.25;
details.push(hull([...ring3(towerFoot(1.19),nap(18.43)),
  ...ring3(towerFoot(1.58),nap(18.96)), ...ring3(towerFoot(1.58),nap(masonryTop))]),
  taper(towerFoot(1.575),towerFoot(0.96),19.22,20.44));

const lantern = circle([tx,ty],1.19,8,Math.PI/8);
details.push(prism(lantern,nap(19.88),nap(23.43)),
  taper(lantern,circle([tx,ty],0.74,8,Math.PI/8),23.39,25.79),
  taper(circle([tx,ty],0.738,8,Math.PI/8),circle([10.17,-0.40],0.09,8,Math.PI/8),25.75,towerTop));

// Vier scherpe topjes rondom de klokkenstoel op de overgang naar de achtzijdige spits.
for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const x = tx + dx * 0.94;
  const y = ty + dy * 0.94;
  const footX=tx+dx*0.68;
  const footY=ty+dy*0.68;
  details.push(hull([...ring3(rect(footX-0.34,footY-0.34,footX+0.34,footY+0.34),nap(22.15)),
    ...ring3(rect(x-0.44,y-0.44,x+0.44,y+0.44),nap(22.75)),
    ...ring3(rect(x-0.105,y-0.105,x+0.105,y+0.105),nap(25.14))]));
}

// Klein naaldje bij de viering, op de foto los leesbaar tegen de koorkap.
const crossing = [-3.75,-0.45];
details.push(taper(circle(crossing,0.56,8,Math.PI/8),
  circle(crossing,0.34,8,Math.PI/8),15.44,17.55),
  taper(circle(crossing,0.34,8,Math.PI/8),circle(crossing,0.08,8,Math.PI/8),17.51,20.09));

// Gemetselde pilasters die doorlopen tot aan de bekroning van de gevel.
for (const [x,y,top] of [
  [10.90,-3.76,16.33],[10.80,3.08,16.28],[8.70,-5.80,14.01],[8.72,4.91,13.95],
  [-7.14,-6.39,13.56],[0.22,-6.40,13.07],[-7.14,5.52,13.71],[0.23,5.49,13.24],
  [-3.55,-6.38,16.94],[-3.55,5.56,16.77],
]) {
  const half = x === -3.55 ? 0.14 : 0.29;
  const shaft = rect(x-half,y-half,x+half,y+half);
  details.push(prism(shaft,nap(x === -3.55 ? 15.04 : groundNap),nap(top-0.53)),
    taper(shaft,rect(x-0.085,y-0.085,x+0.085,y+0.085),top-0.61,top));
}
for (const [x,side,wall] of [[4.29,-1,-6.41],[4.29,1,5.55],[-6.93,-1,-6.45],[-6.93,1,5.61]]) {
  const y=wall-0.12*side;
  details.push(prism(rect(x-0.19,y-0.19,x+0.19,y+0.19),base,nap(10.20)));
}

// Twee kleine leien dakkapellen aan de zuidkant volgen de zichtbare orthofoto-pieken.
for (const [x,y,crest] of [[1.32,-2.61,15.30],[5.50,-2.55,15.38]]) {
  const profile = [[1.38,0,crest-1.38*x],[-1.38,0,crest+1.38*x]];
  details.push(roofed(rect(x-0.47,y-0.46,x+0.47,y+0.61),profile,13.22));
}

function pointed(width,foot,head,crown) {
  const r=width/2;
  const spring=head-crown;
  return [[-r,foot],[r,foot],[r,spring],[r*.75,spring+crown*.44],[r*.36,spring+crown*.78],
    [0,head],[-r*.36,spring+crown*.78],[-r*.75,spring+crown*.44],[-r,spring]];
}

function round(width,z) {
  return circle([0,z],width*0.5,16);
}

function cut([x,y],[nx,ny],profile,depth=0.40) {
  const min = Math.min(...profile.map(point=>point[1]));
  const plane = (d,shift) => profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z+(z>min+0.03?shift:0)),
  ]);
  return hull([...plane(0.65,0.79),...plane(-depth,-depth*1.53)]);
}

const windows = [
  cut([12.39,naveY],[1,0],pointed(1.74,2.07,6.11,1.29),0.73),
  cut([11.22,naveY],[1,0],pointed(2.07,8.24,15.07,1.09),0.58),
  cut([11.22,-2.45],[1,0],round(0.89,11.19),0.37),
  cut([11.22,1.63],[1,0],round(0.89,11.19),0.37),
  cut([11.27,naveY],[1,0],round(0.85,17.29),0.36),
  cut([11.27,-1.00],[1,0],pointed(0.37,15.75,16.49,0.20),0.23),
  cut([11.27,0.21],[1,0],pointed(0.37,15.75,16.49,0.20),0.23),
];

for (const [side,edge] of [[1,5.62],[-1,-6.43]]) {
  const normal=[0,side];
  windows.push(cut([-3.58,edge+0.10*side],normal,pointed(2.47,6.33,13.37,1.46),0.54));
  for (const x of [2.41,6.30]) {
    windows.push(cut([x,edge-0.03*side],normal,pointed(1.72,4.84,9.37,0.98),0.53));
  }
  const choirY = side>0 ? 2.94 : -3.75;
  windows.push(cut([-8.85,choirY],normal,pointed(1.55,5.30,10.26,1.01),0.47));
}
for (const [pos,normal] of [
  [[-12.00,-0.36],[-1,0]],[[-11.04,-2.68],[-0.72,-0.69]],[[-11.05,1.97],[-0.72,0.69]],
]) {
  windows.push(cut(pos,normal,pointed(1.28,5.64,10.29,0.98),0.40));
}

// Lamellen zijn vereenvoudigd tot blinde galmnissen op de vier hoofdvlakken.
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const apothem=1.19*Math.cos(Math.PI/8);
  windows.push(cut([tx+nx*apothem,ty+ny*apothem],[nx,ny],pointed(0.89,20.79,23.44,0.72),0.25));
}

const chapel = union(details).subtract(union(windows));
if (chapel.status() !== 'NoError' || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + chapel.decompose().length + ' delen en genus ' + chapel.genus());
}
const overhangs = downFaces(chapel,base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:barbarakapel',chapel]],
  catalog: {
    name: 'Sint Barbarakapel (Haarlem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14,-1],[-12,5],[-8,7],[-5,7],[-2,7],[2,7],[6,7],[9,7],[13,6],
      [13,-1],[13,-4],[13,-7],[9,-8],[5,-9],[2,-8],[-2,-8],[-5,-8],[-9,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000040762'],
    description: 'Neogotische begraafplaatskapel uit 1892 met een veelhoekige koorsluiting, houten portiek en hoge naaldspits.',
    realWorld: {
      naveRidgeMetresAboveNap: majorRidge, spireMetresAboveNap: towerTop,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000040762',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.st-barbara-haarlem.nl/kapel',
      'https://www.openmonumentendag.nl/monument/st-barbara-rk-begraafplaats-en-kapel/',
      'https://historischschoten.nl/blijvende-zorgen-om-begraafplaats-sint-barbara-het-onderhoud-en-de-kapeltoren/',
      'https://www.nhnieuws.nl/nieuws/354585/haarlemse-kapeltoren-in-slechte-staat-bang-dat-stukken-afbreken-tijdens-een-begrafenis',
    ],
  },
});
