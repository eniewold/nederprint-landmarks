import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-jan-de-doperkerk-wateringen';
const angle=-66.82*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=.16;
const base=-.77;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(30)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}
function octagon(x,y,r,phase=Math.PI/8) {
 return Array.from({length:8},(_,i)=>[x+r*Math.cos(i*Math.PI/4+phase),y+r*Math.sin(i*Math.PI/4+phase)]);
}

const navePlanes=[[.001,1.176,16.903],[.003,-1.164,23.894]];
const nave=roofed([[1.15,-9.91],[25.28,-9.91],[25.21,12.85],[1.41,12.84]],navePlanes);
const choir=roofed([[-11.26,-9.81],[-19.94,-2.58],[-23.08,-1.20],[-24.92,1.87],[-24.92,4.35],
 [-23.16,7.36],[-23.12,8.31],[-19.20,8.3],[-15.04,12.95],[-9.44,12.88],[-9.04,-9.81]],
 [[.001,1.176,16.903],[.004,-1.161,23.933],[.939,.714,36.356],[.907,-.805,40.416],[1.063,-.026,40.588]]);
const southTransept=roofed([[-9.67,-10.51],[-6.58,-13.93],[-2.13,-13.56],[1.35,-10.34],
 [2.77,-9.37],[2.67,3.98],[-10.15,3.85]],
 [[-1.142,.007,15.618],[1.170,-.006,25.303],[.734,.828,29.933],[-.789,.78,23.259],[-.121,1.053,28.01]]);
const northTransept=roofed([[-9.97,2.38],[2.53,2.53],[1.64,16.87],[-2.30,20.18],[-6.46,20.19],[-10.15,16.75]],
 [[-1.166,.002,15.617],[1.159,-.008,25.371],[.029,-1.091,35.573],[.748,-.749,33.743],[-.805,-.689,26.401]]);
const southEaves=roofed([[6.04,-12.52],[9.12,-12.53],[9.11,-11.62],[27.06,-11.78],[27.07,-9.96],
 [21.14,-9.94],[21.21,-8.70],[5.99,-8.68]],
 [[-.001,-1.394,-4.258],[.001,1.176,17.38]]);
const southPorch=roofed(rect(-20.98,-14.48,-14.63,-6.10),[[.929,-.013,25.586],[-.946,-.029,-7.976]]);
const northUtility=roofed([[-23.16,7.3],[-15.04,7.3],[-14.14,16.72],[-14.89,18.62],[-19.23,18.63],[-19.23,17.36],[-23.15,17.35]],
 [[.015,-.021,3.646]]);
const northChapels=roofed(rect(-15.06,10.14,-9.20,16.75),[[.035,-1.114,28.041],[1.2,.036,26.441],[.02,0,12.64]]);
const southChapels=roofed(rect(-14.63,-10.62,-9.07,-4.01),[[1.14,-.004,25.971],[.059,1.155,22.027],[.025,0,12.71]]);
const northEntry=roofed([[1.05,10.03],[6.88,10.31],[6.34,17.45],[1.33,17.10]],
 [[-1.206,.008,17.103],[-.042,-1.140,28.273],[-.025,.016,12.36]]);
const southEntry=roofed([[1.41,-14.01],[5.87,-14.02],[6.36,-10.21],[6.19,-4.78],[1.39,-4.75]],
 [[-1.206,.009,17.103],[-.033,1.127,21.167],[-.03,-.01,12.5]]);
const vestry=roofed(rect(6.11,12.51,24.95,13.70),[[-.01,-.161,5.787]]);

const towerFoot=rect(20.76,-.77,28.15,6.74);
const towerTop=rect(21.22,-.37,27.92,6.34);
const tower=tapered(towerFoot,towerTop,groundNAP+base,31.72);
const cornice=tapered(rect(21.24,-.32,27.88,6.29),rect(21.08,-.49,28.03,6.47),30.81,31.78);
const towerPorch=roofed([[21.17,5.16],[28.16,5.13],[28.16,6.81],[26.85,6.91],[26.88,8.97],[21.12,8.70]],
 [[-.028,-1.942,34.196],[1.481,-.141,-15.003],[-1.596,-.184,61.485]]);
const towerStair=roofed([[21.32,-5.93],[24.59,-5.94],[24.62,-2.20],[26.96,-2.53],[27.04,.04],[21.27,.02]],
 [[-.033,1.127,21.166],[1.44,.015,-10.85],[-1.54,.013,56.2]]);
const faceGables=[
 roofed(rect(21.06,.54,21.90,5.49),[[0,1.62,31.41],[0,-1.62,41.19]]),
 roofed(rect(27.29,.48,28.00,5.47),[[0,1.62,31.36],[0,-1.62,41.15]]),
 roofed(rect(22.13,-.45,27.11,.41),[[1.62,0,-3.69],[-1.62,0,75.99]]),
 roofed(rect(22.09,5.67,27.14,6.40),[[1.62,0,-3.72],[-1.62,0,75.99]]),
];
const mainSpire=hull([
 ...ring3(octagon(24.61,3.02,3.18),relative(31.56)),
 ...ring3(octagon(24.61,3.02,2.35),relative(37.24)),
 ...ring3(octagon(24.61,3.02,1.38),relative(44.22)),
 ...ring3(octagon(24.61,3.02,.60),relative(52.73)),
 [24.61,3.02,relative(58.1)],
]);
const pinnacles=[];
for(const [x,y,z] of [[21.99,.36,39.02],[27.12,.36,39.16],[21.99,5.70,39.05],[27.12,5.70,39.21]]){
 const ring=octagon(x,y,.76);
 pinnacles.push(hull([...ring3(octagon(x,y,.61),relative(26.05)),...ring3(ring,relative(29.10)),
  ...ring3(ring,relative(33.58)),[x,y,relative(z)]]));
}
const riderCenter=[-4.06,3.03];
const riderFoot=tapered(octagon(...riderCenter,1.14),octagon(...riderCenter,.91),18.99,23.85);
const riderLantern=prism(octagon(...riderCenter,.92),relative(23.48),relative(25.40));
const riderSpire=hull([...ring3(octagon(...riderCenter,.87),relative(25.15)),[...riderCenter,relative(33.28)]]);

const piers=[];
for(const [x,y,dx,dy,z] of [
 [20.7,12.85,0,.60,8.6],[15.65,12.85,0,.57,8.6],[11.68,12.84,0,.62,8.9],[6.52,12.85,0,.62,8.5],
 [18.0,-11.68,0,-.52,8.6],[12.89,-11.63,0,-.51,8.9],[7.78,-12.52,0,-.55,8.3],
 [-6.51,-13.71,-.25,-.68,12.2],[-2.17,-13.67,.24,-.66,12.0],
 [-6.46,20.11,-.25,.57,12.4],[-2.30,20.13,.23,.62,12.3],
 [-24.87,4.32,-.50,.24,12.0],[-24.86,1.88,-.53,-.19,12.0],
 [-23.14,7.26,-.37,.37,11.9],[-23.12,-1.16,-.37,-.43,11.9]]){
 piers.push(tapered(rect(x+dx-.44,y+dy-.42,x+dx+.44,y+dy+.42),
  rect(x-.40,y-.37,x+.40,y+.37),groundNAP+base,z));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}



const cuts=[];
for(const x of [18.08,13.59,9.23]) {
 cuts.push(pointed(x,12.84,1,0,0,-1,2.13,3.28,8.40,.73));
 cuts.push(pointed(x,-9.91,1,0,0,1,2.16,3.15,8.59,.70));
}
cuts.push(pointed(-4.42,-13.72,1,-.05,-.05,1,2.94,3.86,13.02,.85));
cuts.push(pointed(-4.37,20.18,1,0,0,-1,3.14,3.72,13.25,.87));
cuts.push(pointed(-24.91,3.10,0,1,1,0,1.99,4.09,12.53,.81));
cuts.push(pointed(28.08,3.00,0,1,-1,0,2.42,.25,6.18,1.07));
cuts.push(pointed(28.02,3.00,0,1,-1,0,2.62,8.04,17.73,.91));
for(const [x,y,tx,ty,ix,iy] of [[21.15,2.96,0,1,1,0],[27.98,2.96,0,1,-1,0],
 [24.61,-.45,1,0,0,1],[24.61,6.43,1,0,0,-1]]) {
 for(const gap of [-.85,.85]) cuts.push(pointed(x+tx*gap,y+ty*gap,tx,ty,ix,iy,1.05,21.57,29.65,.91));
}

const detailed=union([nave,choir,southTransept,northTransept,southEaves,southPorch,northUtility,northChapels,
 southChapels,northEntry,southEntry,vestry,tower,cornice,towerPorch,towerStair,...faceGables,mainSpire,
 ...pinnacles,riderFoot,riderLantern,riderSpire,...piers]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Sint Jan de Doperkerk (Wateringen)',origin:[79080,449240],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[18,15.9],[15,15.8],[11.5,15.8],[8.65,15.9],[-4.5,22.5],[-10.5,18.6],[24.1,15.8]],
 replacesBuildings:['NL.IMBAG.Pand.1783100000015894'],
 description:'Neogotische driebeukige kruiskerk met vier hoektorentjes, frontalen, naaldspits, veelhoekige dwarsarmen en een slanke dakruiter.',
 realWorld:{address:'Herenstraat 162, Wateringen',monument:38406,construction:'1900–1901, A.A.J. Margry en J.M. Snickers',
 groundNapM:groundNAP,ahnTopNapM:57.103,bagFootprintM2:1383.65},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/38406','https://www.monumentaalwestland.nl/monumenten/sint-jan-de-doperkerk/',
 'https://commons.wikimedia.org/wiki/Category:Sint-Jan_de_Doperkerk_(Wateringen)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000015894','https://www.ahn.nl/ahn-viewer'],
}});
