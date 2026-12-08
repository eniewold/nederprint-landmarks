import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='hervormde-kerk-rijsoord-ridderkerk';
const origin=[100654,429098];
const angle=-6.19*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.76;
const base=-.69;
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




const main=roofed([[-11.69,.07],[-6.75,.01],[5.49,-.02],[8.35,-.02],[10.53,.03],
 [10.62,9.33],[3.24,9.39],[-4.19,9.42],[-11.58,9.33]],
 [[-.002,-.784,15.327],[-.004,.764,8.003],[.764,-.024,17.051],[-.78,.007,16.242]]);
const northEntry=roofed(rect(-4.18,8.93,3.257,14.33),[[.417,-.005,6.863],[-.428,-.004,6.539]]);
const pediment=roofed(rect(-4.25,14.06,3.31,14.45),[[.417,-.005,7.05],[-.428,-.004,6.73]]);
const vestibule=roofed(rect(-2.158,14.09,1.363,16.86),[[-.014,-.026,3.311]]);
const hoeksteen=roofed([[-9.81,-2.28],[-9.52,-16.01],[8.48,-16.05],[8.49,-5.06],[5.42,-5.055],
 [5.42,-2.31],[-6.72,-2.28]],
 [[.002,.765,15.662],[-.003,-.756,-.438],[-.867,-.001,10.73],[.893,.001,11.879]]);
const link=roofed(rect(-6.762,-7.42,5.49,.22),[[.517,-.005,5.86],[-.516,-.013,5.251]]);
const westLink=roofed(rect(-9.78,-3.78,-6.609,-2.25),[[.061,.074,3.149]]);
const eastEntry=roofed([[8.28,.25],[8.56,-.92],[8.62,-1.58],[10.05,-1.57],[10.538,.039],
 [10.499,.36]],[[.007,.001,4.914]]);
const southDormer=roofed(rect(-4.02,-13.02,4.26,-11.08),[[.004,.12,7.85]],relative(5.43));
const westDormer=roofed(rect(-6.60,-10.52,-4.75,-7.85),[[.11,.018,7.67]],relative(5.28));
const cx=-.58,cy=4.76;
const lanternRect=h=>rect(cx-h,cy-h,cx+h,cy+h);
const lowerTower=taper(lanternRect(1.38),lanternRect(1.313),10.18,14.23);
const lowerCornice=taper(lanternRect(1.306),lanternRect(1.49),13.97,14.29);
const bellChamber=taper(lanternRect(1.304),lanternRect(1.359),14.18,16.69);
const upperCornice=taper(lanternRect(1.345),lanternRect(1.537),16.46,16.73);
const capFoot=taper(lanternRect(1.519),lanternRect(.871),16.712,17.49);
const spire=hull([...ring3(lanternRect(.852),relative(17.42)),[cx,cy,relative(19.25)]]);
const cuts=[archedRecess(-.39,16.86,1,0,0,-1,1.36,-.58,1.89,.39),
 archedRecess(-.35,14.46,1,0,0,-1,1.26,5.14,6.24,.31),
 archedRecess(10.54,4.64,0,1,-1,0,1.48,-.64,2.50,.43)];
for(const [x,y,t,u,ix,iy] of [[-7.86,9.36,1,0,0,-1],[6.79,9.37,1,0,0,-1],
 [-11.65,4.58,0,1,1,0],[10.55,4.73,0,1,-1,0],[-9.55,.064,1,0,0,1],[7.38,.006,1,0,0,1]]){
 cuts.push(archedRecess(x,y,t,u,ix,iy,2.11,2.60,6.19,.33));
 for(const d of [-.50,.50])cuts.push(archedRecess(x+d*t,y+d*u,t,u,ix,iy,.76,2.76,5.55,.51));
}
for(const [x,ix] of [[3.26,-1],[-4.18,1]]){
 for(const y of [10.83,12.58])cuts.push(archedRecess(x,y,0,1,ix,0,.79,2.26,4.62,.39));
}
for(const [x,y,t,u,ix,iy] of [[cx-1.337,cy,0,1,1,0],[cx+1.338,cy,0,1,-1,0],
 [cx,cy-1.338,1,0,0,1],[cx,cy+1.338,1,0,0,-1]]){
 cuts.push(archedRecess(x,y,t,u,ix,iy,1.83,14.58,16.37,.33));
}
function rectangularRecess(x,y,tx,ty,ix,iy,width,lo,hi){
 return hull([-width/2,width/2].flatMap(u=>[-.27,.28].flatMap(d=>
  [[u,lo],[u,hi-1.16*(d+.27)]].map(([l,z])=>[x+l*tx+d*ix,y+l*ty+d*iy,relative(z)]))));
}
for(const [x,y,tx,ty,ix,iy,w] of [[4.83,-16.04,1,0,0,1,4.35],[-2.15,-16.027,1,0,0,1,5.25],
 [-9.585,-13.22,0,1,1,0,3.56],[8.49,-11.60,0,1,-1,0,3.21]]){
 cuts.push(rectangularRecess(x,y,tx,ty,ix,iy,w,.65,2.38));
}
const detailed=union([main,northEntry,pediment,vestibule,hoeksteen,link,westLink,eastEntry,southDormer,
 westDormer,lowerTower,lowerCornice,bellChamber,upperCornice,capFoot,spire]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Hervormde Kerk Rijsoord (Ridderkerk)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[11.48,1.0],[11.52,3.23],[11.54,5.44],[11.50,7.62],[11.38,9.64],[8.87,10.28],[6.39,10.35],[4.30,11.49]],
 replacesBuildings:['NL.IMBAG.Pand.0597100000212917'],
 description:'Rechthoekige zaalkerk in Rijsoord met schilddak, vierkante houten klokkenstoel en noordelijk portaal, verbonden met De Hoeksteen.',
 realWorld:{address:'Rijksstraatweg 43, Ridderkerk',construction:'1832–1833',monumentId:'32515',groundNapM:groundNap,ahnTopNapM:19.422,bagFootprintM2:524.696},
 sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/32515',
 'https://www.hervormdegemeenterijsoord.nl/gebouwenEnOrgel/gebouwenEnOrgel.php',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0597100000212917','https://www.ahn.nl/ahn-viewer'],
}});
