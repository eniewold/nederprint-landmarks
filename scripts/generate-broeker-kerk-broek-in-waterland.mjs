// Broeker Kerk. +X loopt van de westtoren naar het vijfzijdige koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'broeker-kerk-broek-in-waterland';
const origin = [128193,494325];
const angle = 4.40 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .13;
const base = -.67;
const z = nap => nap - groundNap;

function roofed(plan, bottom, planes) {
  let solid = prism(plan,bottom,z(48));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const southPlan = [[-13.98,-10.07],[-5.20,-9.82],[13.46,-9.78],[13.50,-8.60],
  [16.62,-8.43],[18.79,-7.59],[20.56,-5.43],[20.61,-2.55],[18.89,-.12],
  [16.39,.53],[16.05,2.13],[-12.68,2.13],[-13.98,-1.85]];
const south = roofed(southPlan,base,[
  [-.021,1.283,21.43],[.032,-1.364,11.257],[-1.159,.84,38.23],
  [-1.342,-.017,37.839],[-.945,-1.073,27.635],
]);
const north = roofed(rect(-12.72,1.57,13.23,9.34),base,[
  [-.011,1.679,6.604],[.013,-1.492,22.07],
]);
const eastRoom = roofed(rect(12.80,1.31,16.05,6.01),base,[
  [-.395,.018,9.293],
]);

const southPortal = roofed(rect(-4.44,-13.93,-.85,-9.55),base,[
  [.981,-.027,8.102],[-.988,-.071,2.44],[.073,-.942,-4.927],
]);
const northPortal = roofed(rect(-4.60,9.08,-1.28,12.55),base,[
  [1.01,0,8.30],[-1.01,0,2.35],[0,-.27,8.58],
]);
function portalCrest(x,y) {
  const shape=[[-1.66,3.98],[-1.14,4.14],[-.78,4.57],[-.62,5.51],[-.38,5.70],
    [-.37,5.86],[0,6.11],[.37,5.86],[.38,5.70],[.62,5.51],[.78,4.57],
    [1.14,4.14],[1.66,3.98]];
  return union([
    prism(rect(x-1.66,y-.19,x+1.66,y+.19),base,z(3.99)),
    ...shape.slice(1).map(([x1,h1],i)=>{
      const [x0,h0]=shape[i];
      return hull([y-.19,y+.19].flatMap(v=>[
        [x+x0,v,z(3.96)],[x+x0,v,z(h0)],[x+x1,v,z(3.96)],[x+x1,v,z(h1)],
      ]));
    }),
  ]);
}
const portalFronts = [portalCrest(-2.645,-13.90),portalCrest(-2.94,12.55)];

const piers = [];
function buttress([x,y],[nx,ny],width,length,knee,shoulder) {
  const section=[[-.28,base],[length,base],[length,z(knee)],[-.11,z(shoulder)]];
  return hull(section.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
for (const [x,y] of [[-12.31,-10.01],[-8.45,-9.98],[-4.72,-9.84],[-.82,-9.83],
  [3.00,-9.62],[6.84,-9.76],[9.96,-9.76],[13.11,-9.77]]) {
  piers.push(buttress([x,y],[0,-1],.91,.96,6.40,8.46));
}
for (const [x,y] of [[-12.30,9.09],[-8.72,9.10],[-4.96,9.30],[-.98,9.31],
  [2.74,9.34],[6.61,9.33],[9.94,9.34],[12.88,9.34]]) {
  piers.push(buttress([x,y],[0,1],.91,.96,6.56,8.48));
}
for (const [x,y,nx,ny] of [[16.29,-8.55,.09,-.996],[18.88,-7.49,.62,-.785],
  [20.52,-5.10,.96,-.28],[20.53,-2.38,.95,.31],[18.88,-.11,.63,.78]]) {
  piers.push(buttress([x,y],[nx,ny],.91,1.03,7.17,8.98));
}

const tower = union([
  prism(rect(-17.34,-7.04,-11.57,-1.83),base,z(8.15)),
  prism(rect(-17.29,-7.00,-11.62,-1.86),z(7.92),z(14.20)),
  prism(rect(-17.21,-6.92,-11.69,-1.92),z(13.97),z(20.37)),
]);
piers.push(
  buttress([-17.30,-2.43],[-1,0],1.22,1.25,4.40,6.42),
  buttress([-17.34,-6.31],[-1,0],1.34,1.23,4.46,6.54),
  buttress([-16.64,-7.00],[0,-1],1.34,1.19,3.98,6.21),
  buttress([-13.32,-7.00],[0,-1],1.37,1.25,4.45,7.51),
);

function cornice(lower,upper,apron,lip,thickness) {
  return hull([...ring3(lower,z(apron)),...ring3(upper,z(lip)),...ring3(upper,z(lip+thickness))]);
}
const towerBands = [
  cornice(rect(-17.32,-7.02,-11.58,-1.84),rect(-17.48,-7.16,-11.44,-1.70),7.51,7.79,.20),
  cornice(rect(-17.27,-6.98,-11.64,-1.87),rect(-17.40,-7.13,-11.50,-1.73),13.56,13.80,.21),
  cornice(rect(-17.20,-6.91,-11.70,-1.93),rect(-17.49,-7.21,-11.42,-1.62),19.80,20.20,.20),
];

const crown = prism(rect(-17.32,-7.02,-11.58,-1.76),z(20.26),z(21.22))
  .subtract(prism(rect(-16.58,-6.28,-12.32,-2.50),z(20.40),z(21.32)));
const lantern = prism(rect(-16.73,-6.74,-11.99,-2.04),z(20.11),z(25.24));
const lanternRoof = cornice(rect(-16.69,-6.70,-12.02,-2.08),
  rect(-17.07,-7.08,-11.64,-1.69),24.38,25.02,.16);
const [tx,ty] = [-14.35,-4.38];
function clippedSquare(half,clip) {
  return [[-half,-half+clip],[-half+clip,-half],[half-clip,-half],[half,-half+clip],
    [half,half-clip],[half-clip,half],[-half+clip,half],[-half,half-clip]]
    .map(([x,y])=>[tx+x,ty+y]);
}
const spire = hull([...ring3(clippedSquare(2.42,.47),z(25.10)),[-14.28,-4.36,z(44.14)]]);

function pointedTunnel(x,y,axis) {
  const width=1.04;
  const section=[[-width/2,21.17],[width/2,21.17],[width/2,23.08],[0,24.12],[-width/2,23.08]];
  return hull(section.flatMap(([s,h])=>[-3.29,3.29].map(d=>axis===0
    ? [x+d,y+s,z(h)] : [x+s,y+d,z(h)])));
}
const lanternOpenings = [
  pointedTunnel(tx,ty-.85,0),pointedTunnel(tx,ty+.85,0),
  pointedTunnel(tx-.85,ty,1),pointedTunnel(tx+.85,ty,1),
];

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    section.push([r*.68,spring+.58*rise],[0,spring+rise],[-r*.68,spring+.58*rise]);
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
  return hull([...ring(.23,0),...ring(-depth,1.91*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,14).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.20,r,0),...ring(-depth,.95*r,1.91*(depth+.20))]);
}
const openings = [];
for (const [x,y] of [[-10.36,-10.01],[-6.74,-9.88],[1.25,-9.69],[4.92,-9.76],
  [8.44,-9.76],[11.52,-9.77]]) {
  openings.push(niche([x,y],[0,-1],1.78,2.86,7.48,1.02,.42,true));
}
for (const x of [-10.49,-6.86,.89,4.69,8.19,11.28]) {
  openings.push(niche([x,9.34],[0,1],1.68,2.82,7.49,1.02,.43,true));
}
for (const [x,y,nx,ny] of [[14.8,-8.49,.03,-.999],[17.71,-8.04,.345,-.939],[19.63,-6.53,.783,-.622],
  [20.57,-4.00,1,0],[19.77,-1.25,.821,.571],[17.55,.19,.27,.963]]) {
  openings.push(niche([x,y],[nx,ny],1.58,2.22,7.57,1.09,.43,true));
}
openings.push(
  niche([13.23,5.25],[1,0],2.20,7.20,11.44,1.31,.43,true),
  niche([-2.645,-14.09],[0,-1],2.01,.60,3.27,.64,.45),
  niche([-2.94,12.74],[0,1],1.89,.59,3.30,.60,.44),
  roundNiche([-2.645,-14.09],[0,-1],5.14,.42,.29),
  roundNiche([-2.94,12.74],[0,1],5.08,.40,.28),
  niche([-17.34,-4.39],[-1,0],1.46,.33,4.10,.69,.42),
);
for (const [x,y,nx,ny] of [[-17.21,-4.43,-1,0],[-11.69,-4.43,1,0],
  [-14.35,-6.92,0,-1],[-14.35,-1.92,0,1]]) {
  if (nx !== 1) {
    openings.push(niche([x+nx*.08,y+ny*.09],[nx,ny],2.90,8.38,11.68,.64,.36));
  }
  openings.push(niche([x,y],[nx,ny],2.64,14.48,18.64,.52,.34));
  if (ny !== 0) openings.push(niche([x-nx*.28,y-ny*.28],[nx,ny],1.52,16.62,18.02,.23,.27));
}
for (const [x,y,nx,ny] of [[-17.32,-4.43,-1,0],[-11.58,-4.43,1,0],
  [-14.35,-7.02,0,-1],[-14.35,-1.76,0,1]]) {
  for (const shift of [-1.73,-.60,.60,1.73]) {
    openings.push(niche([x-ny*shift,y+nx*shift],[nx,ny],.62,20.45,20.86,.11,.21));
  }
}

const twoStairs = union([
  prism(rect(-3.90,-14.68,-1.41,-13.89),base,z(.35)),
  prism(rect(-3.83,-14.40,-1.48,-13.89),base,z(.52)),
  prism(rect(-4.24,12.54,-1.64,13.11),base,z(.33)),
  prism(rect(-4.17,12.54,-1.72,12.88),base,z(.48)),
]);
const all = union([south,north,eastRoom,southPortal,northPortal,...portalFronts,...piers,
  tower,...towerBands,crown,lantern,lanternRoof,spire,twoStairs]);
const model = all.subtract(union([...openings,...lanternOpenings]));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 8 || parts.length !== 1) {
  throw new Error('Verwacht één kerkvolume met acht lantaarnopeningen: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Broeker Kerk (Broek in Waterland)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-5],[-19,-10],[-17,-12],[-14,-13],[-11,-14],[-7,-14],[0,-16],[4,-15],
      [8,-13],[12,-12],[16,-12],[19,-11],[23,-9],[25,-7],[25,-4],[24,0],[23,4],[20,5],[16,8],
      [12,11],[8,11],[3,12],[-5,13],[-9,12],[-14,10],[-19,0]],
    replacesBuildings: ['NL.IMBAG.Pand.0852100000009832'],
    description: 'Laatgotische Sint-Nicolaaskerk met twee beuken, vijfzijdig koor, twee tochtportalen en een westtoren met open lantaarn.',
    realWorld: {groundNapM:groundNap,southRidgeNapM:16.51,northRidgeNapM:14.79,
      spireTipNapM:44.14,bagFootprintM2:639.50},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/11042',
      'https://broekerkerk.nl/historie/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Nicolaaskerk,_Broek_in_Waterland',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000009832',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
