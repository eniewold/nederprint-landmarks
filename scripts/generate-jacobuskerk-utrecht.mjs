import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'jacobuskerk-utrecht';
const origin = [136276,456813];
const angle = 27.36 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.83;
const base = -.72;
const z = nap => nap-groundNap;

function roofed(outline,planes,floor = base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,floor,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([zTop,top],i) => {
    const [zBottom,bottom] = stations[i];
    return hull([...ring3(bottom,z(zBottom)),...ring3(top,z(zTop))]);
  }));
}

function ringAt([x,y],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [x - ny*w + nx*d,y + nx*w + ny*d,z(h)]);
}

function opening(point,normal,width,sill,head,rise,depth = .34) {
  const half = width/2;
  const arch = [[half,head-rise],[.74*half,head-.64*rise],[.38*half,head-.28*rise],
    [0,head],[-.38*half,head-.28*rise],[-.74*half,head-.64*rise],[-half,head-rise]];
  const face = [[-half,sill],[half,sill],...arch];
  const inner = [[-half,sill],[half,sill],...arch.map(([x,h]) => [x,h-1.42*depth])];
  const outer = [[-half,sill],[half,sill],...arch.map(([x,h]) => [x,h+.35])];
  return hull([...ringAt(point,normal,inner,-depth),...ringAt(point,normal,face,0),
    ...ringAt(point,normal,outer,.28)]);
}

function buttress([x,y],[nx,ny],width,reach,head) {
  const plan = (w,d) => [[-w/2,-.26],[w/2,-.26],[w/2,d],[-w/2,d]]
    .map(([l,s]) => [x-l*ny+s*nx,y+l*nx+s*ny]);
  return loft([[base+groundNap,plan(width,reach)],[4.80,plan(width,reach)],
    [6.25,plan(width,reach*.78)],[head-1.00,plan(width*.94,reach*.67)],
    [head,plan(width*.91,.06)]]);
}

function cornice(point,normal,width,nap,depth) {
  const section = (bottom,top) => [[-width/2,bottom],[width/2,bottom],[width/2,top],[-width/2,top]];
  return hull([...ringAt(point,normal,section(nap-.46,nap),-.16),
    ...ringAt(point,normal,section(nap-.10,nap-.025),depth)]);
}

// Het middenschip volgt de twee gemeten vlakken van de langskap.
const nave = roofed([[-14.376,-5.665],[10.78,-5.64],[11.27,-5.63],[11.27,5.60],
  [-10.346,5.637],[-10.37,4.259],[-14.82,4.469],[-14.78,1.77],[-15.17,1.87],
  [-15.19,-2.24],[-14.69,-2.28],[-14.855,-4.78],[-14.37,-4.77]],
  [[-.004,.985,18.425],[-.003,-.986,18.362]]);
const rearGable = roofed(rect(10.98,-5.60,11.38,5.57),
  [[-.001,1.005,18.98],[-.002,-1.01,18.83]]);
const lowerNorth = roofed([[10.74,3.54],[15.545,3.58],[15.546,6.119],[11.19,6.153],[10.72,5.96]],
  [[.973,.010,-3.536],[-1.074,.111,23.451]]);
const lowerSouth = roofed([[10.65,-5.57],[10.69,-6.391],[15.18,-6.390],[15.574,-6.126],
  [15.57,-3.41],[10.64,-3.48]], [[1.004,.020,-3.793],[-1.006,-.071,22.688]]);
const apseOutline = [[10.97,-4.08],[15.50,-4.08],[15.83,-3.18],[17.504,-1.18],
  [17.596,1.08],[15.74,3.24],[15.536,4.10],[10.97,4.14]];
const apse = roofed(apseOutline, [[-.073,.974,17.073],[-.088,-.935,17.145],
  [-.995,-.436,30.551],[-.999,.663,30.98],[-1.33,.012,37.83]]);

// Het dakluik aan de koorsluiting heeft een kleine opstaande topgevel.
const apseDormer = roofed(rect(14.20,-.61,15.95,.49),[[0,1.92,16.28],[0,-1.92,16.11],
  [-.36,0,21.21]],z(13.45));
const rooflight = roofed(rect(-11.15,2.65,-9.83,4.08),[[-.003,-.986,18.445]],z(13.61));

// De neogotische straatgevel met middenrisaliet en onafhankelijk opgemeten top.
const frontOutline = [[-4.815,base+groundNap],[4.49,base+groundNap],[4.49,13.50],
  [1.73,16.44],[1.73,17.04],[2.04,17.44],[.60,19.12],[.57,19.48],
  [-.55,19.48],[-.62,19.12],[-2.08,17.49],[-1.73,17.03],[-1.73,16.44],[-4.815,13.49]];
const frontGable = prism(frontOutline.map(([y,nap]) => [y,z(nap)]),0,.72)
  .rotate([90,0,0]).rotate([0,0,90]).translate([-14.879,0,0]);
const risalitOutline = [[-2.23,base+groundNap],[1.88,base+groundNap],[1.88,16.96],
  [2.03,17.46],[.60,19.14],[.56,19.75],[-.56,19.75],[-.60,19.15],[-2.07,17.47],[-1.96,16.94]];
const risalit = prism(risalitOutline.map(([y,nap]) => [y,z(nap)]),0,.58)
  .rotate([90,0,0]).rotate([0,0,90]).translate([-15.201,0,0]);
const gableCap = loft([[19.46,rect(-15.155,-.54,-14.49,.54)],
  [19.78,rect(-15.238,-.645,-14.411,.645)],
  [20.00,rect(-15.239,-.647,-14.406,.647)],
  [20.96,[[-14.87,.095]]]]);

const masonry = [];
for (const y of [-4.47,-1.83,1.64,4.15]) {
  const x = Math.abs(y) < 2.10 ? -15.195 : -14.858;
  const cap = Math.abs(y) < 2.10 ? 13.95 : 13.43;
  masonry.push(buttress([x,y],[-1,0],.92,.17,cap));
}
for (const [x,w] of [[-10.08,.72],[-5.91,.73],[-1.70,.69],[2.50,.72],[6.71,.76],[10.81,.94]]) {
  masonry.push(buttress([x,5.603],[0,1],w,.385,12.81));
}
masonry.push(buttress([6.73,-5.64],[0,-1],.79,.49,12.25),
  buttress([10.88,-5.63],[0,-1],.93,.36,12.37));
for (const [x,y,nx,ny,w,d,top] of [
  [15.59,-3.76,1,0,.91,.46,10.69],[15.54,3.56,1,0,.91,.47,10.66],
  [17.46,-1.16,.83,-.55,.91,.50,11.87],[17.49,1.10,.83,.55,.91,.53,11.91],
  [15.37,-6.13,.71,-.71,.91,.63,8.48],
]) masonry.push(buttress([x,y],[nx,ny],w,d,top - .025));
for (const [x,y,nx,ny,w] of [[17.557,-.03,1,0,2.18],[16.61,-2.14,.783,-.622,2.68],
  [16.58,2.16,.753,.658,2.68]]) {
  masonry.push(cornice([x,y],[nx,ny],w,12.47,.113));
}
for (const [xA,xB,half,high] of [[17.40,18.52,.98,3.03],[17.41,18.23,.94,3.22],[17.42,17.96,.89,3.40]]) {
  masonry.push(prism(rect(xA,-half,xB,half),base,z(high)));
}
for (const [xA,half,high] of [[-15.67,1.44,2.99],[-15.49,1.41,3.19],[-15.31,1.38,3.37]]) {
  masonry.push(prism(rect(xA,-half,-15.08,half),base,z(high)));
}

const cuts = [
  opening([-15.197,-.04],[-1,0],2.08,3.46,7.53,1.06,.45),
  opening([-15.197,-.04],[-1,0],2.40,9.42,15.68,1.44,.43),
  opening([-14.874,-3.05],[-1,0],1.43,8.37,13.49,.92,.35),
  opening([-14.873,2.92],[-1,0],1.40,8.35,13.45,.92,.35),
  opening([15.947,-.06],[1,0],.89,14.75,15.76,.10,.24),
  opening([15.552,-4.91],[1,0],1.03,4.73,8.03,.66,.29),
  opening([15.543,4.93],[1,0],1.09,4.72,8.03,.66,.29),
  opening([13.29,-6.393],[0,-1],1.10,4.72,8.00,.64,.27),
  opening([13.27,6.126],[0,1],1.10,4.72,8.00,.64,.27),
];
for (const x of [-7.98,-3.77,.41,4.62,8.95]) {
  cuts.push(opening([x,5.627],[0,1],1.76,6.11,11.28,1.16,.37));
}
for (const x of [-8.05,-3.85,.30,4.45,8.68]) {
  cuts.push(opening([x,-5.651],[0,-1],1.72,6.06,11.24,1.14,.37));
}
for (const [x,y,nx,ny,w] of [[17.550,-.04,1,0,1.49],[16.66,-2.203,.783,-.622,1.56],
  [16.66,2.171,.753,.658,1.56]]) {
  cuts.push(opening([x,y],[nx,ny],w,7.52,11.78,1.05,.34));
  cuts.push(opening([x,y],[nx,ny],w+.03,3.28,6.36,.017,.34));
}
// Een rond medaillon hoog in de gevel is ondiep opgenomen als een blinde nis.
cuts.push(hull([...ringAt([-15.199,-.035],[-1,0],circle([0,16.81],.54,16),.18),
  ...ringAt([-15.199,-.035],[-1,0],circle([0,16.62],.30,16),-.095)]));

const church = union([nave,rearGable,lowerNorth,lowerSouth,apse,apseDormer,rooflight,frontGable,risalit,
  gableCap,...masonry]).subtract(union(cuts)).simplify(.00006);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Jacobuskerk (Utrecht, Bemuurde Weerd)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-6],[-17,-2],[-17,2],[-17,6],[-12.5,6.4],[-8,6.9],[-4,7],[0,7],[4,7],
    [8,7.2],[11,7.3],[15,8.0],[18,6.5],[19.9,3.1],[20.7,-.5],[19,-4.7],[15.7,-8.0],
    [10,-7.2],[6,-7.1],[1,-7],[-4,-7.0],[-9,-7.0],[-13,-7.0]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000076398'],
  description:'Voormalige oud-katholieke zaalkerk aan de Bemuurde Weerd met neogotische tuitgevel, steil zadeldak en veelhoekige koorsluiting.',
  realWorld:{address:'Bemuurde Weerd Oostzijde 56, Utrecht',builtYear:1870,architect:'Gerardus Gerritsen',
    monumentStatus:'Gemeentelijk monument',originalTowerDemolished:1889,groundNapM:groundNap,
    gableTopNapM:20.96,highestAHN5NapM:21.202},
  sources:['https://repertorium.library.uu.nl/collectie/sint-jacobusparochie-buiten-de-weerd/',
    'https://www.herbestemming.nl/projecten/woonkerk-utrecht',
    'https://www.zecc.nl/en/ZECC/project/23/Residence-Church-XL',
    'https://nl.wikipedia.org/wiki/Jacobuskerk_(Utrecht,_Bemuurde_Weerd)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000076398',
    'https://www.ahn.nl/ahn-viewer'],
}});
