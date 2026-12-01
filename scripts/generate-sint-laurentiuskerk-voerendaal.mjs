// Sint-Laurentiuskerk Voerendaal, rijksmonument 37884.
// De lokale X-as volgt het schip, van de romaanse toren naar het ronde koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-laurentiuskerk-voerendaal";
const ORIGIN = [192966,321655];
const ANGLE = 9.18*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 86.0334;
const BASE = -.55;
const SPIRE_TIP = 111.65;
const z = nap=>nap-GROUND;
const NORTH=[0,1], SOUTH=[0,-1], EAST=[1,0], WEST=[-1,0];
const parts=[], cuts=[];

function fittedRoof(plan,planes) {
  const high=Math.max(...plan.map(([x,y])=>Math.min(...planes.map(([a,b,c])=>a*x+b*y+c))),107);
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,BASE,z(high)));
}
function capBetween(lower,h0,upper,h1) {
  return hull([...ring3(lower,z(h0)),...ring3(upper,z(h1))]);
}
function segment(a,b) {
  const [dx,dy]=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(dx,dy);
  return {mid:[(a[0]+b[0])/2,(a[1]+b[1])/2], normal:[dy/l,-dx/l], width:l};
}
function atFace(c,n,depth,t) {
  return [c[0]+n[0]*depth-n[1]*t,c[1]+n[1]*depth+n[0]*t];
}
function band({mid,normal,width},sill,out,head) {
  const ring=(d,back)=>ccw([[-back,-width/2],[d,-width/2],[d,width/2],[-back,width/2]]
    .map(([depth,t])=>atFace(mid,normal,depth,t)));
  return hull([...ring3(ring(-.03,.22),z(sill-out-.07)), ...ring3(ring(out,.22),z(sill)),
    ...ring3(ring(out,.22),z(head))]);
}
function arch(width,sill,spring,apex) {
  const half=width/2, profile=[[-half,z(sill)],[half,z(sill)]];
  for(let i=0;i<=16;i++) {
    const t=i*Math.PI/16;
    profile.push([half*Math.cos(t),z(spring)+(apex-spring)*Math.sin(t)]);
  }
  return profile;
}
function niche(profile,c,n,depth,sill,overlap=.095,taper=1.29) {
  const [x,y]=c,[a,b]=n;
  const solid=Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      x+a*overlap,y+b*overlap,taper*overlap,1]);
  cuts.push(solid.trimByPlane([0,0,1],z(sill)));
}
function archedNiche(c,n,width,sill,spring,top,depth=.34,overlap=.095) {
  niche(arch(width,sill,spring,top),c,n,depth,sill,overlap);
}

// Zaalkerk uit 1842. De twee aangrenzende daken behouden hun eigen nok en helling.
const nave=[[-20.105,-8.99],[4.67,-9.214],[4.24,4.479],[-20.028,4.555]];
const westNave=rect(-20.37,-6.027,-18.95,2.38);
const cross=[[-.002397,.89112,103.241696],[-.0051,-.87421,99.63095]];
const highCross=[[-.00851,.98323,104.885489],[-.004583,-.980519,100.974975]];
const highPlan=[[3.74,-8.91],[16.42,-8.91],[18.75,-9.26],[19.4,-9.65],
  [21.13,-7.16],[21.13,3.98],[19.31,5.67],[16.4,5.12],[3.75,4.79]];
parts.push(fittedRoof(nave,cross), fittedRoof(westNave,cross), fittedRoof(highPlan,highCross));
const southWing=[[4.43,-14.757],[15.893,-14.75],[17.71,-10.65],[17.63,-3.0],[4.36,-2.36]];
const northWing=[[3.577,-1.47],[16.41,-1.47],[16.442,10.075],[14.79,10.902],[3.577,10.695]];
parts.push(
  fittedRoof(southWing,[[.973811,-.00523,91.592442],[-1.01816,-.00659,112.542003]]),
  fittedRoof(northWing,[[.975967,-.005646,91.65808],[-1.010251,.006704,112.442528]]),
);

// Drie ronde sluitingen in het dwarspand en koor. De straal komt uit de BAG-boog.
const arcDefs=[
  { c:[20.336,-2.116],r:5.216,start:-1.227,end:1.237,eave:95.09,ridge:99.67,
    peak:[20.84,-1.91],windows:[-.79,-.025,.73],sill:89.96,spring:92.58,head:93.24,w:1.36 },
  { c:[10.077,8.871],r:5.457,start:.902,end:2.800,eave:92.44,ridge:97.22,
    peak:[10.53,10.34],windows:[1.06,1.58,2.10],sill:88.37,spring:90.62,head:91.27,w:1.15 },
  { c:[10.582,-13.943],r:4.327,start:-2.919,end:-.176,eave:92.88,ridge:97.23,
    peak:[10.51,-14.34],windows:[-2.42,-1.58,-.74],sill:88.80,spring:90.63,head:91.22,w:1.15 },
];
for(const {c,r,start,end,eave,ridge,peak,windows,sill,spring,head,w} of arcDefs) {
  const arc=(radius)=>Array.from({length:25},(_,i)=>{
    const a=start+(end-start)*i/24;
    return [c[0]+radius*Math.cos(a),c[1]+radius*Math.sin(a)];
  });
  const plan=ccw([c,...arc(r)]);
  const eaves=ccw([c,...arc(r+.105)]);
  parts.push(prism(plan,BASE,z(eave+.015)));
  parts.push(hull([...ring3(eaves,z(eave+.01)),[...peak,z(ridge)]]));
  parts.push(capBetween(plan,eave-.15,eaves,eave+.01));
  for (const a of windows) {
    const n=[Math.cos(a),Math.sin(a)];
    const face=atFace(c,n,r-.016,0);
    archedNiche(face,n,w,sill,spring,head,.35,.105);
  }
}

// Aan weerszijden van het koor liggen de lage bijruimtes onder schildvlakken.
const sacSouth=[[17.62,-14.94],[19.53,-16.739],[21.869,-16.731],[23.461,-15.156],
  [23.402,-8.684],[22.114,-8.698],[22.08,-7.49],[17.54,-8.68]];
const sacNorth=[[17.34,6.06],[20.69,4.09],[21.97,4.08],[21.927,4.776],[24.194,4.511],
  [24.159,10.118],[22.344,11.922],[19.75,11.917],[18.317,10.821],[18.451,10.03],[17.34,10.03]];
parts.push(fittedRoof(sacSouth,[[.982312,.044575,72.964941],[-.453746,.843682,113.897572],
  [-.998327,.000926,113.469905],[.018045,-.997292,81.154533]]));
parts.push(fittedRoof(sacNorth,[[.99463,-.048122,73.964547],[.663439,-.875747,88.532638],
  [-1.00681,-.020229,115.914676],[-.546004,-.815324,113.181043],[-.00303,.962955,87.219721]]));
parts.push(fittedRoof([[10.57,9.28],[14.36,9.75],[14.77,10.87],[16.322,12.076],[15.31,13.902],[13.46,13.14],[11.0,12.34]],
  [[.141738,.040906,86.576515]]));
const porch=[[1.309,-9.173],[1.617,-12.04],[4.463,-12.044],[4.66,-9.11]];
parts.push(fittedRoof(porch,[[.795141,.124517,88.803976],[-.9236,.126,96.31]]));
const NWstair=[[-22.449,2.100],[-22.323,3.746],[-21.585,4.559],[-19.36,4.558],[-19.32,2.1]];
parts.push(fittedRoof(NWstair,[[.356572,-.585292,103.266983]]));

// Romaanse toren, werkelijke scheve plattegrond, brede leien voet en steile naald.
const tower=[[-25.842,-5.248],[-20.083,-6.026],[-19.344,2.329],[-25.240,2.373]];
const centre=[-22.58,-1.64], summit=[-22.13,-1.60];
const towerRing=(factor,c)=>tower.map(([x,y])=>[c[0]+(x-centre[0])*factor,c[1]+(y-centre[1])*factor]);
const towerEave=towerRing(1.038,centre);
const skirt=towerRing(.715,[-22.49,-1.635]);
const towerTop=towerRing(.115,summit);
parts.push(prism(tower,BASE,z(99.79)));
parts.push(capBetween(tower,99.52,towerEave,99.85));
parts.push(capBetween(towerEave,99.85,skirt,101.05));
parts.push(capBetween(skirt,101.05,towerTop,SPIRE_TIP));
for (const [i,a] of tower.entries()) {
  const wall=segment(a,tower[(i+1)%tower.length]);
  const {mid,normal}=wall;
  if(i!==1) archedNiche(mid,normal,1.09,96.65,98.05,98.66,.57);
  const low=segment(skirt[i],skirt[(i+1)%tower.length]).mid;
  const high=segment(towerTop[i],towerTop[(i+1)%tower.length]).mid;
  const dialZ=103.79, fraction=(dialZ-101.05)/(SPIRE_TIP-101.05);
  const dial=[low[0]+(high[0]-low[0])*fraction,low[1]+(high[1]-low[1])*fraction];
  const slope=((high[0]-low[0])*normal[0]+(high[1]-low[1])*normal[1])/(SPIRE_TIP-101.05);
  const clockRing=(radius,out,rise)=>Array.from({length:24},(_,j)=>{
    const t=j*Math.PI/12, v=radius*Math.sin(t);
    const [x,y]=atFace(dial,normal,out+slope*v,radius*Math.cos(t));
    return [x,y,z(dialZ+v+rise)];
  });
  parts.push(hull([...clockRing(.90,-.117,0),...clockRing(.83,.065,.19)]));
}
const westWall=segment(tower[3],tower[0]);
archedNiche(atFace(westWall.mid,westWall.normal,0,-.14),westWall.normal,.44,92.19,92.68,92.90,.17);

// Drie lage, driehoekige daklichten op de zuidelijke kap, zoals op de buitenfoto.
for(const x of [-17.32,-10.65,-3.78]) {
  const y=-4.89;
  const roof=(u,v)=>103.241696-.002397*u+.89112*v;
  const low=[[x-.66,y],[x+.66,y],[x+.045,y+1.24],[x-.045,y+1.24]];
  parts.push(hull([...low.map(([u,v])=>[u,v,z(roof(u,v)-.085)]),
    [x,y,z(roof(x,y)+.41)],[x,y+1.12,z(roof(x,y+1.12)+.04)]]));
}
// De bakstenen langsgevels hebben vier rondbogen en een lagere ingang bij de toren.
for(const [wall, normal] of [[segment(nave[0],nave[1]),SOUTH],[segment(nave[2],nave[3]),NORTH]]) {
  for(const x of [-14.14,-8.64,-3.15,2.06]) {
    const y=wall.mid[1]+(x-wall.mid[0])*(normal===SOUTH?-.0091:-.0031);
    archedNiche([x,y],normal,1.88,88.3,91.59,92.52,.40);
    parts.push(band({mid:[x,y],normal,width:1.96},88.16,.145,88.31));
  }
  const front=[-18.55,normal===SOUTH?-9.0:4.551];
  parts.push(band({mid:front,normal,width:2.61},86.52,.225,89.81));
  archedNiche(atFace(front,normal,.225,0),normal,1.76,86.56,88.17,89.09,.49);
  parts.push(band({mid:front,normal,width:2.84},89.62,.31,89.84));
  parts.push(band({...wall,width:wall.width-.17},94.82,.15,95.03));
}
archedNiche([-20.105,-7.56],WEST,1.32,90.01,92.0,92.67,.31);
archedNiche([3.04,-12.04],SOUTH,1.38,86.72,88.41,89.10,.32);

// Flankvensters van het dwarspand en omlopende kleinere vensters in de bijruimtes.
for(const y of [-12.87,-10.88]) {
  const fx=15.893+(y+14.75)*.443;
  archedNiche([fx,y],[.914,-.405],1.08,92.14,94.19,94.77,.27);
}
for(const y of [6.36,8.39]) {
  archedNiche([3.577,y],WEST,1.10,92.25,94.11,94.71,.26);
  archedNiche([16.442,y],EAST,1.03,92.19,94.02,94.55,.29);
}
for(const [c,n] of [[[23.43,-13.68],EAST],[[23.413,-11.22],EAST],[[22.69,-15.87],[.70,-.714]],
  [[24.179,7.23],EAST],[[24.16,9.34],EAST],[[22.99,11.28],[.70,.714]]]) {
  archedNiche(c,n,.84,87.79,89.00,89.33,.22);
}

// Stenen klokkengevel boven de oostelijke koortravee. De eigen ronde top sluit boven de nis.
const bellBase=rect(19.73,-3.10,21.13,-.82);
const bellStem=rect(20.08,-2.90,21.12,-1.07);
const bellShoulders=rect(20.24,-2.82,21.12,-1.17);
const bellCrest=rect(20.28,-2.48,21.05,-1.53);
parts.push(prism(bellBase,z(99.17),z(102.82)));
parts.push(capBetween(bellBase,102.74,bellStem,103.17));
parts.push(prism(bellStem,z(103.08),z(105.31)));
parts.push(capBetween(bellStem,105.27,bellShoulders,105.63));
parts.push(capBetween(bellShoulders,105.59,bellCrest,106.03));
archedNiche([21.12,-1.985],EAST,.98,103.50,104.94,105.43,.145,.115);
archedNiche([20.08,-1.985],WEST,.93,103.57,104.94,105.43,.065,.105);
parts.push(prism(rect(19.99,-7.15,20.87,-6.21),z(96.62),z(100.12)));

const church=union(parts).subtract(union(cuts)).simplify(.00065);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0) {
  const pieces=church.decompose().map(part=>({volume:part.volume(),bounds:part.boundingBox()}));
  throw new Error(`Ongesloten volume ${church.status()} genus ${church.genus()} ${JSON.stringify(pieces)}`);
}
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Laurentiuskerk Voerendaal",origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[-26.36,-4.75],[-26.22,.25],[-23.98,3.0],[-21.45,5.17],[-14,5.12],[-3,5.12],[3.3,7.05],[6.24,13.43],[10.23,14.84],[15.11,14.53],[20.9,12.42],[24.68,8.28],[22.75,3.04],[26.04,-1.9],[23.25,-7.35],[23.95,-13.6],[20.85,-17.24],[11,-18.80],[7.08,-17.20],[4.01,-14.45],[1.27,-11.2],[-7,-9.7],[-16,-9.48],[-20.62,-8.25],[-20.4,-6.62]],
    replacesBuildings:["NL.IMBAG.Pand.0986100000487949"],
    description:"Sint-Laurentiuskerk met middeleeuwse mergeltoren, bakstenen zaalschip uit 1842, drie ronde sluitingen en oostelijke klokkengevel van de uitbreiding uit 1916.",
    realWorld:{groundNapM:GROUND,naveRidgeNapM:101.48,choirBellGableNapM:106.03,spireTipNapM:SPIRE_TIP,ahnCrossReturnNapM:113.56},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37884",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/voerendaal/laurentius",
      "https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk,_Voerendaal",
      "https://www.voerendaal.nl/fileadmin/Gemeente_Voerendaal/Over_Voerendaal/Toerisme_en_Erfgoed/Erfgoednota.pdf#page=15",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0986100000487949",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
if(flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const factor=scale/100;
  const file=`${SLUG}-1-100.stl`;
  const solid=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(solid,`NederPrint ${SLUG} 1:100 mm Z-up`);
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,`${SLUG}.json`);
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[`${SLUG}-1-1000.stl`,file];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
