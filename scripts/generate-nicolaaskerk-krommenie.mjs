// Nicolaaskerk aan Kerkplein 1, Krommenie. In hoofdvorm herbouwd in 1658.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nicolaaskerk-krommenie';
const origin = [113007, 501542];
const angle = Math.atan2(-0.0576, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.263;
const base = 0;
const nap = z => z - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan, base, 38);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n], -nap(c)/n);
  }
  return solid;
}
function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

// Het lange schip heeft een kleine sprong aan de noordkant. Het dak van
// het smallere koor sluit aan op dezelfde nok en eindigt in drie schilden.
const navePlan = [[-18.95,-6.09],[10.88,-6.09],[10.86,5.55],[-7.93,5.55],
  [-7.93,5.82],[-18.95,5.82]];
const navePlanes = [[-0.017,-1.449,16.636],[0.014,1.595,18.004]];
const choirPlan = [[10.66,-4.58],[16.18,-4.58],[16.59,-4.44],[19.92,-2.49],
  [20.10,-1.96],[20.15,1.82],[19.83,2.25],[16.68,4.23],[10.66,4.24]];
const parts = [
  roofed(navePlan,navePlanes),
  roofed(choirPlan,[...navePlanes,[-0.913,-1.373,31.24],[-1.756,-0.040,45.95],[-1.011,1.594,34.866]]),
  roofed(rect(-19.06,-6.06,-18.54,5.80),navePlanes.map(([a,b,c])=>[a,b,c+.22])),
];

// De houten toren is vierkant en staat op het metselwerk van de westgevel.
const towerLower = rect(-18.91,-2.21,-14.26,2.05);
const tower = rect(-18.60,-2.05,-14.34,1.99);
const [tx,ty] = [-16.46,-0.05];
const cap = rect(-18.84,-2.28,-14.08,2.23);
const oct = (r,x=tx,y=ty) => circle([x,y],r,8,Math.PI/8);
const spireNap = 35.01;
parts.push(taper(towerLower,tower,12.79,18.43),
  prism(tower,nap(18.31),nap(24.12)),
  hull([...ring3(tower,nap(23.61)),...ring3(cap,nap(24.11)),...ring3(cap,nap(24.30))]),
  taper(cap,oct(1.59),24.27,25.89),
  taper(oct(1.585),oct(0.10,-16.31,-0.18),25.85,spireNap));

// Een schoorsteen aan de straatkant en het kleine daklicht op het koor.
parts.push(prism(rect(-17.88,-4.99,-16.97,-4.10),nap(9.11),nap(12.15)),
  taper(rect(-17.88,-4.99,-16.97,-4.1),rect(-17.94,-5.04,-16.91,-4.05),11.98,12.30));
const dormer = [[17.67,0.44],[19.08,0.47],[19.05,1.66],[17.71,1.71]];
parts.push(hull([...ring3(dormer,nap(10.91)),...ring3(dormer,nap(13.62)),
  [18.38,0.46,nap(14.03)],[18.38,1.68,nap(14.03)]]));

// Gemetselde steunberen met schuine afdekkingen. De buitenste punten
// liggen op de gemeten uitsteeksels van de BAG-contour.
function buttress([x,y],[nx,ny],width,depth,top) {
  function plan(d0,d1,half) {
    return [[d0,-half],[d1,-half],[d1,half],[d0,half]].map(([u,v])=>[
      x+nx*u-ny*v,y+ny*u+nx*v,
    ]);
  }
  return hull([...ring3(plan(-0.38,depth,width/2),base),
    ...ring3(plan(-0.33,depth,width/2),nap(top-1.11)),
    ...ring3(plan(-0.33,0.08,width/2-0.02),nap(top))]);
}
for(const [x,y,side,depth,top,w] of [
  [-18.60,5.82,1,.88,7.77,.59],[-15.08,5.82,1,.73,7.76,.59],[-11.02,5.82,1,.80,7.77,.59],
  [-7.68,5.75,1,.71,7.85,.523],[-4.08,5.55,1,.72,7.78,.59],[-.40,5.55,1,.77,7.79,.59],
  [3.29,5.55,1,.78,7.73,.59],[6.56,5.55,1,.82,7.77,.59],[10.64,5.55,1,.73,7.63,.45],
  [-18.64,-6.08,-1,.74,6.99,.59],[-14.99,-6.08,-1,.91,7.99,.59],
  [-11.00,-6.08,-1,.91,7.97,.59],[-7.57,-6.08,-1,.87,7.95,.59],[-4.01,-6.09,-1,.81,7.84,.59],
  [-.45,-6.09,-1,.80,7.87,.59],[3.16,-6.09,-1,.75,7.88,.59],[6.51,-6.09,-1,.71,7.87,.59],
  [10.62,-6.09,-1,.71,7.75,.52],[13.61,4.24,1,.71,8.88,.59],[16.39,4.24,1,.73,9.05,.59],
  [16.38,-4.50,-1,.69,9.14,.42],
]) parts.push(buttress([x,y],[0,side],w,depth,top));

for (const [x,y,nx,ny,w,d,top] of [
  [-18.95,5.63,-1,0,.68,1.09,7.22],[-18.95,1.80,-1,0,.68,1.151,14.35],
  [-18.95,-2.03,-1,0,.68,1.15,14.45],[-18.95,-5.75,-1,0,.68,1.16,7.12],
  [19.96,-2.21,.83,-.56,.54,.73,8.84],[19.96,2.00,.82,.57,.53,.73,8.72],
]) parts.push(buttress([x,y],[nx,ny],w,d,top));

// Hoofdingang met onderdorpel. Lage horizontale plinten liggen in het metselwerk.
parts.push(taper(rect(-19.81,-1.08,-18.63,1.03),rect(-19.69,-.99,-18.68,.94),groundNap,.59));
for(const [lo,hi,y,side] of [[-18.66,-8.04,5.82,1],[-7.39,10.43,5.55,1],[-18.45,10.45,-6.09,-1]]) {
  const lip=rect(lo,y-.15,hi,y+.15);
  const ledge=side>0 ? rect(lo,y-.21,hi,y-.05) : rect(lo,y+.05,hi,y+.21);
  parts.push(hull([...ring3(ledge,nap(1.26)),...ring3(lip,nap(1.61)),...ring3(lip,nap(1.73))]));
}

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
function recess([x,y],[nx,ny],profile,depth=0.36) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(0.54,-0.78),...rim(-depth,1.6*depth)]);
}
const windows=[];
for(const [x,y,side] of [
  [-16.82,5.82,1],[-13.06,5.82,1],[-9.37,5.82,1],[-5.87,5.55,1],[-2.25,5.55,1],
  [1.50,5.55,1],[4.92,5.55,1],[8.65,5.55,1],
  [-16.81,-6.09,-1],[-13.03,-6.09,-1],[-9.27,-6.09,-1],[-5.80,-6.09,-1],
  [-2.27,-6.09,-1],[1.38,-6.09,-1],[4.82,-6.09,-1],[8.58,-6.09,-1],
]) windows.push(recess([x,y],[0,side],arch(1.74,2.02,7.32,1.24),.46));
for(const [x,y,nx,ny,w,h] of [
  [20.12,-.07,1,0,1.47,8.72],[18.29,3.21,.547,.837,1.39,8.74],
  [18.33,-3.48,.526,-.851,1.36,8.60],
]) windows.push(recess([x,y],[nx,ny],arch(w,2.14,h,1.06),.46));

windows.push(recess([-19.06,-.02],[-1,0],arch(1.99,.62,3.48,.76,true),.56),
  recess([-19.06,-.04],[-1,0],arch(.96,6.79,9.03,.39,true),.42),
  recess([-19.06,-.04],[-1,0],arch(.97,12.62,14.87,.44,true),.43));
for(const [y,h] of [[-3.98,6.68],[3.83,6.92]]) {
  windows.push(recess([-19.06,y],[-1,0],arch(.77,5.31,h,.37,true),.29));
}
for(const [x,y,nx,ny] of [[-18.6,ty,-1,0],[-14.34,ty,1,0],[tx,-2.05,0,-1],[tx,1.99,0,1]]) {
  for(const u of [-.66,.66]) {
    windows.push(recess([x-ny*u,y+nx*u],[nx,ny],arch(.94,21.64,23.64,.52,true),.42));
  }
  windows.push(recess([x,y],[nx,ny],[[-.91,18.69],[.91,18.69],[.91,20.56],[-.91,20.56]],.18),
    recess([x,y],[nx,ny],circle([0,19.61],.74,24),.33));
}
windows.push(recess([19.06,1.02],[1,0],arch(.79,12.34,13.50,.24,true),.28));

const church=union(parts).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Controle gesloten bouwvolume: '+JSON.stringify(
    church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const slopes=downFaces(church,base);
if(slopes.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(slopes));

await writeLandmark({
  slug,base,nodes:[['building:nicolaaskerk',church]],
  catalog:{
    name:'Nicolaaskerk (Krommenie)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22,0],[-22,5],[-22,-5],[-18,8],[-14,8],[-10,8],[-5,8],[0,8],
      [10,8],[14,7],[18,6],[22,3],[23,0],[22,-4],[18,-6],[0,-9],[-5,-9],[-15,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000001740'],
    description:'Laatgotische zaalkerk, met driezijdig koor, steunberen en houten vierkante toren op de westgevel.',
    realWorld:{referenceGroundMetresAboveNap:groundNap,estimatedSpireMetresAboveNap:spireNap},
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001740',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.monumenten.nl/monument/39968',
      'https://www.hgc-krommenie.nl/protestante-kerk-nicolaaskerk/',
      'https://www.openmonumentendag.nl/monument/nicolaaskerk-6/',
      'https://commons.wikimedia.org/wiki/Category:Nicolaaskerk,_Krommenie',
      'https://www.deorkaan.nl/grote-beurt-voor-nicolaaskerk-krommenie-dak-restauratie/',
    ],
  },
});
