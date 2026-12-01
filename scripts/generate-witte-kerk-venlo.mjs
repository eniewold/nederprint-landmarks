// Witte Kerk Venlo, voormalig parochiehuis en noodkerk van Jules Kayser (1949).
// +X volgt de lange kap naar de hoge oostelijke dwarsbouw.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "witte-kerk-venlo";
const ORIGIN = [209713,377384];
const ROTATION = 11.085 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 19.23;
const BASE = -.64;
const z = nap => nap - GROUND;

// BAG-grens van gemeenschapsgebouw en eigen lage aanbouwen. Nieuwbouw ernaast heeft eigen BAG.
const BAG = [[20.059, -7.99],
  [20.056, 9.509],
  [15.197, 9.509],
  [15.196, 12.678],
  [12.891, 12.671],
  [12.843, 9.965],
  [-7.306, 9.99],
  [-7.297, 12.76],
  [-15.232, 12.798],
  [-15.234, 11.889],
  [-15.242, 9.569],
  [-15.507, 9.57],
  [-15.508, 6.085],
  [-21.291, 6.086],
  [-21.292, -4.725],
  [-19.593, -4.772],
  [-19.573, -12.124],
  [-18.621, -12.123],
  [-12.517, -12.117],
  [-12.516, -13.477],
  [-12.109, -13.478],
  [12.85, -13.452],
  [12.911, -10.725],
  [12.977, -7.723],
  [18.025, -7.913],
  [20.059, -7.99]];

const bounds = prism(BAG,BASE,z(40));
function roofed(outline,planes) {
  return planes.reduce((part,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(40))).intersect(bounds);
}

const SCHIP = [[-13.55,-8.37],[12.89,-8.36],[14.47,-3.96],[14.43,9.99],[-13.55,9.99]];
const NAVE_PLANES = [[-.002,.892,35.390],[-.002,-.897,36.922]];
const main = roofed(SCHIP,NAVE_PLANES);
const highEastWing = roofed(rect(11.76,-4.18,20.06,5.48),[[1.231,.003,17.465],[-1.301,-.010,59.051]]);
const frontShoulders = [
  roofed(rect(12.76,-8.08,20.065,-3.75),[[-.001,.632,29.776]]),
  roofed(rect(12.83,5.24,20.065,9.91),[[-.010,-.626,30.974]]),
];
const westBlock = roofed(rect(-21.30,-5.43,-12.24,6.16),[[0,.890,33.608],[.001,-.909,35.046]]);
const westNorthTower = roofed(rect(-15.53,5.15,-11.78,10.06),
  [[.003,1.157,25.082],[-1.252,-.008,16.744],[-.008,-1.049,41.778],[1.402,-.04,53.732]]);
const westLowWing = roofed(rect(-19.60,-13.48,-11.19,-5.21),[[.807,-.006,41.589],[-.803,-.013,16.089]]);
const flatWings = [
  roofed(rect(-15.26,9.40,-3.48,12.81),[[-.015,.005,25.024]]),
  roofed(rect(-12.53,-13.49,13.01,-8.06),[[.001,-.004,22.468]]),
  roofed(rect(12.79,8.85,15.21,12.69),[[.023,.003,24.925]]),
];

function dormer(x,y,side) {
  const edgeY=y+side*.66;
  const innerY=y-side*.54;
  const plane=NAVE_PLANES[side>0?1:0];
  const roofAt=(u,v)=>plane[0]*u+plane[1]*v+plane[2];
  return hull([
    [x-.62,edgeY,z(roofAt(x,edgeY)-.24)],[x+.62,edgeY,z(roofAt(x,edgeY)-.24)],
    [x-.62,innerY,z(roofAt(x,innerY)-.24)],[x+.62,innerY,z(roofAt(x,innerY)-.24)],
    [x-.62,edgeY,z(roofAt(x,edgeY)+.73)],[x+.62,edgeY,z(roofAt(x,edgeY)+.73)],
    [x,edgeY,z(roofAt(x,edgeY)+1.15)],[x,innerY,z(roofAt(x,innerY)+.36)],
  ]);
}

function relief(cx,cy,angle,width,low,spring,apex,depth) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for (let i=0;i<=12;i++) {
    const a=i*Math.PI/12;
    outline.push([half*Math.cos(a),z(spring+(apex-spring)*Math.sin(a))]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.07,bevel=1.48;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0, 0,0,1,0, ix,iy,-bevel,0, cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}

const DORMER_X=[-8.74,-4.18,.40,4.92,9.48];
const details=[...DORMER_X.flatMap(x=>[dormer(x,-5.47,-1),dormer(x,6.62,1)])];
const recesses=[
  ...[-2.65,.39,3.48].map(y=>relief(20.056,y,Math.PI,2.52,21.3,30.20,30.52,.23)),
  ...[-2.62,.38,3.46].map(y=>relief(20.056,y,Math.PI,.89,31.53,32.20,32.27,.20)),
  ...[-8.75,-4.24,.25,4.68,9.16].map(x=>relief(x,9.976,-Math.PI/2,2.07,21.61,25.88,26.8,.24)),
  ...[-8.75,-4.24,.25,4.68,9.16].map(x=>relief(x,-8.365,Math.PI/2,1.95,23.36,26.3,26.94,.20)),
  relief(14.03,-4.18,Math.PI/2,.67,32.13,32.97,33.02,.16),
  ...[16.36,18.55].map(x=>relief(x,-4.18,Math.PI/2,.67,29.7,30.49,30.54,.18)),
  ...[-3.4,-.04,3.37].map(y=>relief(-21.292,y,0,.91,23.02,25.7,25.85,.21)),
  relief(-21.292,1.05,0,1.75,19.5,21.35,21.48,.21),
];

const whiteChurch = union([prism(BAG,BASE,z(22.18)),main,highEastWing,...frontShoulders,
  westBlock,westNorthTower,westLowWing,...flatWings,...details]).subtract(union(recesses)).simplify(.001);
if (whiteChurch.status() !== "NoError" || whiteChurch.decompose().length !== 1 || whiteChurch.genus() !== 0) {
  throw new Error("De Witte Kerk moet één gesloten volume vormen.");
}

const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",whiteChurch]],
  catalog: {
    name: "Witte Kerk Venlo",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[21.1,5.4],[21,-4.5],[20.7,-8.9],[14.7,-11.1],[12.7,-14.5],
      [-9.8,-14.5],[-22.1,-3.7],[-22.2,4.4],[-14.5,13.8],[5.5,11.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0983100000017489"],
    description: "Voormalige noodkerk en parochiehuis uit 1949 van Jules Kayser met samengestelde pannenkappen, rijen dakkapellen en getoogd gevelreliëf.",
    realWorld: {groundNapM: GROUND, heightEastWingNapM: 37.6},
    sources: [
      "https://www.venlo.nl/welstand-venlo-noord",
      "https://www.venlo.nl/de-witte-kerk",
      "https://www.facilicom.nl/facilicom-solutions/nieuws/opdracht-inspectie-venloos-vastgoed",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000017489",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=PRINT_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const body=whiteChurch.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
