import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-gereformeerde-kerk-sint-jansklooster';
const origin = [196939,520413];
const angle = 31.5 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.10;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(20)));
}

const hall = roofed(rect(-14.18,-8.82,11.62,5.51),[
  [0,-.573,10.89],[0,.571,13.43],
]);
const frontAnnexes = [
  roofed(rect(2.17,-16.13,11.58,-7.95),[[.787,0,5.77],[-.805,0,16.56]]),
  roofed(rect(2.14,4.52,11.62,9.26),[[.811,0,5.59],[-.812,0,16.56]]),
  roofed([
    [-2.7,-21.9],[11.54,-22.18],[11.57,-13.68],[4.12,-13.62],[1.98,-14.5],[-2.68,-17.65],
  ],[[.021,-1.062,-7.65],[-.003,1.108,33.91],[-1.319,0,24.3],[1.409,0,9.42]]),
  roofed(rect(-19.21,-5.18,-13.86,1.31),[[.022,-.561,6.35],[0,.612,8.29]]),
];
const meetingWing = roofed([
  [-16.18,11.24],[-13.53,11.29],[-13.54,3.55],[.29,3.54],[.31,15.92],[-.11,15.94],
  [.36,30.75],[-7.45,30.75],[-7.46,29.8],[-16.22,29.74],
],[[0,0,6.14]]);
const wingRoofs = [
  roofed(rect(-16.19,11.32,-5.39,20.94),[
    [0,.653,-.92],[-.01,-.376,14.24],[.497,0,14.8],[-.485,0,3.87],
  ]),
  roofed(rect(-16.18,20.78,-5.48,29.73),[
    [0,.582,-5.72],[0,-.658,25.9],[.49,0,14.59],[-.485,0,3.87],
  ]),
  roofed(rect(-16.23,1.23,-13.89,3.65),[[0,0,5.28]]),
  roofed(rect(-3.23,-21.88,2.38,-12.58),[[0,0,6.02]]),
  roofed(rect(1.82,-15.81,4.26,-12.41),[[0,0,9.08]]),
];
const towerFoot = rect(7.43,-3.65,11.79,-.67);
const towerTop = rect(8.82,-3.44,11.77,-.85);
const belfryCap = rect(8.79,-3.5,11.82,-.79);
const tower = union([
  roofed(towerFoot,[[.787,0,5.77]]),
  prism(towerTop,z(12.16),z(15.09)),
  hull([...ring3(towerTop,z(14.98)),...ring3(belfryCap,z(15.12)),...ring3(belfryCap,z(15.42))]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.38) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cutouts = [
  arch([11.79,-2.16],[0,1],[-1,0],1.53,3.44,6.35,.49),
  arch([11.58,-7.68],[0,1],[-1,0],1.01,3.43,5.96,.38),
  arch([11.62,3.25],[0,1],[-1,0],1.02,3.43,5.97,.38),
  arch([11.78,-2.16],[0,1],[-1,0],1.12,12.76,14.32,.37),
  arch([8.82,-2.16],[0,1],[1,0],.99,13.11,14.47,.38),
];
for (const y of [-6.15,-5.07,-3.99,-.25,.84,1.93]) {
  cutouts.push(arch([11.62,y],[0,1],[-1,0],.93,5.13,6.09,.31));
}
for (const y of [-5.37,-4.24,.05,1.18]) {
  cutouts.push(arch([11.62,y],[0,1],[-1,0],.95,7.99,10.69,.39));
}
for (const x of [9.58,10.91]) {
  cutouts.push(arch([x,-3.44],[1,0],[0,1],.92,13.32,14.38,.29));
  cutouts.push(arch([x,-.85],[1,0],[0,-1],.92,13.32,14.38,.29));
}
for (const y of [-19.94,-17.57,6.31,7.78]) {
  cutouts.push(arch([11.52,y],[0,1],[-1,0],1.19,5.55,7.94,.37));
}
const steps = box(11.45,-3.1,base,12.67,-1.25,z(3.43));
const landmark=union([hall,...frontAnnexes,meetingWing,...wingRoofs,tower,steps]).subtract(union(cutouts));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Nederlandse Gereformeerde Kerk (Sint Jansklooster)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.46,29.38],[-14.64,31.25],[-7.3,32.13],[.58,32.24],[1.78,26],[1.75,18.3],
    [1.73,13.2],[4.89,11.2],[10.61,10.8],[13.31,6.63],[13.44,1],[13.39,-6.64],[13.23,-12.5],
    [13.04,-18.48],[11.55,-23.41],[3.82,-23.54],[-3.73,-23.2],[-4.5,-17],[-4.48,-12.59],
    [-12.46,-10.07],[-16.1,-9.6],[-20.62,-6],[-20.56,1.35],[-16.8,4.71],[-15,8.1],[-17.46,13.2]],
  replacesBuildings:['NL.IMBAG.Pand.1708100000013025'],
  description:'Kerk van Kadoelen uit 1953. Zaalkerk met symmetrische puntgevel, geïntegreerde klokkentoren en uitbreidingen met uiteenlopende dakvormen.',
  realWorld:{built:1953,extended:1975,groundNapM:groundNap,naveRidgeNapM:12.19,
    highestAhnReturnNapM:15.46,modelBelfryCapNapM:15.42},
  sources:['https://www.steenwijkerland.nl/Inwoners/Leefomgeving/Conceptvisie_op_religieus_erfgoed_gebedshuizen/Meer_informatie_over_de_conceptvisie_op_religieus_erfgoed/Paspoorten_gebedshuizen.pdf#page=17',
    'https://ngk.nl/kerken/ngk-sint-jansklooster-kadoelen/',
    'https://reliwiki.nl/index.php/Kadoelen,_Bergkampen_14_-_Nederlandse_Gereformeerde_Kerk',
    'https://schrijvenmetlicht.com/2026/10/09/zomermaaien-in-de-wieden/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000013025',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
