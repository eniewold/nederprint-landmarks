// St. Josephkerk (1920–1921), Biezenmortel. Lokale +X naar de Capucijnenstraat.
// BAG-grondplan CC BY 4.0, gemeten 3D BAG- en AHN-dakvlakken, hoogtes in meter NAP.
// De dakruiter staat op het gezamenlijke oudere dak boven het afzonderlijke kloosterpand.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "st-josephkerk-biezenmortel";
const ORIGIN = [140494, 404153];
const ANGLE = 5.555 * Math.PI / 180;
const AXIS = [Math.cos(ANGLE), Math.sin(ANGLE)];
const GROUND = 8.82, BASE = -.55;
const Z = height => height - GROUND;
const FRONT = [1,0], REAR = [-1,0], SOUTH = [0,-1], NORTH = [0,1];
const parts = [], cuts = [];

function roofed(plan, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-Z(c)/n);
  }, prism(plan,BASE,Z(32)));
}
function block(plan, top) {
  return prism(plan,BASE,Z(top));
}
function loft(lower, z0, upper, z1) {
  return hull([...ring3(lower,Z(z0)),...ring3(upper,Z(z1))]);
}
function along([x,y],[a,b],offset,lateral) {
  return [x+a*offset-b*lateral,y+b*offset+a*lateral];
}
function strip(c,n,depth,width,inset=.18) {
  return ccw([[-inset,-width/2],[depth,-width/2],[depth,width/2],[-inset,width/2]]
    .map(([d,u])=>along(c,n,d,u)));
}
function arch(w,sill,spring,head) {
  const half=w/2, profile=[[-half,Z(sill)],[half,Z(sill)]];
  for(let i=0;i<=16;i++) {
    const t=i*Math.PI/16;
    profile.push([half*Math.cos(t),Z(spring+(head-spring)*Math.sin(t))]);
  }
  return profile;
}
function shapedRecess(profile,c,n,depth,sill,margin=.29) {
  const [a,b]=n, taper=1.42;
  cuts.push(Manifold.extrude(new CrossSection([ccw(profile)]),depth+margin)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      c[0]+a*margin,c[1]+b*margin,taper*margin,1])
    .trimByPlane([0,0,1],Z(sill)));
}
function opening(c,n,w,sill,spring,head,depth=.38) {
  shapedRecess(arch(w,sill,spring,head),c,n,depth,sill);
}
function surfaceEye(c,n,r,h,depth) {
  shapedRecess(circle([0,Z(h)],r,24),c,n,depth,h-r);
}
function squareRecess(c,n,w,sill,head,depth=.32) {
  shapedRecess(rect(-w/2,Z(sill),w/2,Z(head)),c,n,depth,sill);
}
function band(c,n,width,out,bottom,top) {
  const root=strip(c,n,-.192,width,.54);
  const lip=strip(c,n,out,width,.21);
  parts.push(hull([...ring3(root,Z(bottom-out-.46)),...ring3(lip,Z(bottom)),...ring3(lip,Z(top))]));
}
function relief(c,n,points,reach) {
  const [a,b]=n, pitch=1.42;
  return Manifold.extrude(new CrossSection([ccw(points)]),reach).transform([
    -b,a,0,0, 0,0,1,0, a,b,pitch,0, c[0],c[1],-pitch*reach,1,
  ]);
}

// Lang kerkvolume met twee echte langsvlakken en het korte afgeschuinde
// vooreinde. De westgrens is de BAG-naad met het doorlopende kloosterdak.
const nave=[[-15.04,-6.23],[-8.75,-6.23],[-2.20,-7.95],[21.90,-7.985],
  [22.12,-7.985],[22.12,-7.030],[22.312,-7.015],[22.308,4.027],
  [22.07,4.027],[22.07,4.961],[-2.275,4.968],[-15.07,4.971]];
const roofSouth=[-.00347,1.22865,29.53698];
const roofNorth=[.00115,-1.22556,25.72240];
const faceHip=[-1.04444,.0448,50.12982];
parts.push(roofed(nave,[roofSouth,roofNorth,faceHip]));
// In de zuidkap loopt een gemeten kruisende kil naar de kloostervleugel.
const courtHip=[[10.98,-7.978],[22.09,-7.985],[22.09,-6.65],[16.87,-3.15],[15.49,-3.88]];
parts.push(roofed(courtHip,[[1.02547,-.01511,8.30090],[-1.00786,-.01205,42.58832],faceHip]));
const southWestPlan=[[-15.162,-7.93],[-8.67,-7.944],[-8.67,-6.11],[-15.02,-6.11]];
parts.push(roofed(southWestPlan,[[.00141,.0044,13.00506]]));
const courtLowPlan=[[-8.83,-7.94],[-2.16,-7.95],[-2.16,-6.02],[-8.83,-6.02]];
parts.push(roofed(courtLowPlan,[roofSouth,[.00190,-1.32947,13.86092]]));

// Vlakke noorduitbouw, lage westelijke zijvleugel en de lage voorkamer.
// Portaal en voorkamer krijgen hun eigen dakvorm en blijven aan het schip gekoppeld.
const extension=[[-15.05,4.28],[-2.268,4.29],[-2.268,8.902],[-12.56,8.900],
  [-12.56,10.400],[-14.821,10.398],[-14.821,8.901],[-15.05,8.900]];
parts.push(roofed(extension,[[-.00069,.00237,19.14297]]));
const service=[[-24.858,2.717],[-14.92,2.744],[-14.92,8.890],[-24.864,8.878]];
parts.push(roofed(service,[[-.00176,-.00525,14.69805]]));
const frontRoom=[[18.16,4.76],[22.27,4.75],[22.07,7.46],[18.165,7.438]];
parts.push(roofed(frontRoom,[[.00053,-.00185,12.89121]]));
const entry=[[22.23,-3.397],[25.872,-3.397],[25.859,.390],[22.219,.386]];
parts.push(roofed(entry,[[-.00495,1.28302,16.52628],[-.05208,-1.26553,13.77799],
  [-1.30759,-.01430,45.86465]]));
parts.push(block(rect(25.70,-3.20,26.24,.19),9.24));

// Vijf neoromaanse venstertraveeën. Elke combinatie heeft een grotere
// boognis, twee rondbogen, een oculus en een onderste gemetselde watertafel.
function triple(c,n,sill,top,width,depth=.37) {
  opening(c,n,width,sill,top-.85,top,.16);
  for(const off of [-.245,.245]) {
    const pos=along(c,n,0,width*off);
    opening(pos,n,width*.36,sill+.13,top-1.25,top-.83,depth);
  }
  surfaceEye(c,n,width*.162,top-.53,depth+.025);
}
const northTravees=[-.22,4.21,8.67,13.16,17.64];
for(const x of northTravees) {
  const c=[x,4.967];
  triple(c,NORTH,12.39,16.32,2.03);
  band(c,NORTH,3.83,.41,12.10,12.44);
}
for(const x of [-2.14,1.97,6.45,10.92,15.39,19.96]) {
  const c=[x,4.966], wide=.61;
  parts.push(block(strip(c,NORTH,.39,wide,.19),20.31));
  band(c,NORTH,wide+.21,.47,17.55,17.77);
}
band([7.24,4.966],NORTH,19.02,.16,20.44,20.61);

// Hofzijde zichtbaar tussen de aansluitende kloostervleugels, met rechte
// bovenlichten boven de traditionele drieledige ondervensters.
for(const x of [-10.49,-6.05,-1.64,2.78,7.18,11.65]) {
  const y=x<-8.80?-6.205:-7.96;
  triple([x,y],SOUTH,13.16,16.51,1.82,.38);
  squareRecess([x,y],SOUTH,1.38,17.55,19.47,.36);
  parts.push(block(strip([x+2.10,y],SOUTH,.31,.52,.19),19.80));
}
for(const x of [-13.84,-11.65,-9.43]) squareRecess([x,-7.938],SOUTH,1.11,9.78,11.54,.33);

for(const x of [-4.18,-7.86,-11.49]) triple([x,8.900],NORTH,15.36,18.44,1.45,.35);
for(const x of [-4.16,-6.40,-8.70,-10.96,-13.21]) {
  const y=x<-12.48?10.397:8.900;
  squareRecess([x,y],NORTH,.91,9.87,11.53,.31);
}
for(const y of [5.12,7.12]) opening([-2.268,y],FRONT,1.21,14.15,17.05,17.79,.40);
squareRecess([-2.268,5.25],FRONT,.94,9.06,11.22,.39);
squareRecess([-2.268,7.17],FRONT,1.10,9.77,12.17,.35);
band([-2.268,6.90],FRONT,3.87,.15,18.77,19.11);
band([-8.12,8.901],NORTH,11.45,.17,18.79,19.12);
for(const x of [-23.61,-21.76,-19.94,-18.11,-16.29]) squareRecess([x,8.879],NORTH,.99,10.06,12.08,.31);
for(const y of [3.8,5.83,7.72]) squareRecess([-24.855,y],REAR,1.0,9.95,11.90,.32);
squareRecess([19.58,7.437],NORTH,1.16,9.62,11.50,.34);
squareRecess([22.17,6.05],FRONT,1.09,9.64,11.53,.33);

// Neoromaanse topgevel met rondboogfries, tweelingramen, gaven en beeldnis.
const frontX=22.311, mid=-1.52;
for(const y of [-3.02,-.04]) opening([frontX,y],FRONT,1.07,14.69,17.13,17.73,.42);
for(const u of [-4.35,-3.46,-2.61,-1.74,1.74,2.61,3.46,4.35]) {
  const height=Math.min(23.96,26.08-1.18*Math.abs(u));
  opening([frontX,mid+u],FRONT,.48,20.51,height-.26,height,.296);
}
for(let i=-5;i<=5;i++) {
  opening([frontX,mid+i*.863],FRONT,.63,19.15,19.72,20.08,.30);
}
band([frontX,mid],FRONT,9.69,.13,20.49,20.62);
for(const y of [-6.50,3.51]) {
  const c=[frontX,y];
  parts.push(block(strip(c,FRONT,.30,.57,.29),20.32));
  band(c,FRONT,.72,.41,19.61,19.94);
}
opening([frontX,mid],FRONT,1.25,21.23,23.35,23.96,.41);
surfaceEye([frontX,mid],FRONT,.55,25.20,.38);
const josephBody=[[-.34,Z(21.54)],[.32,Z(21.54)],[.28,Z(22.46)],[.13,Z(23.13)],
  [-.14,Z(23.13)],[-.28,Z(22.46)]];
const josephRelief=relief([21.855,mid],FRONT,josephBody,.41);
squareRecess([25.865,-1.50],FRONT,2.21,9.24,11.52,.23);
squareRecess([25.865,-1.50],FRONT,1.91,9.24,11.29,.43);
squareRecess([24.11,.389],NORTH,.63,9.35,11.52,.34);
band([25.865,-1.50],FRONT,3.57,.14,11.70,11.89);

// Twee kleine, op foto herkenbare schoorstenen aan de nokzijde. De hoge
// platte LoD-vervorming bij de zuidelijke voeg wordt niet overgenomen.
for(const [x,y,t] of [[-8.76,-1.92,28.69],[-12.12,-1.80,29.48]]) {
  const stem=rect(x-.47,y-.46,x+.47,y+.46);
  const crown=rect(x-.50,y-.49,x+.50,y+.49);
  parts.push(prism(stem,Z(26.63),Z(t-.18)));
  parts.push(loft(stem,t-.205,crown,t-.13));
  parts.push(prism(crown,Z(t-.13),Z(t)));
}

const carved=union(parts).subtract(union(cuts));
const detailed=union([carved,josephRelief]).simplify(.001);
const components=detailed.decompose();
const connected=components.filter(piece=>piece.volume()>0);
const church=connected[0];
if(connected.length!==1 || church.status()!=="NoError" || church.genus()!==0) {
  throw new Error(`Ongesloten kerk: ${JSON.stringify(components.map(piece=>[piece.genus(),piece.volume(),piece.boundingBox()]))}`);
}
components.filter(piece=>piece!==church).forEach(piece=>piece.delete());
const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"St. Josephkerk Biezenmortel", origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-25.4,8.75],[-26.60,6.45],[-15.1,10.96],[-8.98,10.91],[-4.0,10.68],
      [.2,6.3],[6.62,6.28],[12.86,6.13],[19.1,9.78],[20.7,7.65],[27.0,-2.14],[26.8,1.5]],
    replacesBuildings:["NL.IMBAG.Pand.0788100000000428"],
    description:"Neoromaanse kloosterkerk met lang zadeldak, hoge topgevel met portaal en rondboognissen. Aansluitend kloosterpand draagt de dakruiter.",
    realWorld:{groundNapM:GROUND, naveRidgeNapM:27.64, northExtensionNapM:19.17,
      westWingNapM:14.70, porchRidgeNapM:14.49},
    sources:[
      "https://www.bhic.nl/ontdekken/verhalen/de-sint-josephkerk-in-biezenmortel",
      "https://erfgoedtilburg.nl/upload/items/2-fietsroutes-OMD-Boekje-Kloosterroute-v5.pdf#page=10",
      "https://commons.wikimedia.org/wiki/Category:Kapucijnenklooster_(Biezenmortel)",
      "https://tilburgwijzer.nl/kunstwerk/beeld-sint-jozef-met-het-kind-biezenmortel-capucijnenstraat/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0788100000000428",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const file=SLUG+"-1-100.stl", factor=scale/100;
  const printSolid=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:100 mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-1000.stl",file];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
