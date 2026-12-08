import { ccw, circle, CrossSection, Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-nieuwpoort';
const origin = [119529, 438647];
const angle = -.98 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.89;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(20)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De voormalige pakhuisruimte ligt onder een doorgaande hoge kap.
const hall = fromPlanes([[-4.063,-10.141],[6.649,-10.139],[6.800,10.203],[-2.722,10.226],
  [-2.667,.642],[-2.662,-3.874],[-4.051,-3.875]],[
  [.987,-.004,11.538],[-1.028,.002,15.897],[0,-.243,15.606],
]);
const sideWing = fromPlanes([[-6.559,.655],[-2.548,.653],[-2.491,9.878],[-6.653,9.855]],[
  [.957,-.004,15.617],[-1.176,-.017,5.742],[-.011,1.173,8.225],
]);

// De hoge straatgevel eindigt in een rechte gemetselde borstwering tussen twee penanten.
const gableProfile = [[-2.704,base],[6.792,base],[6.792,z(9.74)],[6.243,z(9.98)],
  [4.108,z(12.81)],[3.954,z(13.13)],[.308,z(13.13)],[.132,z(12.83)],[-1.987,z(10.03)],[-2.704,z(9.79)]];
const gable = Manifold.extrude(new CrossSection([ccw(gableProfile)]),.89)
  .transform([1,-.002,0,0, 0,0,1,0, 0,-1,0,0, 0,10.257,0,1]);
const upperWall = loft([
  [12.86,rect(.181,9.604,4.049,10.227)],
  [13.32,rect(.174,9.615,4.056,10.265)],
  [13.48,rect(.169,9.619,4.061,10.284)],
]);

function pilaster(x,y,width,top,bottom) {
  const shape = (radius, setback=0) => rect(x-radius,y-radius-setback,x+radius,y+radius-setback);
  return loft([
    [bottom,shape(width*.38,.10)],[bottom+.31,shape(width*.49)],
    [top-.26,shape(width*.49)],[top-.14,shape(width*.56)],[top,shape(width*.56)],
  ]);
}
const pilasters = [
  pilaster(.149,9.883,.93,13.79,11.84),pilaster(4.09,9.879,.92,13.87,11.81),
  pilaster(-2.319,9.903,.91,10.40,8.35),pilaster(6.404,9.890,.93,10.48,8.38),
];

// De dakkapel op de lagere zijvleugel en de lage kapjes op de kerknok zijn massief.
const dormer = loft([
  [9.18,rect(-5.342,8.15,-3.97,9.28)],[10.36,rect(-5.315,8.18,-4.002,9.27)],
  [10.73,rect(-4.913,8.25,-4.389,9.23)],
]);
const vents = [
  [2.236,-1.23,13.99],[2.217,1.29,14.12],[2.164,4.79,14.10],[2.126,7.287,14.09],
].map(([x,y,top]) => loft([
  [13.13,circle([x,y],.39,12,Math.PI/12)],[top-.22,circle([x,y],.46,12,Math.PI/12)],
  [top,circle([x,y],.26,12,Math.PI/12)],
]));

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const outline=[[-r,sill],[r,sill],...Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  })];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.52 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.48)]);
}
function disc(point,normal,radius,level,depth) {
  const outline=shift=>Array.from({length:24},(_,i)=>{
    const a=i*Math.PI/12;
    return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
  });
  return hull([...relief(point,normal,outline(0),-depth),...relief(point,normal,outline(depth+.48),.43)]);
}
const cuts = [
  arch([2.118,10.247],[0,1],1.74,4.989,8.02,.16,.50),
  disc([2.11,10.253],[0,1],1.19,10.07,.42),
  arch([-5.722,9.876],[0,1],.97,5.72,7.42,.25,.27),
  arch([-4.284,9.905],[0,1],1.08,4.99,7.41,.25,.32),
  arch([-4.655,9.278],[0,1],.82,9.59,10.15,.22,.21),
];
for (const [x,width,sill,shoulder,rise] of [
  [-1.679,.51,6.389,8.38,.22],[-.855,.64,6.384,8.95,.32],[.004,.51,6.393,8.50,.24],
  [4.15,.52,6.379,8.51,.24],[5.00,.64,6.382,8.99,.33],[5.82,.52,6.396,8.40,.23],
]) cuts.push(arch([x,10.243],[0,1],width,sill,shoulder,rise,.36));
for (const x of [.66,1.16,1.67,2.18,2.70,3.21,3.71]) {
  cuts.push(arch([x,10.281],[0,1],.23,13.06,13.20,.06,.12));
}

const church = union([hall,sideWing,gable,upperWall,...pilasters,dormer,...vents])
  .subtract(union(cuts)).simplify(.00015);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Christelijke Gereformeerde Kerk (Nieuwpoort)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-7.01,11.62],[-5.46,11.84],[-3.13,11.88],[-.42,11.91],[2.18,11.92],
    [4.76,11.78],[6.76,11.54],[7.38,4.93],[7.41,2.87],[7.43,.2],[7.43,-2.36],
    [7.56,-4.93],[7.5,-7.42],[6.98,-11.68],[4.82,-11.79],[2.29,-11.68],[-.53,-11.61],
    [-2.9,-11.71],[-4.94,-10.24],[-4.93,-7.92],[-4.89,-5.34],[-3.58,-2.68],
    [-3.61,-.58],[-5.14,-.43],[-6.89,-.59]],
  replacesBuildings:['NL.IMBAG.Pand.0694100000006262'],
  description:'Voormalig kaaspakhuis, in 1921 ingericht als kerk, met torenloos zadeldak, afgeplatte bakstenen straatgevel en rond venster.',
  realWorld:{address:'Hoogstraat 5, Nieuwpoort',builtYearBAG:1921,formerUse:'Kaaspakhuis uit 1902',
    buildingUseSince:1921,municipalMonument:true,bagFootprintM2:237.0,groundNapM:groundNap,
    mainRidgeNapM:13.68,highestAHN5NapM:14.115,highestModelNapM:14.12,hasTower:false},
  sources:['https://www.cgknieuwpoort.nl/historie/',
    'https://www.cgknieuwpoort.nl/contact/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0114.php',
    'https://www.molenlanden.nl/sites/default/files/2022-08/2022%20Monumentenregister%20def.%20maart%20-%20Molenlanden.pdf',
    'https://commons.wikimedia.org/wiki/File:Overzicht_westgevel,_puntgevel_afgetopt_door_een_gemetselde_balustrade_-_Nieuwpoort_-_20369658_-_RCE.jpg',
    'https://kerkdienstgemist.nl/stations/1003-Chr-Geref-Kerk-Nieuwpoort/events',
    'https://www.rd.nl/artikel/1144855-christelijke-gereformeerde-kerken-verloren-1091-leden-maar-wisten-wel-meer-buitenkerkelijken-te-trekken',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000006262','https://www.ahn.nl/ahn-viewer'],
}});
