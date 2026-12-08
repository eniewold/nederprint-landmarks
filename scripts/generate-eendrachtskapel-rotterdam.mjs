import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='eendrachtskapel-rotterdam';
const origin=[92342,436574];
const angle=22.0*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.91;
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




const naveProfile=[[0,.697,20.583],[-.002,-.706,20.614]];
const nave=roofed(rect(-10.59,-7.008,20.22,6.486),[...naveProfile,[-.684,-.007,28.532]]);
const crossingNorth=roofed([[-10.19,3.83],[1.29,3.81],[1.09,10.29],[.419,10.95],[-5.991,11.16],
 [-5.93,12.41],[-9.37,12.33],[-9.37,7.36]],[[.650,0,22.082],[-.657,-.008,15.126]]);
const crossingSouth=roofed([[-9.165,-11.462],[-1.319,-11.497],[-1.30,-6.537],[-.86,-4.47],
 [-9.17,-4.49]],[[.659,-.003,22.172],[-.657,-.008,15.126]]);
const crossingLink=roofed(rect(-9.17,5.01,-1.03,8.06),[[.650,0,22.082],[-.657,-.008,15.126]]);
const eastFront=roofed(rect(15.56,-3.42,22.589,3.36),[[.011,-.852,18.194],[0,.839,18.447]]);
const eastGable=roofed(rect(22.32,-3.53,22.66,3.49),[[.011,-.852,18.46],[0,.839,18.72]]);
const rearCore=roofed([[-14.64,1.27],[-14.30,-6.65],[-9.17,-6.67],[-9.152,-3.71],[-8.23,-3.65],[-8.18,7.57],
 [-14.45,7.54],[-14.36,6.17],[-14.33,1.28]],[[.219,.003,8.185]]);
const rearCommunity=roofed([[-16.91,17.50],[-16.84,6.16],[-14.31,6.17],[-14.32,6.02],[-9.13,6.06],
 [-9.13,10.57],[-5.91,11.04],[-5.95,12.70],[-6.728,13.478],[-6.769,16.23],
 [-14.394,16.18],[-14.411,17.53]],[[.002,.002,8.131]]);
const northEntry=roofed([[-1.30,7.55],[1.185,7.53],[1.09,10.29],[.42,10.95],[-1.23,11.01]],
 [[.004,-.006,10.276]]);
const apseEdge=Array.from({length:13},(_,i)=>{
 const a=Math.PI/2+i*Math.PI/12;return [-9.61+3.83*Math.cos(a),.18+3.40*Math.sin(a)];
});
const apseShape=[[-9.05,3.58],...apseEdge,[-9.05,-3.22]];
const apseWall=prism(apseShape,base,relative(15.86));
const apseCap=hull([...ring3(apseShape,relative(15.80)),[-9.44,.18,relative(18.14)]]);
function rectangularRecess(x,y,tx,ty,ix,iy,width,lo,hi,depth){
 return hull([-width/2,width/2].flatMap(u=>[-.27,depth].flatMap(d=>
  [[u,lo],[u,hi-1.16*(d+.27)]].map(([l,z])=>[x+l*tx+d*ix,y+l*ty+d*iy,relative(z)]))));
}
function roundRecess(x,y,tx,ty,ix,iy,center,r,depth){
 const ring=Array.from({length:24},(_,i)=>[r*Math.cos(i*Math.PI/12),r*Math.sin(i*Math.PI/12)]);
 return hull(ring.flatMap(([u,z])=>[-.28,depth].map(d=>[x+u*tx+d*ix,y+u*ty+d*iy,
  relative(center+z-(z>0?1.15*(d+.28):0))])));
}
const towerParts=[], cuts=[roundRecess(22.649,-.06,0,1,-1,0,12.32,2.52,.62),
 archedRecess(22.655,-.055,0,1,-1,0,2.9,-.15,5.74,.65),
 archedRecess(22.648,-.08,0,1,-1,0,1.00,15.40,17.65,.43)];
for(const [tx,ty,edge,roof] of [[21.01,-4.99,-7.012,34.36],[20.86,4.846,6.537,34.29]]){
 const rectRing=(xm,xp,ym,yp)=>rect(tx-xm,ty-ym,tx+xp,ty+yp);
 const lower=ty<0?[[18.88,-7.013],[22.608,-7.012],[22.605,-3.050],[18.88,-3.052]]:
 [[18.90,2.885],[22.555,2.896],[22.529,6.543],[18.90,6.535]];
 const top=rectRing(1.68,1.64,1.67,1.61);
 const mid=rectRing(1.75,1.69,1.76,1.67);
 const lip=rectRing(1.80,1.82,1.86,1.76);
 const eave=rectRing(1.68,1.755,1.735,1.66);
 towerParts.push(taper(lower,mid,groundNap+base,19.37),taper(rectRing(1.738,1.677,1.744,1.660),lip,19.16,19.40),
  taper(top,rectRing(1.54,1.54,1.59,1.51),19.34,24.04),
  taper(rectRing(1.537,1.538,1.58,1.50),eave,23.79,24.11),
  hull([...ring3(rectRing(1.638,1.713,1.685,1.62),relative(24.092)),
   ...ring3(rectRing(1.095,1.08,1.08,1.08),relative(26.65)),[tx,ty,relative(roof)]]));
 const frontX=tx+1.565;
 for(const d of [-.57,.57]){
  cuts.push(archedRecess(frontX,ty+d,0,1,-1,0,.81,20.76,23.34,.42));
 }
 cuts.push(archedRecess(tx+1.663,ty,0,1,-1,0,1.36,10.04,17.49,.53));
 const s=Math.sign(ty);
 cuts.push(archedRecess(tx,ty+s*1.548,1,0,0,-s,1.63,20.70,23.28,.45));
}
for(const [x,y,t,u,ix,iy] of [[-9.17,-9.41,0,1,1,0],[-9.32,8.02,0,1,1,0],
 [-5.44,-11.489,1,0,0,1],[-5.31,11.15,1,0,0,-1]]){
 cuts.push(roundRecess(x,y,t,u,ix,iy,12.12,1.10,.38));
}
for(let i=0;i<7;i++){
 const a=(i+1)*Math.PI/8+Math.PI/2;
 const nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(archedRecess(-9.61+3.78*nx,.18+3.34*ny,-ny,nx,-nx,-ny,.71,8.68,10.45,.32));
}
for(const y of [8.14,10.41,12.51,14.61])cuts.push(rectangularRecess(-16.88,y,0,1,1,0,1.04,3.14,6.43,.34));
const detailed=union([nave,crossingNorth,crossingSouth,crossingLink,eastFront,eastGable,rearCore,rearCommunity,
 northEntry,apseWall,apseCap,...towerParts]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Eendrachtskapel (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[23.67,-6.92],[23.69,-5.00],[23.69,-3.12],[23.68,-1.24],[23.69,.62],
 [23.65,2.48],[23.64,4.29],[23.61,6.14]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000702380'],
 description:'Neoromaanse Sacramentskapel van Félix Laureys met tweetorenfront, roosvenster, dwarskap en ronde koorapsis.',
 realWorld:{address:'Eendrachtsstraat 95, Rotterdam',construction:'1867–1871',groundNapM:groundNap,ahnTopNapM:34.854,bagFootprintM2:671.159},
 sources:['https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0152.php',
 'https://www.bisdomrotterdam.nl/files/saved/ha235d50f6a25e88915213419487523bf.pdf',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000702380','https://www.ahn.nl/ahn-viewer'],
}});
