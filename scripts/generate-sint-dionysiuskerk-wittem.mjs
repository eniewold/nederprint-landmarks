// Sint-Dionysiuskerk, Nijswiller. De lokale X-as loopt van het schip naar het koor.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "sint-dionysiuskerk-wittem";
const ORIGIN = [195307,313310];
const AXIS = -26.58 * Math.PI / 180;
const GROUND = 122.14;
const BASE = -.75;
const BELL_TOP = 141.02;
const z = (nap)=>nap-GROUND;

// BAG-grondslag (Kadaster, CC BY 4.0) en dakvlakken uit 3D BAG en AHN5.
const NAVE=[
  [-18.422,-2.298],[-12.073,-2.368],[-2.113,-2.394],[-.40,-2.39],[-.42,4.497],
  [-18.888,4.523],
];
const NAVE_ROOF=[[-.002549,.981601,130.965343],[.006278,-.991479,133.08382]];
const HIGH_NAVE=[
  [-.57,-2.46],[9.034,-2.471],[9.034,4.418],[-.70,4.444],
];
const HIGH_ROOF=[[.002693,.973288,134.068745],[-.006432,-.972794,136.117832]];
const NORTH_AISLE=[
  [-.838,4.315],[10.702,4.196],[10.678,9.013],[-.332,9.020],[-.333,7.48],[-.834,7.48],
];
const SOUTH_AISLE=[
  [-.342,-6.940],[10.695,-6.984],[10.684,-6.437],[11.03,-6.39],
  [11.03,-2.380],[-.388,-2.380],
];
const CHOIR=[
  [8.798,-2.422],[11.19,-3.25],[12.35,-3.23],[14.771,-3.339],[14.772,-2.379],
  [15.54,-2.379],[15.48,4.161],[14.789,4.201],[14.793,4.527],[13.993,4.531],[13.991,4.191],
  [10.702,4.214],[8.93,4.44],
];
const APSE_CENTRE=[14.906,1.013];
const APSE_RADIUS=3.136;
const arc=Array.from({length:20},(_,i)=>{
  const t=(-81+i*153/19)*Math.PI/180;
  return [APSE_CENTRE[0]+APSE_RADIUS*Math.cos(t),APSE_CENTRE[1]+APSE_RADIUS*Math.sin(t)];
});
const APSE=[[14.16,-2.31],[15.28,-2.31],...arc,[14.78,4.20],[14.19,4.18]];
const SACRISTY=[[10.677,-6.434],[14.803,-6.450],[14.804,-5.729],[15.125,-5.729],
  [15.125,-3.340],[14.770,-3.339],[14.771,-2.88],[10.664,-3.18]];
const EAST_PORTAL=[[14.985,-5.730],[16.167,-5.731],[16.17,-3.341],[14.967,-3.340]];
const OLD_PORTAL=[[-14.99,-4.252],[-12.091,-4.278],[-12.073,-2.20],[-14.99,-2.28]];
const MIDDLE_PORTAL=[[-2.127,-5.032],[-.332,-5.037],[-.297,-2.365],[-2.113,-2.394]];

function clipRoof(volume, planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },volume);
}
const roof=(plan,planes)=>clipRoof(prism(plan,BASE,z(137)),planes);
const flat=(plan,top)=>prism(plan,BASE,z(top));
const rectangle=(cx,cy,a,b=a)=>rect(cx-a,cy-b,cx+a,cy+b);

function wall(a,b,t=.5) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const x=a[0]+t*dx,y=a[1]+t*dy, nx=-dy/length,ny=dx/length;
  return {x,y,nx,ny,angle:Math.atan2(ny,nx)*180/Math.PI};
}
function at(location,lateral) {
  return {...location,x:location.x-lateral*location.ny,y:location.y+lateral*location.nx};
}
function onFace(solid,location) {
  return solid.rotate([0,0,location.angle]).translate([location.x,location.y,0]);
}
function recess(location,outline,floor,reach,extra=.14) {
  const pitch=1.19;
  const solid=Manifold.extrude(new CrossSection([ccw(outline.map(([x,h])=>[x,z(h)]))]),reach+extra)
    .transform([0,1,0,0,0,0,1,0,1,0,-pitch,0,-extra,0,pitch*extra,1])
    .trimByPlane([0,0,1],z(floor+.005));
  return onFace(solid,location);
}
function window(location,width,floor,spring,peak,reach=.20,extra=.12) {
  const points=[[-width/2,floor-.04],[width/2,floor-.04]];
  for(let i=0;i<=12;i++){
    const a=i*Math.PI/12;
    points.push([width/2*Math.cos(a),spring+(peak-spring)*Math.sin(a)]);
  }
  return recess(location,points,floor,reach,extra);
}
function roundWindow(location,height,radius,depth) {
  const points=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return recess(location,points,height-radius-.04,depth);
}
function markedBand(location,width,floor,top,reach,inset=.05) {
  const shoulder=rect(-reach,-width/2,.235,width/2);
  return onFace(hull([
    ...ring3(rect(inset,-width/2,.235,width/2),z(floor-1.28*(reach+inset))),
    ...ring3(shoulder,z(floor)),...ring3(shoulder,z(top)),
  ]),location);
}

const parts=[
  roof(NAVE,NAVE_ROOF),
  roof(HIGH_NAVE,HIGH_ROOF),
  roof(NORTH_AISLE,[[-.004697,-.533299,133.2702],[-1.450823,.011779,143.937318]]),
  roof(SOUTH_AISLE,[[.001555,.532608,132.129427],[-1.368097,.004159,143.239289]]),
  roof(CHOIR,[[.006297,-.991447,133.084355],[-.018081,.985737,131.42058]]),
  roof(SACRISTY,[[.006263,.465848,129.464201]]),
  roof(EAST_PORTAL,[[-.468488,-.001073,133.035607]]),
  roof(OLD_PORTAL,[[.75,.038,136.852],[-.73,.038,117.05]]),
  roof(MIDDLE_PORTAL,[[.034,.318,128.466],[-.363,0,127.20]]),
];
const cuts=[];
const trim=[];

const apseRim=APSE.map(([u,v])=>[APSE_CENTRE[0]+1.044*(u-APSE_CENTRE[0]),APSE_CENTRE[1]+1.044*(v-APSE_CENTRE[1])]);
parts.push(
  hull([...ring3(APSE,BASE),...ring3(APSE,z(128.94))]),
  hull([
    ...ring3(APSE.map(([u,v])=>[APSE_CENTRE[0]+.99*(u-APSE_CENTRE[0]),APSE_CENTRE[1]+.99*(v-APSE_CENTRE[1])]),z(128.66)),
    ...ring3(apseRim,z(128.90)), [14.91,1.013,z(132.15)],
  ]),
);

const firstFacade=wall(NAVE[5],NAVE[0]);
for(const lateral of [-.86,.86]) cuts.push(window(at(firstFacade,lateral),.66,126.05,126.94,127.23,.16));
for(const [u0,u1,left,right,start,end] of [
  [-18.422,-.40,-2.298,-2.39,NAVE[0],NAVE[3]],
  [-.42,-18.888,4.497,4.523,NAVE[4],NAVE[5]],
]) {
  const south=left<0;
  const centers=south?[-16.23,-12.47,-9.41,-6.20,-3.22]:[-15.98,-12.84,-9.79,-6.74,-3.68];
  for(const u of centers){
    const face=wall(start,end,(u-u0)/(u1-u0));
    cuts.push(window(face,.67,124.95,126.07,126.37,.19));
  }
}

const southPortal=wall(OLD_PORTAL[0],OLD_PORTAL[1]);
cuts.push(window(southPortal,1.27,122.40,124.64,124.81,.38));
cuts.push(window(wall(OLD_PORTAL[1],OLD_PORTAL[2],.54),.31,123.51,124.21,124.32,.15));
const sideDoor=wall(MIDDLE_PORTAL[0],MIDDLE_PORTAL[1]);
cuts.push(window(sideDoor,.955,122.51,124.22,124.74,.35));
const eastDoor=wall(EAST_PORTAL[1],EAST_PORTAL[2]);
cuts.push(window(eastDoor,1.18,122.51,124.40,124.95,.32));

parts.push(
  onFace(flat(rect(-.30,-.85,.13,.85),122.44),southPortal),
  onFace(flat(rect(-.23,-.71,.14,.71),122.61),sideDoor),
  onFace(flat(rect(-.21,-.78,.11,.78),122.59),eastDoor),
  hull([
    ...ring3(rect(-8.66,-2.356,-8.40,-2.28),z(122.82)),
    ...ring3(rect(-8.66,-2.51,-8.40,-2.28),z(123.10)),
    ...ring3(rect(-8.66,-2.51,-8.40,-2.28),z(125.34)),
  ]),
  hull([
    ...ring3(rect(-9.02,-2.355,-8.02,-2.23),z(125.04)),
    ...ring3(rect(-9.11,-2.73,-7.93,-2.27),z(125.64)),
    [-8.52,-2.75,z(126.01)],[-8.52,-2.26,z(126.01)],
  ]),
);

const west=-.33,east=10.70;
for(const sign of [-1,1]){
  const y=sign<0?-6.968:9.022;
  const location=sign<0?wall([west,y],[east,y]):wall([east,y],[west,y]);
  for(const u of [1.73,3.98,6.20,8.52]){
    const face={...location,x:u};
    cuts.push(window(face,1.18,124.88,126.27,126.74,.27));
    trim.push(markedBand(face,1.33,124.82,124.94,.101,.082));
  }
}
for(const u of [11.86,13.50]){
  const face=wall([10.677,-6.434],[14.803,-6.450],(u-10.677)/(14.803-10.677));
  cuts.push(window(face,1.04,124.08,125.30,125.70,.22));
  trim.push(markedBand(face,1.16,124.02,124.14,.11,.077));
}
for(const theta of [-.98,.02,1.01]){
  const normal=[Math.cos(theta),Math.sin(theta)];
  const face={
    x:APSE_CENTRE[0]+APSE_RADIUS*normal[0],y:APSE_CENTRE[1]+APSE_RADIUS*normal[1],
    angle:180+theta*180/Math.PI,
  };
  cuts.push(window(face,1.10,125.41,126.80,127.24,.32,.23));
  trim.push(markedBand(face,1.22,125.31,125.46,.092,.13));
}

// Dwarsgeveltjes met rond venster in het hoge deel van Cuypers.
for(const sign of [-1,1]) {
  const yFront=sign<0?-2.74:4.683;
  const yIn=sign<0?-.92:2.73;
  const plan=rect(2.90,Math.min(yFront,yIn),5.98,Math.max(yFront,yIn));
  parts.push(roof(plan,[[.875,0,130.11],[-.885,0,137.96]]));
  const face=sign<0?wall([2.90,yFront],[5.98,yFront]):wall([5.98,yFront],[2.90,yFront]);
  cuts.push(roundWindow(face,132.60,.64,.26));
}

// De gemetselde schoorsteen krijgt een doorlopende, flauwe verbreding naar de kop.
const flue=[14.84,-1.90];
parts.push(hull([
  ...ring3(rectangle(...flue,.38,.35),z(127.46)),
  ...ring3(rectangle(...flue,.38,.35),z(131.40)),
  ...ring3(rectangle(...flue,.47,.44),z(131.70)),
  ...ring3(rectangle(...flue,.47,.44),z(131.82)),
]));

// Vierkant houten klokhuis, beplankt met leien, en tentkap.
const TURRET=[-16.49,1.071];
const belfry=rectangle(...TURRET,1.12,1.105);
const roofFoot=rectangle(...TURRET,1.23,1.225);
parts.push(
  prism(belfry,z(129.56),z(137.18)),
  hull([
    ...ring3(rectangle(...TURRET,1.092,1.082),z(136.98)),
    ...ring3(roofFoot,z(137.21)),
    ...ring3(rectangle(...TURRET,.228),z(140.71)),
  ]),
  hull([
    ...ring3(rectangle(...TURRET,.214),z(140.47)),
    ...ring3(rectangle(...TURRET,.244),z(140.80)),
    ...ring3(rectangle(...TURRET,.225),z(BELL_TOP)),
  ]),
);
for(let index=0;index<belfry.length;index++){
  const face=wall(belfry[index],belfry[(index+1)%belfry.length]);
  for(const lateral of [-.47,.47]){
    const opening=at(face,lateral);
    const w=.76, low=136.20, high=137.04;
    cuts.push(recess(opening,[[-w/2,low],[w/2,low],[w/2,high],[-w/2,high]],low,.235));
  }
}

const church=union([union(parts).subtract(union(cuts)),...trim]).simplify(.0012);
const components=church.decompose();
if (church.status()!=="NoError" || components.length!==1 || church.genus()!==0) {
  console.log(church.status(),church.genus(),JSON.stringify(components.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De oude en nieuwe kerkdelen moeten één gesloten volume vormen.");
}
components.forEach(piece=>piece.delete());
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Dionysiuskerk", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[-19.8,1.1],[-19.3,-3],[-15,-4.95],[-11.35,-3.32],[-5,-3.25],[-2.8,-5.7],
      [2,-7.71],[2,9.7],[7,-7.72],[11.3,-7.52],[14,-7.15],[15.2,5.05],[16.9,-4.85],[19.1,1.10]],
    replacesBuildings:["NL.IMBAG.Pand.1729100001034346"],
    description:"Kalkstenen dorpskerk in Nijswiller met een romaans schip, vierkante leien dakruiter en de neoromaanse oostuitbreiding van Cuypers.",
    realWorld:{groundNapM:GROUND,olderRidgeNapM:132.03,eastRidgeNapM:135.09,roofTurretTopNapM:BELL_TOP,apseRadiusM:APSE_RADIUS},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/39243",
      "https://www.dbnl.org/tekst/agt_001zuid01_01/agt_001zuid01_01_0014.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/nijswiller/dionysius",
      "https://archimon.nl/limburg/nijswillerdionysius.html",
      "https://commons.wikimedia.org/wiki/Category:Dionysiuskerk_(Nijswiller)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1729100001034346",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001034346",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(church.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
