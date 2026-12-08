import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='visserskapel-noordwijk';
const origin=[89641,473222];
const angle=-15.84*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=6.50;
const base=-.90;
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



const rearChurch=roofed(rect(-7.49,-13.04,10.05,9.81),[[1.331,-.004,25.705],[-1.33,0,29.166]]);
const rearGable=roofed(rect(-7.61,-13.11,10.09,-12.80),[[1.331,-.004,25.78],[-1.33,0,29.24]]);
const chapelOutline=[[-11.12,6.91],[-8.98,11.02],[-9.42,15.46],[-6.23,19.38],
 [-1.27,19.49],[8.37,19.69],[11.37,16.83],[11.72,15.99],[11.80,12.45],
 [12.26,10.90],[13.74,7.56],[9.81,7.44],[8.78,8.91],[-7.93,8.88]];
const chapel=roofed(chapelOutline,[[.03,-1.276,38.88],[-.044,1.286,3.131],[-1.367,-.112,31.757],
 [.94,.944,12.07],[1.421,.014,27.172],[1.017,-.960,39.03],[-.817,-1.05,41.369]]);
const westAisle=roofed([[-13.86,-14.78],[-9.23,-14.78],[-9.24,-13.52],[-5.85,-13.52],[-5.81,8.45],
 [-7.3,9.26],[-9.43,11.55],[-10.50,10.92],[-11.1,7.01],[-11.06,-5.68],[-13.1,-5.69],
 [-13.1,-7.72],[-13.89,-7.72]],[[.005,-.003,10.821]]);
const westAnnex=roofed(rect(-8.69,-13.53,-5.82,-7.88),[[.029,.006,13.502]]);
const eastAisle=roofed([[8.66,-13.43],[8.75,-17.35],[11.36,-19.94],[13.71,-17.06],
 [13.73,-9.44],[13.0,-9.43],[13.0,-7.71],[13.73,-7.71],[13.75,7.57],[14.70,8.52],
 [12.07,11.08],[9.70,10.10],[8.65,7.55]],[[-.013,.001,10.981]]);
const eastService=roofed([[9.45,7.11],[13.72,7.40],[14.23,8.55],[12.68,10.31],[9.43,10.12]],
 [[-.60,.593,13.227],[.92,-.94,15.04]]);
const belvedere=roofed([[8.82,9.26],[10.61,8.92],[12.44,10.11],[12.61,12.0],[10.35,12.38],
 [8.52,10.51]],[[.959,1.053,-4.457],[-1.015,-1.087,40.296],[-1.282,.731,24.416],[0,0,17.74]]);
const cx=1.05, cy=14;
const bellTowerFoot=rect(cx-2.4,cy-2.04,cx+2.42,cy+2.37);
const bellTowerCornice=rect(cx-2.62,cy-2.19,cx+2.64,cy+2.53);
const bellTower=prism(bellTowerFoot,relative(15.90),relative(21.86));
const squareTop=taper(bellTowerFoot,bellTowerCornice,21.45,22.02);
const lantern=(r)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
});
const lanternFoot=lantern(1.63);
const lanternCap=lantern(1.88);
const bellBase=taper(lantern(2.07),lanternFoot,21.79,22.82);
const bellStage=prism(lanternFoot,relative(22.60),relative(25.70));
const bellCap=taper(lanternFoot,lanternCap,25.36,25.82);
const bellRoof=hull([...ring3(lantern(1.84),relative(25.79)),...ring3(lantern(1.46),relative(26.65)),
 ...ring3(lantern(.79),relative(27.58)),[cx,cy,relative(28.14)]]);
const cornerPiers=[];
for(const [x,y,t] of [[6.73,19.69,0],[2.97,19.63,0],[-.84,19.52,0],[-4.59,19.43,0],
 [11.77,16.67,1],[-9.47,15.87,-1],[-9.67,11.24,-1],[12.24,12.01,1]]){
 const u=t===0?.45:.60, v=t===0?.68:.49;
 const foot=rect(x-u,y-v,x+u,y+v), top=rect(x-u*.88,y-v*.70,x+u*.88,y+v*.70);
 cornerPiers.push(taper(foot,top,groundNap+base,t===0?13.99:12.95));
}
const rearGallery=roofed(rect(-9.24,-13.54,10.00,-12.84),[[-.013,.001,10.981]]);
const cuts=[archedRecess(1.05,19.59,1,0,0,-1,1.83,6.44,10.6,.72)];
for(const x of [-2.7,1.06,4.91])cuts.push(archedRecess(x,19.56,1,0,0,-1,1.99,10.91,16.38,.60));
for(const [x,y,tx,ty,ix,iy] of [[10.31,17.86,.71,-.70,-.70,-.71],[-7.44,17.98,.65,.76,.76,-.65],
 [-9.39,13.45,0,1,1,0],[11.76,14.20,0,1,-1,0]]){
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.83,10.07,16.01,.70));
}
for(const y of [-10.26,-5.08,.14,5.25]){
 cuts.push(archedRecess(-7.49,y,0,1,1,0,1.53,12.05,16.89,.43));
 cuts.push(archedRecess(10.05,y,0,1,-1,0,1.53,12.01,16.82,.42));
}
cuts.push(archedRecess(.95,-13.12,1,0,0,1,2.38,11.38,20.06,.62));
function oculus(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:16},(_,i)=>{
 const a=i*Math.PI/8,u=r*Math.cos(a);
 return [-.27,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(z+r*Math.sin(a)-1.12*(d+.27))]);
 }).flat());
}
cuts.push(oculus(cx,cy+2.37,1,0,0,-1,20.70,.69,.32));
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(cx+1.50*c,cy+1.50*s,-s,c,-c,-s,.71,23.31,25.30,.30));
}
const model=union([rearChurch,rearGable,chapel,westAisle,westAnnex,eastAisle,eastService,belvedere,
 bellTower,squareTop,bellBase,bellStage,bellCap,bellRoof,rearGallery,...cornerPiers]).subtract(union(cuts));
const church=new Manifold(model.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Visserskapel en Kerk aan Zee (Noordwijk)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-7.4,20.49],[-4.61,21.70],[-1.2,21.76],[2.5,21.82],[6.68,21.82],[10.15,20.92],[12.0,18.75],[13.39,17.48]],
 replacesBuildings:['NL.IMBAG.Pand.0575100000003188'],
 description:'Visserskapel aan de Hoofdstraat met kloktorentje, steunberen en rondboogvensters, verbonden met de hogere Kerk aan Zee uit 1928.',
 realWorld:{address:'Hoofdstraat 96, Noordwijk',monument:30769,construction:'Visserskapel 1647; Kerk aan Zee 1928',groundNapM:groundNap,ahnTopNapM:28.438,bagFootprintM2:830.3},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30769','https://pkn-noordwijk.nl/algemeen/overige-gebouwen/kerk-aan-zee/',
  'https://commons.wikimedia.org/wiki/Category:Kapel_aan_Zee_(Noordwijk)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0575100000003188','https://www.ahn.nl/ahn-viewer'],
}});
