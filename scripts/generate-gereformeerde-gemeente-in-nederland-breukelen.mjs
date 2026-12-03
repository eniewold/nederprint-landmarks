import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-in-nederland-breukelen';
const origin = [128871,464866];
const xAxis = [1,0];
const groundNap = .779;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(15)));
}
const hall = roofed([[-8.96,8.10],[-7.45,-8.29],[2.87,-7.33],[1.35,9.12]],[
  [-.803,-.077,7.337],[.801,.062,12.225],
]);
const sideWing = roofed([[1.90,-6.30],[8.94,-5.79],[7.27,-1.20],[7.71,-.89],[7.15,-.34],
  [5.67,-.88],[4.45,2.44],[1.79,2.27]],[[.003,.001,4.091]]);

const frontOrigin = [-3.82,8.608];
const frontAngle = Math.atan(.099);
const c = Math.cos(frontAngle);
const s = Math.sin(frontAngle);
function frontCoord(u,h,d) {
  return [frontOrigin[0]+u*c+d*s,frontOrigin[1]+u*s-d*c,z(h)];
}
function frontPanel(profile,d0,d1) {
  return prism(profile.map(([u,nap])=>[u,z(nap)]),d0,d1)
    .rotate([90,0,0]).rotate([0,0,frontAngle*180/Math.PI]).translate([...frontOrigin,0]);
}
const facadeOutline = [
  [-5.20,groundNap+base],[5.16,groundNap+base],[5.16,6.45],[4.36,6.45],[4.36,6.10],
  [1.73,7.90],[1.73,9.15],[.78,9.15],[.78,8.78],[-.47,8.78],[-.47,9.15],
  [-1.46,9.15],[-1.46,7.87],[-4.34,6.08],[-4.34,6.46],[-5.20,6.46],
];
const frontWall = frontPanel(facadeOutline,-.16,.60);
const ribs = [];
for (const [u,cap] of [[-4.9,6.45],[-1.25,8.42],[1.46,8.49],[4.9,6.44]]) {
  ribs.push(frontPanel([[u-.29,groundNap+base],[u+.29,groundNap+base],[u+.29,cap],[u-.29,cap]],-.20,.23));
}

function frontRecess(u,width,sill,head,depth,d0=-.39) {
  const r=width/2;
  const profile=[[-r,sill],[r,sill],[r,head-.63*r],[r*.58,head-.13*r],[0,head],[-r*.58,head-.13*r],[-r,head-.63*r]];
  return hull(profile.flatMap(([du,h])=>[d0,depth].map(d=>frontCoord(u+du,h === sill ? sill : h-1.10*(d-d0),d))));
}
const recesses = [
  frontRecess(.10,1.56,1.29,3.98,.39),
  frontRecess(.10,1.45,4.31,6.20,.36),
  frontRecess(-3.07,1.53,1.90,3.88,.37),
  frontRecess(-3.07,1.60,4.21,6.18,.34),
  frontRecess(3.21,1.53,1.88,3.85,.37),
  frontRecess(3.21,1.58,4.18,6.13,.34),
];
const seal=Array.from({length:10},(_,i) => {
  const a=i*Math.PI/5;
  return [.48*Math.cos(a),.58*Math.sin(a)];
});
recesses.push(hull(seal.flatMap(([u,v])=>[-.39,.24].map(d=>frontCoord(.10+u,7.05+v-1.14*d,d)))));
function sideWindow(x,y,width,sill,head,depth) {
  const r=width/2;
  return hull([[-r,sill],[r,sill],[r,head-1.13*r],[0,head],[-r,head-1.13*r]].flatMap(([v,h])=>
    [-.70,depth].map(d=>[x-.092*v-d,y+v,z(h)])));
}
for (const y of [6.60,3.89,.94,-2.14,-5.22]) {
  const x = 1.35 + (9.12-y)*.0922;
  if (y > 2.8) recesses.push(sideWindow(x,y,1.22,2.19,3.92,.34));
  recesses.push(sideWindow(x,y,1.54,4.43,5.66,.35));
}
for (const y of [-4.54,-2.50]) {
  const x = 7.27-(y+1.20)*.364;
  recesses.push(sideWindow(x,y,.95,1.57,3.09,.36));
}
const solid=union([hall,sideWing,frontWall,...ribs]);
const landmark = solid.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Gereformeerde Gemeente in Nederland Breukelen (Breukelen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-9.71,9.22],[-7.08,9.44],[-3.73,9.77],[-.52,10.22],[2.13,10.34],[3.07,6.48],
    [3.39,3.47],[5.08,3.18],[6.62,1.52],[8.9,.05],[9.65,-2.61],[10.22,-6.54],[7.50,-7.17],
    [3.15,-8.41],[.36,-8.83],[-3.24,-9.17],[-6.74,-9.44]],
  replacesBuildings:['NL.IMBAG.Pand.0311100000006423'],
  description:'Het voormalige graanpakhuis aan de Brouwerij is omgebouwd tot kerk. Het model toont de gelede voorgevel, het hoge zadeldak en de lage zijaanbouw.',
  realWorld:{address:'Brouwerij 3, Breukelen',construction:'Circa 1890, als kerk in gebruik sinds 1958',municipalMonument:true,
    bagFootprintM2:206.24,groundNapM:groundNap,naveRidgeNapM:9.84,highestAhnReturnNapM:9.897},
  sources:['https://www.stichtsevecht.nl/fileadmin/stichtsevecht_website/Over_de_gemeente/Gemeentelijke_organisatie/Ambities/Kerkenvisie_Stichtse_Vecht.pdf#page=68',
    'https://www.rd.nl/artikel/breukelse-kerk-gerenoveerd',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0311100000006423','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
