import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='sint-hildegardis-sint-antonius-rotterdam';
const origin=[92789,439226];
const angle=-15.81*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.14;
const base=-.73;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(55)));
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




const naveProfile=[[-.003,1.26,16.486],[-.003,-1.272,24.091]];
const nave=roofed(rect(-22.07,-1.943,4.77,8.67),naveProfile);
const northAisle=roofed(rect(-25.61,7.40,-1.03,12.338),[[0,-.607,14.175],[0,0,9.85]]);
const southAisle=roofed(rect(-25.61,-6.356,-.85,-.91),[[.001,.625,10.644],[0,0,9.82]]);
const choir=roofed([[4.16,-1.97],[19.65,-1.946],[24.41,.77],[24.39,4.74],[20.57,8.58],[4.32,8.68]],
 [[.004,1.261,16.495],[-.003,-1.272,24.09],[-.971,-.789,41.937],[-.843,.861,34.378],[-1.28,0,45.68]]);
const northTransept=roofed([[-1.83,3.8],[8.49,3.80],[8.32,16.99],[8.33,17.74],[-.775,17.734],
 [-.772,16.95],[-1.78,16.969]],[[1.271,.009,15.41],[-1.259,.019,24.821]]);
const southTransept=roofed([[-1.85,3.16],[8.48,3.15],[8.285,-11.05],[8.271,-11.794],[-.821,-11.807],
 [-.821,-11.036],[-1.826,-11.029]],[[1.272,-.008,15.475],[-1.272,-.008,25.027]]);
const northGable=roofed(rect(-.846,17.33,8.34,17.824),[[1.272,0,15.64],[-1.26,0,25.22]]);
const southGable=roofed(rect(-.814,-11.891,8.262,-11.49),[[1.272,0,15.67],[-1.272,0,25.27]]);
const choirNorthAisle=roofed(rect(8.24,7.97,19.92,12.30),[[-.005,-.635,14.483]]);
const choirSouthAisle=roofed(rect(8.35,-5.923,20.60,-1.70),[[-.004,.678,10.811]]);
const northChapels=roofed([[8.22,11.67],[20.26,11.72],[20.66,13.50],[19.88,16.953],[8.28,16.991]],
 [[0,-1.129,25.849],[.004,1.157,-7.27],[-1.194,.069,29.769]]);
const southChapels=roofed([[8.13,-11.074],[20.486,-11.084],[20.981,-11.969],[21.94,-10.318],[22.33,-7.83],
 [20.40,-5.53],[8.21,-5.277]],[[-.003,1.092,18.738],[-.008,-1.046,.808],[-.808,.531,29.768]]);
const rearSouthWing=roofed([[19.22,-11.10],[20.49,-11.1],[20.98,-11.97],[25.35,-11.97],[25.8,.743],
 [24.42,.77],[19.67,-1.52]], [[-.008,0,2.629]]);
const rearNorthWing=roofed([[18.15,9.23],[24.394,4.75],[26.70,4.75],[26.68,16.92],
 [24.44,16.94],[24.44,17.576],[21.08,17.602],[21.082,16.928],[18.88,16.976]], [[-.008,0,2.628]]);
const rearNorthHall=roofed(rect(20.24,9.27,26.688,16.92),[[.017,1.092,-6.632],[.001,-1.134,23.328]]);
const backLinks=[
 roofed(rect(19.21,-3.69,22.26,-1.69),[[-.048,1.333,9.361]]),
 roofed(rect(18.22,8.35,20.79,11.96),[[-1.194,.069,29.769],[0,0,8.80]]),
 roofed(rect(-4.52,-10.85,-.54,-6.23),[[.024,.066,2.63]]),
 roofed(rect(-4.69,12.29,-.73,16.85),[[.021,.019,1.839]]),
];
const frontPorch=roofed(rect(-30.458,.13,-24.39,5.86),[[.006,1.504,3.557],[-.007,-1.533,12.396]]);
const frontSouth=roofed(rect(-27.356,-5.81,-24.45,-1.54),[[-.081,-1.306,-.478],[-.031,1.374,10.746]]);
const frontNorth=roofed([[-26.65,7.57],[-28.065,8.78],[-28.101,10.55],[-26.85,11.78],[-24.98,11.80],[-24.36,8.54]],
 [[.504,1.525,5.565],[1.241,-1.011,49.3],[0,0,8.38]]);
const frontSouthGable=roofed(rect(-25.66,-6.35,-18.48,-1.75),[[1.366,.025,43.8],[-1.327,.03,-14.216],[.001,1.38,18.894]]);
const frontNorthGable=roofed(rect(-26.67,6.12,-18.47,12.34),[[1.314,-.066,43.149],[-1.396,-.023,-15.44],[.001,-1.381,27.241]]);
const tc=[-21.51,2.94];
const towerFoot=rect(-25.76,-1.03,-17.35,6.93);
const towerTop=rect(-25.49,-.855,-17.58,6.74);
const tower=taper(towerFoot,towerTop,groundNap+base,19.62);
const baseSpire=roofed(towerTop,[[2.074,-.014,69.193],[-1.984,.173,-18.439],
 [-.051,2.615,21.812],[-.112,-2.512,35.468],[0,0,27.45]],relative(19.50));
function ring(cx,cy,r,n=10){
 return Array.from({length:n},(_,i)=>[cx+r*Math.cos((i+.5)*2*Math.PI/n),cy+r*Math.sin((i+.5)*2*Math.PI/n)]);
}
const lanternFoot=ring(...tc,1.91,8), lanternTop=ring(...tc,1.78,8), corniceRing=ring(...tc,1.885,8);
const stem=taper(ring(...tc,1.91,8),lanternFoot,18.79,29.80);
const lantern=taper(lanternFoot,lanternTop,29.69,33.18);
const mainCornice=taper(ring(...tc,1.773,8),corniceRing,32.96,33.21);
const needle=hull([...ring3(ring(...tc,1.859,8),relative(33.18)),[...tc,relative(48.53)]]);
const frontalGables=[];
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
 const edge=(d,w)=>[-w,w].map(t=>[tc[0]+d*nx-t*ny,tc[1]+d*ny+t*nx]);
 frontalGables.push(hull([...ring3([...edge(1.0,.49),...edge(1.59,.49)],relative(33.01)),
 [tc[0]+1.54*nx,tc[1]+1.54*ny,relative(34.84)],
 [tc[0]+.99*nx,tc[1]+.99*ny,relative(34.43)]]));
}
const sideTurrets=[];
for(const [x,y,z] of [[-24.65,-.44,29.15],[-24.48,6.57,28.96]]){
 const stem=ring(x,y,1.30,11),plate=ring(x,y,1.46,11);
 sideTurrets.push(prism(stem,base,relative(22.83)),
 taper(ring(x,y,1.286,11),plate,22.61,22.87),
 hull([...ring3(ring(x,y,1.428,11),relative(22.846)),[x,y,relative(z)]]));
}
const buttresses=[];
for(const [x,y,ny,h] of [[-18.50,-6.35,-1,7.0],[-13.28,-6.36,-1,7.0],[-8.23,-6.35,-1,7.0],
 [-18.50,12.33,1,7.1],[-13.28,12.33,1,7.1],[-8.23,12.33,1,7.1],
 [10.22,-11.08,-1,7.3],[14.70,-11.08,-1,7.3],[18.89,-11.08,-1,7.3],
 [10.23,16.99,1,7.3],[14.72,16.99,1,7.3],[18.93,16.97,1,7.3],
 [.10,17.73,1,15.01],[7.42,17.73,1,15.02],[.13,-11.79,-1,15.03],
 [7.39,-11.79,-1,15.03]]){
 buttresses.push(taper(rect(x-.42,y-.52,x+.42,y+.52),
 rect(x-.35,y-.32-ny*.34,x+.35,y+.32-ny*.34),groundNap+base,h));
}
function pointed(x,y,tx,ty,ix,iy,width,sill,head,depth){
 const radius=width/2;
 const arch=[[-radius,sill],[radius,sill],[radius,head-1.42*radius],[.56*radius,head-.57*radius],
 [0,head],[-.56*radius,head-.57*radius],[-radius,head-1.42*radius]];
 return hull(arch.flatMap(([u,z],i)=>[-.3,depth].map(d=>[x+u*tx+d*ix,y+u*ty+d*iy,
  relative(i<2?z:z-1.14*(d+.3))])));
}
function roundCut(x,y,center,r,depth){
 const shape=Array.from({length:24},(_,i)=>[r*Math.cos(i*Math.PI/12),r*Math.sin(i*Math.PI/12)]);
 return hull(shape.flatMap(([u,z])=>[-.32,depth].map(d=>[x+d,y+u,relative(center+z-1.15*(d+.32))])));
}
const cuts=[pointed(-30.45,3.00,0,1,1,0,2.59,-.76,4.68,.64),
 roundCut(-25.64,2.97,13.23,2.16,.54)];
for(const ny of [-1,1]){
 const edge=ny>0?12.346:-6.353,highEdge=ny>0?8.673:-1.945;
 for(const x of [-21.06,-15.87,-10.75,-5.35]){
  cuts.push(pointed(x,edge,1,0,0,-ny,1.67,2.18,7.10,.48),
   pointed(x,highEdge,1,0,0,-ny,1.59,9.62,14.05,.51));
 }
 const sideEdge=ny>0?17.815:-11.879;
 cuts.push(pointed(3.76,sideEdge,1,0,0,-ny,4.45,4.68,17.56,.74));
 for(const x of [10.72,14.78,18.56]){
  cuts.push(pointed(x,ny>0?16.985:-11.077,1,0,0,-ny,1.80,2.51,7.81,.49));
 }
}
for(const [x,y,tx,ty,ix,iy] of [[24.405,2.76,0,1,-1,0],[22.77,-.32,.81,.58,-.58,.81],[22.40,6.70,-.70,.71,-.71,-.70]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.63,7.21,15.12,.53));
}
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(pointed(tc[0]+1.675*nx,tc[1]+1.675*ny,-ny,nx,-nx,-ny,.82,30.29,32.59,.43));
}
const ridgeBase=roofed(ring(3.47,2.94,1.22,8),[[0,0,21.56]],relative(17.50));
const dormers=[];
for(const [x,y,z,axis] of [[-16.04,-.10,17.90,"x"],[-10.14,.28,18.42,"x"],[-15.98,5.86,17.91,"x"],
 [-9.55,5.97,17.81,"x"],[14.18,5.85,17.74,"x"],[13.61,-.39,17.66,"x"],
 [6.14,12.76,18.45,"y"],[1.46,-6.12,18.61,"y"]]){
 const shape=rect(x-.68,y-.64,x+.68,y+.64);
 const top=axis==="x"?[[1.55,0,z-1.55*x],[-1.55,0,z+1.55*x]]:
 [[0,1.55,z-1.55*y],[0,-1.55,z+1.55*y]];
 dormers.push(roofed(shape,top,relative(z-3.23)));
}
const detailed=union([nave,northAisle,southAisle,choir,northTransept,southTransept,northGable,southGable,choirNorthAisle,
 choirSouthAisle,northChapels,southChapels,rearSouthWing,rearNorthWing,rearNorthHall,...backLinks,frontPorch,
 frontSouth,frontNorth,frontSouthGable,frontNorthGable,tower,baseSpire,stem,lantern,mainCornice,needle,
 ridgeBase,...dormers,...frontalGables,...sideTurrets,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Sint-Hildegardis & Sint-Antonius (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-30.90,6.43],[-31.19,3.29],[-31.05,.22],[-28.34,-2.12],[-28.30,-4.88],
 [-27.8,-6.89],[-24.29,-7.35],[-21.70,-7.36],[-18.94,-7.33],[-16.75,-7.31]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000634234'],
 description:'Neogotische kruisbasiliek met een achtzijdige lantaarn en naaldspits, twee ronde hoektorentjes, dwarskappen en lage koorkapellen.',
 realWorld:{address:'Hildegardisstraat 50, Rotterdam',construction:'1890–1892, voltooid in 1905',monumentId:'524372',groundNapM:groundNap,ahnTopNapM:48.154,bagFootprintM2:1305.297},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/524372',
 'https://www.johannesparochie.nl/onze-parochie/franciscus-en-clara/gebouw','https://commons.wikimedia.org/wiki/Category:Hildegardiskerk_(Rotterdam)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000634234','https://www.ahn.nl/ahn-viewer'],
}});
