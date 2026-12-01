// O.L.V. van Bijstandkerk in Baarle-Nassau (1877–1879, 1932, 1957–1958).
// De lengteas loopt van de toren aan de Nieuwstraat naar het hoger aangezette koor.
import Module from "manifold-3d";
import { Manifold, CrossSection, ccw, flag, hull, prism, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const wasm=await Module();
wasm.setup();
const {Mesh}=wasm;

const SLUG="onze-lieve-vrouw-van-bijstandkerk-baarle-nassau";
const ORIGIN=[123167,383962];
const ROTATION=58.124*Math.PI/180;
const AXIS=[Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND=27.00;
const BASE=-.55;
const z=nap=>nap-GROUND;

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function capped(part, roof) {
  return roof.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(part,BASE,z(70)));
}



const body = [
  capped(rectangle(-24.4,19.08,-7.99,8.91),[
    [-.0055,1.207,48.55],[.003,-1.207,49.70],
  ]),
  capped([[-3.97,-13.42],[-3.79,-13.42],[-3.79,-14.60],[.73,-14.60],
    [.73,-13.41],[8.40,-13.42],[8.40,-14.74],[12.98,-14.74],[12.98,-13.57],
    [13.71,-13.57],[13.71,-12.21],[13.05,-10.65],[13.14,10.22],[13.99,13.50],
    [13.99,14.70],[12.86,14.70],[12.86,15.85],[8.00,15.85],[8.00,14.74],
    [.44,14.73],[.44,15.94],[-3.96,15.94],[-3.96,14.86],[-4.03,14.86]],
    [[1.207,.002,43.72],[-1.200,.003,54.46]]),
  capped([[18.82,-4.75],[19.85,-6.18],[21.08,-6.65],[22.61,-6.67],[22.61,-4.83],
    [23.25,-4.83],[23.25,5.63],[24.01,5.63],[24.02,7.05],[21.06,7.59],
    [19.08,7.95],[18.80,6.70]],[[0,1.19,43.81],[0,-1.19,45.01]]),
  capped(rectangle(-20.66,-3.96,-13.42,-7.72),[[.002,.004,34.68]]),
  capped(rectangle(-20.71,-3.95,8.61,14.86),[[.002,-.004,34.76]]),
  capped([[-25.84,-14.11],[-20.84,-14.11],[-20.48,-13.42],[-19.77,-13.42],
    [-19.77,-3.64],[-25.84,-3.64]],[[.994,-.003,60.81],[-.99,0,14.91]]),
  capped([[-25.86,4.52],[-19.85,4.52],[-19.85,14.86],[-20.47,14.86],
    [-20.87,15.13],[-25.86,15.13]],[[.99,.007,60.65],[-1.006,.001,14.55]]),
  capped([[17.78,-13.57],[18.29,-13.57],[18.29,-16.29],[24.23,-16.29],
    [24.23,-7.08],[22.61,-7.08],[22.61,-5.30],[18.29,-6.88],[17.78,-8.70]],
    [[1.175,.002,11.132],[-1.16,.002,60.382]]),
  capped([[17.82,7.37],[22.45,7.52],[24.02,7.60],[24.02,16.98],[18.11,16.98],
    [18.11,14.71],[17.82,14.69]],[[1.186,.002,10.87],[-1.18,-.002,60.812]]),
];

const chapels = [
  [+11.44,[-1.395,.013,59.989],[.013,-1.478,55.547],[.012,1.443,22.07]],
  [-10.54,[-1.387,.004,60.041],[-.011,1.463,54.317],[.008,-1.40,23.99]],
];
for(const [y,hip,outerSlope,innerSlope] of chapels){
  body.push(capped([[10.1,y-2.85],[14.28,y-2.75],[17.06,y-1.42],
    [19.02,y-.02],[17.82,y+1.85],[15.4,y+3.00],[10.1,y+2.6]],
    [hip,outerSlope,innerSlope]));
}

// De westtoren, hellende lijsten en piramidespits worden als één maas opgebouwd.
function loft(rings) {
  const size=rings[0].length;
  const tris=[];
  for(let i=0;i<rings.length-1;i++){
    const lo=i*size,hi=(i+1)*size;
    for(let k=0;k<size;k++){
      const n=(k+1)%size;
      tris.push(lo+k,lo+n,hi+n,lo+k,hi+n,hi+k);
    }
  }
  const last=(rings.length-1)*size;
  for(let k=1;k<size-1;k++) tris.push(0,k+1,k,last,last+k,last+k+1);
  return new Manifold(new Mesh({numProp:3,vertProperties:Float32Array.from(rings.flat(2)),
    triVerts:Uint32Array.from(tris)}));
}

function torenRing(cx,cy,hx,hy,nap) {
  return rectangle(cx-hx,cx+hx,cy-hy,cy+hy).map(([x,y])=>[x,y,z(nap)]);
}
const west = loft([
  [-24.59,.48,4.06,4.08,GROUND+BASE],[-24.59,.48,4.06,4.08,54.75],
  [-24.59,.48,4.26,4.29,55.08],[-24.59,.48,4.26,4.29,55.24],
  [-24.61,.48,3.98,4.01,55.38],[-24.62,.49,.36,.36,66.62],
  [-24.62,.49,.36,.36,66.75],[-24.62,.49,.58,.58,67.10],
  [-24.62,.49,.43,.43,67.55],[-24.62,.49,.18,.18,67.85],
].map(v=>torenRing(...v)));

function regularRing(cx,cy,radius,nap) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [cx+radius*Math.cos(a),cy+radius*Math.sin(a),z(nap)];
  });
}
const ruiter = loft([
  [1.71,47.71],[1.71,52.92],[1.92,53.21],[1.64,53.49],
  [1.46,54.15],[1.10,54.90],[.66,55.93],[.25,56.93],
].map(([r,n])=>regularRing(4.49,.51,r,n)));

function rebate(cx,cy,angle,width,low,spring,apex,depth,power=1) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/12;
    outline.push([half*Math.cos(t),z(spring+(apex-spring)*Math.sin(t)**power)]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.16,bevel=1.38;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,
      cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}

const recesses = [
  rebate(-28.67,.48,0,4.05,27.15,30.50,30.58,.65),
  rebate(-28.67,.48,0,3.35,32.24,36.03,38.71,.72,1.45),
  rebate(-28.67,.48,0,1.12,45.33,46.21,46.83,.43),
  ...[-1.77,.48,2.73].map(y=>rebate(-28.67,y,0,1.57,50.56,52.76,53.60,.55,.88)),
  ...[-26.90,-24.60,-22.30].flatMap(x=>[
    rebate(x,-3.61,Math.PI/2,1.56,50.54,52.77,53.61,.55),
    rebate(x,4.56,-Math.PI/2,1.56,50.54,52.77,53.61,.55),
    rebate(x,4.56,-Math.PI/2,1.06,43.01,44.24,44.77,.45),
  ]),
  ...[-15.72,-10.52,-5.62].flatMap(x=>[-1.30,0,1.30].flatMap(dx=>[
    rebate(x+dx,-13.43,Math.PI/2,.83,29.3,32.27,32.75,.34),
    rebate(x+dx,14.88,-Math.PI/2,.83,29.3,32.27,32.75,.34),
  ])),
  ...[-16.67,-12.61,-8.62,-4.98].flatMap(x=>[
    rebate(x,-8.01,Math.PI/2,1.07,35.65,37.35,38.04,.34,1.35),
    rebate(x,8.93,-Math.PI/2,1.07,35.65,37.35,38.04,.34,1.35),
  ]),
  ...[-2.25,-1.12,0,1.12,2.25].flatMap(y=>{
    const top=42.43-.78*Math.abs(y);
    return [
      rebate(4.50+y,-13.45,Math.PI/2,.88,31.28,top-1.02,top,.43,1.5),
      rebate(4.51+y,14.76,-Math.PI/2,.88,31.28,top-1.02,top,.43,1.5),
    ];
  }),
  ...[-1.66,.25,2.16].map(y=>rebate(23.27,y,Math.PI,1.05,31.21,
    38.32-.55*Math.abs(y-.25),39.14-.55*Math.abs(y-.25),.42,1.5)),
  ...[-12.52,-10.44,-8.15,9.33,11.41,13.49].map(y=>rebate(24.26,y,Math.PI,.97,
    28.72,31.21,31.34,.32)),
  ...[-8.64,-11.01,8.35,10.78,13.21].map(y=>rebate(-25.88,y,0,1.38,
    28.53,32.50,33.20,.38)),
];
for(let i=0;i<4;i++){
  const a=i*Math.PI/2;
  recesses.push(rebate(4.49+1.59*Math.cos(a),.51+1.59*Math.sin(a),a+Math.PI,
    .82,50.92,52.13,52.74,.44));
}
for(const v of [-1,1]){
  const y=v>0?14.74:-13.43,angle=-v*Math.PI/2;
  for(const [x,top] of [[2.77,44.64],[4.5,46.25],[6.23,44.64]])
    recesses.push(rebate(x,y,angle,.51,top-1.51,top-.24,top,.31));
}

const features=[];
for(const [x,w,y] of [[-13.31,.91,14.86],[-8.26,.91,14.86],[-13.37,.91,-13.42],[-8.01,.91,-13.42]]){
  const sign=Math.sign(y);
  const inward=y-sign*.30, outward=y+sign*.40;
  features.push(capped(rectangle(x-w/2,x+w/2,Math.min(inward,outward),Math.max(inward,outward)),
    [[0,-sign*.82,34.30+sign*y*.82]]));
}
for(const [x,aa,ab] of [[-3.63,39.14,39.20],[12.69,38.85,38.97]]){
  features.push(capped(rectangle(x-.42,x+.42,14.68,15.91),[[0,-.965,aa+15.10*.965]]));
  features.push(capped(rectangle(x-.42,x+.42,-14.69,-13.35),[[0,.965,ab+14.02*.965]]));
}

// De binnenhoeken onder de koordaken zijn gesloten bij de bouwnaad.
body.push(
  capped(rectangle(14.55,17.92,8.78,10.69),[[-1.395,.013,59.989]]),
  capped(rectangle(18.96,20.13,-6.73,-5),[[1.175,.002,11.132]]),
  capped(rectangle(16.22,18.10,-8.77,-7.85),[[-1.387,.004,60.041]]),
);

const church=union([...body,west,ruiter,...features]).subtract(union(recesses)).simplify(.001);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error("De Bijstandkerk moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Onze-Lieve-Vrouw van Bijstandkerk Baarle-Nassau",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-30.1,1.8],[-26.9,12.5],[-15,16.25],[-3.8,17.1],[12.7,17.4],
      [25.1,12],[25.3,-9.6],[2.5,-15.5],[-19,-14.35]],
    replacesBuildings:["NL.IMBAG.Pand.0744100000001351"],
    description:"Driebeukige neogotische kruiskerk uit 1877–1879, uitgebreid in 1932 en hersteld in 1957–1958. Met vierkante westtoren, kruisende zadeldaken, dakruiter en verdiept recht koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:49.22,spireTopNapM:67.85,lanternTopNapM:56.93},
    sources:[
      "https://bhic.nl/ontdekken/verhalen/de-onze-lieve-vrouwe-van-bijstandkerk-te-baarle-nassau",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/onze-lieve-vrouw-van-altijddurende-bijstandkerk-7/",
      "https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_van_Altijddurende_Bijstand_(Baarle-Nassau)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0744100000001351",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=PRINT_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const body=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
