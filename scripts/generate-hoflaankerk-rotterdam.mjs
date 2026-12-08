import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hoflaankerk-rotterdam';
const origin = [95055, 437665];
const angle = -19.12 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.78;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(46)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De langskap van de zaalkerk, de lagere achterbouw en de twee aangebouwde zijvleugels.
const hall = fromPlanes([[-15.95,-7.763],[-15.613,-7.758],[-15.612,-9.889],
  [-15.177,-9.888],[-15.176,-10.075],[-13.707,-10.075],[-13.709,-9.885],
  [13.832,-9.744],[13.835,-9.894],[15.211,-9.893],[15.212,-10.085],[19.371,-10.082],
  [19.384,7.586],[14.007,7.588],[14.008,7.278],[-13.702,7.286],[-13.702,7.591],
  [-15.174,7.586],[-15.173,7.282],[-15.610,7.288],[-15.610,5.217],[-15.951,5.221]],
  [[0,.525,17.332],[.001,-.525,16.092]]);
const rear = fromPlanes([[-19.589,-7.754],[-15.483,-7.762],[-15.490,5.225],[-19.587,5.203]],
  [[.008,.513,8.773],[-.004,-.514,7.332]]);
const northLink = fromPlanes(rectangle(-9.310,9.583,7.145,10.96),[[-.002,.029,3.483]]);
const northHall = fromPlanes([[-9.314,9.06],[5.3,9.063],[5.379,10.129],[9.582,10.104],
  [9.587,16.585],[-9.315,16.583]],[
  [.004,-.799,18.806],[-.004,.803,-2.208],
]);
const southHall = fromPlanes([[-8.932,-16.29],[-7.897,-16.29],[-7.896,-16.136],
  [3.62,-16.241],[3.622,-15.940],[8.108,-15.983],[8.111,-16.218],[9.106,-16.249],
  [9.111,-15.32],[8.88,-15.325],[8.883,-10.937],[9.115,-10.931],[9.115,-9.74],[-8.934,-9.70]],
  [[.002,-.003,11.093]]);
const southRear = fromPlanes([[-15.61,-9.789],[-8.777,-9.79],[-8.803,-15.314],[-11.814,-15.255],
  [-12.407,-15.771],[-13.32,-15.999],[-14.229,-15.737],[-14.756,-15.123],[-14.987,-14.28],
  [-14.905,-13.609],[-14.569,-13.025],[-13.912,-12.664],[-13.181,-12.550],[-11.43,-12.525],
  [-11.432,-10.480],[-9.55,-10.429],[-9.55,-9.882],[-15.610,-9.882]],
  [[-.001,.007,7.731]]);

// Het neoclassicistische front heeft twee paren ronde kolommen, een getrapte plint en fronton.
const footStep = loft([
  [base+groundNap,rectangle(18.91,21.42,-6.29,3.803)],
  [.18,rectangle(18.96,21.42,-6.29,3.803)],
  [.34,rectangle(19.01,21.27,-6.19,3.716)],
  [.62,rectangle(19.07,21.15,-6.10,3.627)],
]);
function cylinder(x,y,r) {
  return Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
function column(y) {
  const x = 20.72;
  const foot = half => rectangle(x-half,x+half,y-half,y+half);
  return loft([
    [.28,foot(.564)],[.97,foot(.563)],[1.23,cylinder(x,y,.544)],
    [1.50,cylinder(x,y,.505)],[7.28,cylinder(x,y,.459)],[7.45,cylinder(x,y,.533)],
    [7.93,foot(.602)],[8.16,foot(.608)],[9.39,foot(.568)],
  ]);
}
const porticoCols = [-5.367,-3.711,1.215,2.911].map(column);
const porticoBeam = hull([
  [19.192,-6.180,z(7.02)],[19.192,3.691,z(7.02)],
  [21.321,-6.180,z(9.25)],[21.321,3.691,z(9.25)],
  ...ring3(rectangle(19.19,21.322,-6.18,3.691),z(10.03)),
]);
const porticoPediment = hull([
  ...ring3(rectangle(19.203,21.308,-6.162,3.669),z(9.94)),
  [19.221,-1.198,z(12.062)],[21.311,-1.198,z(12.062)],
]);

const towerX = 17.064, towerY = -1.237;
const square = (hx,hy) => rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
function octagon(radius) {
  return Array.from({length:8},(_, i)=>{
    const a=i*Math.PI/4+Math.PI/8;
    return [towerX+radius*Math.cos(a),towerY+radius*Math.sin(a)];
  });
}

// De bakstenen aanzet draagt een taps toelopende houten voet, klokverdieping en open koepel.
const towerFoot = loft([
  [11.98,square(2.245,2.220)],[16.77,square(2.785,2.865)],[17.22,square(2.629,2.744)],
  [17.71,square(2.765,2.864)],[18.06,square(2.662,2.733)],
  [20.86,square(2.475,2.542)],[21.49,square(2.731,2.794)],[21.80,square(2.650,2.711)],
]);
const bellStage = loft([
  [21.39,square(2.324,2.365)],[27.49,square(2.309,2.327)],
  [28.13,square(2.609,2.655)],[28.51,square(2.599,2.641)],[28.85,square(2.143,2.165)],
]);
const cupola = loft([
  [28.52,octagon(1.499)],[29.24,octagon(1.415)],[31.45,octagon(1.435)],
  [31.94,octagon(1.724)],[32.18,octagon(1.702)],[32.56,octagon(1.389)],
  [32.94,octagon(1.090)],[33.32,octagon(.633)],[33.70,octagon(.297)],
]);
const apexNap=34.78;
const crest = loft([
  [33.47,octagon(.343)],[33.80,octagon(.496)],[34.13,octagon(.482)],
  [34.39,octagon(.288)],[apexNap,[[17.097,-1.219]]],
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=true) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.70*r,shoulder+.61*rise],[.33*r,shoulder+.90*rise],
    [0,shoulder+rise],[-.33*r,shoulder+.90*rise],[-.70*r,shoulder+.61*rise],[-r,shoulder]] :
    Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/8;
      return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
    });
  const outline=[[-r,sill],[r,sill],...curve];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.76 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.53)]);
}



const recesses = [
  arch([19.378,-1.219],[1,0],2.20,.66,4.91,.94,.64,false),
  arch([19.377,5.23],[1,0],1.26,1.0,2.87,.49,.43,false),
  arch([19.377,-7.65],[1,0],1.24,1.00,2.84,.49,.43,false),
  arch([19.373,5.24],[1,0],1.24,4.9,5.64,.52,.33,false),
  arch([19.372,-7.66],[1,0],1.23,4.97,5.71,.56,.32,false),
  arch([-19.589,-1.245],[-1,0],1.52,1.31,3.43,.57,.45,false),
  arch([-19.59,-4.55],[-1,0],1.20,3.47,5.59,.52,.48,false),
  arch([-19.589,2.061],[-1,0],1.20,3.51,5.61,.53,.46,false),
  arch([-13.034,-15.960],[0,-1],1.14,1.08,3.60,.53,.43,false),
  arch([-9.314,12.533],[-1,0],1.2,.72,2.64,.52,.43,false),
];
for (const x of [-11.90,-6.32,-.62,5.04,11.18,16.33]) {
  const southY = x > 10 ? -9.83 : -9.878;
  const northY = x > 14 ? 7.59 : 7.283;
  recesses.push(arch([x,southY],[0,-1],2.0,4.23,9.53,.91,.58,false),
    arch([x,northY],[0,1],1.98,3.17,9.73,.93,.58,false));
}
for (const x of [-6.31,-2.03,2.36,6.81]) {
  recesses.push(arch([x,16.58],[0,1],1.37,.91,3.38,.22,.46,false),
    arch([x,-16.096],[0,-1],1.41,1.25,4.22,.33,.41,false),
    arch([x,-16.096],[0,-1],1.39,5.62,8.01,.31,.42,false));
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const face = [towerX+2.318*nx,towerY+2.333*ny];
  recesses.push(arch(face,[nx,ny],1.79,22.72,26.77,1.00,.54,false));
}
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const nx=Math.cos(a), ny=Math.sin(a);
  recesses.push(arch([towerX+1.315*nx,towerY+1.315*ny],[nx,ny],.91,29.52,30.73,.45,.19,false));
}

const church = union([hall,rear,northLink,northHall,southHall,southRear,footStep,...porticoCols,porticoBeam,
  porticoPediment,towerFoot,bellStage,cupola,crest]).subtract(union(recesses)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 4 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hoflaankerk (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.44,-8.13],[-22.49,-4.83],[-22.48,-1.44],[-22.47,2.08],
    [-22.47,5.72],[-19.65,8.31],[-16.1,9.8],[-12.69,9.76],[-12.27,13.07],[-12.46,16.53],
    [-9.69,19.5],[-6.3,19.59],[-2.85,19.55],[.73,19.51],[4.12,19.51],[7.54,19.49],[11.03,19.04],
    [12.6,15.92],[12.68,12.48],[12.82,9.78],[16.19,10.44],[19.57,10.48],
    [22.39,7.49],[24.00,4.42],[24.02,.92],[24.06,-2.70],[24.07,-6.23],[22.28,-9.69],
    [20.62,-12.94],[17.34,-13.11],[13.99,-12.88],[11.99,-15.69],[11.44,-18.54],[8.08,-19.09],
    [4.57,-19.16],[1.06,-19.17],[-2.37,-19.17],[-5.92,-19.10],[-9.17,-19.03],[-12.67,-18.86],
    [-16.0,-17.84],[-17.77,-14.78],[-18.02,-11.43]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000701782'],
  description:'Neoclassicistische Waterstaatskerk met zuilenfront, driehoekig fronton en houten kloktoren met een achtzijdige koepel.',
  realWorld:{address:'Hoflaan 1 / Oudedijk 2, Rotterdam',architect:'A. Roodenburg',builtYearBAG:1842,
    monumentNumber:32912,bagFootprintM2:983.9,groundNapM:groundNap,naveRidgeNapM:16.74,
    cupolaApexNapM:apexNap,highestAHN5NapM:37.519},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/32912',
    'https://pkn-kralingen.nl/historie-hoflaankerk/',
    'https://commons.wikimedia.org/wiki/Category:Hoflaankerk_(Rotterdam)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000701782',
    'https://www.ahn.nl/ahn-viewer'],
}});
