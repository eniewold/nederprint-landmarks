import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "boomkerk-amsterdam";
const origin = [118481,488510];
const angle = 54.26*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .59;
const base = -.45;
const z = (nap) => nap-groundNap;
const front = [-1,0], back = [1,0], left = [0,1], right = [0,-1];

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(58)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}
function pier([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.23,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.23,z(cap))]);
}

const axisV = 2.52;
const crossU = 2.46;
const ridge = 23.18;
const nave = roofed(rect(-21.95,-4.18,15.10,9.20),along(axisV,ridge,.992));
const transept = roofed([
  [-4.12,-10.88],[8.98,-10.89],[9.32,-8.04],[9.42,14.95],[9.37,15.28],
  [-4.32,15.26],[-4.32,9.86],[-4.12,8.52],
],across(crossU,ridge,.988));

// De lagere zijbeuken hebben telkens drie gelijksoortige dwarskappen.
const northAisle = roofed(rect(-21.76,8.52,-3.96,15.27),[[0,-.61,18.90]]);
const southAisle = roofed(rect(-15.27,-10.34,-3.98,-4.05),[[0,.612,16.06]]);
const northBayRidges = [-18.49,-12.49,-6.49];
const southBayRidges = [-13.03,-9.64,-6.59];
const northBays = northBayRidges.map((u,i)=>roofed(
  rect(Math.max(-21.76,u-3.10),8.50,Math.min(-3.92,u+3.06),15.26),
  [...across(u,i===0?13.38:13.12,1.05),[0,-.927,23.75]]));
const southBays = southBayRidges.map(u=>roofed(
  rect(Math.max(-15.29,u-2.37),-10.34,Math.min(-3.92,u+2.10),-3.98),
  [...across(u,13.07,1.02),[0,.892,18.91]]));
const linkA = roofed(rect(-3.31,15.12,17.41,17.38),[[.012,-.082,6.08]]);
const linkB = roofed(rect(-4.33,15.13,-2.98,15.97),[[-.038,-.597,14.971]]);
const entryNW = roofed(rect(-21.75,14.62,-16.37,15.25),[[-.038,-.597,14.969]]);
const entryNWBay = roofed(circle([-18.22,15.02],1.74,28),[[-.038,-.597,14.969]]);
const sacristyNW = roofed(circle([18.72,17.36],1.46,24),[[.010,-.082,6.084]]);

// Hoge ronde apsis, bredere lage kooromloop en de lagere ronde uitbouwen.
function halfRound(u,v,radiusX,radiusY,join) {
  return [[join,v-radiusY],...Array.from({length:31},(_,i)=>{
    const a=(-90+i*6)*Math.PI/180;
    return [u+radiusX*Math.cos(a),v+radiusY*Math.sin(a)];
  }),[join,v+radiusY]];
}
const apseCentre = [15.15,2.52];
const apseOutline = halfRound(...apseCentre,6.40,6.53,14.71);
const apse = hull([...ring3(apseOutline,base),...ring3(apseOutline,z(13.45)),
  [...apseCentre,z(20.20)],[14.72,2.52,z(20.20)]]);
const ambulatoryOutline = [
  [15.02,-4.03],[18.80,-3.41],[21.88,-1.69],[22.38,-.88],
  [22.80,.25],[22.98,1.45],[23,2.50],[22.90,3.83],[22.61,5.04],[21.86,6.58],
  [20.00,7.88],[18.71,8.73],[15.03,8.96],
];
const ambulatory = roofed(ambulatoryOutline,[[-.284,-.037,11.08]]);
const ambulatoryBays = [[21.75,-2.55],[21.73,7.46]].map(site=>roofed(circle(site,.96,20),[[0,0,5.07]]));
const apseJoints = [
  roofed(rect(19.05,-3.51,21.56,-2.16),[[0,0,4.90]]),
  roofed(rect(19.40,7.20,21.51,8.42),[[0,0,4.90]]),
  roofed(rect(11.57,-4.78,15.77,-3.94),[[-.958,0,24.40]]),
];
const outerChapelEast = roofed(halfRound(24.13,-7.03,3.79,3.85,15.28), [
  [.555,.010,-4.224],[-.511,-.134,18.604],[-.014,-.550,3.911],[-.063,.577,12.835],
]);
const outerChapelWest = roofed(halfRound(23.34,11.46,3.34,3.35,15.81),[
  [.487,-.025,-2.881],[-.524,-.027,19.604],[-.02,.595,.824],[-.038,-.597,14.971],
]);
const raisedChapels = [
  roofed([[9.02,-10.32],[14.62,-10.28],[17.71,-7.58],[17.68,-4.87],[9.02,-3.86]],[
    [1.024,.029,1.503],[-.958,-.006,24.596],[0,.882,18.703],[.002,-.846,7.525],
  ]),
  roofed([[9.01,8.93],[16.45,8.95],[17.42,11.47],[14.99,15.32],[9.05,15.20]],[
    [.983,.021,1.52],[-.802,-.610,29.367],[-.082,.876,3.943],[-.010,-.900,23.537],
  ]),
];

// Hoektoren met gemetselde frontalen aan de voet van de hoge naaldspits.
const towerSite=[-18.67,-6.79];
const towerFoot=rect(-22.25,-10.36,-15.10,-3.22);
const shaft=rect(-22.11,-10.24,-15.22,-3.33);
const lip=rect(-22.34,-10.50,-15.00,-3.09);
const towerBase=prism(towerFoot,base,z(21.54));
const towerBody=prism(shaft,z(21.40),z(37.56));
const bodyBelt=loft(towerFoot,21.39,rect(-22.32,-10.43,-15.03,-3.15),21.57);
const headBelt=loft(shaft,37.18,lip,37.56);
const tipNap=51.70;
const gableShoulder=41.68;
const gableRoof = hull([
  ...ring3(rect(-22.32,-10.48,-15.02,-3.11),z(37.545)),
  ...ring3(circle(towerSite,3.32,4),z(gableShoulder)),
  [...towerSite,z(tipNap)],
]);
const towerFaces=[front,back,left,right];
const towerFrontals = towerFaces.map(([nx,ny])=>{
  const site=(d,t,h)=>[towerSite[0]+nx*d-ny*t,towerSite[1]+ny*d+nx*t,z(h)];
  return hull([
    ...[3.00,3.40].flatMap(d=>[-2.85,2.85].map(t=>site(d,t,37.45))),
    site(3.43,0,gableShoulder),site(2.85,0,gableShoulder+.05),
  ]);
});
const towerSideBay = roofed(halfRound(0,0,.85,1.50,-.22)
  .map(([u,v])=>[-18.69+v,-10.33-u]),[[0,.69,13.34]]);

// Kleine achtkantige vieringtoren.
const riderSite=[2.45,2.52];
const riderFoot=circle(riderSite,1.86,8,Math.PI/8);
const riderShaft=circle(riderSite,1.42,8,Math.PI/8);
const riderHead=circle(riderSite,1.62,8,Math.PI/8);
const riderRoofFoot=circle(riderSite,1.59,8,Math.PI/8);
const riderTip=31.14;
const rider = [
  prism(riderFoot,z(21.63),z(24.03)),
  loft(riderFoot,23.95,riderShaft,24.42),
  prism(riderShaft,z(24.26),z(26.77)),
  loft(riderShaft,26.50,riderHead,26.92),
  hull([...ring3(riderRoofFoot,z(26.90)),[...riderSite,z(riderTip)]]),
];

const portalCentres=[-.64,2.48,5.62];
const portals=portalCentres.map(v=>roofed(rect(-22.28,v-1.42,-21.76,v+1.42),along(v,7.32,1.05)));
const facadeGable=roofed(rect(-22.13,-2.65,-21.84,8.52),along(axisV,23.31,.98));
const flankGable=roofed(rect(-22.11,9.14,-21.58,15.08),along(12.12,12.93,.98));
const sideDoor=roofed(rect(.48,-11.22,4.36,-10.53),across(2.45,6.62,1.11));

function niche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:13},(_,i)=>{
    const a=i*Math.PI/12;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.42*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const section=(d,r)=>circle([0,height],r,28).map(([t,h])=>
    [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.27,radius+.37),...section(0,radius),...section(-depth,radius-1.43*depth)]);
}

const windows=[
  roundNiche([-22.13,2.52],front,13.26,2.84,.68),
  ...portalCentres.map(v=>niche([-22.28,v],front,2.25,1.12,5.87,.63,1.13)),
  ...[10.52,12.12,13.72].map(v=>niche([-22.11,v],front,.93,6.67,9.98,.36)),
  niche([2.45,-11.22],right,1.74,1.20,4.61,.51,.86),
  ...[-.27,2.46,5.22].map(u=>niche([u,-10.89],right,1.60,8.31,16.01-Math.abs(u-2.46)*.30,.59,.79)),
  ...[-.27,2.46,5.22].map(u=>niche([u,15.26],left,1.60,8.31,16.01-Math.abs(u-2.46)*.30,.59,.79)),
];
for (const v of [-1.22,.03,1.28,2.53,3.78,5.03,6.28]) {
  windows.push(niche([-22.13,v],front,.88,18.33-Math.abs(v-2.52)*.64,
    21.02-Math.abs(v-2.52)*.82,.38,.43));
}
for (const u of [-12.60,-7.29,11.52]) {
  windows.push(niche([u,-4.18],right,2.04,13.66,16.55,.47));
  windows.push(niche([u,9.20],left,2.04,13.66,16.55,.47));
}
for (const [sites,v,n] of [[northBayRidges,15.26,left],[southBayRidges,-10.34,right]]) {
  for (const u of sites) {
    for (const d of [-.87,.87]) windows.push(niche([u+d,v],n,1.14,4.11,8.64,.45));
  }
}
for (const t of [-67,-43,-21,0,21,43,67]) {
  const a=t*Math.PI/180, nx=Math.cos(a),ny=Math.sin(a);
  const u=apseCentre[0]+6.40*nx, v=apseCentre[1]+6.53*ny;
  if (Math.abs(t)<=43) windows.push(niche([u,v],[nx,ny],1.18,6.68,11.85,.49,.59));
  windows.push(niche([u,v],[nx,ny],.91,12.15,13.17,.23,.44));
}
for (const [u,v,r1,r2] of [[24.13,-7.03,3.79,3.85],[23.34,11.46,3.34,3.35]]) {
  for (const t of [-67,-45,-22,0,22,45,67]) {
    const a=t*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a);
    windows.push(niche([u+r1*nx,v+r2*ny],[nx,ny],.93,2.26,4.72,.34,.45));
  }
}
for(const [site,normal] of [
  [[-22.11,-6.79],front],[[-15.22,-6.79],back],[[-18.67,-10.24],right],[[-18.67,-3.33],left],
]){
  const [nx,ny]=normal;
  for (const t of [-1.76,0,1.76]) {
    const p=[site[0]-ny*t,site[1]+nx*t];
    windows.push(niche(p,normal,1.25,33.60,36.64,.68,.62));
    windows.push(niche(p,normal,1.13,22.64,30.50,.48,.56));
  }
  windows.push(roundNiche(site,normal,32.18,1.04,.47));
}
for(const [site,normal] of [[[-22.25,-6.79],front],[[-18.67,-10.36],right]]) {
  const [nx,ny]=normal;
  for(const t of [-1.06,0,1.06]) windows.push(niche([site[0]-ny*t,site[1]+nx*t],normal,.79,
    11.28,14.10,.36));
}
for(let i=0;i<8;i++){
  const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  windows.push(niche([riderSite[0]+1.31*nx,riderSite[1]+1.31*ny],[nx,ny],.72,24.74,26.35,.32,.54));
}

function dormer(u,v,dx,dy,height) {
  const p=(d,t,h)=>[u+dx*d-dy*t,v+dy*d+dx*t,z(h)];
  return hull([
    ...[-.60,.53].flatMap(d=>[-.51,.51].map(t=>p(d,t,height-1.6))),
    p(.53,-.51,height+.13),p(.53,.51,height+.13),p(.53,0,height+.73),
    p(-.48,0,height+1.04),
  ]);
}
const dormers=[
  ...[-18.22,-12.71,-7.06,11.30].flatMap(u=>[
    dormer(u,-.58,0,-1,ridge-.992*(axisV+.58)),
    dormer(u,5.63,0,1,ridge-.992*(5.63-axisV)),
  ]),
  ...[-6.65,11.85].flatMap(v=>[
    dormer(-.82,v,-1,0,ridge-.988*(crossU+.82)),
    dormer(5.77,v,1,0,ridge-.988*(5.77-crossU)),
  ]),
];
const piers=[
  ...[-19.31,-15.72,-9.67,-3.99].map(u=>pier([u,15.22],left,.93,.27,9.19,10.05)),
  ...[-14.64,-9.88,-4.39].map(u=>pier([u,-10.30],right,.93,.28,9.09,9.97)),
  pier([-4.12,-10.59],right,1.03,.30,14.31,15.21),
  pier([8.98,-10.60],right,1.03,.30,14.31,15.21),
  pier([-4.25,15.10],left,1.03,.29,14.31,15.21),
  pier([9.16,15.11],left,1.03,.29,14.31,15.21),
];
const composition=union([nave,transept,northAisle,southAisle,...northBays,...southBays,
  linkA,linkB,entryNW,entryNWBay,sacristyNW,apse,ambulatory,...ambulatoryBays,...apseJoints,
  outerChapelEast,outerChapelWest,...raisedChapels,towerBase,towerBody,bodyBelt,headBelt,gableRoof,
  ...towerFrontals,towerSideBay,...rider,...portals,facadeGable,flankGable,sideDoor,...dormers,...piers]);
const church = composition.subtract(union(windows)).simplify(.004);
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0){
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0363100012119680";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Boomkerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-32,-11],[-32,-3],[-32,5],[-28,12],[-14,-15],[0,-21],[10,-20],[17,-18],
      [24,-15],[29,-10],[29,-4],[29,5],[29,14],[-8,18]],
    replacesBuildings:[bag],
    description:"Neoromaanse kruisbasiliek met een hoge hoektoren, drie portalen en ronde kooruitbouwen.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:ridge,towerTipNapM:tipNap,towerCentreLocalMetres:towerSite,
      crossingTipNapM:riderTip,crossingCentreLocalMetres:riderSite},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/529085",
      "https://www.rkamsterdamwest.nl/locaties/de-boom",
      "https://commons.wikimedia.org/wiki/Category:Boomkerk",
    ],
  },
});
