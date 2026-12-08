import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-bonifaciuskerk-alphen-aan-den-rijn';
const origin=[105197,460172];
const angle=1.72*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.22;
const base=-1.24;
const relative=nap=>nap-groundNap;
const roofPlanes=[[0,1.09,10.603],[-.002,-1.099,27.277]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(55)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}


function octagon(x,y,r,phase=Math.PI/8) {
  return Array.from({length:8},(_,i) => [x+r*Math.cos(phase+i*Math.PI/4),y+r*Math.sin(phase+i*Math.PI/4)]);
}
function spire(x,y,r,lo,hi) {
  return hull([...ring3(octagon(x,y,r),relative(lo)),[x,y,relative(hi)]]);
}

const nave=roofed(rect(-22.13,-2.14,25.79,17.21),roofPlanes);
const choir=roofed(rect(-22.37,-2.25,-8.01,17.12),[
  [0,1.094,10.5],[-.002,-1.099,27.277],
]);
const apseOutline=[[-22.12,2.77],[-24.70,3.54],[-26.65,5.75],[-26.70,9.42],[-24.83,11.50],[-22.12,12.42]];
const apse=roofed(apseOutline,[[.994,.647,35.358],[.845,-.82,43.311],
  [1.32,-.02,47.78],[0,1.10,10.62],[0,-1.10,27.41]]);
const crossSouth=roofed(rect(-12.31,-3.22,-2.45,7.61),[[1.057,-.027,26.552],[-1.047,-.002,11.408]]);
const crossNorth=roofed(rect(-12.43,7.56,-2.36,17.71),[[1.054,.012,26.298],[-1.057,.015,11.193]]);
const crossGables=[
  roofed(rect(-12.38,-3.42,-2.38,-2.92),[[1.057,0,26.90],[-1.047,0,11.60]]),
  roofed(rect(-12.48,17.12,-2.34,17.65),[[1.054,0,26.81],[-1.057,0,11.48]]),
];
const sideSouth=roofed([[16.83,-2.12],[23.58,-2.10],[24.3,1.14],[21.28,3.07],
  [16.78,2.96]],[[-.015,.941,15.673],[-.042,-.997,17.534]]);
const sideNorth=roofed([[16.56,12.18],[26.66,11.35],[26.83,16.12],[25.18,15.78],
  [24.89,17.19],[16.51,17.18]],[[-.016,1.011,1.745],[-.007,-.964,30.125]]);
const baptistery=roofed([[23.06,-3.67],[24.52,-5.24],[26.68,-5.27],[28.24,-3.82],
  [28.24,-1.69],[26.80,.05],[24.37,.03],[22.96,-1.55]],[
  [-.969,1.231,38.186],[1.245,1.318,-18.266],[-1.241,-.967,39.363],[1.348,-.831,-26.88],
]);
const westAddition=roofed([[-27.55,-7.16],[-22.01,-7.22],[-22.04,-10.93],[-13.29,-10.90],
  [-13.29,-2.18],[-22.27,3.64],[-27.49,6.20]],[[.015,.003,5.236]]);
const sacristyFlat=roofed(rect(-22.07,-10.89,-13.20,-2.31),[[-.001,-.002,7.96]]);
const sacristy=roofed(rect(-21.0,-19.05,-6.20,-9.41),[[.23,.009,16.759],[-.247,.008,10.382],
  [1.167,-.005,33.384],[-1.216,.011,1.673]]);
const southWing=roofed([[-21.08,-22.05],[-4.36,-22.04],[-4.35,-16.43],
  [-6.25,-16.29],[-6.23,-18.85],[-21.05,-18.82]],[
  [.003,1.627,44.454],[.019,-1.807,-20.777],
]);
const southWingLobby=prism([[-20.67,-22.06],[-20.61,-16.56],[-22.85,-16.58],
  [-24.17,-17.8],[-24.18,-20.58],[-22.84,-21.88]],base,relative(4.49));
const crossEntry=roofed(rect(-13.35,-9.39,-8.86,-2.80),[[1.123,-.167,23.952],
  [-1.238,-.056,-1.151],[-.018,-1.873,-2.662]]);
const northLow=roofed(rect(-21.79,17.40,-4.71,22.99),[[-.001,-.016,3.143]]);
const linkGable=roofed(rect(-10.25,17.08,-4.70,23.13),[[.602,-.009,9.135],[-.58,-.020,.929]]);
const vestryJoint=prism(rect(-13.33,-3.35,-12.15,-2.16),base,relative(4.10));
const crossLobby=roofed(rect(-6.87,-6.73,-2.50,-2.40),[[-.014,.018,3.687]]);

const towerX=25.26,towerY=7.49;
const towerBase=prism([[21.4,3.51],[28.49,3.53],[28.44,11.46],[21.37,11.46]],base,relative(24.68));
const towerTop=roofed(rect(21.54,3.81,28.30,11.23),[[1.194,.025,.78],[-.025,-.03,29.24]],relative(24.32));
const towerShoulder=taper(rect(22.21,4.55,28.17,10.42),octagon(towerX,towerY,3.21),26.7,29.19);
const bell=prism(octagon(towerX,towerY,3.20),relative(29.02),relative(33.25));
const bellCap=taper(octagon(towerX,towerY,3.18),octagon(towerX,towerY,3.33),32.80,33.26);
const mainSpire=hull([...ring3(octagon(towerX,towerY,3.29),relative(33.23)),
  ...ring3(octagon(towerX,towerY,2.01),relative(40.50)),[25.19,7.76,relative(53.08)]]);
const portal=roofed(rect(27.30,5.39,29.10,9.55),[[0,1.20,.53],[0,-1.20,18.42]]);
const towerPiers=[];
for(const y of [4.93,10.04]){
  towerPiers.push(taper(rect(28.08,y-.55,28.97,y+.55),rect(28.08,y-.41,28.67,y+.41),groundNap+base,23.75));
  towerPiers.push(hull([...ring3(rect(28.06,y-.38,28.61,y+.38),relative(22.6)),[28.42,y,relative(26.65)]]));
}
for(const [x,y,r,lo,hi] of [[25.34,2.24,1.57,16.86,23.63],[25.16,12.71,1.54,18.81,26.38]]){
  towerPiers.push(prism(octagon(x,y,r),base,relative(lo+.05)));
  towerPiers.push(spire(x,y,r-.06,lo,hi));
}

const riderX=-7.20,riderY=7.65;
const rider=prism(octagon(riderX,riderY,1.14),relative(16.32),relative(23.61));
const riderCap=taper(octagon(riderX,riderY,1.12),octagon(riderX,riderY,1.25),23.17,23.68);
const riderSpire=spire(riderX,riderY,1.20,23.56,29.40);
const buttresses=[];
for(const x of [2.22,7.18,12.10,17.03,21.95]) for (const [y,e] of [[-2.07,-1],[17.14,1]]) {
  buttresses.push(taper(rect(x-.37,y+(e<0?-1.02:-.25),x+.37,y+(e<0?.29:1.04)),
    rect(x-.31,y+(e<0?-.44:-.35),x+.31,y+(e<0?.37:.43)),groundNap+base,13.43));
}
const openings=[
  recess(29.10,7.45,0,1,-1,0,2.86,.42,5.39,.68),
  recess(28.49,7.45,0,1,-1,0,2.64,8.35,16.42,.59),
  recess(28.43,7.45,0,1,-1,0,1.75,18.36,23.60,.53),
  recess(-7.20,-3.42,1,0,0,1,2.86,9.22,16.77,.57),
  recess(-7.18,17.65,1,0,0,-1,2.99,8.42,16.84,.58),
  recess(-26.65,7.60,0,1,1,0,1.45,5.89,13.59,.48),
];
for (const x of [-18.06,-15.08,-.14,4.69,9.64,14.57,19.40]) for(const [y,side] of [[-2.11,1],[17.22,-1]]) {
  if(y<0 && x < -13) continue;
  openings.push(recess(x,y,1,0,0,side,1.75,3.88,11.29,.43));
}
for(let i=0;i<8;i++){
  const phi=i*Math.PI/4,nx=Math.cos(phi),ny=Math.sin(phi),r=3.20*Math.cos(Math.PI/8);
  openings.push(recess(towerX+r*nx,towerY+r*ny,-ny,nx,-nx,-ny,1.36,29.76,32.36,.53));
}
const dormers=[];
for(const [x,y,e] of [[-17.5,2.69,-1],[-13.2,14.2,1],[-1.3,1.42,-1],[3.75,13.76,1],
  [7.82,1.21,-1],[12.68,13.8,1],[17.06,1.42,-1]]){
  const z=roofPlanes[e<0?0:1][1]*y+roofPlanes[e<0?0:1][2];
  dormers.push(hull([...ring3(rect(x-.57,y-.74,x+.57,y+.73),relative(z-1.42)),
    [x,y+e*.52,relative(z+1.00)],[x,y-e*.67,relative(z+1.68)]]));
}
const structure=union([nave,choir,apse,crossSouth,crossNorth,...crossGables,sideSouth,sideNorth,
  baptistery,westAddition,sacristyFlat,sacristy,southWing,southWingLobby,crossEntry,northLow,linkGable,
  vestryJoint,crossLobby,towerBase,towerTop,towerShoulder,bell,bellCap,mainSpire,portal,
  rider,riderCap,riderSpire,...towerPiers,...buttresses,...dormers]);
const church=new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Bonifaciuskerk (Alphen aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[30,4],[30,7],[30,10],[30,13],[27,-6],[23,-5]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000012108'],
  description:'Neogotische kruiskerk met doorlopende kap, hoge oosttoren, twee traptorens, dakruiter en vijfzijdige koorafsluiting.',
  realWorld:{address:'Paradijslaan 7, Alphen aan den Rijn',construction:'1885–1886, Evert Margry',monument:516114,bagFootprintM2:1490.69,groundNapM:groundNap,nokNapM:18.91,ahn5SpireNapM:52.82},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/516114',
    'https://www.bonifaciusalphen.nl/kerkgebouw/historie/',
    'https://www.alphens.nl/nieuws/alphen-vanuit-de-lucht-de-sint-bonifaciuskerk-in-het-alphense-centrum.amp',
    'https://commons.wikimedia.org/wiki/File:St._Bonifatiuskerk,_Alphen_aan_den_Rijn.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000012108','https://www.ahn.nl/ahn-viewer'],
}});
