// Kapel onder de Linden, Thorn. De lokale +X loopt van de westkop naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-onder-de-linden-thorn";
const ORIGIN = [186460,353556];
const AXIS = 32.34964 * Math.PI / 180;
const GROUND = 29.06;
const BASE = -.43;
const STREET = -4.693;
const WEST = -10.963;
const EAST = 11.087;
const WEST_TIP = 40.94;
const EAST_TIP = 38.48;
const z = nap => nap - GROUND;

// Ieder volume krijgt een eigen plattegrond en dakvlakken. De richtingen
// en peilen volgen de BAG, LoD2.2 en bruikbare AHN5-meetpunten.
function roofed(plan,planes,low = GROUND + BASE) {
  return planes.reduce((body,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,z(low),z(45)));
}

function loft(first,low,second,high) {
  return hull([...ring3(first,z(low)),...ring3(second,z(high))]);
}

const westPlan = [[WEST,STREET],[-1.151,STREET],[-1.294,1.455],[WEST,1.457]];
const eastPlan = [[-1.24,STREET],[EAST,STREET],[11.066,1.400],[-1.381,1.426]];
const rearPlan = [[WEST,1.31],[11.075,1.29],[11.057,4.863],[10.61,4.863],[10.61,4.75],[-10.513,4.737],[-10.513,4.848],[WEST,4.847]];
const oldRoof = [[-.005037,-1.234943,33.981129],[.001176,1.271578,38.234770]];
const newRoof = [[.002008,1.303752,39.932869],[-.003114,-1.316202,35.544610]];
const rearRoof = [[.001983,-.869641,36.342375],[.001881,.894331,30.955752]];
const parts = [
  roofed(westPlan,newRoof),
  roofed(eastPlan,oldRoof),
  roofed(rearPlan,rearRoof),
];

// De drie ronde uitbouwen zijn op de BAG- en fotoposities gemodelleerd.
// Hun lage afdekkingen zijn zelfstandige schilden onder de biechtkapelgoot.
for (const [x,v,r] of [[-7.071,4.739,1.080],[2.507,4.747,1.043],[7.182,4.750,1.042]]) {
  const arc = Array.from({length:19},(_,i) => {
    const a = i*Math.PI/18;
    return [x+r*Math.cos(a),v+r*Math.sin(a)];
  });
  const plan = [[x-r,v-.17],[x+r,v-.17],...arc];
  parts.push(roofed(plan,[[.0015,-.285,33.47]]));
}

// De eindgevels lopen met een lage dekking en kleine gemetselde schouder-
// en nokstukken langs de schuine top. Ook de westuitbreiding heeft aan
// de aansluiting met de oude kapel een echte topgevel.
function endWall(x0,x1,outline) {
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,h]) => [y,z(h)]))]),x1-x0)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,x0,0,0,1]);
}

function gable(mid,shoulder,rise,north,x0,x1) {
  const y0=STREET; const y1=north;
  const [footSouth,footNorth]=shoulder;
  const [ridge,peak]=rise;
  return endWall(x0,x1,[
    [y0,GROUND+BASE],[y1,GROUND+BASE],[y1,footNorth],
    [y1-.225,footNorth+.31],[y1-.225,footNorth+.075],
    [mid+.205,ridge-.135],[mid+.205,peak],[mid-.207,peak],[mid-.207,ridge-.137],
    [y0+.23,footSouth+.075],[y0+.23,footSouth+.31],[y0,footSouth+.317],
  ]);
}

parts.push(
  gable(-1.655,[33.825,33.74],[38.00,38.26],1.456,WEST-.055,WEST+.285),
  gable(-1.725,[32.31,32.24],[36.29,36.72],1.402,EAST-.321,EAST+.032),
  endWall(-1.273,-1.139,[[STREET,32.05],[1.405,32.05],[1.405,33.69],[-1.682,37.83],[STREET,33.85]]),
);

// Twee doorlopende straatgoten. De onderkant bestaat uit één schuine
// aansluiting per bouwfase.
function streetGutter(x0,x1,nap) {
  return loft(rect(x0,STREET+.019,x1,STREET+.21),nap-.31,
    rect(x0,STREET-.19,x1,STREET+.215),nap-.023);
}
parts.push(streetGutter(-10.89,-1.26,33.79),streetGutter(-1.07,10.96,32.27));

// Geveluitsparingen hebben een schuine bovenzijde voor de print.
const cuts=[];
function outlineRect(width,floor,top) { return rect(-width/2,floor,width/2,top); }
function arch(width,floor,shoulder,head,point = false) {
  const outline=[[-width/2,floor],[width/2,floor]];
  for(let i=0;i<=14;i++){
    const a=i*Math.PI/14;
    const c=Math.cos(a), s=Math.sin(a);
    const top=point ? Math.pow(s,2.4) : s;
    outline.push([width/2*c,shoulder+(head-shoulder)*top]);
  }
  return outline;
}
function ellipse(width,h,cy) {
  return Array.from({length:30},(_,i) => {
    const a=2*Math.PI*i/30;
    return [width/2*Math.cos(a),cy+h/2*Math.sin(a)];
  });
}
function recess(profile,anchor,angle,depth,shear,floor) {
  const over=.065;
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,h])=>[u,z(h)]))]),depth+over)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-over,0,over*shear,1])
    .trimByPlane([0,0,1],z(floor-.012))
    .rotate([0,0,angle+180]).translate([...anchor,0]);
}
function door(anchor,angle,width,low,high) {
  cuts.push(recess(outlineRect(width+.28,low,high+.15),anchor,angle,.106,1.8,low));
  cuts.push(recess(outlineRect(width,low,high),anchor,angle,.285,1.66,low));
}
function shutterWindow([x,y],angle,width,low,high,shutter=.28) {
  cuts.push(recess(outlineRect(width+.26,low-.11,high+.11),[x,y],angle,.105,1.85,low-.11));
  cuts.push(recess(outlineRect(width,low,high),[x,y],angle,.262,1.77,low));
  const a=angle*Math.PI/180, half=width/2+shutter*.62;
  for(const d of [-half,half]) {
    const anchor=[x-Math.sin(a)*d,y+Math.cos(a)*d];
    cuts.push(recess(outlineRect(shutter,low+.09,high-.04),anchor,angle,.086,1.98,low+.09));
  }
}

// Straatgevel met hardstenen deuren, twee luikvensters en het hoge
// rechthoekige raam in het westdeel.
door([-6.31,STREET],270,1.02,29.24,31.29);
door([2.21,STREET],270,.92,29.18,31.16);
door([9.94,STREET],270,1.29,29.18,31.24);
shutterWindow([-3.61,STREET],270,1.03,30.12,31.46,.32);
shutterWindow([6.98,STREET],270,1.19,30.27,31.69,.34);
cuts.push(recess(outlineRect(1.11,32.03,33.19),[-9.26,STREET],270,.245,1.78,32.03));

// Ovale oculus en stichtingssteen aan de westgevel. Het hoofdportaal is
// bereikbaar via de eigen lagere gevel van de biechtkapel.
const westFace=WEST-.055;
shutterWindow([westFace,-1.62],180,1.09,30.19,31.62,.35);
cuts.push(recess(ellipse(1.12,.87,33.30),[westFace,-1.62],180,.28,1.84,32.865));
parts.push(loft(rect(westFace+.022,-2.085,westFace+.115,-1.155),31.95,
  rect(westFace-.092,-2.085,westFace+.11,-1.155),32.073));
parts.push(prism(rect(westFace-.092,-2.085,westFace+.105,-1.155),z(32.073),z(32.76)));
cuts.push(recess(arch(1.20,29.38,31.38,31.47),[WEST,2.87],180,.27,1.9,29.38));

// Koorgevel met een ondiepe rondboognis. De noordkapel heeft drie
// vastgelegde gotische vensters tussen en naast de ronde uitbouwen.
cuts.push(recess(arch(.75,30.22,31.02,31.36),[EAST+.030,-1.68],0,.265,1.83,30.22));
cuts.push(recess(arch(.71,29.99,31.05,31.36,true),[11.066,3.04],0,.268,1.83,29.99));
for(const [x,y] of [[-2.27,4.742],[4.83,4.749]]) {
  cuts.push(recess(arch(.68,29.98,31.07,31.38,true),[x,y],90,.26,1.88,29.98));
}

// Vier stijlen rondom een smalle gesloten kern geven de open
// klokkenstoelen als meetbare, dragende galmnissen weer.
function lantern(x,y,bottom,collar,eaves,tip,radius,point,postRelief=false) {
  const post=radius*.85;
  const square=r=>rect(x-r,y-r,x+r,y+r);
  if (postRelief) {
    for (const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
      const centreX=x + u*(post-.065), centreY=y + v*(post-.065);
      const short = rect(centreX-.051,centreY-.051,centreX+.051,centreY+.051);
      const outer = rect(centreX-.101,centreY-.101,centreX+.101,centreY+.101);
      parts.push(loft(short,bottom+.38,outer,bottom+.61),prism(outer,z(bottom+.61),z(collar-.13)));
    }
  }
  parts.push(
    prism(square(post),z(bottom),z(collar+.018)),
    loft(square(post),collar-.24,square(radius),collar+.05),
    loft(square(radius),collar+.05,square(radius*.91),eaves),
    loft(square(radius*.91),eaves,square(radius*.62),eaves+(tip-eaves)*.31),
    loft(square(radius*.62),eaves+(tip-eaves)*.31,square(point),tip),
  );
  if (postRelief) return;
  for(const [px,py,angle] of [[x+post,y,0],[x,y+post,90],[x-post,y,180],[x,y-post,270]]) {
    cuts.push(recess(outlineRect(post*1.28,bottom+.54,collar-.278),[px,py],angle,post*.21,2.4,bottom+.54));
  }
}
lantern(-6.19,-1.80,36.49,39.00,39.152,WEST_TIP,.607,.306);
lantern(.53,-1.69,35.28,37.145,37.275,EAST_TIP,.471,.273,true);

const solid = union(parts).subtract(union(cuts)).simplify(.0015);
const components = solid.decompose();
if(components.length!==1 || solid.genus()!==0 || solid.status()!=="NoError") {
  throw new Error(`De kapel moet één gesloten volume vormen (${components.length}; genus ${solid.genus()}; ${solid.status()}).`);
}
components.forEach(part=>part.delete());

const printScales=[100,1000];
const requestedScale=flag("--scale",undefined);
if(!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug:SLUG,
  base:BASE,
  nodes:[["building:kapel",solid]],
  catalog:{
    name:"Kapel onder de Linden Thorn",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-11.55,-1.7],[-11.7,3],[-7,-5.22],[-2,-5.25],[3,-5.25],[9,-5.22],[11.65,-2.5],[11.6,2],[8.3,6.20],[2.5,6.28],[-2,5.25],[-7.10,6.40]],
    replacesBuildings:["NL.IMBAG.Pand.1641100001085359"],
    description:"Loretokapel uit 1673 met de hogere westuitbreiding van 1811, twee dakruiters en een negentiende-eeuwse noordelijke biechtkapel met drie halfronde uitbouwen.",
    realWorld:{
      groundNapM:GROUND,
      westRidgeNapM:37.75,
      eastRidgeNapM:36.06,
      northRidgeNapM:33.69,
      turretTopNapM:[WEST_TIP,EAST_TIP],
    },
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35513",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/kapel-van-de-ol-vrouwe-onder-de-linden-loretokapel",
      "https://www.ghklandvanthorn.nl/index.php/Monument:Thorn:Kapel_Onder_De_Linden",
      "https://commons.wikimedia.org/wiki/Category:Loretokapel_(Thorn)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001085359",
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
