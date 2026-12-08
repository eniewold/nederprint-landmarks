import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'groene-of-willibrordkerk-oegstgeest';
const origin = [92137, 467700];
const angle = 9.455 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.30;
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

// De steile kappen van het schip en het recht gesloten koor hebben verschillende hellingen.
const nave = fromPlanes([[-12.247,-4.593],[1.672,-4.588],[1.656,4.501],[-12.247,4.521]],[
  [.004,1.644,17.978],[.002,-1.757,16.267],
]);
const choir = fromPlanes([[1.043,-4.252],[17.417,-4.217],[17.418,4.095],[1.102,4.099]],[
  [.012,1.756,18.024],[.007,-1.841,16.402],
]);

const northArm = fromPlanes([[-1.829,-.659],[5.642,-.647],[5.640,9.801],[-1.818,9.601]],[
  [2.023,.022,13.418],[-1.921,.009,20.738],
]);
const southArm = fromPlanes([[-1.760,-9.997],[5.858,-9.998],[5.852,.363],[-1.756,.338]],[
  [1.971,-.009,13.506],[-1.921,-.011,20.819],
]);

// Het westportaal staat op de plaats van de oude toren. Tegen het zuiddwarspand staat een lage sacristie.
const porch = fromPlanes([[-16.875,-2.163],[-12.173,-2.120],[-12.174,.920],[-16.889,.859]],[
  [.012,1.40,9.519],[.076,-1.408,8.930],[1.674,.001,34.706],
]);
const sacristy = fromPlanes([[5.696,-8.920],[10.021,-8.909],[10.022,-4.053],[5.696,-4.024]],[
  [1.409,.015,-1.694],[-1.207,-.034,17.985],
]);

function buttress([x,y],[nx,ny],width,reach,top) {
  const shape = (w,d) => [[-w/2,-.44],[w/2,-.44],[w/2,d],[-w/2,d]]
    .map(([along,offset]) => [x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,shape(width,reach)],[top-1.42,shape(width,reach)],
    [top-.83,shape(width*.92,reach*.74)],[top,shape(width*.79,.008)],
  ]);
}
const piers = [
  ...[-12.038,-8.862,-5.280,-2.066].map(x=>buttress([x,-4.59],[0,-1],.93,.48,8.98)),
  ...[-12.009,-8.843,-5.369,-2.125].map(x=>buttress([x,4.52],[0,1],.94,.45,8.62)),
  ...[5.931,9.871,13.447,17.18].map(x=>buttress([x,4.095],[0,1],.92,.49,9.06)),
  ...[10.366,13.511,17.191].map(x=>buttress([x,-4.228],[0,-1],.94,.62,9.22)),
  buttress([-1.716,-9.558],[-1,0],.98,.49,10.07),
  buttress([-1.485,-9.976],[0,-1],.97,.45,10.05),
  buttress([5.663,-9.973],[0,-1],.97,.46,10.10),
  buttress([5.812,-9.589],[1,0],.97,.47,10.07),
  buttress([-1.803,9.235],[-1,0],.97,.46,10.08),
  buttress([-1.595,9.596],[0,1],.95,.42,10.06),
  buttress([5.402,9.781],[0,1],.96,.43,10.13),
  buttress([5.612,9.322],[1,0],.96,.45,10.18),
];
const gableCaps = [
  [-11.908,-.489,16.16,18.18], [17.075,-.508,16.23,18.51],
  [1.946,-9.652,16.22,18.34], [1.875,9.356,16.29,18.40],
].map(([x,y,from,to])=>loft([
  [from,rect(x-.280,y-.273,x+.277,y+.276)],
  [to-.15,rect(x-.277,y-.271,x+.274,y+.274)],
  [to,rect(x-.233,y-.216,x+.235,y+.220)],
]));

// Op de viering staat een vierkante klokkenstoel onder een ingesnoerde naaldspits.
const riderX = 1.868;
const riderY = -.539;
function square(r) {
  return rect(riderX-r,riderY-r,riderX+r,riderY+r);
}
function octagon(x,y,r) {
  const k = r*(Math.sqrt(2)-1);
  return [[-r,-k],[-k,-r],[k,-r],[r,-k],[r,k],[k,r],[-k,r],[-r,k]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const baseRider = loft([
  [14.57,square(.84)],[17.63,square(.83)],[17.93,square(.86)],
  [19.55,square(.84)],[19.85,square(1.09)],[20.01,square(1.08)],
]);
const apexNap = 27.42;
const spire = loft([
  [19.94,square(1.04)],[20.61,octagon(riderX,riderY,.66)],
  [21.93,octagon(riderX-.018,riderY+.009,.44)],
  [25.32,octagon(riderX-.048,riderY+.001,.194)],
  [26.65,octagon(riderX-.071,riderY-.012,.079)],
  [apexNap,[[1.776,-.566]]],
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=false) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.70*r,shoulder+.61*rise],[.33*r,shoulder+.90*rise],
    [0,shoulder+rise],[-.33*r,shoulder+.90*rise],[-.70*r,shoulder+.61*rise],[-r,shoulder]] :
    Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/8;
      return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
    });
  const outline=[[-r,sill],[r,sill],...curve];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.56 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.54)]);
}
function disc(point,normal,radius,level,depth) {
  const outline=shift=>Array.from({length:18},(_,i)=>{
    const a=i*Math.PI/9;
    return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
  });
  return hull([...relief(point,normal,outline(0),-depth),...relief(point,normal,outline(depth+.48),.43)]);
}
const cuts = [
  arch([-16.875,-.636],[-1,0],1.46,3.54,5.55,.46,.39),
  disc([-12.246,-.352],[-1,0],.49,10.43,.30),
  arch([17.417,-.428],[1,0],2.42,7.37,12.05,1.04,.60),
  arch([1.855,9.700],[0,1],2.80,6.14,12.05,1.42,.63,true),
  arch([1.953,-9.997],[0,-1],2.85,6.09,12.20,1.39,.62,true),
  arch([7.699,-8.914],[0,-1],1.20,4.93,6.47,.60,.39),
  arch([10.020,-6.995],[1,0],1.03,3.45,5.71,.14,.35),
  arch([12.045,-4.220],[0,-1],1.58,5.95,8.10,.77,.50),
  arch([15.261,-4.219],[0,-1],1.62,5.96,8.13,.77,.49),
];
for (const x of [-10.49,-7.07,-3.60]) {
  cuts.push(arch([x,-4.59],[0,-1],1.50,5.88,8.09,.73,.47));
  cuts.push(arch([x,4.52],[0,1],1.50,5.87,8.08,.72,.48));
}
for (const x of [7.78,11.57,15.25]) {
  cuts.push(arch([x,4.094],[0,1],1.56,5.94,8.11,.76,.53));
}
for (const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const target=[riderX+nx*.84,riderY+ny*.84];
  cuts.push(arch(target,[nx,ny],.80,18.10,19.00,.24,.31));
}

const church = union([nave,choir,northArm,southArm,porch,sacristy,...piers,...gableCaps,baseRider,spire])
  .subtract(union(cuts)).simplify(.00018);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Groene of Willibrordkerk (Oegstgeest)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-18.50,-3.48],[-18.56,-.92],[-18.54,1.68],[-15.72,2.52],[-13.73,3.96],
    [-12.95,6.08],[-10.08,6.34],[-7.38,6.43],[-4.45,6.32],[-3.64,8.38],[-3.46,10.73],
    [-.86,11.40],[1.76,11.51],[4.57,11.56],[7.38,10.48],[7.69,7.21],[9.94,5.95],
    [12.73,5.87],[15.52,5.89],[18.88,5.47],[19.24,2.84],[19.35,.11],[19.23,-2.67],
    [18.83,-5.64],[15.85,-6.18],[13.07,-6.29],[11.68,-8.88],[9.88,-10.65],[7.67,-10.73],
    [5.26,-11.72],[2.30,-11.81],[-.65,-11.80],[-3.58,-10.56],[-3.61,-7.90],
    [-5.62,-6.41],[-8.26,-6.44],[-11.26,-6.38],[-14.14,-5.01],[-16.87,-4.24]],
  replacesBuildings:['NL.IMBAG.Pand.0579100000002023'],
  description:'Eenbeukige kruiskerk met recht gesloten koor, twee dwarspanden, lage sacristie, westportaal en slanke vieringruiter.',
  realWorld:{address:'Haarlemmerstraatweg 6, Oegstgeest',builtYearBAG:1662,monumentNumber:31235,
    groundNapM:groundNap,bagFootprintM2:374.4,naveRidgeNapM:17.1,choirRidgeNapM:17.2,
    highestAHN5NapM:27.647,highestAHN4NapM:24.493,riderApexNapM:apexNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/31235',
    'https://www.pgoegstgeest.nl/wetenswaardig/de-groene-of-willibrordskerk/',
    'https://www.terugnaaroegstgeest.com/locaties/1230626979/groene-kerk',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Oegstgeest',
    'https://www.rd.nl/artikel/855104-herinrichting-willibrordkerk-oegstgeest',
    'https://www.oegstgeestercourant.nl/nieuws/activiteiten/105732/markuspassion-in-de-groene-kerk-op-zondag-29-maart',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000002023','https://www.ahn.nl/ahn-viewer'],
}});
