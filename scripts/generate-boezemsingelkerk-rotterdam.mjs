import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='boezemsingelkerk-rotterdam';
const origin=[93627,438398];
const angle=-5.01*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.35;
const base=-.63;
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






const main=roofed(rect(-2.141,-13.90,15.269,-4.58),[[0,.002,6.677]]);
const northWing=roofed([[-15.293,8.69],[-9.154,8.69],[-9.161,7.77],[-1.42,7.765],
 [-1.34,8.59],[-1.18,19.015],[-15.296,18.632]], [[-.001,.008,3.234]]);
const northEnd=roofed([[-1.25,8.56],[1.588,8.69],[1.570,19.061],[-1.21,18.998]],
 [[.056,.011,2.833]]);
const link=roofed([[-9.381,-13.913],[-1.926,-13.90],[-1.94,-4.58],[-2.048,-4.57],[-2.051,8.83],[-9.158,8.77]],
 [[.014,.001,2.544]]);
const linkRoof=roofed(rect(-4.46,-12.18,-2.243,-8.60),[[.032,-.006,4.351]]);
const tower=roofed([[11.618,-19.001],[15.18,-19.01],[15.218,-16.635],
 [15.251,-13.674],[11.62,-13.693]],[[0,0,20.72]]);
const towerStreetRoof=roofed(rect(11.624,-18.997,15.171,-16.64),
 [[-.088,-.465,14.451]],relative(19.92));
const towerCourtyardRoof=roofed(rect(11.625,-16.67,15.195,-13.699),
 [[-.129,.334,28.307]],relative(19.92));
const roofCases=[];
for(const [x,w] of [[-.83,1.87],[1.58,2.24],[4.12,2.35],[6.58,1.89],[9.15,2.18]]){
 roofCases.push(roofed(rect(x-.4,-7.16-w/5,x+.6,-5.80+w/5),[[.028,.168,8.85]],relative(6.36)));
}
function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth){
 return hull([-width/2,width/2].flatMap(u=>[-.27,depth].flatMap(d=>
  [[u,lo],[u,hi-1.16*(d+.27)]].map(([l,z])=>[x+l*tx+d*ix,y+l*ty+d*iy,relative(z)]))));
}
const cuts=[];
for(const x of [-.21,1.99,4.17,6.36,8.55,10.72]){
 cuts.push(recess(x,-13.9,1,0,0,1,1.44,.65,5.86,.48));
}
for(const x of [2.67,4.51,6.33,8.17,10.0,11.86,13.69]){
 cuts.push(recess(x,-4.58,1,0,0,-1,1.22,.58,5.86,.42));
}
cuts.push(recess(13.44,-19.01,1,0,0,1,1.67,-1.06,2.31,.45),
 recess(13.44,-19.01,1,0,0,1,1.21,7.88,16.58,.44),
 recess(13.46,-13.68,1,0,0,-1,1.93,15.21,21.26,1.04),
 recess(15.215,-16.51,0,1,-1,0,1.42,16.71,20.47,.36),
 recess(11.616,-16.53,0,1,1,0,1.41,16.73,20.43,.44));
const detailed=union([main,northWing,northEnd,link,linkRoof,tower,towerStreetRoof,towerCourtyardRoof,...roofCases]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Boezemsingelkerk (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[10.73,-19.11],[11.73,-20.01],[13.17,-20.03],[14.72,-20.00],[16.08,-18.84],[16.20,-16.45],
 [16.18,-13.71],[9.17,-14.94],[4.45,-14.99],[1.06,-14.91]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000702126'],
 description:'Huidige kerkzaal en Theologische School aan de Boezemsingel, gebouwd rondom de behouden klokkentoren van de in 2018 gesloopte kerk.',
 realWorld:{address:'Boezemsingel 30, Rotterdam',construction:'1901, kerkzaal vervangen na 2018',groundNapM:groundNap,ahnTopNapM:21.868,bagFootprintM2:511.276},
 sources:['https://www.devriesverburg.nl/projecten/theologische-school-ger-gem/','https://www.roosros.nl/actueel/nieuws/gisteren-als-basis-voor-morgen/',
 'https://nl.wikipedia.org/wiki/Boezemsingelkerk','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000702126','https://www.ahn.nl/ahn-viewer'],
}});
