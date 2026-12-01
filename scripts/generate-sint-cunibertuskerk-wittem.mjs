// Sint-Cunibertuskerk in Wahlwiller, rijksmonument 41953.
// Lokale +X volgt de schipnok van westelijke narthex naar het oostkoor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-cunibertuskerk-wittem";
const ORIGIN = [193770,313535];
const ANGLE = 3.028*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 112.235;
const BASE = -.55;
const TIP = 134.62;
const z=nap=>nap-GROUND;
const EAST=[1,0], WEST=[-1,0], NORTH=[0,1], SOUTH=[0,-1];
const parts=[], cuts=[];

function roofed(plan,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(plan,BASE,z(130)));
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
  return hull([...ring3(strip(c,n,-.029,width),z(floor-out-.09)),
    ...ring3(strip(c,n,out,width),z(floor)),...ring3(strip(c,n,out,width),z(head))]);
}
function arch(width,sill,spring,head,pointed) {
  const half=width/2, profile=[[-half,z(sill)],[half,z(sill)]];
  for(let i=0;i<=18;i++) {
    const t=i*Math.PI/18;
    const rise=pointed?(1-Math.abs(Math.cos(t)))**.58:Math.sin(t);
    profile.push([half*Math.cos(t),z(spring+(head-spring)*rise)]);
  }
  return profile;
}
function recess(profile,c,n,depth,sill,taper=1.38) {
  const [a,b]=n, margin=.112;
  cuts.push(Manifold.extrude(new CrossSection([ccw(profile)]),depth+margin)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      c[0]+a*margin,c[1]+b*margin,taper*margin,1])
    .trimByPlane([0,0,1],z(sill)));
}
function opening(c,n,width,sill,spring,head,depth=.36,pointed=false) {
  recess(arch(width,sill,spring,head,pointed),c,n,depth,sill);
}
function eye(c,n,r,h,depth) {
  const profile=Array.from({length:24},(_,i)=>{
    const t=i*Math.PI/12;
    return [r*Math.cos(t),z(h+r*Math.sin(t))];
  });
  recess(profile,c,n,depth,h-r,1.37);
}
function roofBand([a,b],floor,out,head) {
  const {mid,normal,width}=segment(a,b);
  return mould(mid,normal,width-.16,out,floor,head);
}

// BAG-contouren (CC BY 4.0) en dakvlakken uit 3D BAG en AHN.
// De iets flauwere zuidelijke onderknik van het schip maakt deel uit van de kap.
const nave=[[-12.427,-4.135],[2.46,-4.104],[2.43,4.489],[-12.426,4.50]];
const upperNorth=[.002892,-1.086612,125.746842];
const lowerSouth=[-.003943,.908513,124.683155];
const upperSouth=[.002861,1.173835,125.305250];
parts.push(roofed(nave,[upperNorth,upperSouth]),roofed(nave,[upperNorth,lowerSouth]));
const portalPlan=[[-15.714,3.361],[-15.644,-3.031],[-12.365,-2.98],[-12.422,3.398]];
const portalRoof=[[-.014535,.866347,119.987032],[.011149,-.876613,120.797392]];
parts.push(roofed(portalPlan,portalRoof));

// De rechte koorarm bestaat uit twee verspringende zadeldaken. De twee
// dwarsbeuken hebben elk een eigen nok, evenwijdig aan die van het langschip.
const innerChoir=[[2.29,-3.51],[8.95,-3.51],[8.95,3.363],[2.29,3.466]];
parts.push(roofed(innerChoir,[[-.007812,.966214,121.613303],[-.000173,-.966023,121.392360]]));
const choir=[[8.687,-3.311],[15.112,-3.259],[15.219,2.852],[8.664,3.048]];
parts.push(roofed(choir,[[.020235,.923918,120.214943],[-.017082,-.870176,120.364779]]));

const southWing=[[1.936,-9.60],[8.365,-9.633],[8.552,-3.62],[1.897,-3.89]];
const northWing=[[1.57,3.34],[8.495,3.416],[8.495,9.371],[1.571,9.43]];
parts.push(roofed(southWing,[[.005704,-.828417,116.423985],[-.006948,.907685,126.995024]]));
parts.push(roofed(northWing,[[.003427,.825348,116.559011],[-.012814,-.942957,127.202454]]));

// Lage bijruimtes tegen de westzijden van beide dwarsbeuken, met schilden.
const southBay=[[-.084,-6.682],[1.954,-6.75],[2.013,-3.89],[-.086,-3.91]];
parts.push(roofed(southBay,[[.805,-.19,116.69],[.020133,.967890,122.781205],[-.018,-.93,112.947]]));
const northBay=[[-.04,4.19],[1.98,4.18],[1.95,8.85],[1.57,9.42],[-.038,7.752]];
parts.push(roofed(northBay,[[.875903,-.186967,117.392179],[-.085,-.91,125.52],[.03,.86,112.89]]));

// De vierkante westtoren komt boven uit het schip. Leien voet en naald
// zijn gefit aan de DSM-punten en de gefotografeerde hoekvlakken.
const bell=[-10.36,.27];
const tower=rect(-12.416,-1.792,-8.178,2.238);
const towerCap=rect(-12.575,-1.931,-8.039,2.377);
const spireFoot=rect(-12.529,-1.895,-8.091,2.331);
const peak=[-10.316,.289];
const octagon=(c,hx,hy)=>[[c[0]+hx,c[1]+hy*.4142],[c[0]+hx*.4142,c[1]+hy],
  [c[0]-hx*.4142,c[1]+hy],[c[0]-hx,c[1]+hy*.4142],[c[0]-hx,c[1]-hy*.4142],
  [c[0]-hx*.4142,c[1]-hy],[c[0]+hx*.4142,c[1]-hy],[c[0]+hx,c[1]-hy*.4142]];
const shoulder=octagon(bell,1.55,1.50);
parts.push(prism(tower,z(121.99),z(128.66)));
parts.push(loft(tower,128.40,towerCap,128.68));
parts.push(loft(towerCap,128.68,spireFoot,128.81));
parts.push(loft(spireFoot,128.81,shoulder,129.36));
parts.push(loft(shoulder,129.36,octagon(peak,.314,.314),TIP));
for(const [c,n] of [[[-12.416,.285],WEST],[[-8.178,.246],EAST],
  [[-10.31,-1.792],SOUTH],[[-10.34,2.238],NORTH]]) {
  opening(c,n,1.16,125.88,127.30,127.79,.348);
}

// Aan de westzijde drie rondbogen boven de plint, een oculus en het
// zuidelijk portaal met zijn stenen omtrek en verlaagd bovendorpelveld.
for(const y of [-1.47,.15,1.77]) opening([-15.687,y],WEST,1.06,113.22,114.72,115.30,.365);
eye([-15.674,.235],WEST,.845,117.62,.386);
opening([-14.14,-3.009],SOUTH,1.75,112.76,115.57,116.06,.185);
opening([-14.14,-3.011],SOUTH,1.47,112.78,115.28,115.76,.385);
parts.push(mould([-14.14,-3.009],SOUTH,1.83,.15,112.79,112.87));
for (const [wall,n] of [[-4.126,SOUTH],[4.495,NORTH]]) {
  for(const x of [-5.54,-1.89]) opening([x,wall],n,1.56,114.95,117.84,118.58,.44);
  opening([-10.14,wall],n,.81,113.53,114.55,115.03,.322);
}
opening([-.082,-5.36],WEST,1.13,113.29,114.86,115.42,.321);
opening([-.039,6.52],WEST,1.01,112.99,114.80,115.23,.322);
const weeWindow=[[-.23,z(113.72)],[.23,z(113.72)],[.23,z(114.24)],[-.23,z(114.24)]];
recess(weeWindow,[-.039,7.42],WEST,.225,113.72);

// Twee lange spitsboogvensters per dwarsbeuk en kepervormige dekstenen.
for(const side of [-1,1]) {
  const y=side===1?9.38:-9.609, n=side===1?NORTH:SOUTH;
  const slim=[3.56,6.95];
  for(const x of slim) {
    opening([x,y],n,1.21,114.80,116.65,117.58,.39,true);
    parts.push(mould([x,y],n,1.25,.126,114.81,114.91));
  }
  const cornerY=side===1?9.34:-9.49;
  for(const [x,cy,dx,dy,w,out] of [[1.94,cornerY,-.69,side*.723,.56,1.277],
    [5.228,y,0,side,.54,1.106],[8.219,cornerY,.69,side*.723,.57,1.343]]) {
    const c=[x,cy], normal=[dx,dy];
    const wide=strip(c,normal,out,w,.29);
    const mid=strip(c,normal,out*.63,w*.95,.28);
    const head=strip(c,normal,.104,w*.90,.25);
    parts.push(prism(wide,BASE,z(114.72)));
    parts.push(loft(wide,114.72,mid,115.37));
    parts.push(prism(mid,z(115.37),z(116.41)));
    parts.push(loft(mid,116.41,head,117.23));
  }
  eye([side===1?1.57:1.936,side===1?6.06:-6.04],WEST,.252,120.22,.19);
}

// Slanke banden onder de goten en drie representatieve oostelijke spitsbogen.
parts.push(roofBand([[-12.31,-4.133],[.02,-4.106]],120.68,.17,120.82));
parts.push(roofBand([[.01,4.489],[-12.31,4.500]],120.58,.17,120.75));
parts.push(roofBand([[1.98,-9.60],[8.29,-9.633]],118.07,.15,118.17));
parts.push(roofBand([[8.29,9.371],[1.63,9.43]],118.05,.15,118.17));
const east=segment(choir[1],choir[2]);
for(const [v,w,h] of [[-1.42,.87,116.92],[-.01,1.04,117.43],[1.39,.86,116.89]]) {
  const c=atFace(east.mid,east.normal,0,v);
  opening(c,east.normal,w,114.80,116.25,h,.374,true);
}
eye(atFace(east.mid,east.normal,0,-.045),east.normal,.242,118.86,.239);
eye([8.95,-.10],EAST,.27,120.75,.259);
opening([12.58,2.93],NORTH,1.17,114.49,116.24,117.08,.334,true);
opening([12.52,-3.29],SOUTH,.96,114.49,116.18,116.97,.342,true);
// Gemetselde opbouwen boven de koorkop en boven de oostkant van de noordarm.
parts.push(prism(rect(14.55,-.66,15.151,.325),z(118.81),z(121.56)));
parts.push(prism(rect(7.84,5.51,8.465,6.30),z(120.17),z(122.24)));

const church=union(parts).subtract(union(cuts)).simplify(.0010);
const components=church.decompose();
if(church.status()!=="NoError" || components.length!==1 || church.genus()!==0) {
  const pieces=components.map(piece=>[piece.volume(),piece.boundingBox()]);
  throw new Error(`Ongesloten kerk ${church.status()}, vormgetal ${church.genus()}, ${JSON.stringify(pieces)}`);
}
components.forEach(piece=>piece.delete());
const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Cunibertuskerk Wahlwiller", origin:ORIGIN, xAxis:AXIS,
    groundOffsetMetres:0,
    groundSamplePoints:[[-16.18,-.78],[-16.01,-3.82],[-16.25,2.52],[-12.68,-4.75],[-9,-5.01],
      [-3.2,-4.8],[-.2,-6.8],[1.99,-10.65],[5.67,-10.89],[9.89,-10.38],[9.56,-8.14],[13.2,-3.0],
      [15.65,-2.17],[15.64,1.75],[15.18,4.0],[10.98,3.8],[8.65,7.85],[8.3,10.64],[4.62,10.75],
      [.56,10.33],[-.91,7.67],[-1.07,5.08],[-6.3,4.6],[-11.6,4.78]],
    replacesBuildings:["NL.IMBAG.Pand.1729100001033522"],
    description:"Romaanse zaalkerk, uitgebouwd tot kruiskerk met vierkante westtoren, gotische dwarsbeukvensters en lager recht gesloten koor.",
    realWorld:{groundNapM:GROUND, naveRidgeNapM:125.53, transeptRidgeNapM:121.49,
      choirRidgeNapM:120.31, towerEaveNapM:128.81, spireTopNapM:TIP},
    sources:[
      "https://www.monumenten.nl/monument/41953",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/wahlwiller/cunibertus",
      "https://www.kerk-wahlwiller.nl/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Cunibertuskerk,_Wahlwiller",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001033522",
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
