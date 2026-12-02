// Noorderkerk, Kleine Noord 32 in Hoorn. Dakvlakken uit 3D BAG en AHN.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'noorderkerk-hoorn';
const origin = [132423, 517367];
const axis = Math.atan2(0.413, 1);
const xAxis = [Math.cos(axis), Math.sin(axis)];
const base = 0;
const groundNap = 1.22;
const nap = z => z - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan, base, 32);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n], -nap(c)/n);
  }
  return solid;
}

function taper(lower, upper, lo, hi) {
  return hull([...ring3(lower, nap(lo)), ...ring3(upper, nap(hi))]);
}

// De westgevel volgt de straat; de drie afzonderlijke nokken lopen schuin
// weg van het Kleine Noord en kruisen op de dwarse kap.
const halls = [
  [-25.44,14.78],[-25.30,14.10],[-24.38,14.10],[-22.84,8.99],
  [-21.81,5.42],[-20.78,1.99],[-20.465,2.08],[-19.74,-0.34],[-20.01,-0.42],
  [-19.08,-3.65],[-18.76,-4.53],
  [-15.09,-14.70],[-14.72,-14.67],[-14.69,-14.09],[-12.29,-14.12],
  [1.94,-13.80],[9.246,-13.788],[8.995,-4.49],[9.29,10.47],[9.34,14.99],[8.60,15.021],[-0.07,15.301],[-21.70,14.85],
];
function hallSection(from, to, end, planes) {
  return roofed(halls,planes).intersect(prism(rect(-27,from,end,to),base,32));
}

const northPlanes = [[-0.031,1.376,2.291],[0.064,-1.365,32.266]];
const middlePlanes = [[-0.017,1.515,16.589],[0.059,-1.514,20.608]];
const southPlanes = [[-0.034,1.575,31.525],[0.036,-1.535,5.999]];
const crossPlanes = [[1.516,0,12.554],[-1.506,-0.004,24.641]];
const parts = [
  hallSection(5.83,16,4.35,northPlanes),
  hallSection(-4.37,6.45,4.43,middlePlanes),
  hallSection(-15,-3.95,4.34,southPlanes),
  roofed(halls,crossPlanes).intersect(prism(rect(-2.28,-15,10.50,16),base,32)),
];

// Vijfzijdig koor met drie schilden en een laag portaal aan de zuidoostkant.
const choir = [[4.05,-4.49],[23.53,-4.48],[24.30,-4.53],[26.64,-3.71],
  [27.53,-3.16],[28.886,-0.644],[28.752,1.691],[27.449,4.405],
  [26.735,4.736],[24.559,5.564],[19.565,5.745],[9.40,6.08],[4.02,6.19]];
parts.push(roofed(choir,[[0.007,1.544,16.992],[-0.013,-1.497,20.342],
  [-0.611,1.343,31.58],[-1.428,0.516,51.861],[-1.194,-0.955,47.71]]));
parts.push(roofed([[27.20,-3.03],[29.34,-4.55],[30.607,-2.826],[28.49,-1.58]],
  [[0.297,0.433,-2.779],[-0.344,-0.486,14.18]]));
parts.push(roofed([[9.06,5.67],[16.43,5.73],[16.516,10.365],[9.255,10.466]],
  [[-0.001,-1.123,17.514],[0.01,0,10.33]]));

// De scheve westwand heeft per beuk een afgedekte top en gemetselde penanten.
const streetX = y => y>2 ? -20.779-0.307*(y-1.99) : -20.68-0.324*(y-1.99);
function streetPoint(y) {
  const x = streetX(y);
  return [x,y];
}
const streetNormal = [-0.955,-0.298];
const northWallY = x => 14.80+(x+24)*0.018;
const sideNormal = [0,1];

function buttress([x,y],[nx,ny],width,depth,top) {
  function plan(d0,d1,half) {
    return [[d0,-half],[d1,-half],[d1,half],[d0,half]].map(([u,v])=>[
      x+nx*u-ny*v,y+ny*u+nx*v,
    ]);
  }
  return hull([...ring3(plan(-0.49,depth,width/2),base),
    ...ring3(plan(-0.41,depth,width/2),nap(top-1.20)),
    ...ring3(plan(-0.41,0.02,width/2-0.05),nap(top))]);
}

for (const x of [-24.43,-21.78,-16.60,-11.41,-6.20,-0.47,8.98]) {
  const y = x>2 ? 15.05 : northWallY(x);
  parts.push(buttress([x,y],sideNormal,x===-24.43?0.86:0.73,0.86,x>4?9.56:11.03));
}
for (const [y,w,d,z] of [[13.97,.91,.92,10.94],[5.84,.85,.85,12.85],
  [-4.16,.94,.98,13.07],[-13.33,.89,.73,10.07]]) {
  parts.push(buttress(streetPoint(y),streetNormal,w,d,z));
}
for (const [x,y,nx,ny,w,d,top] of [
  [9.28,14.67,1,0,0.74,0.98,9.43],
  [18.91,-4.50,0,-1,.78,.85,11.63],[23.89,-4.51,0,-1,.76,.80,11.61],
  [26.97,-3.54,.56,-.83,.77,.85,10.49],[28.73,-.91,.90,-.43,.78,.84,10.39],
  [28.79,2.05,.96,.26,.81,.92,10.44],[27.09,4.55,.59,.81,.76,.84,10.67],
  [24.17,5.57,.05,1,.75,.86,11.25],[19.18,5.76,0,1,.77,.82,11.35],
]) parts.push(buttress([x,y],[nx,ny],w,d,top));

// Beklede achthoekige voet, galmlantaarn en ingesnoerde naaldspits.
const [tx,ty] = [-17.43,0.75];
const oct = (r) => circle([tx,ty],r,8,Math.PI/8);
const spireNap = 29.93;
parts.push(taper(oct(1.82),oct(1.67),15.30,20.95),
  taper(oct(1.67),oct(1.43),20.80,21.42),
  prism(oct(1.36),nap(21.28),nap(24.26)),
  taper(oct(1.35),oct(1.66),23.67,24.29),
  taper(oct(1.63),oct(0.91),24.27,25.69),
  taper(oct(0.91),oct(0.055),25.62,spireNap));

// De wijzerplaat hangt haaks op de westgevel. Haar beugel is verstevigd
// met een schuine voet zodat het klokhuis in de STL blijft dragen.
const [kx,ky] = streetPoint(1.22);
const clockBody = rect(kx-1.64,ky-.66,kx+.33,ky+.48);
parts.push(hull([...ring3(rect(kx+.42,ky-.38,kx+.71,ky+.33),nap(12.96)),
  ...ring3(clockBody,nap(15.58)),...ring3(clockBody,nap(17.00))]),roofedClock());
function roofedClock() {
  const [a,b]=[kx-1.64,kx+.31];
  return hull([...ring3(rect(a,ky-.66,b,ky+.48),nap(16.93)),
    [(a+b)/2,ky-.66,nap(17.46)],[(a+b)/2,ky+.48,nap(17.46)]]);
}

function pointed(width, foot, head, rise) {
  const h=width/2;
  const outline=[[-h,foot],[h,foot],[h,head-rise]];
  for(let i=1;i<=5;i+=1) {
    const t=i/5;
    outline.push([h*Math.cos(t*Math.PI/2),head-rise+rise*(.42*t+.58*Math.sin(Math.PI*t/2))]);
  }
  for(let i=outline.length-2;i>=2;i-=1) outline.push([-outline[i][0],outline[i][1]]);
  return outline;
}

function recess([x,y],[nx,ny],profile,depth=0.36) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(0.62,-0.82),...rim(-depth,1.61*depth)]);
}

const windows=[];
for(const [y,low,top,width] of [[-8.37,2.85,15.71,2.79],[0.65,7.43,16.65,3.55],[10.61,4.44,15.09,3.03]]) {
  windows.push(recess(streetPoint(y),streetNormal,pointed(width,low,top,width*.42),.43));
}
for(const [y,w,foot,head,rise,depth] of [[.63,2.91,1.42,6.31,1.45,.64],
  [-8.59,1.81,1.26,3.77,.86,.27],[10.62,1.90,1.29,3.76,.86,.29]]) {
  windows.push(recess(streetPoint(y),streetNormal,pointed(w,foot,head,rise),depth));
}

for(const x of [-19.23,-13.95,-8.77,-3.45,4.40]) {
  windows.push(recess([x,northWallY(x)],sideNormal,pointed(2.31,3.79,9.96,1.12),.41));
}
windows.push(recess([4.29,-13.80],[0,-1],pointed(3.84,5.64,15.45,2.02),.44));

for(const [x,y,nx,ny,w,head] of [
  [16.56,-4.5,0,-1,2.08,9.34],[21.50,-4.48,0,-1,2.26,9.34],
  [25.43,-4.12,.333,-.943,1.48,9.25],[28.09,-2.14,.86,-.51,1.42,9.26],
  [28.81,.59,1,.05,1.61,9.34],[28.11,3.56,.86,.51,1.49,9.25],
  [25.74,5.11,.375,.927,1.44,9.20],[21.71,5.68,0,1,2.26,9.39],
  [17.36,5.78,0,1,1.70,9.38],
]) windows.push(recess([x,y],[nx,ny],pointed(w,3.12,head,.88),.42));
for(const [x,y,nx,ny] of [[13.48,10.407,0,1],[16.46,7.28,1,0],[16.49,8.96,1,0]]) {
  windows.push(recess([x,y],[nx,ny],pointed(1.08,2.15,4.94,.37),.29));
}
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const sh=1.36*Math.cos(Math.PI/8);
  windows.push(recess([tx+nx*sh,ty+ny*sh],[nx,ny],pointed(.76,21.55,23.91,.45),.33));
}
windows.push(recess([kx-.64,ky-.66],[0,-1],circle([0,16.18],.63,24),.20),
  recess([kx-.64,ky+.48],[0,1],circle([0,16.18],.63,24),.20));

const church=union(parts).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Controle gesloten bouwvolume: '+JSON.stringify(
    church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const overhangs=downFaces(church,base);
if(overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug,base,nodes:[['building:noorderkerk',church]],
  catalog:{
    name:'Noorderkerk (Hoorn)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27,16],[-20,17],[-15,17],[-10,17],[-5,17],[0,17],[5,17],
      [18,8],[21,7],[26,7],[31,3],[31,0],[31,-5],[26,-6],[20,-6],[-16,-16],[-23,-6],[-25,7]],
    replacesBuildings:['NL.IMBAG.Pand.0405100000538083'],
    description:'Gotische driebeukige hallenkerk met drie scheve westtopgevels, uithangende klok, achthoekige dakruiter en vijfzijdig koor.',
    realWorld:{referenceGroundMetresAboveNap:groundNap,estimatedSpireMetresAboveNap:spireNap},
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000538083',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/22452',
      'https://www.openmonumentendag.nl/monument/noorder-of-olv-kerk/',
      'https://commons.wikimedia.org/wiki/Category:Noorderkerk,_Hoorn',
    ],
  },
});
