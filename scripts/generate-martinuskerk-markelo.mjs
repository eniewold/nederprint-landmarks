import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'martinuskerk-markelo';
const origin = [230585,472449];
const angle = 20.8 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 17.33;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(46)));
}

const nave = roofed(rect(-12.15,-5.65,16.58,9.1),[
  [0,-.933,33.52],[0,.935,30.52],[-1.081,0,44.10],
]);
const eastWing = roofed(rect(16.39,-5.63,17.97,9.1),[[-.222,0,29.96]]);
const southWing = roofed(rect(-19.02,-9.3,-11.62,-2.14),[
  [.791,0,37.08],[-.8,0,12.28],
]);
const stair = roofed([
  [-16.1,-2.32],[-15.72,-3.96],[-14.91,-4.59],[-13.65,-4.51],[-12.82,-3.61],[-12.71,-2.17],
],[
  [.865,.936,44.63],[-1.033,1.095,17.04],[0,0,29.84],
]);

const towerFoot = [[-19.2,-2.54],[-11.53,-2.51],[-11.78,5.72],[-19.21,5.45]];
const upper = [[-19.03,-2.41],[-11.66,-2.38],[-11.8,5.53],[-19.06,5.4]];
const cornice = [[-19.22,-2.57],[-11.46,-2.54],[-11.63,5.67],[-19.25,5.56]];
const tower = union([
  prism(towerFoot,base,z(26.87)),
  hull([...ring3(towerFoot,z(26.61)),...ring3(upper,z(27.27))]),
  prism(upper,z(27.08),z(35.39)),
  hull([...ring3(upper,z(35.04)),...ring3(cornice,z(35.73)),[-15.81,1.55,z(44.87)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.44) {
  const r = width/2;
  const shape = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(shape.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}

const recesses = [
  arch([-19.21,1.55],[0,1],[1,0],1.87,17.75,22.26,.53),
  arch([-15.9,-9.3],[1,0],[0,1],1.42,17.92,20.83,.41),
];
const towerFacades = [
  [[-19.04,1.54],[0,1],[1,0]], [[-11.73,1.55],[0,1],[-1,0]],
  [[-15.35,-2.4],[1,0],[0,1]], [[-15.45,5.49],[1,0],[0,-1]],
];
for (const [centre,along,inside] of towerFacades) {
  for (const shift of [-1.83,0,1.83]) {
    const p = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    recesses.push(arch(p,along,inside,shift===0?1.35:1.04,27.8,34.87,.56));
  }
  const lowerRecesses = inside[0] === -1 ? [] : inside[1] === 1 ? [-1.7] : [-1.7,1.7];
  for (const shift of lowerRecesses) {
    const p = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    recesses.push(arch(p,along,inside,1.11,21.14,25.9,.45));
  }
}
for (const x of [-8.79,-3.77,1.16,6.13,11.06,14.61]) {
  recesses.push(arch([x,9.1],[1,0],[0,-1],1.52,20.06,24.46,.65));
  recesses.push(arch([x,-5.65],[1,0],[0,1],1.52,20.06,24.46,.65));
}
const steps = box(-20.27,.42,base,-18.95,2.77,z(17.91));
const landmark = union([nave,eastWing,southWing,stair,tower,steps]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Martinuskerk (Markelo)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-21.45,0],[-21.38,4],[-20.4,6.83],[-16,7.15],[-11,10.33],[-6,10.34],[0,10.58],
    [6,10.45],[12,10.56],[17,10.32],[19.17,7.46],[19.13,1.74],[19.21,-4.16],[16,-6.84],
    [10,-6.84],[4,-6.86],[-3,-6.84],[-10,-7.16],[-12.7,-10.51],[-18.5,-10.64]],
  replacesBuildings:['NL.IMBAG.Pand.1735100000017248'],
  description:'Markelose zaalkerk met hoog schilddak, brede gemetselde westtoren met tentkap en een lagere zuidwestelijke aanbouw.',
  realWorld:{groundNapM:groundNap,naveRidgeNapM:32.11,highestAhnReturnNapM:44.68,modelTowerRoofTipNapM:44.87},
  sources:['https://www.pkn-markelo.nl/','https://kerkdienstgemist.nl/stations/181-Protestantse-Gemeente-Markelo',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000017248',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
