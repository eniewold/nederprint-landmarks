import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='laurentiuskerk-voorschoten';
const origin=[91180,460631];
const angle=-45.72*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.80;
const base=-.72;
const z=nap=>nap-groundNap;
const box=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(55)));
}
function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [below,lower]=stations[i];
    return hull([...ring3(lower,z(below)),...ring3(upper,z(top))]);
  }));
}
function octagon(x,y,r,rotation=Math.PI/8) {
  return Array.from({length:8},(_,i)=>{
    const a=rotation+i*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}

// De kap van het schip loopt door over de administratieve grens tussen de twee BAG-panden.
const nave=roof([[-12.396,-7.702],[16.537,-7.708],[21.742,-7.680],[22.356,-3.692],
  [24.068,-3.653],[25.35,-3.040],[25.45,4.96],[23.25,5.13],[22.034,10.168],
  [-12.359,10.173]],[[.002,.925,18.835],[-.008,-.926,20.631]]);
const choir=roof([[22.721,-3.658],[23.15,-3.72],[26.17,-2.682],[27.948,-.092],
  [27.95,3.892],[26.255,5.01],[25.077,4.80],[23.14,4.826]],[
  [.002,.925,18.835],[-.008,-.926,20.631],[-.811,-.571,39.22],[-.844,.656,39.197],
  [-1.15,.095,47.02],
]);
const sideEntries=roof([[12.193,10.02],[22.245,9.827],[27.947,9.818],[27.949,14.404],
  [14.755,14.363],[12.21,14.366]],[[.025,-.037,4.358]]);
const choirRooms=roof([[22.02,9.862],[23.15,5.141],[25.44,4.914],[26.29,4.97],[27.948,3.874],
  [27.95,10.101]],[[ -.010,-.088,6.238]]);
const southChapel=roof([[16.527,-7.616],[16.531,-10.264],[25.20,-10.26],[25.197,-7.678],
  [26.127,-7.538],[26.009,-4.75],[22.234,-4.70],[21.626,-7.58]],
  [[0,.052,4.168]]);
const vestry=roof([[21.64,-7.669],[26.117,-7.642],[26.015,-3.654],[23.05,-3.699],
  [22.321,-3.72]],[[ -.014,.094,6.093]]);
const vestryPorch=roof([[25.832,-7.635],[27.40,-7.478],[27.405,-3.667],[25.835,-3.694]],
  [[-.595,-.015,19.691]]);
const tallChimney=loft([
  [8.14,box(20.912,21.968,-4.925,-3.872)],[19.79,box(20.927,21.958,-4.910,-3.887)],
  [20.00,box(20.853,22.03,-4.984,-3.813)],[20.55,[[21.448,-4.404]]],
]);

// De Herdershoeve en lage bondszaal sluiten aan op de kooromgang.
const rectory=roof([[14.745,14.322],[27.95,14.313],[27.95,26.788],[14.749,26.792]],[
  [.008,.846,-2.831],[-.001,-.839,31.574],[.854,-.004,-3.462],
  [-.879,.003,33.863],[.009,.009,12.425],
]);
const rectoryDormer=roof([[14.745,19.8],[17.676,19.59],[17.61,21.99],[14.745,22.09]],[
  [-.05,-.407,20.862],[-.061,.402,4.581],[.577,.021,3.351],
]);
const rectoryChimneys=[
 [15.484,24.54,12.12],[26.728,24.82,12.198],
].map(([x,y,h])=>loft([
  [h-2.85,box(x-.43,x+.43,y-.46,y+.46)],[h-.21,box(x-.425,x+.425,y-.453,y+.453)],
  [h-.10,box(x-.491,x+.491,y-.52,y+.52)],[h,box(x-.47,x+.47,y-.49,y+.49)],
]));

// Het vierkante onderwerk draagt de achtzijdige klokgeleding en naaldspits met frontalen.
const tx=-15.084,ty=1.145;
const square=(hx,hy)=>box(tx-hx,tx+hx,ty-hy,ty+hy);
const tower=loft([
  [base+groundNap,[[-17.77,-.972],[-12.18,-.971],[-12.16,3.534],[-17.772,3.535]]],
  [5.26,square(2.69,2.351)],[6.06,square(2.69,2.348)],[6.22,square(2.54,2.26)],
  [14.49,square(2.54,2.26)],[14.71,square(2.45,2.24)],[19.83,square(2.45,2.24)],
  [20.31,square(2.67,2.43)],[20.85,square(2.65,2.40)],[21.39,square(2.47,2.31)],
  [26.74,square(2.46,2.305)],[27.17,square(2.65,2.42)],[27.39,square(2.59,2.36)],
]);
const lanternRing=r=>octagon(tx+.012,ty-.082,r);
const lantern=loft([
  [26.88,lanternRing(2.30)],[27.76,lanternRing(2.12)],[28.13,lanternRing(2.10)],
  [30.44,lanternRing(2.08)],[32.18,lanternRing(1.95)],[33.39,lanternRing(1.87)],
]);
const tipNap=47.43;
const spire=loft([
 [32.05,lanternRing(1.66)],[34.34,lanternRing(1.58)],[37.16,lanternRing(1.16)],
 [40.47,lanternRing(.79)],[43.50,octagon(tx+.096,ty-.128,.45)],[45.18,octagon(tx+.128,ty-.190,.32)],
 [46.08,octagon(tx+.156,ty-.217,.22)],[tipNap,[[-14.861,.874]]],
]);
const lanternGables=Array.from({length:8},(_,i)=>{
 const a=i*Math.PI/4;
 const shape=(d,w)=>[[d,-w],[d,w],[d+.46,w],[d+.46,-w]].map(([along,across])=>
   [tx+.012+along*Math.cos(a)-across*Math.sin(a),ty-.082+along*Math.sin(a)+across*Math.cos(a)]);
 return loft([[29.07,shape(1.27,.657)],[32.01,shape(1.32,.617)],
   [33.16,shape(1.23,.467)],[34.78,shape(1.02,.105)]]);
});
const cornerCaps=[[-17.17,-.740],[-17.14,3.019],[-13.025,-.766],[-13.025,3.025]].map(([x,y])=>loft([
  [23.88,box(x*.89+tx*.11-.24,x*.89+tx*.11+.24,y*.90+ty*.10-.23,y*.90+ty*.10+.23)],[27.86,box(x-.43,x+.43,y-.41,y+.41)],
  [28.85,[[x,y]]],
]));
const broadPortal=roof([[-17.824,-.452],[-17.828,2.947],[-16.80,2.93],[-16.80,-.409]],
  [[0,1.3,5.92],[0,-1.3,8.94],[.791,0,20.733]]);

function buttress(x,y,nx,ny,w,d,top) {
  const section=(width,lo,hi)=>[[-width/2,lo],[width/2,lo],[width/2,hi],[-width/2,hi]]
    .map(([along,offset])=>[x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,section(w,-.48,d)],[top-1.42,section(w,-.49,d)],
    [top-.62,section(w*.91,-.50,d*.78)],[top,section(w*.82,-.51,.03)],
  ]);
}
const piers=[
  ...[-12.06,-7.21,-2.40,2.39,7.23,12.03,16.51,21.76].flatMap(x=>[
    buttress(x,-7.69,0,-1,.91,.26,11.67),buttress(x,10.15,0,1,.92,.29,11.48),
  ]),
  buttress(-17.54,-.891,0,-1,.76,.32,17.90),
  buttress(-17.54,3.461,0,1,.76,.27,17.89),
  buttress(27.714,.015,1,-.28,.78,.26,14.52),
  buttress(27.734,3.829,1,.28,.78,.24,14.50),
  buttress(26.137,-2.492,.56,-.83,.77,.24,14.42),
];
const facadePinnacles=[[-11.993,-6.99,19.58],[-11.988,9.733,19.28]].map(([x,y,h])=>loft([
  [base+groundNap,box(x-.47,x+.47,y-.46,y+.46)],[12.49,box(x-.46,x+.46,y-.46,y+.46)],
  [13.88,box(x-.43,x+.43,y-.41,y+.41)],[15.65,box(x-.285,x+.285,y-.282,y+.282)],
  [h,[[x-.029,y+.009]]],
]));

function arch([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,spring],[.72*w,spring+.58*rise],[.36*w,spring+.89*rise],
    [0,spring+rise],[-.36*w,spring+.89*rise],[-.72*w,spring+.58*rise],[-w,spring]];
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.43,depth+.57)]);
}
const cuts=[
  arch([-17.826,1.08],[-1,0],2.20,.84,4.62,1.17,.54),
  arch([-17.588,1.08],[-1,0],2.68,7.51,16.46,1.95,.49),
  arch([-15.29,-1.12],[0,-1],1.61,1.16,4.33,.81,.45),
  arch([-15.29,-1.12],[0,-1],1.78,6.67,11.86,1.31,.45),
  arch([-15.29,-1.12],[0,-1],1.91,13.07,17.57,1.33,.45),
  ...[-9.55,-4.83,0,4.79,9.63,14.49,19.11].flatMap(x=>[
    arch([x,-7.70],[0,-1],1.86,4.57,9.10,1.41,.48),
    arch([x,10.16],[0,1],1.85,4.64,9.05,1.37,.46),
  ]),
  arch([27.949,1.922],[1,0],1.61,6.35,14.62,1.21,.47),
  arch([27.05,-1.31],[.82,-.57],1.53,6.29,14.24,1.15,.42),
  ...[.035,2.196].flatMap(y=>[
    arch([-17.54,y],[-1,0],1.04,21.92,25.64,.77,.52),
    arch([-12.622,y],[1,0],1.02,21.93,25.67,.76,.52),
  ]),
  ...[-16.15,-14.07].flatMap(x=>[
    arch([x,-1.148],[0,-1],1.05,21.92,25.64,.76,.51),
    arch([x,3.45],[0,1],1.06,21.92,25.65,.76,.52),
  ]),
  ...[17.11,20.15,23.01,25.95].flatMap(x=>[3.21,6.57].map(h=>
    arch([x,26.785],[0,1],1.09,h,h+1.23,.16,.34))),
];
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(arch([tx+.012+1.889*nx,ty-.082+1.889*ny],[nx,ny],.79,28.27,31.16,.60,.36));
}

// Kleine dakkapellen steken boven beide lange dakschilden uit.
const dormers=[-4.45,8.52].flatMap(x=>[
  roof(box(x-.51,x+.51,-3.76,-2.14),[[1.27,0,17.35-1.27*x],[-1.27,0,17.35+1.27*x]]),
  roof(box(x-.50,x+.50,4.35,5.83),[[1.24,0,17.15-1.24*x],[-1.24,0,17.15+1.24*x]]),
]);
const roofJoints=[
  roof(box(22.28,23.09,-3.76,-3.66),[[ -.014,.094,6.093]]),
  roof(box(25.40,26.01,4.817,4.972),[[ -.010,-.088,6.238]]),
  roof(box(23.19,23.42,5.06,5.18),[[ -.010,-.088,6.238]]),
];
const building=union([nave,choir,sideEntries,choirRooms,southChapel,vestry,vestryPorch,
  tallChimney,rectory,rectoryDormer,...rectoryChimneys,tower,lantern,spire,...lanternGables,
  ...cornerCaps,broadPortal,...piers,...facadePinnacles,...roofJoints,...dormers]).subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Laurentiuskerk (Voorschoten)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19.56,-1.95],[-19.57,.96],[-19.57,3.79],[-17.12,5.54],[-14.29,7.39],
    [-14.14,10.68],[-11.55,12.09],[-7.95,12.20],[-4.47,12.24],[-.78,12.23],[2.98,12.27],
    [6.63,12.30],[10.49,13.81],[12.78,16.42],[12.85,19.84],[12.81,23.36],[12.79,26.56],
    [15.29,28.46],[18.54,28.54],[22.04,28.51],[25.49,28.54],[29.24,28.07],[29.61,24.67],
    [29.65,21.22],[29.66,17.72],[29.63,14.21],[29.65,10.68],[29.63,7.22],[29.63,3.88],
    [29.65,.53],[29.35,-2.69],[29.06,-6.21],[28.30,-9.41],[25.85,-11.66],[22.33,-12.07],
    [18.78,-12.10],[15.24,-11.73],[12.71,-9.69],[9.16,-9.61],[5.60,-9.64],[1.97,-9.67],
    [-1.63,-9.64],[-5.28,-9.63],[-8.77,-9.61],[-12.39,-9.54],[-14.21,-6.87],[-16.32,-3.65]],
  replacesBuildings:['NL.IMBAG.Pand.0626100000009805','NL.IMBAG.Pand.0626100000009918'],
  description:'Neogotische pseudobasiliek met westtoren, vijfzijdig koor, bondszaal en aangebouwde pastorie Herdershoeve.',
  realWorld:{address:'Leidseweg 98–102, Voorschoten',builtYears:'1866–1868',architect:'Th. Asseler',
    rijksmonumenten:[37998,515011],groundNapM:groundNap,bagFootprintM2:989.4,
    highestAHN5NapM:47.435,highestAHN4NapM:45.738,spireApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/37998',
    'https://monumentenregister.cultureelerfgoed.nl/complexen/515010',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/515011',
    'https://rkvoorschoten.nl/',
    'https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk_(Voorschoten)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0626100000009805',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0626100000009918',
    'https://www.ahn.nl/ahn-viewer'],
}});
