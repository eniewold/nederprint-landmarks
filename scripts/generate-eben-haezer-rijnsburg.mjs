import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='eben-haezer-rijnsburg';
const origin=[90628,467204];
const angle=10.73*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.08;
const base=-.68;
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




const naveRoof=[[.976,-.004,12.872],[-.99,-.001,10.413]];
const nave=roofed(rect(-7.108,-18.055,4.115,3.223),naveRoof);
const frontGable=roofed(rect(-7.20,-18.215,4.238,-17.717),[[.976,0,13.13],[-.99,0,10.67]]);
const backGable=roofed(rect(-7.11,2.935,4.158,3.229),[[.976,0,13.13],[-.99,0,10.67]]);
const gableCap=roofed(rect(-1.72,-18.207,-.84,-17.57),[[0,0,12.22]],relative(11.07));
const entrance=roofed(rect(-3.48,-19.58,.81,-17.98),[[.004,-.055,2.04]]);
const entranceLip=taper(rect(-3.48,-19.58,.81,-18.02),rect(-3.60,-19.70,.96,-17.99),3.00,3.21);
const house=roofed([[2.194,-26.237],[7.155,-26.222],[7.151,-27.397],[11.498,-27.38],
 [11.481,-17.915],[8.092,-17.914],[8.089,-17.70],[2.183,-17.76]],
 [[-1.098,-.02,19.334],[1.094,.023,5.163],[-.001,1.219,39.918],[.034,-.721,-2.699]]);
const houseFront=roofed(rect(7.21,-27.52,11.50,-24.39),[[1.01,.002,-.15],[-1.032,-.004,19.45]]);
const houseLink=roofed(rect(3.90,-18.69,8.086,-12.086),[[-.019,-.015,4.178]]);
const backCore=roofed([[-9.11,.50],[-7.0,.496],[3.43,.488],[3.39,8.56],[4.82,8.54],[6.34,9.76],
 [6.50,25.18],[3.30,25.22],[3.30,27.18],[-2.47,26.07],[-2.46,25.27],[-6.38,25.32],[-12.34,24.16],[-9.68,10.35]],
 [[.003,-.002,4.692]]);
const middleHall=roofed(rect(-3.55,2.69,4.008,12.57),[[.785,.004,7.39],[-.781,-.01,7.886],
 [-.02,-1.177,19.396],[-.007,1.062,1.962]]);
const northHall=roofed([[-5.29,12.56],[4.32,12.55],[4.339,25.196],[-5.323,25.289]],
 [[-.707,.002,7.67],[.705,-.008,8.458]]);
function rectangularRecess(x,y,tx,ty,ix,iy,width,lo,hi,depth){
 return hull([-width/2,width/2].flatMap(u=>[-.27,depth].flatMap(d=>
  [[u,lo],[u,hi-1.16*(d+.27)]].map(([l,z])=>[x+l*tx+d*ix,y+l*ty+d*iy,relative(z)]))));
}
const cuts=[archedRecess(-1.53,-18.21,1,0,0,1,1.25,5.12,8.47,.36),
 archedRecess(-1.53,-18.21,1,0,0,1,.71,9.22,10.15,.18),
 rectangularRecess(-1.38,-19.66,1,0,0,1,2.55,1.10,2.85,.30)];
for(const y of [-14.45,-10.07,-5.70,-1.19]){
 cuts.push(archedRecess(-7.107,y,0,1,1,0,1.29,2.29,6.20,.46));
}
for(const y of [-11.04,-6.11,-1.27]){
 cuts.push(archedRecess(4.115,y,0,1,-1,0,1.28,2.27,6.11,.42));
}
for(const x of [3.25,5.04,9.20,10.46]){
 const y=x<6?-26.235:-27.50;
 cuts.push(rectangularRecess(x,y,1,0,0,1,.82,4.34,6.68,.37));
}
for(const y of [2.77,5.37,7.58])cuts.push(rectangularRecess(-9.30,y,0,1,1,0,1.56,1.83,3.60,.53));
const detailed=union([nave,frontGable,backGable,gableCap,entrance,entranceLip,house,houseFront,houseLink,
 backCore,middleHall,northHall]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Eben Haezer (Rijnsburg)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-8.23,-17.13],[-8.21,-14.53],[-8.23,-12.55],[-8.23,-9.6],[-8.24,-7.22],[-8.19,-4.32],
  [-8.11,-1.68],[-6.97,-19.34],[-4.89,-19.62]],
 replacesBuildings:['NL.IMBAG.Pand.0537100000000108'],
 description:'Christelijke gereformeerde zaalkerk uit 1910 met witte topgevel, ronde oculus en boogvensters, naast de aangebouwde pastorie en jongere noordvleugel.',
 realWorld:{address:'Oegstgeesterweg 71, Rijnsburg',construction:'1910, later uitgebreid',groundNapM:groundNap,ahnTopNapM:12.10,bagFootprintM2:709.785},
 sources:['https://extra.katwijk.nl/fileadmin/user_upload/20230525_Kerkenvisie_Katwijk.pdf#page=98','https://www.cgkrijnsburg.nl/contactoverzicht',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000108','https://www.ahn.nl/ahn-viewer'],
}});
