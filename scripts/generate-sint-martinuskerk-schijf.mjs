import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-martinuskerk-schijf";
const origin = [97502,390169];
const angle = 90.62*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 13.42;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(52)));
}
function across(u,h,slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v,h,slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
const naveRidge=27.36;
const nave=roofed(rect(-16.55,-7.12,18.79,7.37),along(.48,naveRidge,.831));
const westAisle=roofed(rect(-15.10,6.12,12.12,8.54),[[0,-.58,21.82]]);
const eastAisle=roofed(rect(-15.10,-8.92,12.34,-5.85),[[0,.57,21.68]]);
const eastButtressBays=[[-9.56,-5.94],[1.40,5.44]].map(([a,b])=>
  roofed(rect(a,-10.04,b,-8.65),[[0,.57,21.68]]));
const westArm=roofed(rect(11.91,5.20,18.64,14.18),across(15.27,20.05,.914));
const westGableWing=roofed(rect(15.00,13.97,18.45,16.67),across(16.73,17.57,.58));
const eastArm=roofed([
  [11.18,-15.49],[19.28,-15.49],[19.27,-14.97],[19.01,-5.25],[11.19,-5.24],
  ],across(15.21,19.54,.87));
const eastSacristy=roofed(rect(-11.09,-15.16,-6.41,-10.90),[[0,0,17.28]]);
const eastGallery=roofed([
  [-11.10,-11.63],[12.35,-11.73],[12.35,-19.94],[-8.37,-20.01],[-8.35,-15.03],[-11.10,-15.00],
  ],[[0,0,16.16]]);
const eastParallelWing=roofed(rect(-8.57,-20.02,7.50,-14.84),
  [[0,.52,27.16],[-.512,0,20.71],[.54,0,23.90]]);
const eastFrontWing=roofed([
  [-17.02,-15.23],[-17.04,-26.30],[-8.37,-26.30],[-8.38,-19.98],[-7.27,-19.98],[-7.27,-14.88],
  ],across(-12.67,24.71,.96));

// Ronde absis aan de noordkant. Het dak sluit aan tegen de oostelijke schipgevel.
const apseCentre=[18.52,.47];
const apseArc=Array.from({length:13},(_,i)=>{
  const a=-Math.PI/2+i*Math.PI/12;
  return [apseCentre[0]+3.60*Math.cos(a),apseCentre[1]+3.68*Math.sin(a)];
});
const apseFoot=[[18.12,-3.21],...apseArc,[18.12,4.15]];
const apseRoof=hull([...ring3(apseFoot,z(21.54)),[18.13,.47,z(24.68)]]);
const apse=union([prism(apseFoot,base,z(21.56)),apseRoof]);

// Kleine halfveelhoekige doopkapel naast de westkant van de toren.
const baptistryFoot=[
  [-15.10,6.15],[-11.85,6.15],[-11.82,8.52],[-12.70,9.40],[-14.11,9.40],[-15.10,8.42],
];
const baptistryCap=hull([...ring3(baptistryFoot,z(17.67)),[-13.53,7.10,z(20.04)]]);
const baptistry=union([prism(baptistryFoot,base,z(17.69)),baptistryCap]);

// Vierkante torengeleding, dakkraag en achtkante naaldspits.
const tower=[-13.48,.46];
const towerFoot=rect(-17.02,-3.37,-9.60,4.38);
const roofLip=rect(-17.20,-3.54,-9.44,4.55);
const needleBase=circle(tower,3.54,8,Math.PI/8);
const needleKnee=circle(tower,1.55,8,Math.PI/8);
const towerTip=48.01;
const shaft=prism(towerFoot,base,z(32.83));
const roofShoulder=hull([...ring3(towerFoot,z(32.37)),...ring3(roofLip,z(32.75)),
  ...ring3(roofLip,z(32.94)),...ring3(needleBase,z(34.15))]);
const spireLower=hull([...ring3(needleBase,z(33.91)),...ring3(needleKnee,z(39.17))]);
const spireUpper=hull([...ring3(needleKnee,z(39.05)),[...tower,z(towerTip)]]);

function relief([u,v],[nx,ny],w,depth,outerTop,wallTop,bottom=base) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.22,bottom),...edge(depth,bottom),...edge(depth,z(outerTop)),...edge(-.22,z(wallTop))]);
}
function niche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half=w/2;
  const section=(d,drop)=>[[-half,sill],[half,sill],...Array.from({length:13},(_,i)=>{
    const a=i*Math.PI/12;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.36,-.48),...section(0,0),...section(-depth,1.31*depth)]);
}
function clock([u,v],[nx,ny],height,radius,depth) {
  const section=(d,r)=>circle([0,height],r,28).map(([t,h])=>[
    u+nx*d-ny*t,v+ny*d+nx*t,z(h),
  ]);
  return hull([...section(.25,radius+.06),...section(0,radius),...section(-depth,radius-1.3*depth)]);
}

const front=[-1,0],back=[1,0],east=[0,-1],west=[0,1];
const braces=[
  relief([-16.75,-3.18],east,1.01,.70,23.95,25.25),
  relief([-16.75,4.19],west,1.01,.70,23.95,25.25),
  relief([-14.83,-5.43],east,1.18,.45,21.21,22.38),
  relief([-14.83,6.47],west,1.18,.42,21.21,22.38),
];
const frontShoulders=[
  roofed(rect(-16.57,-5.45,-11.82,-3.14),[[0,.88,27.07]]),
  roofed(rect(-16.57,4.17,-11.83,6.47),[[0,-.86,27.82]]),
];
const apertures=[
  niche([-17.02,.52],front,2.38,13.61,17.35,.61),
  niche([-17.02,.52],front,1.16,18.40,22.54,.38),
  niche([-17.02,.52],front,.96,22.81,24.16,.22),
  niche([-16.57,-4.41],front,.93,15.10,18.71,.34),
  niche([-16.57,5.36],front,.93,15.10,18.71,.34),
  niche([18.77,-4.55],back,1.21,18.91,21.25,.33),
  niche([18.76,5.14],back,1.21,18.91,21.32,.33),
  niche([16.63,16.67],west,1.38,13.69,16.11,.34),
  niche([-12.94,-26.30],east,2.24,15.33,20.68,.37),
  niche([-13.42,9.40],west,1.08,14.49,17.15,.33),
  niche([-15.10,7.70],front,1.00,14.49,17.12,.33),
];
const towerFaces=[[[-17.02,.52],front],[[-9.60,.52],back],[[-13.31,-3.37],east],[[-13.32,4.38],west]];
for(const [face,normal] of towerFaces) {
  apertures.push(niche(face,normal,1.68,27.20,30.65,.43));
  apertures.push(clock(face,normal,31.44,.71,.22));
}
for(const [v,normal,apex] of [[7.37,west,21.40],[-7.12,east,20.87]]) {
  for(const u of [-8.45,-3.95,.58,5.13,9.66,14.05]) {
    for(const delta of [-.64,.64]) apertures.push(niche([u+delta,v],normal,.85,18.76,apex,.37,.45));
  }
}
for(const u of [-8.12,-3.56,1.01,5.52,10.05]) {
  for(const delta of [-.93,0,.93]) {
    apertures.push(niche([u+delta,8.54],west,.64,14.51,16.18,.32,.32));
  }
}
for(const u of [-7.75,3.42]) {
  apertures.push(niche([u,-10.04],east,1.19,14.27,15.58,.32));
}
for(const i of [1,4,7,10]) {
  const a=apseArc[i],b=apseArc[i+1];
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
  apertures.push(niche([(a[0]+b[0])/2,(a[1]+b[1])/2],[(b[1]-a[1])/d,(a[0]-b[0])/d],
    .97,17.43,20.82,.35,.47));
}
const chimney=hull([...ring3(rect(17.35,-6.42,18.65,-5.31),z(21.60)),
  ...ring3(rect(17.35,-6.42,18.65,-5.31),z(27.52))]);
const church=union([nave,westAisle,eastAisle,...eastButtressBays,westArm,westGableWing,eastArm,
  eastSacristy,eastGallery,eastParallelWing,eastFrontWing,apse,baptistry,
  shaft,roofShoulder,spireLower,spireUpper,...braces,...frontShoulders,chimney])
  .subtract(union(apertures)).simplify(.004);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag="NL.IMBAG.Pand.0840100000276795";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Martinuskerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-19,4],[-19,-5],[-10,11],[0,11],[8,11],[20,-5],[-9,-28]],
    replacesBuildings:[bag],
    description:"Bakstenen dorpskerk in Schijf met vierkante fronttoren, achtkante naaldspits, halfronde absis en lagere aanbouwen.",
    realWorld:{groundNapM:groundNap,naveRidgeNapM:naveRidge,towerTipNapM:towerTip,towerCentreLocalMetres:tower},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.bhic.nl/ontdekken/verhalen/de-martinuskerk-in-schijf",
      "https://www.erfgoedroosendaal.nl/htmlpag/glaskunst/diversenfranciscusparochie5kerken.pdf#page=34",
      "https://www.parochieschijf.nl/uploads/dokumenten/IPV%20info/Gebouwenplan%20IPV%20Regio%20Rucphen.pdf#page=3",
      "https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Schijf)",
      "https://burgerinitiatiefschijf.nl/",
    ],
  },
});
