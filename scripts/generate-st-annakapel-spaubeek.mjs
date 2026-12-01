// St. Annakapel in Spaubeek, rijksmonument 8785, 1865.
// De lengteas loopt vanaf het spitsboogportaal naar de driezijdige sluiting.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile,writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "st-annakapel-spaubeek";
const ORIGIN = [187839,328413];
const DIRECTION = 22.064*Math.PI/180;
const AXIS = [Math.cos(DIRECTION),Math.sin(DIRECTION)];
const GROUND = 64.0314;
const BASE = -.50;
const CENTRE = -.316;
const FRONT = -3.266;
const RIDGE = 71.45;
const SPIRE_TIP = 75.84;
const z = nap => nap-GROUND;

// BAG-grondslag en 3D BAG (CC BY 4.0), met dakvlakken geijkt aan AHN.
const WALLS = [[-3.18,.564],[-3.165,-1.182],[-3.152,-2.562],[2.279,-2.562],
  [4.135,-1.537],[4.11,.828],[2.197,1.936],[-3.192,1.908]];
const SLOPES = [[-.03977,.83386,71.62356],[-.01045,-.82017,71.11893],[-1.01039,-.04985,73.66803]];

function roofed(plan,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,BASE,z(RIDGE+.30)));
}

function loft(stages) {
  return union(stages.slice(1).map(([z1,last],i) => {
    const [z0,first]=stages[i];
    return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
  }));
}

function frontProfile(profile, from, to) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([y,nap]) => [y,z(nap)]))]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}

function arch(width,floor,spring,tip) {
  const r=width/2;
  const outline=[[-r,z(floor)],[r,z(floor)]];
  for(let i=0;i<=16;i++) {
    const t=i*Math.PI/16;
    outline.push([r*Math.cos(t),z(spring+(tip-spring)*(1-Math.abs(Math.cos(t)))**.62)]);
  }
  return outline;
}

function recess(profile,depth,minHeight,x,y,inward) {
  const overlap=.041, incline=1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline*overlap,1])
    .trimByPlane([0,0,1],z(minHeight))
    .rotate([0,0,inward]).translate([x,y,0]);
}

function arcCut(x,y,inward,width,floor,spring,tip,depth) {
  return recess(arch(width,floor,spring,tip),depth,floor+.012,x,y,inward);
}

function square([x,y],half) {
  return rect(x-half,y-half,x+half,y+half);
}

function octagon([x,y],apothem) {
  return circle([x,y],apothem/Math.cos(Math.PI/8),8,Math.PI/8);
}

function onEdge([x0,y0],[x1,y1]) {
  const [dx,dy]=[x1-x0,y1-y0];
  const n=Math.hypot(dx,dy);
  return [(x0+x1)/2+dy*.018/n,(y0+y1)/2-dx*.018/n,Math.atan2(dx,-dy)*180/Math.PI];
}

// Puntgevel met rechte schuine zijden en korte schouders uit de metselwerkfoto's.
const gable = [[-2.57,GROUND+BASE],[1.92,GROUND+BASE],[1.92,69.92],[1.73,69.92],
  [1.73,69.65],[1.48,69.65],[-.14,71.55],[-.49,71.55],[-2.15,69.70],[-2.37,69.70],[-2.37,69.91],[-2.57,69.91]];
const parts = [
  roofed(WALLS,SLOPES),
  frontProfile(gable,FRONT,-2.94),
  prism(rect(-3.65,-1.19,-3.02,.52),BASE,z(64.39)),
];

// Licht uitkragende dakrand op een schuine voet langs het schip en de koorsluiting.
for(const [a,b] of [[WALLS[2],WALLS[3]],[WALLS[3],WALLS[4]],[WALLS[4],WALLS[5]],[WALLS[5],WALLS[6]],[WALLS[6],WALLS[7]]]) {
  const [dx,dy]=[b[0]-a[0],b[1]-a[1]];
  const length=Math.hypot(dx,dy);
  const [nx,ny]=[dy/length,-dx/length];
  const rings=[];
  for(const [x,y] of [a,b]) {
    const h=Math.min(...SLOPES.map(([u,v,c]) => u*x+v*y+c));
    rings.push([x-.17*nx,y-.17*ny,z(h-.40)],
      [x-.18*nx,y-.18*ny,z(h+.025)],[x+.145*nx,y+.145*ny,z(h+.025)]);
  }
  parts.push(hull(rings));
}

// De voorste ribben hebben twee verspringende dekstenen. In de achterste
// hoekgroepen zetten dezelfde twee versnijdingen aan op de aansluitende muren.
function buttress(x,y,outward,footWidth,footProjection,headHeight) {
  const a=outward*Math.PI/180;
  const normal=[Math.cos(a),Math.sin(a)];
  const tangent=[-normal[1],normal[0]];
  const ring=(width,projection) => [[-.28,-width/2],[projection,-width/2],
    [projection,width/2],[-.28,width/2]]
    .map(([u,v]) => [x+u*normal[0]+v*tangent[0],y+u*normal[1]+v*tangent[1]]);
  const foot=ring(footWidth,footProjection), head=ring(footWidth*.70,footProjection*.59);
  return loft([[GROUND+BASE,foot],[66.03,foot],[66.44,head],[headHeight-.24,head],
    [headHeight,ring(footWidth*.58,.095)]]);
}
for(const side of [-1,1]) {
  const y=side>0?1.905:-2.562;
  parts.push(
    buttress(FRONT,CENTRE+1.79*side,180,.55,.49,68.32),
    buttress(-2.87,y,90*side,.55,.45,68.40),
  );
}
for(const [x,y,outward] of [[2.24,-2.557,-72],[2.181,1.928,72],[4.113,-1.53,-31],[4.098,.829,30]]) {
  parts.push(buttress(x,y,outward,.50,.40,68.22));
}

// Stenen bol op de tuit blijft verbonden met de gevel; de fijne weerhaan vervalt.
const ornament = [-3.058,CENTRE];
parts.push(loft([[71.14,square(ornament,.19)],[71.61,square(ornament,.19)],
  [71.78,octagon(ornament,.25)],[71.89,octagon(ornament,.25)],[72.01,octagon(ornament,.22)]]));
// Leien voet, achtzijdige kloklantaarn met ingesneden galmgaten en een smalle spits.
const TURRET=[-2.19,-.313];
const turretLevels=[[70.59,.60],[71.43,.625],[71.60,.575],[72.52,.575],[72.79,.746],
  [72.96,.73],[73.50,.54],[74.26,.39],[75.11,.267],[SPIRE_TIP,.231]];
parts.push(loft(turretLevels.map(([height,r]) => [height,octagon(TURRET,r)])));

const cuts = [
  arcCut(FRONT-.019,CENTRE,0,1.62,64.33,66.63,67.63,.285),
  recess(rect(-.605,z(64.41),.605,z(66.29)),.75,64.425,FRONT+.145,CENTRE,0),
  arcCut(FRONT+.165,CENTRE,0,1.04,66.45,66.71,67.28,.39),
];
// De getrapte metselwerkbaan blijft binnen de schuine buitenrand van de puntgevel.
const stepEdge=[[-2.11,69.28],[-1.75,69.28],[-1.75,69.53],[-1.41,69.53],[-1.41,69.83],
  [-1.04,69.83],[-1.04,70.15],[-.66,70.15],[-.66,70.48],[-.31,70.48],[-.31,70.77],[0,70.77]];
const stepFull=[...stepEdge,...stepEdge.slice(0,-1).reverse().map(([y,h]) => [-y,h])];
const stepOutline=[...stepFull,...stepFull.toReversed().map(([y,h]) => [y,h+.15])];
cuts.push(recess(stepOutline.map(([y,h]) => [y,z(h)]),.137,69.27,FRONT-.012,CENTRE,0));

for(const [x,y,inward] of [[-.19,-2.577,90],[-.19,1.94,-90],onEdge(WALLS[3],WALLS[4]),onEdge(WALLS[5],WALLS[6])]) {
  cuts.push(arcCut(x,y,inward,1.06,66.00,67.96,68.83,.43));
}
for(const degrees of [0,45,90,135,180,225,270,315]) {
  const a=degrees*Math.PI/180;
  const x=TURRET[0]+.578*Math.cos(a),y=TURRET[1]+.578*Math.sin(a);
  for(const height of [71.69,71.94]) {
    cuts.push(recess(rect(-.179,z(height),.179,z(height+.17)),.158,height+.009,x,y,degrees+180));
  }
  cuts.push(arcCut(x,y,degrees+180,.347,72.19,72.31,72.46,.162));
}

let solid=union(parts).subtract(union(cuts)).simplify(.0025);
solid=union(solid.decompose().filter(part => part.volume()>.001)).simplify(.0025);
if(solid.status()!=="NoError" || solid.decompose().length!==1 || solid.volume()<=0) {
  throw new Error("Onbruikbare kapelgeometrie " + solid.status());
}

const STANDALONE_SCALES=[100,1000];
const requestedScale=flag("--scale",undefined);
if(!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kapel",solid]],
  catalog:{
    name:"St. Annakapel Spaubeek",
    origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[3.768,1.978],[-3.40,-.30],[0,2.40],[4.30,-.24],[0,-3.0]],
    replacesBuildings:["NL.IMBAG.Pand.0888100000001840"],
    description:"Neogotische bakstenen kapel uit 1865, met spitsboogportaal, getrapt gevelreliëf, driezijdig koor, hoeksteunberen en leien dakruiter.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,roofTurretTipNapM:SPIRE_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8785",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/spaubeek/annakapel-spaubeek",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0151.php",
      "https://commons.wikimedia.org/wiki/Category:Sint-Annakapel_(Spaubeek)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000001840",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if(requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target => target!==scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target => SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
