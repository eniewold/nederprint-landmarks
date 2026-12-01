// Sint-Annakapel aan de Langeweg in Venray.
// De lokale +X-as wijst van de driezijdige sluiting naar de ingang.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-annakapel-venray";
const ORIGIN = [195505,392790];
const ANGLE = 121.61*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 25.6281;
const BASE = -.43;
const FRONT = 2.025;
const CENTRE = .440;
const RIDGE = 29.61;
const GABLE_TOP = 29.841;
const z = nap => nap-GROUND;

const plan = [[FRONT,-1.004],[FRONT,1.884],[-1.115,1.884],[-2.416,.901],
  [-2.416,.041],[-1.125,-1.004]];
const roofEaves=27.766;
const hipPoint=[-1.251,CENTRE];
function roofPlane(a,b,peak) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const nx=-dy/length,ny=dx/length;
  const inward=nx*(peak[0]-a[0])+ny*(peak[1]-a[1]);
  const rise=(RIDGE-roofEaves)/inward;
  return [rise*nx,rise*ny,roofEaves-rise*(nx*a[0]+ny*a[1])];
}
// Dit zijn twee doorgaande leivlakken en drie zelfstandige koorschilden.
const planes = [roofPlane(plan[1],plan[2],hipPoint),
  roofPlane(plan[5],plan[0],hipPoint),
  ...[2,3,4].map(i=>roofPlane(plan[i],plan[i+1],hipPoint))];
function roofAt(x,y) {
  return Math.min(...planes.map(([a,b,c])=>a*x+b*y+c));
}
const body=planes.reduce((solid,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(plan,BASE,z(31)));

function alongRidge(profile,x0,x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]),x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

// De licht geknikte schoudergevel staat voor de leien kap. Beide lage
// schouders lopen door tot de voorste diagonale steunberen.
const gableShoulder=28.547;
const gableSlope=[[1.441,gableShoulder],[1.092,gableShoulder],
  [1.009,gableShoulder-.031],[.931,gableShoulder+.095],[.283,GABLE_TOP-.035],[.273,GABLE_TOP]];
const gableProfile=[[CENTRE-1.441,z(26.87)],[CENTRE+1.441,z(26.87)],
  ...gableSlope.map(([y,h])=>[CENTRE+y,z(h)]),
  ...[...gableSlope].reverse().map(([y,h])=>[CENTRE-y,z(h)])];
const gable=alongRidge(gableProfile,1.544,FRONT);

const parts=[body,gable];
// De leesbare leirand volgt de gemeten hoofdhellingen. Het onderste
// buitenvlak vertrekt binnen het muurvlak en helt mee met de dakvoet.
for(let i=1;i<plan.length;i++) {
  const a=plan[i], b=plan[(i+1)%plan.length];
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const nx=dy/length,ny=-dx/length;
  const ribbon=[a,b].flatMap(([x,y])=>{
    const eave=roofAt(x,y);
    return [[x-.027*nx,y-.027*ny,z(eave-.305)],
      [x+.088*nx,y+.088*ny,z(eave-.155)],
      [x+.088*nx,y+.088*ny,z(eave-.081)],
      [x-.093*nx,y-.093*ny,z(eave+.126)]];
  });
  parts.push(hull(ribbon));
}

// Deze funderingen volgen de zes werkelijke inspringingen en uitsprongen
// van BAG. De vier achterste beren onderscheppen de schuine koormuren.
const frontPiers=[[[1.718,-.947],[2.025,-1.198],[2.280,-.918],[2.021,-.683]],
  [[2.03,1.612],[2.294,1.852],[2.047,2.124],[1.726,1.884]]];
const backPiers=[
  [[-1.028,1.819],[-1.275,2.212],[-1.605,2.056],[-1.412,1.684]],
  [[-2.165,1.162],[-2.523,1.421],[-2.723,1.098],[-2.367,.854]],
  [[-2.345,.101],[-2.681,-.192],[-2.468,-.495],[-2.123,-.268]],
  [[-1.427,-.851],[-1.59,-1.233],[-1.255,-1.367],[-1.087,-.976]],
];
for(const [i,pier] of frontPiers.entries()) {
  const towardWall = i===0 ? [1.976,-.819] : [1.976,1.703];
  const small=pier.map(([x,y])=>[towardWall[0]+(x-towardWall[0])*.66,
    towardWall[1]+(y-towardWall[1])*.66]);
  parts.push(prism(pier,BASE,z(27.231)));
  parts.push(hull([...ring3(pier,z(27.213)),...ring3(small,z(27.617))]));
  parts.push(prism(small,z(27.609),z(28.545)));
}
for(const pier of backPiers) {
  const start=[pier[0],pier[3]];
  const roofAttachment=start.map(([x,y])=>[x*.996,y*.996]);
  parts.push(prism(pier,BASE,z(27.443)));
  const slope=hull([...ring3(pier,z(27.42)),...roofAttachment.map(([x,y])=>[x,y,z(27.80)])]);
  parts.push(slope);
}

// Het hardstenen portaal heeft twee blind teruglopende openingen rond
// de overdekte latei. De bovenopening bewaart het gelobde spitsboogprofiel.
const frameOut=.133;
const lowerSill=25.684;
const sillZ=z(lowerSill);
const stoneFrame=[[-.756,0.07],[.756,.07],[.756,2.02],[.615,2.13],
  [.59,2.42],[.38,2.69],[.204,2.844],[0,2.956],[-.204,2.844],
  [-.38,2.69],[-.59,2.42],[-.615,2.13],[-.756,2.02]]
  .map(([y,h])=>[CENTRE+y,h]);
parts.push(alongRidge(stoneFrame,FRONT-.09,FRONT+frameOut));
parts.push(hull([...ring3(rect(FRONT-.09,CENTRE-.756,FRONT-.02,CENTRE+.756),-.139),
  ...ring3(rect(FRONT-.09,CENTRE-.756,FRONT+frameOut,CENTRE+.756),.061),
  ...ring3(rect(FRONT-.09,CENTRE-.756,FRONT+frameOut,CENTRE+.756),.101)]));
parts.push(hull([...ring3(rect(FRONT-.04,CENTRE-.836,FRONT-.010,CENTRE+.836),1.745),
  ...ring3(rect(FRONT-.04,CENTRE-.836,FRONT+.179,CENTRE+.836),1.993),
  ...ring3(rect(FRONT-.04,CENTRE-.836,FRONT+.179,CENTRE+.836),2.108)]));
parts.push(hull([...ring3(rect(FRONT-.11,CENTRE-.669,FRONT+.02,CENTRE+.669),BASE),
  ...ring3(rect(FRONT-.11,CENTRE-.669,FRONT+.199,CENTRE+.669),sillZ+.011)]));

function recess(profile,depth,sill) {
  const face=FRONT+frameOut, outside=.083, taper=1.28;
  return alongRidge(profile.map(([y,h])=>[y,h]),0,depth+outside)
    .transform([-1,0,-taper,0, 0,-1,0,0, 0,0,1,0, face+outside,CENTRE,taper*outside,1])
    .trimByPlane([0,0,1],sill);
}
const lowerProfile=[[-.527,sillZ],[.527,sillZ],[.527,2.005],[-.527,2.005]];
const upperProfile=[[-.586,2.102],[.586,2.102],[.573,2.251],[.530,2.341],
  [.454,2.395],[.386,2.410],[.355,2.553],[.280,2.680],[.166,2.785],[0,2.873],
  [-.166,2.785],[-.280,2.680],[-.355,2.553],[-.386,2.410],[-.454,2.395],[-.530,2.341],[-.573,2.251]];
const chapel=union(parts).subtract(union([recess(lowerProfile,.507,sillZ),
  recess(upperProfile,.398,2.102)])).simplify(.00065);
if(chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  const parts=chapel.decompose().map(part=>({volume:part.volume(),bounds:part.boundingBox()}));
  throw new Error(`Ongesloten volume ${chapel.status()} genus ${chapel.genus()} ${JSON.stringify(parts)}`);
}

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Sint-Annakapel Venray",origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[2.65,.43],[2.43,-.45],[2.65,-1.23],[2.67,1.95],[-1.42,-1.72],[0,-1.34],
      [.94,-1.34],[-3.01,.31],[-3.01,.99],[-2.47,1.90],[-1.4,2.44],[-.2,2.44],[1,2.44],[1.6,2.51]],
    replacesBuildings:["NL.IMBAG.Pand.0984100000415302"],
    description:"Sint-Annakapel aan de Langeweg met leien koorschild, verhoogde schoudergevel en neogotisch portaal.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,frontGableTopNapM:GABLE_TOP},
    sources:[
      "https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2018-19899/1/bijlage/exb-2018-19899.pdf#page=1",
      "https://kruisenenkapellenvenray.nl/directory/st-annakapel-langeweg-venray/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/venray/annakapel-venray-langeweg",
      "https://commons.wikimedia.org/wiki/File:Veldkapel%2C_Langeweg-Kennedystraat_(Venray).jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000415302",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
if(flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const factor=scale/100;
  const file=`${SLUG}-1-100.stl`;
  const solid=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(solid,`NederPrint ${SLUG} 1:100 mm Z-up`);
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,`${SLUG}.json`);
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[`${SLUG}-1-1000.stl`,file];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
