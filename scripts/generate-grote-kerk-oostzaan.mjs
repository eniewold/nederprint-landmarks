// Grote Kerk van Oostzaan, 1760. Kruiskerk met schildkappen, houten
// westtoren, historische bijbouw en het afgeronde Bartel Jacobsz Centrum.
// Maten in meters, lokale +X naar het koor.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='grote-kerk-oostzaan';
const origin=[120225,494917.75];
const angle=21.98*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.65;
const base=-.92;
const z=nap=>nap-groundNap;

const outline=[
  [11.52,-15.66],[11.54,-15.13],[19.21,-15.25],[19.30,-9.61],[22.04,-9.64],[22.09,1.49],
  [14.45,1.51],[14.52,6.63],[11.42,6.69],[11.40,7.36],[9.54,7.35],[9.54,9.40],[9.85,9.42],[9.83,9.72],
  [8.98,9.71],[8.25,10.76],[7.41,11.74],[6.49,12.64],[5.50,13.46],[4.43,14.17],[3.30,14.79],[2.13,15.30],
  [1.03,15.67],[-.09,15.95],[-1.23,16.13],[-2.38,16.22],[-3.53,16.22],[-4.68,16.12],[-5.82,15.93],
  [-6.92,15.65],[-8.57,15.05],[-9.66,14.52],[-10.69,13.90],[-11.66,13.20],[-12.57,12.41],[-13.41,11.54],
  [-14.17,10.61],[-14.94,9.47],[-18.72,9.37],[-18.64,6.42],[-14.07,6.54],[-13.96,2.42],[-14.49,2.42],
  [-14.38,-10.60],[-.06,-10.61],[-.06,-15.69],
];
const footprint=prism(outline,base,z(21));

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roof([x0,y0,x1,y1],planes) {
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(21))),planes);
}

const nave=roof([-14.50,-10.63,6.50,2.44], [[-.004,-1.313,12.01],[-.022,1.294,22.757]]);
const choir=roof([6.12,-10.79,22.10,1.59], [
  [.006,1.505,23.552],[.012,-1.533,11.082],[-1.488,-.032,42.01],
]);
const crossPlanes=[[1.315,.008,9.218],[-1.508,-.027,26.715]];
const northArm=roof([-.63,-4.47,11.87,7.39], [...crossPlanes,[.018,-1.588,20.726]]);
const southArm=roof([-.63,-15.70,12.20,-4.12], [...crossPlanes,[-.004,1.624,34.624]]);
const sacristy=roof([11.10,-15.28,19.31,-10.20], [
  [-.079,-1.637,-11.986],[.048,1.671,29.068],
]);
const eastLink=roof([11.33,1.14,14.54,6.71], [[-.654,-.015,12.302]]);

// De lage verbindingsstrook klimt naar het bijna vlakke dak van de ronde aanbouw.
const annex=roof([-19,8.07,9.88,16.24], [[.001,.001,4.800]]);
const annexLink=roof([-18.74,2.06,9.80,9.70], [
  [.001,.001,4.80],
  [-.002,.718,-1.845],
]);
const annexEntry=roof([-18.74,6.34,-13.89,9.48], [[.009,.030,3.54]]);
const annexInternal=roof([-14.27,2.13,11.44,8.27], [[-.007,.024,3.477]]);

// De westelijke top staat als een eigen gemetseld vlak vóór de dakruiter.
const front=solidRoof(box(-14.69,-10.48,base,-14.19,2.31,z(17.92)), [
  [0,-1.40,15.06],[0,1.40,26.90],
]);
const pilasters=[];
for (const [y,high] of [[-9.83,10.13],[-6.12,8.99],[-2.24,8.99],[1.61,10.11]]) {
  pilasters.push(hull([
    ...ring3([[-15.04,y-.54],[-14.30,y-.54],[-14.30,y+.54],[-15.04,y+.54]],base),
    ...ring3([[-14.99,y-.48],[-14.29,y-.48],[-14.29,y+.48],[-14.99,y+.48]],z(high)),
  ]));
}
// Verdikte aanzetstukken van de topgevel, met afgeronde bovenzijde.
for (const y of [-9.83,1.61]) {
  const section=(x,w,low,top)=>[[x,y-w, z(low)],[x,y+w,z(low)],[x,y+w,z(top-.42)],
    [x,y+.27,z(top-.12)],[x,y,z(top)],[x,y-.27,z(top-.12)],[x,y-w,z(top-.42)]];
  pilasters.push(hull([...section(-14.95,.44,9.84,10.86),...section(-14.16,.44,8.91,10.93)]));
}

const tx=-12.27,ty=-4.23;
function square(r) {
  return [[tx-r,ty-r],[tx+r,ty-r],[tx+r,ty+r],[tx-r,ty+r]];
}
function octagon(r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [tx+r*Math.cos(a)/Math.cos(Math.PI/8),ty+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const turret=union([
  prism(square(1.82),z(15.06),z(20.64)),
  taper(20.48,square(1.79),20.80,square(1.97)),
  prism(square(1.69),z(20.66),z(23.37)),
  taper(23.26,square(1.675),23.62,square(1.88)),
]);
const steeple=union([
  taper(23.60,square(1.84),24.27,octagon(1.09)),
  taper(24.23,octagon(1.09),25.62,octagon(.85)),
  taper(25.58,octagon(.85),29.44,octagon(.46)),
  taper(29.44,octagon(.46),31.78,[[tx,ty]]),
]);

function dormer(cx,cy,dir,foot,top) {
  return hull([
    ...ring3([[cx-.67,cy-.46],[cx+.67,cy-.46],[cx+.67,cy+.46],[cx-.67,cy+.46]],z(foot)),
    [cx-.67,cy+dir*.46,z(top-.46)],[cx+.67,cy+dir*.46,z(top-.46)],
    [cx,cy+dir*.46,z(top)],[cx,cy-dir*.65,z(top-.08)],
  ]);
}
const dormers=[dormer(6.23,-11.88,-1,14.40,16.75),dormer(6.10,3.35,1,14.40,16.80)];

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

const recesses=[
  arch(face(-14.69,-4.20,-1,0),1.85,.86,3.12,4.10,.44,true),
  arch(face(-14.69,-4.20,-1,0),2.02,6.15,10.11,11.21,.55,true),
  arch(face(-14.69,-4.20,-1,0),1.21,14.21,15.80,16.64,.42,true),
  arch(face(5.42,-15.68,0,-1),1.66,.7,2.68,3.31,.37,true),
  arch(face(6.22,-12.34,0,-1),.92,15.21,15.93,16.06,.23),
  arch(face(6.10,3.81,0,1),.91,15.18,15.92,16.05,.23),
];

for (const [x,y,nx,ny,w,sill,shoulder,head] of [
  [-11.66,-10.6,0,-1,1.61,3.35,7.0,8.15],[-7.95,-10.61,0,-1,1.67,3.35,7.0,8.15],
  [-3.61,-10.61,0,-1,1.58,3.35,7.0,8.13],[-11.03,2.42,0,1,1.58,3.50,7.0,8.13],
  [-6.64,2.43,0,1,1.61,3.48,7.0,8.12],[3.19,-15.68,0,-1,1.78,3.77,7.26,8.56],
  [7.50,-15.67,0,-1,1.78,3.77,7.26,8.56],[3.64,7.35,0,1,1.72,3.82,7.2,8.43],
  [8.45,7.35,0,1,1.72,3.82,7.2,8.43],[22.04,-7.47,1,0,1.54,3.60,7.39,8.62],
  [22.05,-4.24,1,0,1.48,3.54,7.40,8.62],[22.08,-1.15,1,0,1.53,3.60,7.39,8.62],
  [14.20,-15.16,0,-1,.98,1.73,3.47,3.59],[16.18,-15.21,0,-1,.98,1.73,3.47,3.59],
]) {
  recesses.push(arch(face(x,y,nx,ny),w,sill,shoulder,head,.43,head>4.0));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  recesses.push(arch(face(tx+1.69*nx,ty+1.69*ny,nx,ny),1.71,21.04,22.46,23.12,.52,true));
  recesses.push(roundWindow(face(tx+1.82*nx,ty+1.82*ny,nx,ny),1.67,19.10,.34));
}
// De rechte vensternissen volgen de segmenten van het gebogen front.
const annexWindows=[
  [-12.90,12.07,-.73,.68],[-11.80,13.05,-.62,.78],[-10.54,13.98,-.53,.85],
  [-9.09,14.78,-.44,.9],[-7.54,15.45,-.35,.94],[-5.92,15.91,-.22,.977],
  [-4.25,16.14,-.095,.995],[-2.56,16.22,0,1],[-.90,16.08,.16,.987],
  [.76,15.75,.24,.971],[2.43,15.18,.40,.917],[4.02,14.39,.48,.877],
  [5.50,13.45,.63,.777],[6.77,12.36,.71,.704],[7.97,11.09,.76,.649],
];
for (const [x,y,nx,ny] of annexWindows) {
  const panel=face(x,y,nx,ny);
  const corners=(d,head)=>[[-.45,1.72],[.45,1.72],[.45,head],[-.45,head]]
    .map(([u,h])=>[...panel(u,d),z(h)]);
  recesses.push(hull([...corners(.40,3.86),...corners(-.29,3.10)]));
}

const body=union([
  nave,choir,northArm,southArm,sacristy,eastLink,annex,annexLink,annexEntry,annexInternal,
  front,...pilasters,turret,steeple,...dormers,
]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Grote Kerk (Oostzaan)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.3,-10.28],[-16.24,-7.05],[-16.35,-3.69],[-16.22,-.19],
      [-13.03,-12.00],[-9.87,-12.02],[-6.10,-12.07],[-2.35,-12.07],[-1.28,-14.6],
      [.7,-17.02],[4.33,-16.97],[8.13,-17.04],[11.2,-17.08],[14.91,-16.59],[18.53,-16.55],
      [20.58,-13.49],[21.5,-11.20],[23.36,-8.78],[23.43,-5.22],[23.42,-1.32],[22.89,2.54],
      [19.25,2.99],[15.85,3.48],[15.86,6.09],[13.93,8.03]],
    replacesBuildings:['NL.IMBAG.Pand.0431100000001930'],
    description:'Achttiende-eeuwse kruiskerk met houten westtoren, schildkappen en de afgeronde noordelijke aanbouw van het Bartel Jacobsz Centrum.',
    realWorld:{
      construction:'1760',nationalMonument:31739,groundNapM:groundNap,naveRidgeNapM:17.65,
      spireTipNapM:31.78,spireAhnMaxNapM:31.69,annexRoofNapM:4.81,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31739',
      'https://www.grotekerkoostzaan.nl/open_monumentendag_2026/',
      'https://www.grotekerkoostzaan.nl/contact',
      'https://www.grotekerkoostzaan.nl/kinderkerk',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Oostzaan)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0431100000001930',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
