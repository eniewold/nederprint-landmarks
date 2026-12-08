import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='willibrordkerk-oegstgeest';
const origin=[91899,466219];
const angle=-11.48*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.53;
const base=-.66;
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



const longRoof=[[.004,-1.723,17.462],[-.006,1.741,21.172]];
const nave=roofed(rect(-20.87,-6.23,17.96,5.01),longRoof);
const westGable=roofed(rect(-21.00,-6.33,-20.44,5.05),[[.004,-1.723,17.71],[-.006,1.741,21.42]]);
const porch=roofed(rect(-23.19,-3.96,-20.81,1.61),[[.024,1.725,11.373],[.022,-1.694,7.489]]);
const choir=roofed([[16.82,-5.70],[18.88,-5.63],[21.06,-4.53],[22.14,-2.87],
 [22.50,-.17],[22.27,.59],[21.17,3.32],[19.31,3.23],[18.64,4.87],[17.78,4.45],[16.77,3.69]],
 [...longRoof,[-1.67,.893,49.947],[-1.52,-.906,45.094]]);
const sideGables=[];
for(const [x,w,lowY,highY,side] of [
 [-17.52,6.42,2.52,8.05,1],[-10.77,6.49,2.47,8.04,1],[-4.32,6.27,2.49,8.07,1],
 [2.21,6.62,2.41,9.54,1],[8.76,7.64,1.95,9.59,1],
 [-17.44,6.53,-10.51,-4.45,-1],[-10.74,6.31,-10.50,-4.39,-1],[-4.33,6.13,-10.46,-4.41,-1],
 [2.24,6.58,-11.80,-4.41,-1],[8.82,6.58,-11.78,-4.51,-1]]){
 sideGables.push(roofed(rect(x-w/2,lowY,x+w/2,highY),[[1.65,0,14.07-1.65*x],[-1.65,0,14.07+1.65*x]]));
}
const sideEntries=[];
for(const x of [-14.14,-7.42,-1.21,5.34]){
 sideEntries.push(roofed(rect(x-.91,-11.53,x+.91,-6.08),[[0,.286,11.97]]));
 sideEntries.push(roofed(rect(x-.87,4.05,x+.87,8.22),[[0,-.282,11.35]]));
}
const eastChapel=roofed(rect(12.53,4.05,17.02,8.53),[[-.042,-1.794,23.026],[.019,1.772,1.579],[1.78,-.054,-14.042]]);
const sideChapel=roofed([[15.97,3.16],[18.98,3.04],[19.35,4.48],[18.67,4.91],[18.68,6.63],
 [17.36,8.33],[16.59,8.34],[15.78,5.65]],[[.019,1.772,1.579],[-.042,-1.794,23.026],[-1.946,-.668,46.736]]);
const backAtrium=roofed(rect(16.0,2.62,19.36,5.20),[[.019,-.175,9.677]]);
const sacristy=roofed([[-20.58,7.83],[-13.06,7.97],[-13.63,11.13],[-14.98,12.66],
 [-16.65,12.66],[-18.29,11.34],[-20.57,11.29]],[[1.258,-.091,28.479],[-1.205,-.149,-10.962],[-.026,-1.307,20.561],[0,0,7.27]]);
const rearLink=roofed(rect(-20.65,7.79,-18.68,9.55),[[-.005,-.489,7.969]]);
const smallEntry=roofed(rect(-4.92,7.31,-1.84,9.50),[[.011,-.136,4.918]]);
const sideLow=roofed(rect(-7.23,-11.80,-.92,-10.08),[[.019,.03,3.998]]);
const eastEntry=roofed([[20.73,-.84],[22.50,-.25],[23.22,.13],[23.02,.71],
 [22.27,.59],[21.17,3.32],[20.16,2.31]],[[.022,-1.693,7.459],[0,0,9.36]]);
const tx=14.96,ty=-8.37;
const towerFoot=rect(11.13,-11.76,18.75,-4.47);
const towerTop=rect(11.57,-11.56,18.42,-4.71);
const corniceRing=rect(11.42,-11.69,18.58,-4.53);
const shaft=taper(towerFoot,towerTop,groundNap+base,26.86);
const cornice=taper(towerTop,corniceRing,26.46,26.91);
function octagon(cx,cy,h,c){
 return [[-h+c,-h],[h-c,-h],[h,-h+c],[h,h-c],[h-c,h],[-h+c,h],[-h,h-c],[-h,-h+c]]
 .map(([u,v])=>[cx+u,cy+v]);
}
const spireFoot=octagon(tx,ty,3.15,.94);
const spireKnee=octagon(tx,ty,2.52,.98);
const spire=hull([...ring3(spireFoot,relative(26.84)),...ring3(spireKnee,relative(30.90)),
 [tx,ty,relative(49.41)]]);
const buttresses=[];
for(const [x,y,t] of [[-21.02,7.68,0],[-21.08,3.16,0],[-21.04,-5.46,0],[-20.45,-10.79,-1],
 [-13.40,-10.77,-1],[-6.85,-10.74,-1],[-7.02,8.34,1],[22.60,.37,0],
 [22.45,-2.81,0],[21.43,-4.66,0],[18.87,7.20,0],[17.24,8.73,1]]){
 const foot=rect(x-.39,y-.49,x+.39,y+.49);
 const top=rect(x-.31,y-t*.36-.36,x+.31,y-t*.36+.36);
 buttresses.push(taper(foot,top,groundNap+base,8.78));
}
const westNeedle=hull([...ring3(rect(-20.98,-1.78,-20.20,-.66),relative(17.68)),
 ...ring3(rect(-21.02,-1.58,-20.35,-.84),relative(20.24)),[-20.64,-1.20,relative(21.33)]]);
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}
const cuts=[archedRecess(-23.19,-1.12,0,1,1,0,2.10,.66,4.94,.67)];
for(const [xc,y,iy] of [[-17.52,8.06,-1],[-10.77,8.05,-1],[-4.32,8.1,-1],[2.21,9.55,-1],[8.76,9.59,-1],
 [-17.44,-10.51,1],[-10.74,-10.51,1],[-4.33,-10.46,1],[2.24,-11.81,1],[8.82,-11.78,1]]){
 for(const [x,hi] of [[xc-1.14,9.70],[xc,11.28],[xc+1.14,9.70]]){
  cuts.push(archedRecess(x,y,1,0,0,iy,.87,2.84,hi,.57));
 }
}
for(const [x,y,t,u] of [[22.31,-1.13,0,1],[21.39,2.37,-.59,.81],[21.64,-3.70,.57,.82]]){
 cuts.push(pointed(x,y,t,u,-u,t,1.50,5.21,12.98,.61));
}
for(const [x,y,t,u,ix,iy] of [[11.54,ty,0,1,1,0],[18.44,ty,0,1,-1,0],[tx,-11.65,1,0,0,1],[tx,-4.63,1,0,0,-1]]){
 for(const d of [-1.57,0,1.57]){
  cuts.push(archedRecess(x+t*d,y+u*d,t,u,ix,iy,.94,20.15,25.21,.68));
  if(iy===1||ix===-1)cuts.push(pointed(x+t*d,y+u*d,t,u,ix,iy,.78,11.9,17.87,.49));
 }
}
const detailed=union([nave,westGable,porch,choir,...sideGables,...sideEntries,eastChapel,sideChapel,backAtrium,
 sacristy,rearLink,smallEntry,sideLow,eastEntry,shaft,cornice,spire,westNeedle,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Willibrordkerk (Oegstgeest)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[22.83,-7],[23.95,-5.6],[24.18,-3.45],[24.31,-.34],[23.23,2.51],[20.12,7.88],[18.21,9.63],[15.98,9.95],[11.78,10.64],[7.54,10.76]],
 replacesBuildings:['NL.IMBAG.Pand.0579100000008328'],
 description:'Rooms-katholieke kerk van Jos Cuypers en Jan Stuyt, met kruisende zijkappen, oostelijk koor en de hoge toren naast de koorzijde.',
 realWorld:{address:'Rhijngeesterstraatweg 35, Oegstgeest',construction:'1900–1901',groundNapM:groundNap,ahnTopNapM:49.466,bagFootprintM2:868.896},
 sources:['https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0123.php',
  'https://commons.wikimedia.org/wiki/Category:Willibrordkerk_(Oegstgeest)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000008328','https://www.ahn.nl/ahn-viewer'],
}});
