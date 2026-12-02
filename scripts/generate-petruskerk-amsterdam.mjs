import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "petruskerk-amsterdam";
const origin = [118192,488899];
const angle = -1.27*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .96;
const base = -1.125;
const z = (nap) => nap-groundNap;
const front = [-1,0], back = [1,0], north = [0,1], south = [0,-1];

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}

const hallRidge=11.70;
const nave = roofed(rect(-11.82,-5.34,13.50,6.31), [
  [-.006,1.252,13.988],[.006,-1.172,14.827],[.004,-.007,11.645],
]);
const gableProfile = [
  [-5.24,base],[6.26,base],[6.26,z(7.14)],[5.41,z(7.14)],[1.92,z(12.18)],
  [-1.13,z(12.18)],[-4.45,z(7.11)],[-5.24,z(7.11)],
];
const gables = [[-11.99,-11.72],[13.31,13.58]].map(([start,end])=>
  prism(gableProfile,start,end).transform([0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]));

function buttress([u,v],[nx,ny],w,upper=7.30) {
  const shape=[[-.25,base],[1.19,base],[1.19,z(3.08)],[.98,z(3.38)],[.98,z(5.36)],
    [.78,z(5.65)],[.78,z(upper-.75)],[-.25,z(upper)]];
  return prism(shape,-w/2,w/2).transform([nx,ny,0,0,0,0,1,0,-ny,nx,0,0,u,v,0,1]);
}
const travees = [-11.38,-7.31,-3.23,.84,4.91,8.99,13.06];
const supports = travees.flatMap(u=>[
  buttress([u,6.25],north,.91),buttress([u,-5.28],south,.91),
]);
for (const v of [-4.84,5.82]) {
  supports.push(buttress([-11.85,v],front,.88,7.15));
  supports.push(buttress([13.52,v],back,.88,7.15));
}
const eaves = [[-5.31,-5.44],[6.27,6.41]].map(([wall,over])=>{
  const inner=wall<0?wall+.23:wall-.23;
  const foot=rect(-11.82,Math.min(wall,inner),13.49,Math.max(wall,inner));
  const top=rect(-11.82,Math.min(over,inner),13.49,Math.max(over,inner));
  return loft(foot,7.12,top,7.45);
});

// Drie afzonderlijk geregistreerde graftombes sluiten direct aan op de kerkmuren.
const tombs = [
  roofed(rect(13.45,.89,14.68,5.39),[[-.205,0,6.22]]),
  roofed(rect(13.44,-4.43,14.68,.07),[[-.21,0,5.22]]),
  roofed(rect(9.40,-6.47,12.65,-5.28),[[.02,.512,6.02]]),
  ...[-6.84,-2.74,1.31,5.39].map(u=>roofed(
    rect(u,-6.05,u+2.88,-5.26),[[0,.40,5.04]])),
  ...[-10.93,-6.84,-2.75,1.32,5.39,9.45].map(u=>roofed(
    rect(u,6.20,u+2.75,6.90),[[0,-.42,5.23]])),
];

// De onderste toren is ingebouwd. De houten klokkenkamer heeft een piramidespits.
const tower = [-9.99,.23];
const masonry = roofed(rect(-13.00,-.70,-7.81,1.68),[[0,0,12.01]]);
const gableTowerFoot=roofed(rect(-12.15,-1.88,-7.76,2.38),[[0,0,11.83]]);
const belfryFoot=rect(-12.12,-1.88,-7.84,2.35);
const belfryLip=rect(-12.28,-2.04,-7.68,2.51);
const belfry=prism(belfryFoot,z(11.62),z(16.36));
const belfryBelt=hull([
  ...ring3(belfryFoot,z(16.05)),...ring3(belfryLip,z(16.37)),...ring3(belfryLip,z(16.46)),
]);
const spireFoot=rect(-12.25,-2.01,-7.71,2.48);
const spireWaist=rect(-11.79,-1.56,-8.19,2.02);
const towerTop=23.69;
const spread=loft(spireFoot,16.425,spireWaist,17.42);
const needle=hull([...ring3(spireWaist,z(17.39)),[...tower,z(towerTop)]]);

// De luifel sluit met een afgeschuinde onderkant aan op het westportaal.
const canopy=loft(rect(-12.96,-.66,-12.71,1.62),3.20,rect(-13.56,-.66,-12.72,1.62),3.93);
const solarField = loft(rect(-5.17,-1.70,12.18,2.18),11.37,rect(-5.25,-1.78,12.25,2.25),11.80);

function arch([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:15},(_,i)=>{
    const a=i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.42*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const section=(d,r)=>circle([0,height],r,24).map(([t,h])=>
    [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.27,radius+.36),...section(0,radius),...section(-depth,radius-1.42*depth)]);
}
const windows = [
  arch([-13.00,.49],front,1.57,1.12,3.15,.51,.18),
  ...[-.27,1.23].map(v=>arch([-13.00,v],front,.86,4.24,8.64,.42,.45)),
  arch([-13.00,.49],front,.86,9.10,10.53,.39,.39),
  ...[-2.90,3.86].map(v=>arch([-11.97,v],front,1.24,2.64,5.85,.44,.62)),
  ...[-2.62,3.47].map(v=>arch([13.58,v],back,1.63,3.84,8.41,.51,.82)),
  arch([13.58,.44],back,.94,9.53,11.20,.38,.43),
];
for (const u of [-9.34,-5.27,-1.20,2.88,6.95,11.02]) {
  windows.push(arch([u,-5.34],south,1.70,3.70,6.72,.47,.86));
  windows.push(arch([u,6.31],north,1.70,3.70,6.72,.47,.86));
}
for (const [site,normal] of [
  [[-12.12,.23],front],[[-7.84,.23],back],[[-9.99,-1.88],south],[[-9.99,2.35],north],
]){
  windows.push(arch(site,normal,1.07,12.72,14.44,.44,.15));
  windows.push(roundNiche(site,normal,15.23,.58,.29));
}

const composition=union([nave,...gables,...supports,...eaves,...tombs,masonry,gableTowerFoot,
  belfry,belfryBelt,spread,needle,canopy,solarField]);
const church = composition.subtract(union(windows)).simplify(.004);
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0){
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bags = ["0363100012163298","0363100012220863","0363100012220864","0363100012220865"]
  .map(id=>`NL.IMBAG.Pand.${id}`);
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Petruskerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17,-5],[-17,2],[-17,5],[-11,9],[-6,9],[0,9],[6,9],[11,9],[17,-2],
      [17,2],[17,5],[6,-8],[0,-8],[-6,-8]],
    replacesBuildings:bags,
    description:"Oud-Sloterdijkse zaalkerk met afgeknotte kap, ingebouwde toren met houten klokkenkamer en aangebouwde graftombes.",
    realWorld:{groundNapM:groundNap,naveRoofNapM:hallRidge,towerTipNapM:towerTop,towerCentreLocalMetres:tower},
    sources:[
      ...bags.map(bag=>`https://api.3dbag.nl/collections/pand/items/${bag}`),
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/6775",
      "https://www.oudsloterdijk.nl/stichting",
      "https://commons.wikimedia.org/wiki/Category:Petruskerk_(Sloterdijk)",
    ],
  },
});
