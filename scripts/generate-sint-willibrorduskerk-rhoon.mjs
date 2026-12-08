import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrorduskerk-rhoon';
const origin = [88466, 429548];
const angle = 124.58 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.27;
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

// De vijf traveeën van het schip en de lagere apsis hebben aansluitende, eigen kappen.
const nave = fromPlanes([[-12.934,-8.126],[10.997,-8.129],[11.506,-6.09],[11.503,1.891],[-13.090,1.890],
  [-13.088,-.312],[-12.934,-.285]],[
  [.018,1.423,19.134],[-.016,-1.434,10.193],
]);
const choir = fromPlanes([[10.938,-6.434],[16.708,-6.438],[18.454,-4.371],[18.449,-2.032],
  [16.757,.063],[10.939,.081]],[
  [-.076,1.480,18.447],[-.110,-1.431,9.253],[-1.502,.383,36.191],[-1.231,-.809,28.197],
]);

const vestry = fromPlanes([[10.973,-9.214],[14.668,-9.494],[14.674,-6.212],[10.969,-6.208]],[
  [.021,1.297,17.230],[-.034,-1.320,-4.228],[1.163,-.112,-7.907],[-1.24,.081,23.879],
]);
const choirAnnex = fromPlanes([[10.981,-.061],[14.755,-.060],[14.751,4.526],[10.987,4.535]],[
  [1.409,-.039,-12.683],[-1.427,.033,24.332],
]);
const rearLink = fromPlanes([[6.122,1.707],[11.108,1.711],[11.046,5.357],[9.623,6.372],[6.119,6.371]],[
  [.019,-.108,2.788],
]);

// De pastorie deelt het BAG-pand met de kerk en sluit via de lagere strook op het schip aan.
const rectory = fromPlanes([[-12.227,4.031],[-1.710,4.036],[-1.711,13.286],[-12.226,13.287]],[
  [1.452,.001,24.808],[-1.564,.006,5.333],[.002,1.346,1.716],[-.017,-1.413,26.318],
  [.002,.002,11.067],
]);
const rectoryLink = fromPlanes([[-11.629,3.319],[-11.629,1.764],[-2.156,1.763],[-2.157,3.934],
  [-1.752,3.941],[-1.754,4.380],[-11.637,4.386]],[[0,-.015,7.416]]);
const dormer = loft([
  [8.44,rect(-11.063,7.559,-9.734,8.802)],[10.12,rect(-11.036,7.574,-9.751,8.782)],
  [10.80,rect(-10.985,8.119,-9.803,8.246)],
]);
const chimneys = [[-9.17,5.60,12.41],[-11.52,12.756,12.21]].map(([x,y,h])=>loft([
  [h-4.95,rect(x-.417,y-.406,x+.416,y+.405)],[h-.20,rect(x-.407,y-.397,x+.406,y+.396)],
  [h-.12,rect(x-.469,y-.456,x+.468,y+.455)],[h,rect(x-.446,y-.434,x+.446,y+.433)],
]));

function polygon(x,y,r,count,angle=0) {
  return Array.from({length:count},(_,i)=>{
    const a=angle+i*2*Math.PI/count;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
const stairsX=-11.892;
const stairsY=2.381;
const stairRing=r=>polygon(stairsX,stairsY,r,6,Math.PI/6);
const stairTower=loft([
  [base+groundNap,stairRing(1.307)],[10.365,stairRing(1.300)],
  [10.70,stairRing(1.438)],[10.86,stairRing(1.421)],
  [11.46,stairRing(.961)],[13.88,stairRing(.275)],[14.80,[[stairsX-.06,stairsY-.015]]],
]);

// Het entreeportaal bestaat uit een lage omlijsting, een naar voren gericht frontaal en twee hoekpijlers.
const porchWalls = prism(rect(-15.657,-5.796,-12.791,-.324),base,z(3.43));
const porch = fromPlanes(rect(-15.675,-4.992,-12.663,-1.412),[
  [.001,1.348,10.112],[.009,-1.371,1.403],
]);
const porchPiers = [-5.324,-.805].map(y=>loft([
  [base+groundNap,rect(-15.727,y-.443,-14.868,y+.44)],
  [4.57,rect(-15.720,y-.435,-14.872,y+.432)],
  [4.86,rect(-15.697,y-.407,-14.892,y+.406)],
  [5.26,[[-15.251,y]]],
]));

function buttress([x,y],[nx,ny],width,reach,top) {
  const shape = (w,d) => [[-w/2,-.44],[w/2,-.44],[w/2,d],[-w/2,d]]
    .map(([along,offset]) => [x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,shape(width,reach)],[top-1.42,shape(width,reach)],
    [top-.83,shape(width*.92,reach*.74)],[top,shape(width*.79,.008)],
  ]);
}
const piers = [
  ...[-12.560,-8.499,-3.820,.846,5.510,10.162].map(x=>
    buttress([x,-8.127],[0,-1],.95,.49,7.30)),
  ...[.348,4.981,9.747].map(x=>buttress([x,1.889],[0,1],.94,.37,7.02)),
  buttress([-13.063,-6.964],[-1,0],.93,.36,7.40),
  buttress([-13.066,.608],[-1,0],.95,.36,7.35),
  buttress([16.673,-6.420],[.45,-.893],.93,.48,6.89),
  buttress([18.417,-4.395],[.948,-.320],.93,.48,6.93),
  buttress([18.414,-2.062],[.951,.312],.93,.46,6.89),
  buttress([16.731,.046],[.438,.899],.94,.46,6.88),
];

// De hoge houten gevelruiter heeft twee donkere nissenzones onder piramidevormige kappen.
const riderX=-11.641;
const riderY=-3.143;
const riderSquare=r=>rect(riderX-r,riderY-r,riderX+r,riderY+r);
const lowerLantern = loft([
  [12.26,riderSquare(1.292)],[14.71,riderSquare(1.298)],
  [15.55,riderSquare(1.234)],[15.81,riderSquare(1.188)],
  [18.09,riderSquare(1.201)],[18.50,riderSquare(1.471)],
  [18.70,riderSquare(1.458)],
]);
const lowerCap = loft([
  [18.54,riderSquare(1.416)],[19.17,riderSquare(1.064)],
  [20.82,riderSquare(.777)],[21.21,riderSquare(.663)],
]);
const upperLantern = loft([
  [21.05,riderSquare(.635)],[21.35,riderSquare(.644)],
  [22.68,riderSquare(.521)],[22.90,riderSquare(.594)],
]);
const apexNap=26.10;
const spire = loft([
  [22.81,riderSquare(.532)],[23.36,polygon(riderX+.004,riderY+.007,.493,8,Math.PI/8)],
  [24.57,polygon(riderX+.045,riderY+.048,.298,8,Math.PI/8)],
  [25.57,polygon(riderX+.078,riderY+.082,.108,8,Math.PI/8)],[apexNap,[[-11.518,-3.023]]],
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
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.69 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.53)]);
}
const cuts = [
  arch([-15.675,-3.147],[-1,0],2.65,.18,2.74,.22,.62,false),
  arch([-15.675,-3.147],[-1,0],2.41,3.26,4.09,.93,.29),
  arch([-13.092,-3.129],[-1,0],1.22,5.91,10.80,1.45,.64),
  arch([-13.092,-1.707],[-1,0],.86,5.93,8.67,.91,.53),
  arch([-12.936,-4.568],[-1,0],.86,5.93,8.72,.92,.52),
  arch([-12.226,8.851],[-1,0],1.43,.30,2.82,.38,.42,false),
  arch([-12.226,11.555],[-1,0],1.48,.86,2.91,.37,.45,false),
  arch([-12.226,5.954],[-1,0],1.16,.83,2.75,.34,.41,false),
  arch([-10.996,8.175],[-1,0],.69,9.12,9.79,.16,.22,false),
  arch([12.975,-9.361],[0,-1],1.45,1.42,3.19,.51,.39),
  arch([14.734,2.403],[1,0],1.45,1.43,3.02,.52,.43),
  arch([18.443,-3.204],[1,0],1.74,2.95,7.18,.97,.56),
  arch([17.584,-5.410],[.767,-.642],1.51,2.96,7.21,.88,.51),
  arch([17.596,-.989],[.778,.627],1.52,2.96,7.24,.88,.52),
  arch([-12.969,2.402],[-1,0],.46,5.03,5.89,.38,.37),
  arch([-12.969,2.403],[-1,0],.47,8.37,9.58,.36,.33),
];
for (const y of [5.94,8.852,11.558]) {
  cuts.push(arch([-12.227,y],[-1,0],1.19,4.01,6.16,.19,.40,false));
}
for (const [x,y,side] of [[-10.43,-8.127,-1],[-6.12,-8.128,-1],[-1.53,-8.129,-1],
  [3.19,-8.128,-1],[7.86,-8.128,-1],[-.77,1.890,1],[2.67,1.890,1],[7.39,1.891,1]]) {
  for (const [shift,width,shoulder,rise] of [[-.68,.51,5.30,.58],[.004,.69,5.99,.74],[.688,.51,5.28,.59]]) {
    cuts.push(arch([x+shift,y],[0,side],width,2.40,shoulder,rise,.42));
  }
}
for (const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  cuts.push(arch([riderX+1.204*nx,riderY+1.204*ny],[nx,ny],1.40,16.06,17.20,.46,.39));
  cuts.push(arch([riderX+.582*nx,riderY+.582*ny],[nx,ny],.65,21.53,22.07,.23,.17));
}

const church = union([nave,choir,vestry,choirAnnex,rearLink,rectory,rectoryLink,dormer,...chimneys,
  stairTower,porchWalls,porch,...porchPiers,...piers,lowerLantern,lowerCap,upperLantern,spire])
  .subtract(union(cuts)).simplify(.00018);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Willibrorduskerk (Rhoon)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-6.47],[-17.75,-4.53],[-17.78,-1.81],[-17.55,.72],[-15.36,3.55],
    [-14.04,5.64],[-14.28,8.37],[-14.23,11.60],[-13.83,14.54],[-11.05,15.10],[-8.23,15.32],
    [-5.49,15.29],[-2.71,15.13],[.12,14.34],[.24,11.14],[.24,8.12],[.47,5.43],[3.58,4.05],
    [4.30,6.49],[6.19,8.30],[9.29,8.39],[12.25,6.58],[15.64,6.39],[16.52,3.98],
    [16.64,1.62],[18.84,.02],[20.26,-2.05],[20.44,-4.34],[19.22,-6.87],[17.04,-8.29],
    [16.01,-10.48],[13.23,-11.33],[10.85,-10.60],[8.65,-9.95],[5.18,-10.05],
    [1.81,-10.06],[-1.77,-10.04],[-5.34,-10.04],[-8.74,-10.07],[-12.11,-9.93],[-14.47,-9.55]],
  replacesBuildings:['NL.IMBAG.Pand.0613100000125603'],
  description:'Neogotische zaalkerk met driezijdig koor, houten dubbele gevelruiter, rijk entreeportaal, zeszijdige traptoren en aangebouwde pastorie.',
  realWorld:{address:'Dorpsdijk 234–236, Rhoon',builtYearBAG:1893,inauguratedYear:1894,architect:'A.C. Bleijs',
    municipalMonument:true,groundNapM:groundNap,bagFootprintM2:467.0,naveRidgeNapM:14.69,
    rectoryRidgeNapM:11.12,highestAHN5NapM:26.406,highestAHN4NapM:22.503,spireApexNapM:apexNap},
  sources:['https://www.oudheidkamerrhoonpoortugaal.nl/monument-dorpsdijk-234/',
    'https://www.oudheidkamerrhoonpoortugaal.nl/monument-dorpsdijk-236/',
    'https://raad.albrandswaard.nl/Documenten/Raadsinformatiebrief-2024-102501-Kerkenvisie-Albrandswaard.pdf',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0143.php',
    'https://commons.wikimedia.org/wiki/Category:Willibrorduskerk_Rhoon',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0613100000125603','https://www.ahn.nl/ahn-viewer'],
}});
