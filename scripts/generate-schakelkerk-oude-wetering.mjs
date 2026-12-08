import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='schakelkerk-oude-wetering';
const origin=[104346,469609];
const angle=10.47*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.05;
const base=-.64;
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




const main=roofed([[-4.14,-7.59],[-3.8,-7.61],[-3.8,-8.24],[4.70,-8.28],[4.76,8.17],[-4.05,8.095]],
 [[1.267,-.002,11.42],[-1.21,-.001,11.78],[.008,1.249,16.883],[.013,-1.198,15.74]]);
const east=roofed([[1.10,-4.41],[12.61,-4.49],[12.65,3.79],[1.086,3.846]],
 [[.008,1.276,12.135],[.012,-1.266,11.205],[-1.205,.008,21.545]]);
const west=roofed([[-11.50,-7.56],[-3.80,-7.60],[-3.422,8.10],[-3.42,9.00],[-11.41,9.04]],
 [[-1.175,0,-1.563],[1.188,-.001,17.871],[.002,-1.181,14.288],[-.008,1.174,13.109]]);
const northBay=roofed([[-8.23,7.40],[-6.84,7.40],[-6.855,9.025],[-8.224,9.019]],[[.004,.001,6.124]]);
const front=roofed(rect(12.13,-4.48,12.82,3.79),
 [[.016,.417,8.197],[.011,-.417,7.96]]);
const architrave=roofed(rect(12.655,-4.455,12.981,3.765),
 [[.014,.414,8.19],[.012,-.412,7.90]]).trimByPlane([-Math.SQRT1_2,0,Math.SQRT1_2],
 (relative(5.84)-12.656)*Math.SQRT1_2);
const frontDoor=roofed(rect(12.70,-1.71,12.98,1.12),[[0,0,4.14]]);
const turretX=.18,turretY=-.28;
function hex(radius){
 return Array.from({length:6},(_,i)=>[turretX+radius*Math.cos(i*Math.PI/3),turretY+radius*Math.sin(i*Math.PI/3)]);
}
const bellBase=taper(hex(1.12),hex(1.188),9.80,13.48);
const cornice=taper(hex(1.175),hex(1.315),13.38,13.60);
const spire=hull([...ring3(hex(1.304),relative(13.595)),...ring3(hex(.60),relative(14.55)),
 [turretX,turretY,relative(15.75)]]);
const cuts=[archedRecess(12.985,-.30,0,1,-1,0,1.65,.05,3.72,.45),
 archedRecess(12.981,-.33,0,1,-1,0,1.72,6.39,7.57,.24)];
for(const [x,y,t,u,ix,iy] of [[4.735,-6.59,0,1,-1,0],[4.75,5.86,0,1,-1,0],
 [7.03,-4.45,1,0,0,1],[10.23,-4.48,1,0,0,1],[7.03,3.82,1,0,0,-1],[10.23,3.80,1,0,0,-1],
 [-1.76,-8.25,1,0,0,1],[2.25,-8.27,1,0,0,1],[-1.81,8.13,1,0,0,-1],[2.31,8.15,1,0,0,-1]]){
 cuts.push(archedRecess(x,y,t,u,ix,iy,1.08,2.38,5.48,.41));
}
for(let i=0;i<6;i++){
 const a=(i+.5)*Math.PI/3, nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(archedRecess(turretX+nx,turretY+ny,-ny,nx,-nx,-ny,.75,12.12,13.38,.22));
}
const detailed=union([main,east,west,northBay,front,architrave,frontDoor,bellBase,cornice,spire]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Schakelkerk (Oude Wetering)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[13.7,-5.27],[13.93,-3.18],[13.94,-1.39],[13.94,.39],[13.97,2.18],[13.8,4.4],[10.86,4.59],[7.85,4.65]],
 replacesBuildings:['NL.IMBAG.Pand.1884100000001497'],
 description:'Kerk uit 1691 met een dwarsvleugel uit 1843, een fronton aan de Kerkstraat en een zeskantig klokkentorentje boven de dakontmoeting.',
 realWorld:{address:'Kerkstraat 11, Oude Wetering',construction:'1691, uitgebreid in 1843',monumentId:'7110',groundNapM:groundNap,ahnTopNapM:15.823,bagFootprintM2:332.60},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/7110','https://pgoudewetering.nl/',
 'https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk_(Oude_Wetering)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000001497','https://www.ahn.nl/ahn-viewer'],
}});
