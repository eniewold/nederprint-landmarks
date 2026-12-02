// Koepelkerk in Bussum. +X loopt vanaf het hart van de koepel naar de Brinklaan.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'koepelkerk-bussum';
const origin = [139615,476597];
const angle = -.74 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.32;
const base = -.54;
const z = nap => nap - groundNap;
const center = [-.52,-.30];

function roofed(outline, planes) {
  let solid = prism(outline,base,z(38));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
function regular(radius, count = 20) {
  return Array.from({length:count},(_,i)=>{
    const a=2*Math.PI*(i+.5)/count;
    return [center[0]+radius*Math.cos(a),center[1]+radius*Math.sin(a)];
  });
}
function edging(lower, upper, bottom, lip, top) {
  return hull([...ring3(lower,z(bottom)),...ring3(upper,z(lip)),...ring3(upper,z(top))]);
}

const drumPlan = regular(12.12);
const drum = prism(drumPlan,base,z(18.61));
const eave = edging(regular(12.10),regular(12.36),18.21,18.59,18.75);
const dome = hull([
  ...ring3(regular(12.34),z(18.71)),...ring3(regular(9.42),z(22.65)),
  ...ring3(regular(6.32),z(26.42)),...ring3(regular(2.83),z(29.76)),
]);
const lantern = prism(regular(2.62,10),z(29.24),z(31.14));
const lanternRoof = hull([
  ...ring3(regular(2.61,10),z(30.57)),...ring3(regular(2.90,10),z(31.09)),
  [center[0]+.13,center[1]-.12,z(34.03)],
]);

const naveFront = roofed(rect(8.76,-6.90,22.82,5.38),[
  [0,.651,15.78],[0,-.647,15.47],
]);
const northArm = roofed(rect(-6.07,8.35,5.26,17.69),[
  [.652,-.009,16.001],[-.654,.011,15.198],
]);
const southArm = roofed(rect(-6.24,-17.67,6.50,-8.25),[
  [.647,-.006,15.815],[-.656,.008,15.417],
]);
const northPortal = roofed(rect(-6.07,16.00,5.25,19.55),[[0,-.507,15.64]]);
const southPortal = roofed(rect(-6.18,-20.47,6.52,-16.08),[[0,.603,17.77]]);
const doorNiches = [
  roofed(rect(-2.58,18.9,1.65,20.36),[[.424,0,6.95],[-.432,0,6.94]]),
  roofed(rect(-2.55,-21.19,1.57,-19.94),[[.424,0,6.87],[-.432,0,6.88]]),
];

const chapels = [
  roofed(rect(10.49,5.01,18.19,16.67),[
    [.789,-.007,-.679],[-.865,.007,22.559],
  ]),
  roofed(rect(10.33,-17.61,19.31,-6.44),[
    [.786,.002,-.62],[-.858,.006,22.505],
  ]),
];

const lowerPassages = [
  roofed(rect(5.15,10.70,12.77,16.61),[[.002,-.598,17.412]]),
  roofed(rect(-13.30,11.65,-5.90,16.58),[[-.002,-.609,17.58]]),
  roofed(rect(4.79,-20.38,11.30,-12.15),[[.009,.603,17.686]]),
  roofed(rect(-18.11,-17.67,-6.00,-10.78),[[.011,.609,17.925],[.616,.006,18.177]]),
];

const cornerRoofs = [];
for (const sx of [-1,1]) {
  for (const sy of [-1,1]) {
    const plan=[[sx*5.12,sy*8.15],[sx*12.12,sy*5.30],
      [sx*11.83,sy*11.93],[sx*5.25,sy*12.50]];
    cornerRoofs.push(hull([
      ...ring3(plan,base),...ring3(plan,z(11.13)),[sx*6.66,sy*6.45,z(18.84)],
    ]));
  }
}

const apsePlan = [[-18.80,-1.34],[-18.82,1.01],[-18.10,2.81],
  [-15.35,5.56],[-11.46,6.89],[-10.35,-7.29],[-15.72,-6.32],[-18.10,-3.18]];
const apse = hull([
  ...ring3(apsePlan,base),...ring3(apsePlan,z(11.25)),
  [-12.72,-.31,z(17.00)],[-9.87,-.33,z(17.05)],
]);
const utilities = [
  roofed(rect(-18.13,-21.61,-6.16,-16.99),[[.003,.048,8.123]]),
  roofed(rect(-18.10,4.27,-13.21,11.55),[[.039,-.003,7.782]]),
  roofed([[-15.09,10.12],[-12.15,10.12],[-12.47,15.53],[-13.27,13.33],[-15.06,11.52]],
    [[.731,.252,12.66]]),
];
const chimney = prism(rect(-14.65,10.32,-13.63,11.36),z(5.36),z(15.10));
const quarterRound = [
  [18.00,-10.11],[19.15,-10.11],[19.78,-9.99],[20.33,-9.73],[20.80,-9.30],
  [21.15,-8.76],[21.38,-8.18],[21.43,-7.71],[21.43,-6.62],[18.00,-6.62],
];
const sideApse = roofed(quarterRound,[[-.412,.351,16.088]]);

const parishHall = prism(rect(6.56,-33.12,16.67,-19.99),base,z(5.83));
const connection = union([
  prism(rect(6.46,-20.59,16.73,-17.68),base,z(4.22)),
  prism(rect(16.50,-24.19,25.02,-18.48),base,z(5.15)),
]);
const vicaragePlan = [[24.66,-30.67],[44.41,-30.14],[44.22,-23.75],
  [43.56,-23.75],[43.39,-18.04],[38.27,-18.22],[38.25,-17.68],
  [28.88,-17.99],[28.89,-18.44],[24.64,-18.70]];
const vicarage = roofed(vicaragePlan,[
  [.021,-.719,-4.049],[-.021,.723,32.071],[.768,.021,-9.003],[-.713,-.071,39.085],
]);

const bellFoot = prism(rect(21.83,-1.46,22.82,.56),z(14.03),z(18.27));
const bellCanopy = hull([
  ...ring3(rect(21.83,-1.46,22.82,.56),z(18.22)),
  [21.83,-.45,z(19.08)],[22.82,-.45,z(19.08)],
]);
const bellPassage = hull([21.39,23.12].flatMap(x=>
  [[-1.04,15.84],[.14,15.84],[.14,16.96],[-.45,17.74],[-1.04,16.96]]
    .map(([y,h])=>[x,y,z(h)])));
const bellGable = union([bellFoot,bellCanopy]).subtract(bellPassage);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    section.push([r*.64,spring+.58*rise],[0,spring+rise],[-r*.64,spring+.58*rise]);
  } else if (rise>0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      section.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.91*(depth+.22))]);
}
function roundNiche([x,y],[nx,ny],h,r,depth) {
  const ring=(d,rad,drop)=>circle([0,h-drop],rad,14).map(([s,k])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(k),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,.95*r,1.91*(depth+.22))]);
}
function group([x,y],[nx,ny],separation,width,bottom,top,arch,depth,number=3) {
  return Array.from({length:number},(_,i)=>{
    const j=i-(number-1)/2;
    return niche([x-ny*separation*j,y+nx*separation*j],[nx,ny],
      width,bottom,top-.17*Math.abs(j),arch,depth);
  });
}
function edges(plan) {
  return plan.map(([x,y],i)=>{
    const [ex,ey]=plan[(i+1)%plan.length];
    const d=Math.hypot(ex-x,ey-y);
    return {mid:[(x+ex)/2,(y+ey)/2],normal:[(ey-y)/d,(x-ex)/d]};
  });
}

const detail = [
  niche([22.82,-.65],[1,0],3.08,1.51,4.55,1.53,.39,true),
  niche([22.82,-.65],[1,0],2.08,1.55,3.98,1.01,.71,true),
  ...group([22.82,-.69],[1,0],1.00,.75,7.81,11.91,.58,.41,5),
  ...group([22.82,-.50],[1,0],.49,.31,13.20,13.93,.11,.25),
  ...group([22.82,2.57],[1,0],.57,.35,2.96,4.12,.16,.29,2),
  ...group([22.82,-3.92],[1,0],.57,.35,2.96,4.11,.16,.29,2),
  niche([-.43,20.36],[0,1],2.20,1.51,4.11,.76,.44),
  niche([-.48,-21.19],[0,-1],2.20,1.51,4.11,.76,.44),
  ...group([-.46,17.69],[0,1],1.02,.68,8.91,12.32,.38,.38),
  ...group([-.45,-17.67],[0,-1],1.04,.68,8.87,12.33,.38,.38),
  ...group([14.18,16.67],[0,1],1.03,.72,4.23,7.23,.41,.38),
  ...group([14.10,-17.61],[0,-1],1.03,.70,4.21,7.31,.39,.38),
  roundNiche([14.18,16.67],[0,1],8.94,.45,.28),
];
for (const y of [8.52,12.62]) {
  detail.push(...group([18.18,y],[1,0],.88,.59,3.45,6.64,.42,.40));
}
for (const y of [-8.41,-12.36]) {
  detail.push(...group([19.30,y],[1,0],.90,.59,3.46,6.10,.40,.37));
}
for (const {mid,normal} of edges(drumPlan)) {
  detail.push(...group(mid,normal,.77,.57,15.33,17.21,.37,.45));
}
for (const {mid,normal} of edges(regular(2.62,10))) {
  detail.push(niche(mid,normal,.64,29.99,30.74,.19,.32));
}
for (const [x,y,nx,ny] of [[-17.02,-4.50,-.74,-.67],[-18.42,-2.16,-.92,-.38],
  [-18.81,-.165,-1,0],[-18.45,1.96,-.93,.37],[-16.72,4.19,-.71,.70]]) {
  detail.push(...group([x,y],[nx,ny],.64,.48,6.25,9.85,.40,.39));
}
for (const x of [27.30,31.29,35.27,39.25,42.22]) {
  detail.push(niche([x,-30.38],[0,-1],1.22,2.65,5.24,.11,.43));
  detail.push(niche([x,-30.38],[0,-1],1.16,6.20,8.72,.10,.41));
}
for (const y of [-27.77,-24.55,-20.57]) {
  detail.push(niche([44.24,y],[1,0],1.10,2.66,5.19,.13,.36));
  detail.push(niche([44.24,y],[1,0],1.07,6.18,8.44,.12,.35));
}
for (const x of [-15.82,-12.67,-9.50]) {
  detail.push(niche([x,-21.61],[0,-1],.81,2.78,5.67,.08,.32));
}
for (const y of [-29.50,-26.44,-23.36]) {
  detail.push(niche([16.67,y],[1,0],1.84,2.30,4.82,.09,.38));
}

const stair = union([
  prism(rect(22.70,-2.34,23.54,1.05),base,z(1.43)),
  prism(rect(22.72,-2.28,23.25,.99),base,z(1.56)),
]);

const joinery = [
  roofed(rect(-13.39,5.08,-10.67,11.86),[[0,-.609,17.58]]),
  roofed(rect(9.26,5.10,12.79,11.06),[[.002,-.598,17.412],[0,-.30,14.31]]),
  roofed(rect(9.12,-12.39,10.64,-11.89),[[.009,.603,17.686]]),
];
const body = union([...joinery,drum,eave,dome,lantern,lanternRoof,naveFront,northArm,southArm,
  northPortal,southPortal,...doorNiches,...chapels,...lowerPassages,...cornerRoofs,apse,sideApse,
  ...utilities,chimney,parishHall,connection,vicarage,bellGable,stair]);
const model = body.subtract(union(detail));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 1 || parts.length !== 1) {
  throw new Error('Verwacht één kerkvolume met open klokkenstoel: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Koepelkerk (Bussum)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-18],[-20,-8],[-20,4],[-20,14],[-16,18],[-8,21],[0,22],[8,21],
      [16,18],[21,18],[25,10],[25,5],[25,0],[25,-5],[28,-11],[32,-14],[46,-23],[46,-30],
      [35,-34],[5,-25],[-3,-24],[-11,-24],[-20,-23]],
    replacesBuildings: ['NL.IMBAG.Pand.0381100000104599'],
    description: 'Mariakerk van Joseph en Pierre Cuypers met een brede koepel en verbonden parochiezaal en pastorie.',
    realWorld: {groundNapM:groundNap,domeDiameterM:24.24,domeEaveNapM:18.71,
      lanternTopNapM:34.03,bellGableTopNapM:19.08,bagFootprintM2:1845.75},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/513238',
      'https://h-drieeenheid.nl/over-ons/onze-locaties/',
      'https://www.historischekringbussum.nl/bussums-historisch-tijdschrift/1797-bht-31-2-pag-24-25',
      'https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouwe_van_Altijddurende_Bijstand_(Bussum)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000104599',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
