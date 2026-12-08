import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-jeroenskerk-noordwijk';
const origin = [90841, 472191];
const angle = 1.37 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.84;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(30)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De lage zijbeuken en het steile bovenste dak vormen samen de geknikte dwarsdoorsnede.
const aisles = fromPlanes([[-30.627,-10.711],[-26.40,-10.733],[-17.42,-10.696],
  [-11.79,-10.612],[-8.093,-10.575],[-2.31,-10.482],[6.68,-10.481],
  [8.14,-8.410],[8.49,8.588],[-2.82,8.665],[-12.12,8.646],[-18.02,8.716],
  [-30.523,8.72]],[
  [.003,.685,19.905],[.002,-.733,18.909],
]);
const upperNave = fromPlanes(rect(-21.356,-6.221,12.491,3.396),[
  [0,1.392,23.936],[.003,-1.473,21.231],[-.264,0,27.965],
]);

// De twee dwarspanden en het iets verdraaide koor hebben elk eigen dakvlakken.
const northTransept = fromPlanes([[6.59,-1.94],[17.904,-1.90],[17.844,13.479],
  [6.584,13.516]],[[-1.428,.013,39.479],[1.472,.010,5.157]]);
const southTransept = fromPlanes([[6.480,-15.439],[17.053,-15.514],[16.971,-1.701],[6.468,-1.740]],
  [[-1.472,-.014,40.027],[1.465,-.019,5.150]]);
const choir = fromPlanes([[15.97,-6.42],[19.79,-6.377],[23.52,-6.512],[27.49,-6.535],[28.268,-6.74],
  [30.298,-5.95],[30.833,-5.31],[32.571,-3.284],[32.835,-2.47],[32.853,-.141],
  [32.577,.669],[31.313,2.475],[30.629,3.047],[28.408,3.620],[28.357,4.089],
  [17.02,4.285],[15.96,4.223]],[
  [-.048,-1.426,21.865],[.036,1.418,23.43],[-1.204,-.745,54.53],[-1.317,.664,59.827],
  [-.441,1.37,36.452],
]);

const porch = fromPlanes([[-8.164,-15.331],[-7.705,-15.777],[-2.932,-15.792],[-2.484,-15.332],
  [-2.406,-8.991],[-8.135,-9.007]],[[-1.476,-.001,9.013],[1.464,-.019,24.312]]);
const sacristy = fromPlanes([[18.236,7.794],[23.216,7.841],[23.206,17.861],[18.250,17.845]],[
  [1.47,-.028,-20.413],[-1.454,.037,41.068],
]);
const sacristyLink = fromPlanes([[17.231,2.76],[23.622,2.70],[23.602,9.375],[17.211,9.285]],[
  [.007,-.009,5.864],
]);
const choirPorch = fromPlanes([[23.214,2.839],[28.394,2.989],[28.274,9.520],[23.209,9.366]],[
  [1.497,-.019,-27.548],[-1.461,.067,49.866],
]);

function buttress([x,y],[nx,ny],width,reach,top) {
  const shape = (w,d) => [[-w/2,-.48],[w/2,-.48],[w/2,d],[-w/2,d]]
    .map(([along,offset]) => [x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,shape(width,reach)],[top-2.44,shape(width,reach)],
    [top-1.62,shape(width*.92,reach*.73)],[top-.77,shape(width*.90,reach*.66)],
    [top,shape(width*.85,.010)],
  ]);
}
const piers = [
  ...[-30.02,-26.00,-22.02,-17.17,-12.33,2.01].map(x=>
    buttress([x,x< -16 ? -10.704 : x<0 ? -10.610 : -10.478],[0,-1],.91,1.20,11.51)),
  ...[-29.99,-17.28,-12.46,-7.55,-2.77,2.02].map(x=>
    buttress([x,x<-15 ? 8.702 : x<0 ? 8.661 : 8.594],[0,1],.91,1.19,11.53)),
  ...[-10.033,-5.504,4.096,8.455].map(y=>
    buttress([-30.571,y],[-1,0],.99,1.24,11.83)),
  buttress([-8.103,-15.301],[-.704,-.711],.95,1.03,12.57),
  buttress([-2.520,-15.327],[.709,-.706],.95,1.01,12.71),
  buttress([6.626,-15.412],[0,-1],.96,1.21,14.61),
  buttress([16.671,-15.478],[0,-1],.97,1.20,14.70),
  buttress([6.505,-14.981],[-1,0],.95,1.00,14.67),
  buttress([17.043,-15.031],[1,0],.95,1.217,14.65),
  buttress([17.057,-10.487],[1,0],.98,1.04,14.38),
  buttress([6.697,13.479],[0,1],.96,1.14,14.51),
  buttress([16.267,13.527],[0,1],.97,1.13,14.57),
  buttress([6.569,13.046],[-1,0],.95,.99,14.60),
  buttress([20.16,-6.409],[0,-1],.91,1.229,12.78),
  buttress([23.891,-6.532],[0,-1],.91,1.14,12.87),
  buttress([27.857,-6.609],[0,-1],.93,1.18,12.93),
  buttress([30.577,-5.642],[.641,-.767],.93,1.09,12.84),
  buttress([32.682,-2.917],[.967,-.255],.94,1.18,12.91),
  buttress([32.711,.366],[.931,.365],.94,1.22,12.98),
  buttress([31.000,2.782],[.774,.633],.93,1.18,12.82),
];

// De vier geledingen van de westtoren eindigen in vlak metselwerk rond de achthoekige spits.
const tower = loft([
  [base+groundNap,rect(-30.586,-5.844,-21.052,3.226)],
  [13.71,rect(-30.527,-5.795,-21.119,3.222)],
  [14.04,rect(-30.479,-5.741,-21.177,3.165)],
  [21.37,rect(-30.457,-5.724,-21.227,3.138)],
  [21.71,rect(-30.393,-5.669,-21.292,3.078)],
  [29.21,rect(-30.381,-5.653,-21.341,3.084)],
  [29.58,rect(-30.352,-5.632,-21.379,3.026)],
  [35.75,rect(-30.329,-5.590,-21.414,3.007)],
  [36.13,rect(-30.342,-5.604,-21.401,3.020)],
]);
const topWall = [
  prism(rect(-30.310,-5.577,-21.440,-4.731),z(35.90),z(37.39)),
  prism(rect(-30.326,2.204,-21.434,2.978),z(35.88),z(37.43)),
  prism(rect(-30.326,-4.923,-29.512,2.34),z(35.87),z(37.43)),
  prism(rect(-22.291,-4.921,-21.432,2.37),z(35.89),z(37.44)),
];
const towerCornerCaps = [[-29.899,-5.186],[-29.951,2.565],[-21.847,2.565],[-21.847,-5.193]]
  .map(([x,y])=>loft([[37.16,rect(x-.35,y-.38,x+.384,y+.38)],
    [37.88,rect(x-.384,y-.38,x+.384,y+.38)],[37.99,rect(x-.30,y-.30,x+.303,y+.30)]]));
function octagon(x,y,r) {
  const k = r*(Math.sqrt(2)-1);
  return [[-r,-k],[-k,-r],[k,-r],[r,-k],[r,k],[k,r],[-k,r],[-r,k]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const apexNap = 49.12;
const spire = loft([
  [35.99,octagon(-26.026,-1.248,3.57)],
  [37.63,octagon(-26.043,-1.257,3.23)],
  [40.35,octagon(-26.088,-1.282,2.63)],
  [45.42,octagon(-26.158,-1.320,1.16)],
  [48.35,octagon(-26.215,-1.353,.22)],
  [apexNap,[[-26.239,-1.376]]],
]);

// De houten vieringruiter heeft een achtzijdige lantaarn onder een naaldspits.
const riderX = 11.812;
const riderY = -1.019;
const riderOctagon = r=>octagon(riderX,riderY,r);
const rider = loft([
  [18.90,riderOctagon(1.195)],[25.33,riderOctagon(1.103)],
  [26.03,riderOctagon(1.00)],[28.09,riderOctagon(1.006)],
  [28.43,riderOctagon(1.195)],[28.72,riderOctagon(1.125)],
  [29.72,riderOctagon(.779)],[33.14,octagon(riderX-.018,riderY-.064,.432)],
  [36.82,octagon(riderX-.064,riderY-.08,.148)],
  [37.73,[[11.735,-1.117]]],
]);
const gableCaps = [
  [11.84,-15.078,19.41,23.34],[11.85,13.06,19.52,23.01],[-5.28,-15.393,14.18,17.43],
].map(([x,y,from,to])=>loft([[from,rect(x-.416,y-.365,x+.415,y+.365)],
  [to-.16,rect(x-.412,y-.36,x+.408,y+.36)],[to,rect(x-.366,y-.312,x+.362,y+.313)]]));
function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=true) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.70*r,shoulder+.56*rise],[.30*r,shoulder+.88*rise],
    [0,shoulder+rise],[-.30*r,shoulder+.88*rise],[-.70*r,shoulder+.56*rise],[-r,shoulder]] :
    Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/8;
      return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
    });
  const outline=[[-r,sill],[r,sill],...curve];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.52 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.51)]);
}
function disc(point,normal,radius,level,depth) {
  const outline=shift=>Array.from({length:18},(_,i)=>{
    const a=i*Math.PI/9;
    return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
  });
  return hull([...relief(point,normal,outline(0),-depth),...relief(point,normal,outline(depth+.48),.43)]);
}
const cuts = [
  arch([-30.603,-1.261],[-1,0],2.65,2.95,7.43,1.42,.84),
  arch([-30.562,6.287],[-1,0],2.08,4.14,8.97,1.57,.52),
  arch([-30.592,-7.78],[-1,0],2.07,4.08,8.79,1.56,.54),
  arch([-5.34,-15.785],[0,-1],2.54,2.92,5.22,1.39,.69),
  arch([-5.31,-15.789],[0,-1],1.83,7.42,12.86,1.72,.56),
  arch([11.83,-15.486],[0,-1],4.07,5.05,16.52,3.29,.89),
  arch([11.90,13.500],[0,1],3.72,5.05,16.35,3.13,.77),
  arch([6.486,-12.45],[-1,0],1.97,5.38,9.88,1.85,.57),
  arch([16.996,-12.25],[1,0],1.94,5.37,9.77,1.74,.56),
  arch([20.66,17.849],[0,1],1.62,3.49,6.60,.55,.42,false),
  arch([26.08,9.454],[0,1],1.42,3.22,5.89,.43,.42,false),
  arch([21.99,-6.471],[0,-1],2.41,5.33,10.05,1.81,.59),
  arch([25.84,-6.525],[0,-1],2.43,5.34,10.17,1.82,.58),
  arch([29.169,-6.399],[.367,-.930],1.92,5.25,10.15,1.74,.57),
  arch([31.708,-4.342],[.772,-.636],1.88,5.21,10.17,1.66,.56),
  arch([32.841,-1.228],[1,0],1.87,5.29,10.25,1.73,.54),
  arch([31.946,1.564],[.816,.578],1.73,5.30,10.19,1.65,.53),
  arch([29.398,3.354],[.238,.971],1.71,5.28,10.16,1.69,.55),
];
for (const x of [-27.77,-24.07,-19.58,-14.81,-10.22,-.27,4.44]) {
  const y=x<-16 ? -10.707 : x<0 ? -10.616 : -10.48;
  cuts.push(arch([x,y],[0,-1],2.06,5.15,9.12,1.49,.62));
}
for (const x of [-27.77,-21.55,-14.93,-10.10,-5.00,-.37,4.48]) {
  const y=x<-17 ? 8.707 : x<0 ? 8.663 : 8.602;
  cuts.push(arch([x,y],[0,1],2.10,5.14,9.08,1.50,.60));
}
for (const [px,py,nx,ny] of [[-30.363,-1.296,-1,0],[-21.373,-1.292,1,0],
  [-25.892,-5.634,0,-1],[-25.886,3.075,0,1]]) {
  const pos = step=>[px-ny*step,py+nx*step];
  cuts.push(arch(pos(0),[nx,ny],1.87,23.22,26.44,1.85,.69));
  for (const step of [-2.43,2.43]) cuts.push(arch(pos(step),[nx,ny],1.60,22.94,26.72,1.14,.28));
  for (const step of [-3.21,-2.135,-1.063,.003,1.071,2.149,3.214]) {
    cuts.push(arch(pos(step),[nx,ny],.84,31.29,34.77,.86,.27));
  }
  cuts.push(disc(pos(0),[nx,ny],1.070,34.792,.17));
  for (const step of nx === 1 ? [] : [-3.08,-1.54,.02,1.565,3.098]) {
    cuts.push(arch(pos(step),[nx,ny],1.32,14.96,19.69,1.10,.26));
  }
}
for (const n of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const opening = [riderX+n[0]*1.017,riderY+n[1]*1.017];
  cuts.push(arch(opening,n,.58,26.42,26.81,.20,.13));
}

const church = union([aisles,upperNave,northTransept,southTransept,choir,porch,sacristy,
  sacristyLink,choirPorch,tower,...topWall,...towerCornerCaps,spire,rider,...gableCaps,...piers])
  .subtract(union(cuts)).simplify(.00022);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Oude Jeroenskerk (Noordwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-33.86,-10.41],[-33.93,-6.66],[-33.95,-2.19],[-33.92,2.55],
    [-33.76,6.61],[-33.38,10.61],[-29.64,11.7],[-25.67,10.74],[-20.14,10.77],[-15.17,11.74],
    [-10.03,10.85],[-5.28,10.75],[-.18,10.73],[4.09,10.55],[4.25,13.26],[5.64,16.48],
    [9.24,15.92],[13.17,15.88],[16.30,16.40],[17.31,18.36],[20.27,19.72],[23.89,19.76],
    [25.24,16.77],[25.28,11.70],[28.55,11.55],[30.02,9.14],[30.65,5.85],[33.96,4.62],
    [35.57,1.70],[35.60,-1.98],[34.95,-5.18],[32.40,-7.29],[28.39,-9.12],
    [24.60,-9.41],[20.44,-9.45],[19.43,-12.16],[20.24,-15.46],[16.22,-18.48],
    [12.26,-17.97],[8.34,-18.43],[4.71,-16.97],[3.92,-13.16],[.27,-12.72],[-1.60,-18.10],
    [-5.59,-17.88],[-9.26,-18.23],[-10.22,-13.62],[-15.23,-13.86],[-19.67,-13.80],
    [-24.67,-13.77],[-29.52,-13.87],[-32.32,-13.38]],
  replacesBuildings:['NL.IMBAG.Pand.0575100000061555'],
  description:'Gotische kruiskerk met driebeukig schip, verdraaid vijfzijdig koor, twee dwarspanden, hoge vieringruiter en ingebouwde westtoren.',
  realWorld:{address:'Voorstraat 44, Noordwijk',builtYearBAG:1450,monumentNumber:30756,towerMonumentNumber:30757,
    groundNapM:groundNap,bagFootprintM2:1344.6,naveRidgeNapM:23.5,choirRidgeNapM:22.6,
    highestAHN5NapM:51.917,highestAHN4NapM:48.551,spireApexNapM:apexNap,riderApexNapM:37.73},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30756',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/30757',
    'https://pkn-noordwijk.nl/algemeen/kerkgebouwen/oude-jeroenskerk/',
    'https://bulletin.knob.nl/index.php/knob/nl/article/view/831',
    'https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Jeroenskerk_(Noordwijk)',
    'https://www.erfgoednoordwijk.nl/ons-beeldarchief/de-oude-dorpskern/',
    'https://oudemuziek.nl/locaties/noordwijk-oude-jeroenskerk/',
    'https://kerkdienstgemist.nl/stations/2241-PKN-Noordwijk-Oude-Jeroenskerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0575100000061555','https://www.ahn.nl/ahn-viewer'],
}});
