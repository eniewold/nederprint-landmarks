import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'plaskerk-raalte';
const origin = [215407,489005];
const angle = -2.61 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.76;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const nave = roofed(rect(-14.11,-8.6,2.52,4.64),[
  [-.002,1.386,29.075],[.001,-1.394,23.507],
]);
const choir = roofed([
  [2.26,-7.31],[15.65,-7.02],[18.88,-3.65],[18.79,.61],[15.73,3.54],[2.25,3.32],
],[
  [.016,-1.476,21.343],[-.033,1.462,27.405],[-1.189,1.02,42.89],
  [-1.583,-.16,46.32],[-1.113,-1.076,37.99],
]);
const sacristy = roofed(rect(6.11,3.13,11.50,7.82),[[0,-.746,18.19]]);
const towerFoot = rect(-19.89,-4.87,-14.05,.98);
const towerUpper = rect(-19.72,-4.75,-14.18,.88);
const towerEave = rect(-20.03,-5.03,-13.95,1.11);
const tower = union([
  prism(towerFoot,base,z(20.9)),
  hull([...ring3(towerFoot,z(20.64)),...ring3(towerUpper,z(21.22))]),
  prism(towerUpper,z(21.03),z(27.84)),
  hull([...ring3(towerUpper,z(27.52)),...ring3(towerEave,z(28.14)),[-16.72,-1.94,z(34.15)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.5) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch([-19.88,-1.91],[0,1],[1,0],1.92,7.1,11.16,.65),
  arch([18.77,-1.64],[0,1],[-1,0],1.22,7.12,10.32,.42),
  arch([17.1,2.25],[.69,-.72],[-.72,-.69],1.65,10.61,17.4,.51),
  arch([17.23,-5.12],[.69,.72],[-.72,.69],1.64,10.63,17.12,.54),
];
for (const [centre,along,inside] of [
  [[-19.72,-1.94],[0,1],[1,0]], [[-14.18,-1.94],[0,1],[-1,0]],
  [[-16.94,-4.75],[1,0],[0,1]], [[-16.94,.88],[1,0],[0,-1]],
]) {
  const high = [centre[0]-.38*along[0],centre[1]-.38*along[1]];
  recesses.push(arch(high,along,inside,1.81,23.05,27.18,.64,1.37));
  if (inside[0]!==-1) {
    for (const shift of [-1.27,1.24]) {
      const p=[centre[0]+shift*along[0],centre[1]+shift*along[1]];
      recesses.push(arch(p,along,inside,1.44,11.62,20.33,.43,1.31));
    }
  }
}
for (const x of [-10.12,-2.62]) {
  recesses.push(arch([x,-8.6],[1,0],[0,1],2.42,11.2,17.84,.64));
  recesses.push(arch([x,4.64],[1,0],[0,-1],2.38,11.41,18.34,.62));
}
for (const x of [4.5,9.12,13.43]) {
  recesses.push(arch([x,-7.3+(x-2.26)*.0215],[1,0],[0,1],1.82,10.87,17.81,.56));
  if (x<6 || x>11.8) recesses.push(arch([x,3.32+(x-2.25)*.017],[1,0],[0,-1],1.81,10.79,17.65,.53));
}
recesses.push(arch([8.91,7.82],[1,0],[0,-1],1.21,8.52,11.5,.43));
const buttresses = [];
for (const [x,y,dx,dy,height] of [
  [-19.49,-4.63,-.99,-.92,15.92],[-19.47,.84,-.91,.92,15.96],
  [-13.84,-8.47,-.64,-.75,15.37],[-5.58,-8.54,0,-1.02,15.5],[2.27,-8.43,.44,-.67,15.55],
  [-13.76,4.47,-.63,.65,15.13],[-5.69,4.63,0,.92,15.7],[1.93,4.43,.35,.64,15.6],
  [6.9,-7.23,0,-.67,15.05],[11.31,-7.12,0,-.65,15.05],[15.94,-6.78,.42,-.57,15.11],
  [18.66,-3.97,.65,-.4,15.11],[18.58,.71,.67,.26,15.08],[15.89,3.45,.31,.63,14.57],
]) {
  const outer=rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie=rect(x-.47,y-.47,x+.47,y+.47);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.6)),...ring3(tie,z(height))]));
}
const steps=box(-20.99,-3.09,base,-19.67,-.73,z(7.23));
const landmark=union([nave,choir,sacristy,tower,...buttresses,steps]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Plaskerk (Raalte)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.4,-3.3],[-22.33,.7],[-19.39,3.02],[-15.46,6.53],[-9.35,6.58],
    [-6.17,7.37],[-2.2,6.51],[2.64,6.55],[5.19,7.96],[6.76,9.5],[11.03,9.37],
    [13.34,6.1],[16.27,5.63],[19.71,2.7],[20.82,-.51],[20.94,-3.82],
    [17.71,-8.59],[12.25,-9.6],[7.38,-9.45],[3.14,-10.65],[-1.99,-10.33],
    [-6.8,-11.3],[-12.32,-10.37],[-16.23,-10.3],[-18.16,-6.36],[-21.45,-6.59]],
  replacesBuildings:['NL.IMBAG.Pand.0177100000190197'],
  description:'Laatgotische Plaskerk met hoger en breder schip, lager veelhoekig koor, een kleine noordelijke consistorie en vierkante westtoren met tentkap.',
  realWorld:{monument:32268,firstMention:1123,groundNapM:groundNap,naveRidgeNapM:26.3,choirRidgeNapM:24.41,
    highestAhnReturnNapM:34.416,modelTowerRoofTipNapM:34.15},
  sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/32268',
    'https://landschapoverijssel.nl/routes/raalte-van-kerk-naar-kasteel',
    'https://commons.wikimedia.org/wiki/Category:Plaskerk_(Raalte)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000190197',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
