// Jongerenkerk, voormalige Minderbroederskerk in Venlo, RM 37166.
// De lokale +X-as wijst van de barokke ingang naar het driezijdige koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "jongerenkerk-venlo";
const ORIGIN = [209638, 375879];
const ANGLE = -35.42 * Math.PI / 180;
const AXIS = [Math.cos(ANGLE), Math.sin(ANGLE)];
const GROUND = 17.9905;
const BASE = -.46;
const WEST = -18.239;
const SOUTH = -8.068;
const NORTH = 3.805;
const RIDGE_Y = -2.135;
const TIP = 50.46;
const z = nap => nap-GROUND;

function belowRoof(outline, planes, floor=BASE) {
  return planes.reduce((solid,[a,b,c]) => {
    const normal = Math.hypot(a,b,1);
    return solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  }, prism(outline,floor,z(55)));
}

// De 3D BAG-hellingen dragen het schip. Drie aanvullende vlakken sluiten
// het koor bij het oosteinde. De voetprint volgt muurvlak, zonder de beren.
const SOUTH_ROOF = [-.013014,1.742638,46.182365];
const NORTH_ROOF = [-.003876,-1.697957,38.943792];
const churchPlan = [[WEST,SOUTH],[16.648,SOUTH],[21.927,-5.098],
  [21.927,.950],[16.735,NORTH],[WEST,NORTH]];
const church = belowRoof(churchPlan,[SOUTH_ROOF,NORTH_ROOF,
  [-1.873857,-.037301,73.488473],[-.852619,1.730351,60.050032],
  [-.910864,-1.609471,53.925892]]);

const walls = [];
const apertures = [];
function planAt(centre, n, width, inside, outside) {
  const [x,y]=centre, [a,b]=n;
  return ccw([[inside,-width/2],[outside,-width/2],[outside,width/2],[inside,width/2]]
    .map(([depth,w]) => [x+a*depth-b*w,y+b*depth+a*w]));
}
function towardsFace(profile, c, normal, outside, depth, taper) {
  const [x,y]=c,[a,b]=normal;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      x+a*outside,y+b*outside,taper*outside,1]);
}
function cut(profile, c, normal, depth, sill, outside=.085) {
  apertures.push(towardsFace(profile,c,normal,outside,depth+outside,1.19)
    .trimByPlane([0,0,1],z(sill)));
}
function arch(width,sill,spring,apex,pointed=true) {
  const w=width/2;
  const section=[[-w,z(sill)],[w,z(sill)]];
  const offset=pointed ? .52 : 0;
  const divisor=Math.sqrt(1-(offset/(1+offset))**2);
  for(let i=0;i<=16;i++) {
    const u=Math.cos(Math.PI*i/16);
    const arc=Math.sqrt(Math.max(0,1-((Math.abs(u)+offset)/(1+offset))**2))/divisor;
    section.push([u*w,z(spring)+(apex-spring)*arc]);
  }
  return section;
}
function rectangularCut(c,n,w,sill,head,depth) {
  cut([[-w/2,z(sill)],[w/2,z(sill)],[w/2,z(head)],[-w/2,z(head)]],c,n,depth,sill);
}
function relief(c,n,w,inset,out,sill,head) {
  return hull([...ring3(planAt(c,n,w,inset,-.024),z(sill-out-.043)),
    ...ring3(planAt(c,n,w,inset,out),z(sill)),
    ...ring3(planAt(c,n,w,inset,out),z(head))]);
}
function buttress(c,n,width,depth,small,shoulder,neck,top) {
  walls.push(prism(planAt(c,n,width,-.13,depth),BASE,z(shoulder+.016)));
  walls.push(hull([...ring3(planAt(c,n,width,-.13,depth),z(shoulder)),
    ...ring3(planAt(c,n,width*.94,-.13,small),z(neck+.018))]));
  walls.push(prism(planAt(c,n,width*.94,-.13,small),z(neck-.02),z(top)));
}
function normalBetween(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
  return [dy/l,-dx/l];
}

// Reeksen steunberen, spitsboogvensters en uitgebouwde biechtstoelnissen.
const southNormal=[0,-1];
const bays=[-15.69,-11.27,-6.84,-2.46,1.92,6.37,10.80,15.10];
const windowSills=[26.05,26.06,23.92,23.91,23.91,23.94,24.49,24.54];
for(const [i,x] of bays.entries()) {
  const w=i<2?2.16:2.33;
  cut(arch(w,windowSills[i],28.80,30.23),[x,SOUTH],southNormal,.415,windowSills[i]);
  const a=i===0?-17.865:(bays[i-1]+x)/2+.23;
  const b=i===7?16.76:(bays[i+1]+x)/2-.23;
  walls.push(belowRoof(rect(a,-8.938,b,SOUTH+.135),[[0,2.035,41.305]]));
}
for(const [i,x] of [-17.79,-13.48,-9.06,-4.65,-.25,4.145,8.585,12.975,16.78].entries()) {
  const w=i===0||i===8?.77:.81;
  buttress([x,SOUTH],southNormal,w,i===8?.72:.895,.38,28.76,29.89,31.75);
}
// Lage ronddeur in de westelijke travee van de zuidgevel.
cut(arch(1.11,18.42,19.91,20.44,false),[-17.01,-8.941],southNormal,.295,18.42);

const pS=[16.648,SOUTH], qS=[21.927,-5.098], pN=[21.927,.950],qN=[16.735,NORTH];
const nS=normalBetween(pS,qS), nN=normalBetween(pN,qN);
const middle=(a,b,t=.5)=>a.map((v,i)=>v+(b[i]-v)*t);
cut(arch(2.27,24.01,28.80,30.37),middle(pS,qS,.47),nS,.43,24.01);
cut(arch(2.20,24.16,28.74,30.37),middle(pN,qN,.52),nN,.405,24.16);
for(const [c,n,depth] of [[qS,[.71,-.704],1.22],[pN,[.73,.683],1.13],[qN,[.18,.984],.81]]) {
  buttress(c,n,.78,depth,.36,28.78,29.96,31.87);
}
// Het oorlogskruis is op de blinde middengevel als vast reliëf bewaard.
walls.push(relief([21.927,-2.29],[1,0],.37,-.10,.19,19.92,23.18));
walls.push(relief([21.927,-2.29],[1,0],1.90,-.10,.19,22.09,22.47));

// In het noorden verbinden het trappenhuis, de sacristie en de kapel
// direct met de kerk. Hun kappen staan elk in de gemeten dakvlakken.
const stairTurret=[[-20.988,.985],[WEST+.14,.985],[WEST+.14,3.737],
  [-17.781,3.737],[-17.781,6.425],[-20.485,6.425],[-20.984,5.547]];
const stairRoof=belowRoof(stairTurret,[[-.017346,-1.426451,34.620987],
  [.038885,1.433768,25.851168]]);
const sacristy=belowRoof(rect(-.135,3.63,8.011,11.205),[
  [1.405744,-.006836,26.684284],[-1.386526,-.000736,37.600001],
  [-.013033,-1.464613,45.567126]]);
for(const [x,y,h,w] of [[-20.988,2.43,21.08,.56],[-20.988,3.54,21.08,.54],
  [-20.988,2.94,24.04,.57],[-20.988,3.34,26.84,.43]]) {
  cut(arch(w,h,h+.69,h+.79,false),[x,y],[-1,0],.27,h);
}
for(const [x,h,w] of [[-19.96,22.25,.51],[-19.96,25.15,.44]]) {
  cut(arch(w,h,h+.78,h+.85,false),[x,6.426],[0,1],.26,h);
}
for(const x of [-14.14,-10.11,-6.07,-2.05]) {
  rectangularCut([x,NORTH],[0,1],.26,25.02,26.43,.17);
}
cut(arch(1.22,18.90,21.18,21.33,false),[-16.65,NORTH],[0,1],.35,18.90);
cut(arch(1.02,19.30,21.39,21.51,false),[14.06,NORTH],[0,1],.34,19.30);
for(const [y,sill,head,w] of [[9.02,19.76,22.74,1.71],[9.46,24.52,25.78,.78],[8.29,24.52,25.78,.78]]) {
  cut(arch(w,sill,head-.17,head,false),[8.011,y],[1,0],.35,sill);
}
rectangularCut([3.47,11.207],[0,1],1.02,20.1,22.89,.30);
rectangularCut([4.94,11.207],[0,1],.74,23.92,25.24,.27);

function circle(centre,radius,sides,phase=0) {
  return Array.from({length:sides},(_,i)=>{
    const a=phase+Math.PI*2*i/sides;
    return [centre[0]+radius*Math.cos(a),centre[1]+radius*Math.sin(a)];
  });
}
const apse=[10.44,5.36];
const chapelWall=prism(circle(apse,2.475,26),BASE,z(23.585));
const chapelRoofBase=hull([...ring3(circle(apse,2.43,26),z(23.27)),
  ...ring3(circle(apse,2.585,26),z(23.49)),
  ...ring3(circle([10.44,5.02],1.992,26),z(24.67)),
  ...ring3(circle([10.45,4.95],1.876,26),z(25.28))]);
const chapelRoofTop=hull([...ring3(circle([10.45,4.95],1.876,26),z(25.24)),
  ...ring3(circle([10.65,4.62],.35,26),z(27.29)),
  ...ring3(circle([10.67,4.61],.27,26),z(27.44))]);
const chapelApertureSill=20.96;
const oval=Array.from({length:28},(_,i)=>{
  const t=Math.PI*2*i/28;
  return [.475*Math.cos(t),z(21.71)+.75*Math.sin(t)];
});
cut(oval,[12.914,5.65],[.986,.167],.40,chapelApertureSill);
for(const a of [.775,1.74]) {
  const n=[Math.cos(a),Math.sin(a)];
  buttress([apse[0]+2.46*n[0],apse[1]+2.46*n[1]],n,.54,.53,.06,21.9,22.62,23.14);
}
// De westgevel heeft een ondiepe hardstenen kroonlijst, twee gotische
// vensters en de dubbele barokingang met nis op een uitkragend bordes.
const facade=[-1,0];
const portCentre=-1.85;
const portalSill=19.48;
const frameDepth=.44;
walls.push(relief([WEST,-2.14],facade,11.835,-.22,.19,32.19,32.55));
walls.push(relief([WEST,portCentre],facade,4.96,-.23,frameDepth,portalSill,23.70));
walls.push(relief([WEST,portCentre],facade,5.25,-.28,.53,23.52,23.92));
for(const y of [portCentre-2.37,portCentre,portCentre+2.37]) {
  walls.push(relief([WEST,y],facade,.45,-.18,.505,19.47,23.39));
}
for(const y of [portCentre-1.22,portCentre+1.22]) {
  cut(arch(1.88,portalSill,21.87,22.87,false),[WEST-frameDepth,y],facade,.53,portalSill);
  cut(arch(1.65,24.94,26.86,28.05),[WEST,y],facade,.40,24.94);
}
const baroqueTop=[[-1.28,z(23.62)],[1.28,z(23.62)],[1.28,z(24.05)],
  [.85,z(24.18)], [.66,z(24.91)],[.66,z(25.46)], [.48,z(25.72)],
  [0,z(26.19)],[-.48,z(25.72)],[-.66,z(25.46)],[-.66,z(24.91)],
  [-.85,z(24.0)],[-1.28,z(24.05)]];
walls.push(towardsFace(baroqueTop,[WEST,portCentre],facade,.47,.70,0));
cut(arch(.90,23.93,24.99,25.39,false),[WEST-.47,portCentre],facade,.244,23.93);
cut(arch(1.48,33.33,35.28,36.16),[WEST,-2.14],facade,.45,33.33);
const windowMullion=relief([WEST+.29,-2.14],facade,.21,-.26,.085,33.39,35.88);

const treadProfiles=[[-20.53,18.66],[-20.08,18.87],[-19.63,19.08],[-19.18,19.29],[-18.72,19.49]];
for(const [x,top] of treadProfiles) {
  const w=4.46-.31*(top-18.66);
  const left=portCentre-w, right=portCentre+w;
  walls.push(prism([[x+.35,left],[WEST+.16,left],[WEST+.16,right],[x+.35,right],
    [x,right-.35],[x,left+.35]],BASE,z(top)));
}

// Drie kleine dakkapellen per flank steken uit de twee lange dakvlakken. Een vlak
// per lessenaarskap en een korte onderkant verbinden het met de hoofdvorm.
const roofValue=([a,b,c],x,y)=>a*x+b*y+c;
for(const [side,positions,faceY,plane] of [
  [-1,[-14.94,-2.44,10.43],-7.52,SOUTH_ROOF],
  [1,[-15.17,-2.36,10.37],3.40,NORTH_ROOF],
]) {
  for(const x of positions) {
    const high=roofValue(plane,x,faceY);
    const lowY=Math.min(faceY,faceY-side*1.22), highY=Math.max(faceY,faceY-side*1.22);
    walls.push(belowRoof(rect(x-.454,lowY,x+.454,highY),[[0,-side*.485,high+1.21+side*.485*faceY]],z(high-.47)));
    cut(arch(.46,high+.11,high+.57,high+.69,false),[x,faceY],[0,side],.21,high+.11);
  }
}

// Een zevende dakkapel staat midden op het oostelijke koorschild.
const choirDormerX=21.345;
const choirDormerY=-2.185;
const choirDormerFloor=33.57;
walls.push(belowRoof(rect(choirDormerX-1.10,choirDormerY-.437,
  choirDormerX,choirDormerY+.437),[[-.47,0,choirDormerFloor+1.25+.47*choirDormerX]],
  z(choirDormerFloor-.52)));
cut(arch(.445,33.78,34.315,34.415,false),[choirDormerX,choirDormerY],
  [1,0],.208,33.78);

// De smalle achtkante dakruiter heeft een aan het dak verankerde voet,
// de open gevels als diepe galmnissen en een ranke leien naald.
const rider=[-9.21,-2.42];
function sectionAt(bottom,top,r0,r1) {
  return hull([...ring3(circle(rider,r0,8,Math.PI/8),z(bottom)),
    ...ring3(circle(rider,r1,8,Math.PI/8),z(top))]);
}
const riderPedestal=prism(circle(rider,1.14,8,Math.PI/8),z(39.35),z(45.29));
const riderSill=sectionAt(42.49,42.80,1.138,1.16);
const riderEave=sectionAt(44.80,45.30,1.07,1.51);
const riderCollar=sectionAt(45.289,45.78,1.498,1.02);
const riderNeedle=sectionAt(45.77,48.875,1.025,.537);
const riderNeedleTip=sectionAt(48.860,TIP,.537,.485);
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const n=[Math.cos(a),Math.sin(a)];
  const centre=rider.map((v,j)=>v+1.054*n[j]);
  cut(arch(.59,42.78,43.89,44.50),centre,n,.310,42.78);
}

const chapelJunction=prism(rect(7.68,3.65,10.38,6.68),BASE,z(23.48));
const main=union([church,chapelJunction,stairRoof,sacristy,chapelWall,chapelRoofBase,chapelRoofTop,
  riderPedestal,riderSill,riderEave,riderCollar,riderNeedle,riderNeedleTip,...walls]);
const landmark=main.subtract(union(apertures)).add(windowMullion).simplify(.00055);
if(landmark.status()!=="NoError" || landmark.decompose().length!==1 || landmark.genus()!==0) {
  const parts=landmark.decompose().map(part=>({volume:part.volume(),bounds:part.boundingBox()}));
  throw new Error(`Ongesloten kerkvolume ${landmark.status()} genus ${landmark.genus()} ${JSON.stringify(parts)}`);
}

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",landmark]],
  catalog:{
    name:"Jongerenkerk Venlo",origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[-21.45,-1],[-20.25,-2.16],[-20.55,-6.8],[-18.6,-9.9],[-14,-9.81],[-8,-9.81],[-2,-9.81],[3.5,-9.81],[9,-9.81],[15,-9.81],[18.75,-8.51],[22.75,-5.95],[23.10,-2.12],[23.22,1.9],[20.65,4.31],[16.02,4.87],[13.2,7.58],[11.17,8.52],[7.63,11.98],[2.12,11.95],[-1.24,5.83],[-6.59,4.61],[-13.06,4.48],[-21.37,7.22]],
    replacesBuildings:["NL.IMBAG.Pand.0983100000005689"],
    description:"Minderbroederskerk uit 1617–1620 met driezijdig koor, dubbele barokke ingang, biechtstoelnissen en smalle dakruiter. Sinds 1965 Jongerenkerk.",
    realWorld:{groundNapM:GROUND,westRidgeNapM:42.65,spireTipNapM:TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37166",
      "https://www.jkvenlo.nl/Minderbroederskerk.html",
      "https://erfgoedvenlo.nl/minderbroederskerk/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/venlo/minderbroederskerk",
      "https://commons.wikimedia.org/wiki/Category:Minderbroederskerk,_Venlo",
      "https://www.4en5mei.nl/oorlogsmonumenten/zoeken/2279/venlo-monument-bij-de-minderbroederskerk",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000005689",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
if(flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=`${SLUG}-1-${largerScale}.stl`;
  const factor=scale/largerScale;
  const body=landmark.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,`NederPrint ${SLUG} 1:${largerScale} mm Z-up`);
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,`${SLUG}.json`);
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[`${SLUG}-1-1000.stl`,filename];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
