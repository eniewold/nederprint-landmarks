// Sint-Nepomucenuskapel aan het Lindepad, Thorn. De lokale +X wijst naar de ingang.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-nepomucenuskapel-thorn";
const ORIGIN = [186510,352969];
const AXIS = 82.178024 * Math.PI / 180;
const GROUND = 30.72;
const BASE = -.33;
const FRONT = 2.715;
const REAR = -2.282;
const WEST = 1.917;
const EAST = -1.171;
const MID = .373;
const SPIRE_TIP = 36.87;
const CROSS_TIP = 36.19;
const z = nap => nap - GROUND;

// BAG-grondslag en afzonderlijke dakvlakken uit 3D BAG en AHN5.
const roofPlanes = [[-.00717,.77465,34.77862],[-.01115,-.78240,35.37015]];
function roofed(plan,planes,low = GROUND + BASE) {
  return planes.reduce((body,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,z(low),z(38)));
}

function loft(first,low,second,high) {
  return hull([...ring3(first,z(low)),...ring3(second,z(high))]);
}

const parts = [
  roofed(rect(REAR,EAST,FRONT,WEST),roofPlanes),
  roofed(rect(FRONT-.282,EAST,FRONT+.036,WEST),roofPlanes.map(([a,b,c])=>[a,b,c+.19])),
  roofed(rect(REAR-.043,EAST,REAR+.277,WEST),roofPlanes.map(([a,b,c])=>[a,b,c+.18])),
];

// Vrij korte dakgoten met schuine aansluiting, naast de verhoogde
// penanten op de vier hoeken van de beide topgevels.
for(const [wall,out] of [[EAST,-1],[WEST,1]]) {
  const lipPlan = (inside,outside) => rect(REAR+.23,
    Math.min(wall-inside*out,wall+outside*out),FRONT-.245,
    Math.max(wall-inside*out,wall+outside*out));
  const nap = out===1 ? 33.864 : 33.90;
  parts.push(loft(lipPlan(.095,-.014),nap-.178,lipPlan(.108,.076),nap+.016));
  for (const x of [REAR+.16,FRONT-.123]) {
    const face = wall-out*.162;
    const column = (pad=0) => rect(x-.137-pad,face-.151-pad,x+.137+pad,face+.151+pad);
    parts.push(
      prism(column(),z(33.27),z(34.15)),
      loft(column(),34.03,column(.035),34.225),
      loft(column(.035),34.225,column(.017),34.297),
    );
  }
}

// Twee lage, getrapte frontberen steken uit langs de smalle vensters.
for(const wall of [EAST+.14,WEST-.14]) {
  const lower = rect(FRONT-.32,wall-.157,FRONT+.285,wall+.157);
  const middle = rect(FRONT-.29,wall-.129,FRONT+.140,wall+.129);
  const upper = rect(FRONT-.22,wall-.110,FRONT+.080,wall+.110);
  parts.push(
    prism(lower,BASE,z(31.87)),
    loft(lower,31.865,middle,31.99),
    prism(middle,z(31.985),z(32.75)),
    loft(middle,32.742,upper,32.88),
    prism(upper,z(32.875),z(33.046)),
  );
}

const threshold = rect(FRONT-.21,MID-.452,FRONT+.19,MID+.452);
parts.push(prism(threshold,BASE,z(30.865)));

// De halfronde koornis springt uit het rechte zuideinde. De kleine kap
// heeft een eigen schuin vlak en sluit hoger tegen de kopwand aan.
const rearArc = Array.from({length:25},(_,i) => {
  const a=-Math.PI/2 + Math.PI*i/24;
  return [REAR-.448*Math.cos(a),MID+.624*Math.sin(a)];
});
parts.push(roofed([[REAR+.08,MID-.624],...rearArc,[REAR+.08,MID+.624]],[[.503,0,34.43]]));

// Openingen als getoogde nissen met een naar binnen aflopende bovenkant.
const cuts = [];
function pointed(width,bottom,spring,tip) {
  const r=width/2;
  const outline=[[-r,bottom],[r,bottom],[r,spring]];
  for(let i=1;i<=8;i++) outline.push([r*Math.cos(i*Math.PI/16),spring+(tip-spring)*i/8]);
  for(let i=7;i>=0;i--) outline.push([-r*Math.cos(i*Math.PI/16),spring+(tip-spring)*i/8]);
  return outline;
}
function niche(profile,[x,y],angle,depth,shear,floor) {
  const over=.057;
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,h])=>[u,z(h)]))]),depth+over)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-over,0,shear*over,1])
    .trimByPlane([0,0,1],z(floor-.010))
    .rotate([0,0,angle+180]).translate([x,y,0]);
}
function lancet(anchor,angle,width,bottom,spring,tip,depth=.17,shear=1.86) {
  cuts.push(niche(pointed(width,bottom,spring,tip),anchor,angle,depth,shear,bottom));
}

const frontFace=FRONT+.036;
lancet([frontFace,MID],0,.88,30.879,32.76,33.392,.119,1.92);
lancet([frontFace-.095,MID],0,.763,30.88,32.70,33.31,.27,1.91);
for (const y of [MID-.85,MID+.85]) lancet([frontFace,y],0,.298,31.08,32.65,33.035);
for(const [wall,angle] of [[EAST,270],[WEST,90]]) {
  for(const x of [-.77,.57]) lancet([x,wall],angle,.313,31.68,32.65,33.01,.165);
  lancet([1.943,wall],angle,.319,31.105,32.65,33.03,.169);
}
cuts.push(niche(rect(-.346,33.641,.346,33.765),[frontFace,MID],0,.055,2.1,33.641));

// De klokkentuit heeft een zinken zadeldak en een kleine naald. De
// boognis en de stijlen zijn onderdeel van de dragende gevelbekroning.
const belfryX=2.535;
const belfryFace=belfryX+.285;
const bellPlan=rect(belfryX-.285,MID-.304,belfryFace,MID+.304);

parts.push(
  loft(rect(belfryX-.285,MID-.304,belfryX+.185,MID+.304),34.45,bellPlan,35.125),
  prism(bellPlan,z(35.125),z(35.923)),
  roofed(bellPlan,[[0,.73,36.16-.73*MID],[0,-.73,36.16+.73*MID]],35.920),
);
lancet([belfryFace,MID],0,.388,35.34,35.66,35.79,.084,2.60);
const lowerNeedle=rect(belfryX-.277,MID-.266,belfryX+.277,MID+.266);
const upperNeedle=rect(belfryX-.240,MID-.216,belfryX+.240,MID+.216);
const tipNeedle=rect(belfryX-.222,MID-.214,belfryX+.222,MID+.214);
parts.push(
  loft(lowerNeedle,35.960,upperNeedle,36.312),
  loft(upperNeedle,36.312,tipNeedle,SPIRE_TIP),
);

// Gemetselde sokkel en stenen kruis van de restauratie in 2010. De armen
// lopen schuin uit naar hun buitenkanten en steunen op de bredere schacht.
const crossWall=REAR+.118;
const crossStem=rect(crossWall-.092,MID-.237,crossWall+.372,MID+.237);
const crossFoot=rect(crossWall+.012,MID-.255,crossWall+.372,MID+.255);
const crossBar=rect(crossWall-.092,MID-.372,crossWall+.372,MID+.372);
parts.push(
  loft(crossFoot,34.677,crossStem,35.204),
  prism(crossStem,z(35.204),z(CROSS_TIP)),
  loft(crossStem,35.549,crossBar,35.894),
  prism(crossBar,z(35.894),z(35.966)),
);

const solid = union(parts).subtract(union(cuts)).simplify(.0014);
const components = solid.decompose();
if (components.length!==1 || solid.genus()!==0 || solid.status()!=="NoError") {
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
    name:"Sint-Nepomucenuskapel Thorn",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-3.1,.38],[-2.95,-.81],[3.32,.38],[3.22,-1.24],[3.22,2.0],[-.60,2.32],[-.65,-1.53]],
    replacesBuildings:["NL.IMBAG.Pand.1641100001088646"],
    description:"Witgeschilderde kapel aan het Lindepad met drie spitsbogen in het front, hoekberen, klokkentuit, stenen achterkruis en halfronde koornis.",
    realWorld:{
      groundNapM:GROUND,
      mainRidgeNapM:35.09,
      frontSpireTipNapM:SPIRE_TIP,
      rearCrossTipNapM:CROSS_TIP,
    },
    sources:[
      "https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/nepomucenuskapel-thorn",
      "https://www.kruisenenkapellenlimburg.nl/files/3892/k%26k-nummer%2B47.pdf#page=15",
      "https://www.urbanplan.nl/series/thorn.htm",
      "https://www.paulinewandelt.com/bezoek-aan-het-witte-stadje-thorn-lb-en-een-wandeling-langs-negen-kapelletjes/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001088646",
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
