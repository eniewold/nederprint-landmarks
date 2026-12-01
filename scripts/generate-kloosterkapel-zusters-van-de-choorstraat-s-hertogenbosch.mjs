// Neogotische kloosterkapel van W.Th. van Aalst (1910–1911), Choorstraat.
// +X volgt de schipnok van westgevel naar het vijfzijdige oostkoor.
import {
  Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG="kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch";
const ORIGIN=[149634,410938];
const YAW=.46*Math.PI/180;
const AXIS=[Math.cos(YAW),Math.sin(YAW)];
const GROUND=6.13745;
const BASE=-.50;
const GROUND_SAMPLES=[[-13.5,-11],[-8,-10.65],[0,-11],[8,-13.7],[13,-13.3],[21.5,0],[8,11.56],[-2,10.38]];
const RIDGE=27.34;
const TIP=38.75;
const z=nap=>nap-GROUND;

const { footprint: footprintPlan, roofs: roofData } = sourcePlans();
const footprint=prism(footprintPlan,BASE,z(42));
const foundation=prism(footprintPlan,BASE,z(11.25));

function cutTop(body,[a,b,c]) {
  const magnitude=Math.hypot(a,b,1);
  return body.trimByPlane([a/magnitude,b/magnitude,-1/magnitude],-z(c)/magnitude);
}

function roof(id, limits) {
  const [plane, outline]=roofData[id];
  const plan=new CrossSection([ccw(outline)]).offset(.045,"Miter").simplify(.004);
  let body=Manifold.extrude(plan,z(41)-BASE).translate([0,0,BASE]).intersect(footprint);
  if (limits) body=body.intersect(prism(limits,BASE,z(42)));
  return cutTop(body,plane);
}

function loftBetween(lowPlan, lo, highPlan, hi) {
  return hull([...ring3(lowPlan,z(lo)),...ring3(highPlan,z(hi))]);
}

const roofVolumes=[
  roof(193),roof(194),roof(195),roof(197),roof(198),roof(199),roof(200),roof(201),
  roof(202),roof(203),roof(204),roof(205),roof(206),roof(207),roof(208),
  roof(209,rect(-20,-9.60,20,11)),roof(210),roof(211),roof(212),
  roof(213,rect(-20,-9.60,20,11)),roof(214),roof(215),roof(216),
];

// Plaatselijke stroken dichten de aansluiting tussen bronvlakken bij de
// hoofdgoot en het koor. De oude kloostermuur blijft op de exacte BAG-grens.
const closures = [
  cutTop(prism(rect(-13.96,-4.76,1.56,3.54),BASE,z(29)),roofData[200][0]).intersect(
    cutTop(prism(rect(-13.96,-4.76,1.56,3.54),BASE,z(29)),roofData[208][0])),
  prism(rect(-14.63,7.20,-13.54,8.05),BASE,z(20.64)).intersect(footprint),
  prism(rect(11.20,8.49,13.43,10.37),BASE,z(22.85)).intersect(footprint),
  prism(rect(3.82,-10.71,5.25,-9.52),BASE,z(20.53)).intersect(footprint),
  prism(rect(7.21,-.68,7.92,-.19),BASE,z(26.75)),
];

function oct(u,v,apothem) {
  return circle([u,v],apothem/Math.cos(Math.PI/8),8,Math.PI/8);
}

function turret(u,v,bodyWidth,bodyTop,spireTop) {
  const wall=oct(u,v,bodyWidth);
  const brim=oct(u,v,bodyWidth+.11);
  return [
    prism(wall,BASE,z(bodyTop-.05)),
    hull([...ring3(wall,z(bodyTop-.32)),...ring3(brim,z(bodyTop)),...ring3(brim,z(bodyTop+.14)),
      ...ring3(oct(u,v,.258),z(spireTop))]),
  ];
}
const towers = [
  ...turret(-14.15,7.89,.84,20.87,25.08),
  ...turret(12.37,9.30,1.135,23.82,30.23),
];
const ruiterU=7.24,ruiterV=-.79;
const ruiterRing=radius=>oct(ruiterU,ruiterV,radius);
const ruiter=[
  hull([...ring3(ruiterRing(1.42),z(24.93)),...ring3(ruiterRing(1.43),z(27.30)),
    ...ring3(ruiterRing(.90),z(28.55))]),
  prism(ruiterRing(.925),z(28.40),z(30.87)),
  hull([...ring3(ruiterRing(.91),z(30.47)),...ring3(ruiterRing(.964),z(30.84)),
    ...ring3(ruiterRing(.964),z(31.02)),...ring3(ruiterRing(.74),z(31.20))]),
  loftBetween(ruiterRing(.717),31.15,ruiterRing(.254),TIP),
];

const southConfessional= cutTop(cutTop(
  prism(rect(6.43,-11.03,10.17,-9.47),BASE,z(14.20)).intersect(footprint),
  [1.01,0,4.90]),[-1.01,0,21.69]);
const northConfessional= cutTop(cutTop(
  prism(rect(5.46,8.37,8.25,9.81),BASE,z(13.54)).intersect(footprint),
  [.92,0,6.17]),[-.92,0,18.79]);

function dormer(u,v,top,bearing) {
  const dir=Math.sign(bearing);
  return hull([
    ...ring3(rect(u-.74,Math.min(v-dir*.62,v+dir*.56),u+.74,Math.max(v-dir*.62,v+dir*.56)),z(top-2.95)),
    ...ring3(rect(u-.74,v-.55,u+.74,v+.52),z(top-.97)),
    ...ring3(rect(u-.30,v-.31,u+.30,v+.43),z(top)),
  ]);
}
const dormers=[
  dormer(-11.72,-3.39,25.96,-1),dormer(-2.87,-3.43,26.01,-1),
  dormer(-11.54,1.90,25.95,1),dormer(-2.85,1.93,26.12,1),
  dormer(15.04,-9.22,15.77,-1),dormer(17.37,8.18,16.88,1),
];

function arch(width,bottom,spring,top) {
  const radius=width/2;
  const points=[[-radius,z(bottom)],[radius,z(bottom)]];
  for(let i=0;i<=12;i++) {
    const t=Math.PI*i/12;
    points.push([radius*Math.cos(t),z(spring+(top-spring)*(1-Math.abs(Math.cos(t)))**.70)]);
  }
  return points;
}
function recess(profile,xy,rotation,depth,minNap,slope=1.70) {
  const extra=.34;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

const parapets=[
  prism([[-13.58,-9.08],[2.99,-8.99],[2.99,-8.59],[-13.58,-8.62]],z(17.72),z(18.34)).intersect(footprint),
  prism([[-12.6,7.08],[2.67,7.14],[2.67,7.64],[-12.6,7.61]],z(17.72),z(18.31)).intersect(footprint),
];
for (const [v,centres,near,far] of [
  [-9.36,[-13.10,-8.59,-4.42,-.19],-8.90,-9.50],
  [7.64,[-8.84,-4.72,-.51],7.28,7.70],
]) {
  const ymin=Math.min(v-.47,near), ymax=Math.max(v+.47,near);
  for (const u of centres) {
    parapets.push(hull([
      ...ring3(rect(u-.34,ymin,u+.34,ymax),z(17.64)),
      ...ring3(rect(u-.35,far-.13,u+.35,far+.13),z(18.31)),
      ...ring3(rect(u-.30,near-.12,u+.30,near+.12),z(18.80)),
    ]).intersect(footprint));
  }
}

const recesses=[];
for(const side of [-1,1]) {
  const rotation=side===1 ? -90 : 90;
  const bays=side===1 ? [[-10.87,7.59],[-7.16,7.49],[-2.64,7.48],[1.41,7.54]] :
    [[-10.87,-8.94],[-6.58,-8.86],[-2.42,-8.92],[1.87,-8.94]];
  for(const [u,wall] of bays) {
    recesses.push(recess(arch(1.74,7.92,10.62,11.83),[u,wall],rotation,.40,7.97));
    for(const delta of [-.50,.50]) {
      recesses.push(recess(arch(.75,13.13,15.17,16.27),[u+delta,wall],rotation,.36,13.18));
    }
    const upperWall=side===1 ? 3.52 : -4.69;
    for(const [delta,w,top] of [[-.59,.33,19.73],[0,.49,20.02],[.59,.33,19.73]]) {
      recesses.push(recess(arch(w,18.35,19.22,top),[u+delta-(side===1&&u>0?.40:0),upperWall],rotation,.39,18.38));
    }
  }
  const front=side===1 ? 9.765 : -9.60;
  const center=7.27;
  recesses.push(recess(arch(4.09,12.25,19.10,22.58),[center,front],rotation,.20,12.29));
  for (const [offset,height] of [[-1.10,19.59],[0,20.36],[1.10,19.59]]) {
    recesses.push(recess(arch(.80,12.40,18.42,height),[center+offset,front],rotation,.52,12.46));
  }
  recesses.push(recess(circle([0,z(21.18)],.52,20),[center,front],rotation,.40,20.71));
  recesses.push(recess(arch(1.16,6.99,10.14,10.98),[center,side===1?9.81:-11.02],rotation,.32,7.06));
  for (const [shift,width,bottom,top] of [[-2.72,.69,21.24,23.35],[-1.4,.75,22.52,25.31],[0,.83,23.32,26.71],[1.4,.75,22.52,25.31],[2.72,.69,21.24,23.35]]) {
    recesses.push(recess(arch(width,bottom,top-.58,top),[center+shift,front],rotation,.38,bottom+.04));
  }
}

// Westelijk orgelvenster en de klimmende boognissen van de topgevel.
recesses.push(recess(arch(4.25,17.00,21.06,22.84),[-13.94,-.57],0,.56,17.02));
for(const [v,top] of [[-3.49,22.11],[-2.18,23.85],[-.74,26.57],[.71,24.21],[2.17,22.48]]) {
  recesses.push(recess(arch(.78,18.20,top-.58,top),[-14.024,v],0,.51,18.26));
}

function faceCut(p0,p1,width,floor,spring,top,depth) {
  const dir=Math.atan2(p1[1]-p0[1],p1[0]-p0[0])*180/Math.PI;
  return recess(arch(width,floor,spring,top),[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],dir+90,depth,floor+.04);
}
recesses.push(
  faceCut([16.42,-4.78],[18.37,-2.82],.95,15.18,19.16,20.70,.45),
  faceCut([18.72,-2.17],[18.23,1.35],1.26,14.95,19.02,20.60,.53),
  faceCut([18.26,1.36],[16.51,3.31],.94,15.22,19.09,20.58,.51),
);

for(const [u,v,width,base,top] of [[-14.15,7.89,.84,16.5,20.04],[12.37,9.30,1.135,18.2,22.7]]) {
  for(const angle of [0,45,90,135,180]) {
    const a=angle*Math.PI/180;
    recesses.push(recess(arch(.39,base,top-.58,top),[u+width*Math.cos(a),v+width*Math.sin(a)],angle+180,.16,base+.04));
  }
}

for(let side=0;side<8;side++) {
  const a=side*Math.PI/4;
  recesses.push(recess(arch(.46,28.77,29.88,30.36),
    [ruiterU+.925*Math.cos(a),ruiterV+.925*Math.sin(a)],180+45*side,.22,28.80));
}

const body=union([foundation,...roofVolumes,...closures,...towers,...ruiter,...dormers,
  northConfessional,southConfessional,...parapets]).subtract(union(recesses)).simplify(.003);
const components=body.decompose();
if(body.status()!=="NoError" || components.length!==1 || body.genus()!==0) {
  throw new Error(JSON.stringify({status:body.status(),genus:body.genus(),
    parts:components.map(part=>[part.volume(),part.boundingBox()])}));
}
components.forEach(component=>component.delete());

const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",body]],
  catalog:{
    name:"Kloosterkapel Zusters van de Choorstraat ('s-Hertogenbosch)",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:GROUND_SAMPLES,
    replacesBuildings:["NL.IMBAG.Pand.0796100000439698"],
    description:"Neogotische kruisbasiliek van W.Th. van Aalst uit 1910–1911 in het binnenhof aan de Choorstraat, met achtzijdige dakruiter, hoge spitsboogvensters, twee traptorentjes en een vijfzijdige koorsluiting.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,estimatedSpireNapM:TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522395",
      "https://www.bossche-encyclopedie.nl/overig/kapellen/kapel%20zusters%20van%20de%20choorstraat.htm",
      "https://congregatiedmj.nl/wp-content/uploads/2015/06/Heeriaan2011-3.pdf#page=8",
      "https://www.bastionoranje.nl/index.php?artikel=445&categorie=390&pagina=nieuws",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0796100000439698",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000439698",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if(requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const stlBody=body.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(stlBody,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-1000.stl",filename];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}

// BAG van Kadaster/PDOK (CC0), 3D BAG (CC BY 4.0) per dakvlak in lokale RD-assen.
function sourcePlans() {
  return {
    footprint: [
      [-18.776,-8.1],[-18.058,-8.146],[-18.015,-8.891],[-14.384,-8.968],[-13.548,-8.951],
      [-13.537,-9.664],[-12.813,-9.652],[-12.824,-8.98],[-9.073,-8.923],[-9.062,-9.679],
      [-8.312,-9.668],[-8.323,-8.941],[-4.974,-8.89],[-4.961,-9.691],[-4.188,-9.68],
      [-4.198,-9.004],[-0.747,-8.951],[-0.737,-9.678],[0.012,-9.667],[0.002,-8.945],
      [3.66,-8.889],[3.663,-9.101],[3.078,-9.11],[3.087,-9.711],[3.767,-9.702],
      [3.783,-10.747],[4.601,-10.731],[4.642,-11.096],[5.177,-11.09],[5.162,-9.726],
      [6.362,-9.735],[6.377,-11.063],[10.023,-11.094],[10.023,-9.744],[11.253,-9.744],
      [11.253,-11.094],[16.953,-11.092],[16.89,-5.65],[16.69,-5.698],[16.397,-4.795],
      [18.414,-2.812],[19.112,-3.119],[19.367,-2.521],[18.67,-2.164],[18.645,0.637],
      [19.348,1.082],[19.154,1.733],[18.35,1.341],[16.567,3.307],[19.717,3.279],
      [19.671,9.533],[13.971,9.534],[13.973,9.834],[13.131,10.642],[12.13,10.601],
      [11.222,9.709],[11.269,9.359],[10.92,9.362],[10.862,8.562],[9.762,8.522],
      [9.723,9.772],[5.617,9.773],[5.617,8.489],[4.415,8.489],[4.415,9.349],
      [3.665,9.349],[3.665,8.429],[3.057,8.429],[3.056,7.52],[-0.095,7.52],
      [-0.094,8.163],[-0.819,8.163],[-0.819,7.481],[-4.269,7.482],[-4.27,8.176],
      [-5.045,8.176],[-5.044,7.494],[-8.394,7.494],[-8.394,8.213],[-9.169,8.213],
      [-9.169,7.581],[-12.464,7.58],[-12.463,9.489],[-14.713,9.489],[-14.713,9.629],
      [-17.173,9.629],
    ],
    roofs: {
      193: [[-1.17445,0.00293,36.31264], [
          [19.721,3.271],[19.681,8.868],[16.873,6.939],[16.364,6.41],[19.051,3.589],[19.05,3.277],
      ]],
      194: [[-1.15208,-0.18858,42.71113], [
          [18.33,-2.258],[18.673,-1.99],[18.657,-0.133],[16.338,-0.374],
      ]],
      195: [[-0.01385,1.10643,10.24134], [
          [17.252,3.418],[17.139,3.295],[19.05,3.277],[19.051,3.589],[16.364,6.41],[14.399,4.185],[15.559,3.872],
      ]],
      197: [[0.00085,-1.24697,26.4377], [
          [13.485,4.43],[13.293,4.482],[11.763,3.431],[11.707,3.958],[9.166,1.325],[7.728,-0.656],[13.421,-0.697],[13.45,-0.677],[13.964,-0.334],[13.761,-0.23],[15.329,2.967],[15.559,3.872],[14.399,4.185],[14.326,4.101],[13.296,3.632],
      ]],
      198: [[-1.33273,0.03973,36.95689], [
          [7.517,-0.945],[7.519,-0.943],[7.728,-0.656],[9.166,1.325],[11.707,3.958],[11.225,8.489],[11.133,9.353],[10.925,9.355],[10.866,8.554],[9.767,8.514],[9.728,9.764],[7.351,9.766],[7.319,0.983],[6.723,0.035],[6.665,-0.055],[6.892,-0.292],[7.298,-0.715],
      ]],
      199: [[-0.83473,-0.83741,38.03067], [
          [18.657,-0.133],[18.65,0.631],[19.353,1.075],[19.159,1.726],[18.355,1.334],[16.572,3.299],[17.139,3.295],[17.252,3.418],[15.559,3.872],[15.329,2.967],[13.761,-0.23],[13.964,-0.334],[14.434,-0.573],[16.338,-0.374],
      ]],
      200: [[-0.00292,1.26685,28.15009], [
          [-0.663,-5.163],[-0.885,-4.795],[2.89,-4.815],[3.37,-4.818],[7.298,-0.715],[6.892,-0.292],[6.665,-0.055],[6.279,-0.668],[-13.956,-0.665],[-14.185,-4.571],[-14.189,-4.831],[-5.045,-4.772],[-1.218,-4.793],
      ]],
      201: [[-0.749,0.94739,38.00927], [
          [15.383,-5.608],[15.96,-4.834],[16.401,-4.802],[17.932,-3.298],[17.946,-2.943],[18.31,-2.75],[18.235,-2.331],[18.33,-2.258],[16.338,-0.374],[14.434,-0.573],[13.964,-0.334],[13.45,-0.677],[13.421,-0.697],[15.063,-4.809],
      ]],
      202: [[0.01517,1.25251,27.96549], [
          [12.274,-5.287],[13.99,-5.647],[15.063,-4.809],[13.421,-0.697],[7.728,-0.656],[7.519,-0.943],[7.517,-0.945],[11.519,-5.129],
      ]],
      203: [[0.00653,0.00202,16.03171], [
          [-14.102,-7.096],[-14.254,-5.752],[-14.189,-4.831],[-14.185,-4.571],[-13.956,-0.665],[-13.713,3.47],[-14.448,3.471],[-14.569,7.188],[-14.588,7.749],[-14.173,8.101],[-14.614,8.553],[-14.645,9.482],[-14.709,9.482],[-14.708,9.622],[-17.169,9.622],[-18.77,-8.106],[-18.053,-8.154],[-18.01,-8.898],[-14.38,-8.975],[-14.041,-8.968],
      ]],
      204: [[1.24166,-0.00059,-3.20526], [
          [13.485,4.43],[13.296,3.632],[14.326,4.101],[14.399,4.185],[16.364,6.41],[16.275,6.509],[13.817,9.095],[13.815,8.536],[13.81,5.794],
      ]],
      205: [[0.00256,0.00166,13.89426], [
          [13.293,4.482],[13.485,4.43],[13.81,5.794],[13.815,8.536],[11.225,8.489],[11.707,3.958],[11.763,3.431],
      ]],
      206: [[0.00253,0.00796,17.88869], [
          [0.006,-8.953],[3.25,-8.902],[3.186,-6.046],[2.89,-4.815],[-0.885,-4.795],[-0.663,-5.163],[-1.218,-4.793],[-5.045,-4.772],[-14.189,-4.831],[-14.254,-5.752],[-14.102,-7.096],[-14.041,-8.968],[-13.544,-8.957],[-13.533,-9.67],[-12.809,-9.659],[-12.818,-8.987],[-9.068,-8.93],[-9.057,-9.686],[-8.307,-9.674],[-8.318,-8.949],[-4.968,-8.897],[-4.957,-9.698],[-4.184,-9.686],[-4.193,-9.011],[-0.742,-8.959],[-0.732,-9.685],[0.018,-9.675],
      ]],
      207: [[1.35692,0.03008,17.27904], [
          [3.394,7.882],[2.147,4.885],[6.723,0.035],[7.319,0.983],[7.351,9.766],[5.622,9.766],[5.623,8.481],[4.42,8.481],[4.421,9.342],[3.67,9.341],[3.669,8.421],[3.381,8.421],
      ]],
      208: [[-0.00336,-1.25335,26.46917], [
          [-13.709,3.543],[-13.713,3.47],[-13.956,-0.665],[6.279,-0.668],[6.665,-0.055],[6.723,0.035],[2.147,4.885],[1.557,3.47],
      ]],
      209: [[1.35961,-0.03782,17.2728], [
          [7.28,-1.272],[7.517,-0.945],[7.298,-0.715],[3.37,-4.818],[2.89,-4.815],[3.186,-6.046],[3.25,-8.902],[3.664,-8.895],[3.668,-9.107],[3.082,-9.117],[3.092,-9.718],[3.772,-9.742],[7.106,-9.641],[7.258,-9.636],
      ]],
      210: [[-0.00405,-0.87466,9.88533], [
          [12.274,-5.287],[12.05,-6.913],[13.479,-7.693],[13.636,-7.897],[13.657,-7.879],[13.675,-7.863],[13.752,-7.792],[15.383,-5.608],[15.063,-4.809],[13.99,-5.647],
      ]],
      211: [[-1.17255,-0.00291,32.74819], [
          [13.675,-7.863],[16.047,-10.885],[16.127,-10.881],[16.122,-9.617],[16.165,-6.103],[16.902,-6.257],[16.895,-5.657],[16.694,-5.705],[16.401,-4.802],[15.96,-4.834],[15.383,-5.608],[13.752,-7.792],
      ]],
      212: [[1.13637,0.00421,1.27475], [
          [11.936,-7.749],[11.56,-8.388],[11.725,-9.312],[12.659,-9.066],[13.531,-7.992],[13.636,-7.897],[13.479,-7.693],[12.05,-6.913],
      ]],
      213: [[-1.32644,-0.0308,36.83696], [
          [10.027,-9.751],[11.258,-9.75],[11.258,-10.792],[11.568,-10.41],[11.725,-9.312],[11.56,-8.388],[11.936,-7.749],[12.05,-6.913],[12.274,-5.287],[11.519,-5.129],[7.517,-0.945],[7.28,-1.272],[7.258,-9.636],[7.106,-9.641],[7.089,-11.076],[10.028,-11.102],
      ]],
      214: [[-0.00591,-1.1099,24.31852], [
          [13.818,9.981],[13.817,9.336],[13.583,9.34],[13.817,9.095],[16.275,6.509],[16.364,6.41],[16.873,6.939],[19.681,8.868],[19.676,9.526],[13.976,9.526],[13.979,9.827],
      ]],
      215: [[0.00587,0.922,23.90615], [
          [16.047,-10.885],[13.675,-7.863],[13.657,-7.879],[13.636,-7.897],[13.531,-7.992],[12.659,-9.066],[11.725,-9.312],[11.568,-10.41],[11.258,-10.792],[11.259,-11.1],[16.215,-11.1],[16.127,-10.987],[16.127,-10.881],
      ]],
      216: [[-0.00003,-0.00526,17.8286], [
          [-13.713,3.47],[-13.709,3.543],[1.557,3.47],[2.147,4.885],[3.394,7.882],[3.381,8.421],[3.061,8.422],[3.061,7.513],[-0.09,7.513],[-0.089,8.156],[-0.814,8.155],[-0.815,7.474],[-4.264,7.474],[-4.264,8.169],[-5.04,8.168],[-5.039,7.487],[-8.389,7.486],[-8.389,8.205],[-9.165,8.205],[-9.165,7.573],[-12.459,7.574],[-12.459,9.482],[-14.645,9.482],[-14.614,8.553],[-14.173,8.101],[-13.483,7.396],[-13.495,7.186],[-14.569,7.188],[-14.448,3.471],
      ]],
    },
  };
}
