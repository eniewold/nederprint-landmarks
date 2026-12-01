// Sint-Gerlachuskerk, Houthem-Sint Gerlach. +X loopt langs de
// hoofdkerk naar het driezijdig gesloten koor.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-gerlachuskerk-valkenburg";
const ORIGIN = [183931,320125];
const AXIS = 10.93*Math.PI/180;
const GROUND = 62.05;
const BASE = -.42;
const TURRET = [-17.855,1.176];
const CUPOLA_TOP = 95.05;
const z = nap => nap-GROUND;

// Doorlopende kerkromp en de zelfstandige driezijdige koorsluiting.
const NORTH = [
  [-20.223,7.974],[-14.691,7.917],[-11.804,8.137],[-6.30,8.081],
  [.899,8.441],[8.683,8.349],[18.225,8.321],
];
const CHOIR = [[18.225,8.321],[23.815,5.067],[23.948,4.377],
  [24.062,-1.918],[23.772,-2.629],[17.780,-5.710]];
const HIGH_BODY = [...NORTH,...CHOIR.slice(1),[15.030,-5.643],[2.170,-5.770],[-20.077,-5.825]];
const NORTH_ROOF = [-.00097,-1.26864,85.23031];
const SOUTH_ROOF = [-.00027,1.25397,81.68604];
const HIP = [[-1.35782,-.01046,107.43],[-.67083,-1.16992,96.59],[-.64082,1.15388,93.01]];
const LOW_SOUTH = [-20.055,-9.71,2.185,-5.608];

function prismAt(plan,low,high) {
  return prism(plan,z(low),z(high));
}

function loft(first,floor,last,ceiling) {
  return hull([...ring3(first,z(floor)),...ring3(last,z(ceiling))]);
}

function roof(plan,...planes) {
  return planes.reduce((s,[a,b,c]) => {
    const length=Math.hypot(a,b,1);
    return s.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  }, prism(plan,BASE,z(102)));
}

function along([x,y,angle],offset,inward=0) {
  const turn=angle*Math.PI/180;
  const c=Math.cos(turn),s=Math.sin(turn);
  return [x-offset*s+inward*c,y+offset*c+inward*s,angle];
}

function facing(first,last,inside) {
  const dx=last[0]-first[0],dy=last[1]-first[1];
  const x=(first[0]+last[0])/2,y=(first[1]+last[1])/2;
  let degrees=Math.atan2(dx,-dy)*180/Math.PI;
  const r=degrees*Math.PI/180;
  if (Math.cos(r)*(inside[0]-x)+Math.sin(r)*(inside[1]-y)<0) degrees+=180;
  return [x,y,degrees];
}

function arch(width,bottom,spring,top,point=false) {
  const profile=[[-width/2,bottom],[width/2,bottom]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/12;
    const rise=point?1-Math.abs(Math.cos(t)):Math.sin(t);
    profile.push([width*Math.cos(t)/2,spring+(top-spring)*rise]);
  }
  return profile;
}

function section(at,profile,depth,incline,offset) {
  const [x,y,angle]=along(at,0,offset);
  const local=profile.map(([v,nap])=>[v,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(local)]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,angle]).translate([x,y,0]);
}

function recess(at,width,bottom,spring,top,depth,point=false) {
  return section(at,arch(width,bottom-.13,spring,top,point),depth,1.16,-.095)
    .trimByPlane([0,0,1],z(bottom));
}

function facePlan(at,width,outer,inner) {
  return [[-width/2,outer],[width/2,outer],[width/2,inner],[-width/2,inner]]
    .map(([u,v])=>along(at,u,v).slice(0,2));
}

const measured=measuredGeometry();
const parts=[prism(measured.footprint,BASE,z(63.12))];
const cuts=[];
const patches=new Map(measured.roofPatches.map(p=>[p.id,p]));
function addRoofs(ids,mask) {
  for(const id of ids){
    const patch=patches.get(id);
    for(const ring of patch.rings){
      const shape=roof(ring,patch.plane);
      parts.push(mask?shape.intersect(mask):shape);
    }
  }
}

parts.push(roof(HIGH_BODY,NORTH_ROOF,SOUTH_ROOF,...HIP));
const churchProjection=prism(HIGH_BODY,BASE,z(102));
addRoofs([129,132],churchProjection); // lagere knikvlakken aan de voet van de kap
addRoofs([120,122,123,124,131,135]); // zuidelijke pandhofgang en aansluiting op de oostvleugel
parts.push(roof(rect(...LOW_SOUTH),[.00305,.55746,72.84882]));

// Op de noordkant liggen het hardstenen tochtportaal en het lage grafgebouw.
const portico=[[-14.660,7.87],[-11.803,8.032],[-11.786,9.968],[-14.665,10.006]];
parts.push(roof(portico,[1.27,0,83.775],[-1.27,0,50.263]));
addRoofs([127,128]); // de twee gemeten schilden van de familiegrafkelder
parts.push(
  prismAt(rect(-14.35,9.88,-12.06,10.30),GROUND+BASE,62.57),
  prismAt(rect(-4.6,11.44,-1.65,11.84),GROUND+BASE,62.45),
);
cuts.push(
  recess([-13.239,10.04,-90],1.61,62.56,65.10,65.28,.53),
  recess([-13.239,10.12,-90],2.42,65.27,65.58,66.39,.31),
  recess([-17.23,8.078,-90],1.61,62.37,64.78,65.12,.43),
  recess([-2.943,11.618,-90],1.49,62.41,64.04,64.58,.47),
  recess([-4.93,11.651,-90],.59,63.26,63.77,64.07,.31),
  recess([-.91,11.565,-90],.59,63.27,63.79,64.06,.31),
);

function pier(at,width,reach,middle,top) {
  const outer=facePlan(at,width,-reach,.14);
  const shaft=facePlan(at,width*.82,-reach*.53,.14);
  return union([
    prismAt(outer,GROUND+BASE,middle-.32),
    loft(outer,middle-.35,shaft,middle+.30),
    prismAt(shaft,middle+.26,top-.42),
    loft(shaft,top-.45,facePlan(at,width*.75,-.10,.14),top),
  ]);
}

function northWall(x) {
  const index=Math.max(1,NORTH.findIndex(p=>p[0]>=x));
  const [a,b]=[NORTH[index-1],NORTH[index]];
  return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
}

for(const [i,x] of [-17.20,-13.21,-8.99,-4.76,-.49,3.83,8.16,12.45,16.56].entries()){
  const [bottom,spring,top]=i<2?[69.83,73.45,74.07]:[66.97,73.39,74.06];
  cuts.push(recess([x,northWall(x)+.055,-90],2.32,bottom,spring,top,.64));
}
for(const x of [-19.49,-15.27,-11.05,-6.84,-2.59,1.68,6.0,10.34,14.54,17.90]){
  // Na de grafkapel blijft de verticale opstand binnen de grens
  // met het aangrenzende, afzonderlijk geregistreerde kerkhofgebouw.
  const relief=x>8.68?.19:.39;
  const insert=x>8.68?.18:.02;
  parts.push(pier([x,northWall(x)-insert,-90],.86,relief,66.96,74.56));
}
for(const x of [-16.66,-12.40,-8.18,-3.95,.36,4.58,8.83,13.07,16.30]){
  const y=-5.85+(x+20)*.0053;
  const bottom=x>14.72?66.93:69.89;
  cuts.push(recess([x,x>15.5?y-.048:y,90],x>15.5?1.95:2.29,bottom,73.50,74.04,.55));
}
for(const x of [-18.61,-14.53,-10.28,-6.03,-1.76,2.47,6.71,10.98,14.97,17.72]){
  const y=-5.82+(x+20)*.0046;
  parts.push(pier([x,y,90],.91,.37,67.18,74.50));
}

// De zijden van de koorsluiting hebben hoge vensters. De rechte kop
// blijft blind met een middenpilaster en de dichtgezette oude doorgang.
const choirNorth=facing([18.40,8.210],[23.726,5.108],[20,1.5]);
const choirSouth=facing([23.670,-2.491],[18.48,-5.560],[20,1.5]);
const choirEnd=facing([24.06,-2.001],[23.946,4.395],[21,1.3]);
cuts.push(
  recess(choirNorth,2.29,66.72,73.40,73.93,.62),
  recess(choirSouth,2.27,66.72,73.35,73.92,.62),
  recess(along(choirEnd,-.51),1.25,62.41,64.05,64.22,.19),
);
parts.push(pier(choirEnd,.86,.27,66.68,74.19));
for(const [x,y,angle] of [
  [18.32,8.272,-83],[23.87,4.65,-143],[23.918,-2.242,142],[18.18,-5.62,65],
]) parts.push(pier([x,y,angle],.78,.40,66.78,74.40));

// De westgevel met de oude beeldnis, hoog boven de stiftvleugel.
cuts.push(recess([-20.274,1.345,0],1.42,74.91,77.06,77.60,.31));
parts.push(
  loft(rect(-20.09,.967,-19.92,1.696),74.61,rect(-20.24,.967,-19.94,1.696),74.83),
  loft(rect(-20.12,1.044,-19.90,1.64),75.01,
    rect(-20.21,1.03,-19.89,1.65),75.62),
  loft(rect(-20.21,1.03,-19.89,1.65),75.61,
    rect(-20.16,1.122,-19.88,1.55),76.64),
  loft(rect(-20.16,1.122,-19.88,1.55),76.59,
    rect(-20.10,1.191,-19.88,1.477),76.93),
);
for(const [x,w,spring,top] of [
  [-17.11,1.11,64.92,65.13],[-12.68,3.43,64.74,65.79],
  [-7.87,1.34,65.03,65.19],[-3.03,2.88,64.96,65.93],[.44,1.15,65.04,65.21],
]){
  const y=-9.76-(x+20)*.013;
  cuts.push(recess([x,y,90],w,w>2?62.40:63.09,spring,top,.47));
}

// Achtkantige houten dakruiter, met de huidige uikoepel.
const oct=radius=>circle(TURRET,radius/Math.cos(Math.PI/8),8,Math.PI/8);
parts.push(
  prismAt(oct(2.135),GROUND+BASE,86.40),
  loft(oct(2.132),86.05,oct(2.218),86.43),
  loft(oct(2.218),86.43,oct(1.51),88.06),
  prismAt(oct(1.51),88.03,91.87),
  loft(oct(1.506),91.63,oct(1.752),92.07),
);
const cupolaProfile=[
  [92.07,1.752],[92.43,1.71],[92.84,1.60],[93.25,1.38],
  [93.63,1.10],[94.00,.80],[94.43,.53],[94.89,.32],[CUPOLA_TOP,.288],
];
for(let i=1;i<cupolaProfile.length;i++){
  const [[low,wide],[high,narrow]]=cupolaProfile.slice(i-1,i+1);
  parts.push(loft(oct(wide),low,oct(narrow),high));
}
for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  const wall=(r)=>[TURRET[0]+r*Math.cos(a),TURRET[1]+r*Math.sin(a),i*45+180];
  cuts.push(recess(wall(2.17),1.04,80.43,85.40,85.89,.47,true));
  const panel=wall(1.46);
  const upper=facePlan(panel,1.24,-.135,.11);
  parts.push(loft(facePlan(panel,1.24,-.004,.11),88.25,upper,88.62));
  parts.push(prismAt(upper,88.62,91.40));
  cuts.push(recess(wall(1.635),.82,88.64,91.02,91.29,.34));
}

function dormer(x,y,direction,top,width,length) {
  const outer=y+direction*.06,inner=y-direction*length;
  const plan=rect(x-width/2,Math.min(outer,inner),x+width/2,Math.max(outer,inner));
  return roof(plan,[1.07,0,top-1.07*x],[-1.07,0,top+1.07*x])
    .trimByPlane([0,0,1],z(top-2.37));
}
parts.push(
  dormer(-17.82,-4.03,-1,78.31,1.22,1.78),
  dormer(-.82,6.83,1,78.49,1.24,1.63),
  dormer(1.08,-21.13,-1,80.47,1.23,1.64).rotate([0,0,90]),
);
for(const [x,y,h] of [
  [-18.37,-9.06,68.72],[-13.83,-9.07,68.71],[-9.06,-9.21,68.77],
  [-4.18,-9.22,68.72],[.68,-9.16,68.83],
]) parts.push(dormer(x,y,-1,h,1.07,1.50));

const shell=union(parts).subtract(union(cuts)).simplify(.004);
const components=shell.decompose();
const church=components.reduce((best,c)=>c.volume()>best.volume()?c:best);
if(church.status() !== "NoError" || components.some(c=>c!==church&&c.volume()>.012)){
  throw new Error("Onbruikbaar of los onderdeel aan de Sint-Gerlachuskerk");
}
components.filter(c=>c!==church).forEach(c=>c.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if(!Number.isFinite(scale)||scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Gerlachuskerk",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-20.65,7],[-13.20,10.26],[-8.9,8.75],[-4.5,11.88],
      [1.3,9.23],[10.9,8.81],[18.8,8.95],[24.6,1.19],[23.9,-2.61],
      [18.5,-6.14],[13.,-8.46],[0.,-10.27],[-8.1,-10.32],[-17.,-10.04]],
    replacesBuildings:["NL.IMBAG.Pand.0994100002041080"],
    description:"Barokke Sint-Gerlachuskerk met westelijke uivormige dakruiter, noordportaal, grafkapel en pandhofgang in Houthem-Sint Gerlach.",
    realWorld:{groundNapM:GROUND,ridgeNapM:83.47,cupolaNapM:CUPOLA_TOP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36789",
      "https://www.dbnl.org/tekst/schu211land01_01/schu211land01_01_0013.php",
      "https://www.dbnl.org/tekst/schu211land01_01/schu211land01_01_0010.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/houthem-stgerlach/gerlachus",
      "https://commons.wikimedia.org/wiki/Category:Sint-Gerlachuskerk_(Houthem)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0994100002041080",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002041080",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale === undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target=>target!==scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}

// BAG-grondslag en afzonderlijke gemeten dakvlakken uit 3D BAG (CC BY 4.0).
function measuredGeometry(){
  return {
  footprint: [
    [18.2559,8.3316],
    [8.6827,8.3603],
    [0.8993,8.4488],
    [0.9346,11.5269],
    [-6.2565,11.6079],
    [-6.2972,8.0745],
    [-11.8053,8.137],
    [-11.7844,9.9805],
    [-14.6676,10.0127],
    [-14.6915,7.9112],
    [-20.2258,7.9747],
    [-20.0616,-9.7286],
    [2.1737,-10.0403],
    [2.1782,-7.5591],
    [15.0225,-8.0851],
    [15.0316,-5.6384],
    [17.7788,-5.6994],
    [17.7713,-5.8548],
    [18.2557,-5.8251],
    [18.6683,-5.587],
    [18.5911,-5.4275],
    [23.6811,-2.471],
    [23.7717,-2.629],
    [24.1976,-2.3803],
    [24.2069,-1.9207],
    [24.0618,-1.9181],
    [23.9483,4.3766],
    [24.2487,4.3817],
    [24.2392,4.8602],
    [23.804,5.1062],
    [23.7185,4.9587],
    [18.595,7.925],
    [18.6741,8.0869]
  ],
  roofPatches: [
    {
      id: 120,
      rings: [
        [
          [12.4861,-7.979],
          [13.3405,-6.4394],
          [15.0288,-6.3771],
          [15.0225,-8.0851]
        ]
      ],
      plane: [
        -0.072015,
        -0.442579,
        69.821834
      ]
    },
    {
      id: 122,
      rings: [
        [
          [-19.5417,-5.6342],
          [-19.5142,-5.6569],
          [-19.0438,-8.1095],
          [-20.065,-9.361],
          [-20.0996,-5.6334]
        ]
      ],
      plane: [
        -0.55935,
        0.015185,
        60.246841
      ]
    },
    {
      id: 123,
      rings: [
        [
          [8.172,-5.8596],
          [9.9251,-6.4259],
          [9.9292,-6.4541],
          [9.764,-6.8515],
          [9.7681,-7.8699],
          [7.8883,-7.793],
          [7.8695,-5.905],
          [7.8919,-5.8828]
        ]
      ],
      plane: [
        1.084769,
        0.016949,
        64.481126
      ]
    },
    {
      id: 124,
      rings: [
        [
          [11.2473,-5.6091],
          [11.2698,-5.6177],
          [12.0961,-6.4797],
          [13.3542,-6.4353],
          [13.3803,-6.451],
          [13.3796,-6.4768],
          [12.5451,-7.9836],
          [9.7122,-7.8676],
          [9.7085,-6.8405],
          [10.1781,-5.7072],
          [10.199,-5.6949]
        ]
      ],
      plane: [
        -0.886815,
        0.009269,
        83.624314
      ]
    },
    {
      id: 127,
      rings: [
        [
          [-5.7983,9.3001],
          [-6.2824,9.3659],
          [-6.2565,11.6079],
          [-3.1558,11.573],
          [-2.9977,8.956],
          [-3.0067,8.9338],
          [-3.0294,8.9266],
          [-3.6404,9.0092],
          [-5.7467,8.6183],
          [-5.7714,8.645]
        ]
      ],
      plane: [
        0.469984,
        0.018935,
        66.915703
      ]
    },
    {
      id: 128,
      rings: [
        [
          [0.9153,9.8575],
          [-3.048,9.1244],
          [-3.0647,9.1483],
          [-3.2118,11.5736],
          [0.9346,11.5269]
        ]
      ],
      plane: [
        -0.382032,
        -0.032618,
        64.79974
      ]
    },
    {
      id: 129,
      rings: [
        [
          [-3.0556,8.9867],
          [-3.0648,9.1511],
          [-3.0419,9.1776],
          [0.9133,9.9128],
          [0.8993,8.4488],
          [8.6827,8.3603],
          [18.2559,8.3316],
          [18.6741,8.0869],
          [18.595,7.925],
          [19.6662,7.3048],
          [19.641,7.2889],
          [-5.6911,7.3227],
          [-5.7154,7.3368],
          [-5.7714,8.645],
          [-5.7584,8.6698],
          [-3.6432,9.0655]
        ]
      ],
      plane: [
        7.5e-05,
        -0.465271,
        79.33083
      ]
    },
    {
      id: 131,
      rings: [
        [
          [1.5665,-10.0318],
          [-20.0616,-9.7286],
          [-20.0657,-9.2833],
          [-19.1017,-8.0991],
          [-19.5692,-5.6675],
          [-19.5649,-5.6465],
          [-19.5471,-5.6347],
          [1.4474,-5.6695],
          [1.4748,-5.6923],
          [2.0328,-8.6442]
        ]
      ],
      plane: [
        0.003052,
        0.557463,
        72.848815
      ]
    },
    {
      id: 132,
      rings: [
        [
          [3.0234,-5.7094],
          [2.9996,-5.7283],
          [2.8247,-5.7286],
          [1.6553,-6.8291],
          [1.6283,-6.8063],
          [1.4241,-5.7255],
          [-20.099,-5.6894],
          [-20.1092,-4.5958],
          [18.3015,-4.4695],
          [18.3293,-4.4932],
          [18.5148,-5.6756],
          [18.2557,-5.8251],
          [17.7713,-5.8548],
          [17.7788,-5.6994],
          [15.0316,-5.6384],
          [15.0286,-6.432],
          [12.0856,-6.5361],
          [12.0644,-6.5275],
          [11.2386,-5.666],
          [10.2207,-5.7493],
          [9.9292,-6.4541],
          [9.9029,-6.4714],
          [8.1711,-5.9158],
          [7.9252,-5.9361],
          [7.9275,-6.1893],
          [7.9176,-6.2083],
          [7.8971,-6.2147],
          [3.2393,-5.3336],
          [3.1087,-5.4578]
        ]
      ],
      plane: [
        0.002322,
        0.466152,
        78.095402
      ]
    },
    {
      id: 135,
      rings: [
        [
          [1.5095,-10.0294],
          [1.9759,-8.6417],
          [1.6292,-6.7925],
          [2.7962,-5.6786],
          [2.9768,-5.6724],
          [3.0601,-5.4284],
          [3.2153,-5.2799],
          [7.9048,-6.1593],
          [7.9242,-6.1734],
          [7.9442,-7.7952],
          [2.1782,-7.5591],
          [2.1737,-10.0403]
        ]
      ],
      plane: [
        0.555438,
        -0.023043,
        67.985921
      ]
    }
  ]
};
}
