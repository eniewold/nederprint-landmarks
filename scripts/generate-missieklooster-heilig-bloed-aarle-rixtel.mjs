// Missieklooster Heilig Bloed aan de Kloosterdreef in Aarle-Rixtel.
// De lokale X-as loopt van de achterbouw naar de veelhoekige kapelapsis.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "missieklooster-heilig-bloed-aarle-rixtel";
const ORIGIN = [174248, 393125];
const AXIS = -9.47 * Math.PI / 180;
const GROUND = 14.38;
const BASE = -.67;
const SPIRE_TIP = 47.09;
const z = nap => nap - GROUND;

// BAG-grondslag (Kadaster, CC BY 4.0) en dakvlakmetingen uit 3D BAG en AHN5.
const FOOTPRINT = [
  [-16.822,-38.209],[-16.826,-8.762],[5.135,-8.758],[5.135,-14.686],[7.665,-14.686],[7.668,-37.964],
  [17.667,-37.963],[17.664,-12.175],[27.29,-12.173],[27.268,-9.162],
  [29.402,-8.336],[29.84,-8.831],[30.226,-8.533],[29.833,-8.001],
  [31.21,-6.047],[32.014,-6.248],[32.274,-5.677],[31.526,-5.326],
  [31.397,-3.157],[32.127,-2.853],[32.015,-2.182],[31.279,-2.508],
  [29.868,-.553],[30.284,.053],[29.733,.377],[29.155,-.287],
  [27.142,.351],[27.134,12.069],[29.59,12.174],[29.568,16.135],[27.166,16.19],
  [27.224,41.981],[14.813,42.111],[14.815,31.527],[14.386,31.486],[14.203,17.627],
  [11.169,17.506],[11.207,12.342],[14.3,12.349],[14.319,4.018],
  [-5.192,3.973],[-5.201,7.346],[-9.186,7.338],[-9.179,4.009],[-16.042,3.993],
  [-16.068,15.359],[-21.064,15.346],[-21.065,15.741],[-26.603,15.727],[-26.603,15.379],
  [-28.829,15.373],[-28.809,6.494],[-26.662,6.498],[-26.629,-8.327],
  [-27.761,-8.329],[-27.689,-38.251],[-24.156,-38.325],[-23.08,-39.661],
  [-20.661,-39.491],[-19.655,-38.169],
];
const CHAPEL_ROOF = [[0,1.13523,40.595],[0,-1.14673,30.523]];
const OLD_ROOF = [[0,.84872,35.765],[0,-.851,31.615]];
const GABLE_ROAD = [[.852,0,16.05],[-.84016,0,51.25]];
const GABLE_NORTH = [[.818,0,13.43],[-.834,0,47.91]];
const GABLE_WEST = [[.99452,0,55.815],[-.99759,0,12.05]];
const APSE = [[26.92,-9.22],[29.68,-8.14],[31.54,-5.53],[31.42,-3.08],[29.50,-.40],[26.91,.46]];
const TURRET = [7.82,-4.31];

function maxRoof(geometry, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },geometry);
}
function roof(plan, planes, floor=BASE) {
  return maxRoof(prism(plan,floor,z(40)),planes);
}
function loft(first, z0, last, z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}
const box = (u,v,du,dv=du) => rect(u-du,v-dv,u+du,v+dv);

function faceAt(first,last,t=.5) {
  const dx=last[0]-first[0],dy=last[1]-first[1];
  return {x:first[0]+t*dx,y:first[1]+t*dy,angle:Math.atan2(dy,dx)*180/Math.PI+90};
}
function onFace(geometry,face) {
  return geometry.rotate([0,0,face.angle]).translate([face.x,face.y,0]);
}
function archedOutline(width,floor,spring,peak,pointed) {
  const half=width/2;
  const outline=[[-half,z(floor)],[half,z(floor)]];
  for(let i=0;i<=12;i++) {
    const a=i*Math.PI/12;
    const rise=pointed?(1-Math.abs(Math.cos(a)))**.70:Math.sin(a);
    outline.push([half*Math.cos(a),z(spring+(peak-spring)*rise)]);
  }
  return outline;
}
function arch(face,width,floor,spring,peak,depth=.24,pointed=false) {
  const over=.27,incline=1.30;
  return onFace(Manifold.extrude(new CrossSection([ccw(archedOutline(width,floor-.02,spring,peak,pointed))]),depth+over)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-over,0,incline*over,1])
    .trimByPlane([0,0,1],z(floor)),face);
}
function edgeBand(first,last,high,projection=.105,inside=.34) {
  const dx=last[0]-first[0],dy=last[1]-first[1],length=Math.hypot(dx,dy);
  const inward=[-dy/length,dx/length];
  function edge(offset) {
    return [first,last].map(([u,v])=>[u+inward[0]*offset,v+inward[1]*offset]);
  }
  const heel=edge(.25),inner=edge(inside),lip=edge(-projection);
  return loft([...heel,...inner.reverse()],high-(projection+.25)*1.48,[...lip,...edge(inside).reverse()],high);
}

const parts=[
  prism(FOOTPRINT,BASE,z(18.85)),
  roof(rect(-17.085,-8.762,8.35,4.02),OLD_ROOF),
  roof(rect(-26.66,.85,-17.07,4.03),[[.01094,-.85339,31.85514],[.841,0,50.66]]),
  roof(rect(6.99,-9.65,27.56,.63),CHAPEL_ROOF),
  roof(rect(8.06,.31,14.34,4.019),[[-.01163,-.24885,29.61996]]),
  roof(APSE,[...CHAPEL_ROOF,[-1.035,.029,63.17],[-1.033,.640,65.94],[-1.014,-.550,60.08]]),
  roof([[17.21,-12.18],[27.29,-12.173],[27.285,-8.77],[17.31,-8.79]],[[.008,.3743,28.87]]),
  roof(rect(14.25,-2.38,27.21,31.62),GABLE_ROAD),
  roof([[14.805,31.55],[27.20,31.55],[27.224,41.981],[14.813,42.111]],GABLE_NORTH),
  // Lange opbouwen boven de straatvleugel en oudere voor- en achterportalen.
  roof([[14.30,-.91],[18.80,-1.32],[18.71,26.29],[14.32,26.55]],[[.014,0,31.75]]),
  roof([[22.82,-1.52],[27.22,-1.52],[27.19,26.81],[22.81,26.50]],[[-.014,0,32.31]]),
  roof([[11.169,17.506],[11.207,12.342],[14.78,12.34],[14.75,17.65]],
    [[-.00275,.99388,16.15595],[-.00316,-.98473,45.62881]]),
  roof([[26.96,12.068],[29.59,12.174],[29.568,16.135],[26.93,16.20]],
    [[.02063,-1.26477,39.72338],[-.06506,1.28251,6.15989]]),
  roof(rect(-27.70,-38.25,-16.822,-8.43),[...GABLE_WEST,[0,12.0,460.81]]),
  roof([[ -27.69,-38.25],[-24.156,-38.325],[-23.08,-39.661],[-20.661,-39.491],
    [-19.655,-38.169],[-16.822,-38.209],[-16.822,-35.55],[-27.69,-35.55]],[[0,0,27.39]]),
  roof(rect(-26.66,-8.62,-16.08,4.03),[[-.018,-.003,30.48],[.841,0,50.66]]),
  roof([[-28.829,6.494],[-26.66,6.494],[-26.66,3.79],[-16.03,3.79],[-16.068,15.359],
    [-21.064,15.346],[-21.065,15.741],[-26.603,15.727],[-26.603,15.379],[-28.829,15.373]],[[0,0,19.53]]),
  // De zuidelijke vleugel aan de kapel heeft een afgeplatte hoge kap met schilden aan het uiteinde.
  roof(rect(7.664,-37.964,17.668,-9.05),[[2.038,0,9.394],[-2.0385,0,61.37],[0,2.02588,101.873],[0,0,30.83]]),
  roof(rect(7.668,-35.051,10.58,-30.68),[[0,0,30.83]]),
  roof(rect(5.135,-14.685,8.58,-8.729),[[2.122,0,16.78],[0,2.10,59.38],[0,0,30.81]]),
  // Vlaamse gevel en de steile dwarskap bij het binnenhof.
  roof(rect(-9.188,3.36,-5.188,7.345),[[.9931,0,37.39],[-.9862,0,23.20]]),
  roof(rect(-8.20,-1.75,-5.46,4.03),[[.9215,0,39.85],[-.828,0,28.37]]),
  roof(rect(14.29,5.63,17.85,8.18),[[0,0,33.41],[-.115,0,35.28]]),
];
const cuts=[];
const ornaments=[];

function row(first,last,count,levels,width,depth=.22) {
  for(let n=0;n<count;n++) {
    const face=faceAt(first,last,(n+.5)/count);
    for(const [floor,spring,peak] of levels) cuts.push(arch(face,width,floor,spring,peak,depth));
  }
}
function pilaster(face,width,head,depth=.34,bodyFrom=BASE) {
  const root=rect(-depth,-width/2,.27,width/2);
  parts.push(hull([...ring3(root,bodyFrom),...ring3(root,z(head-.60)),...ring3(rect(.03,-width/2,.27,width/2),z(head))])
    .rotate([0,0,face.angle]).translate([face.x,face.y,0]));
}
const LONG_ROWS=[[16.83,18.79,19.06],[20.84,22.74,23.00],[24.63,26.68,26.96]];
const QUAD_ROWS=[[16.85,18.68,18.96],[20.14,22.05,22.35],[23.58,25.39,25.68],[27.05,28.85,29.10]];
const ROAD_ROWS=[[16.97,18.88,19.16],[20.91,22.95,23.23],[24.82,26.77,27.03],[29.02,31.15,31.41]];
row([27.134,.90],[27.134,11.50],5,ROAD_ROWS.slice(0,3),1.30);
row([27.17,16.67],[27.191,26.36],5,ROAD_ROWS.slice(0,3),1.29);
row([27.135,.91],[27.190,26.36],12,ROAD_ROWS.slice(3),1.36);
row([27.20,27.12],[27.221,30.91],2,ROAD_ROWS.slice(0,3),1.23);
row([27.225,31.92],[27.225,41.62],5,LONG_ROWS.slice(0,2),1.24);
row([26.93,41.984],[14.818,42.103],5,LONG_ROWS.slice(0,2),1.23);
row([14.815,41.85],[14.815,31.72],5,LONG_ROWS.slice(0,2),1.24);
row([14.39,30.90],[14.275,18.05],6,ROAD_ROWS,1.20);
row([14.30,11.90],[14.319,4.70],4,ROAD_ROWS,1.23);
row([-16.826,-8.762],[5.135,-8.758],10,LONG_ROWS,1.32);
row([-16.824,-36.57],[-16.824,-9.20],11,LONG_ROWS,1.36);
row([-27.73,-8.84],[-27.69,-37.47],11,LONG_ROWS,1.32);
row([-26.65,3.66],[-26.63,-8.23],5,LONG_ROWS,1.20);
row([-9.56,4.006],[-16.00,3.995],3,LONG_ROWS,1.19);
row([13.88,4.015],[-4.72,3.995],8,LONG_ROWS,1.25);
row([7.665,-14.96],[7.668,-37.47],9,QUAD_ROWS.slice(0,3),1.28);
row([17.666,-37.49],[17.664,-12.62],11,QUAD_ROWS.slice(0,3),1.29);
row([18.18,-12.173],[24,-12.172],3,LONG_ROWS.slice(0,2),1.28);
row([7.95,-37.964],[17.28,-37.963],4,QUAD_ROWS.slice(0,2),1.15);
row([-19.55,-38.18],[-16.99,-38.21],2,LONG_ROWS.slice(0,2),.99);
row([-27.52,-38.25],[-24.24,-38.28],2,LONG_ROWS.slice(0,2),.99);
row([-22.98,-39.655],[-20.75,-39.486],2,LONG_ROWS.slice(0,3),.94);
row([-28.82,15.36],[-28.82,6.65],4,[[15.41,17.51,17.83]],1.08);

const eaves=[
  [[27.14,.6],[27.135,11.85],28.33],[[27.17,16.38],[27.193,27.02],28.34],
  [[14.34,26.20],[14.3,17.78],28.41],[[14.3,12.03],[14.32,4.37],28.41],
  [[-16.76,-8.762],[5.09,-8.758],28.30], [[-16.824,-35.52],[-16.825,-8.99],28.44],
  [[-27.76,-8.50],[-27.69,-35.52],28.34],[[17.92,-12.18],[27.19,-12.17],24.19],
  [[7.665,-14.74],[7.668,-37.58],24.90],[[17.668,-37.61],[17.664,-12.30],24.83],
];
for(const [a,b,high] of eaves) {
  ornaments.push(edgeBand(a,b,high,.145));
  ornaments.push(edgeBand(a,b,20.05,.11));
}

// Steunberen en hoge vensters aan de verhoogde kapel.
const apseFaces = APSE.slice(1).map((v,index)=>[APSE[index],v]);
for(let i=0;i<apseFaces.length;i++) {
  const [a,b]=apseFaces[i],face=faceAt(a,b);
  if(i===2) {
    cuts.push(arch(face,1.37,21.21,24.01,25.31,.30,true));
    const figure=rect(-.08,-.24,.44,.24);
    ornaments.push(onFace(hull([...ring3(rect(.29,-.21,.46,.21),z(20.96)),...ring3(figure,z(21.42)),...ring3(figure,z(22.38))]),face));
  } else {
    cuts.push(arch(face,1.20,19.65,25.72,27.28,.31,true));
  }
  row(a,b,i===4?1:2,[[16.31,18.05,18.30]],.83,.17);
  ornaments.push(edgeBand(a,b,28.95,.16),edgeBand(a,b,19.36,.096));
}
for(let i=10;i<24;i++) {
  if(![10,14,18,22].includes(i)) continue;
  const first=FOOTPRINT[i], second=FOOTPRINT[i+3];
  pilaster(faceAt(first,second),.78,27.42,.66);
}
for (const x of [18.6,22.55,26.21]) {
  const face=faceAt([x-.25,-9.65],[x+.25,-9.65]);
  cuts.push(arch(face,1.31,24.7,27.20,28.48,.28,true));
  pilaster(faceAt([x+.95,-9.65],[x+1.35,-9.65]),.78,28.92,.34);
}

// De hoofdtoegang heeft een gemetselde frontonkap, verdiept portaal en brede stoep.
const ENTRANCE=faceAt([29.59,12.174],[29.568,16.135]);
cuts.push(arch(ENTRANCE,2.20,16.28,19.32,20.15,.42,true));
cuts.push(arch(ENTRANCE,.93,20.49,21.18,21.66,.25,true));
for(let i=0;i<5;i++){
  const depth=1.76-i*.29;
  ornaments.push(onFace(prism(rect(-depth,-1.12,.10,1.12),BASE,z(14.79+i*.30)),ENTRANCE));
}
const flemish=faceAt([-5.201,7.346],[-9.186,7.338]);
for(const [offset,width] of [[-.94,.54],[0,.84],[.94,.54]]) {
  const face={...flemish,x:flemish.x+offset};
  cuts.push(arch(face,width,25.10,27.12,offset===0?28.0:27.55,.26,true));
}
for (const u of [-15.96,-13.85,-11.71,-9.42,-4.76,-2.395,-.07,2.255,4.58,6.905,9.23,11.555]) {
  const face=faceAt([u+.1,4.005],[u-.1,4.005]);
  pilaster(face,.42,27.73,.14);
}


// Dakkapellen, steekschakering en gemeten schoorstenen boven de leien kappen.
function chapelDormer(u,side,dormerFront,eave,peak,width=1.65) {
  const inner=dormerFront-side*1.72;
  const plan=box(u,(dormerFront+inner)/2,width/2,Math.abs(dormerFront-inner)/2);
  const a=(peak-eave)/(width/2);
  parts.push(roof(plan,[[a,0,peak-a*u],[-a,0,peak+a*u]],z(eave-1.42)));
  const face=side<0 ? faceAt([u-.2,dormerFront],[u+.2,dormerFront])
    : faceAt([u+.2,dormerFront],[u-.2,dormerFront]);
  cuts.push(arch(face,.81,eave-.32,eave+.45,eave+.61,.19));
}
for (const x of [11.45,17.50,23.52]) {
  chapelDormer(x,-1,-7.72,31.70,33.13);
}
for (const x of [10.33,26.01]) {
  chapelDormer(x,1,-1.34,32.43,33.57);
}
chapelDormer(28.67,-1,-7.67,31.24,32.43,1.51);
chapelDormer(28.47,1,-.97,31.86,33.03,1.42);

function crossDormer(v,side,front,eave,peak,width=1.55) {
  const inner=front-side*1.76;
  const xCentre=(front+inner)/2;
  const plan=box(xCentre,v,Math.abs(front-inner)/2,width/2);
  const a=(peak-eave)/(width/2);
  parts.push(roof(plan,[[0,a,peak-a*v],[0,-a,peak+a*v]],z(eave-1.42)));
  const face=side>0 ? faceAt([front,v-.2],[front,v+.2])
    : faceAt([front,v+.2],[front,v-.2]);
  cuts.push(arch(face,.81,eave-.33,eave+.42,eave+.56,.17));
}
for(const v of [-10.80,-14.53,-18.04,-21.55,-25.03,-28.62,-32.20]) {
  crossDormer(v,1,16.56,28.17,29.42);
}
for(const v of [33.70,37.05,40.31]) {
  crossDormer(v,1,25.89,26.90,28.13);
  crossDormer(v,-1,16.02,27.04,28.22);
}
crossDormer(-4.37,1,29.55,32.10,33.38,1.48);

for (const [u,v,du,dv,base,top] of [
  [-8.71,.89,.54,.79,29.24,32.40], [-27.09,-9.71,.57,.53,28.30,30.05],
  [16.12,6.96,.68,.44,32.05,33.58], [14.54,-12.05,.64,.40,29.52,32.76],
  [20.77,27.74,.44,.72,32.45,34.49], [21.54,10.06,.40,.48,32.25,34.10],
]) {
  parts.push(loft(box(u,v,du,dv),base,box(u,v,du+.04,dv+.04),top));
}

const towerRing=(radius)=>Array.from({length:8},(_,i)=>{
  const t=(i+.5)*Math.PI/4;
  return [TURRET[0]+radius*Math.cos(t),TURRET[1]+radius*Math.sin(t)];
});
parts.push(
  prism(box(...TURRET,1.02),BASE,z(36.76)),
  loft(box(...TURRET,1.02),36.52,towerRing(1.09),38.37),
  prism(towerRing(1.09),z(38.26),z(40.03)),
  hull([...ring3(towerRing(1.06),z(39.69)),...ring3(towerRing(1.24),z(40.02)),
    ...ring3(towerRing(.88),z(41.38))]),
  hull([...ring3(towerRing(.91),z(41.22)),...ring3(towerRing(.285),z(46.80))]),
  loft(towerRing(.253),46.67,towerRing(.262),SPIRE_TIP),
);
const bellRing=towerRing(1.09);
for (let i=0;i<bellRing.length;i++) {
  const face=faceAt(bellRing[i],bellRing[(i+1)%bellRing.length]);
  cuts.push(arch(face,.54,38.50,39.56,39.73,.19));
}

const body=union([union(parts).subtract(union(cuts)),...ornaments]).simplify(.0012);
const pieces=body.decompose();
if(body.status()!=="NoError" || pieces.length!==1 || body.genus()!==0) {
  console.log(body.status(),JSON.stringify(pieces.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De kloostervleugels moeten met de kapel één gesloten volume vormen.");
}
pieces.forEach(piece=>piece.delete());
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:klooster",body]],
  catalog:{
    name:"Missieklooster Heilig Bloed", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[-29,-33],[-16,-34],[-12,-11],[-1,-10],[3,-12],[4,-23],[5,-38],[13,-41],[19,-37],
      [19,-17],[29,-13],[34,-5],[30,4],[33,17],[29,40],[19,44],[12,33],[12,22],[10,14],[8,6],[1,8],
      [-12,8],[-17,18],[-23,18],[-32,14],[-30,-1]],
    replacesBuildings:["NL.IMBAG.Pand.1659100000001408"],
    description:"Neogotisch missieklooster in Aarle-Rixtel met verbonden kloostervleugels, verhoogde kapel, vijfzijdige apsis en slanke dakruiter.",
    realWorld:{groundNapM:GROUND,spireTipNapM:SPIRE_TIP,chapelRidgeNapM:35.58,roadWingRidgeNapM:33.69},
    sources:[
      "https://www.laarbeek.nl/file/welstandsnota-2012-deelgebieden-0#page=124",
      "https://bhic.nl/ontdekken/verhalen/het-missieklooster-h-bloed-in-aarle-rixtel",
      "https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0007.php",
      "https://commons.wikimedia.org/wiki/Category:Missieklooster_Heilig_Bloed",
      "https://www.visitbrabant.com/nl/routeoverzicht/1572565604/wandeletappe-9-aarle-rixtel-eindhoven-brabants-kloosterpad",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1659100000001408",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1659100000001408",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(body.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
