// Hervormde kerk of Nicolaaskerk in Hauwert, met twee ongelijke dwarspanden.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-hauwert';
const origin = [135569,524528];
const angle = Math.atan2(0.1504,1);
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -0.86;
const base = 0;
const nap = z => z-groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,24);
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return solid;
}

function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

// De westelijke zaal en het rechte koor verschillen in breedte, maar delen de noklijn.
const hallRoof = [[-0.007,1.446,11.690],[-0.034,-1.391,9.228]];
const nave = roofed([[-11.48,-5.13],[-1.40,-5.13],[-1.40,4.10],[-11.33,4.10],
  [-11.33,1.79],[-11.48,1.79]],hallRoof);
const choir = roofed(rect(-1.68,-4.59,13.20,2.94),hallRoof);
const northRoof = [[1.226,0.021,5.392],[-1.299,0.031,9.456]];
const northWing = roofed(rect(-0.88,2.87,3.83,6.83),northRoof);
const southRoof = [[1.622,-0.056,6.657],[-1.393,0.09,10.598]];
const southWing = roofed([[-1.83,-7.79],[4.07,-7.79],[4.07,-4.52],[-1.83,-4.52]],southRoof);

const details = [nave,choir,northWing,southWing];

// Smalle opstaande gemetselde fronten aan het koor en beide dwarspanden.
const raised = (planes,extra) => planes.map(([a,b,c])=>[a,b,c+extra]);
details.push(roofed(rect(12.96,-4.59,13.28,2.94),raised(hallRoof,0.34)),
  roofed(rect(-0.88,6.61,3.83,6.90),raised(northRoof,0.35)),
  roofed(rect(-1.83,-7.87,4.07,-7.56),raised(southRoof,0.36)));
details.push(prism(rect(0.72,-7.86,1.14,-7.57),nap(8.01),nap(9.30)),
  prism(rect(1.46,6.62,1.80,6.89),nap(7.09),nap(8.23)));

// De kerktoren vormt met het kerkgebouw één BAG-pand. De vierkante basis
// is ongeveer 3,5 m breed. De kaplijst steekt aan alle zijden uit.
const towerFoot = [[-13.98,-1.71],[-10.46,-1.71],[-10.46,1.81],[-13.98,1.81]];
const towerUpper = rect(-13.67,-1.83,-10.25,1.56);
details.push(taper(towerFoot,towerUpper,groundNap,10.20),
  prism(towerUpper,nap(10.03),nap(13.71)));

const ledge = rect(-13.79,-1.95,-10.14,1.68);
details.push(hull([...ring3(rect(-13.65,-1.78,-10.27,1.52),nap(9.61)),
  ...ring3(ledge,nap(9.88)),...ring3(ledge,nap(10.03))]));
const cap = rect(-14.20,-2.36,-9.75,2.05);
details.push(hull([...ring3(towerUpper,nap(13.23)),...ring3(cap,nap(13.78)),
  ...ring3(cap,nap(14.03))]));

const spire = ([x,y],r) => circle([x,y],r,8,Math.PI/8);
const spireNap = 22.83;
details.push(taper(spire([-12.0,-0.22],1.90),spire([-11.98,-0.29],1.35),13.85,15.26),
  taper(spire([-11.98,-0.29],1.345),spire([-11.95,-0.48],0.095),15.23,spireNap));

// Een lage dorpel bij de entree en horizontale plint langs de zuidgevel.
details.push(taper(rect(-10.17,-5.63,-8.32,-5.05),rect(-10.13,-5.59,-8.36,-5.05),groundNap,-0.66));
const southStrip = [[-11.45,-1.86,-5.12],[4.11,13.17,-4.58]];
for (const [x0,x1,y] of southStrip) {
  details.push(hull([...ring3(rect(x0,y+0.07,x1,y+0.19),nap(1.18)),
    ...ring3(rect(x0,y-0.13,x1,y+0.18),nap(1.48)),
    ...ring3(rect(x0,y-0.13,x1,y+0.18),nap(1.61))]));
}

function recess([x,y],[nx,ny],poly,depth) {
  const foot = Math.min(...poly.map(p=>p[1]));
  const rim=(d,drop)=>poly.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z-(z>foot+0.03?drop:0)),
  ]);
  return hull([...rim(0.51,-0.68),...rim(-depth,1.42*depth)]);
}

function arch(width,foot,head,rise,round=false) {
  const r=width/2;
  const outline=[[-r,foot],[r,foot]];
  for(let i=0;i<=10;i++) {
    const t=Math.PI*i/10;
    const u=Math.cos(t);
    const shape=round ? Math.sin(t) : (1-Math.abs(u))**0.69;
    outline.push([r*u,head-rise*(1-shape)]);
  }
  return outline;
}

const windows = [
  recess([-9.27,-5.13],[0,-1],arch(1.51,-0.60,3.79,0.77),0.49),
  recess([0.89,-7.87],[0,-1],arch(1.20,-0.58,2.17,0.18),0.34),
  recess([0.94,-7.87],[0,-1],circle([0,5.74],0.34,12),0.30),
  recess([1.51,6.90],[0,1],arch(1.97,-0.02,4.58,1.15),0.47),
  recess([13.28,-0.83],[1,0],arch(1.90,0.37,6.49,1.22,true),0.24),
  recess([13.28,-3.05],[1,0],arch(1.41,2.18,5.62,0.74,true),0.54),
  recess([13.28,1.34],[1,0],arch(1.39,2.19,5.59,0.75,true),0.53),
  recess([13.28,-0.83],[1,0],arch(0.36,7.36,8.29,0.21),0.26),
];
for (const [y,side,centres,head] of [
  [-5.13,-1,[-6.84,-4.16],3.75],[4.10,1,[-9.28,-6.53,-3.51],3.72],
  [-4.59,-1,[5.89,8.78,11.67],4.21],[2.94,1,[5.65,8.63,11.60],4.12],
]) {
  for (const x of centres) windows.push(recess([x,y],[0,side],arch(1.29,1.52,head,0.71),0.46));
}
for (const [[x,y],normal] of [
  [[-13.67,-0.135],[-1,0]],[[-10.25,-0.135],[1,0]],
  [[-11.96,-1.83],[0,-1]],[[-11.96,1.56],[0,1]],
]) {
  for (const s of [-1,1]) {
    const [nx,ny]=normal;
    const shift=0.55*s;
    windows.push(recess([x-ny*shift,y+nx*shift],normal,arch(0.76,11.78,13.21,0.45,true),0.34));
  }
}
// De wijzerplaat ligt in ondiepe rechthoekige geveluitsparing beneden de galmgaten.
windows.push(recess([-11.95,-1.83],[0,-1],arch(1.44,10.06,11.52,0.10),0.24),
  recess([-13.91,0.03],[-1,0],arch(0.65,-0.37,1.23,0.13),0.28));

const church = union(details).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length + ' delen en genus ' + church.genus());
}
const overhangs=downFaces(church,base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug,base,nodes:[['building:nicolaaskerk',church]],
  catalog:{
    name:'Hervormde Kerk (Hauwert)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15,0],[-15,-3],[-15,3],[-12,5],[-8,5],[-5,5],[-2,6],[2,8],[6,5],
      [9,4],[14,4],[14,-1],[14,-6],[9,-6],[2,-9],[-2,-8],[-5,-7],[-9,-6],[-12,-6]],
    replacesBuildings:['NL.IMBAG.Pand.0420100000007870'],
    description:'Witte Nicolaaskerk in Hauwert, met rechtgesloten koor, asymmetrische dwarsarmen en een westtoren met leien naaldspits.',
    realWorld:{
      referenceGroundMetresAboveNap:groundNap,naveRidgeMetresAboveNap:10.65,
      estimatedSpireMetresAboveNap:spireNap,
    },
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000007870',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30659',
      'https://www.monumenten.nl/monument/30660',
      'https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Hauwert)',
    ],
  },
});
