// Mariakapel aan de Roosbergseweg in Bavel, in 1951 ingewijd.
// De lokale +X-as wijst naar de ingang in het noordwesten.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-bavel";
const ORIGIN = [116017.4,396948.8];
const YAW = 117.6 * Math.PI / 180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 6.919;
const BASE = -.43;
const GROUND_SAMPLES = [[2.6,0],[1.3,-1.9],[-.65,2.1],[-.65,-2.1]];
const RIDGE = 10.37;
const EAVE = 9.18;
const z=nap=>nap-GROUND;

// BGT overigbouwwerk G0758.2dc2d05d1ec6412ca2ee6c8c68a14d8a
// (PDOK, CC0). De actuele luchtfoto en de oude BAG-afdruk bevestigen
// de twee uitstekende penanten en de drie rechte koorwanden.
const WALL = [[-1.752,-.627],[-.905,-1.582],[2.069,-1.591],
  [2.072,1.567],[-.885,1.545],[-1.761,.626]];
const ROOF = [[-2.015,-.746],[-1.009,-1.807],[2.25,-1.788],
  [2.25,1.766],[-.99,1.767],[-2.028,.742]];

function cutAbove(solid,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return solid.trimByPlane([a/size,b/size,-1/size],-z(c)/size);
}
function fitRoof(solid,corners,pitch) {
  const e0=corners[0], e1=corners[1];
  const a=e1[0]-e0[0], b=e1[1]-e0[1];
  const size=Math.hypot(a,b);
  const inward=[-b/size,a/size];
  return cutAbove(solid,[pitch*inward[0],pitch*inward[1],
    EAVE-pitch*(inward[0]*e0[0]+inward[1]*e0[1])]);
}
const upper=hull([...ring3(WALL,z(EAVE-.37)),...ring3(ROOF,z(EAVE)),
  ...ring3(ROOF,z(RIDGE+.05))]);
const pitch=(RIDGE-EAVE)/1.777;
const roof=ROOF.reduce((part,edge,i)=>{
  if(i===2) return part;
  return fitRoof(part,[edge,ROOF[(i+1)%ROOF.length]],pitch);
},upper);

function facadeCut(profile,xy,rotation,depth,minNap,slope=1.30) {
  const overlap=.045;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}
function segment(width,bottom,spring,apex) {
  return [[-width/2,z(bottom)],[width/2,z(bottom)],
    ...Array.from({length:9},(_,i)=>{
      const x=1-i/4;
      return [x*width/2,z(spring+(apex-spring)*(1-x*x))];
    })];
}

// Doorlopend dak boven de penanten. De binnenzijde van de luifel loopt
// schuin naar de achterliggende gemetselde frontwand voor de print.
const porchTop=[[-1.183,z(9.56)],[-1.183,z(6.99)],[1.17,z(6.99)],
  [1.17,z(9.56)],[.45,z(9.78)],[0,z(9.875)],[-.45,z(9.78)]];
const porch=facadeCut(porchTop,[2.259,0],180,.66,7.01,2.1);
const door=facadeCut(segment(1.195,6.99,8.805,8.935),[1.61,0],180,.43,7.025,2.1);

function windowOnEdge(a,b) {
  const x=b[0]-a[0], y=b[1]-a[1];
  const xy=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  return facadeCut(segment(.49,7.90,8.62,8.716),xy,
    (Math.atan2(y,x)+Math.PI/2)*180/Math.PI,.17,7.93,1.38);
}
const windows=[windowOnEdge(WALL[0],WALL[1]),windowOnEdge(WALL[4],WALL[5])];

// Twee ondiepe uitsparingen geven het houten kapspant boven de portiek aan.
const trussRecesses=[-1,1].map(side=>facadeCut([
  [.13*side,z(9.99)],[.45*side,z(9.99)],[.13*side,z(10.18)]
],[2.274,0],180,.10,9.92,1.65));
const sill=prism(rect(1.15,-1.177,2.086,1.174),BASE,z(7.045));

const body=union([prism(WALL,BASE,z(EAVE+.005)),roof,sill])
  .subtract(union([porch,door,...windows,...trussRecesses]))
  .simplify(.0015);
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
    name:"Mariakapel (Bavel)",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:GROUND_SAMPLES,
    buildYear:1951,
    description:"Bakstenen Mariakapel uit 1951 aan de Roosbergseweg, met open voorportaal, segmentboog, drie koorwanden en een zadeldak met schild.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,eaveNapM:EAVE},
    sources:[
      "https://www.dorpsraadbavel.nl/post/het-kapelleke",
      "https://reliwiki.nl/index.php/Bavel,_Roosbergseweg_thv_27_-_Mariakapel",
      "https://bavel.info/extra_informatie/15%20Het_hart_van_de_baronie_breda_en_zes_dorpen_1930_1980.html",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/overigbouwwerk/items?bbox=4.8246,51.5599,4.8255,51.5604",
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
