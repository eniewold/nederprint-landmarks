import { box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'paaskerk-baarn';
const origin = [147824,469266];
const angle = 32 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.641;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}
const hall = roofed([[-7.22,-9.77],[8.65,-9.76],[8.73,-.84],[-7.23,-.93]],[
  [-.001,.651,23.362],[.008,-.643,17.714],
]);
const nave = roofed([[-2.84,-12.95],[4.30,-12.95],[4.31,-9.6],[6.46,-9.6],[5.72,-5.24],[-4.37,-5.12],[-4.99,-9.64],[-2.86,-9.65]],[
  [.658,-.027,19.825],[-.645,-.02,20.754],
]);
const choir = roofed([[-2.8,-4.88],[4.4,-4.86],[4.4,8.15],[-2.78,8.25]],[
  [.658,-.006,20.031],[-.65,-.004,20.86],
]);
const westTransept = roofed([[-9.73,-1.03],[1.0,-1.17],[.97,7.01],[-9.70,7.1]],[
  [-.002,.582,18.658],[-.007,-.602,22.307],
]);
const eastTransept = roofed([[.40,-1.15],[11.28,-.79],[11.22,7.07],[.48,6.99]],[
  [-.002,.582,18.658],[.016,-.586,22.223],
]);
const eastProjection = roofed(rect(11.04,-.79,13.55,7.0),[[.07,-.352,15.655],[.066,.39,13.444]]);
const westProjection = roofed([[-12.0,-.85],[-9.45,-1.02],[-9.61,4.0],[-11.99,4.03]],[
  [-.053,.354,13.714],[0,-.529,17.15],
]);
const eastEntrance = roofed([[4.33,-12.01],[6.87,-12.0],[8.2,-10.9],[8.24,-8.51],[4.22,-8.56]],[
  [-.304,.335,20.72],
]);
const westEntrance = roofed([[-6.59,-11.01],[-5.29,-12.08],[-2.76,-12.04],[-2.86,-8.56],[-6.69,-8.31]],[
  [.294,.312,19.999],
]);
const stairs = box(-.67,-16.47,base,2.50,-15.58,z(8.97));

function loft(a,b,h0,h1) {
  return hull([...ring3(a,z(h0)),...ring3(b,z(h1))]);
}
const towerFoot = rect(-1.10,-16.13,2.81,-11.64);
const towerShoulders = roofed([[-1.14,-13.84],[2.8,-13.80],[3.62,-13.31],[4.25,-11.76],[-2.81,-11.84],[-2.04,-13.40]],[[.46,0,18.19],[-.44,0,18.87]]);
const topRect = rect(-.83,-15.80,2.57,-11.64);
const narrower = rect(-.81,-15.39,2.30,-12.03);
const rail = rect(-.94,-15.55,2.36,-11.88);
const tower = union([
  prism(towerFoot,base,z(17.42)),loft(towerFoot,topRect,17.30,18.59),
  prism(topRect,z(18.48),z(20.76)),loft(topRect,rail,20.67,21.04),
  prism(rail,z(21.04),z(21.33)),loft(rail,narrower,21.30,21.83),
]);
function octagon(r) {
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return [.61+r*Math.cos(a),-13.65+r*Math.sin(a)];
  });
}
const spire = union([
  loft(narrower,octagon(1.61),21.63,22.59),
  dome([0,0],[[1.58,z(22.53)],[1.58,z(24.67)],[1.16,z(25.58)],[.64,z(30.18)],[0,z(34.56)]],8)
    .rotate([0,0,22.5]).translate([.61,-13.65,0]),
]);

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.10*r],[0,head],[-r,head-1.10*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(.85,-16.12,[1,0],[0,1],2.20,8.97,13.55,.47),
  arch(5.58,-12.0,[1,0],[0,1],1.29,9.12,12.96,.38),
  arch(-4.75,-12.08,[1,0],[0,1],1.26,9.12,12.96,.37),
  arch(-9.73,-.15,[0,1],[1,0],1.27,10.19,16.18,.43),
  arch(-9.73,5.08,[0,1],[1,0],1.27,10.19,16.21,.43),
  arch(11.27,3.10,[0,1],[-1,0],1.96,12.0,18.11,.42),
];
for (const x of [-.24,.79,1.82]) {
  recesses.push(arch(x,-16.12,[1,0],[0,1],.91,14.01,15.48,.24));
}
const rose=Array.from({length:12},(_,i)=>{
 const a=(i+.5)*Math.PI/6;
 return [1.01*Math.cos(a),1.01*Math.sin(a)];
});
recesses.push(hull(rose.flatMap(([u,v])=>[-.27,.33].map(d=>[.85+u,-15.80+d,z(18.64+v-1.15*d)]))));
for (const y of [-7.98,-5.27,-2.36]) {
  recesses.push(arch(-7.22,y,[0,1],[1,0],1.37,10.6,15.99,.40));
  recesses.push(arch(8.69,y,[0,1],[-1,0],1.37,10.6,15.99,.40));
}
for (const x of [-7.34,-5.11,6.4,8.80]) {
  recesses.push(arch(x,7.07,[1,0],[0,-1],1.24,10.2,15.84,.40));
}
const solids=union([hall,nave,choir,westTransept,eastTransept,eastProjection,westProjection,eastEntrance,westEntrance,stairs,tower,towerShoulders,spire]);
const landmark = solids.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Paaskerk (Baarn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.49,-1.92],[-13.50,1.4],[-13.41,4.63],[-10.86,8.41],[-7.31,8.46],[-4.06,9.42],
    [.15,9.62],[4.99,9.38],[8.46,8.51],[12.35,8.34],[14.78,6.16],[14.8,2.55],[14.9,-1.78],
    [11.69,-2.42],[10.13,-5.82],[10.11,-9.97],[8.53,-12.98],[5.64,-13.83],[3.94,-15.22],
    [2.83,-17.57],[-.83,-17.52],[-2.70,-15.74],[-5.67,-13.45],[-7.99,-11.75],[-9.12,-8.42],[-8.75,-4.62]],
  replacesBuildings:['NL.IMBAG.Pand.0308100000011993'],
  description:'Paaskerk met twee kruisende dwarskappen, lage zijportalen, roosvenster en achtkante naaldspits aan de Oude Utrechtseweg.',
  realWorld:{address:'Oude Utrechtseweg 4a, Baarn',construction:'1880, tweede dwarsbeuk en aanbouwen 1904',
    groundNapM:groundNap,mainRoofNapM:20.55,highestAhn5SpireReturnNapM:34.851,modelSpireTipNapM:34.56},
  sources:['https://paaskerk.nl/paaskerk/de-paaskerk',
    'https://www.historischekringbaerne.nl/images/HKB/info/routes/HKB7_Religieuze_route_2023.pdf#page=9',
    'https://commons.wikimedia.org/wiki/File:Paaskerk_Baarn.jpg','https://gereformeerdekerken.info/2022/01/10/brand-in-paaskerk-baarn/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0308100000011993',
    'https://ahn.arcgisonline.nl/arcgis/rest/services/Hoogtebestand/AHN5_DSM_50cm/ImageServer'],
}});
