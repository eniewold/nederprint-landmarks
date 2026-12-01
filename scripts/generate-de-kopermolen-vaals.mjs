// De Kopermolen in Vaals, Von Littigs voormalige lutherse kerk.
// +X volgt de lange zuidgevel naar het oosten, +Y wijst naar de pleinzijde.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "de-kopermolen-vaals";
const ORIGIN = [199610,309108];
const AXIS = -13.27 * Math.PI / 180;
const GROUND = 200.91;
const BASE = -.38;
const APEX = [-.24635,.50564];
const ROOF_TIP = 218.85;
const EAVE = 211.26;
const z = nap => nap-GROUND;

// Gemeten BAG-contour (CC BY 4.0), gedraaid langs de gevels.
const WALL = [
  [5.3231,-8.4384],[8.7395,-5.0282],[8.7507,5.7461],[5.2873,9.1828],
  [-5.4925,9.2133],[-8.9648,5.7569],[-8.9349,-4.9912],[-5.4458,-8.4281],
];

function loft(first, floor, last, ceiling) {
  return hull([...ring3(first,z(floor)), ...ring3(last,z(ceiling))]);
}

function landmarkPlan(plan, floor, ceiling) {
  return prism(plan,z(floor),z(ceiling));
}

function tentRing(fraction) {
  return WALL.map(([x,y]) => [APEX[0]+fraction*(x-APEX[0]),APEX[1]+fraction*(y-APEX[1])]);
}

const parts = [
  // Doorlopende gevelopstand met licht uitstekende hardstenen plint.
  prism(WALL,BASE,z(210.98)),
  prism(tentRing(1.012),BASE,z(201.97)),
  // Kroonlijst en de lage welving onder de steilere hoofdvlakken.
  loft(WALL,210.47,tentRing(1.039),211.03),
  loft(tentRing(1.039),211.03,tentRing(1.045),EAVE),
  loft(tentRing(1.044),EAVE-.025,tentRing(.84),212.32),
  loft(tentRing(.84),212.32,tentRing(.026),ROOF_TIP),
];
const cuts = [];

function facadePoints([x,y,angle], along, inward) {
  const turn = angle*Math.PI/180;
  const c=Math.cos(turn),s=Math.sin(turn);
  return [x-along*s+inward*c,y+along*c+inward*s];
}

function facing(first,last,distance=0) {
  const dx=last[0]-first[0],dy=last[1]-first[1];
  const length=Math.hypot(dx,dy);
  return [(first[0]+last[0])/2+distance*dx/length,
    (first[1]+last[1])/2+distance*dy/length,Math.atan2(dx,-dy)*180/Math.PI];
}

function framePlan(face, width, from, to) {
  return [[-width/2,from],[width/2,from],[width/2,to],[-width/2,to]]
    .map(([along,inward]) => facadePoints(face,along,inward));
}

function sectionAt(face, profile, depth, shift=0, incline=0) {
  const yz=profile.map(([along,nap]) => [along,z(nap)]);
  const p=facadePoints(face,0,shift);
  return Manifold.extrude(new CrossSection([ccw(yz)]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,face[2]]).translate([p[0],p[1],0]);
}

function rectangle(width, low, high) {
  return [[-width/2,low],[width/2,low],[width/2,high],[-width/2,high]];
}

function segmentedArch(width, low, spring, tip) {
  const result=[[-width/2,low],[width/2,low]];
  for(let i=0;i<=14;i++){
    const t=i*Math.PI/14;
    result.push([width*Math.cos(t)/2,spring+(tip-spring)*Math.sin(t)]);
  }
  return result;
}

function flatRecess(face,width,floor,top,depth) {
  return sectionAt(face,rectangle(width,floor-.13,top),depth,-.145,1.14)
    .trimByPlane([0,0,1],z(floor));
}

function raisedBand(face,width,bottom,top,reach) {
  const outer=framePlan(face,width,-reach,.17);
  return union([
    loft(framePlan(face,width,.025,.17),bottom-.20,outer,bottom),
    landmarkPlan(outer,bottom,top),
  ]);
}

function framedOpening(face, bottom, top, width, door=false) {
  const e=door ? .22 : .24;
  const outside=width+e*2;
  parts.push(raisedBand(face,outside,bottom-.15,top+.17,.115));
  parts.push(raisedBand(face,.54,top+.08,top+.34,.132));
  cuts.push(flatRecess(face,width,bottom,top,.43));
}

function quoin(before,vertex,after) {
  const arms = [[vertex,before],[vertex,after]];
  const leg = ([at,far]) => {
    const dx=far[0]-at[0],dy=far[1]-at[1],length=Math.hypot(dx,dy);
    return [at[0]+dx*.43/length,at[1]+dy*.43/length];
  };
  const corners=[vertex,...arms.map(leg)];
  const outside=corners.map(([x,y]) => [x+.015*(x-APEX[0]),y+.015*(y-APEX[1])]);
  const inside=corners.map(([x,y]) => [x-.010*(x-APEX[0]),y-.010*(y-APEX[1])]);
  return hull([...ring3(outside,BASE),...ring3(inside,BASE),
    ...ring3(outside,z(210.62)),...ring3(inside,z(210.62))]);
}

for(const [i,p] of WALL.entries()){
  const last=WALL[(i+1)%WALL.length];
  const previous=WALL.at(i-1);
  parts.push(quoin(previous,p,last));
  const wide = i%2===1;
  for(const distance of wide?[-3.29,0,3.29]:[0]){
    const face=facing(p,last,distance);
    if(wide&&distance===0&&(i===1||i===7)){
      framedOpening(face,i===7?202.13:202.02,204.83,1.37,true);
      if(i===1) parts.push(raisedBand(face,1.44,205.23,205.54,.12));
    }else{
      framedOpening(face,203.46,204.84,1.25);
    }
    framedOpening(face,206.90,209.60,1.33);
  }
}

// De voormalige noorddeur is herkenbaar aan twee stenen dagkanten
// die onder het middelste benedenvenster tot bij de plint doorlopen.
const north=facing(WALL[3],WALL[4]);
for(const distance of [-.78,.78]){
  const p=facadePoints(north,distance,0);
  parts.push(raisedBand([...p,north[2]],.205,202.06,203.47,.125));
}

function entranceStep(face, front, width, top) {
  const profile=[
    [-width/2,.085],[-width/2,front+.18],[-width/2+.24,front],
    [width/2-.24,front],[width/2,front+.18],[width/2,.085],
  ].map(([along,inward])=>facadePoints(face,along,inward));
  return prism(profile,BASE,z(top));
}
const south=facing(WALL[7],WALL[0]);
for(const [reach,width,top] of [
  [-1.34,2.77,201.65],[-1.03,2.57,201.81],[-.73,2.37,201.97],[-.43,2.16,202.13],
]) parts.push(entranceStep(south,reach,width,top));
const east=facing(WALL[1],WALL[2]);
parts.push(entranceStep(east,-.70,2.18,201.93),entranceStep(east,-.37,1.92,202.02));

// Vier gemeten getoogde dakkapellen, één op elk breed dakvlak.
for (const [face,top,width,floor] of [
  [[-.15,-5.60,90],215.42,1.91,213.48],
  [[5.99,.43,180],215.44,1.83,213.54],
  [[-.36,6.20,-90],215.40,1.84,213.53],
  [[-6.15,.49,0],215.43,1.88,213.51],
]) {
  parts.push(sectionAt(face,segmentedArch(width,floor-.28,top-.48,top),2.01));
  cuts.push(sectionAt(face,segmentedArch(width-.42,floor+.15,top-.54,top-.18),.34,-.065,1.16)
    .trimByPlane([0,0,1],z(floor+.19)));
}

const church = union(parts).subtract(union(cuts)).simplify(.002);
const components = church.decompose();
if(church.status() !== "NoError" || components.length !== 1 || church.genus() !== 0){
  throw new Error("De Kopermolen moet één gesloten onderdeel vormen");
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if(!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kerk",church]],
  catalog:{
    name:"De Kopermolen",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-6.50,8.52],[-9.01,.0],[-8.97,4],[0,9.45],
      [8.95,0],[8.90,4],[8.90,-4],[-3.4,-8.60],[0,-9.60],[4.3,-8.60]],
    replacesBuildings:["NL.IMBAG.Pand.0981100000003552"],
    description:"Achtzijdige voormalige lutherse kerk met tentdak en vier getoogde dakkapellen in Vaals.",
    realWorld:{groundNapM:GROUND,eaveNapM:EAVE,slateRoofTopNapM:ROOF_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36608",
      "https://www.dbnl.org/tekst/agt_001zuid01_01/agt_001zuid01_01_0008.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/vaals/evangelisch-lutherse-kerk-voormalige",
      "https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk,_Vaals",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0981100000003552",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0981100000003552",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale === undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target => target !== scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target => SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
