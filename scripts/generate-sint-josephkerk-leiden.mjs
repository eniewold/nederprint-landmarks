import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='sint-josephkerk-leiden';
const origin=[94403,464344];
const angle=-2.8*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.25;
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



const longRoof=[[1.723,0,27.121],[-1.725,.001,28.804]];
const nave=roofed(rect(-10.25,-27.88,11.38,22.72),longRoof);
const front=roofed(rect(-7.07,-31.08,7.66,-27.63),[[1.718,.012,21.253],[-1.733,-.008,22.217]]);
const choir=roofed([[-4.23,22.35],[5.3,22.35],[4.8,29.9],[-3.97,29.75]],
  [[1.731,.01,12.184],[-1.727,-.001,14.216],[0,-1.69,62.98]]);
const crossRoof=[[0,1.726,-1.356],[0,-1.724,53.42]];
const transept=roofed(rect(-7.47,10.48,8.48,21.41),crossRoof);
const aisles=[
 roofed([[-12.67,-27.55],[-8.75,-27.55],[-8.75,11.46],[-12.15,11.15],[-12.31,1.91],
   [-12.39,-2.77],[-12.51,-9.98],[-12.47,-14.71]],[[.208,-.001,8.492]]),
 roofed(rect(9.85,-23.9,13.49,8.04),[[-.188,-.001,8.466]]),
 roofed([[-15.2,11.28],[-7.38,10.96],[-7.4,20.80],[-14.99,20.68],[-15.22,20.24]],
   [[.01,1.722,-13.686],[-.003,-1.722,40.781]]),
 roofed(rect(8.13,10.95,15.95,20.45),[[-.008,1.712,-13.509],[-.001,-1.715,40.666]])
];
const courtyard=[
 roofed(rect(10.55,-25.5,23.60,-11.27),[[-.02,.007,4.429]]),
 roofed(rect(10.31,-12.1,15.80,11.50),[[-.02,.007,4.429]]),
 roofed(rect(4.14,6.64,24.90,31.72),[[0,0,4.92]]),
 roofed([[20.13,5.88],[24.93,3.28],[25.26,31.70],[20.15,31.80]],[[1.242,-.005,-20.06],[-1.244,.004,37.015]]),
 roofed(rect(-5.74,22.24,4.95,29.98),[[0,0,5.82]]),
 roofed(rect(-12.57,19.96,-8.23,22.93),[[0,0,6.9]]),
 roofed(rect(8.29,19.19,13.45,23.43),[[0,0,6.92]]),
 roofed(rect(9.93,8.07,13.38,12),[[0,0,6.92]]),
 roofed(rect(2.90,29.56,6.3,32.04),[[0,0,4.92]]),
 roofed(rect(-13.73,-2.24,-12.05,1.92),[[.192,-.003,6.43]]),
 roofed(rect(-13.74,-14.29,-12.12,-10.59),[[.369,-.052,8.132]]),
 roofed(rect(-12.67,-27.55,-9.36,-23.68),[[.031,1.703,53.101],[-.009,-1.76,-35.873]])
];
const rectCentered=(x,y,w,d=w)=>rect(x-w/2,y-d/2,x+w/2,y+d/2);
const manorRoof=[[1.662,0,-17.05],[-1.60,0,50.57],[0,1.64,74.18],[0,-1.63,-23.50],[0,0,13.70]];
const parsonage=[
 roofed(rect(12.74,-36.95,23.80,-23.07),[[1.714,.02,-12.643],[0,1.647,69.295],[-1.68,0,53.7],[0,0,13.70]]),
 roofed(rect(17.95,-38.30,25.04,-23.25),[[1.476,.19,-11.308],[-1.664,.065,52.977],[.008,1.618,70.447],[0,0,13.70]]),
 roofed(rect(14.55,-29.12,24.93,-20.17),manorRoof),
 roofed(rect(15.42,-23.44,24.95,-15.94),[[1.657,.013,-17.025],[-1.664,-.02,47.929],[.018,-1.691,-17.686],[0,0,12.30]]),
 roofed(rect(11.9,-28.61,16.3,-24.12),[[0,0,11.13]])
];
const towerFoot=rect(6.86,-31.00,13.75,-23.40);
const towerTop=rect(7.21,-30.59,13.13,-23.71);
const cornice=rectCentered(10.09,-27,7.14,7.29);
const spireFoot=rectCentered(10.09,-27,6.24,6.40);
const tower=[
 taper(towerFoot,towerTop,groundNap+base,35.10),
 taper(towerTop,cornice,34.98,35.91),
 taper(cornice,spireFoot,35.91,36.42),
 hull([...ring3(spireFoot,relative(36.25)),[10.10,-27.02,relative(52.86)]])
];
const riderX=.66,riderY=16.09;
const riderFoot=rectCentered(riderX,riderY,3.37,3.72);
const rider=[
 prism(riderFoot,relative(24.70),relative(29.0)),
 roofed(riderFoot,[[0,.236,27.308]],relative(28.23)),
 hull([...ring3(rectCentered(riderX,riderY,2.50,2.70),relative(30.39)),[riderX,riderY,relative(36.08)]])
];
const dormers=[];
for(const y of [-20.94,-13.60,-6.11,1.25,8.04]){
 for(const sign of [-1,1]){
  const x=.49+sign*5.87;
  dormers.push(roofed(rectCentered(x,y,2.75,1.35),[[0,1.15,20.42-1.15*y],[0,-1.15,20.42+1.15*y]],relative(12.70)));
 }
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.35*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.35*r]];
 return hull(p.flatMap(([u,z],i)=>[-.46,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.46))])));
}
const cuts=[pointed(.28,-31.10,1,0,0,1,5.31,6.52,15.27,.62),
 pointed(.30,-31.09,1,0,0,1,3.6,.19,4.90,.69)];
for(const x of [8.52,10.09,11.66]){
 cuts.push(pointed(x,-30.58,1,0,0,1,.96,31.45,34.25,.78));
}
for(const y of [-20.28,-14.11,-7.95,-1.55,4.96]){
 cuts.push(archedRecess(-12.59,y,0,1,1,0,1.39,2.51,5.25,.55));
}
const detailed=union([nave,front,choir,transept,...aisles,...courtyard,...parsonage,...tower,...rider,...dormers]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Sint-Josephkerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-7,-32.32],[-3,-32.47],[1,-32.64],[5,-32.70],[-13.65,-22.3],[-13.75,-17.6],[-15.0,-11.47],[-14.83,6.1]],
 replacesBuildings:['NL.IMBAG.Pand.0546100000021201'],
 description:'Expressionistische basiliek aan de Herensingel met hoge vierkante klokkentoren, rijzige kerkspits, steile langskap en aangesloten pastorie.',
 realWorld:{address:'Herensingel 3, Leiden',monuments:[515023,515024],construction:'1924–1925',groundNapM:groundNap,ahnTopNapM:52.832,bagFootprintM2:2239.856},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/515023','https://monumentenregister.cultureelerfgoed.nl/monumenten/515024','https://commons.wikimedia.org/wiki/Category:Herensingelkerk,_Leiden','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000021201','https://www.ahn.nl/ahn-viewer'],
}});
