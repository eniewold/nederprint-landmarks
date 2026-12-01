// Sint-Donatuskapel in Hushoven, rijksmonument 527321.
// De lengteas loopt van de vijfzijdige koorsluiting naar de voorgevel.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-donatuskapel-weert";
const ORIGIN = [176649,363764];
const ANGLE = -34.42*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 32.744;
const BASE = -.46;
const CENTRE = .393;
const NAVE_RIDGE = 44.389;
const BELFRY_TOP = 47.87;
const z=nap=>nap-GROUND;
const EAST=[1,0], WEST=[-1,0], NORTH=[0,1], SOUTH=[0,-1];
const parts=[], cuts=[];

function roofed(plan,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(plan,BASE,z(49)));
}
function loft(a,z0,b,z1) {
  return hull([...ring3(a,z(z0)),...ring3(b,z(z1))]);
}
function segment(a,b) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  return {mid:[(a[0]+b[0])/2,(a[1]+b[1])/2], normal:[dy/length,-dx/length], width:length};
}
function atFace([x,y],[a,b],offset,t) {
  return [x+a*offset-b*t,y+b*offset+a*t];
}
function strip(c,n,depth,width,inset=.18) {
  return ccw([[-inset,-width/2],[depth,-width/2],[depth,width/2],[-inset,width/2]]
    .map(([d,t])=>atFace(c,n,d,t)));
}
function mould(c,n,width,out,floor,head) {
  return hull([...ring3(strip(c,n,-.03,width),z(floor-out-.08)),
    ...ring3(strip(c,n,out,width),z(floor)),...ring3(strip(c,n,out,width),z(head))]);
}
function gable(profile,x0,x1) {
  const yz=profile.map(([v,h])=>[v+CENTRE,z(h)]);
  return Manifold.extrude(new CrossSection([ccw(yz)]),x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}
function pointed(width,sill,spring,head) {
  const half=width/2, profile=[[-half,z(sill)],[half,z(sill)]];
  for(let i=0;i<=18;i++) {
    const t=-Math.PI*i/18;
    const x=half*Math.cos(t);
    const y=spring+(head-spring)*(1-Math.abs(x/half))**.61;
    profile.push([x,z(y)]);
  }
  return profile;
}
function circle(radius,h) {
  return Array.from({length:24},(_,i)=>{
    const t=i*Math.PI/12;
    return [radius*Math.cos(t),z(h+radius*Math.sin(t))];
  });
}
function recess(profile,c,n,depth,sill,taper=1.42) {
  const [a,b]=n, margin=.095;
  cuts.push(Manifold.extrude(new CrossSection([ccw(profile)]),depth+margin)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      c[0]+a*margin,c[1]+b*margin,taper*margin,1])
    .trimByPlane([0,0,1],z(sill)));
}
function lancet(c,n,width,sill,spring,head,depth=.34) {
  recess(pointed(width,sill,spring,head),c,n,depth,sill);
}
function roundWindow(c,n,r,h,depth) {
  recess(circle(r,h),c,n,depth,h-r,1.50);
}
function pilaster(c,n,width,out,shoulder,top) {
  const foot=strip(c,n,out,width), neck=strip(c,n,out*.62,width*.88);
  parts.push(prism(foot,BASE,z(shoulder)));
  parts.push(loft(foot,shoulder,neck,shoulder+.31));
  parts.push(prism(neck,z(shoulder+.31),z(top-.23)));
  parts.push(loft(neck,top-.23,strip(c,n,-.035,width*.77),top));
}

// BAG-grondslag, CC BY 4.0, met uit AHN en 3D BAG overgenomen
// hellingen. De portaalgevel en de hogere klokkengevel zijn zelfstandige bouwdelen.
const nave=[[-4.329,-3.013],[6.989,-3.020],[7.031,3.790],[-4.264,3.831]];
const roofNave=[[.001001,1.695422,43.579291],[-.000767,-1.732302,45.171981]];
parts.push(roofed(nave,roofNave));
const naveGable=[
  [-3.407,GROUND+BASE],[3.407,GROUND+BASE],[3.407,39.61],[3.04,39.61],
  [2.91,39.48],[.11,44.67],[-.12,44.67],[-2.92,39.46],[-3.04,39.60],[-3.407,39.60],
];
parts.push(gable(naveGable,6.83,7.045));
parts.push(gable(naveGable,-4.535,-4.235));

// Het portaal heeft zijn eigen steile kap, gemetselde schouders en spitsboog.
const portico=rect(6.78,-1.395,7.402,2.163);
parts.push(roofed(portico,[[0,1.41,39.11-1.41*CENTRE],[0,-1.41,39.11+1.41*CENTRE]]));
const porchProfile=[
  [-1.811,GROUND+BASE],[1.811,GROUND+BASE],[1.811,36.69],[1.45,36.69],
  [.14,39.25],[-.14,39.25],[-1.45,36.69],[-1.811,36.69],
];
parts.push(gable(porchProfile,7.229,7.426));
const porch=[7.426,CENTRE], facade=[7.045,CENTRE];
lancet(porch,EAST,1.79,32.87,35.42,36.68,.22);
lancet(porch,EAST,1.52,32.88,35.25,35.62,.415);
roundWindow([7.22,CENTRE],EAST,.345,36.122,.286);
lancet(facade,EAST,2.46,39.13,40.90,42.06,.163);
for(const v of [-.57,.57]) lancet([7.045,CENTRE+v],EAST,.78,39.20,40.50,41.08,.405);
roundWindow(facade,EAST,.366,41.34,.356);
parts.push(mould(facade,EAST,2.23,.155,39.13,39.27));
for(const v of [-2.30,2.30]) {
  const c=[7.045,CENTRE+v], width=1.27;
  const panel=[[-width/2,z(33.18)],[width/2,z(33.18)],[width/2,z(38.25)],[-width/2,z(38.25)]];
  recess(panel,c,EAST,.117,33.18,1.65);
}

// De klokkennis eindigt in een kleine schoudergevel met eigen leien zadeldak.
const bellFront=7.045, bellBack=6.225;
const bellPlinth=rect(bellBack, CENTRE-1.127,bellFront,CENTRE+1.127);
const bellRoom=rect(bellBack+.035,CENTRE-.975,bellFront,CENTRE+.975);
parts.push(prism(bellPlinth,z(41.87),z(45.46)));
parts.push(loft(bellPlinth,45.31,bellRoom,45.61));
parts.push(prism(bellRoom,z(45.58),z(46.80)));
parts.push(gable([[-.975,46.62],[.975,46.62],[.975,46.86],
  [.145,BELFRY_TOP],[-.145,BELFRY_TOP],[-.975,46.86]],bellBack+.035,bellFront));
lancet([bellFront,CENTRE],EAST,.88,45.49,46.28,46.70,.103);
lancet([bellBack+.035,CENTRE],WEST,.83,45.56,46.27,46.63,.066);
lancet([bellFront,CENTRE],EAST,.81,42.76,43.31,43.72,.295);
parts.push(mould([bellFront,CENTRE],EAST,1.93,.105,45.45,45.53));

// Vier spitsboogvensters en doorlopende speklijsten tussen gemetselde lisenen.
for(const [a,b] of [[nave[0],nave[1]],[nave[2],nave[3]]]) {
  const face=segment(a,b), {normal}=face;
  const point=x=>[x,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])];
  for(const x of [-2.74,.01,2.74,5.48]) {
    const c=point(x);
    lancet(c,normal,.87,35.15,36.53,37.44,.38);
  }
  for(const x of [-4.16,-1.39,1.37,4.11,6.765]) {
    const c=point(x), end=x<-4||x>6;
    if(end) {
      pilaster(c,normal,.38,.20,38.50,39.70);
    } else {
      parts.push(prism(strip(c,normal,.153,.29),BASE,z(38.23)));
    }
  }
  parts.push(mould(face.mid,normal,face.width-.46,.138,35.04,35.15));
  parts.push(mould(face.mid,normal,face.width-.51,.195,38.42,38.51));
}

// De vijf koorschilden sluiten op de eigen lagere nok aan. Delen en
// steunbeermaten zijn gemeten aan de BAG-contour en de referentiefoto's.
const choir=[
  [-4.112,-1.897],[-7.66,-1.758],[-9.035,-.356],
  [-9.029,1.163],[-7.681,2.609],[-4.112,2.707],
];
const choirNok=[-6.74,.418,42.308];
const choirRoof=[[.106046,1.769676,42.282433],[.113177,-1.774270,43.813241]];
for(let i=1;i<4;i++) {
  const a=choir[i], b=choir[i+1];
  const {normal:[nx,ny]}=segment(b,a);
  const c=38.33, h=choirNok[2]-c;
  const distance=nx*(a[0]-choirNok[0])+ny*(a[1]-choirNok[1]);
  const s=h/distance;
  choirRoof.push([-s*nx,-s*ny,c+s*(nx*a[0]+ny*a[1])]);
}
parts.push(roofed(choir,choirRoof));
const choirEnd=segment(choir[3],choir[2]);
roundWindow(choirEnd.mid,choirEnd.normal,.425,36.31,.31);
for(const [a,b] of [[choir[0],choir[1]],[choir[4],choir[5]]]) {
  const {normal}=segment(b,a);
  const point=x=>[x,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])];
  lancet(point(-6.79),normal,.85,35.07,36.47,37.21,.32);
  lancet(point(-4.99),normal,.79,32.91,34.49,35.28,.289);
  pilaster(point(-5.90),normal,.35,.34,35.15,37.92);
}
for(const [a,b] of [[choir[1],choir[2]],[choir[3],choir[4]]]) {
  const f=segment(b,a);
  lancet(f.mid,f.normal,.84,35.03,36.44,37.18,.32);
}
for(const [x,y,a,b] of [[-7.66,-1.76,-.38,-.925],[-8.87,-.68,-.72,-.694],
  [-8.88,1.48,-.73,.683],[-7.68,2.61,-.32,.947]]) {
  pilaster([x,y],[a,b],.38,.314,35.12,38.03);
}
for(const [a,b] of choir.slice(0,-1).map((a,i)=>[a,choir[i+1]])) {
  const f=segment(b,a), normal=f.mid[0]<-9?WEST:f.normal;
  const h=Math.min(...choirRoof.map(([u,v,c])=>u*f.mid[0]+v*f.mid[1]+c));
  parts.push(mould(f.mid,normal,f.width-.13,.128,Math.min(38.09,h-.08),Math.min(38.235,h+.06)));
}

const chapel=union(parts).subtract(union(cuts)).simplify(.0012);
const components=chapel.decompose();
if(chapel.status()!=="NoError" || components.length!==1 || chapel.genus()!==0) {
  const pieces=components.map(piece=>[piece.volume(),piece.boundingBox()]);
  throw new Error(`Ongesloten kapel ${chapel.status()}, vormgetal ${chapel.genus()}, ${JSON.stringify(pieces)}`);
}
components.forEach(piece=>piece.delete());
const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Sint Donatuskapel Weert", origin:ORIGIN, xAxis:AXIS,
    groundOffsetMetres:0,
    groundSamplePoints:[[-9.2,-2.8],[-9.17,0],[-9.25,2.88],[-6.3,4],[-1.85,4],
      [2.5,4],[5.9,3.98],[8.95,2.72],[9.8,.85],[9.9,-1.01],[7.25,-3.3],[5,-3.96],
      [.93,-4.01],[-3.8,-4.05],[-7.4,-4.26]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000009767"],
    description:"Neogotische bakstenen kapel met uitgebouwde entree, steile schipkap, klokkengevel en lager vijfzijdig koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:NAVE_RIDGE,choirRidgeNapM:42.308,belfryNapM:BELFRY_TOP},
    sources:[
      "https://www.monumenten.nl/monument/527321",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/hushoven/donatuskapel",
      "https://bedevaart.meertens.knaw.nl/plaats/1528",
      "https://commons.wikimedia.org/wiki/Category:Sint_Donatuskapel,_Weert",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000009767",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const file=SLUG+"-1-100.stl";
  const factor=scale/100;
  const printSolid=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:100 mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-1000.stl",file];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
