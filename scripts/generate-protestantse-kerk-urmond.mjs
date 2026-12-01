// Protestantse Kerk in Urmond. De lokale +X loopt van het front naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile,writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "protestantse-kerk-urmond";
const ORIGIN = [181469,333556];
const AXIS = 50.28 * Math.PI / 180;
const GROUND = 43.12;
const BASE = -.46;
const FRONT = -6.487;
const SOUTH = -3.755;
const NORTH = 5.340;
const APSE_PEAK = [5.36,.861,56.31];
const SPIRE_TIP = 61.015;
const z=nap=>nap-GROUND;

function belowRoof(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(63)));
}

function loft(first,low,second,high) {
  return hull([...ring3(first,z(low)),...ring3(second,z(high))]);
}

// De halfronde koorwand volgt een op de BAG-boog geijkte ellips. Radiale
// dakvlakken sluiten aan op de twee lange dakvlakken en één koornok.
const ellipseCenter = [4.9498,.7952];
const ellipseRadius = [4.7678,4.6301];
const arc = Array.from({length:29},(_,i) => {
  const a = -1.329 + 2.658*i/28;
  return [ellipseCenter[0]+ellipseRadius[0]*Math.cos(a),
    ellipseCenter[1]+ellipseRadius[1]*Math.sin(a)];
});
arc[0][1]=SOUTH;
arc[arc.length-1][1]=NORTH;
const plan = [[FRONT,SOUTH],...arc,[FRONT,NORTH]];
const longRoof = [[-.00931,1.11525,55.41723],[-.01566,-1.16415,57.37386]];
function slopeAtEave([x0,y0],[x1,y1],[x,y,h],eave) {
  const [dx,dy]=[x1-x0,y1-y0];
  const change=(h-eave)/(dy*(x-x0)-dx*(y-y0));
  return [change*dy,-change*dx,eave-change*(dy*x0-dx*y0)];
}
const apseRoofs = arc.slice(0,-1).map((a,i)=>slopeAtEave(a,arc[i+1],APSE_PEAK,51.25));

const parts = [belowRoof(plan,[...longRoof,...apseRoofs])];
const cuts = [];

// Friezen en kroonlijsten lopen met de wand mee. Onderzijden zijn
// afgeschuind en liggen bij het begin van de uitkraging binnen de wand.
function offsetPlan(offset) {
  function normal(a,b) {
    const [dx,dy]=[b[0]-a[0],b[1]-a[1]];
    const length=Math.hypot(dx,dy);
    return [dy/length,-dx/length];
  }
  return plan.map(([x,y],i) => {
    const before=normal(plan[(i+plan.length-1)%plan.length],plan[i]);
    const after=normal(plan[i],plan[(i+1)%plan.length]);
    const scale=offset/(1+before[0]*after[0]+before[1]*after[1]);
    return [x+scale*(before[0]+after[0]),y+scale*(before[1]+after[1])];
  });
}
function eaveBand(nap,projection,rise) {
  return loft(offsetPlan(-.061),nap-rise,offsetPlan(projection),nap)
    .trimByPlane([1,0,0],FRONT+.035);
}
parts.push(eaveBand(50.34,.101,.223),eaveBand(51.29,.168,.34));

// Elf Ionische pilasters volgen de ingemeten voorsprongen in de BAG.
// De kapitelen en getrapte impost zijn aan de schacht verbonden.
function normalPlan([x,y],heading,width,back,out) {
  const a=heading*Math.PI/180;
  const c=Math.cos(a),s=Math.sin(a);
  return rect(-back,-width/2,out,width/2).map(([v,u])=>[x+c*v-s*u,y+s*v+c*u]);
}
function pilaster(pt,heading,width,projection) {
  const stem = normalPlan(pt,heading,width,.23,projection);
  const foot = normalPlan(pt,heading,width+.075,.23,projection+.057);
  const shoulder = normalPlan(pt,heading,width+.136,.24,projection+.115);
  const capital = normalPlan(pt,heading,width+.218,.25,projection+.164);
  parts.push(
    prism(foot,BASE,z(43.93)),
    loft(foot,43.92,stem,44.10),
    prism(stem,z(44.09),z(49.82)),
    loft(stem,49.70,shoulder,49.92),
    loft(shoulder,49.92,capital,50.14),
    loft(capital,50.14,shoulder,50.28),
    prism(shoulder,z(50.28),z(51.16)),
    loft(shoulder,51.14,normalPlan(pt,heading,width,.25,.055),51.40),
  );
}
for(const [y,normal] of [[SOUTH,270],[NORTH,90]]) {
  for(const x of [-5.703,-1.995,1.771,5.511]) pilaster([x,y],normal,1.18,.337);
}
for (const [pt,angle] of [[[8.47,-2.16],-43.9],[[9.699,.871],0],[[8.469,3.899],44.0]]) {
  pilaster(pt,angle,1.193,.322);
}

// De vlakke blinde kopgevel draagt een gebroken fronton. De hogere
// centrale gevelrand schermt het begin van de leien kap af.
const MID = .855;
function frontSection(path,thickness=.24) {
  return Manifold.extrude(new CrossSection([ccw(path.map(([y,h])=>[y,z(h)]))]),thickness)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,FRONT-.057,0,0,1]);
}
const crownProfile = [[SOUTH,GROUND+BASE],[NORTH,GROUND+BASE],[NORTH,51.56],
  [1.667,56.08],[1.529,56.18],[1.394,56.40],[1.223,56.55],[1.016,56.67],
  [MID,56.71],[.679,56.675],[.473,56.55],[.312,56.396],[.170,56.19],
  [.008,56.08],[SOUTH,51.53]];
parts.push(frontSection(crownProfile,.655));
const stoneBase = rect(FRONT-.023,MID-.242,FRONT+.563,MID+.24);
const stoneTip = rect(FRONT+.10,MID-.156,FRONT+.462,MID+.158);
parts.push(loft(stoneBase,56.58,stoneTip,57.40));

// De nissen worden naar binnen onderbroken met een hellende bovenkant.
function recess(profile,[x,y],angle,depth,shear,floor) {
  const overlap=.082;
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,h])=>[u,z(h)]))]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-overlap,0,overlap*shear,1])
    .trimByPlane([0,0,1],z(floor-.012))
    .rotate([0,0,angle+180]).translate([x,y,0]);
}
function arch(width,bottom,spring,head) {
  const r=width/2;
  const points=[[-r,bottom],[r,bottom]];
  for(let i=0;i<=14;i++){
    const a=i*Math.PI/14;
    points.push([r*Math.cos(a),spring+(head-spring)*Math.sin(a)]);
  }
  return points;
}
function window(where,angle,width,bottom,spring,head,depth=.34) {
  cuts.push(recess(arch(width,bottom,spring,head),where,angle,depth,1.79,bottom));
}
function framedWindow([x,y],angle,width,bottom,spring,head) {
  window([x,y],angle,width+.27,bottom-.125,spring,head+.13,.117);
  window([x,y],angle,width,bottom,spring-.028,head,.352);
}
function roundNiche(where,angle,width,height,centre,depth) {
  const oval=Array.from({length:28},(_,i)=>{
    const a=i*Math.PI/14;
    return [width/2*Math.cos(a),centre+height/2*Math.sin(a)];
  });
  cuts.push(recess(oval,where,angle,depth,1.96,centre-height/2));
}

// Vier rondbogen aan beide flanken. De vierde staat op de bocht van het
// koor. De twee overige velden rond het kooreinde zijn blind.
for(const [y,angle] of [[SOUTH,270],[NORTH,90]]) {
  for(const x of [-3.88,-.11,3.615]) {
    const bottom = y===NORTH && x < -3 ? 46.14 :45.05;
    framedWindow([x,y],angle,1.43,bottom,48.33,48.94);
  }
}
framedWindow([7.128,-3.307],-62.8,1.51,45.10,48.34,48.98);
framedWindow([7.076,4.940],64.8,1.48,45.10,48.34,48.98);

// Toegang onder de eerste rondboog van de noordwestelijke langsgevel.
window([-3.88,NORTH],90,1.79,43.39,44.98,45.50,.134);
window([-3.88,NORTH],90,1.51,43.39,44.90,45.35,.405);
parts.push(prism(rect(-4.83,NORTH-.08,-2.93,NORTH+.28),BASE,z(43.35)));
window([FRONT-.057,MID],180,.93,52.95,53.79,54.24,.099);
roundNiche([FRONT-.057,MID],180,.46,.61,55.36,.145);

// De rode dakkapellen hebben elk een eigen laag schilddak. De uitlopen
// raken het hellende hoofddak aan de binnenkant van hun voet.
function dormer(y,out,peak,exposedBottom) {
  const x=-.105;
  const face=y;
  const inner=y-out*1.40;
  const lower=rect(x-.515,Math.min(inner,face),x+.515,Math.max(inner,face));
  const top=peak-.32;
  parts.push(prism(lower,z(exposedBottom-.70),z(top+.005)));
  const crownY=y-out*.31;
  const ridge=[[x,crownY],[x,y-out*1.17]];
  parts.push(loft(lower,top,ridge,peak));
  cuts.push(recess(rect(-.286,exposedBottom+.12,.286,top-.08),[x,face],out>0?90:270,.095,2.1,exposedBottom+.12));
}
dormer(3.43,1,55.50,53.49);
dormer(-1.67,-1,55.15,53.57);

// De dakruiter heeft rondom twee opeenvolgende uitlopende leien lijsten,
// een smallere klokvormige hals en een leiennaald.
const RUITER = [-4.18,.748];
function octagon(radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [RUITER[0]+radius*Math.cos(a),RUITER[1]+radius*Math.sin(a)];
  });
}
const ruiterProfile = [
  [55.12,.889],[56.42,.889],[56.78,1.111],[57.00,.961],[57.235,1.082],
  [57.44,.933],[57.63,.863],[57.97,.709],[58.33,.559],[58.69,.480],
  [59.00,.439],[59.19,.387],[59.33,.352],[59.455,.393],
  [59.83,.322],[60.43,.284],[SPIRE_TIP,.258],
];
for(let i=1;i<ruiterProfile.length;i++) {
  const [low,lower]=ruiterProfile[i-1];
  const [high,upper]=ruiterProfile[i];
  parts.push(loft(octagon(lower),low,octagon(upper),high));
}

const solid=union(parts).subtract(union(cuts)).simplify(.0014);
const components=solid.decompose();
if(components.length!==1 || solid.genus()!==0 || solid.status()!=="NoError") {
  throw new Error(`Het kerkmodel moet één gesloten volume vormen (${components.length}; genus ${solid.genus()}; ${solid.status()}).`);
}
components.forEach(part=>part.delete());

const printScales=[100,1000];
const requestedScale=flag("--scale",undefined);
if(!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug:SLUG,
  base:BASE,
  nodes:[["building:kerk",solid]],
  catalog:{
    name:"Protestantse Kerk Urmond",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-6.93,.8],[-6.88,3.4],[-6.88,-1.8],[-4.5,-4.43],[-1.3,-4.42],[3.3,-4.44],[7.2,-4.1],[10.49,.86],[7.2,5.53],[3.6,6],[-.8,5.96],[-5.7,6]],
    replacesBuildings:["NL.IMBAG.Pand.0971100000034642"],
    description:"Classicistische Hofkirche uit 1685 met halfronde koorsluiting, Ionische pilasters, gebroken fronton en gelede dakruiter.",
    realWorld:{
      groundNapM:GROUND,
      mainRidgeNapM:56.44,
      apseRoofRidgeNapM:APSE_PEAK[2],
      spireTipNapM:SPIRE_TIP,
    },
    sources:[
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34840",
      "https://www.gemeentestein.nl/data/downloadables/3/1/8/0/programma-open-monumentendag-2024.pdf#page=4",
      "https://www.pgmbd.nl/kerkzegels_in_urmond/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/urmond/protestantse-kerk-urmond",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Urmond)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000034642",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});
if(requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=printScales.find(target=>target!==scale);
  const factor=scale/otherScale;
  const printSolid=solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,`NederPrint ${SLUG} 1:${otherScale} mm Z-up`);
  await writeFile(path.join(dir,`${SLUG}-1-${otherScale}.stl`),buffer);
  const manifestPath=path.join(dir,`${SLUG}.json`);
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=printScales.map(target=>`${SLUG}-1-${target}.stl`);
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
