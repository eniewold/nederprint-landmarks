import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='heilige-joannes-de-dooperkerk-pijnacker';
const origin=[89606,448465];
const angle=22.27*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.06;
const base=-.71;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(65)));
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




const mainPlanes=[[-.002,-1.382,20.531],[0,1.389,21.88]];
const nave=roofed(rect(-17.86,-5.19,21.075,4.59),mainPlanes);
const northAisle=roofed(rect(-17.57,3.98,7.60,8.69),[[-.004,-.928,13.681]]);
const southAisle=roofed(rect(-17.57,-9.41,7.50,-4.40),[[-.004,.882,14.276]]);
const northChoirAisle=roofed(rect(14.20,3.51,21.04,8.72),[[-.008,-.883,13.436]]);
const southChoirAisle=roofed(rect(14.19,-9.37,16.63,-4.34),[[-.004,.882,14.276]]);
const northTransept=roofed(rect(6.11,.71,14.68,11.55),[[1.398,-.001,5.626],[-1.42,-.011,34.988]]);
const southTransept=roofed(rect(6.31,-12.46,14.46,.76),[[1.397,-.012,5.601],[-1.413,.011,34.874]]);
const gableEnds=[
 roofed(rect(6.09,11.22,14.69,11.64),[[1.398,0,5.90],[-1.42,0,35.27]]),
 roofed(rect(6.29,-12.54,14.49,-12.13),[[1.397,0,5.98],[-1.413,0,35.30]]),
];
const apseCentre=[20.90,-.62];
const angles=Array.from({length:11},(_,n)=>-Math.PI/2+n*Math.PI/10);
const apseArc=angles.map(a=>[apseCentre[0]+4.30*Math.cos(a),apseCentre[1]+4.32*Math.sin(a)]);
const apseOutline=[[20.26,-4.94],...apseArc,[20.26,3.70]];
const apse=roofed(apseOutline,[...mainPlanes,...[-60,-30,0,30,60].map(d=>{
 const a=d*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a);
 return [-1.04*nx,-1.04*ny,18.89+1.04*(nx*apseCentre[0]+ny*apseCentre[1])];
})]);
const northAnnex=roofed(rect(.37,8.49,6.52,11.56),[[.008,-.027,4.84],[1.247,-.1,2.398]]);
const secondaryBay=roofed(rect(-16.79,8.39,-12.35,10.38),[[-.007,-.123,2.978]]);
const turretX=-20.07,turretY=-.45;
function towerFoot(half){
 return rect(turretX-half,turretY-half,turretX+half,turretY+half);
}
function octagon(half,clip){
 return [[-half+clip,-half],[half-clip,-half],[half,-half+clip],[half,half-clip],
  [half-clip,half],[-half+clip,half],[-half,half-clip],[-half,-half+clip]]
  .map(([u,v])=>[turretX+u,turretY+v]);
}
const towerLower=taper(towerFoot(3.57),towerFoot(3.51),groundNap+base,14.22);
const lowerCornice=taper(towerFoot(3.505),towerFoot(3.67),13.87,14.23);
const towerUpper=taper(towerFoot(3.449),towerFoot(3.426),14.11,30.50);
const upperCornice=taper(towerFoot(3.424),towerFoot(3.70),30.12,30.62);
const spireFoot=taper(octagon(3.685,.23),octagon(2.76,.96),30.60,35.42);
const spireNeedle=hull([...ring3(octagon(2.792,.978),relative(35.16)),[turretX,turretY,relative(57.86)]]);
function polygon(cx,cy,rx,ry,n){
 return Array.from({length:n},(_,i)=>[cx+rx*Math.cos(i*2*Math.PI/n),cy+ry*Math.sin(i*2*Math.PI/n)]);
}
const westNorthFoot=[[-17.42,4.19],[-18.94,5.02],[-19.28,6.52],[-18.72,7.66],[-17.53,8.18],[-16.81,8.67],[-16.17,4.20]];
const westSouthFoot=[[-17.34,-5.07],[-18.72,-5.93],[-19.09,-7.30],[-18.56,-8.52],[-17.24,-9.42],[-16.21,-6.10]];
const westNorth=roofed(westNorthFoot,[[1.039,-.578,29.1],[.792,.854,16.115],[-.455,-.50,3.11],[0,0,7.91]]);
const westSouth=roofed(westSouthFoot,[[.932,-.648,19.027],[.81,.823,27.65],[-.57,.14,.07],[0,0,7.94]]);
const stairFoot=polygon(-20.23,-4.34,1.09,1.25,10);
const stairTower=prism(stairFoot,base,relative(14.52));
const stairCap=hull([...ring3(polygon(-20.23,-4.34,1.09,1.25,10),relative(14.49)),[-20.22,-4.34,relative(17.23)]]);
const tinyNorthPassage=roofed(rect(-17.68,2.65,-16.50,5.15),[[0,-.19,7]]);
const ribs=[];
for(const [x,y,t] of [[-13.92,-9.49,-1],[-9.51,-9.48,-1],[-5.11,-9.49,-1],[-.63,-9.48,-1],[3.58,-9.49,-1],
 [-13.84,8.73,1],[-9.47,8.74,1],[-5.09,8.74,1],[-.75,8.74,1],[4.12,8.74,1],
 [6.64,-12.49,-1],[14.12,-12.50,-1],[6.40,11.58,1],[14.32,11.58,1],[20.80,3.78,1],[20.80,-4.94,-1]]){
 ribs.push(taper(rect(x-.39,y-.53,x+.39,y+.53),rect(x-.30,y-.33-t*.32,x+.30,y+.33-t*.32),groundNap+base,7.11));
}
const cuts=[archedRecess(-23.639,-.44,0,1,1,0,2.70,-.82,5.81,.61)];
for(const [x,y,t,u,ix,iy] of [[-23.46,-.45,0,1,1,0],[-16.65,-.45,0,1,-1,0],[-20.06,-3.873,1,0,0,1],[-20.06,2.974,1,0,0,-1]]){
 for(const d of [-1.62,1.62]){
  cuts.push(archedRecess(x+t*d,y+u*d,t,u,ix,iy,1.32,24.45,29.23,.62));
 }
 for(const d of [-2.27,-.78,.78,2.27]){
  cuts.push(archedRecess(x+t*d,y+u*d,t,u,ix,iy,.75,21.20,22.64,.35));
 }
}
for(const x of [-15.01,-11.67,-7.89,-3.50,.95,4.39]){
 cuts.push(archedRecess(x,-9.414,1,0,0,1,1.15,1.22,5.75,.48),
 archedRecess(x,8.692,1,0,0,-1,1.15,1.25,5.72,.47),
 archedRecess(x,-5.187,1,0,0,1,1.19,9.82,13.54,.48),
 archedRecess(x,4.594,1,0,0,-1,1.19,9.85,13.57,.48));
}
for(const y of [-12.51,11.61]){
 const iy=-Math.sign(y);
 cuts.push(archedRecess(10.43,y,1,0,0,iy,2.69,8.0,15.92,.67));
 for(const x of [7.85,13.07])cuts.push(archedRecess(x,y,1,0,0,iy,1.03,1.31,5.45,.42));
}
for(const deg of [-72,-48,-24,0,24,48,72]){
 const a=deg*Math.PI/180, nx=Math.cos(a),ny=Math.sin(a), x=apseCentre[0]+4.28*nx,y=apseCentre[1]+4.30*ny;
 cuts.push(archedRecess(x,y,-ny,nx,-nx,-ny,.75,12.08,14.05,.34));
 if(deg%48===0)cuts.push(archedRecess(x,y,-ny,nx,-nx,-ny,1.18,7.34,11.70,.47));
}
const detailed=union([nave,northAisle,southAisle,northChoirAisle,southChoirAisle,northTransept,southTransept,
 ...gableEnds,apse,northAnnex,secondaryBay,towerLower,lowerCornice,towerUpper,upperCornice,spireFoot,spireNeedle,westNorth,westSouth,
 stairTower,stairCap,tinyNorthPassage,...ribs]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Heilige Joannes de Dooperkerk (Pijnacker)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-24.73,4.07],[-24.65,1.50],[-24.71,-.33],[-24.62,-2.27],[-24.67,-4.23],[-22.50,-5.56],[-18.42,-10.03],[-14.68,-10.34],[-10.53,-10.37]],
 replacesBuildings:['NL.IMBAG.Pand.1926100000478287'],
 description:'Neoromaanse kruisbasiliek van A.C. Bleijs met zijbeuken, een ronde apsis met dwerggalerij, en de centrale klokkentoren met ingesnoerde spits.',
 realWorld:{address:'Oostlaan 36, Pijnacker',construction:'1891–1892',monumentId:'525173',groundNapM:groundNap,ahnTopNapM:57.016,bagFootprintM2:836.535},
 sources:['https://www.monumenten.nl/monument/525173','https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0137.php',
  'https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_-_Pijnacker_-_20390045_-_RCE.jpg',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1926100000478287','https://www.ahn.nl/ahn-viewer'],
}});
