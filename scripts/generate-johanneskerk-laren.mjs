// Johanneskerk in Laren, het schip, de consistorie uit 1926 en de westtoren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johanneskerk-laren';
const origin = [143817, 474369];
const axis = Math.atan2(-0.0345,1);
const xAxis = [Math.cos(axis),Math.sin(axis)];
const groundNap = 5.51;
const base = 0;
const nap = z => z-groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,36);
  for(const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return solid;
}
function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}
function ledge(lower,upper,lo,hi,top) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi)),...ring3(upper,nap(top))]);
}

// Zaalkerk met rechte oostelijke gevel, na het verdwijnen van het koor.
const roofPlanes = [[0.019,1.439,20.519],[-0.024,-1.363,11.924]];
const churchParts = [
  roofed([[-11.66,-6.84],[12.66,-6.84],[12.66,.89],[6.14,.91],[1.46,1.03],[-8.50,1.05],
    [-8.50,-5.51],[-11.66,-5.48]],roofPlanes),
  roofed(rect(12.38,-6.84,12.70,.895),roofPlanes.map(([a,b,c])=>[a,b,c+.25])),
];

// Alleen de zichtbare consistorie en aangebouwde dienstruimte zijn gerealiseerd.
churchParts.push(
  roofed([[1.46,.90],[6.15,.88],[6.16,6.53],[1.46,6.53]],
    [[0.971,-0.023,6.968],[-0.988,0.013,13.743]]),
  roofed(rect(-3.48,2.52,1.67,6.51),[[0.007,0.006,8.331]]),
  roofed([[-7.84,3.83],[-6.94,3.83],[-6.94,5.62],[-3.40,5.62],[-3.40,6.52],[-7.84,6.52]],
    [[0.005,0.015,7.63]]),
  roofed(rect(1.46,1.06,2.33,2.81),[[0.013,0.002,8.37]]),
  prism(rect(1.49,.78,2.35,1.71),nap(6.65),nap(15.85)),
  ledge(rect(1.49,.78,2.35,1.71),rect(1.44,.73,2.40,1.76),15.70,15.91,16.08)
);

function buttress([x,y],[nx,ny],width,depth,top) {
  function plan(d0,d1,half) {
    return [[d0,-half],[d1,-half],[d1,half],[d0,half]].map(([u,v])=>[
      x+nx*u-ny*v,y+ny*u+nx*v,
    ]);
  }
  return hull([...ring3(plan(-.31,depth,width/2),base),
    ...ring3(plan(-.28,depth,width/2),nap(top-.83)),
    ...ring3(plan(-.28,.04,width/2-.02),nap(top))]);
}
for(const x of [-10.99,-7.12,-2.61,1.91,6.44,11.84]) {
  churchParts.push(buttress([x,-6.83],[0,-1],.57,.23,10.06));
}
for(const x of [-7.90,-4.40,-.11,4.26,8.70,12.05]) {
  churchParts.push(buttress([x,x>6.2?.90:1.04],[0,1],.56,.36,9.98));
}
churchParts.push(ledge(rect(-11.56,-6.79,12.55,-6.58),rect(-11.56,-7.03,12.55,-6.58),
  7.16,7.53,7.61));
churchParts.push(taper(rect(-1.41,-7.31,.45,-6.55),rect(-1.31,-7.14,.35,-6.58),5.51,5.83));

// De gemetselde westtoren verspringt boven de eerste geleding en krijgt
// afgeschuinde hoeken aan de klokkenverdieping.
const [tx,ty]=[-11.06,-2.77];
function chamfer(x0,y0,x1,y1,d) {
  return [[x0+d,y0],[x1-d,y0],[x1,y0+d],[x1,y1-d],[x1-d,y1],[x0+d,y1],[x0,y1-d],[x0,y0+d]];
}
const towerFoot=[[-13.71,-5.44],[-8.43,-5.55],[-8.45,-.04],[-13.59,.045]];
const towerLow=rect(-13.57,-5.38,-8.51,-.055);
const towerMid=rect(-13.49,-5.19,-8.63,-.31);
const belfry=chamfer(-13.41,-5.11,-8.70,-.34,.83);
const belfryCap=chamfer(-13.57,-5.29,-8.55,-.15,.87);
const spireNap = 33.71;
const oct=(r,x=tx,y=ty)=>circle([x,y],r,8,Math.PI/8);
const towerParts=[
  taper(towerFoot,towerLow,groundNap,11.84),
  taper(towerLow,towerMid,11.70,12.47),
  prism(towerMid,nap(12.36),nap(18.04)),
  ledge(towerMid,rect(-13.69,-5.39,-8.43,-.11),17.57,18.05,18.23),
  taper(towerMid,belfry,18.11,18.67),
  prism(belfry,nap(18.53),nap(25.17)),
  ledge(belfry,belfryCap,24.76,25.18,25.42),
  taper(belfryCap,oct(1.68),25.40,26.49),
  taper(oct(1.67),oct(.087,-11.09,-3.04),26.45,spireNap),
];
towerParts.push(buttress([-13.42,-.01],[-.65,.76],.82,.33,11.91),
  buttress([-13.55,-5.33],[-.67,-.74],.79,.31,12.01));

function arch(width,foot,head,rise,round=false) {
  const h=width/2;
  const outline=[[-h,foot],[h,foot]];
  for(let i=0;i<=12;i++) {
    const a=Math.PI*i/12;
    const c=Math.cos(a);
    const shape=round ? Math.sin(a) : (1-Math.abs(c))**.68;
    outline.push([h*c,head-rise*(1-shape)]);
  }
  return outline;
}
const pane=(w,lo,hi)=>[[-w/2,lo],[w/2,lo],[w/2,hi],[-w/2,hi]];
function recess([x,y],[nx,ny],profile,depth=0.36) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(.55,-.81),...rim(-depth,1.61*depth)]);
}

const naveWindows=[];
for(const [x,w,low,z] of [[-9.08,1.36,7.53,9.96],[-4.92,1.52,7.57,10.06],
  [4.25,1.57,7.57,10.08],[9.18,1.63,7.55,10.05]]) {
  naveWindows.push(recess([x,-6.84],[0,-1],arch(w,low,z,.80),.43));
}
naveWindows.push(recess([-.48,-6.85],[0,-1],arch(2.04,5.73,9.45,1.08),.24),
  recess([-.48,-6.85],[0,-1],arch(1.53,5.78,8.25,.55,true),.56));
for(const [x,y,w,low,z] of [[-6.12,1.05,1.61,7.58,10.02],[-2.13,1.05,1.45,7.50,9.96],
  [8.12,.90,1.49,7.52,9.99],[10.78,.90,1.46,7.45,9.95]]) {
  naveWindows.push(recess([x,y],[0,1],arch(w,low,z,.68),.34));
}
naveWindows.push(recess([12.70,-3.62],[1,0],pane(.23,13.86,14.73),.20),
  recess([12.70,-3.09],[1,0],pane(.23,13.86,14.73),.20),
  recess([3.81,6.53],[0,1],pane(1.90,6.64,8.03),.36),
  recess([-1.26,6.51],[0,1],pane(1.89,6.31,7.52),.31),
  recess([6.15,3.77],[1,0],pane(1.26,6.42,7.59),.31));

const towerWindows=[
  recess([-13.67,ty],[-1,0],arch(1.69,8.32,11.53,1.13),.44),
  recess([-13.67,ty],[-1,0],arch(1.67,5.66,7.43,.44,true),.56),
  recess([-13.52,ty],[-1,0],arch(1.77,12.80,17.38,1.41),.30),
];
for(const [x,y,nx,ny] of [[-13.41,ty,-1,0],[-8.70,ty,1,0],[tx,-5.11,0,-1],[tx,-.34,0,1]]) {
  for(const u of [-.61,.61]) {
    towerWindows.push(recess([x-ny*u,y+nx*u],[nx,ny],arch(.80,20.31,23.89,.53,true),.44));
  }
  towerWindows.push(recess([x,y],[nx,ny],circle([0,24.56],.55,24),.32));
}
for(const [y,side] of [[-5.19,-1],[-.31,1]]) {
  towerWindows.push(recess([tx,y],[0,side],arch(1.91,12.70,17.57,1.40),.24),
    recess([tx,y],[0,side],arch(.71,12.94,16.53,.39),.45));
}
for(const [x,y,nx,ny] of [[-12.99,-4.70,-.707,-.707],[-9.12,-4.69,.707,-.707],
  [-12.99,-.75,-.707,.707],[-9.11,-.74,.707,.707]]) {
  towerWindows.push(recess([x,y],[nx,ny],arch(.72,20.45,23.43,.43,true),.32));
}

const church = union(churchParts).subtract(union(naveWindows));
const tower = union(towerParts).subtract(union(towerWindows));
const nodes = [['building:kerk',church],['building:toren',tower]];
for(const [name,solid] of nodes) {
  if(solid.status()!=='NoError'||solid.decompose().length!==1||solid.genus()!==0) {
    throw new Error(name+' is geen gesloten bouwdeel: '+JSON.stringify(
      solid.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
  }
  const slopes=downFaces(solid,base);
  if(slopes.length) throw new Error(name+' neerwaartse vlakken: '+JSON.stringify(slopes));
}
const printSolid=union([church,tower]);
if(printSolid.status()!=='NoError'||printSolid.decompose().length!==1) {
  throw new Error('Verwacht één gesloten verbonden printvolume.');
}
const slopes=downFaces(printSolid,base);
if(slopes.length) throw new Error('Neerwaartse vlakken in de gezamenlijke STL: '+JSON.stringify(slopes));

await writeLandmark({
  slug,base,nodes,
  catalog:{
    name:'Johanneskerk (Laren)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14,-7],[-10,-8],[-5,-8],[0,-8],[5,-8],[10,-8],[14,-7],[14,-3],[14,1],
      [10,2],[8,4],[7,7],[4,8],[0,8],[-4,8],[-8,8],[-12,4],[-16,3]],
    replacesBuildings:['NL.IMBAG.Pand.0417100000007338','NL.IMBAG.Pand.0417100000010243'],
    description:'Eenbeukige laatgotische Johanneskerk met rechte oostgevel, consistorie uit 1926 en drievoudig gelede westtoren.',
    realWorld:{referenceGroundMetresAboveNap:groundNap,estimatedSpireMetresAboveNap:spireNap},
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0417100000007338',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0417100000010243',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.monumenten.nl/monument/23951',
      'https://www.monumenten.nl/monument/23952',
      'https://www.pglaren-eemnes.nl/johanneskerk/',
      'https://zoek.officielebekendmakingen.nl/gmb-2026-156674.html',
      'https://laren.bestuurlijkeinformatie.nl/Document/View/2e995641-39c8-4ba2-bea8-dfc066ece77d',
      'https://commons.wikimedia.org/wiki/Category:Johanneskerk,_Laren',
    ],
  },
});
