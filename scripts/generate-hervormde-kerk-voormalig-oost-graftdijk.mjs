// Voormalige Hervormde Kerk, Oost-Graftdijk: zaalkerk, houten kloktoren,
// lisenen en steunberen en het lage houten bijgebouw. Alle maten in meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-voormalig-oost-graftdijk';
const origin = [116110,506546];
const angle = -2.02 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.77;
const base = -.46;
const z = nap => nap - groundNap;

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

const navePlanes = [[-.008,-1.017,10.755],[0,1.04,11.066]];
const walls = box(-7.62,-4.54,base,7.24,4.19,z(12));
const nave = solidRoof(walls,navePlanes);
const gableRims = [[-7.62,-7.19],[6.85,7.27]].map(([x0,x1]) =>
  solidRoof(box(x0,-4.54,base,x1,4.19,z(12)),navePlanes.map(([a,b,c]) => [a,b,c+.22])));
const rearPedestal = box(6.36,-.65,z(10.0),7.26,.34,z(11.25));

const vestry = solidRoof(box(.85,3.91,base,5.43,8.34,z(9)), [
  [0,.686,-1.827],[-.008,-.662,7.49],
]);
// Een lage doorgang loopt tussen het dwarse bijgebouw en de noordgevel.
const vestryLink = solidRoof(box(.85,3.97,base,5.43,5.60,z(9)), [[0,-.17,2.60]]);

const tx=-6.23,ty=-.14;
function square(r) {
  return [[tx-r,ty-r],[tx+r,ty-r],[tx+r,ty+r],[tx-r,ty+r]];
}
function octagon(r) {
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return [tx+r*Math.cos(a)/Math.cos(Math.PI/8),ty+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const tower = union([
  taper(8.9,square(1.33),14.97,square(1.27)),
  taper(14.86,square(1.264),15.08,square(1.42)),
]);
const steeple = union([
  taper(15.06,square(1.39),15.78,octagon(1)),
  taper(15.76,octagon(1),19.33,[[tx,ty]]),
]);

function face(x, y, nx, ny) {
  return (u,d) => [x + nx*d - ny*u, y + ny*d + nx*u];
}
function arch(at, width, sill, shoulder, head, depth, round = false) {
  const w = width/2;
  const cap=round ? Array.from({length:7},(_,i) => {
    const a=(i+1)*Math.PI/8;
    return [w*Math.cos(a),shoulder+(head-shoulder)*Math.sin(a)];
  }) : [[.56*w, head-.34*(head-shoulder)], [0,head], [-.56*w,head-.34*(head-shoulder)]];
  const profile = [[-w,sill],[w,sill],[w,shoulder], ...cap,[-w,shoulder]];
  const section = (d, drop) => profile.map(([u,h],i) => [...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.51,-.57), ...section(-depth,depth+.12)]);
}

function roundWindow(at,diameter,centre,depth) {
  const ring=(d,r,drop)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [...at(r*Math.cos(a),d),z(centre+r*Math.sin(a)-drop)];
  });
  return hull([...ring(.48,diameter/2,-.20),...ring(-depth,diameter/2-.06,depth+.26)]);
}

function support(x,y,nx,ny,w,depth,top) {
  const at=face(x,y,nx,ny);
  const pts=(d,nap)=>[-w/2,w/2].map(u=>[...at(u,d),z(nap)]);
  return hull([...pts(-.22,groundNap+base),...pts(depth,groundNap+base),...pts(depth,1.25),
    ...pts(depth-.10,1.92),...pts(depth-.10,top-.35),...pts(-.22,top)]);
}

const supports = [];
for (const x of [-6.83,-3.56,-.27,3.02,6.40]) supports.push(support(x,-4.54,0,-1,.91,.61,6.10));
for (const x of [-6.83,-3.53,-.94,6.41]) supports.push(support(x,4.19,0,1,.91,.61,6.11));
for (const [y,top] of [[-3.77,6.26],[-1.67,8.94],[1.25,8.69],[3.38,6.49]]) {
  supports.push(support(-7.62,y,-1,0,.91,.62,top));
}
for (const [y,top] of [[-3.75,6.35],[-1.34,9.43],[.93,9.62],[3.36,6.62]]) {
  supports.push(support(7.23,y,1,0,.91,.58,top));
}

const recesses = [
  arch(face(-7.62,-.17,-1,0),1.84,-.58,1.79,2.61,.39,true),
  arch(face(-7.62,-2.61,-1,0),.99,.43,2.03,2.13,.37),
  arch(face(-7.62,2.40,-1,0),.99,.43,2.03,2.13,.37),
  roundWindow(face(-7.62,-.16,-1,0),1.04,9.12,.34),
  roundWindow(face(-7.62,-2.67,-1,0),1.06,7.22,.34),
  roundWindow(face(-7.62,2.58,-1,0),1.06,7.21,.34),
  roundWindow(face(7.24,-.19,1,0),.97,8.40,.33),
  arch(face(7.24,-2.50,1,0),1.36,2.25,5.19,6.32,.42),
  arch(face(7.24,2.11,1,0),1.36,2.25,5.19,6.32,.42),
  arch(face(5.43,6.80,1,0),1.13,-.65,1.07,1.31,.33),
];

for (const [y,side] of [[4.19,1],[-4.54,-1]]) {
  for (const x of [-1.91,1.37,4.73]) {
    recesses.push(arch(face(x,y,0,side),1.50,1.80,4.65,5.80,.44));
  }
}
// De houten toren heeft twee galmgaten met ronde kop en een uurwerk per zijde.
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const panel=face(tx+1.30*nx,ty+1.30*ny,nx,ny);
  for (const u of [-.54,.54]) {
    recesses.push(arch((d,e)=>panel(d+u,e),.87,12.04,13.06,13.43,.26,true));
  }
  recesses.push(roundWindow(panel,.98,14.60,.32));
}

const body = union([nave,...gableRims,rearPedestal,vestry,vestryLink,tower,steeple,...supports]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Hervormde Kerk (voormalig) (Oost-Graftdijk)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-8.95,4.5],[-8.92,2.11],[-8.94,-1.18],[-8.96,-3.7],[-8.32,-5.22],
      [-5.3,-5.92],[-2.76,-5.82],[.80,-5.83],[4.36,-5.85],[7.1,-5.92],
      [8.52,-3.85],[8.46,-1.03],[8.5,2.62],[8.38,4.55],[7.3,5.43],[6.33,7.18],[6.35,8.91],
      [3.6,9.15],[1.82,9.16],[-.09,8.58],[-.09,5.3],[-3.2,5.58],[-5.67,5.55],[-7.87,5.42]],
    replacesBuildings:['NL.IMBAG.Pand.0365100000002739'],
    description:'Rechthoekige zaalkerk uit 1840 met spitsboogvensters, gepleisterde westgevel, houten kloktoren en noordelijke aanbouw.',
    realWorld:{
      construction:'1840',nationalMonument:17069,groundNapM:groundNap,naveRidgeNapM:10.94,
      spireTipNapM:19.33,spireAhnMaxNapM:19.25,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/17069',
      'https://www.erfgoedalkmaar.nl/kerkenvisies/hervormde-kerk-oost-graftdijk-kerkenpaspoort/',
      'https://www.reliplan.nl/over-reliplan/referenties/oost-graftdijk-nh-kerk-verkocht/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Oost-Graftdijk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000002739',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
