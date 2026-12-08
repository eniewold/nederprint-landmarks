import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-maranathakerk-s-gravenzande';
const origin = [70620,447044];
const angle = 18.7 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.76;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roundRecess([x,y],normal,width,level,depth) {
  const ring=Array.from({length:20},(_,i) => {
    const a=i*Math.PI/10;
    return [.5*width*Math.cos(a),level+.5*width*Math.sin(a)];
  });
  const shifted=ring.map(([w,h])=>[w,h+1.30*Math.max(0,h-level)]);
  return hull([...reliefProfile([x,y],normal,ring,-depth),
    ...reliefProfile([x,y],normal,shifted,.40)]);
}
function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}


const churchRidge = 13.445;
// De nok van de grote zaal loopt iets naar de noordwand bij de achtergevel.
const nave = fromPlanes(rect(-7.12,-5.30,12.62,6.37),[
  [-.0047,-.864,churchRidge+.411], [.0047,.864,churchRidge-.411],
]);
const rearHall = fromPlanes(rect(-12.65,-2.61,-6.91,3.83),[
  [.009,.857,10.994],[.008,-.859,11.882],
]);

// De laagbouw ligt om de kerkzaal; de noordelijke zalen hebben twee dakpeilen.
const northRoom = fromPlanes([[12.61,6.24],[12.61,6.35],[10,6.35],[10,13.31],
  [-4.48,13.31],[-4.48,11.04],[-3.97,8.22],[-3.90,6.25]],
  [[.001,-.005,6.218]]);
const northRear = fromPlanes([[-12.47,3.73],[-6.98,3.73],[-6.99,6.28],[-3.79,6.27],
  [-3.88,8.24],[-4.48,11.16],[-10.67,11.10],[-12.47,9.40]],[[.003,-.002,5.269]]);
const westRear = fromPlanes(rect(-17.59,-9.77,-6.77,-2.29),[[.002,-.018,5.136]]);
const southRear = fromPlanes([[-6.90,-9.74],[-6.81,-7.93],[-4.07,-7.93],[-4.07,-5.45],
  [-1.25,-5.45],[-1.25,-5.19],[-6.98,-5.19]],[[.002,.013,4.328]]);
const southLink = fromPlanes([[-1.36,-12.47],[2.28,-12.47],[2.28,-5.21],
  [-1.36,-5.21]],[[.010,.011,5.230]]);

// De aangebouwde pastorie heeft een afgeknot schilddak en een erker aan de straat.
const house = fromPlanes(rect(2.06,-12.46,12.62,-5.23),[
  [-.005,-.033,10.495],[.007,1.901,32.019],[-.008,-1.771,-.879],
  [1.745,-.005,5.58],[-1.811,-.015,31.381],
]);
const bayOutline = [[12.11,-11.75],[12.62,-11.60],[13.57,-10.70],[13.57,-9.01],
  [12.62,-8.35],[12.05,-8.08]];
const bay = prism(bayOutline,base,z(6.94));
const balcony = loft([
  [6.34,[[13,-10.76],[13.43,-10.64],[13.43,-9.02],[13,-8.75]]],
  [6.71,[[13,-10.87],[13.75,-10.66],[13.75,-8.99],[13,-8.70]]],
  [7.03,[[13,-10.87],[13.75,-10.66],[13.75,-8.99],[13,-8.70]]],
]);
const dormer = fromPlanes(rect(11.02,-10.41,12,-9.34),
  [[-.166,0,12.005],[0,0,10.12]]);

const rearChimneys = [
  prism(rect(-12.65,.03,-11.78,1.02),base,z(11.66)),
  prism(rect(-7.51,.04,-6.53,1.02),base,z(12.88)),
];

const cuts = [
  roman([12.62,.49],[1,0],2.65,1.80,4.47,1.43,.49),
  opening([12.62,-3.38],[1,0],1.68,3.08,7.23,8.56,.44),
  opening([12.62,4.34],[1,0],1.68,3.08,7.23,1.39,.44),
  roundRecess([12.62,.49],[1,0],2.52,9.60,.46),
  roman([12.62,.49],[1,0],.85,11.54,12.13,.30,.24),
  roundRecess([-12.65,.53],[-1,0],1.27,10.10,.29),
  roman([-12.65,-.96],[-1,0],.91,6.56,8.43,.09,.34),
  roman([-12.65,2.01],[-1,0],.91,6.56,8.43,.09,.34),
  roman([12.62,-6.62],[1,0],1.07,1.82,4.28,.07,.35),
  roman([12.62,-6.61],[1,0],1.24,6.78,8.30,.09,.26),
  roman([13.57,-9.82],[1,0],1.33,2.94,5.54,.08,.28),
  roman([12.62,-9.79],[1,0],1.59,6.94,8.36,.10,.27),
  roman([11.99,-9.87],[1,0],.78,9.42,9.82,.12,.19),
  roman([12.61,7.96],[1,0],1.09,2.11,4.90,.12,.32),
];
for (const x of [-4.94,-1.42,2.14,5.63,9.42]) {
  cuts.push(opening([x,6.37],[0,1],1.60,5.50,6.88,7.43,.39));
}
for (const x of [-4.79,-1.02]) {
  cuts.push(opening([x,-5.30],[0,-1],1.61,5.56,6.82,7.37,.38));
}

const church = union([nave,rearHall,northRoom,northRear,westRear,southRear,southLink,
  house,bay,balcony,dormer,...rearChimneys]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Christelijke Gereformeerde Kerk - Maranathakerk ('s-Gravenzande)",
  origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[14.65,-12.22],[14.65,-9.81],[14.65,-7.24],[14.65,-4.75],
    [14.65,-2.25],[14.65,.25],[14.65,2.75],[14.65,5.25],[12,7.87],[12,10.37],
    [12,12.87],[8.65,14.70],[6.15,14.70],[3.65,14.70],[1.15,14.70],
    [-1.35,14.70],[-3.85,14.70],[-14.5,8.37],[-14.5,5.87],
    [-14.5,3.37],[-14.5,.87],[-19.10,-3.13],[-19.10,-5.63],[-19.10,-8.13]],
  replacesBuildings:['NL.IMBAG.Pand.1783100000007203'],
  description:'Neogotische zaalkerk uit 1919 met roosvenster, spitsboogvensters en rechtstreeks aangebouwde pastorie.',
  realWorld:{address:"Monsterseweg 10–12, 's-Gravenzande",builtYearBAG:1919,
    heritageStatus:'Gemeentelijk monument sinds 2009',openedYear:1919,groundNapM:groundNap,naveRidgeNapM:churchRidge,
    bagFootprintM2:603.9,highestAHN5NapM:13.424},
  sources:['https://cgk.nl/gemeenten/s-gravenzande/',
    'https://cgksgravenzande.nl/cgk2/Kerkenpastorie',
    'https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=122',
    'https://www.rd.nl/artikel/1039785-kand-kater-doet-intrede-in-cgk-s-gravenzande',
    'https://kerkdienstgemist.nl/stations/2167-Maranathakerk-s-Gravenzande',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000007203',
    'https://www.ahn.nl/ahn-viewer'],
}});
