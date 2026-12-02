import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hersteld-hervormde-gemeente-s-grevelduin-sprang-capelle";
const origin = [129466,409331];
const angle = 91.55*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.65;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(17)));
}
const ridge = 12.51;
const ridgeV = 2.37;
const westWall = 7.79;
const rear = -17.37;
const front = 17.12;
const barn = roofed([
  [rear,-3.02],[-5.69,-3.09],[-5.69,-3.85],[front,-3.85],[front,3.22],
  [17.43,3.22],[17.43,westWall],[rear,westWall],
],[[0,.982,ridge-.982*ridgeV],[0,-.979,ridge+.979*ridgeV],[1.37,0,34.63]]);

// De voormalige woongevel aan de Raadhuisstraat heeft twee gebogen schouders.
const farmFront = -17.43;
const farmCentre = 2.37;
const halfFarmProfile = [
  [-5.37,7.53],[-5.08,7.53],[-5.05,7.86],[-4.82,8.35],[-4.45,8.76],
  [-3.98,9.12],[-3.61,9.51],[-3.36,9.98],[-3.24,10.48],[-3.23,11.02],
];
const farmFrontProfile = [
  [farmCentre-5.37,base],[farmCentre+5.37,base],
  ...halfFarmProfile.map(([v,h])=>[farmCentre-v,z(h)]),
  ...halfFarmProfile.slice().reverse().map(([v,h])=>[farmCentre+v,z(h)]),
];
const farmFacade = prism(farmFrontProfile,farmFront,-17.16)
  .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
const cornice = hull([
  ...ring3(rect(farmFront,-.74,-17.23,5.50),z(10.60)),
  ...ring3(rect(-17.58,-.96,-17.23,5.70),z(10.94)),
  ...ring3(rect(-17.58,-.96,-17.23,5.70),z(11.16)),
]);

// De aangebouwde strook aan de oostgevel heeft een hogere middenpartij.
const eastStrip = roofed(rect(-5.69,-7.59,front,-3.66),[[0,0,6.42]]);
const eastRaised = roofed(rect(10.82,-7.59,14.95,-3.65),[[0,0,6.89]]);
const eastRoofVent = prism(rect(14.64,-4.98,15.78,-3.79),z(6.26),z(8.24));

const smokeStacks = [
  prism(rect(-15.17,1.92,-14.25,2.85),z(11.57),z(13.33)),
  prism(rect(-6.40,1.56,-5.47,2.51),z(11.48),z(13.27)),
];

// Een vierkant klokhuis met een afgeschuinde dakrand onder vier spitsvlakken.
const rider = [12.73,2.38];
const square = ([u,v],half) => rect(u-half,v-half,u+half,v+half);
const riderFoot = square(rider,.66);
const riderCore = square(rider,.60);
const riderLip = square(rider,.75);
const riderTop = 15.12;
const clockPost = prism(riderFoot,z(11.50),z(12.98));
const clockHousing = prism(riderCore,z(12.82),z(13.74));
const clockRoofEdge = hull([
  ...ring3(riderCore,z(13.56)),...ring3(riderLip,z(13.75)),...ring3(riderLip,z(13.82)),
]);
const clockRoof = hull([...ring3(riderLip,z(13.78)),[...rider,z(riderTop)]]);

function niche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:13},(_,i)=>{
    const a=i*Math.PI/12;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.36,-.46),...section(0,0),...section(-depth,1.31*depth)]);
}
function boxNiche([u,v],[nx,ny],w,sill,lintel,depth) {
  const rim=(d,drop)=>[[-w/2,sill],[w/2,sill],[w/2,lintel-drop],[-w/2,lintel-drop]]
    .map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...rim(.30,-.39),...rim(0,0),...rim(-depth,1.32*depth)]);
}
function roseNiche([u,v],height,radius,depth) {
  const rim=(d,r)=>circle([v,height],r,28).map(([y,h])=>[u+d,y,z(h)]);
  return hull([...rim(.27,radius+.07),...rim(0,radius),...rim(-depth,radius-1.30*depth)]);
}
const north=[1,0],south=[-1,0],east=[0,-1],west=[0,1];
const apertures=[
  niche([front,2.29],north,2.05,2.72,7.88,.42,1.03),
  roseNiche([front,2.29],10.53,.61,.28),
  boxNiche([front,-5.57],north,2.08,3.47,5.75,.34),
  boxNiche([7.21,-7.59],east,1.19,2.72,5.62,.31),
  boxNiche([3.75,-7.59],east,1.49,3.42,5.64,.33),
  boxNiche([-1.01,-7.59],east,1.49,3.42,5.64,.33),
  boxNiche([12.59,-7.59],east,1.43,3.36,5.68,.29),
  boxNiche([farmFront,2.37],south,1.42,2.66,6.52,.37),
  boxNiche([rider[0]+.60,rider[1]],north,.68,13.05,13.48,.13),
  boxNiche([rider[0],rider[1]+.60],west,.68,13.05,13.48,.13),
];
for (const v of [-1.52,.35,4.40,6.34]) {
  apertures.push(boxNiche([farmFront,v],south,1.19,3.28,5.90,.32));
}
for (const v of [.25,2.37,4.49]) {
  apertures.push(boxNiche([farmFront,v],south,1.20,7.04,9.65,.32));
}
for (const u of [12.24,8.50,4.77,1.04,-2.70,-6.43,-10.16]) {
  apertures.push(niche([u,westWall],west,1.04,3.35,6.77,.34,.52));
}
for (const u of [-15.03,-12.80]) {
  apertures.push(boxNiche([u,westWall],west,1.03,3.48,5.52,.30));
}
const church = union([barn,farmFacade,cornice,eastStrip,eastRaised,eastRoofVent,...smokeStacks,
  clockPost,clockHousing,clockRoofEdge,clockRoof]).subtract(union(apertures)).simplify(.003);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0867100000005208";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Hersteld Hervormde gemeente ’s Grevelduin",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20,4],[-19,-5],[-14,-5],[16,8],[20,2],[20,-5],[0,-9],[-9,-10],[-16,-8]],
    replacesBuildings:[bag],
    description:"Tot kerk verbouwde boerderij in Sprang-Capelle met hoog doorlopend zadeldak, ronde oculus en kleine vierkante klokruiter.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:ridge,riderTipNapM:riderTop,riderCentreLocalMetres:rider},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://hhgsprangcapelle.nl/het-kerkgebouw",
      "https://hhgsprangcapelle.nl/anbi",
      "https://www.rd.nl/artikel/kandidaat-baan-bevestigd-in-hhg-sprang-capelle",
      "https://beheer.heemkundesprangcapelle.nl/beheer/2-afbeeldingen/5544-a05517",
    ],
  },
});
