import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-antonius-abt-vriezenveen';
const origin = [239525,492584];
const angle = 96.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.31;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const nave = roofed([
  [-12.64,-6.37],[-7.46,-6.38],[-7.46,-4.32],[10.98,-4.35],[10.98,5.51],[-10.93,5.54],[-12.75,5.55],[-13.83,4.87],[-13.91,-1.7],[-12.07,-1.7],[-12.07,-4.44],[-12.64,-4.44],
],[
  [0,1.175,24.066],[0,-1.165,24.97],[.883,-1.121,31.9],
]);
const choir = roofed([
  [9.78,-4.32],[12.77,-4.33],[12.93,-2.14],[14.72,-.61],[14.72,2.2],[12.52,4.28],
  [9.69,4.39],
],[[0,1.175,24.066],[0,-1.165,24.97],[-.692,-.776,32.33],[-1.033,.617,35.81],[-1.367,0,39.65]]);
const eastSacristy = roofed(rect(7.91,-8.96,14.33,-4.21),[[0,-1.167,9.12],[0,1.179,25.39]]);
const extensions = [
  roofed(rect(3.62,5.22,9.39,7.63),[[0,-.052,13.55]]),
  roofed(rect(5.08,-5.56,8.35,-4.22),[[0,0,14.08]]),
  roofed(rect(9.27,-4.55,13.14,-2.58),[[.013,.081,14.39]]),
  roofed(rect(8.95,4.1,9.42,5.65),[[0,0,14.5]]),
];

const towerFoot = rect(-13.94,-1.59,-9.6,2.18);
const towerMid = rect(-13.85,-1.51,-9.7,2.11);
const towerEave = rect(-14.02,-1.69,-9.53,2.29);
const spireShoulder = rect(-13.42,-1.02,-10.07,1.68);
const tower = union([
  prism(towerFoot,base,z(22.11)),
  hull([...ring3(towerFoot,z(21.86)),...ring3(towerMid,z(22.47))]),
  prism(towerMid,z(22.27),z(26.55)),
  hull([...ring3(towerMid,z(26.16)),...ring3(towerEave,z(26.73)),...ring3(spireShoulder,z(28.2))]),
  hull([...ring3(spireShoulder,z(28.11)),[-11.98,.49,z(35.25)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.53) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cutouts = [
  arch([-13.94,.39],[0,1],[1,0],1.62,10.64,13.92,.52),
  arch([-13.94,.39],[0,1],[1,0],1.82,14.96,21.05,.54),
  arch([14.72,.81],[0,1],[-1,0],1.24,15.77,20.06,.5),
  arch([13.5,3.55],[.71,-.7],[-.7,-.71],1.15,15.31,18.97,.41),
  arch([13.59,-1.79],[.71,.7],[-.7,.71],1.15,15.31,18.97,.41),
  arch([14.33,-6.73],[0,1],[-1,0],1.13,11.06,14.43,.44),
];
for (const [centre,along,inside] of [
  [[-13.85,.3],[0,1],[1,0]], [[-9.7,.3],[0,1],[-1,0]],
  [[-11.79,-1.51],[1,0],[0,1]], [[-11.79,2.11],[1,0],[0,-1]],
]) {
  for (const step of [-.65,.65]) {
    const p=[centre[0]+step*along[0],centre[1]+step*along[1]];
    cutouts.push(arch(p,along,inside,.94,23.72,26.21,.38));
  }
}
for (const x of [-7.3,-2.97,1.71,6.12]) {
  cutouts.push(arch([x,5.5],[1,0],[0,-1],1.44,14.47,18.74,.53));
  cutouts.push(arch([x,-4.32],[1,0],[0,1],1.44,14.4,18.98,.53));
}
const buttresses = [];
for (const [x,y,dx,dy,height] of [
  [-13.84,-1.49,-.24,-.56,22.26],[-13.83,2.07,-.24,.47,22.26],
  [-10.59,5.47,-.25,.44,16.51],[-5.1,5.49,0,.7,16.88],[-.52,5.49,0,.7,17.1],
  [3.97,5.46,.11,.73,16.98],[-5.31,-4.3,0,-.73,17.38],[-.68,-4.3,0,-.73,17.48],
  [4.23,-4.3,0,-.74,17.11],[12.53,4.16,.33,.51,17.22],[14.54,2.14,.55,.41,17.53],
  [14.61,-.58,.51,-.39,17.36],
]) {
  const outer=rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie=rect(x-.47,y-.47,x+.47,y+.47);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.6)),...ring3(tie,z(height))]));
}
const steps=box(-14.99,-.65,base,-13.7,1.35,z(10.73));
const landmark=union([nave,choir,eastSacristy,...extensions,tower,...buttresses,steps]).subtract(union(cutouts));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Heilige Antonius Abt (Vriezenveen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.46,-2.91],[-15.58,2.87],[-14.5,6.55],[-9.57,6.79],[-5.66,7.7],
    [-.86,7.74],[4.13,8.96],[9.85,8.83],[12.75,6.1],[15.18,4.42],[16.65,1.77],[16.61,-.72],
    [15.59,-4.36],[15.54,-8.48],[12.49,-10.24],[8.37,-10.22],[6.76,-6.57],[3.64,-6.22],
    [-1.04,-6.23],[-5.54,-6.15],[-9.51,-7.55],[-12.88,-7.7],[-14.54,-5.19]],
  replacesBuildings:['NL.IMBAG.Pand.1700100000015076'],
  description:'Neogotische zaalkerk met drieledige koorsluiting, ingesnoerde voordakspits en lagere aangebouwde dienstruimten.',
  realWorld:{dedicated:1906,groundNapM:groundNap,naveRidgeNapM:24.53,highestAhnReturnNapM:33.342,modelSpireTipNapM:35.25},
  sources:['https://hpancratius.nl/vriezenveen/over-ons-vriezenveen/',
    'https://www.museumvriezenveen.nl/single-post/heilige-sint-antonius-abt-toen-en-nu-maar-ook-later',
    'https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0100.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1700100000015076',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
