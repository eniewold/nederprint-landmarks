import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'phil-haarlem';
const origin = [104074,488435];
const angle = -30.3 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.73;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

const outline = [
  [-27.687,-43.0485],[-27.422,-47.8983],[-23.0762,-47.6011],[-22.6534,-47.5637],
  [-21.8545,-47.4918],[-22.1353,-43.9252],[-15.3056,-43.4055],[-15.1876,-44.299],
  [-14.6053,-44.239],[-14.6133,-43.8429],[-13.6786,-43.8052],[1.7157,-43.1915],
  [-.3717,-11.2087],[42.4144,-9.5226],[42.3586,-9.0583],[43.844,1.4831],
  [44.1584,1.4248],[44.7779,1.8829],[44.8434,2.3138],[43.9962,2.4615],
  [46.0409,16.7454],[31.4222,16.8954],[21.7116,16.9947],[19.275,16.9328],
  [15.4821,16.8372],[15.4643,16.6438],[-11.0341,15.9452],[-11.0895,15.7645],
  [-15.3674,15.8012],[-21.3498,15.853],[-28.6984,15.9161],[-28.7155,16.0682],
  [-38.7514,16.2207],[-38.5434,11.3734],[-38.7139,11.3619],[-38.3907,-.0013],
  [-38.363,-.9743],[-38.2785,-3.9374],[-38.0954,-3.9474],[-37.7179,-14.2956],
  [-37.5368,-14.2766],[-37.5291,-14.4701],[-37.1186,-24.4029],[-38.0546,-25.9923],
  [-37.9225,-27.6593],[-36.4032,-28.9849],[-34.4165,-28.9022],[-33.4021,-27.7443],
  [-29.1289,-27.5926],[-29.1254,-27.8384],[-29.0982,-29.6768],[-29.0838,-29.8144],
  [-28.5414,-35.1368],[-28.2725,-37.7733],[-28.111,-37.7959],
];
const envelope = prism(outline,base,z(30));

function roof(plan,...planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,base,z(28)).intersect(envelope));
}
const flat=(plan,top)=>prism(plan,base,z(top)).intersect(envelope);

// De Grote Zaal heeft brede dakvlakken met een afgeronde oostelijke dakschildrand.
const concertHall = roof([
  [-22.08,-7.615],[19.47,-5.985],[24.46,-5.07],[27.83,-3.11],
  [28.85,1.13],[28.19,11.86],[26.98,14.23],[24.55,17.05],[-21.97,16.35],
],[-.011,.305,15.519],[.007,-.285,18.445],[-.582,.014,30.23],
  [-.266,.401,22.603],[-.297,-.422,26.462]);
const backstage = roof([[18.48,-6.127],[6.396,-6.454],[5.49,-11.17],
  [42.44,-9.58],[44.19,1.36],[44.95,2.02],[45.81,14.14],[24.74,13.69]],
  [-.001,.007,13.002]);
const backstageVent = flat(box(32.65,39.12,2.97,5.63),13.913);
const northLedge = flat([[24.37,16.36],[26.18,13.77],[45.69,13.78],[46.09,16.95],
  [30.61,17.12],[24.32,17.10]],2.46);

// Kleine Zaal en foyer met de glazen wand aan het Klokhuisplein.
const smallHall = roof([[-20.22,-32.35],[-19.56,-43.72],[-15.42,-44.37],[1.88,-43.22],
  [.48,-22.55],[-12.42,-22.84],[-13.84,-15.60],[-20.58,-13.02]], [.004,.004,18.155]);
const foyerRoof = roof([[-20.65,-13.18],[-13.77,-15.76],[-12.65,-23.24],[.48,-22.68],
  [-.42,-11.37],[5.50,-11.06],[5.10,-6.26],[-20.99,-7.40]], [.005,-.066,17.381]);
const galleryLink = roof([[-29.78,-14.32],[-20.48,-14.43],[-20.64,-6.61],
  [-24.38,-5.67],[-28.54,-6.18],[-30.39,-6.99]],[-.004,.004,14.004]);
const foyerGlass = roof([[-23.62,-25.21],[-19.69,-24.22],[-20.38,-13.46],
  [-23.61,-14.10]], [.2,.009,15.928]);
const roofLight = flat(box(-9.45,-7.582,-37.16,-25.1),18.86);
const foyerRear = flat([[-23.09,-47.7],[-21.71,-47.66],[-21.99,-43.76],
  [-15.43,-43.24],[-17.42,-41.41],[-23.35,-42.98]],20.419);
const southHouses = roof([[-28.91,-35.42],[-27.55,-48.08],[-21.55,-47.94],[-21.72,-43.20],
  [-19.45,-42.50],[-19.53,-35.12],[-24.16,-35.25]],
  [-.932,-.081,-15.079],[.961,.074,39.732],[-.087,.872,49.504],[.066,-.853,-18.843]);
const cafe = roof([[-29.22,-28.55],[-23.74,-28.96],[-19.69,-29.15],[-19.64,-35.68],[-29.38,-35.82]],
  [-.077,1.253,52.24],[.096,-1.172,-21.829]);

// De historische straatvleugel houdt de drie dakvormen en het hoektorentje.
function mansard(plan,westOuter,westInner,eastInner,eastOuter) {
  return roof(plan,westOuter,westInner,eastInner,eastOuter);
}
const northStreet = mansard([
  [-38.88,16.32],[-28.77,16.14],[-27.39,5.73],[-26.62,5.1],[-28.87,-1.78],
  [-28.63,-3.82],[-30.02,-4.41],[-38.41,-5.04],
],[1.582,.050,74.44],[.068,.011,20.696],[-.026,0,17.546],[-1.60,-.054,-30.914]);
const centreStreet = roof([[-38.52,-13.27],[-33.85,-13.44],[-29.57,-13.37],
  [-29.49,-5.15],[-38.36,-4.68]],
  [1.421,.067,71.152],[-.020,.012,19.491],[-1.703,-.072,-35.286]);
const southStreet = mansard([
  [-38.12,-26.91],[-35.24,-27.93],[-30.39,-27.62],[-24.87,-27.71],
  [-24.15,-29.23],[-22.73,-29.25],[-23.32,-14.04],[-29.26,-13.21],
  [-36.78,-12.49],[-37.92,-13.51],
],[1.543,.074,73.182],[.036,.025,20.172],[-.033,.011,17.592],[-1.586,-.055,-26.69]);
const lowLink = roof([[-29.86,-6.96],[-27.64,-6.11],[-22.31,-6.31],[-21.55,-2.16],
  [-21.65,16.11],[-30.53,16.2]],[-.039,-.004,13.457]);
const northFoyer = roof([[-25.12,-2.43],[-21.3,-2.04],[-21.32,9.43],[-22.38,11.16],
  [-24.12,10.48]],[-.064,-.068,13.798]);

const turretPlan = [[-38.056,-25.995],[-37.985,-27.65],[-36.41,-29.005],[-34.37,-28.941],
  [-33.319,-27.706],[-33.39,-24.27],[-35.34,-23.73],[-37.11,-24.24]];
const turret = flat(turretPlan,15.61);
const turretRoof = hull([
  ...ring3(turretPlan.map(([x,y])=>[x*.957-1.530,y*.957-1.129]),base),
  ...ring3(turretPlan.map(([x,y])=>[x*.50-17.745,y*.50-13.11]),z(19.52)),
  [-35.49,-26.22,z(23.05)],
]);

function gableDormer(x,y,wide,deep,eaves,apex) {
  const pitch = 2*(apex-eaves)/wide;
  return roof(box(x,x+deep,y-wide/2,y+wide/2),
    [0,pitch,apex-y*pitch],[0,-pitch,apex+y*pitch]);
}
const dormers = [
  gableDormer(-37.69,-11.02,2.32,2.31,21.14,23.48),
  gableDormer(-37.31,-6.99,2.13,2.55,20.63,22.12),
  gableDormer(-38.12,8.52,2.33,2.48,19.42,21.72),
  gableDormer(-37.29,-18.57,1.46,2.12,16.71,18.81),
  gableDormer(-37.21,-22.04,1.40,2.22,16.82,18.76),
  gableDormer(-38.44,2.96,1.44,2.23,16.72,18.75),
  gableDormer(-38.50,13.63,1.43,2.31,16.82,18.65),
];

const fX = y => y<-4 ? -38.234-.045*(y+4) : -38.258-.025*(y+4);
const streetN = [-.999,-.034];

function wallCut([x,y],[nx,ny],wide,sill,shoulder,rise,depth) {
  const w=wide/2;
  const profile=[[-w,sill],[w,sill],[w,shoulder],[.70*w,shoulder+.77*rise],
    [0,shoulder+rise],[-.70*w,shoulder+.77*rise],[-w,shoulder]];
  const edge=(off,lift)=>profile.map(([u,nap])=>
    [x+off*nx+u*ny,y+off*ny-u*nx,z(nap+(nap>=shoulder?lift:0))]);
  return hull([...edge(-depth,0),...edge(.55,depth+.57)]);
}

function cornice(y0,y1,top) {
  const row=(delta,nap)=>[[fX(y0)+.77,y0,z(nap)],[fX(y1)+.77,y1,z(nap)],
    [fX(y1)+delta,y1,z(nap)],[fX(y0)+delta,y0,z(nap)]];
  return hull([...row(.56,top-1.14),...row(-.40,top),...row(-.36,top+.16)]);
}
const mouldings = [];
for (const [y0,y1] of [[-23.4,-12.9],[-12.82,-4.09],[-3.97,15.92]]) {
  for (const nap of [6.82,12.41,14.36]) mouldings.push(cornice(y0,y1,nap));
}

const cuts=[];
for (const y of [-22.1,-19.35,-16.64,-13.95,-3.04,-.15,2.75,5.52,8.31,11.53,14.51]) {
  const face=[fX(y),y];
  cuts.push(wallCut(face,streetN,1.69,2.31,5.26,.59,.56),
    wallCut(face,streetN,1.65,7.23,10.84,.17,.51));
}
for (const y of [-10.80,-6.27]) {
  const face=[fX(y),y];
  cuts.push(wallCut(face,streetN,2.67,7.24,10.86,.19,.53),
    wallCut(face,streetN,2.61,12.83,16.41,.11,.44));
}
cuts.push(wallCut([fX(-8.56),-8.56],streetN,6.12,2.17,6.44,.093,.65));
// Brede glasvelden aan het Klokhuisplein, zonder de fijnmazige zeefdruk.
for (const x of [-13.03,-10.46,-7.89,-5.32,-2.75,-.18]) {
  const edge = -43.824+.0395*(x+14.61);
  for (const [sill,head] of [[5.83,10.06],[10.98,16.79]]) {
    cuts.push(wallCut([x,edge],[.040,-.999],1.61,sill,head,.027,.41));
  }
}
cuts.push(wallCut([-37.977,-26.70],[-.989,-.149],1.22,4.267,7.03,.22,.33),
  wallCut([-37.97,-26.71],[-.989,-.149],1.17,9.18,11.43,.17,.37));
for (const x of [-32.37,-30.47]) cuts.push(wallCut([x,-27.68],[0,-1],1.24,3.38,5.9,.37,.45),
  wallCut([x,-27.68],[0,-1],1.24,7.47,11.42,.22,.36));

const lowBody = flat(outline,2.47);
const historical = union([northStreet,centreStreet,southStreet,turret,turretRoof,
  ...dormers,...mouldings,southHouses,cafe]);
const building = union([lowBody,historical,concertHall,backstage,backstageVent,northLedge,
  smallHall,foyerRoof,galleryLink,foyerGlass,roofLight,foyerRear,lowLink,northFoyer])
  .subtract(union(cuts)).simplify(.00018);
const unsupported=downFaces(building,base);
if (building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:concertgebouw',building]],catalog:{
  name:'PHIL Haarlem (Philharmonie)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-40.79,14.82],[-40.83,9.91],[-40.60,5.22],[-40.42,.21],
    [-40.32,-4.56],[-39.98,-9.86],[-39.50,-15.26],[-39.24,-20.47],[-40.15,-25.60],
    [-39.61,-30.86],[-34.66,-31.37],[-29.88,-32.43],[-30.11,-36.64],
    [-19.03,-48.63],[-13.76,-46.30],[-8.23,-46.06],[-2.63,-45.53],
    [3.84,-43.36],[4.03,-37.68],[3.62,-30.92],[3.05,-24.87]],
  replacesBuildings:['NL.IMBAG.Pand.0392100000065239'],
  description:'Het Haarlemse concertgebouw met historische straatgevel, hoekspits, Grote Zaal, Kleine Zaal en glazen foyer van de verbouwing uit 2005.',
  realWorld:{address:'Lange Begijnestraat 11, Haarlem',registeredBAGYear:1871,
    renovationYear:2005,bagFootprintM2:3358.54,groundNapM:groundNap,highestModelPointNapM:23.48},
  sources:['https://philhaarlem.nl/en/geschiedenis','https://philhaarlem.nl/en/organisatie',
    'https://map.haerlem.nl/uploads/2087.pdf','https://www.architectuur.org/bouwwerk/6/Philharmonie.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000065239',
    'https://www.ahn.nl/ahn-viewer'],
}});
