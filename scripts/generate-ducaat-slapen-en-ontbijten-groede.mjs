import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'ducaat-slapen-en-ontbijten-groede';
const origin = [24156,378233];
const angle = -2.94 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.90;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(32)));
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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

// Het schip draagt één doorlopend zadeldak. Het lagere bouwdeel aan
// beide zijden van het koor sluit aan op de bescheiden oostgevel.
const naveRoof = [[.003,.945,13.289],[-.008,-.966,13.633]];
const nave = fromPlanes([[-12.95,-5.43],[8.91,-5.43],[8.91,-3.48],[13.07,-3.48],
  [13.07,3.54],[9.44,3.54],[9.44,5.55],[-12.95,5.55]],naveRoof);
const choir = fromPlanes([[12.75,-3.57],[13.08,-3.57],[15.05,-1.56],[15.07,1.45],
  [13.04,3.54],[12.75,3.54]],
  [...naveRoof,[-.782,.864,23.385],[-.802,-.912,23.777],[-1.29,0,30.00]]);
const southChapel = fromPlanes(rect(8.52,-6.05,13.02,-2.60),[[-.009,.616,8.949]]);
const northChapel = fromPlanes(rect(8.81,2.63,13.01,5.96),[[-.004,-.615,9.036]]);

// Steunberen lopen aan de afwaterende bovenzijde terug in de gevel.
function buttress(rectangle,wall,top) {
  return loft([[groundNap+base,rectangle],[top-.80,rectangle],[top,wall]]);
}
const piers = [];
for (const [x,w] of [[-8.20,.69],[-3.97,.65],[.445,.59],[4.59,.55]]) {
  piers.push(buttress(rect(x-w/2,-6.00,x+w/2,-5.31),rect(x-w/2,-5.48,x+w/2,-5.29),8.17));
}
for (const [x,w] of [[-7.9,.64],[-3.73,.54],[.44,.55],[4.43,.57]]) {
  piers.push(buttress(rect(x-w/2,5.42,x+w/2,6.10),rect(x-w/2,5.42,x+w/2,5.64),8.44));
}
for (const [x,y,w] of [[13.19,-3.29,.56],[15.03,-1.36,.62],[15.04,1.44,.62],[13.16,3.04,.55]]) {
  let profile = rect(x-w/2,y-.33,x+w/2,y+.33);
  const a = x <= 14 ? -.30 : -.25;
  const b = y < 0 ? .23 : -.23;
  piers.push(buttress(profile,profile.map(([u,v])=>[u+a,v+b]),9.72));
}

// Twee gemetselde frontpilasters zetten door als achter de gevel
// verankerde pinakels. De toren mondt uit in een ingesnoerde spits.
const pinnacles = [-4.94,5.03].map(y => {
  const shaft = rect(-13.04,y-.46,-12.00,y+.46);
  return loft([[groundNap+base,shaft],[8.45,shaft],
    [8.68,rect(-13.14,y-.55,-11.90,y+.55)],
    [10.14,rect(-13.07,y-.48,-11.97,y+.48)],
    [10.43,rect(-13.09,y-.49,-11.95,y+.49)],
    [12.95,[[-12.52,y]]]]);
});
const shaftLower = rect(-14.13,-1.57,-10.65,1.76);
const shaftUpper = rect(-14.08,-1.53,-10.70,1.71);
const tower = loft([
  [groundNap+base,shaftLower],[12.26,shaftLower],
  [12.48,rect(-14.22,-1.65,-10.55,1.84)],
  [12.62,rect(-14.22,-1.65,-10.55,1.84)],[12.78,shaftUpper],[17.31,shaftUpper],
  [17.58,rect(-14.26,-1.72,-10.51,1.94)],
  [17.76,rect(-14.26,-1.72,-10.51,1.94)],
]);
const tipX = -12.53;
const tipY = .24;
function octagonalSection(hx,hy,corner) {
  return [[-hx+corner,-hy],[hx-corner,-hy],[hx,-hy+corner],
    [hx,hy-corner],[hx-corner,hy],[-hx+corner,hy],[-hx,hy-corner],[-hx,-hy+corner]]
    .map(([x,y])=>[x+tipX,y+tipY]);
}
const spire = loft([
  [17.67,octagonalSection(1.63,1.58,.22)],
  [18.12,octagonalSection(1.29,1.17,.40)],
  [19.10,octagonalSection(.91,.82,.39)],
  [27.12,[[tipX,tipY]]],
]);

const cuts = [
  opening([-14.13,.08],[-1,0],1.39,1.89,3.62,4.45,.43),
  opening([-14.13,.08],[-1,0],1.17,5.34,8.74,9.74,.34),
  opening([-14.13,-.78],[-1,0],.72,10.03,11.00,11.57,.26),
  opening([-14.13,.80],[-1,0],.72,10.03,11.00,11.57,.26),
];
for (const [pt,normal] of [
  [[-14.08,.12],[-1,0]],[[-10.70,.12],[1,0]],[[-12.38,-1.53],[0,-1]],[[-12.38,1.71],[0,1]],
]) {
  cuts.push(opening(pt,normal,2.36,13.15,16.12,17.00,.21));
  cuts.push(opening(pt,normal,.87,13.97,15.46,16.08,.39));
}
for (const y of [-3.23,3.30]) {
  cuts.push(opening([-12.95,y],[-1,0],1.14,3.80,6.57,7.44,.36));
}
for (const x of [-10.54,-6.09,-1.73,2.49,6.70]) {
  cuts.push(opening([x,-5.43],[0,-1],1.30,2.79,6.67,7.52,.38));
  cuts.push(opening([x,5.55],[0,1],1.30,2.85,6.65,7.65,.38));
}
for (const [y,side] of [[-6.05,-1],[5.96,1]]) {
  cuts.push(opening([10.92,y],[0,side],1.26,2.19,3.90,4.27,.33));
}
// Het grote glazen vlak in het oostelijke dakschild krijgt een ondiepe uitsparing.
const roofGlass = [[13.38,.08],[14.93,-.98],[14.93,1.08]];
cuts.push(hull(roofGlass.flatMap(([x,y])=>[-.23,.20].map(t=>[x,y,z(30-1.29*x+t)]))));
cuts.push(opening([15.061,-.04],[1,0],1.29,2.77,7.31,8.46,.42));
for (const [pt,normal] of [[[14.05,-2.57],[.71,-.70]],[[14.10,2.44],[.71,.70]]]) {
  cuts.push(opening(pt,normal,1.23,2.92,7.50,8.54,.37));
}

const church = union([nave,choir,southChapel,northChapel,
  tower,spire,...pinnacles,...piers]).subtract(union(cuts)).simplify(.0001);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Ducaat slapen en ontbijten (Groede)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-3.4],[-16.4,-5.4],[-17,-.50],[-15.3,1.9],
    [-13.5,6.56],[-8.2,7.4],[-5.7,7.7],[-2.0,7.75],[.50,8.1],[2.8,8.5],[5.7,9.1],
    [8.4,9.2],[11.3,7.9],[14.5,6.9],[16.6,4.05],[17.5,1.9],[17.6,-.6],
    [16,-3.8],[14.6,-6.55],[11.9,-8.6],[7.2,-8.2],[3.3,-8.3],[-1.1,-8.1],
    [-5.7,-8.1],[-9,-8.1],[-13.0,-7.2]],
  replacesBuildings:['NL.IMBAG.Pand.1714100000717381'],
  description:'Voormalige rooms-katholieke Sint-Bavokerk van P.J. Soffers aan de Schuitvlotstraat, later in gebruik als bed & breakfast.',
  realWorld:{address:'Schuitvlotstraat 15, Groede',builtYearBAG:1861,builtYearHistoricalSource:1863,
    architect:'P.J. Soffers',lastChurchServiceYear:2004,groundNapM:groundNap,naveRidgeNapM:13.50,
    spireApexNapM:27.12,highestAHN5NapM:27.657},
  sources:['https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0035.php',
    'https://reliwiki.nl/index.php/Groede,_Schuitvlotstraat_15_-_Bavo_(1863_-_2004)',
    'https://commons.wikimedia.org/wiki/Category:Sint_Bavokerk_(Groede)',
    'https://www.verhage-lemahieu.nl/woningaanbod/koop/groede/schuitvlotstraat/15?forsaleorrent=0&moveunavailablelistingstothebottom=true&orderby=9&orderdescending=true&take=9',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1714100000717381',
    'https://www.ahn.nl/ahn-viewer'],
}});
