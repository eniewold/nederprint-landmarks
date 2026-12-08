import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'het-speelhuis-helmond';
const origin = [173153,387800];
const angle = -18.36 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 18.29;
const base = -.875;
const h = nap => nap-groundNap;
const bag = 'NL.IMBAG.Pand.0794100000395945';

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,floor,h(74)));
}

// Een gesloten mantel uit doorlopende kapvlakken tussen gemeten profielen.
// De macht maakt de dwarsdoorsnede ronder bij de top van de torenhelm.
function roundedRoof(cx,cy,sections,sides=24) {
  const vertices = sections.flatMap(([z,r,power=1])=>
    Array.from({length:sides},(_,i)=>{
      const theta = 2*Math.PI*i/sides;
      const x = Math.cos(theta), y = Math.sin(theta);
      if (power==='vierkant' || power==='achthoek') {
        const a = Math.abs(x), b = Math.abs(y);
        const radial = r/Math.max(a,b,power==='achthoek'?(a+b)/(1+Math.tan(Math.PI/8)):0);
        return [cx+radial*x,cy+radial*y,h(z)];
      }
      return [cx+r*Math.sign(x)*Math.abs(x)**power,
        cy+r*Math.sign(y)*Math.abs(y)**power,h(z)];
    }).flat());
  const upper = (sections.length-1)*sides;
  const triangles = [];
  for (let i=1; i<sides-1; i++) triangles.push(0,i+1,i,upper,upper+i,upper+i+1);
  for (let ring=0; ring<sections.length-1; ring++) {
    for (let i=0; i<sides; i++) {
      const a = ring*sides+i;
      const b = ring*sides+(i+1)%sides;
      triangles.push(a,b,b+sides,a,b+sides,a+sides);
    }
  }
  return new Manifold({numProp:3,vertProperties:Float32Array.from(vertices),
    triVerts:Uint32Array.from(triangles)});
}

function semiArc(cx,cy,rx,ry,axis) {
  return Array.from({length:11},(_,i)=>{
    const t = Math.PI*i/10;
    return axis==='x'
      ? [cx+rx*Math.sin(t),cy+ry*Math.cos(t)]
      : [cx+rx*Math.cos(t),cy+ry*Math.sin(t)];
  });
}
function apse(outline,eave,ridgePoint) {
  return hull([...ring3(outline,base),...ring3(outline,h(eave)),ridgePoint]);
}

// Het rechthoekige paviljoen heeft een terugliggende glazen pui en een
// ononderbroken dakrand. De onderkant van de rand loopt schuin op.
const pavilionOuter = [[-24.57,-23.81],[29.72,-23.78],[29.72,23.76],[-24.55,23.77]];
const pavilionWall = [[-23.64,-22.87],[28.79,-22.84],[28.79,22.83],[-23.62,22.84]];
const pavilion = hull([...ring3(pavilionWall,base),...ring3(pavilionWall,h(21.86)),
  ...ring3(pavilionOuter,h(23.13))]);
const passage = roofed([[-33.27,9.52],[-24.14,9.50],[-24.14,12.42],[-33.27,12.31]],
  [[.003,-.002,23.195]]);

// De driebeukige kerk behoudt de nokken van het schip en het koor en de
// twee rondgesloten armen van het dwarsschip.
const nave = roofed(rect(-32.06,-6.69,-8.92,6.70),[[.002,1.016,38.145],[.002,-1.016,38.242]]);
const northAisle = roofed([[-32.08,6.04],[-10.46,6.10],[-9.98,10.15],[-32.06,9.66]],
  [[.002,-.465,29.746]]);
const southAisle = roofed([[-32.02,-9.64],[-26.65,-9.63],[-26.64,-10.41],[-24.42,-10.48],
  [-24.45,-11.60],[-21.89,-11.53],[-16.98,-10.03],[-10.36,-12.14],[-10.36,-6.06],[-32.07,-6.08]],
  [[.004,.448,29.702]]);
const narthex = roofed([[-35.64,-5.95],[-31.36,-5.94],[-31.31,5.86],[-35.45,5.66]],
  [[.901,0,55.654]]);
const crossing = roofed(rect(-10.49,-10.43,2.85,10.37),
  [[1.016,0,42.343],[-1.016,0,34.551]]);
const northArm = apse(semiArc(-3.85,10.01,6.61,7.23,'y'),31.52,[-3.85,9.82,h(38.08)]);
const southArm = apse(semiArc(-3.85,-10.02,6.63,-7.72,'y'),31.52,[-3.85,-9.98,h(38.12)]);
const choir = roofed(rect(.43,-6.60,12.45,6.61),[[.001,1.014,38.226],[.001,-1.014,38.254]]);
const eastApse = apse(semiArc(12.03,.02,7.74,6.51,'x'),31.54,[11.93,.02,h(38.24)]);

const sideChapels = [
  roofed([[3.02,6.69],[12.10,6.51],[12.33,9.52],[11.27,10.24],[5.01,10.24],[3.03,9.81]],
    [[-.001,-.417,29.470]]),
  roofed([[3,-10.36],[10.23,-10.36],[10.23,-6.32],[2.98,-6.31]],
    [[-.002,.427,29.412]]),
  roofed([[5.53,-16.92],[18.48,-16.15],[18.48,-9.32],[5.54,-9.52]],
    [[0,.999,39.35],[0,-.999,14.74],[1.013,0,18.42],[-1.013,0,42.72]]),
  roofed([[4.96,9.93],[12.35,9.14],[12.31,11.44],[8.65,12.69],[7.28,12.77],[4.99,11.77]],
    [[1.02,0,18.25],[-1.02,0,35.88],[0,.86,17.13],[0,-.86,37.07]]),
];

// Trommel, koepel en kleine lantaarn boven de viering.
const drumCentre = [-3.84,-.03];
const domeAndDrum = roundedRoof(...drumCentre,[
  [base+groundNap,6.61,'achthoek'],[41.14,6.61,'achthoek'],[41.92,6.78,'achthoek'],
  [43.52,6.03,.96],[44.17,5.99,.96],[45.34,5.77,.97],
  [46.49,5.16],[47.56,4.37],[48.36,3.54],[49.06,2.52],[49.42,1.38],
  [49.86,1.33],[51.41,1.04],[51.83,1.26],[52.20,1.23],
  [52.94,.97],[53.70,.69],[54.62,.45],[55.12,.13],
],32);

// De historische hoge westtoren met brede hoeksteunberen en gebogen helm.
const towerCentre = [-34.94,8.85];
const tower = roundedRoof(...towerCentre,[
  [base+groundNap,3.28,'vierkant'],[49.31,3.28,'vierkant'],
  [50.18,3.36,'vierkant'],[51.03,3.01,'vierkant'],[55.48,3.01,'vierkant'],
  [56.25,3.31,.55],[57.38,3.03,.59],[59.39,2.87,.63],[61.66,2.67,.67],
  [63.50,2.26,.72],[65.13,1.65,.78],[66.54,.75,.91],[67.36,.44],[68.16,.19],
  [68.43,.10],
],24);
const towerCorners = [[-38.65,5.55,-37.22,6.54],[-38.66,11.12,-37.25,12.51],
  [-32.71,11.10,-31.28,12.51],[-32.70,5.16,-31.38,6.56]]
  .map(([x0,y0,x1,y1],i)=>roofed(rect(x0,y0,x1,y1),[[i<2?.53:-.53,0,i<2?60.55:23.48]]));

function roundTower(cx,cy,r,wall,peak) {
  return roundedRoof(cx,cy,[[base+groundNap,r],[wall-.24,r],[wall+.24,r*1.03],
    [wall+.83,r*.84],[peak-1.42,r*.46],[peak-.57,r*.23],[peak,.12]],16);
}

const lesserTowers = [
  roundTower(-35.42,-7.59,1.94,37.56,43.98),
  roundTower(12.81,7.52,1.06,35.18,39.19),
  roundTower(12.93,-7.38,1.07,35.04,39.09),
];
const baptistry = roofed(semiArc(-30.38,-9.44,1.84,-1.86,'y'),
  [[.001,.447,29.733]]);

function opening([x,y],[u,v],position,profile,depth) {
  const size = Math.hypot(u-x,v-y);
  const tx = (u-x)/size, ty = (v-y)/size;
  return prism(profile.map(([dx,z])=>[dx,h(z)]),-depth,.69).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.25,0, x+position*tx,y+position*ty,0,1,
  ]);
}

function arch(a,b,position,width,sill,spring,rise,depth) {
  const r = width/2;
  const crown = Array.from({length:7},(_,i)=>{
    const t = i*Math.PI/6;
    return [r*Math.cos(t),spring+rise*Math.sin(t)];
  });
  return opening(a,b,position,[[-r,sill],[r,sill],...crown],depth);
}

const detail = [];
for (const x of [3.07,7.17,11.28,15.37,19.46]) {
  detail.push(arch([-31.97,-6.63],[-10.57,-6.64],x,1.43,27.28,30.18,.63,.66),
    arch([-10.57,6.66],[-31.96,6.68],x,1.43,27.30,30.16,.62,.65));
}
const west = [[-38.22,12.13],[-38.22,5.55]];
const north = [[-31.67,12.13],[-38.22,12.13]];
for (const face of [west,north]) {
  for (const u of [2.12,4.38]) detail.push(arch(...face,u,1.16,51.57,54.29,.49,.59));
  detail.push(arch(...face,3.25,1.07,34.35,44.7,.58,.57));
  const clock = Array.from({length:14},(_,i)=>{
    const t = 2*Math.PI*i/14;
    return [1.01*Math.cos(t),47.81+1.01*Math.sin(t)];
  });
  detail.push(opening(...face,3.25,clock,.47));
}

for (const [a,b] of [[pavilionWall[1],pavilionWall[2]],[pavilionWall[2],pavilionWall[3]]]) {
  const width = Math.hypot(b[0]-a[0],b[1]-a[1]);
  for(let u=3.35;u<width-2.60;u+=6.29) {
    detail.push(opening(a,b,u,[[-2.08,19.07],[2.08,19.07],[2.08,21.14],[-2.08,21.14]],.54));
  }
}

const solid = union([pavilion,passage,nave,northAisle,southAisle,narthex,crossing,
  northArm,southArm,choir,eastApse,...sideChapels,domeAndDrum,
  tower,...towerCorners,...lesserTowers,baptistry])
  .subtract(union(detail));
const unsupported = downFaces(solid,base);
console.log('Overhang',unsupported,'verbonden delen',solid.decompose().length,'genus',solid.genus());
if(solid.decompose().length!==1 || solid.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de aansluiting van basiliek, paviljoen en torenhelmen.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',solid]], catalog:{
    name:'Het Speelhuis (Helmond)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-40.25,-8.25],[-41.17,-2.62],[-40.96,3.84],[-40.59,10.71],
      [-37.16,14.63],[-31.63,15.61],[-27.19,15.55],[-26.24,21.22],[-25.75,25.89],
      [-20.25,26.35],[-13.43,26.33],[-6.37,26.25],[.52,26.32],[7.55,26.29],
      [14.61,26.27],[21.49,26.24],[27.85,26.17],[32.54,23.68],[32.55,17.60],
      [32.44,10.72],[32.38,3.80],[32.45,-3.11],[32.54,-10.08],[32.55,-17.07],
      [32.50,-23.19],[27.43,-26.40],[20.38,-26.34],[13.62,-26.27],[6.58,-26.36],
      [-.44,-26.41],[-7.38,-26.42],[-14.28,-26.45],[-20.41,-26.11],
      [-25.88,-22.56],[-26.17,-16.97],[-31.98,-14.35],[-37.81,-12.07]],
    replacesBuildings:[bag],
    description:'Het Speelhuis in de voormalige neobyzantijnse Onze-Lieve-Vrouwekerk, met vieringkoepel, historische torens en het glazen theaterpaviljoen.',
    realWorld:{
      address:'Speelhuisplein 2, Helmond', bagRegisteredYear:1915, churchCompletedYear:1928,
      theaterOpenedYear:2013, pavilionOpenedYear:2018, monumentNumber:513034, monumentComplexNumber:513032,
      churchArchitect:'Albert en Jos Margry', pavilionArchitect:'Van Dongen en Koschuch',
      groundNapM:groundNap, bagFootprintM2:2839.38, pavilionRoofNapM:23.13, domeLanternPeakNapM:55.12,
      sourceAhn4HighestReturnNapM:67.9674, sourceAhn5HighestReturnNapM:71.072,
      modelMainTowerTopNapM:68.43,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/513034',
      'https://theaterspeelhuis.nl/over-ons/karakteristieke-locatie',
      'https://koschuch.com/projects/a-project/',
      'https://www.aarts-bouw.nl/projecten/renovatieuitbreiding-speelhuis-helmond/',
      'https://www.omroepbrabant.nl/nieuws/6026268/nieuwe-stoelen-voor-het-speelhuis-in-helmond',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/4fca736b-7de4-5db4-8c92-556a5caab802',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0794100000395945',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
