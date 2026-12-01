// Grote Kerk in 's-Hertogenbosch (Jan de Greef, 1818–1821), rijksmonument 21600.
// RD-assen: +X langs de Kerkstraat van de voorgevel naar de achtergevel. Dakvlakken in NAP.
import Module from "manifold-3d";
import { Manifold, CrossSection, ccw, flag, hull, prism, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const wasm=await Module();
wasm.setup();
const {Mesh}=wasm;

const SLUG = "grote-kerk-s-hertogenbosch";
const ORIGIN = [149349,411097];
const AXIS = [Math.cos(82.07*Math.PI/180),Math.sin(82.07*Math.PI/180)];
const GROUND = 6.98;
const BASE = -.46;
const z = nap => nap-GROUND;

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function capped(part, roof) {
  return roof.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(part,BASE,z(42)));
}

const nave = capped(rectangle(-20.22,20.18,-7.11,6.76),[
  [.009,.985,31.29],[.007,-.989,30.77],[.990,0,44.064],[-.995,.004,44.449]
]);
const transept = capped(rectangle(-6.97,6.94,-13.21,12.58),[
  [1,.029,30.90],[-1,.023,31.15],[.002,.978,37.05],[-.001,-.988,36.62]
]);
const wings = [];
for (const [x0,x1,y0,y1,roof] of [
  [-18.46,-6.69,-12.43,-6.91,[[0,.355,20.98]]],
  [6.79,18.42,-12.43,-6.91,[[0,.355,20.98]]],
  [-18.38,-6.79,6.69,11.86,[[.007,-.285,20.08]]],
  [6.82,18.36,6.69,11.92,[[-.001,-.274,19.94]]],
]) wings.push(capped(rectangle(x0,x1,y0,y1),roof));

function ring(cx,cy,sx,sy,corner,nap) {
  return [[-sx+corner,-sy],[sx-corner,-sy],[sx,-sy+corner],[sx,sy-corner],
    [sx-corner,sy],[-sx+corner,sy],[-sx,sy-corner],[-sx,-sy+corner]].map(([x,y])=>[x+cx,y+cy,z(nap)]);
}

const towerPart=(sx,sy,corner,nap)=>ring(.02,-.24,sx,sy,corner,nap);
// Eén omhullende voor de achtkantige trommel, lijsten en koepel.
const towerProfiles = [
  [2.62,2.50,.34,28.30],[2.62,2.50,.34,32.59],
  [2.97,2.84,.50,33.02],[2.97,2.84,.50,33.32],[2.22,2.16,.60,33.78],
  [1.94,1.90,.58,34.02],[1.94,1.90,.58,35.81],
  [2.19,2.14,.65,36.14],[1.99,1.93,.62,36.48],
  [1.52,1.48,.46,37.45],[.87,.86,.27,38.52],[.39,.40,.12,39.12],
];
const rings=towerProfiles.map(p=>towerPart(...p));
const positions=rings.flat(2);
const triangles=[];
for(let i=0;i<rings.length-1;i++){
  const lower=i*8, upper=(i+1)*8;
  for(let j=0;j<8;j++){
    const next=(j+1)%8;
    triangles.push(lower+j,lower+next,upper+next,lower+j,upper+next,upper+j);
  }
}
const topIndex=(rings.length-1)*8;
for(let j=1;j<7;j++) triangles.push(0,j+1,j,topIndex,topIndex+j,topIndex+j+1);
const tower = new Manifold(new Mesh({
  numProp:3,vertProperties:Float32Array.from(positions),triVerts:Uint32Array.from(triangles),
}));

function rebate(cx,cy,angle,width,low,spring,apex,depth) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for(let i=0;i<=12;i++) {
    const t=i*Math.PI/12;
    outline.push([half*Math.cos(t),z(spring+(apex-spring)*Math.sin(t))]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.12,bevel=1.38;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,
      cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}
const recesses = [
  rebate(-20.24,-.25,0,7.2,17.92,17.95,21.60,.55),
  rebate(-20.44,-.25,0,3.8,7.38,14.4,14.40,.56),
  rebate(-20.46,-.25,0,2.45,7.40,13.50,13.50,.82),
  rebate(20.20,-.26,Math.PI,6.1,17.39,17.45,20.44,.39),
  rebate(20.20,-.25,Math.PI,2.38,7.16,12.75,12.75,.38),
  rebate(-.06,-13.24,Math.PI/2,7.63,17.36,17.40,21.27,.52),
  rebate(-.08,12.61,-Math.PI/2,7.68,17.51,17.55,21.41,.49),
  rebate(.01,-13.36,Math.PI/2,2.61,7.18,13.18,13.18,.54),
  rebate(-.09,12.76,-Math.PI/2,2.52,7.12,12.14,12.14,.46),
  ...[-13.55,13.55].flatMap(x=>[
    rebate(x,-12.44,Math.PI/2,3.44,8.48,14.28,14.28,.39),
    rebate(x,11.91,-Math.PI/2,3.44,8.48,14.28,14.28,.39),
  ]),
  ...[-13.55,13.55].flatMap(x=>[
    rebate(x,-7.14,Math.PI/2,5.15,19.67,19.70,22.63,.43),
    rebate(x,6.78,-Math.PI/2,5.15,19.87,19.90,22.67,.43),
  ]),
];
for(let i=0;i<4;i++){
  const a=i*Math.PI/2;
  recesses.push(rebate(.02+1.94*Math.cos(a),-.24+1.90*Math.sin(a),a+Math.PI,1.72,34.12,35.06,35.62,.49));
}

const details = [];
// Afgeschuinde kroonlijst en pilasters van de oorspronkelijke Waterstaatsgevels.
for(const [x0,x1,y0,y1,nap0,nap1] of [
  [-20.44,-19.98,-6.96,6.66,22.19,23.12],[19.95,20.42,-6.91,6.73,22.15,23.08],
  [-6.91,6.90,-13.41,-12.98,22.14,23.23],[-6.84,6.80,12.31,12.87,22.15,23.20],
]) {
  const inner=rectangle(
    Math.max(x0+.1,-20.215),Math.min(x1-.1,20.175),
    Math.max(y0+.1,-13.205),Math.min(y1-.1,12.575),
  );
  details.push(hull([...inner.map(([x,y])=>[x,y,z(nap0)]),...rectangle(x0,x1,y0,y1).map(([x,y])=>[x,y,z(nap1)])]));
}
for(const y of [-6.80,6.44]) details.push(prism(rectangle(-20.40,-20.07,y-.47,y+.47),BASE,z(22.33)));
for(const x of [-6.28,6.30]) {
  details.push(prism(rectangle(x-.47,x+.47,-13.33,-13.00),BASE,z(22.34)));
  details.push(prism(rectangle(x-.47,x+.47,12.44,12.84),BASE,z(22.34)));
}
for(const [far,hi] of [[-21.62,7.22],[-21.08,7.38],[-20.66,7.54]]) {
  details.push(prism(rectangle(far,-20.02,-4.46,4.08),BASE,z(hi)));
}

const church=union([nave,transept,...wings,tower,...details]).subtract(union(recesses)).simplify(.001);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error("De Grote Kerk moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Grote Kerk ’s-Hertogenbosch",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-22.3,-4.9],[-22.3,4.7],[-12.4,-13.9],[-4.8,-14.5],[4.5,-14.5],
      [-4.3,14.1],[4.4,13.9],[13.2,13.4]],
    replacesBuildings:["NL.IMBAG.Pand.0796100000256181"],
    description:"Waterstaatskerk uit 1818–1821 naar ontwerp van Jan de Greef met kruisende schilddaken, lage hoekvleugels, thermenvensters en een vieringslantaarn met koepeltje.",
    realWorld:{groundNapM:GROUND,ridgeNapM:31.13,lanternTopNapM:39.12},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21600",
      "https://pgdenbosch.nl/de-grote-kerk/het-gebouw/",
      "https://www.bossche-encyclopedie.nl/overig/kerken/grote%20kerk.htm",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(%27s-Hertogenbosch)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000256181",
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
