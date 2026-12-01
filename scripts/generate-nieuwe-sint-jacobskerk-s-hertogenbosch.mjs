// Nieuwe Sint-Jacobskerk, rijksmonument 21616, sinds 2007 Jheronimus Bosch Art Center.
// BAG-grondplan CC BY 4.0, dakvlakken 3D BAG en AHN DSM. Hoogtes in meter NAP.
// +X volgt de schipnok van het plein naar de koorapsis; +Y wijst naar RD-oostnoordoost.
import { Manifold, CrossSection, ccw, circle, dome, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "nieuwe-sint-jacobskerk-s-hertogenbosch";
const ORIGIN = [149821, 411013];
const ANGLE = -80.141 * Math.PI / 180;
const AXIS = [Math.cos(ANGLE), Math.sin(ANGLE)];
const GROUND = 5.89, BASE = -.58;
const TOWER_TOP = 56.28, DOME_TOP = 45.12;
const Z = height => height - GROUND;
const FRONT = [-1,0], REAR = [1,0], WEST = [0,-1], EAST = [0,1];
const parts = [], cuts = [];

function roofed(plan, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-Z(c)/n);
  }, prism(plan,BASE,Z(59)));
}
function loft(lower, z0, upper, z1) {
  return hull([...ring3(lower,Z(z0)),...ring3(upper,Z(z1))]);
}
function block(plan, top) {
  return prism(plan,BASE,Z(top));
}
function along([x,y],[a,b],offset,lateral) {
  return [x+a*offset-b*lateral,y+b*offset+a*lateral];
}
function strip(c,n,depth,width,inset=.18) {
  return ccw([[-inset,-width/2],[depth,-width/2],[depth,width/2],[-inset,width/2]]
    .map(([d,u])=>along(c,n,d,u)));
}
function arch(w,sill,spring,head,pointed=false) {
  const half=w/2, profile=[[-half,Z(sill)],[half,Z(sill)]];
  for(let i=0;i<=16;i++) {
    const t=i*Math.PI/16;
    const rise=pointed?(1-Math.abs(Math.cos(t)))**.57:Math.sin(t);
    profile.push([half*Math.cos(t),Z(spring+(head-spring)*rise)]);
  }
  return profile;
}
function shapedRecess(profile,c,n,depth,sill,taper=1.41,margin=.93) {
  const [a,b]=n;
  cuts.push(Manifold.extrude(new CrossSection([ccw(profile)]),depth+margin)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      c[0]+a*margin,c[1]+b*margin,taper*margin,1])
    .trimByPlane([0,0,1],Z(sill)));
}
function opening(c,n,w,sill,spring,head,depth=.40,pointed=false,margin=.93) {
  shapedRecess(arch(w,sill,spring,head,pointed),c,n,depth,sill,1.41,margin);
}
function eye(c,n,r,h,depth) {
  const profile=circle([0,Z(h)],r,28);
  shapedRecess(profile,c,n,depth,h-r);
}
function band(c,n,width,out,bottom,top) {
  const root=strip(c,n,-.432,width,.81);
  const lip=strip(c,n,out,width,.21);
  parts.push(hull([...ring3(root,Z(bottom-out-.62)),...ring3(lip,Z(bottom)),...ring3(lip,Z(top))]));
}
function faceRelief(profile,c,n,reach) {
  const [a,b]=n, rise=1.41;
  return Manifold.extrude(profile,reach).transform([
    -b,a,0,0, 0,0,1,0, a,b,rise,0, c[0],c[1],-rise*reach,1,
  ]);
}
function ringProfile(radius,inside,height) {
  return new CrossSection([ccw(circle([0,Z(height)],radius,36))])
    .subtract(new CrossSection([ccw(circle([0,Z(height)],inside,36))]));
}

function radialOpenings(c,r,angles,w,z0,spring,z1,depth) {
  for(const angle of angles) {
    const n=[Math.cos(angle),Math.sin(angle)];
    opening([c[0]+r*n[0],c[1]+r*n[1]],n,w,z0,spring,z1,depth,false,.24);
  }
}
function arc(start,stop,count) {
  return Array.from({length:count},(_,i)=>(start+(stop-start)*i/(count-1))*Math.PI/180);
}

// Schip en recht koor. Het koordak ligt bijna even hoog maar heeft een eigen
// nok, een verschoven kop en een lager dak over de afgeronde apsis.
const nave=[[-22.98,-13.82],[-5.48,-13.82],[2.65,-13.64],[3.16,3.33],[-5.46,3.26],
  [-17.62,2.85],[-19.28,2.84],[-19.28,2.24],[-22.95,2.24]];
parts.push(roofed(nave,[[.00005,-.56166,26.51385],[-.00416,.56387,32.77607]]));
const choir=[[2.48,-13.62],[10.67,-13.77],[18.22,-14.12],[18.02,2.96],[10.77,3.15],[2.51,2.83]];
parts.push(roofed(choir,[[.00226,-.56587,26.53427],[.00364,.56645,32.81063]]));
// Brede dwarse armen met de gemeten zadeldakvlakken en plaatselijk verdikte kopwand.
const westArm=[[-5.63,-13.70],[10.99,-13.56],[11.10,-23.48],[9.24,-23.48],[9.24,-23.31],[5.73,-23.33],
  [5.72,-23.95],[-.23,-23.94],[-.23,-23.29],[-3.77,-23.29],[-3.78,-23.49],[-5.63,-23.48]];
const eastArm=[[-5.87,2.24],[11.00,2.24],[10.80,9.12],[10.13,12.30],[6.79,12.81],
  [2.64,12.62],[-.89,12.40],[-4.75,12.04],[-5.85,12.03],[-5.87,8.52]];
parts.push(roofed(westArm,[[.56444,.00045,28.14823],[-.56025,.0018,31.20963]]));
parts.push(roofed(eastArm,[[.56081,.00491,28.1397],[-.56432,.00441,31.12013]]));
// Koppen van het transept en smalle vensterstijlen in de grote spitsboognissen.
for(const [y,n,side] of [[-23.28,WEST,-1],[12.10,EAST,1]]) {
  const c=[2.68,y];
  opening(c,n,6.42,11.50,19.70,24.37,.54,true);
  for(const u of [-2.20,-1.10,0,1.10,2.20]) {
    const top=22.85-1.10*Math.abs(u);
    const pos=along(c,n,-.18,u);
    opening(pos,n,.84,12.12,top-1.74,top,.49,true);
  }
  for(const distance of [-6.17,-5.24,-4.31,-3.38,-2.45,2.45,3.38,4.31,5.24,6.17]) {
    const peak=27.18-.54*Math.abs(distance);
    opening(along(c,n,0,distance),n,.53,peak-1.22,peak-.43,peak,.28);
  }
  opening([2.68,y+.28*side],n,.67,25.81,27.23,28.22,.39);
}
for(const [x,y,n] of [[-5.62,-18.48,FRONT],[11.04,-18.44,REAR],[-5.64,8.35,FRONT],[10.81,7.77,REAR]]) {
  eye([x,y],n,1.54,21.13,.37);
  band([x,y],n,6.4,.15,24.54,24.71);
}
for(const [y,n] of [[-13.84,WEST],[3.16,EAST]]) {
  for(const x of [-19.94,-16.67,-13.03,-9.41]) opening([x,y],n,1.23,20.44,22.64,23.41,.365);
}

const mullions=[];
for(const [depth,n] of [[-22.67,WEST],[11.52,EAST]]) {
  for(const u of [-1.67,-.55,.55,1.67]) {
    const bottom=11.85, top=23.18-.56*Math.abs(u);
    const profile=new CrossSection([ccw(rect(u-.15,Z(bottom),u+.15,Z(top)))]);
    mullions.push(faceRelief(profile,[2.68,depth],n,.60));
  }
}

// Zijbeuken, op de gefotografeerde lagere daken en de uitgebouwde kapellen.
const eastAisle=[[-22.95,1.98],[-5.72,2.03],[-5.51,10.15],[-19.30,10.22],
  [-19.31,7.74],[-20.50,7.74],[-20.43,3.56],[-22.95,3.52]];
parts.push(roofed(eastAisle,[[0,.723,15.78],[0,-.72554,24.19231],[.71548,-.00306,30.51202]]));
const westAisle=[[-19.36,-13.29],[-5.62,-13.50],[-5.64,-22.61],[-10.23,-22.61],[-11.55,-21.38],
  [-12.30,-21.39],[-12.31,-21.68],[-19.27,-21.70]];
parts.push(roofed(westAisle,[[.01411,-.69856,8.19792],[-.001,.77638,33.18498],[-.86418,-.00296,13.71224]]));
for(const [side,n,y,anchors] of [[-1,WEST,-21.68,[-9.16,-12.8,-16.85]],[1,EAST,10.22,[-17.13,-14.05,-10.65,-7.65]]]) {
  for(const x of anchors) {
    opening([x,y],n,1.28,8.22,11.63,12.38,.42);
    parts.push(block(strip([x+1.35,y],n,.32,.55,.18),15.35));
  }
}
const eastChapel=[[10.45,2.74],[18.72,2.23],[20.12,2.36],[19.98,10.39],[17.22,10.39],[17.14,11.36],
  [12.10,11.31],[10.25,12.14],[10.20,8.89]];
const westChapel=[[10.84,-13.48],[18.55,-13.62],[18.78,-21.40],[11.10,-21.65]];
parts.push(roofed(westChapel,[[.00097,-.70642,7.95731],[-.00123,.75135,32.75522],
  [.97603,-.00096,7.75049],[-.73079,.0057,30.37032]]));
parts.push(roofed(eastChapel,[[.01326,.72811,15.55427],[.00623,-.7285,24.16123],
  [1.06962,.01241,6.6669],[-.74266,-.01416,31.5712]]));
for(const [x,y,n,w] of [[14.75,-21.45,WEST,2.22],[14.78,11.32,EAST,2.31]]) {
  opening([x,y],n,w,8.54,14.18,15.30,.46,true);
}

// Drie zelfstandige halfronde sluitingen. De buitenbogen komen uit de BAG.
// De koorkap heeft een kort hoger aansluitstuk tegen de rechte kopgevel.
function apse(c,radius,frontWall,eaves,peak,w,n,windowSill,windowSpring,windowTop) {
  const wall=prism(circle(c,radius,60),BASE,Z(eaves+.023))
    .trimByPlane([1,0,0],frontWall);
  parts.push(wall);
  const roof=dome(c,[[radius-.015,Z(eaves-.26)],[radius+.20,Z(eaves+.035)],
    [radius+.20,Z(eaves+.14)],[.36,Z(peak-.17)],[.18,Z(peak)]],60);
  parts.push(roof.trimByPlane([1,0,0],frontWall-.11));
  radialOpenings(c,radius-.026,arc(-n[0],n[0],n[1]),w,windowSill,windowSpring,windowTop,.48);
}
apse([17.364,-5.730],7.003,17.92,19.62,27.02,1.42,[52,7],11.34,17.27,18.48);
apse([17.389,-17.100],3.818,18.36,12.41,16.35,.76,[54,5],7.64,10.43,11.34);
apse([19.298,5.762],3.352,19.25,13.02,16.12,.74,[55,5],8.21,11.0,11.85);
for(const [cx,cy] of [[19.40,-12.97],[19.38,1.50]]) {
  const base=rect(cx-1.51,cy-1.0,cx+1.51,cy+1.0);
  parts.push(block(base,19.80));
  parts.push(loft(base,19.795,
    rect(cx-.39,cy-.29,cx+.39,cy+.29),21.33));
  for(const off of [-.61,0,.61]) opening([cx+1.51,cy+off],REAR,.40,16.11,18.15,18.61,.33);
}
for(const y of [-12.65,1.17]) eye([18.25,y],REAR,.62,23.62,.29);

// Ongelijk georiënteerde oostelijke aanbouw met twee afzonderlijke kapvormen
// en het vlakke verbindingsdek. De grens volgt het ene BAG-pand.
const annex=[[-3.46,18.08],[.23,17.38],[1.756,24.629],[10.609,22.709],[10.33,21.69],
  [11.08,21.52],[9.15,12.06],[7.43,11.94],[4.75,11.83],[2.48,11.96],[-4.77,12.02]];
const annexRoof=[[-.54034,.10672,19.88402],[-.12478,-.60043,31.85860],[.55307,-.1208,18.64693],
  [-.00185,.57752,10.22219]];
parts.push(roofed(annex,annexRoof));
const lowLink=[[8.97,12.25],[9.61,15.14],[13.93,14.18],[14.08,13.0],[15.29,12.64],[17.18,12.03],
  [17.24,10.38],[12.41,10.31],[9.95,11.85]];
parts.push(block(lowLink,10.71));
const sacristy=[[9.60,15.11],[10.60,21.65],[16.69,20.31],[15.26,13.92],[14.39,14.08],[14.23,13.66]];
parts.push(roofed(sacristy,[[.11751,.58433,1.34985],[.89323,-.18428,5.97197],
  [-.14282,-.63375,25.53388],[-.94034,.204,22.82408]]));
for(const x of [3.80,6.11,8.38]) {
  opening([x,24.94-.217*x],EAST,1.06,9.11,13.58,14.33,.36);
}
opening([14.63,20.76],EAST,1.31,6.45,8.23,8.81,.40);
for(const x of [11.2,12.82]) opening([x,21.91-.222*(x-9.60)],EAST,1.01,8.11,9.17,9.78,.37);

// Entreefront, oculus met geometrisch binnenreliëf, overdekt vooruitstekend portaal.
const entry=[[-27.001,-10.764],[-22.788,-10.74],[-22.798,-.86],[-26.994,-.858]];
parts.push(roofed(entry,[[-.00209,.64953,19.93315],[-.00396,-.57288,12.79897],[-.00303,-1.8142,10.00805]]));
parts.push(block(rect(-27.46,-10.31,-26.91,-1.29),6.64));
opening([-27.001,-5.80],FRONT,8.22,6.55,9.75,15.60,.47,true);
opening([-27.001,-5.80],FRONT,6.67,6.55,9.96,15.02,.92,true);
opening([-27.0,-5.80],FRONT,4.78,6.53,10.37,14.29,1.37,true);
eye([-22.98,-5.72],FRONT,3.37,21.21,.40);
eye([-22.98,-5.72],FRONT,2.75,21.21,.66);
const roseCentre=[-22.21,-5.72], roseHeight=21.21;
const rosette=[
  faceRelief(ringProfile(2.61,2.29,roseHeight),roseCentre,FRONT,.50),
  faceRelief(ringProfile(.84,.59,roseHeight),roseCentre,FRONT,.52),
];
for(let i=0;i<6;i++) {
  const t=(i+.5)*Math.PI/3, a=Math.cos(t), b=Math.sin(t);
  const local=(radius,offset)=>[radius*a-offset*b,Z(roseHeight+radius*b+offset*a)];
  const blade=[local(.72,-.16),local(2.42,-.22),local(2.42,.22),local(.72,.16)];
  rosette.push(faceRelief(new CrossSection([ccw(blade)]),roseCentre,FRONT,.49));
}

for(const y of [-10.58,-.91]) {
  opening([-22.99,y],FRONT,1.05,14.22,17.16,17.84,.30);
  const c=[-22.93,y];
  band(c,FRONT,.68,.27,14.20,16.26);
}
for(const u of [-6.18,-5.12,-4.06,-3,-1.94,1.94,3,4.06,5.12,6.18]) {
  const h=28.65-.55*Math.abs(u);
  opening([-22.98,-5.72+u],FRONT,.78,h-1.54,h-.43,h,.30);
}
opening([-22.98,-5.72],FRONT,.94,25.55,27.46,28.64,.35);
for(const [x,y,n] of [[-21.42,3.53,FRONT],[-20.52,6.0,FRONT],[-22.9,-12.37,FRONT]]) {
  eye([x,y],n,1.12,14.27,.39);
}

// Campanile met gemeten rechthoekige voet, twee terugliggende kroonlijsten,
// vier galmtriplets, uurwerkreliëf en piramidekap. De ronde onderbouw aan de
// pleinzijde is de kleine doopkapeluitbouw, met een eigen lage schubkap.
const shaft=rect(-19.29,-21.68,-12.30,-12.79);
const topShaft=rect(-19.16,-21.14,-12.60,-12.68);
parts.push(block(shaft,39.12));
parts.push(loft(shaft,38.94,topShaft,40.68));
parts.push(prism(topShaft,Z(40.68),Z(48.40)));
const towerEave=rect(-19.32,-21.25,-12.52,-12.54);
parts.push(loft(topShaft,48.05,towerEave,48.39));
parts.push(loft(towerEave,48.39,rect(-16.32,-17.34,-15.46,-16.48),TOWER_TOP));
const bellFaces=[
  [[-19.17,-16.92],FRONT], [[-12.61,-16.92],REAR],
  [[-15.91,-21.15],WEST], [[-15.91,-12.69],EAST],
];
for(const [c,n] of bellFaces) {
  for(const u of [-1.66,0,1.66]) opening(along(c,n,0,u),n,1.36,41.02,43.72,44.58,.51);
  band(c,n,5.82,.73,40.08,40.56);
  band(c,n,5.14,.47,40.55,41.26);
  const clock=along(c,n,.10,0);
  band(clock,n,2.20,.04,36.69,39.07);
  eye(clock,n,.96,37.92,.34);
}
const shaftFaces=[
  [[-19.30,-16.98],FRONT], [[-12.31,-17.0],REAR],
  [[-15.80,-21.69],WEST], [[-15.82,-12.80],EAST],
];
for(const [c,n] of shaftFaces) {
  for(const [s,h] of [[16.32,18.65],[25.71,28.18],[31.42,33.68],[35.22,36.50]]) {
    for(const delta of [-.41,.41]) opening(along(c,n,0,delta),n,.27,s,h-.36,h,.29);
  }
  band(c,n,6.18,.12,22.51,22.78);
}
const baptistry=[-18.815,-17.159];
parts.push(prism(circle(baptistry,2.469,32),BASE,Z(10.24)));
parts.push(dome(baptistry,[[2.405,Z(10.00)],[2.505,Z(10.18)],[2.465,Z(10.86)],
  [2.24,Z(11.57)],[1.87,Z(12.22)],[1.38,Z(12.77)],[.69,Z(13.13)],[.34,Z(13.18)]],36));
radialOpenings(baptistry,2.429,arc(117,243,5),.40,8.68,9.62,10.02,.25);

// Ronde vieringtrommel, kegelkap en vier zichtbare geveldelen van de
// achthoekige voet. De kaphelling is uit het AHN gefit.
const crossing=[2.68,-5.76];
const baseRing=circle(crossing,9.48,8,Math.PI/8);
const topRing=circle(crossing,8.34,8,Math.PI/8);
parts.push(block(baseRing,28.30));
parts.push(loft(baseRing,28.18,topRing,32.28));
parts.push(prism(circle(crossing,7.82,72),Z(29.72),Z(35.40)));
parts.push(dome(crossing,[[7.67,Z(34.85)],[8.04,Z(35.33)],[8.04,Z(35.50)],[7.42,Z(35.91)],
  [.34,Z(44.72)],[.43,Z(44.84)],[.43,Z(45.03)],[.22,Z(DOME_TOP)]],72));
parts.push(dome(crossing,[[7.70,Z(30.19)],[7.98,Z(30.57)],[7.98,Z(30.77)],
  [7.77,Z(30.91)]],72));

radialOpenings(crossing,7.81,arc(0,345,24),1.42,31.48,34.02,34.97,.48);
for(const quadrant of [-135,-45,45,135]) {
  const t=quadrant*Math.PI/180, n=[Math.cos(t),Math.sin(t)];
  const c=[crossing[0]+n[0]*7.6,crossing[1]+n[1]*7.6];
  const face=strip(c,n,1.27,2.68,1.90);
  const peak=strip(along(c,n,-.23,0),n,.84,.30,.15);
  parts.push(block(face,29.52));
  parts.push(loft(face,29.45,peak,31.78));
  opening(along(c,n,1.27,0),n,.64,28.96,29.92,30.27,.30,true);
}

// Kleine dakkapjes op de twee dwarsarmen en op de relatief steile koorkap.
for(const [x,y,base,h,side] of [[7.57,-18.40,26.63,28.44,1],[7.58,7.74,26.72,28.50,1],
  [14.13,-9.58,27.03,28.55,-1],[14.18,-2.07,27.19,28.72,1],[-13.55,-2.37,27.74,29.10,1]]) {
  const plan=rect(x-.94,y-.67,x+.94,y+.67);
  const inner=rect(x-.38*side-.16,y-.45,x-.38*side+.16,y+.45);
  parts.push(prism(plan,Z(base-1.08),Z(h-.62)));
  parts.push(loft(plan,h-.68,inner,h));
}
for(const [x,y,base,h] of [[16.55,-6.34,28.46,31.16],[10.10,-2.52,28.76,31.63]]) {
  const stem=rect(x-.47,y-.48,x+.47,y+.48);
  parts.push(prism(stem,Z(base),Z(h-.36)));
  parts.push(loft(stem,h-.43,rect(x-.50,y-.51,x+.50,y+.51),h-.27));
  parts.push(prism(rect(x-.50,y-.51,x+.50,y+.51),Z(h-.27),Z(h)));
}

const carved=union(parts).subtract(union(cuts));
const detailed=union([carved,...rosette,...mullions]).simplify(.001);
// Een nis die achter een verspringend bouwdeel geheel ingesloten raakt, draagt
// niets bij aan het gevelbeeld. Sluit zulke interne negatieve schillen.
const components=detailed.decompose();
const church=components.find(piece=>piece.volume()>0);
if(church.status()!=="NoError" || components.filter(piece=>piece.volume()>0).length!==1 || church.genus()!==0) {
  const pieces=components.map(piece=>[piece.volume(),piece.boundingBox()]);
  throw new Error(`Ongesloten kerk ${church.status()}, vormgetal ${church.genus()}, ${JSON.stringify(pieces)}`);
}
components.filter(piece=>piece!==church).forEach(piece=>piece.delete());
const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Nieuwe Sint-Jacobskerk 's-Hertogenbosch", origin:ORIGIN, xAxis:AXIS,
    groundOffsetMetres:0,
    groundSamplePoints:[[-28,-5],[-25,-11],[-20,-22],[-13,-22.67],[-6,-24.4],[2.5,-25],[9,-24.2],
      [20.7,10.4],[10.35,22.7],[1.75,24.7],[-13.65,12.75],[-24,1.3]],
    replacesBuildings:["NL.IMBAG.Pand.0796100000258513"],
    description:"Driebeukige kruis­basiliek met laterale campanile, ronde viering met kegelkap en drie halfronde apsiden. Sinds 2007 het Jheronimus Bosch Art Center.",
    realWorld:{groundNapM:GROUND, naveRidgeNapM:29.69, choirRidgeNapM:29.72, transeptRidgeNapM:29.67,
      domeEaveNapM:35.50, domeTopNapM:DOME_TOP, towerEaveNapM:48.39, towerTopNapM:TOWER_TOP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21616",
      "https://www.erfgoedshertogenbosch.nl/verhalen/virtuele-tour-jheronimus-bosch-art-center-s-hertogenbosch",
      "https://commons.wikimedia.org/wiki/Category:Sint_Jacobskerk,_%27s-Hertogenbosch",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000258513",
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
