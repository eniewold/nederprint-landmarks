import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='pkn-ned-hervormd-zwammerdam';
const angle=.63*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=.43;
const base=-.70;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(29)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const mainRoof=[[.024,1.315,14.379],[-.04,-1.360,15.56]];
const nave=roofed([[-16.41,-4.58],[11.52,-4.92],[11.49,4.92],[-15.82,5.72]],mainRoof);
const choir=roofed([[9.95,-4.93],[11.02,-4.99],[13.36,-4.31],[15.65,-1.60],[15.68,1.47],
 [14.41,3.43],[11.74,4.79],[9.95,4.98]],
 [...mainRoof,[-1.101,-.973,27.326],[-1.113,.755,27.05],[-1.3,.133,29.065]]);
const southPlanes=[[-2.05,.091,18.18],[2.322,-.26,8.513]];
const southArm=roofed([[-1.16,-7.72],[4.4,-7.89],[4.47,-1.0],[-1.02,-1.03]],southPlanes);
const gableSouth=roofed([[-1.18,-7.75],[4.44,-7.93],[4.44,-7.39],[-1.18,-7.22]],
 southPlanes.map(([a,b,c])=>[a,b,c+.36]));
const northPlanes=[[2.175,-.085,8.606],[-2.223,.241,18.592]];
const northArm=roofed([[-.30,1.88],[5.29,1.83],[5.35,8.12],[-.19,8.20]],northPlanes);
const gableNorth=roofed([[-.20,7.77],[5.36,7.68],[5.36,8.16],[-.20,8.21]],
 northPlanes.map(([a,b,c])=>[a,b,c+.26]));
const southAnnex=roofed([[4.19,-7.88],[7.79,-8.02],[8.09,-4.97],[4.25,-4.22]],
 [[.005,1.412,14.122],[-.008,.004,8.815]]);
const northAnnex=roofed([[-4.86,5.12],[.19,5.12],[.20,8.21],[-3.57,8.25],[-3.99,5.52]],
 [[-1.089,.007,3.201],[1.10,-.107,7.995],[-.03,-1.435,15.115]]);

const towerFoot=rect(-16.43,-1.89,-11.03,3.03);
const towerTop=rect(-16.21,-1.75,-11.20,2.96);
const tower=tapered(towerFoot,towerTop,groundNAP+base,20.76);
const cornice=tapered(rect(-16.20,-1.70,-11.22,2.91),rect(-16.32,-1.84,-11.10,3.07),20.03,20.79);
function ring(x,y,r,k) {
 return Array.from({length:8},(_,i)=>[x+r*Math.cos((i+.5)*Math.PI/4),y+k*r*Math.sin((i+.5)*Math.PI/4)]);
}
const flaredSpire=tapered(ring(-13.72,.59,2.74,.94),ring(-13.71,.62,1.64,.96),20.69,23.02);
const upperSpire=hull([...ring3(ring(-13.71,.62,1.63,.96),relative(22.84)),[-13.73,.63,relative(35.23)]]);

const piers=[];
for(const [x,y,dx,dy,z] of [[-15.98,-4.57,0,-.52,6.99],[-11.63,-4.59,0,-.52,6.97],
 [-7.98,-4.60,0,-.51,7.00],[-4.28,-4.64,0,-.48,7.03],
 [-15.44,5.71,0,.54,6.66],[-11.10,5.64,0,.56,6.79],[-7.39,5.54,0,.54,6.87],
 [8.52,5.00,0,.52,6.96],[11.42,4.86,.13,.47,7.02],[14.43,3.42,.36,.33,7.06],
 [15.62,1.43,.47,.12,7.09],[15.64,-1.61,.44,-.16,7.10],[13.35,-4.30,.30,-.32,7.07],
 [10.69,-4.93,0,-.55,7.06]]){
 piers.push(tapered(rect(x+dx-.36,y+dy-.38,x+dx+.36,y+dy+.38),
  rect(x-.35,y-.32,x+.35,y+.32),groundNAP+base,z));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}



const cuts=[];
for(const [x,y,s] of [[-13.71,-4.62,1],[-9.82,-4.62,1],[-6.33,-4.66,1],[-2.65,-4.71,1],
 [9.18,-4.90,1],[-13.38,5.65,-1],[-9.29,5.54,-1],[7.17,5.0,-1],[9.62,4.94,-1]]){
 cuts.push(pointed(x,y,1,0,0,s,1.28,1.29,6.47,.60));
}
for(const [x,y,tx,ty,ix,iy] of [[12.22,-4.61,.955,.30,-.30,.955],[14.46,-3.02,.64,.77,-.77,.64],
 [15.66,-.08,0,1,-1,0],[15.01,2.45,-.53,.85,-.85,-.53],[13.09,4.07,-.89,.45,-.45,-.89]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.28,1.64,6.99,.65));
}
cuts.push(pointed(1.48,-7.79,1,-.03,-.03,1,2.19,1.88,10.43,.76));
cuts.push(pointed(2.62,8.16,1,-.015,-.015,-1,2.11,2.28,10.12,.73));
cuts.push(pointed(-16.34,-3.27,0,1,1,0,1.13,.53,3.53,.67));
for(const [x,y,tx,ty,ix,iy] of [[-16.24,.60,0,1,1,0],[-11.17,.60,0,1,-1,0],
 [-13.72,-1.77,1,0,0,1],[-13.72,2.98,1,0,0,-1]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.07,15.71,19.65,.79));
}

const detailed=union([nave,choir,southArm,northArm,gableSouth,gableNorth,southAnnex,northAnnex,tower,cornice,
 flaredSpire,upperSpire,...piers]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Dorpskerk (Zwammerdam)',origin:[109817,457664],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-14.64,-7.16],[-12.02,-7.13],[-9.52,-7.14],[-7.77,-7.1],[-5.65,-7.01],[-3.79,-7.09],[4.15,-9.88]],
 replacesBuildings:['NL.IMBAG.Pand.0484100000000625'],
 description:'Laatgotische hervormde Dorpskerk met ingebouwde westtoren, ingesnoerde spits, korte dwarspanden en vijfzijdig koor.',
 realWorld:{address:'Kerkplein 7, Zwammerdam',monument:7523,towerMonument:7524,construction:'middeleeuws, hersteld na 1672',
 groundNapM:groundNAP,ahnTopNapM:35.043,bagFootprintM2:370.41},
 sources:['https://www.monumenten.nl/monument/7523','https://www.monumenten.nl/monument/7524',
 'https://www.openmonumentendag.nl/monument/nh-kerk-7/',
 'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Zwammerdam)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000000625','https://www.ahn.nl/ahn-viewer'],
}});
