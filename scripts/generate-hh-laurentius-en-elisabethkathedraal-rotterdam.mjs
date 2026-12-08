import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='hh-laurentius-en-elisabethkathedraal-rotterdam';
const origin=[91053,436643];
const angle=11.45*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.12;
const base=-.78;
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




const naveProfile=[[1.058,0,30.586],[-1.058,-.003,21.599]];
const nave=roofed(rect(-13.14,-25.03,4.52,10.01),naveProfile);
const northChoir=roofed(rect(-12.93,9.34,4.48,22.26),[[1.058,.001,30.585],[-1.075,.013,21.334]]);
const westTransept=roofed(rect(-22.34,1.479,-4.19,17.92),[[-.001,-1.061,36.081],[-.012,1.07,15.90]]);
const eastTransept=roofed(rect(-4.39,1.21,11.93,18.112),[[-.001,-1.061,36.081],[.006,1.062,16.084]]);
const westFrontSide=roofed(rect(-18.652,-21.51,-11.82,-12.805),[[.37,.005,12.549]]);
const westSideAisle=roofed(rect(-18.685,-7.252,-11.8,1.54),[[.363,-.007,12.368]]);
const westEntry=roofed(rect(-18.165,-13.419,-12.10,-6.50),[[.47,-.001,13.74]]);
const eastSideAisle=roofed(rect(3.75,-21.34,10.83,-11.46),[[-.361,-.002,9.298]]);
const eastSideFront=roofed(rect(3.95,-28.405,11.969,-19.83),[[-.841,-.007,12.497],[.981,.022,-.564]]);
const eastMidAisle=roofed(rect(3.79,-13.104,9.61,-6.19),[[-.465,.002,9.768],[0,0,8.0]]);
const eastRearAisle=roofed(rect(3.78,-6.52,10.89,1.62),[[-.359,-.006,9.267]]);
const frontProfile=[[1.085,-.05,23.916],[-1.073,-.045,14.833]];
const frontGable=roofed(rect(-11.94,-28.407,4.00,-24.83),frontProfile);
const frontCoping=roofed(rect(-11.81,-28.517,3.98,-28.17),[[1.085,-.05,24.07],[-1.073,-.045,15.02]]);
const steps=taper(rect(-9.85,-29.60,1.42,-27.7),rect(-9.32,-28.74,.90,-27.79),groundNap+base,.22);
const clockTower=taper(rect(-18.575,-28.346,-11.64,-21.24),rect(-18.535,-28.27,-11.39,-21.45),groundNap+base,32.88);
const clockRing=taper(rect(-18.506,-28.25,-11.435,-21.48),rect(-18.72,-28.43,-11.26,-21.34),32.58,32.93);
const clockRoof=roofed(rect(-18.695,-28.407,-11.285,-21.37),
 [[1.404,-.006,58.785],[-.008,1.474,74.543],[.003,-1.4,3.27],[-1.457,.003,16.4]],relative(32.88));
const smallTower=roofed(rect(2.45,-28.389,6.902,-21.19),[[-1.412,.024,30.212],[1.46,-.006,15.05]]);
const smallGable=roofed(rect(2.458,-28.473,6.905,-28.154),[[-1.412,.024,30.45],[1.46,-.006,15.28]]);
const rearCy=22.12,rearCx=-4.29;
const curve=Array.from({length:15},(_,j)=>{
 const a=j*Math.PI/14;return [rearCx+7.13*Math.cos(a),rearCy+8.28*Math.sin(a)];
});
const apseOutline=[[2.84,20.72],...curve,[-11.42,20.72]];
const apse=roofed(apseOutline,[[1.006,-.329,36.192],[-1.002,-.345,27.941],
 [.215,-1.019,48.73],[-.535,-.916,43.379]]);
const backLink=roofed([[-14.99,23.83],[-12.60,23.53],[1.01,24.53],[10.75,24.32],[11.03,28.76],
 [1.961,29.187],[1.946,31.378],[-8.23,31.22],[-11.53,30.60],[-14.98,30.36]],
 [[-.003,-1.046,35.701],[0,0,10.15]]);
const rearWest=roofed([[-22.526,22.64],[-20.96,22.37],[-20.00,21.51],[-12.94,21.48],[-10.7,29.12],[-8.193,33.49],
 [-18.28,33.37],[-18.313,35.402],[-22.53,35.375]],
 [[-.09,.002,1.96]]);
const rearWestGable=roofed(rect(-20.57,23.37,-9.38,33.11),
 [[1.039,.008,25.325],[-1.04,.013,-6.004],[0,0,10.03]]);
const eastBackWing=roofed([[12.96,17.26],[18.88,16.3],[18.735,13.45],[27.00,11.522],[30.306,25.351],
 [13.46,28.781],[11.05,28.71],[11.06,29.32],[7.83,29.30],[7.79,25.25],[12.15,25.03]],
 [[-.005,.006,11.569]]);
const eastHallBase=roofed([[9.42,-14.5],[20.03,-16.50],[20.018,-18.060],[25.875,-18.109],
 [25.837,1.701],[20.087,1.719],[20.095,3.270],[18.63,3.29],[18.74,13.46],[16.77,14.03],[11.59,14.31],
 [11.85,3.41],[8.95,2.50],[8.95,-3.85],[9.55,-8.80]],
 [[-.007,-.011,11.981]]);
const eastHouse=roofed(rect(14.86,-16.48,20.29,-9.691),
 [[1.016,-.004,-3.273],[-.992,.007,32.127],[.002,1.043,29.48],[0,-1.028,1.992]]);
const eastEnd=roofed(rect(20.025,-18.115,25.868,-11.93),[[-.008,1.009,26.299],[-.005,-1.002,-.1]]);
const crossingLink=roofed(rect(10.47,11.94,19.05,19.40),[[-.008,-.002,6.789]]);
const rearRightAnnex=roofed(rect(4.21,18.42,12.15,27.82),[[.078,-1.068,33.313],[-.007,1.042,-18.178],[0,0,15.75]]);
const rearLeftAnnex=roofed(rect(-19.33,16.62,-12.25,24.11),[[-.072,-1.068,32.771],[.984,.12,24.956],[0,0,15.65]]);
function ring(cx,cy,r,n=10){
 return Array.from({length:n},(_,i)=>[cx+r*Math.cos(i*2*Math.PI/n),cy+r*Math.sin(i*2*Math.PI/n)]);
}
const turrets=[];
for(const [x,y,z] of [[-11.21,21.80,26.21],[2.45,21.63,25.95]]){
 const foot=ring(x,y,1.61), lantern=ring(x,y,1.40,8);
 turrets.push(prism(foot,base,relative(20.31)),taper(foot,lantern,20.21,23.48),
 hull([...ring3(ring(x,y,1.36,8),relative(23.43)),[x,y,relative(z)]]));
}
function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth){
 return hull([-width/2,width/2].flatMap(u=>[-.27,depth].flatMap(d=>
  [[u,lo],[u,hi-1.16*(d+.27)]].map(([l,z])=>[x+l*tx+d*ix,y+l*ty+d*iy,relative(z)]))));
}
function roundCut(x,y,tx,ty,ix,iy,h,r,depth){
 const shape=Array.from({length:24},(_,i)=>[r*Math.cos(i*Math.PI/12),r*Math.sin(i*Math.PI/12)]);
 return hull(shape.flatMap(([u,z])=>[-.32,depth].map(d=>[x+u*tx+d*ix,y+u*ty+d*iy,
  relative(h+z-1.15*(d+.32))])));
}
const cuts=[];
for(const [x,w] of [[-7.45,2.49],[-4.37,2.92],[-1.31,2.51]]){
 cuts.push(archedRecess(x,-28.48,1,0,0,1,w,.28,5.33,.79));
}
for(const x of [-10.36,-8.72,-7.44,-.91,.37,1.65]){
 cuts.push(archedRecess(x,-28.45,1,0,0,1,.85,9.01,11.52,.46));
}
cuts.push(archedRecess(-14.97,-28.33,1,0,0,1,1.26,-.77,3.33,.44),
 archedRecess(4.72,-28.44,1,0,0,1,1.25,-.78,3.62,.45),
 roundCut(-14.96,-28.28,1,0,0,1,30.52,.80,.36));
for(const [x,y,t,u,ix,iy] of [[-14.94,-28.30,1,0,0,1],[-14.92,-21.43,1,0,0,-1],
 [-18.55,-24.85,0,1,1,0],[-11.41,-24.87,0,1,-1,0]]){
 for(const d of [-1.46,0,1.46])cuts.push(archedRecess(x+t*d,y+u*d,t,u,ix,iy,.88,19.74,28.70,.57));
}
for(const [x,y,t,u,ix,iy] of [[-22.34,9.41,0,1,1,0],[11.93,9.51,0,1,-1,0]]){
 for(const d of [-3.23,0,3.23])cuts.push(archedRecess(x+t*d,y+u*d,t,u,ix,iy,1.67,8.22,17.94,.55));
}
for(const y of [-19.49,-14.08,-8.82,-3.45]){
 cuts.push(archedRecess(-13.14,y,0,1,1,0,1.37,10.03,16.00,.47),
 archedRecess(4.51,y,0,1,-1,0,1.35,10.03,15.51,.49));
}
for(const deg of [30,54,78,102,126,150]){
 const a=deg*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(archedRecess(rearCx+nx*7.09,rearCy+ny*8.25,-ny,nx,-nx,-ny,1.16,12.24,17.50,.54));
}
for(const [x,y,t,u,ix,iy] of [[-15.15,33.09,1,0,0,-1],[-17.01,33.11,1,0,0,-1],
 [18.68,27.68,.98,-.20,-.20,-.98],[22.75,26.80,.98,-.20,-.20,-.98]]){
 cuts.push(recess(x,y,t,u,ix,iy,1.18,3.04,6.74,.36));
}
const lowConnectors=[
 roofed(rect(11.942,18.79,13.39,25.27),[[.007,-.003,4.241]]),
 roofed(rect(2.27,21.99,4.45,24.71),[[-.006,.005,3.732]]),
 roofed(rect(-12.42,22.79,-10.98,23.79),[[.051,-.047,9.355]]),
 roofed(rect(4.32,17.90,10.64,18.83),[[-.008,-.002,6.789]]),
];
const detailed=union([nave,northChoir,westTransept,eastTransept,westFrontSide,westSideAisle,westEntry,
 eastSideAisle,eastSideFront,eastMidAisle,eastRearAisle,frontGable,frontCoping,steps,clockTower,clockRing,clockRoof,
 smallTower,smallGable,apse,backLink,rearWest,rearWestGable,eastBackWing,eastHallBase,eastHouse,eastEnd,crossingLink,
 rearRightAnnex,rearLeftAnnex,...lowConnectors,...turrets]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'HH. Laurentius- en Elisabethkathedraal (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-18.13,-29.37],[-15.17,-29.55],[-11.12,-29.55],[-7.70,-30.10],[-4.21,-30.7],
 [-.22,-30.22],[2.53,-29.66],[5.01,-29.58],[8.27,-29.64],[10.61,-29.61]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000159733'],
 description:'Neoromaanse kathedraal van P.G. Buskens, met ongelijke torens en drie toegangsportalen aan de Mathenesserlaan, kruisende kappen en een ronde apsis aan de Robert Fruinstraat.',
 realWorld:{address:'Mathenesserlaan 305–307, Rotterdam',construction:'1906–1908, westbouw 1920–1922',monumentId:'524366',groundNapM:groundNap,ahnTopNapM:39.632,bagFootprintM2:2513.731},
 sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/524366','https://bisdomrotterdam.nl/bisdom-rotterdam/bisschop-van-den-hende/kathedraal',
 'https://www.kathedraalrotterdam.nl/contact2','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000159733','https://www.ahn.nl/ahn-viewer'],
}});
