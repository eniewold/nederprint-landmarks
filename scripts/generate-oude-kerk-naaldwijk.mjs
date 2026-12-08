import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='oude-kerk-naaldwijk';
const origin=[74049,445612];
const angle=5.55*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.79;
const base=-.80;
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



const nave=roofed(rect(-18.47,-7.92,2.50,8.17),[[.013,-1.304,21.956],[-.018,1.282,20.939]]);
const choir=roofed([[2.27,-5.95],[16.65,-5.72],[22.22,-5.85],[24.28,-5.19],[26.54,-2.36],
 [26.76,-1.34],[26.73,1.35],[26.49,2.27],[24.75,4.57],[24.13,5.28],[21.59,6.49],[2.27,6.47]],
 [[-.038,-1.309,22.315],[.014,1.345,20.993],[-1.013,1.022,42.688],[-1.34,-.296,49.515],[-.708,-1.166,36.437]]);
const southernAisle=roofed(rect(-24.63,-9.66,-2.14,-5.53),[[-.011,1.182,21.12]]);
const southWest=roofed(rect(-24.89,-9.66,-17.69,-2.78),[[-.011,1.182,21.12],[-.05,-1.478,4.614]]);
const northernAisle=roofed(rect(-18.62,6.44,-2.21,10.43),[[.011,-.894,19.272]]);
const northWest=roofed(rect(-25.10,4.02,-18.05,10.43),[[-.014,-1.381,22.977],[.015,1.715,1.948]]);
const northPorch=roofed(rect(-25.08,9.76,-18.39,12.58),[[-.002,.006,4.297]]);
const stair=roofed(rect(-26.15,9.34,-24.99,10.43),[[1.279,-.018,38.039]]);
const transeptSouth=roofed(rect(-2.22,-14.60,6.12,.99),[[2.152,-.018,16.847],[-2.115,-.001,26.131]]);
const transeptNorth=roofed(rect(-2.28,-.45,6.08,15.53),[[-2.122,-.005,26.266],[2.174,.019,16.763]]);
const gableSouth=roofed(rect(-2.23,-14.72,6.13,-13.99),[[2.152,-.018,17.13],[-2.115,-.001,26.43]]);
const gableNorth=roofed(rect(-2.30,14.95,6.10,15.64),[[-2.122,-.005,26.54],[2.174,.019,17.06]]);
const annexSouth=roofed(rect(16.65,-11.45,21.40,-5.40),[[1.227,.018,-10.548],[-1.451,-.04,41.101]]);
const annexNorth=roofed(rect(6.07,6.03,11.43,11.55),[[.007,1.323,-.665],[-.014,-1.38,22.974]]);
const annexGable=roofed(rect(6.07,8.76,11.47,11.56),[[-1.41,.161,21.536],[1.428,.074,-2.282]]);
const towerFoot=rect(-25.11,-2.90,-17.58,4.45);
const towerTop=rect(-24.99,-2.91,-17.64,4.36);
const tower=taper(towerFoot,towerTop,groundNap+base,29.52);
const towerRoof=roofed(rect(-25.18,-3.39,-17.55,4.47),[
 [-.04,-1.963,36.572],[1.952,-.001,78.157],[.063,2.029,37.33],[-1.937,.018,-4.342]],relative(29.20));
const eave=taper(rect(-24.96,-2.89,-17.68,4.33),rect(-25.19,-3.42,-17.53,4.50),28.51,29.23);
const finial=taper(rect(-21.61,.02,-20.88,.75),rect(-21.45,.17,-21.03,.59),35.34,38.18);
const rx=2.58,ry=.85;
function ring(cx,cy,r){return Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
});}
const riderFoot=ring(rx,ry,1.06);
const riderCap=ring(rx,ry,1.30);
const rider=[
 prism(riderFoot,relative(17.8),relative(24.34)),
 taper(riderFoot,riderCap,23.70,24.38),
 hull([...ring3(riderCap,relative(24.38)),[rx,ry,relative(29.25)]])
];
const buttresses=[];
for(const [x,w] of [[-16.36,1.03],[-11.545,1.05],[-6.75,1.07]]){
 buttresses.push(taper(rect(x-w/2,-11.04,x+w/2,-9.43),rect(x-w*.43,-9.94,x+w*.43,-9.42),groundNap+base,9.55));
}
for(const [x,w] of [[-16.505,1.07],[-11.62,1.08],[-6.60,1.0]]){
 buttresses.push(taper(rect(x-w/2,10.22,x+w/2,11.47),rect(x-w*.44,10.20,x+w*.44,10.61),groundNap+base,9.44));
}
for(const [x,w] of [[9.64,.98],[13.34,.98]]){
 buttresses.push(taper(rect(x-w/2,-6.84,x+w/2,-5.62),rect(x-w*.41,-6.20,x+w*.41,-5.59),groundNap+base,10.71));
}
for(const [x,w] of [[13.33,1],[17.205,.87],[21.095,.97]]){
 buttresses.push(taper(rect(x-w/2,6.33,x+w/2,7.40),rect(x-w*.42,6.31,x+w*.42,6.78),groundNap+base,10.61));
}
for(const [x,y,ux,uy] of [[24.68,-5.32,.56,-.83],[26.93,-1.95,.93,-.33],
 [26.97,1.90,.96,.29],[24.63,5.16,.65,.76]]){
 const z=groundNap+base;
 const footprint=[[x-ux*.73-uy*.48,y-uy*.73+ux*.48],[x+ux*.73-uy*.48,y+uy*.73+ux*.48],
 [x+ux*.73+uy*.48,y+uy*.73-ux*.48],[x-ux*.73+uy*.48,y-uy*.73-ux*.48]];
 const head=footprint.map(([a,b])=>[a-ux*.53,b-uy*.53]);
 buttresses.push(taper(footprint,head,z,11.23));
}
for (const [y,low,high] of [[-14.60,-15.60,-13.39],[15.51,14.15,16.65]]){
 for (const x of [-1.76,5.59]){
  buttresses.push(taper(rect(x-.52,low,x+.52,high),rect(x-.47,y-.27,x+.47,y+.27),groundNap+base,11.25));
 }
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}
const cuts=[pointed(1.93,-14.72,1,0,0,1,3.38,4.99,16.95,.69),
  pointed(1.93,15.65,1,0,0,-1,3.34,4.95,16.89,.69),
  pointed(-25.11,.54,0,1,1,0,2.53,1.75,5.68,.78)];
for (const x of [-21.08,-14.02,-9.46,-4.65]){
 cuts.push(pointed(x,-9.66,1,0,0,1,2.32,3.29,8.90,.62));
 cuts.push(pointed(x,10.40,1,0,0,-1,2.22,3.35,8.72,.59));
}
for (const x of [7.77,11.58,15.16,19.21]){
 if(x<17)cuts.push(pointed(x,-5.91,1,0,0,1,1.98,3.72,10.66,.58));
 cuts.push(pointed(x,6.49,1,0,0,-1,2.20,3.76,10.76,.58));
}
for(const [x,y,tx,ty] of [[26.75,0,0,1],[25.97,3.08,-.63,.78],[25.92,-3.30,.60,.80]]){
 const [ix,iy]=[-ty,tx];
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.77,4.48,10.61,.60));
}
for (const z of [16.12,24.75]){
 for(const d of [-.80,.80]){
  cuts.push(archedRecess(-25.04,.55+d,0,1,1,0,.91,z-2.90,z,.53));
  if(z>20)cuts.push(archedRecess(-17.63,.55+d,0,1,-1,0,.91,z-2.90,z,.53));
  cuts.push(archedRecess(-21.23+d,-2.90,1,0,0,1,.91,z-2.90,z,.53));
  cuts.push(archedRecess(-21.23+d,4.37,1,0,0,-1,.91,z-2.90,z,.53));
 }
}
const detailed=union([nave,choir,southernAisle,southWest,northernAisle,northWest,northPorch,stair,
 transeptSouth,transeptNorth,gableSouth,gableNorth,annexSouth,annexNorth,annexGable,tower,towerRoof,eave,finial,...rider,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Oude Kerk (Naaldwijk)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-26.54,-8.40],[-26.45,-5.46],[-26.52,-2.54],[-26.73,1.3],[-26.7,4.75],[-27.5,7.8],[-27.6,11.88],[-20.8,-11.24],[-14.28,-12.02]],
 replacesBuildings:['NL.IMBAG.Pand.1783100000023662'],
 description:'Gotische kruiskerk aan het Wilhelminaplein, met ingebouwde westtoren, polygonale koorsluiting, dwarsarmen en een slanke vieringsruiter.',
 realWorld:{address:'Wilhelminaplein 5, Naaldwijk',monument:30168,construction:'middeleeuws; herbouw 15e eeuw',groundNapM:groundNap,ahnTopNapM:39.413,bagFootprintM2:1049.893},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30168','https://www.openmonumentendag.nl/monument/oude-kerk-16/','https://www.oudekerk-naaldwijk.nl/geschiedenis.html',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000023662','https://www.ahn.nl/ahn-viewer'],
}});
