import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='laurentiuskerk-bergambacht';
const origin=[113429,438297];
const angle=.95*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.53;
const base=-1.24;
const relative=nap=>nap-groundNap;
const roofPlanes=[[0,1.224,18.474],[.004,-1.218,19.052]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}


const nave=roofed([[-14.64,-3.47],[-14.47,-5.58],[13.17,-5.93],[13.40,6.11],
  [-14.45,6.43],[-14.72,3.54]],roofPlanes);
const gable=roofed(rect(12.88,-5.94,13.43,6.07),[[0,1.224,18.71],[.004,-1.218,19.27]]);
const eastAnnex=roofed([[12.96,-4.76],[14.41,-4.82],[14.43,-4.14],[21.32,-4.23],
  [21.64,3.52],[14.51,3.72],[14.53,4.62],[13.0,4.66]],[
  [-.073,-1.176,12.752],[.065,1.18,10.642],
]);
const southChapel=roofed([[6.99,-10.98],[13.01,-11.06],[13.17,-4.76],[7.14,-4.70]],[
  [-1.208,-.006,24.731],[1.217,-.027,.383],
]);
const southGable=roofed(rect(6.99,-11.17,13.02,-10.74),[
  [-1.208,-.006,24.97],[1.217,-.027,.61],
]);
const northChapel=roofed([[7.13,5.75],[13.38,5.72],[13.99,9.96],[13.10,10.26],[7.23,10.40]],[
  [1.247,-.029,.089],[-1.236,.041,25.659],
]);
const northGable=roofed([[7.10,9.90],[13.97,9.78],[13.12,10.51],[7.54,10.68]],[
  [1.247,-.029,.38],[-1.236,.041,25.96],
]);
const westTower=prism([[-20.16,-3.49],[-13.60,-3.50],[-13.60,3.60],[-20.11,3.64]],base,relative(20.24));
const upperTower=prism(rect(-20.05,-3.45,-13.65,3.55),relative(19.97),relative(27.29));
const bellLevel=prism(rect(-20.045,-3.42,-13.67,3.54),relative(27.01),relative(30.47));
const cornice=taper(rect(-20.03,-3.40,-13.69,3.52),rect(-20.24,-3.60,-13.52,3.72),30.04,30.50);
const cap=hull([...ring3(rect(-20.20,-3.55,-13.55,3.66),relative(30.44)),
  [-16.75,.03,relative(38.60)]]);
const westPortal=roofed(rect(-21.82,-2.14,-19.94,2.50),[[0,1.11,6.93],[0,-1.11,7.34]]);
const buttresses=[
  [[-21.81,-3.41,-19.72,-1.96],[-21.08,-3.26,-19.74,-2.04],21.96],
  [[-21.75,2.41,-19.68,3.66],[-21.07,2.53,-19.77,3.56],23.0],
  [[-20.18,-5.31,-18.80,-3.22],[-20.08,-4.61,-18.93,-3.25],23.56],
  [[-20.06,3.42,-18.79,5.28],[-19.99,3.44,-18.94,4.72],23.30],
];
const piers=buttresses.map(([lo,hi,z])=>taper(rect(...lo),rect(...hi),groundNap+base,z));
for(const [x,y,side] of [[-13.87,-5.60,-1],[-8.12,-5.66,-1],[-2.90,-5.72,-1],[-13.64,6.23,1],
  [-8.00,6.25,1],[-2.70,6.19,1],[2.65,6.17,1]]){
  const lo=side<0 ? y-1.6 : y-.26;
  const hi=side<0 ? y+.24 : y+1.00;
  piers.push(taper(rect(x-.46,lo,x+.46,hi),rect(x-.39,y-.32,x+.39,y+.37),groundNap+base,10.12));
}
const openings=[
  recess(-21.83,.19,0,1,1,0,2.35,2.77,6.35,.53),
  recess(-20.17,.17,0,1,1,0,2.03,8.75,16.91,.54),
  recess(10.03,-11.17,1,0,0,1,2.65,3.93,10.69,.55),
  recess(10.50,10.42,1,0,0,-1,2.27,3.87,10.73,.54),
  recess(21.54,-.22,0,1,-1,0,1.46,2.91,7.59,.48),
];
for(const x of [-11.13,-5.19,.67,5.12]){
  openings.push(recess(x,-5.75,1,0,0,1,1.93,4.95,10.92,.47));
  if(x < 3) openings.push(recess(x,6.31,1,0,0,-1,1.86,5.08,11.06,.50));
}
for(const shift of [-2.27,-.79,.71,2.24]){
  const lo=Math.abs(shift)>1.5 ? 27.68 : 27.29;
  const hi=Math.abs(shift)>1.5 ? 29.65 : 30.06;
  openings.push(recess(-20.10,shift,0,1,1,0,.98,lo,hi,.57));
  openings.push(recess(-13.67,shift,0,1,-1,0,.98,lo,hi,.53));
  openings.push(recess(-16.86+shift,-3.43,1,0,0,1,.98,lo,hi,.54));
  openings.push(recess(-16.86+shift,3.57,1,0,0,-1,.98,lo,hi,.54));
}
for (const x of [-18.84,-17.50,-16.10,-14.70]){
  openings.push(recess(x,-3.46,1,0,0,1,.93,17.1,25.9,.38));
  openings.push(recess(x,3.58,1,0,0,-1,.93,17.1,25.9,.38));
}
const structure=union([nave,gable,eastAnnex,southChapel,southGable,northChapel,northGable,
  westTower,upperTower,bellLevel,cornice,cap,westPortal,...piers]);
const church=new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Laurentiuskerk (Bergambacht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16,7],[-10,8],[-4,8],[3,8],[15,8],[17,-8],[23,-3],[23,3],[10,-13],[-4,-9],[-10,-9]],
  replacesBuildings:['NL.IMBAG.Pand.0491100001309781'],
  description:'Eenbeukige gotische kerk met twee ongelijke zijkapellen, getrapte steunberen en zware westtoren met piramidedak.',
  realWorld:{address:'Kerksingel 2 en 2A, Bergambacht',construction:'middeleeuwse kerk; schip verhoogd 1681–1683; toren hersteld na brand 1891 en spits hersteld in 1963',monuments:[9008,9009],bagFootprintM2:514.24,groundNapM:groundNap,nokNapM:18.94,ahn5SpireNapM:38.64},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9008',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/9009','https://www.hervormdbergambacht.nl/de_grote_of_st_laurentiuskerk/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Bergambacht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0491100001309781','https://www.ahn.nl/ahn-viewer'],
}});
