import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-noordeloos';
const origin = [124328, 435218];
const angle = 7.044 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .97;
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

// De lange kap van het schip eindigt in de vijf vlakken van het koor.
const nave = fromPlanes([[-12.965,-7.137],[14.557,-7.131],[17.558,-6.258],[19.509,-3.589],
  [19.512,-.333],[17.527,2.478],[14.069,3.543],[7.409,3.538],[7.395,3.682],
  [-13.323,3.682],[-13.323,-5.151],[-12.965,-5.167]],[
  [.025,1.201,17.42],[-.005,-1.235,13.427],
  [-1.001,-.703,28.484],[-.922,.834,30.382],[-1.176,-.04,32.248],
]);

// Het noordelijke dwarspand heeft een eigen hoge topgevel. De lage westelijke aanbouw ligt ertegenaan.
const transept = fromPlanes([[-.869,-1.467],[7.415,-1.344],[7.421,9.449],[-.888,9.372]],[
  [1.667,.018,10.288],[-1.604,.080,20.659],
]);
const annex = fromPlanes([[-4.927,3.466],[-.760,3.466],[-.768,9.374],[-4.929,9.312]],[
  [.105,.01,4.553],
]);

function buttress([x,y],[nx,ny],width,reach,top) {
  const shape = (w,d) => [[-w/2,-.48],[w/2,-.48],[w/2,d],[-w/2,d]]
    .map(([along,offset]) => [x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,shape(width,reach)],[top-2.02,shape(width,reach)],
    [top-1.42,shape(width*.92,reach*.72)],[top-.52,shape(width*.89,reach*.58)],
    [top,shape(width*.86,.015)],
  ]);
}
const piers = [
  ...[-3.63,.18,4.01,7.91,11.73].map(x=>buttress([x,-7.133],[0,-1],.96,.68,8.01)),
  ...[-10.43,-6.46].map(x=>buttress([x,3.681],[0,1],.99,.78,8.09)),
  buttress([-.854,8.658],[-1,0],.95,.78,9.61),
  buttress([7.413,8.644],[1,0],.96,.76,9.66),
  buttress([-.732,9.376],[0,1],.95,.57,9.62),
  buttress([7.228,9.448],[0,1],.94,.56,9.69),
  buttress([14.641,-7.104],[.15,-.989],.99,.54,8.11),
  buttress([17.515,-6.255],[.605,-.796],.98,.59,8.24),
  buttress([19.447,-3.652],[.942,-.336],.97,.64,8.38),
  buttress([19.469,-.357],[.945,.327],.97,.64,8.43),
  buttress([17.497,2.445],[.600,.800],.98,.58,8.39),
  buttress([14.100,3.521],[.108,.994],.96,.62,8.40),
];

// De drie vierkante geledingen volgen de inspringingen in het metselwerk.
const tower = loft([
  [base+groundNap,rect(-18.506,-5.158,-13.236,.024)],
  [8.14,rect(-18.486,-5.136,-13.258,.020)],
  [8.46,rect(-18.419,-5.070,-13.315,-.041)],
  [14.10,rect(-18.399,-5.051,-13.334,-.059)],
  [14.43,rect(-18.323,-4.984,-13.400,-.119)],
  [20.31,rect(-18.310,-4.981,-13.436,-.120)],
  [20.60,rect(-18.440,-5.110,-13.308,.017)],
  [20.73,rect(-18.427,-5.101,-13.321,.008)],
]);
const towerPiers = [
  buttress([-18.457,-4.456],[-1,0],1.13,.53,8.21),
  buttress([-18.462,-.584],[-1,0],1.12,.54,8.22),
  buttress([-17.77,-5.134],[0,-1],1.10,.66,8.24),
  buttress([-14.074,.020],[0,1],1.11,.43,8.25),
];
function octagon(x,y,r) {
  const k = r*(Math.sqrt(2)-1);
  return [[-r,-k],[-k,-r],[k,-r],[r,-k],[r,k],[k,r],[-k,r],[-r,k]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const apexNap = 30.28;
const spire = loft([
  [20.55,octagon(-15.829,-2.576,1.63)],[21.21,octagon(-15.829,-2.575,1.63)],
  [25.09,octagon(-15.786,-2.585,.956)],[28.33,octagon(-15.758,-2.576,.425)],
  [29.70,octagon(-15.731,-2.558,.16)],[apexNap,[[-15.722,-2.555]]],
]);
const gableCap = loft([
  [14.62,rect(2.843,8.689,3.608,9.379)],[16.66,rect(2.865,8.707,3.588,9.380)],
  [16.81,rect(2.916,8.756,3.543,9.376)],
]);
const chimney = loft([
  [6.20,rect(-.815,8.206,-.042,8.99)],[12.48,rect(-.936,8.158,-.047,9.001)],
  [12.69,rect(-.981,8.114,-.006,9.044)],[12.79,rect(-.946,8.139,-.043,9.019)],
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=false) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.66*r,shoulder+.58*rise],[0,shoulder+rise],
    [-.66*r,shoulder+.58*rise],[-r,shoulder]] : Array.from({length:9},(_,i)=>{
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
  arch([-18.499,-2.507],[-1,0],1.62,1.16,3.40,.73,.60),
  arch([-8.12,-7.137],[0,-1],1.62,1.18,3.12,.68,.51),
  arch([-8.22,3.681],[0,1],1.74,3.03,6.42,.84,.48),
  arch([-4.39,3.680],[0,1],1.7,3.07,6.43,.83,.47),
  arch([3.210,9.414],[0,1],2.42,3.06,10.19,1.85,.61,true),
  disc([7.420,6.747],[1,0],.60,6.77,.25),
  arch([-.811,9.362],[0,1],1.06,1.18,2.98,.32,.38),
  arch([16.146,-6.670],[.28,-.96],1.42,3.24,6.80,.69,.32),
  arch([18.461,-4.952],[.808,-.589],1.46,3.28,6.75,.65,.31),
  arch([19.510,-1.960],[1,0],1.51,3.22,6.78,.74,.33),
  arch([18.494,1.109],[.817,.576],1.45,3.28,6.79,.65,.32),
  arch([15.89,2.98],[.294,.956],1.48,3.25,6.78,.68,.32),
];
for (const x of [-5.59,-1.79,2.11,5.96,9.81,13.39]) {
  cuts.push(arch([x,-7.134],[0,-1],1.72,3.48,6.89,.83,.52));
}
for (const [px,py,nx,ny] of [[-18.313,-2.626,-1,0],[-13.435,-2.618,1,0],
  [-15.867,-4.981,0,-1],[-15.867,-.120,0,1]]) {
  for (const step of [-.51,.51]) {
    const point=[px-ny*step,py+nx*step];
    cuts.push(arch(point,[nx,ny],.720,14.77,16.75,.33,.50));
  }
  cuts.push(disc([px,py],[nx,ny],.83,18.75,.28));
}
for (const [py,ny] of [[-5.052,-1],[-.058,1]]) {
  for (const x of [-16.70,-15.10]) {
    cuts.push(arch([x,py],[0,ny],.55,9.53,10.64,.15,.25));
  }
}

const church = union([nave,transept,annex,tower,spire,gableCap,chimney,...piers,...towerPiers])
  .subtract(union(cuts)).simplify(.00015);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Noordeloos)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.51,-6.27],[-20.67,-3.26],[-20.64,.18],[-18.35,2.62],[-15.39,2.65],
    [-13.62,5.28],[-10.22,5.72],[-6.49,5.89],[-6.74,9.77],[-4.30,11.39],[-1.1,11.44],
    [2.26,11.55],[5.50,11.40],[8.93,10.41],[9.41,6.08],[13.17,5.64],[16.83,5.52],
    [19.48,4.08],[21.28,1.02],[21.62,-2.33],[20.80,-6.03],[18.79,-7.83],[15.81,-8.71],
    [12.36,-9.18],[8.77,-9.17],[5.20,-9.19],[1.53,-9.21],[-2.15,-9.15],[-5.80,-9.16],
    [-9.46,-9.17],[-12.88,-9.19],[-15.73,-7.37],[-18.50,-7.55]],
  replacesBuildings:['NL.IMBAG.Pand.0689100000003663'],
  description:'Eenbeukige Bonifatiuskerk met een vijfzijdig koor, noordtransept en westtoren met drie geledingen en verzonken achtzijdige spits.',
  realWorld:{address:'Kerkstraat 3C, Noordeloos',builtYearBAG:1300,monumentNumber:30642,
    groundNapM:groundNap,bagFootprintM2:437.8,naveRidgeNapM:15.61,northTranseptRidgeNapM:16.06,
    highestAHN5NapM:28.818,highestAHN4NapM:29.239,spireApexNapM:apexNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30642',
    'https://www.hervormdnoordeloos.nl/wiezijnwij/onze-gebouwen/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0116.php',
    'https://www.geschiedenisvanzuidholland.nl/verhalen/verhalen/de-hervormde-kerk-noordeloos/',
    'https://kerkdienstgemist.nl/stations/1377-Hervormde-St-Bonifatius-Kerk-Noordeloos',
    'https://commons.wikimedia.org/wiki/File:Exterieur_noord-zijde_-_Noordeloos_-_20168852_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000003663','https://www.ahn.nl/ahn-viewer'],
}});
