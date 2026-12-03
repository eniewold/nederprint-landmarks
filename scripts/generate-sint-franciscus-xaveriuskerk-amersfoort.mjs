import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-franciscus-xaveriuskerk-amersfoort';
const origin = [155022,463380];
const xAxis = [1,0];
const groundNap = 2.369;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
const crown = [-.002,-.004,19.496];
const mainCross = [[1.263,.012,11.071],[-1.268,-.007,35.648],crown];
const main = roofed([[.37,-23.6],[19.25,-23.59],[18.96,12.76],[-.13,12.76],[.24,-20.4]],[
  ...mainCross,[-.007,1.279,47.915],
]);
const choir = roofed([[-1.47,12.2],[20.79,12.2],[20.7,24.33],[-1.57,24.14]],[
  [.952,.004,13.004],[-.953,-.006,31.362],crown,
]);
const westTransept = roofed([[-2.46,6.86],[6.62,6.82],[6.62,18.16],[-2.35,18.12]],[
  [-.06,1.469,1.186],[-.007,-1.443,37.345],crown,
]);
const eastTransept = roofed(rect(12.79,7.27,20.80,16.91),[
  [.004,1.446,.941],[.024,-1.47,37.481],crown,
]);

const sideWing = roofed([[-23.15,-4.99],[-22.96,-11.39],[-12.64,-10.71],[-12.43,-16.13],
  [-7.61,-16.06],[-7.60,-13.1],[-3.14,-13.76],[.69,-13.4],[.57,-4.61],[-2.90,-4.58]],[
  [.012,-.927,4.443],[.014,.625,16.254],[-1.264,-.006,7.374],
]);
const presbytery = roofed([[-11.04,-23.35],[.74,-23.35],[.73,-14.58],[-10.86,-14.61]],[
  [-.022,-1.503,-14.642],[.028,1.57,46.353],
]);
const sideCourtyard = roofed([[-4.18,6.75],[-1.02,6.81],[-.98,19.95],[-4.19,19.92]],[[.353,.003,6.738]]);
const smallLinks = [
  roofed([[-3,-4.62],[.57,-4.64],[.47,6.98],[-1.13,6.98],[-1.05,.41],[-3,.40]],[[.294,0,5.414]]),
  roofed(rect(-1.27,-15.22,.96,-12.71),[[.294,0,5.411]]),
  roofed(rect(-8.23,-16.06,-4.03,-12.22),[[.007,.012,6.151]]),
  roofed(rect(-12.42,-16.12,-9.62,-9.48),[[1,.025,21.014],[-.624,-.017,3.329]]),
  roofed(rect(-4.24,-16.01,-1.14,-10.80),[[.679,-.001,11.149],[-.675,.074,8.642]]),
];

const frontMasonry = box(.74,-23.78,base,19.25,-22.92,z(15.96));
const tympanum = roofed(rect(.63,-23.89,19.36,-23.13),[[.328,0,15.43],[-.328,0,21.99]]);
const corniceLow=rect(.81,-23.72,19.17,-23.09);
const corniceHigh=rect(.54,-24.25,19.45,-23.06);
const cornice = hull([...ring3(corniceLow,z(15.21)),...ring3(corniceHigh,z(15.81)),...ring3(corniceHigh,z(16.03))]);
const pilasters = [1.32,6.44,13.47,18.63].map(x => {
  const foot=rect(x-.52,-24.05,x+.52,-23.42);
  const shaft=rect(x-.47,-23.98,x+.47,-23.45);
  return union([
    hull([...ring3(foot,base),...ring3(foot,z(3.55)),...ring3(shaft,z(3.81))]),
    hull([...ring3(shaft,z(3.74)),...ring3(shaft,z(14.55)),...ring3(foot,z(15.04)),...ring3(foot,z(15.73))]),
  ]);
});
const threshold=box(8.27,-24.5,base,11.73,-23.64,z(2.91));

function disc(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
const lanternX = 9.79;
const lanternY = -20.51;
function profiledLantern(sections,tip) {
  const rings=sections.map(([r,nap])=>ring3(disc(lanternX,lanternY,r),z(nap)));
  return union(rings.slice(1).map((ring,i)=>hull([...rings[i],...ring]))
    .concat(hull([...rings.at(-1),[lanternX,lanternY,z(tip)]])));
}
const lantern = profiledLantern([
  [1.9,17.73],[1.9,19.53],[1.5,20.16],[1.46,21.14],[1.45,24.80],[1.73,25.26],
  [1.62,25.70],[1.21,26.29],[.75,27.28],[.48,28.27],
],30.66);

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.10*r],[0,head],[-r,head-1.10*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(9.99,-23.80,[1,0],[0,1],2.92,7.73,14.01,.44),
  arch(4.0,-23.80,[1,0],[0,1],2.34,6.35,13.67,.43),
  arch(16.1,-23.80,[1,0],[0,1],2.39,6.33,13.69,.43),
  arch(9.99,-23.83,[1,0],[0,1],2.0,2.77,6.25,.44),
  arch(4.03,-23.8,[1,0],[0,1],1.61,3.26,5.95,.36),
  arch(16.09,-23.8,[1,0],[0,1],1.61,3.26,5.95,.36),
  arch(-2.44,12.41,[0,1],[1,0],4.21,5.93,15.13,.53),
  arch(20.80,12.62,[0,1],[-1,0],4.10,5.91,15.04,.47),
];
for (const y of [-13.84,-7.12,-1.19,4.06]) {
  const x = .37 + (y+23.6)*(-.014);
  recesses.push(arch(x,y,[0,1],[1,0],2.07,5.46,10.36,.52));
  recesses.push(arch(19.2+(y+23.6)*(-.007),y,[0,1],[-1,0],2.07,5.46,10.35,.49));
}
for (const y of [19.25,22.09]) {
  recesses.push(arch(-1.52,y,[0,1],[1,0],1.66,5.2,10.29,.43));
}
for (const x of [-8.74,-5.24,-1.62]) {
  recesses.push(arch(x,-23.35,[1,0],[0,1],1.21,4.54,8.56,.39));
}
for (const [x,nap] of [[3.42,12.0],[9.52,15.3],[16.23,12.6]]) {
  const y=24.14+.0085*(x+1.57);
  const orbit=disc(0,0,.68);
  recesses.push(hull(orbit.flatMap(([dx,dz]) => [-.24,.32].map(d =>
    [x+dx,y-d,z(nap+dz-1.21*d)]))));
  recesses.push(arch(x,y,[1,0],[0,-1],1.07,6.53,9.40,.32));
}
for (const i of [0,1,2,3,4,5,6,7]) {
  const a=i*Math.PI/4;
  const dx=Math.cos(a),dy=Math.sin(a);
  recesses.push(arch(lanternX+1.339*dx,lanternY+1.339*dy,[-dy,dx],[-dx,-dy],.93,22.2,24.57,.21));
}
const walls=union([main,choir,westTransept,eastTransept,sideWing,presbytery,sideCourtyard,
  ...smallLinks,frontMasonry,tympanum,cornice,...pilasters,threshold,lantern]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint-Franciscus-Xaveriuskerk (Amersfoort)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.3,-4.0],[-24.76,-8.4],[-23.8,-12.69],[-17.63,-12.38],[-13.65,-13.0],
    [-13.92,-16.59],[-12.24,-20.53],[-12.31,-24.55],[-8.26,-24.67],[-4.4,-24.69],[-.14,-25.03],
    [4.61,-25.71],[9.83,-25.73],[15.18,-25.57],[20.51,-24.71],[20.52,-15.13],
    [20.39,-9.59],[20.28,-4.28],[20.25,1.3],[20.14,6.89],[22.19,9.63],[22.18,15.11],
    [22.06,20.12],[22.01,25.46],[16.91,25.64],[11.68,25.71],[6.34,25.57],[.2,25.56],
    [-2.86,23.52],[-5.46,19.58],[-5.34,13.8],[-5.35,7.5],[-2.62,3.35],[-3.9,.37],[-5.33,-3.39]],
  replacesBuildings:['NL.IMBAG.Pand.0307100000344112'],
  description:'Neoclassicistische kerk aan het Zand met tympaan en houten klokkentorentje, hoge dwarskap, pastorie en aanbouwen.',
  realWorld:{address:"'t Zand 29, Amersfoort",monument:8079,construction:'1816–1817',
    groundNapM:groundNap,naveRoofNapM:19.58,highestAhnReturnNapM:30.961,modelSpireTipNapM:30.66},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8079',
    'https://commons.wikimedia.org/wiki/Category:Sint-Franciscus-Xaveriuskerk_(Amersfoort)',
    'https://www.vandeburgtenstrooij.nl/monumentenonderhoud/gefaseerde-restauratie-en-monumentaal-onderhoud-van-kerk-en-pastorie-van-de-st',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000344112','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
