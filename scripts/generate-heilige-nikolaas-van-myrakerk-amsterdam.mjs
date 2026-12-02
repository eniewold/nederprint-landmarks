// Tichelkerk in Amsterdam. +X loopt langs het schip naar de ronde apsis.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-nikolaas-van-myrakerk-amsterdam';
const origin = [120497,488033];
const angle = -74 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .43;
const base = -.55;
const z = nap => nap - groundNap;

const outline = [
  [-16.49,14.26],[-16.74,6.84],[-17.63,6.92],[-18.88,-3.68],[-8.04,-12.10],
  [-5.69,-9.06],[4.43,-9.08],[4.44,-7.84],[5.96,-7.74],[5.96,-5.63],[7.33,-5.65],
  [6.42,-11.76],[.84,-18.98],[8.37,-24.81],[11.71,-19.24],[11.77,-17.92],[13.50,-8.51],
  [17.70,-9.06],[19.20,1.37],[20.90,1.20],[22.75,14.26],[3.79,14.28],
];
const footprint = prism(outline,base,z(25));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Hoog bakstenen middenschip met steile langskap en lage zijbeuk langs de straat.
const nave = roofed([
  [-17.36,-1.69],[16.11,-1.69],[15.84,3.65],[15.96,4.50],[16.37,4.76],
  [15.50,7.81],[16.79,7.82],[16.47,9.22],[10.98,9.22],[10.77,9.69],
  [9.07,9.22],[-4.92,9.15],[-5.06,9.81],[-7.05,9.15],[-10.29,9.14],
  [-10.87,9.98],[-12.08,9.12],[-14.53,9.12],[-15.89,10.80],[-16.66,9.11],[-17.92,4.50],
],[
  [-.001,1.291,15.120],[0,-1.293,26.337],
]);
const streetAisle = range(-16.91,7.75,22.94,14.44,[[-.002,-.021,6.407]]);
const endRooms = [
  range(-18.93,-5.26,-15.86,-1.61,[[.110,.008,9.389]]),
  range(-18.69,-1.73,-17.02,4.53,[[.189,-.009,12.758]]),
  range(10.90,-9.69,12.68,-7.55,[[-.089,.088,11.343]]),
  range(16.55,-9.13,18.22,-6.00,[[-.001,.003,3.140]]),
  // Laat de lage zijaanbouw over de smalle voeg bij de apsis doorlopen.
  range(17.80,1.22,21.88,7.90,[[-.019,.008,3.753]]),
];

// Het ronde koor heeft een laag, gefacetteerd dak over de gebogen muur.
const apseCentre = [15.72,4.03];
const apsePlan = Array.from({length:13},(_,i)=>{
  const t = -Math.PI/2 + Math.PI*i/12;
  return [apseCentre[0]+4.42*Math.cos(t),apseCentre[1]+3.86*Math.sin(t)];
});
const apse = union([
  prism([[14.83,.17],...apsePlan,[14.83,7.89]],base,z(9.92)),
  hull([...ring3(apsePlan,z(9.88)),[15.61,4.07,z(13.98)],[14.93,4.07,z(13.88)]]),
]);
const choirLink = range(14.86,-6.29,19.79,3.62,[[-1.132,.168,30.921]]);

// De binnenplaats wordt begrensd door het klooster en de lage toegangsvleugels.
const residence = roofed([
  [-16.97,-5.20],[-15.87,-1.65],[15.62,-1.62],[14.98,-6.09],[14.58,-8.67],
  [13.49,-8.51],[12.10,-10.07],[9.16,-16.06],[6.99,-18.26],[4.38,-21.72],
  [.83,-19.00],[6.43,-11.77],[7.36,-5.62],[5.95,-5.61],[5.96,-7.75],[4.42,-7.85],
  [4.42,-9.11],[2.55,-9.10],[2.55,-4.59],[-5.80,-4.60],[-14.86,-5.97],
],[
  [-.0003,.0007,12.9935],
]);
const courtEntry = roofed([
  [-16.16,-5.86],[-8.04,-12.12],[-5.69,-9.07],[2.60,-9.10],[2.62,-4.57],[-15.60,-4.68],
],[[-.002,.013,3.235]]);
const courtWing = roofed([
  [4.35,-21.78],[8.41,-24.90],[11.72,-19.28],[11.78,-17.89],[13.55,-8.50],
  [12.13,-9.67],[12.01,-10.06],[9.12,-16.10],[6.98,-18.25],
],[[-.013,.007,4.196]]);
const footprintBase = prism(outline,base,z(2.94));
const body = union([footprintBase,nave,streetAisle,...endRooms,apse,choirLink,residence,
  courtEntry,courtWing]).intersect(footprint);

// De dakruiter staat aan het apsiseinde van de nok.
const [tx,ty] = [11.77,4.34];
const turretBase = prism(rect(tx-1.10,ty-1.02,tx+1.10,ty+1.02),z(18.86),z(24.41));
const oct = r => circle([tx,ty],r,8,Math.PI/8);
const roofFoot = hull([
  ...ring3(rect(tx-1.09,ty-1.00,tx+1.09,ty+1.00),z(23.86)),
  ...ring3(oct(1.24),z(24.72)),
]);
const steeple = hull([...ring3(oct(1.20),z(24.67)),[11.77,4.34,z(31.45)]]);
const steepGables = [];
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const section = [[1.00,-.57,23.53],[1.00,.57,23.53],[1.00,0,25.09],
    [.43,-.54,23.50],[.43,.54,23.50],[.43,0,24.77]];
  steepGables.push(hull(section.map(([d,t,h])=>[tx+nx*d-ny*t,ty+ny*d+nx*t,z(h)])));
}

// De lange straatgevel heeft gekoppelde rondboogvensters en een eigen zijportaal.
function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const profile = [[-width/2,sill],[width/2,sill]];
  for (let i=0;i<=8;i++) {
    const t = Math.PI*i/8;
    profile.push([Math.cos(t)*width/2,spring+Math.sin(t)*rise]);
  }
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.86*(depth+.22))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,r*.91,1.86*(depth+.22))]);
}
const relief = [
  niche([20.24,14.26],[0,1],1.45,.54,3.10,.10,.41),
  roundNiche([20.23,14.26],[0,1],4.49,.72,.28),
];
for (const x of [-12.77,-7.31,-1.83,3.66,9.15,14.64]) {
  relief.push(niche([x,14.27],[0,1],2.96,2.52,4.49,1.30,.42));
}
for (const [x,y,nx,ny] of [[19.94,4.08,1,0],[19.33,1.83,.87,-.49],[19.37,6.16,.87,.49]]) {
  relief.push(niche([x,y],[nx,ny],1.08,4.12,8.05,.60,.33));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  relief.push(niche([tx+1.08*nx,ty+1.00*ny],[nx,ny],.91,22.16,23.60,.79,.32));
}

// Kleine gekoppelde nissen volgen de kloostergevels aan de binnenplaats.
for (const h of [6.27,9.68]) {
  for (const x of [-13.48,-9.75,-6.05,-2.22,1.34]) {
    const angled = x < -5.80;
    const y = angled ? -5.97+(x+14.86)*1.37/9.06 : -4.60;
    relief.push(niche([x,y],angled?[.150,-.989]:[0,-1],1.18,h,h+1.73,.11,.27));
  }
}
for (const h of [5.82,9.39]) {
  for (const [x,y] of [[1.53,-18.02],[3.27,-15.78],[5.05,-13.44]]) {
    relief.push(niche([x,y],[-.79,-.61],1.16,h,h+1.86,.11,.27));
  }
}
const model = union([body,turretBase,roofFoot,steeple,...steepGables]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Gesloten kerkvolume verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Heilige Nikolaas van Myrakerk (Amsterdam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-17,15],[-15,15],[-9,15],[-6,15],[-3,15],[0,15],[3,15],
      [6,15],[9,15],[12,15],[15,15],[18,15],[21,15],[23,15],[8,-28],[4,-27],[-3,-21],[-20,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012169397'],
    description: 'De Tichelkerk uit 1912 met kloostervleugels, ronde apsis en dakruiter, sinds 2005 in gebruik bij de orthodoxe parochie.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:20.74,ridgeTurretTipNapM:31.45,
      apseRoofRidgeNapM:13.98,bagFootprintM2:987.37},
    sources: [
      'https://orthodox-amsterdam.nl/wie-wijzijn/',
      'https://orthodoxia.be/nl/enoria/heilige-nikolaas-van-myra-amsterdam-nl-1015-gr/',
      'https://www.amsterdamopdekaart.nl/1850-1940/Tichelstraat/Tichelkerk',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01.pdf#page=221',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012169397',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Tichelkerk_(Amsterdam)',
    ],
  },
});
