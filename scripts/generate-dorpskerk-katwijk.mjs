import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'dorpskerk-katwijk';
const origin = [89138,468011];
const angle = 20.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.24;
const base = -.78;
const relative = nap => nap - groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}


const middle = roofed(rect(-16.42,-4.41,8.35,4.13),[[.010,1.485,17.300],[.035,-1.424,16.227]]);
const southAisle = roofed(rect(-16.60,-12.13,7.92,-4.04),[[-.041,1.509,28.485],[.042,-1.55,3.761]]);
const northAisle = roofed([[-16.45,3.31],[8.46,3.22],[8.47,10.12],[-16.43,9.52]],
  [[-.045,1.398,5.561],[.018,-1.455,24.924]]);
const easternNave = roofed(rect(7.76,-4.70,21.98,4.65),[[.010,1.485,17.300],[-.046,-1.54,17.351]]);
const northChoir = roofed(rect(7.85,3.68,22.00,9.63),[[.073,1.65,2.395],[.018,-1.455,24.924]]);
const eastGables = [
  roofed(rect(21.33,-4.75,22.04,4.65),[[.010,1.485,17.53],[-.046,-1.54,17.58]]),
  roofed(rect(21.35,3.68,22.08,9.64),[[.073,1.65,2.60],[.018,-1.455,25.13]]),
];
const baptistry = roofed([[-20.10,-7.12],[-19.99,-10.07],[-17.77,-11.22],[-16.36,-11.20],
  [-15.84,-12.20],[-14.28,-12.17],[-14.31,-5.27],[-17.91,-4.81],[-18.02,-5.83]],
  [[.376,1.47,32.471],[.52,-1.525,9.972],[1.663,.061,44.174],[-.239,1.606,14.555]]);
const westLowerWing = roofed([[-19.71,1.34],[-16.02,1.34],[-16.04,9.50],[-19.91,9.44]],
  [[.869,.047,21.513],[.868,.049,25.199]]);
const southPorch = roofed(rect(-8.96,-15.86,-4.86,-11.62),[[-1.063,.007,.503],[1.144,.005,16.196],[-.015,1.166,24.187]]);
const sacristy = roofed([ [7.28,-17.20],[12.85,-17.26],[12.64,-10.48],[7.33,-10.55]],
  [[-1.428,-.013,26.386],[1.426,-.012,-2.077]]);
const sacristyLink = roofed([[7.35,-11.46],[12.68,-11.43],[12.41,-6.38],[9.77,-6.29],[9.72,-4.44],[7.35,-4.36]],
  [[-.615,-.01,12.747]]);
const tower = taper(rect(-19.62,-2.59,-14.78,1.46),rect(-19.49,-2.47,-14.87,1.88),groundNap+base,21.18);
const ledge = taper(rect(-19.44,-2.43,-14.92,1.84),rect(-19.75,-2.73,-14.63,2.14),20.80,21.37);
const walk = taper(rect(-19.72,-2.69,-14.66,2.11),rect(-19.52,-2.50,-14.83,1.91),21.33,22.13);
const octagonal = (cx,cy,r,cut) => [[-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],
  [r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut]].map(([x,y])=>[cx+x,cy+y]);
const spire = hull([...ring3(octagonal(-17.28,-.48,1.55,.65),relative(21.97)),[-17.20,-.61,relative(33.83)]]);
const piers = [];
const cuts = [];
for(const [y,side,xs,z] of [[-12.14,-1,[-15.46,-9.60,-4.01,1.87],8.98],
  [9.56,1,[-15.81,-10.03,-4.20,1.76,7.90,14.29,18.48,21.39],8.88]]){
  const inner=y-side*.65, outer=y+side*1.03, cap=y+side*.26;
  for(const x of xs) piers.push(taper(rect(x-.47,Math.min(inner,outer),x+.47,Math.max(inner,outer)),
    rect(x-.40,Math.min(inner,cap),x+.40,Math.max(inner,cap)),groundNap+base,z));
}
for(const [x,y,dir] of [[-19.83,-2.41,1],[-19.88,.97,1],[21.98,9.45,-1]]){
  const inside = dir > 0 ? x+.67 : x+.06;
  const a=rect(x-.57,y-.47,inside,y+.47), b=rect(x-.15,y-.43,inside+.02,y+.43);
  piers.push(taper(a,b,groundNap+base,7.96));
}
for(const x of [-12.66,-6.87,-1.02,4.23]) cuts.push(archedRecess(x,-12.12,1,0,0,1,2.21,4.93,9.51,.49));
for(const [x,y] of [[-13.07,9.53],[-7.05,9.61],[-1.19,9.78],[4.83,9.95],[11.17,9.63],[16.65,9.63],[20.15,9.63]]){
  cuts.push(archedRecess(x,y,1,0,0,-1,1.88,4.83,9.57,.46));
}
for(const [x,y] of [[22.04,.04],[22.08,6.42]]) {
  cuts.push(archedRecess(x,y,0,1,-1,0,2.25,4.29,13.64,.52));
}
cuts.push(archedRecess(-19.59,-.60,0,1,1,0,1.48,2.87,7.11,.48),
  archedRecess(-8.93,-13.75,0,1,1,0,1.23,2.35,4.7,.34),
  archedRecess(10.03,-17.23,1,0,0,1,1.21,4.03,8.67,.43),
  archedRecess(-20.08,-8.51,0,1,1,0,1.04,4.40,8.63,.40));
for(const [x,y,tx,ty,ix,iy] of [[-19.51,-.39,0,1,1,0],[-14.86,-.39,0,1,-1,0],
  [-17.19,-2.49,1,0,0,1],[-17.19,1.85,1,0,0,-1]]){
  cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.58,16.08,20.07,.51));
}
const detailed = union([middle,southAisle,northAisle,easternNave,northChoir,...eastGables,baptistry,
  westLowerWing,southPorch,sacristy,sacristyLink,tower,ledge,walk,spire,...piers]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Katwijk aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.40,-11.45],[-22.43,-6.64],[-21.74,-2.63],[-21.67,1.24],[-21.44,6.14],
    [-13.30,11.31],[-6.85,11.89],[-1.03,12.19],[4.91,12.23],[10.78,12.15],[16.22,12.01],[22.99,10.73]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000097'],
  description:'Driebeukige hallenkerk met twee oostelijke topgevels, vierkante westtoren met achtkante spits, doopkapel en sacristie.',
  realWorld:{address:'Kerklaan 12, Katwijk aan den Rijn',monument:23517,groundNapM:groundNap,nokNapM:17.76,ahnTowerNapM:33.474,bagFootprintM2:875.366},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23517','https://hervormdkatwijkrijn.nl/dorpskerk-media/',
    'https://commons.wikimedia.org/wiki/File:Katwijk_aan_den_Rijn_-_Dorpskerk.jpg',
    'https://commons.wikimedia.org/wiki/File:Overzicht_noordgevel_-_Katwijk_aan_den_Rijn_-_20365359_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Exterieur_vanuit_het_zuid-oosten_en_vanuit_het_zuiden_-_Katwijk_aan_den_Rijn_-_20124115_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000097','https://www.ahn.nl/ahn-viewer'],
}});
