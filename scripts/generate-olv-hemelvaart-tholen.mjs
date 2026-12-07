import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'olv-hemelvaart-tholen';
const origin = [74061, 394216];
const angle = -47.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .32;
const base = -.95;
const relative = nap => nap - groundNap;

const naveRoof = [[.004,1.276,9.714],[.002,-1.238,20.91]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(29)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function octagon(x,y,r,corner) {
  return [[-r,-r+corner],[-r+corner,-r],[r-corner,-r],[r,-r+corner],
    [r,r-corner],[r-corner,r],[-r+corner,r],[-r,r-corner]].map(([u,v])=>[x+u,y+v]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x, y, tx, ty, ix, iy, outline, depth) {
  return hull(outline.flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.15*(d+.25))])));
}

const nave = roofed([[-12.56,-1.89],[8.95,-1.87],[8.63,-.52],[10.45,-.74],
  [10.23,9.70],[-12.90,9.46],[-12.56,8.60]],naveRoof);
const gable = roofed([[-12.90,9.46],[-12.84,8.53],[-12.54,-.58],[-12.19,-.60],[-12.28,9.46]],[
  [.004,1.276,9.96],[.002,-1.238,21.15],
]);
const sideChapel = roofed([[-12.83,-6.14],[-3.47,-5.88],[-3.43,-1.67],[-12.77,-1.56]],[
  [-.027,1.724,13.646],[.003,-.003,7.141],[.015,-1.823,.951],[-2.004,-.001,-2.944],
]);
const sacristy = roofed([[2.18,-11.57],[10.38,-12.38],[10.45,-1.82],[2.20,-1.81]],[
  [1.068,-.004,1.467],[-1.014,.019,14.959],[-.001,-1.56,.765],
]);
const lowLink = roofed([[-3.65,-2.05],[8.97,-2.04],[8.98,-.43],[-3.56,-.48]],[[.001,-.011,3.86]]);

const towerX = -11.31;
const towerY = -1.60;
const towerShaft = prism(rect(-12.86,-3.56,-9.41,.33),base,relative(11.82));
const towerCoping = taper(rect(-12.78,-3.50,-9.56,.25),rect(-12.96,-3.66,-9.36,.41),11.27,11.86);
const lanternBase = taper(rect(-12.70,-3.46,-9.50,.24),octagon(towerX,towerY,1.75,.88),10.99,13.41);
const lantern = prism(octagon(towerX,towerY,1.72,.88),relative(13.37),relative(14.98));
const towerEaves = taper(octagon(towerX,towerY,1.68,.88),octagon(towerX,towerY,1.89,1.0),14.65,15.10);
const spire = hull([...ring3(octagon(towerX,towerY,1.86,1.0),relative(15.075)),
  [-11.26,-1.54,relative(22.94)]]);
const pinnacle = taper(rect(-12.48,4.13,-11.96,4.73),rect(-12.55,4.17,-12.13,4.68),14.63,17.13);
const portal = roofed(rect(-13.08,3.18,-12.49,5.51),[[.002,1.72,.15],[0,-1.72,15.14]]);
const step = prism(rect(-13.46,3.30,-12.68,5.33),base,relative(.50));

const gableDetails = [
  recess(-13.08,4.32,0,1,1,0,pointed(1.48,.57,4.51),.61),
  recess(-12.64,1.61,0,1,1,0,pointed(1.66,4.31,9.46),.42),
  recess(-12.84,7.10,0,1,1,0,pointed(1.65,4.30,9.47),.43),
  recess(-12.70,4.34,0,1,1,0,[[-.82,10.06],[.82,10.06],[1.37,10.91],[1.18,11.81],[.65,12.40],
    [0,12.64],[-.65,12.40],[-1.18,11.81],[-1.37,10.91]],.55),
  recess(-12.86,-1.72,0,1,1,0,pointed(1.45,.53,3.21),.34),
  recess(-13.03,-1.60,0,1,1,0,pointed(1.45,8.77,12.48),.78),
  recess(-11.38,-3.52,1,0,0,1,pointed(1.22,8.63,12.47),.58),
  recess(-12.91,-4.73,0,1,1,0,pointed(.96,2.1,4.21),.32),
];

const piers = [];
for (const x of [-10.61,-6.63,-2.66,1.39,5.39,9.14]) {
  const y=9.46+.24*(x+12.9)/23.13;
  gableDetails.push(recess(x,y,1,0,0,-1,pointed(1.44,3.05,8.46),.47));
}
for (const x of [-11.12,-8.60,-4.62,-.65,3.34,7.45]) {
  const y=9.46+.24*(x+12.9)/23.13;
  piers.push(taper(rect(x-.25,y-.22,x+.26,y+.39),rect(x-.22,y-.24,x+.22,y+.07),groundNap+base,8.14));
}
for (const x of [-6.31,1.54]) {
  piers.push(roofed(rect(x-.66,6.42,x+.66,7.93),[[1.04,0,14.10-1.04*x],[-1.04,0,14.10+1.04*x]],
    relative(10.31)));
}
const detailedChurch = union([nave,gable,sideChapel,sacristy,lowLink,towerShaft,towerCoping,lanternBase,
  lantern,towerEaves,spire,pinnacle,portal,step,...piers]).subtract(union(gableDetails));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'OLV Hemelvaart (Tholen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.64,-5.32],[-14.64,-2.86],[-14.61,-.77],[-14.66,1.57],[-14.63,5.51],[-14.57,8.01],
    [-13.28,10.60],[-9.50,10.54],[-5.32,10.69],[-1.32,10.65],[3.17,10.69],[7.33,10.70]],
  replacesBuildings:['NL.IMBAG.Pand.0716100000001543'],
  description:'Neogotische zaalkerk aan Markt 22 met een roosvenster, spitsboogportaal en asymmetrische hoektoren met een achtkante leien spits.',
  realWorld:{address:'Markt 22, Tholen',year:1900,architect:'P. Snel',monument:496069,groundNapM:groundNap,bagFootprintM2:380.35,
    ridgeNapM:15.43,ahn5SpireNapM:22.865},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/496069',
    'https://www.erfgoedzeeland.nl/media/3xnnaw2g/kerkenvisie-tholen-aangepast-20042023.pdf#page=82',
    'https://www.nederland-in-beeld.nl/Zeeland/Tholen/Markt.html','https://breda-en-omgeving.nl/fotos-tholen-deel-1.htm',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000001543','https://www.ahn.nl/ahn-viewer'],
}});
