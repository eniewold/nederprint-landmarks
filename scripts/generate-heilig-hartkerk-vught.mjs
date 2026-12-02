import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "heilig-hartkerk-vught";
const origin = [148057,407231];
const angle = -55.55*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.94;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(46)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
const ridgeV=1.55;
const naveRidge=27.18;
const mainNave = roofed(rect(-24.57,-5.24,3.21,8.68),along(ridgeV,naveRidge,1.033));
const southNaveWall=-10.25;
const northNaveWall=13.54;
const southAisle = roofed(rect(-24.56,southNaveWall,3.23,-4.76),[[0,.604,19.92]]);
const northAisle = roofed(rect(-24.58,7.72,3.24,northNaveWall),[[0,-.608,21.95]]);
const frontSouthAnnex = roofed(rect(-27.83,-10.03,-24.39,-5.14),[[.84,0,36.03],[0,.58,19.68]]);
const frontNorthAnnex = roofed(rect(-27.82,8.43,-24.46,13.32),[[.83,0,35.76],[0,.58,10.22]]);

// Het middendeel van het koor is hoger dan het schip; het laatste vak ligt terug.
const choirRidge=28.51;
const choir = roofed(rect(3.13,-5.23,13.95,7.65),along(ridgeV,choirRidge,1.028));
const altar = roofed(rect(13.86,-4.29,20.36,7.67),along(ridgeV,26.24,1.028));
const southChoirRoof = roofed([
  [3.15,-12.91],[5.15,-12.91],[5.15,-13.86],[8.83,-13.86],[8.85,-12.89],
  [19.46,-12.88],[19.40,-4.18],[3.14,-4.95],
],[[0,.602,21.25]]);
const northChoirRoof = roofed([
  [3.10,7.12],[19.54,7.12],[19.18,14.89],[19.49,14.88],[19.49,15.77],
  [8.88,15.69],[8.88,16.89],[5.36,16.89],[5.36,15.69],[3.10,15.90],
],[[0,-.606,23.24]]);
const southChapelReturn = roofed(rect(13.88,-8.22,19.87,-4.07),[[.012,-.621,11.21]]);
const northChapelReturn = roofed(rect(13.85,7.19,19.60,11.28),[[0,.620,9.34]]);
const eastHall = roofed(rect(19.29,-9.70,24.70,12.70),along(1.51,18.95,.520));

// Klein bouwdeel bij de koorsluiting met zelfstandig schilddak.
const rearRider = [18.91,7.19];
const rearTower = prism(rect(17.67,5.84,20.13,8.61),base,z(23.62));
const rearRiderFoot = rect(17.62,5.77,20.21,8.67);
const rearRiderRoof = hull([...ring3(rect(17.70,5.87,20.10,8.58),z(23.35)),
  ...ring3(rearRiderFoot,z(23.56)),[...rearRider,z(25.66)]]);

// De brede, sobere fronttoren kreeg in 1954 dit lage schilddak op een vlakke rand.
const tower=[-28.25,1.64];
const towerFoot = rect(-31.86,-5.24,-24.24,8.52);
const belfryBase = prism(towerFoot,base,z(35.83));
const belt = hull([
  ...ring3(rect(-31.80,-5.18,-24.31,8.46),z(35.47)),
  ...ring3(rect(-31.92,-5.30,-24.19,8.58),z(35.71)),
  ...ring3(rect(-31.92,-5.30,-24.19,8.58),z(35.89)),
]);
const towerRidge=41.66;
const towerRoof = roofed(rect(-31.09,-4.39,-25.42,7.67),[
  ...across(tower[0],towerRidge,2.055),...along(tower[1],47.45,1.930),
]).trimByPlane([0,0,1],z(35.66));

function buttress([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.23,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.23,z(cap))]);
}
const travees = [-21.22,-16.88,-12.54,-8.20,-3.86,.48];
const facadeBraces = [
  ...[-17.59,-11.03,-3.49].map(u=>buttress([u,northNaveWall],[0,1],.92,.20,11.44,13.0)),
  ...[3.56,10.66,13.48,19.00].map(u=>buttress([u,15.67],[0,1],.92,.25,11.14,12.75)),
];
const transverseRooms=[
  roofed(rect(-8.80,northNaveWall-.22,-5.25,14.72),across(-7.02,14.24,.49)),
  roofed(rect(5.36,-13.88,8.83,-12.52),across(7.10,14.22,.62)),
  roofed(rect(5.36,15.35,8.89,16.89),across(7.11,14.24,.62)),
];

function roundedNiche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:15},(_,i)=>{
    const a=i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.50),...section(0,0),...section(-depth,1.35*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const rim=(d,r)=>circle([0,height],r,28).map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...rim(.29,radius+.40),...rim(0,radius),...rim(-depth,radius-1.42*depth)]);
}
const west=[-1,0],east=[1,0],south=[0,-1],north=[0,1];
const openings = [
  roundNiche([-31.86,1.63],west,17.74,1.51,.49),
  roundedNiche([-31.86,1.64],west,.62,24.27,25.88,.27),
  roundedNiche([-28.03,-5.24],south,.60,23.96,25.66,.26),
  roundedNiche([-28.03,8.52],north,.60,23.96,25.66,.26),
  roundedNiche([-28.17,-5.24],south,.85,15.31,18.20,.31),
  roundedNiche([-28.17,8.52],north,.85,15.31,18.20,.31),
];
for (const v of [-1.76,1.64,5.04]) openings.push(roundedNiche([-31.86,v],west,2.44,7.02,11.49,.62,1.22));
for (const v of [-2.32,-.34,1.64,3.62,5.60]) {
  openings.push(roundedNiche([-31.86,v],west,1.50,29.03,33.13,.70,.75));
}
for (const [v,normal] of [[-5.24,south],[8.52,north]]) {
  for (const u of [-29.17,-27.14]) openings.push(roundedNiche([u,v],normal,1.56,29.03,33.10,.69,.78));
  openings.push(roundNiche([-28.15,v],normal,34.34,.66,.23));
}
openings.push(roundNiche([-31.86,1.64],west,34.36,.71,.24));
for (const u of travees) {
  openings.push(roundedNiche([u,-5.24],south,2.08,17.38,19.56,.36,.78));
  openings.push(roundedNiche([u,8.68],north,2.08,17.38,19.62,.36,.78));
  openings.push(roundedNiche([u,southNaveWall],south,1.63,9.25,12.76,.36,.81));
  openings.push(roundedNiche([u,northNaveWall],north,1.63,9.25,12.79,.36,.81));
}
for (const u of [5.25,8.62,12.00]) {
  openings.push(roundedNiche([u,7.65],north,1.73,18.61,21.46,.34,.86));
  openings.push(roundedNiche([u,-5.23],south,1.73,18.61,21.46,.34,.86));
}
for (const u of [9.58,12.0,15.61,17.79]) {
  openings.push(roundedNiche([u,-12.88],south,1.16,8.52,12.43,.34,.58));
  openings.push(roundedNiche([u,15.75],north,1.16,8.52,12.35,.34,.58));
}
for (const v of [-5.64,-1.92,1.70,5.26,8.87]) openings.push(roundedNiche([24.70,v],east,1.06,9.23,12.90,.32,.53));
openings.push(roundedNiche([20.13,7.19],east,1.05,21.58,23.21,.29,.52));

function roofLights(u,v,sign) {
  const f=(q)=>naveRidge-sign*1.033*(q-ridgeV);
  const x0=u-.57,x1=u+.57,y0=v-.57,y1=v+.57;
  const footprint=rect(x0,y0,x1,y1);
  return hull(footprint.flatMap(([x,y])=>[[x,y,z(f(y)-.08)],[x,y,z(f(y)+.29)]]));
}
const skylights=[-20.22,-11.71,-4.63].flatMap(u=>[roofLights(u,-1.55,-1),roofLights(u,4.82,1)]);
const church = union([mainNave,southAisle,northAisle,frontSouthAnnex,frontNorthAnnex,
  choir,altar,southChoirRoof,northChoirRoof,southChapelReturn,northChapelReturn,eastHall,
  rearTower,rearRiderRoof,belfryBase,belt,towerRoof,...facadeBraces,...transverseRooms,...skylights])
  .subtract(union(openings)).simplify(.004);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0865100000003209";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Heilig Hartkerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-34,-7],[-34,10],[0,-14],[10,-17],[20,-16],[26,-13],[27,0],[27,11],[22,15],[15,18],[1,16],[-13,17],[-24,16]],
    replacesBuildings:[bag],
    description:"Vughtse driebeukige basiliek met verhoogd koor en de brede fronttoren met vijf galmbogen en een laag schilddak.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:naveRidge,choirRidgeNapM:choirRidge,
      towerRidgeNapM:towerRidge,towerCentreLocalMetres:tower},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.vughtsmuseum.nl/2024/11/07/depotschatje-10-honderd-jaar-heilig-hartkerk/",
      "https://www.bhic.nl/ontdekken/verhalen/de-h-hartkerk-in-vught",
      "https://sites.google.com/view/parochieheiligeedithstein001/parochiekerken/h-hartkerk",
      "https://www.breda-en-omgeving.nl/fotos-vught-deel-1.htm",
    ],
  },
});
