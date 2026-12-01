// Kapel van Genooi, Venlo. +X loopt van het portaal naar de kooromgang.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-van-genooi-venlo";
const ORIGIN = [209184,378092];
const AXIS = 13.50*Math.PI/180;
const GROUND = 18.04;
const BASE = -.55;
const SPIRE_TIP = 32.52;
const ONION_TIP = 26.20;
const LANTERN = [-.25,-.145];
const z = nap => nap-GROUND;
const rad = degrees => degrees*Math.PI/180;

function rect(x1,y1,x2,y2) {
  return [[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
}

function bearings(plan,lower,outer,eave) {
  return hull([...ring3(plan,z(lower)),...ring3(outer,z(eave))]);
}

function roof(plan,lower,skin,eave,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },hull([...ring3(plan,z(lower)),...ring3(skin,z(eave)),...ring3(skin,z(34))]));
}

function ring([x,y],radius,n,phase=0) {
  return Array.from({length:n},(_,i) => {
    const a=phase+2*Math.PI*i/n;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}

function radialProfile(centre,n,profile,phase=0) {
  return union(profile.slice(1).map(([high,last],i) => {
    const [low,first] = profile[i];
    return bearings(ring(centre,first,n,phase),low,ring(centre,last,n,phase),high);
  }));
}

function sectionAt([x,y,angle],profile,depth,shift=0,incline=0) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,nap])=>[u,z(nap)]))]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,angle]).translate([x+shift*Math.cos(rad(angle)),y+shift*Math.sin(rad(angle)),0]);
}

function segmentArch(width,bottom,spring,peak) {
  const opening=[[-width/2,bottom],[width/2,bottom]];
  for(let i=0;i<=12;i++){
    const a=Math.PI*i/12;
    opening.push([width*Math.cos(a)/2,spring+(peak-spring)*Math.sin(a)]);
  }
  return opening;
}

function recess(face,profile,floor,depth,start=-.11) {
  return sectionAt(face,profile,depth,start,1.10).trimByPlane([0,0,1],z(floor));
}

function arch(face,width,floor,spring,tip,depth=.49,start=-.11) {
  return recess(face,segmentArch(width,floor-.15,spring,tip),floor,depth,start);
}

function raisedBand(face,width,low,high,reach) {
  const profile=offset=>rect(-width/2,offset,width/2,.141).map(([along,inset])=>{
    const a=rad(face[2]), c=Math.cos(a),s=Math.sin(a);
    return [face[0]+inset*c-along*s,face[1]+inset*s+along*c];
  });
  return hull([...ring3(profile(.041),z(low-.22)),...ring3(profile(-reach),z(low)),
    ...ring3(profile(-reach),z(high))]);
}

// BAG-plattegrond (PDOK, CC BY 4.0), dakvlakken gemeten met AHN5 en LoD2.2.
const FRONT_WALL = [[-11.022,-5.436],[-5.794,-5.436],[-5.801,5.534],[-11.026,5.512]];
const FRONT_EAVES = [[-11.176,-5.438],[-5.692,-5.438],[-5.698,5.535],[-11.178,5.513]];
const NAVE_WALL = [[-8.72,-3.008],[4.12,-3.008],[7.09,-1.62],[7.22,1.63],[4.02,3.015],[-8.72,2.978]];
const NAVE_EAVES = [[-8.72,-3.178],[4.12,-3.178],[7.14,-1.707],[7.23,1.75],[4.05,3.173],[-8.72,3.142]];
const ANNEX = [[-.624,2.938],[3.215,2.954],[3.223,5.951],[-.576,6.011]];


const parts = [
  prism(FRONT_WALL,BASE,z(24.62)),
  roof(FRONT_WALL,24.38,FRONT_EAVES,24.78,[[1.46144,0,41.11165],[-1.470,0,16.245]]),
  prism(NAVE_WALL,BASE,z(24.35)),
  roof(NAVE_WALL,24.18,NAVE_EAVES,24.60,[[.00883,1.25491,28.52286],[-.02832,-1.28289,28.85757],[-1.307,.010,33.85]]),
  prism(ANNEX,BASE,z(21.33)),
  roof([[-.60,2.96],[3.18,2.97],[3.17,5.91],[-.55,5.98]],21.12,
    [[-.738,2.937],[3.273,2.953],[3.31,6.045],[-.68,6.122]],21.40,[[.001763,.016837,21.379]]),
];

// De drie gekromde buitenmuren liggen op gemeten cirkels. De dakvoeten
// sluiten aan op de muren, terwijl de drie leien kegels elkaar snijden.
const lobes = [
  { wall:[6.694,-3.843], radius:2.786, starts:-178.84, ends:15.00, top:[6.51,-3.75], eave:22.24, peak:24.73, windows:[-150,-110,-69,-28] },
  { wall:[8.889,-.069], radius:2.759, starts:-75.09, ends:76.68, top:[8.46,-.04], eave:22.24, peak:24.78, windows:[-46,0,46] },
  { wall:[6.619,3.680], radius:2.803, starts:-14.11, ends:147.956, top:[6.49,3.56], eave:22.25, peak:24.76, windows:[22,62,103,141] },
];

function arc({wall,radius,starts,ends}) {
  const steps=Math.ceil((ends-starts)/9);
  return Array.from({length:steps+1},(_,i)=>{
    const a=rad(starts+(ends-starts)*i/steps);
    return [wall[0]+radius*Math.cos(a),wall[1]+radius*Math.sin(a)];
  });
}

const choirOutline = [[3.71,-3.001],...lobes.flatMap(arc),[3.18,5.991],[3.14,2.92],[3.71,2.85]];
const choirWalls = new CrossSection([ccw(choirOutline)]);
const choirBorder = choirWalls.offset(.10,"Round",2,4);
const choirEnvelope = Manifold.extrude(choirBorder,z(31)-BASE).translate([0,0,BASE]);
parts.push(Manifold.extrude(choirWalls,z(22.16)-BASE).translate([0,0,BASE]));
for(const lobe of lobes){
  const inner = ring(lobe.wall,lobe.radius-.125,40);
  const outer = ring(lobe.wall,lobe.radius+.132,40);
  const peak = ring(lobe.top,.20,40);
  const bearing = bearings(inner,21.79,outer,lobe.eave);
  const cap = bearings(outer,lobe.eave,peak,lobe.peak);
  parts.push(union([bearing,cap]).intersect(choirEnvelope));
}

// Westgevel met rozet en twee rijen vensters; twee korte buitentreden.
const FRONT = [-11.024,.053,0];
const cuts = [
  arch(FRONT,1.83,18.55,20.79,21.29,.53),
  recess(FRONT,ring([0,23.08],1.13,32),21.84,.49),
];
parts.push(raisedBand(FRONT,2.42,18.47,18.63,.37),
  prism(rect(-11.82,-1.27,-10.97,1.32),BASE,z(18.47)),
  prism(rect(-11.52,-1.20,-10.97,1.24),BASE,z(18.63)),
);
for (const side of [-1,1]) {
  const face=[-11.024,side*3.23,0];
  const end=[-8.46,side>0?5.521:-5.437,side>0?-90:90];
  const returnWall=[-5.795,side*4.29,180];
  for (const edge of [face,end,returnWall]){
    cuts.push(arch(edge,.90,19.92,20.69,21.03),
      arch(edge,1.02,22.17,23.18,23.60));
    parts.push(raisedBand(edge,1.125,22.10,22.19,.1));
  }
  cuts.push(recess(end,rect(-.42,26.24,.42,27.28),26.31,.45));
  for (const x of [-2.96,1.44]){
    const nave=[x,side*3.007,side>0?-90:90];
    cuts.push(arch(nave,1.38,21.28,23.12,23.65));
    parts.push(raisedBand(nave,1.59,21.21,21.31,.09));
  }
  cuts.push(arch([-4.55,side*3.006,side>0?-90:90],1.17,18.85,20.38,20.72,.29,-.095));
}

for(const lobe of lobes){
  for(const angle of lobe.windows){
    const a=rad(angle);
    const radius=lobe.radius+.065;
    const face=[lobe.wall[0]+radius*Math.cos(a),lobe.wall[1]+radius*Math.sin(a),angle+180];
    cuts.push(arch(face,.83,19.98,21.06,21.48,.46,-.08));
  }
}

// Sacristie met blinde zijdeur, ventilatienissen en bakstenen schoorsteen.
const annexWall=[1.23,5.995,-90];
for(const x of [.63,1.68]){
  cuts.push(recess([x,annexWall[1],annexWall[2]],rect(-.295,19.83,.295,20.76),19.91,.36));
}
cuts.push(arch([2.62,5.969,-90],.86,18.43,20.36,20.62,.45));
parts.push(prism(rect(.65,4.75,1.37,5.36),z(21.19),z(22.79)),
  bearings(rect(.65,4.75,1.37,5.36),22.70,rect(.57,4.67,1.45,5.44),22.88));

// Twee houten dakkapellen met afzonderlijke zadeldakjes aan de westzijde.
for(const y of [-2.99,2.98]){
  const face=[-9.78,y,0];
  const dormer=rect(-9.78,y-.43,-8.63,y+.43);
  const lip=rect(-9.845,y-.49,-8.63,y+.49);
  parts.push(prism(dormer,z(26.65),z(27.70)),
    roof(dormer,27.56,lip,27.76,[[0,.91,28.22-.91*y],[0,-.91,28.22+.91*y]]));
  cuts.push(recess(face,rect(-.275,26.80,.275,27.59),26.91,.37));
}

// Achtzijdige leien dakruiter met gemetselde voet, een kloklantaarn
// en een hol gebogen spits. De galmgaten zijn als blinde bogen behouden.
parts.push(radialProfile(LANTERN,8,[
  [27.67,.54],[28.88,.59],[29.02,.69],[29.21,.69],[29.30,.60],
  [30.20,.60],[30.40,.73],[30.57,.70],[30.92,.52],
  [31.36,.37],[31.88,.275],[SPIRE_TIP,.222],
],Math.PI/8));
for(const angle of [0,45,90,135,180,225,270,315]){
  const a=rad(angle);
  const face=[LANTERN[0]+.582*Math.cos(a),LANTERN[1]+.582*Math.sin(a),angle+180];
  cuts.push(arch(face,.294,29.24,29.94,30.15,.237,-.08));
}

// Gebogen ui op de zuidelijke koorlob, lage nokknoppen op de andere twee.
parts.push(radialProfile([6.524,-3.880],12,[
  [23.88,.46],[24.76,.45],[25.42,.447],[25.67,.599],
  [25.84,.575],[26.04,.36],[26.20,.205],
]));
for(const lobe of lobes.slice(1)){
  parts.push(radialProfile(lobe.top,8,[[24.48,.26],[24.80,.23],[25.10,.20],[25.20,.186]]));
}

const chapel = union(parts).subtract(union(cuts)).simplify(.0015);
const components = chapel.decompose();
if(chapel.status() !== "NoError" || components.length !== 1 || chapel.genus() !== 0){
  console.log(chapel.status(),chapel.genus(),components.map(piece=>[piece.volume(),piece.boundingBox()]));
  throw new Error("De kapel moet één gesloten onderdeel vormen");
}
components.forEach(component=>component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if(!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Kapel van Genooi",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-11.80,0],[-11.34,4.20],[-8.75,5.86],[-4.0,3.30],[-3.10,-3.30],
      [1.2,-3.4],[1.00,6.30],[6.60,6.78],[10.45,3.10],[12,0],[10.04,-3.25],
      [6.65,-6.92],[-8.5,-5.75],[-11.36,-4.20]],
    replacesBuildings:["NL.IMBAG.Pand.0983100000017997"],
    description:"O.L.-Vrouwekapel in Venlo met dwarse voorbouw, dakruiter en Cuypers' drielobbige kooromgang.",
    realWorld:{groundNapM:GROUND,ridgeNapM:28.74,roofTurretTipNapM:SPIRE_TIP,choirLanternTipNapM:ONION_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37208",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0173.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/venlo/ol-vrouwekapel-van-genooi",
      "https://commons.wikimedia.org/wiki/Category:Kapel_van_Onze-Lieve-Vrouw_van_Genooi_(Genooi)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0983100000017997",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000017997",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale === undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const target=STANDALONE_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+target+".stl";
  const factor=scale/target;
  const {buffer}=toStl(chapel.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+target+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
