import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-ter-aar';
const groundNAP=-.51;
const base=-.67;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(30)));
}

const churchFoot=[[-5.65,-3.91],[-1.98,-7.68],[12.90,-7.78],[16.66,-4.21],
 [16.68,.85],[13.03,4.44],[-1.87,4.56],[-5.41,1.17]];
const churchRoof=[[-.011,-1.159,12.501],[.013,1.170,15.902],
 [.987,.876,15.872],[.984,-.923,13.371],[1.377,.006,14.822],
 [-.998,.899,27.136],[-1.0,-.904,24.391],[-1.405,.026,30.474]];
const nave=roofed(churchFoot,churchRoof);
const backRoom=roofed([[-16.83,2.69],[-9.38,-2.22],[-6.28,2.43],[-13.69,7.41]],
 [[.670,.998,11.883],[-.670,-1.010,1.830],[-1.404,.944,-8.122],[1.549,-1.045,32.567]]);
const link=roofed([[-9.23,-1.89],[-5.61,-4.01],[-4.31,-2.81],[-4.36,1.60],[-6.58,2.33],[-9.13,3.52]],
 [[.013,.004,2.489]]);
const chimney=prism(rect(-12.97,2.02,-11.98,3.00),relative(4.98),relative(7.23));

const tx=5.53,ty=-1.52;
const ring=(r,k=1)=>Array.from({length:6},(_,i)=>{
 const a=(i+.5)*Math.PI/3;
 return [tx+r*Math.cos(a),ty+k*r*Math.sin(a)];
});
const riderFoot=prism(ring(1.34,.92),relative(12.25),relative(15.97));
const rider=prism(ring(.95),relative(15.89),relative(17.72));
const eave=hull([...ring3(ring(.92),relative(17.40)),...ring3(ring(1.13),relative(17.72))]);
const spire=hull([...ring3(ring(1.05),relative(17.67)),...ring3(ring(.49),relative(19.32)),
 [5.59,-1.50,relative(23.86)]]);

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


const cuts=[];
for(const [x,y,t,side] of [[.35,-7.70,0,1],[4.49,-7.72,0,1],[8.65,-7.75,0,1],[11.03,-7.77,0,1],
 [.68,4.49,0,-1],[4.45,4.51,0,-1],[8.09,4.47,0,-1],[11.54,4.44,0,-1]]){
 cuts.push(pointed(x,y,1,t,0,side,1.65,2.22,6.53,.61));
}
for(const [x,y,u,v,ix,iy] of [[14.80,-6.02,.72,.69,-.69,.72],[14.87,2.67,.71,-.70,-.70,-.71],
 [-3.76,-5.80,.71,-.70,.70,.71],[-3.73,2.75,.72,.69,.69,-.72]]){
 cuts.push(pointed(x,y,u,v,ix,iy,1.50,2.29,6.40,.63));
}
cuts.push(pointed(16.68,-1.83,0,1,-1,0,1.69,.32,4.60,.70));
for(const [x,y,tx,ty,ix,iy] of [[-13.77,.67,.835,-.55,.55,.835],[-11.46,6.0,.835,-.55,-.55,-.835]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,.97,.68,2.61,.53));
}
for(let i=0;i<6;i++) {
 const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a);
 cuts.push(pointed(tx+.83*c,ty+.83*s,-s,c,-c,-s,.52,16.22,17.46,.32));
}
const detailed=union([nave,backRoom,link,chimney,riderFoot,rider,eave,spire]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Hervormde Kerk (Ter Aar)',origin:[107944,464982],xAxis:[1,0],groundOffsetMetres:0,
 groundSamplePoints:[[-2.90,-8.54],[-1.71,-8.89],[.49,-9.07],[2.67,-9.12],[4.83,-9.04],[7.02,-9.16],[9.10,-9.21],[11.64,-9.22]],
 replacesBuildings:['NL.IMBAG.Pand.0569100000007804'],
 description:'Rijksmonument het Suikerpotje, eenbeukige kerk met driezijdige sluitingen, zeskantige dakruiter en verbonden lage consistorie.',
 realWorld:{address:'Aardamseweg 3, Ter Aar',monument:6877,construction:'ca. 1568, herbouw 1843',
  groundNapM:groundNAP,ahnTopNapM:23.717,bagFootprintM2:308.310},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/6877',
 'https://www.nieuwkoop.nl/_flysystem/media/kerkenvisie-gemeente-nieuwkoop-vastgesteld-raad-12-12-2019.pdf#page=30',
 'https://www.openmonumentendag.nl/monument/hervormde-kerk-39/','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Ter_Aar)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000007804','https://www.ahn.nl/ahn-viewer'],
}});
