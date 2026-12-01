// Kloosterkerk, voormalige franciscanessenkapel in Valkenburg.
// De X-as loopt van het schild aan de Oosterweg naar het aangrenzende klooster.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile,writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kloosterkerk-valkenburg";
const ORIGIN = [186594,319643];
const AXIS = 55.404 * Math.PI / 180;
const GROUND = 71.34;
const BASE = -.44;
const SPIRE_TIP = 95.563;
const SOUTH = -8.310;
const z=nap=>nap-GROUND;

// Hoofdvolume en de drie gemeten dakvlakken. Het hogere voormalige
// klooster raakt de lange oostelijke voeg en heeft een eigen BAG-pand.
const plan = [[-11.873,SOUTH],[10.815,SOUTH],[10.764,7.644],[-12.780,7.569]];
const roof = [[.001821,1.084735,88.949349],[.006240,-1.046562,87.959195],[1.291437,.078746,95.975241]];
const northAt = x => 7.569 + (x+12.780)*.075/23.544;
function belowRoof(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(100)));
}
function loft(first,low,second,high) {
  return hull([...ring3(first,z(low)),...ring3(second,z(high))]);
}
const parts = [belowRoof(plan,roof)];
const cuts = [];

// De licht uitspringende plint en de rondom lopende goot krijgen
// hellende aansluitingen. Beide worden bij de gedeelde wand afgekapt.
function offsetPlan(offset) {
  function normal(a,b) {
    const [dx,dy]=[b[0]-a[0],b[1]-a[1]];
    const length=Math.hypot(dx,dy);
    return [dy/length,-dx/length];
  }
  return plan.map(([x,y],i)=>{
    const a=normal(plan[(i+3)%4],plan[i]);
    const b=normal(plan[i],plan[(i+1)%4]);
    const factor=offset/(1+a[0]*b[0]+a[1]*b[1]);
    return [x+factor*(a[0]+b[0]),y+factor*(a[1]+b[1])];
  });
}
const joinSlope=.051/15.954;
const joinUnit=Math.hypot(1,joinSlope);
function atJoint(solid) {
  return solid.trimByPlane([-1/joinUnit,-joinSlope/joinUnit,0],-(10.815+SOUTH*joinSlope-.0006)/joinUnit);
}
const plinth=offsetPlan(.066);
parts.push(
  atJoint(prism(plinth,BASE,z(73.84))),
  atJoint(loft(plinth,73.81,offsetPlan(-.004),73.96)),
  atJoint(loft(offsetPlan(-.085),79.56,offsetPlan(.173),79.915)),
  atJoint(loft(offsetPlan(.173),79.915,offsetPlan(.184),80.06)),
);

// Uithollingen krijgen een naar binnen aflopende bovenzijde.
function recess(profile,[x,y],angle,depth,shear,floor) {
  const overlap=.083;
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,h])=>[u,z(h)]))]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-overlap,0,overlap*shear,1])
    .trimByPlane([0,0,1],z(floor-.012))
    .rotate([0,0,angle+180]).translate([x,y,0]);
}
function pointed(width,bottom,spring,head) {
  const r=width/2;
  const points=[[-r,bottom],[r,bottom],[r,spring]];
  for(let i=1;i<=8;i++) points.push([r*Math.cos(i*Math.PI/16),spring+(head-spring)*i/8]);
  for(let i=7;i>=0;i--) points.push([-r*Math.cos(i*Math.PI/16),spring+(head-spring)*i/8]);
  return points;
}
function lancet(anchor,angle,width,bottom,spring,top,depth=.32,shear=1.84) {
  cuts.push(recess(pointed(width,bottom,spring,top),anchor,angle,depth,shear,bottom));
}
function opening(anchor,angle,width,bottom,top,depth=.24,shear=1.90) {
  cuts.push(recess(rect(-width/2,bottom,width/2,top),anchor,angle,depth,shear,bottom));
}
function framedWindow([x,y],angle,width) {
  lancet([x,y],angle,width+.21,74.025,76.68,77.722,.122,1.97);
  lancet([x,y],angle,width,74.152,76.64,77.597,.363,1.84);
  // Ondiepe middenstijl en vierpas worden door de dubbele tracering gerepresenteerd.
  const a=angle*Math.PI/180;
  for(const d of [-.22,.22]) {
    const deeper=[x-Math.sin(a)*d-Math.cos(a)*.324,y+Math.cos(a)*d-Math.sin(a)*.324];
    lancet(deeper,angle,width*.34,74.22,76.52,76.92,.109,1.96);
  }
}

const southDormers = [-9.16,-6.02,-2.97,.10,3.10,6.14,9.28];
const northDormers = [-9.55,-6.40,-3.22,.09,3.28,6.43,9.51];
for(const x of northDormers) framedWindow([x-.04,northAt(x)],90,1.27);
for(const x of southDormers.slice(0,-1)) framedWindow([x-.02,SOUTH],270,1.26);

// De noordwestelijke toegang zit onder een maatvaste vensteras.
opening([-6.44,northAt(-6.44)+.040],90,1.85,72.26,73.985,.121);
opening([-6.44,northAt(-6.44)+.040],90,1.57,72.24,73.855,.364,1.93);
opening([9.16,SOUTH-.043],270,.963,72.71,76.18,.245);
for (const x of [-9.1,-3.1,2.77]) opening([x,SOUTH-.056],270,.46,72.40,72.86,.125,2.20);

// Gevelankers tussen de kapelassen worden als klein ondiep reliëf gelezen.
for (const [grid,direction] of [[northDormers,90],[southDormers,270]]) {
  for(let i=0;i<grid.length-1;i++) {
    const x=(grid[i]+grid[i+1])/2;
    const y=direction===90 ? northAt(x) : SOUTH;
    const outline=Array.from({length:24},(_,j)=>{
      const a=j*Math.PI/12;
      const r=.167+.042*Math.cos(4*a);
      return [r*Math.cos(a),78.29+r*Math.sin(a)];
    });
    cuts.push(recess(outline,[x,y],direction,.073,2.15,78.08));
  }
}

// Zeven dakkapellen per langsflank en één in het zuidwestelijke schild.
// Ieder heeft een lichte, dubbele opening onder een steile leien kap.
function normalPlan([x,y],heading,width,back,out) {
  const a=heading*Math.PI/180;
  const c=Math.cos(a),s=Math.sin(a);
  return rect(-back,-width/2,out,width/2).map(([v,u])=>[x+c*v-s*u,y+s*v+c*u]);
}
function dormer(at,heading,tip,eave) {
  const [x,y]=at;
  const a=heading*Math.PI/180;
  const c=Math.cos(a),s=Math.sin(a);
  const inside = normalPlan(at,heading,1.021,1.33,0);
  const rim = normalPlan(at,heading,1.181,1.32,.08);
  const crown = [x-.48*c,y-.48*s];
  parts.push(
    prism(inside,z(eave-2.09),z(eave)),
    loft(inside,eave-.281,rim,eave+.025),
    loft(rim,eave+.025,[crown],tip),
  );
  for(const w of [-.208,.208]) {
    opening([x-s*w,y+c*w],heading,.202,eave-.98,eave-.125,.078,2.32);
  }
}
for(const [i,x] of northDormers.entries()) {
  dormer([x,7.106],90,[83.08,83.17,83.05,83.15,83.20,83.26,83.13][i],81.62);
}
for(const [i,x] of southDormers.entries()) {
  dormer([x,-7.72],270,[83.00,83.05,83.00,83.17,83.08,83.14,83.06][i],81.61);
}
dormer([-11.60,-.48],180,83.13,81.62);

// Achtkantige dakruiter met vier kleine topgeveltjes aan de kroonlijst.
const RIDER = [.183,-.553];
function octagon(radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [RIDER[0]+radius*Math.cos(a),RIDER[1]+radius*Math.sin(a)];
  });
}
const lantaarnRadius=.996;
parts.push(
  loft(octagon(.89),87.11,octagon(.92),89.10),
  loft(octagon(.92),89.10,octagon(lantaarnRadius),89.31),
  prism(octagon(lantaarnRadius),z(89.31),z(90.78)),
  loft(octagon(lantaarnRadius),90.78,octagon(1.133),91.115),
  loft(octagon(1.133),91.115,octagon(.84),91.44),
  loft(octagon(.84),91.44,octagon(.57),92.76),
  loft(octagon(.57),92.76,octagon(.36),94.31),
  loft(octagon(.36),94.31,octagon(.273),SPIRE_TIP),
);
for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  const apothem=lantaarnRadius*Math.cos(Math.PI/8);
  const pt=[RIDER[0]+apothem*Math.cos(a),RIDER[1]+apothem*Math.sin(a)];
  lancet(pt,45*i,.413,89.45,90.34,90.60,.137,2.26);
}
for(const a of [0,90,180,270]){
  const t=a*Math.PI/180;
  const c=Math.cos(t),s=Math.sin(t);
  const at=[RIDER[0]+.9*c,RIDER[1]+.9*s];
  const base=normalPlan(at,a,.65,.36,.126);
  const crown=[RIDER[0]+.881*c,RIDER[1]+.881*s];
  parts.push(loft(base,91.095,[crown],91.72));
}

const solid=atJoint(union(parts).subtract(union(cuts))).simplify(.0014);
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
    name:"Kloosterkerk Valkenburg",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-13.06,5],[-12.66,0],[-12.40,-5],[-9.8,-8.70],[-4,-8.73],[2,-8.75],[8.2,-8.68],[8.4,8.05],[3.1,8.05],[-2,8.05],[-7.5,8],[-11.8,8]],
    replacesBuildings:["NL.IMBAG.Pand.0994100002018595"],
    description:"Mergelstenen franciscanessenkapel uit 1886 met schilddak, vijftien dakkapellen, hoog spitsboogvensterwerk en een achtkantige dakruiter.",
    realWorld:{
      groundNapM:GROUND,
      mainRidgeNapM:88.49,
      spireTipNapM:SPIRE_TIP,
    },
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/507264",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/valkenburg/kloosterkerk-kapel-voormalig-franciscanessenklooster",
      "https://www.openmonumentendag.nl/monument/kloosterkerk-kapel-voormalig-franciscanessenklooster/",
      "https://commons.wikimedia.org/wiki/Category:Kloosterkerk,_Valkenburg",
      "https://www.maas-heuvelland.nl/uploads/klant174/files/Gemeenteprofiel%20Maas-Heuvelland%202019_vs%20%201_0.pdf#page=7",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002018595",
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
