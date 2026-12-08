import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oudshoornse-kerk-pkn-alphen-aan-den-rijn';
const origin = [105170,461817];
const angle = -105.25 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .31;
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



const spireNap = 36.92;
// De vier armen dragen hoge schildkappen. Lagere dakvlakken vullen de hoeken.
const rearArm = fromPlanes(rect(-4.08,-5.30,6.83,5.13),[
  [1.310,-.003,18.156],[-.034,-1.374,19.324],[.004,1.356,19.795],
]);
const frontArm = fromPlanes(rect(6.39,-5.28,16.98,4.96),[
  [-1.312,-.019,35.107],[.029,-1.334,18.731],[.004,1.356,19.796],
]);
const westArm = fromPlanes([[1.62,-10.65],[11.28,-10.81],[11.25,-5.12],
  [11.16,-4.84],[1.66,-4.84]],[[1.301,-.023,10.716],[-1.35,-.002,28.183],[-.003,1.266,26.443]]);
const eastArm = fromPlanes([[1.54,4.61],[11.27,4.64],[11.20,10.26],[1.52,10.37]],
  [[1.351,.028,10.59],[-1.35,-.002,28.182],[-.001,-1.29,26.038]]);

const rearWest = fromPlanes([[-3.73,-10.50],[1.78,-10.62],[1.76,-5.16],
  [-3.88,-5.16]],[[.512,.019,11.793],[.072,.446,14.473]]);
const rearEast = fromPlanes([[-4.0,4.71],[1.77,4.73],[1.62,10.37],[-3.76,9.91]],
  [[.515,.009,11.54],[.064,-.459,14.356]]);
const frontWest = fromPlanes([[11.16,-10.77],[16.70,-10.46],[16.93,-5.12],[11.18,-5.05]],
  [[-.091,.439,15.526],[-.553,-.015,18.708]]);
const frontEast = fromPlanes([[11.15,4.79],[16.91,4.79],[16.65,9.92],[11.17,10.26]],
  [[-.047,-.43,14.668],[-.478,-.013,17.753]]);

const portico = fromPlanes([[16.76,-5.16],[18.14,-5.27],[18.15,-4.96],[19.98,-5.02],
  [19.92,4.52],[18.07,4.34],[18.06,4.77],[16.77,4.90]],
  [[-.066,.466,13.457],[-.008,-.491,12.16]]);
const entranceSteps = prism(rect(19.73,-2.14,20.36,1.48),base,z(.84));

// De lage, tegen de kerk aangebouwde volumes horen bij hetzelfde BAG-pand.
const rearExtension = fromPlanes([[-18.89,-12.93],[-13.73,-12.94],[-6.84,-12.88],
  [-6.84,-11.33],[-6.37,-11.33],[-6.37,.95],[-6.41,4.78],[-8.37,4.76],
  [-13.84,4.73],[-13.84,6.10],[-18.85,6.11]],[[.003,0,4.213]]);
const passage = fromPlanes(rect(-6.64,.70,-3.93,3.22),[[-.006,0,3.751]]);
const westExtension = fromPlanes(rect(-13.82,-18.14,-3.75,-12.82),
  [[-.001,1.277,28.491],[.002,-1.282,-11.097]]);
const eastExtension = fromPlanes(rect(-13.82,4.67,-8.32,13.46),
  [[1.186,-.01,21.105],[-1.196,0,-5.421],[-.007,1.437,-1.918],[-.009,-1.429,23.847]]);

const clockCentre = [6.59,-.28];
function octagon(radius, shift = 0) {
  const corner = radius*(Math.sqrt(2)-1);
  const x = clockCentre[0] + shift;
  const y = clockCentre[1];
  return [[x-radius,y-corner],[x-corner,y-radius],[x+corner,y-radius],[x+radius,y-corner],
    [x+radius,y+corner],[x+corner,y+radius],[x-corner,y+radius],[x-radius,y+corner]];
}
const towerFoot = loft([[13.90,octagon(2.30)],[19.79,octagon(2.09)],[21.77,octagon(1.95)]]);
const lantern = prism(octagon(1.93),z(21.54),z(25.95));
const cornice = loft([[25.54,octagon(1.87,.045)],[25.94,octagon(2.19,.045)],
  [26.13,octagon(2.19,.045)],[26.30,octagon(2.105,.045)]]);
const spire = loft([[26.08,octagon(1.96)],[27.83,octagon(1.37)],
  [35.72,octagon(.295)],[spireNap,[[6.64,-.28]]]]);

function pilaster([x,y],[nx,ny],width,depth,top) {
  const face = (along,reach) => [x+nx*reach-ny*along,y+ny*reach+nx*along];
  return prism([face(-width/2,-.37),face(width/2,-.37),face(width/2,depth),
    face(-width/2,depth)],base,z(top));
}
const supports = [
  pilaster([17.94,-4.93],[0,-1],1.13,.37,9.47),
  pilaster([18.01,4.64],[0,1],1.13,.29,9.56),
  ...[-4.43,-1.94,1.38,4.03].map(y => pilaster([19.88,y],[1,0],.93,.18,9.61)),
  ...[[16.64,-10.08,1,0,.81,.78,9.42],[16.63,9.50,1,0,.81,.73,9.36],
    [16.17,-10.46,0,-1,.91,.72,9.46],[16.16,9.89,0,1,.95,.82,9.31],
    [-3.74,-10.06,-1,0,.92,.72,9.21],[-3.84,9.52,-1,0,.93,.64,9.29],
    [-3.32,-10.53,0,-1,.94,.71,9.21],[-3.36,9.93,0,1,.93,.70,9.32],
    [-4.06,-4.68,-1,0,1.02,1.07,11.92],[-4.05,4.25,-1,0,1.02,1.09,11.79],
    [1.94,-10.65,0,-1,1.00,1.27,11.24],[11.00,-10.81,0,-1,1.01,1.06,11.34],
    [1.90,10.35,0,1,1.01,1.04,11.08],[10.98,10.27,0,1,1.01,1.17,11.20]]
    .map(([x,y,nx,ny,w,d,h])=>pilaster([x,y],[nx,ny],w,d,h)),
];
const cuts = [
  roman([19.96,-.31],[1,0],2.10,.81,4.13,1.04,.55),
  roundRecess([19.95,-.30],[1,0],1.38,10.42,.34),
  roman([19.94,-3.09],[1,0],1.40,2.52,7.36,.74,.40),
  roman([19.91,2.56],[1,0],1.40,2.52,7.36,.74,.40),
  roman([16.68,-7.42],[1,0],1.78,4.28,7.16,.83,.47),
  roman([16.79,7.27],[1,0],1.78,4.28,7.16,.83,.47),
  roman([-3.99,-7.19],[-1,0],1.70,4.52,7.11,.79,.43),
  roman([-4.00,7.16],[-1,0],1.70,4.52,7.11,.79,.43),
  roman([-6.45,-7.18],[1,0],1.29,.68,2.75,.12,.19),
  roman([-6.45,-9.89],[1,0],1.12,.68,2.75,.12,.19),
];
for (const x of [3.62,6.46,9.23]) {
  cuts.push(roman([x,-10.73],[0,-1],1.73,3.02,7.69,.90,.48));
  cuts.push(roman([x,10.32],[0,1],1.73,3.02,7.69,.90,.48));
}
for (const y of [-2.86,-.18,2.45]) {
  cuts.push(roman([-4.08,y],[-1,0],1.78,4.42,8.52,.88,.45));
}
const clockFaces = [];
for (let i=0;i<8;i++) {
  const phi=i*Math.PI/4;
  const normal=[Math.cos(phi),Math.sin(phi)];
  const p = [clockCentre[0]+1.93*normal[0],clockCentre[1]+1.93*normal[1]];
  cuts.push(roman(p,normal,1.12,21.95,23.37,.59,.42));
  if (i%2===0) {
    const dial = Array.from({length:16},(_,index) => {
      const t = index*Math.PI/8;
      return [.56*Math.cos(t),24.83+.56*Math.sin(t)];
    });
    const rim = dial.map(([x,h]) => [.84*x,24.92+.84*(h-24.83)]);
    clockFaces.push(hull([...reliefProfile(p,normal,dial,-.085),
      ...reliefProfile(p,normal,rim,.072)]));
  }
}

const church = union([rearArm,frontArm,westArm,eastArm,rearWest,rearEast,frontWest,frontEast,
  portico,entranceSteps,rearExtension,passage,westExtension,eastExtension,
  towerFoot,lantern,cornice,spire,...supports,...clockFaces]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Oudshoornse Kerk (PKN) (Alphen aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[22.08,-8.50],[22.08,-6],[22.08,-3.5],[22.08,-1],[22.08,1.5],[22.08,4],
    [22.08,6.5],[21,9],[18.5,12],[16,12],[13.5,12],[8,12.7],[5.5,12.7],[3,12.7],
    [-.5,12],[-3,12],[-5.5,11],[-6,8.5],[15.2,-12.3],[12.7,-13.1],
    [9.5,-13.2],[7,-13.2],[4.5,-13.2],[2,-13.4],[-.5,-12.5],[-3,-12.5]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000021707'],
  description:'Zeventiende-eeuwse kruiskerk aan de Oude Rijn met vier kappen, een fronton en een achtkantige houten dakruiter.',
  realWorld:{address:'Oudshoornseweg 90, Alphen aan den Rijn',builtYearBAG:1665,architect:'Daniël Stalpaert',
    monumentNumber:7536,bagFootprintM2:806.6,groundNapM:groundNap,naveRidgeNapM:19.55,
    highestAHN5NapM:36.997,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/7536',
    'https://www.openmonumentendag.nl/monument/oudshoornse-kerk/',
    'https://www.oudshoornsekerk.nl/',
    'https://www.alphens.nl/nieuws/alphen-vanuit-de-lucht-de-oudshoornse-kerk-langs-de-oever-van-de-rijn.html',
    'https://commons.wikimedia.org/wiki/Category:Oudshoornse_kerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000021707',
    'https://www.ahn.nl/ahn-viewer'],
}});
