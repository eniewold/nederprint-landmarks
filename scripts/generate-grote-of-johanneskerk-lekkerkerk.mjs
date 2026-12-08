import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='grote-of-johanneskerk-lekkerkerk';
const origin=[106569,434291];
const angle=-3.76*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.43;
const base=-.92;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}



const nave=roofed([[-12.92,-6.93],[13.74,-6.67],[13.77,8.15],[-12.96,8.51]],
 [[.012,1.41,19.275],[-.014,-1.463,22.341],[-1.99,-.001,37.222]]);
const front=roofed(rect(-13.00,-6.93,-12.05,8.48),[[.012,1.41,19.47],[-.014,-1.463,22.54]]);
const entry=roofed([[13.39,-1.67],[15.09,-1.67],[15.07,2.78],[13.40,2.78]],[[-.046,-.003,5.703]]);
const towerX=-10.64,towerY=.61;
function octagonalBox(cx,cy,w,d,corner){
 const x=w/2,y=d/2;
 return [[-x+corner,-y],[x-corner,-y],[x,-y+corner],[x,y-corner],[x-corner,y],[-x+corner,y],[-x,y-corner],[-x,-y+corner]]
  .map(([u,v])=>[cx+u,cy+v]);
}
const stage=(w,d,c=.35)=>octagonalBox(towerX,towerY,w,d,c);
const lower=octagonalBox(towerX,towerY,5.56,6.52,.40);
const brickTower=prism(lower,base,relative(22.84));
const brickCap=taper(lower,stage(6.78,8.02,.53),22.78,24.64);
const bell=prism(stage(4.84,5.71,.56),relative(24.28),relative(29.76));
const bellCap=taper(stage(4.84,5.71,.56),stage(5.33,6.18,.61),29.20,29.89);
const bellRoof=taper(stage(5.33,6.18,.61),stage(3.49,3.54,.42),29.89,30.77);
const top=prism(stage(3.49,3.54,.42),relative(30.58),relative(33.27));
const topCornice=taper(stage(3.49,3.54,.42),stage(3.76,3.82,.47),32.87,33.30);
const topRoof=taper(stage(3.76,3.82,.47),stage(.38,.43,.09),33.30,35.18);
const buttresses=[];
for(const [x,w] of [[-7.82,.61],[-4.20,.60],[.015,.65],[3.83,.74],[8.65,.78],[13.34,.76]]){
 buttresses.push(taper(rect(x-w/2,-7.55,x+w/2,-6.52),rect(x-w*.44,-6.91,x+w*.44,-6.48),groundNap+base,8.77));
}
for(const [x,w] of [[-8.30,.66],[-4.31,.80],[-.225,.73],[3.76,.69],[8.585,.73],[13.43,.61]]){
 buttresses.push(taper(rect(x-w/2,8.01,x+w/2,9.21),rect(x-w*.43,8.00,x+w*.43,8.51),groundNap+base,8.75));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}
function oculus(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:16},(_,i)=>{
 const a=i*Math.PI/8,u=r*Math.cos(a);
 return [-.27,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(z+r*Math.sin(a)-1.12*(d+.27))]);
 }).flat());
}
const cuts=[archedRecess(13.76,.55,0,1,-1,0,6.53,2.50,9.40,.38),archedRecess(-13.42,.61,0,1,1,0,2.29,1.48,6.26,.55),
  oculus(-13.42,.61,0,1,1,0,20.54,.95,.48),
  oculus(towerX,towerY-3.26,1,0,0,1,20.53,.91,.47),
  oculus(towerX,towerY+3.26,1,0,0,-1,20.53,.91,.47)];
for(const x of [-10.12,-6.14,-2.16,1.94,6.29,10.96]){
 cuts.push(pointed(x,-6.72,1,0,0,1,1.70,2.78,8.08,.57));
 cuts.push(pointed(x,8.23,1,0,0,-1,1.70,2.83,8.13,.53));
}
for(const y of [-4.94,6.24]){
 cuts.push(archedRecess(-13.00,y,0,1,1,0,1.28,3.12,6.52,.44));
}
for(const [w,d,z] of [[4.84,5.71,0],[3.49,3.54,1]]){
 const h=z?32.47:28.32,lo=z?31.06:25.85,r=z?1.18:1.75,depth=z?.44:.57;
 cuts.push(archedRecess(towerX-w/2,towerY,0,1,1,0,r,lo,h,depth));
 cuts.push(archedRecess(towerX+w/2,towerY,0,1,-1,0,r,lo,h,depth));
 cuts.push(archedRecess(towerX,towerY-d/2,1,0,0,1,r,lo,h,depth));
 cuts.push(archedRecess(towerX,towerY+d/2,1,0,0,-1,r,lo,h,depth));
}
const detailed=union([nave,front,entry,brickTower,brickCap,bell,bellCap,bellRoof,top,topCornice,topRoof,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Grote- of Johanneskerk (Lekkerkerk)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-14.48,-6.0],[-14.67,-3.3],[-14.84,0],[-14.64,4.9],[-14.31,7.52],[-8.75,-8.6],[-4.34,-8.61],[-.33,-8.64],[3.71,-8.65],[8.4,-8.67],[12.68,-8.71]],
 replacesBuildings:['NL.IMBAG.Pand.0643100002037486'],
 description:'Rechtgesloten zaalkerk aan het Kerkplein met zes spitsboogtraveeën, ingemetselde westtoren en twee houten bovenbouwgeledingen.',
 realWorld:{address:'Kerkplein 8, Lekkerkerk',monument:25735,construction:'herbouw gereed 1615; westgevel 1780; torenbekroning 1830',groundNapM:groundNap,ahnTopNapM:35.022,bagFootprintM2:413.173},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/25735','https://www.hervormdlekkerkerk.nl/home/historie-en-gebouwen/de-dorpskerk/',
  'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Lekkerkerk','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0643100002037486','https://www.ahn.nl/ahn-viewer'],
}});
