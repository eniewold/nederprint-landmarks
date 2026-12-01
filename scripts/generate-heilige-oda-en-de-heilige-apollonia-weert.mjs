// Schanskapel van de Heilige Oda en de Heilige Apollonia in Weert, rijksmonument 38462.
// +X volgt de nok van de westelijke topgevel naar de driezijdige oostsluiting.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "heilige-oda-en-de-heilige-apollonia-weert";
const ORIGIN = [175688,362706];
const ANGLE = .546*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 32.7901;
const BASE = -.43;
const RIDER_TIP = 44.91;
const z = nap=>nap-GROUND;

// BAG-grondslag, CC BY 4.0, en uitgerekende LoD2.2-vlakken, in dezelfde
// as als de lange nok. De kleine sprongen bij de hoeken blijven behouden.
const walls=[[-8.592,-3.603],[6.337,-3.256],[6.623,-3.109],[9.245,-1.586],
  [9.20,-1.256],[9.012,1.64],[8.843,1.931],[6.359,3.265],[5.995,3.317],[-8.604,3.566]];
const roofPlanes=[
  [-.018164,1.161840,40.563341],[-.018176,-1.142050,40.552928],
  [-.568158,-.986731,43.625220],[-1.234456,-.090427,47.879934],[-.558454,.908687,43.274317],
];
function elevation(x,y) {
  return Math.min(...roofPlanes.map(([a,b,c])=>a*x+b*y+c));
}
function roofed() {
  return roofPlanes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(walls,BASE,z(41.10)));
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
const parts=[roofed()], cuts=[];
function niche(c,n,width,sill,spring,head,depth,taper=1.47) {
  const half=width/2, profile=[[-half,z(sill)],[half,z(sill)]];
  for(let i=0;i<=16;i++) {
    const t=i*Math.PI/16;
    profile.push([half*Math.cos(t),z(spring)+(head-spring)*Math.sin(t)]);
  }
  const [a,b]=n, margin=.105;
  cuts.push(Manifold.extrude(new CrossSection([ccw(profile)]),depth+margin)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      c[0]+a*margin,c[1]+b*margin,taper*margin,1])
    .trimByPlane([0,0,1],z(sill)));
}
function lip(c,n,width,height,out) {
  const level=(d,sides)=>ccw([[-.20,-sides],[d,-sides],[d,sides],[-.20,sides]]
    .map(([depth,t])=>atFace(c,n,depth,t)));
  return loft(level(-.04,width/2),height-out-.085,level(out,width/2),height+.014);
}

// De gootrand is één afgeschuinde strook tegen ieder lang dakvlak en de koorschilden.
for(const [a,b] of [[walls[0],walls[1]],[walls[2],walls[3]],[walls[4],walls[5]],
  [walls[6],walls[7]],[walls[8],walls[9]]]) {
  const {normal:[nx,ny]}=segment(a,b);
  const corners=[.026,.974].flatMap(t=>{
    const x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1]), h=elevation(x,y);
    return [[x-.052*nx,y-.052*ny,z(h-.24)],[x+.13*nx,y+.13*ny,z(h-.035)],
      [x+.13*nx,y+.13*ny,z(h+.021)],[x-.15*nx,y-.15*ny,z(h+.13)]];
  });
  parts.push(hull(corners));
}

// De gemetselde schouder- en tuitgevel steekt licht boven het pannendak uit.
const west = -8.696;
const westProfile=[[-3.603,GROUND+BASE],[3.568,GROUND+BASE],[3.568,37.62],
  [3.32,37.62],[3.31,37.19],[.31,40.97],[.205,41.26],[.11,41.35],[-.11,41.35],
  [-.205,41.26],[-.31,40.97],[-3.31,37.19],[-3.335,37.57],[-3.603,37.57]];
parts.push(Manifold.extrude(new CrossSection([ccw(westProfile.map(([y,h])=>[y,z(h)]))]),.27)
  .transform([0,1,0,0, 0,0,1,0, 1,0,0,0,west,0,0,1]));
niche([west,-.04],[-1,0],1.28,32.89,34.98,35.27,.39);
niche([west,-.04],[-1,0],.64,37.94,38.69,39.00,.285);
parts.push(lip([west,-.04],[-1,0],.74,37.95,.143));

// Aan beide zijden staan drie rondboogvensters op dezelfde assen.
for(const [a,b] of [[walls[0],walls[1]],[walls[8],walls[9]]]) {
  const face=segment(a,b), {normal}=face;
  for(const x of [-4.12,.71,5.02]) {
    const y=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
    niche([x,y],normal,.93,34.63,35.70,36.025,.32);
    parts.push(lip([x,y],normal,1.04,34.65,.108));
  }
}

// De oostkop heeft een segmentbogige achterdeur met een kleiner eigen venster.
const east=segment(walls[4],walls[5]);
niche(east.mid,east.normal,.90,32.87,34.74,34.98,.37);
niche(atFace(east.mid,east.normal,0,-.015),east.normal,.60,35.30,35.86,36.08,.245);

// De open houten klokkamer en ingesnoerde leien spits. De fijne lamellen
// worden drie ondiepe horizontale groeven per zijde in één dragend volume.
const rider=[2.825,-.014];
const octagon=r=>Array.from({length:8},(_,i)=>{
  const t=(i+.5)*Math.PI/4;
  return [rider[0]+r*Math.cos(t),rider[1]+r*Math.sin(t)];
});
const chamber=.675;
parts.push(prism(octagon(chamber),z(39.35),z(42.379)));
parts.push(loft(octagon(chamber-.007),42.23,octagon(.775),42.58));
parts.push(loft(octagon(.775),42.58,octagon(.50),43.04));
parts.push(loft(octagon(.50),43.04,octagon(.289),RIDER_TIP));
for(const [i,a] of octagon(chamber).entries()) {
  const face=segment(a,octagon(chamber)[(i+1)%8]);
  for(const height of [41.39,41.68,41.97]) {
    niche(face.mid,face.normal,.397,height,height+.132,height+.152,.095,1.65);
  }
}

const chapel=union(parts).subtract(union(cuts)).simplify(.0006);
const components=chapel.decompose();
if(chapel.status()!=="NoError" || components.length!==1 || chapel.genus()!==0) {
  throw new Error(`Ongesloten kapel ${chapel.status()}, vormgetal ${chapel.genus()}, ${components.length} onderdelen`);
}
components.forEach(piece=>piece.delete());
const requestedScale=flag("--scale",undefined);

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Heilige Oda en de Heilige Apollonia Weert", origin:ORIGIN, xAxis:AXIS,
    groundOffsetMetres:0,
    groundSamplePoints:[[-9.2,-2.8],[-9.17,0],[-9.25,2.88],[-6.3,4],[-1.85,4],
      [2.5,4],[5.9,3.98],[8.95,2.72],[9.8,.85],[9.9,-1.01],[7.25,-3.3],[5,-3.96],
      [.93,-4.01],[-3.8,-4.05],[-7.4,-4.26]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000000731"],
    description:"Bakstenen Schanskapel met driezijdige koorsluiting, westelijke schoudergevel met beeldnis en een houten dakruiter met ingesnoerde leien spits.",
    realWorld:{groundNapM:GROUND,ridgeNapM:40.55,frontGableNapM:41.35,riderTopNapM:RIDER_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38462",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/boshoven/oda-en-apolloniakapel-boshoven",
      "https://www.openmonumentendag.nl/monument/sint-odakapel-met-boshoverschans/",
      "https://heel-heelderpeel.vvvmiddenlimburg.nl/nl/locatie/st-odakapel-en-de-boshoverschans",
      "https://commons.wikimedia.org/wiki/Category:Sint_Oda_Kapel_(Boshoven_(Weert))",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000000731",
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
