// Sint-Remigiuskerk in Slenaken, rijksmonument 39266.
// De lengteas loopt vanaf het westportaal naar de driezijdige koorsluiting.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-remigiuskerk-slenaken";
const ORIGIN = [188534, 308789];
const DIRECTION = 31.18 * Math.PI / 180;
const AXIS = [Math.cos(DIRECTION), Math.sin(DIRECTION)];
const GROUND = 144.1317;
const BASE = -.5;
const z = nap => nap - GROUND;

// Lokale BAG-contour en koordakdelen uit 3D BAG (CC BY 4.0).
const SURVEY = {"footprint":[[9.6181,-10.338],[9.5977,-6.3503],[12.1831,-6.3369],[12.1342,2.4344],[9.5206,3.7554],[9.5452,6.8286],[-11.2902,6.81],[-11.2836,2.6449],[-11.5707,2.6457],[-11.562,-2.5995],[-11.315,-2.6239],[-11.2821,-6.8248],[3.9779,-6.8313],[3.9964,-10.3373]],
  "roofPatches":[{"id":111,"rings":[[[4.1584,-10.1849],[4.0008,-10.1924],[3.9856,-7.2623],[5.4309,-7.2941],[5.6605,-0.8362],[9.4763,-1.8104],[10.5135,-1.3172],[11.5377,-2.3367],[11.6542,-2.3663],[12.1617,-2.4952],[12.1642,-2.9427],[12.0709,-2.8674],[11.9658,-3.0083],[9.9966,-3.6027],[9.6412,-6.3501],[9.5977,-6.3503],[9.6181,-10.338],[4.1572,-10.3373]]],"plane":[-0.032895,0.445667,152.707425]},
    {"id":118,"rings":[[[9.7584,1.0777],[5.72,0.8671],[5.9311,6.8232],[9.5452,6.8258],[9.5206,3.7554],[11.4484,2.7811],[11.2521,2.4297],[10.0886,1.0942]]],"plane":[-0.062514,-0.540096,153.462511]},
    {"id":120,"rings":[[[11.9658,-3.0083],[12.0709,-2.8674],[12.1642,-2.9427],[12.1831,-6.3369],[9.6412,-6.3501],[9.9966,-3.6027]]],"plane":[-0.045069,-0.00211,147.064527]}]};
const FOOTPRINT = new CrossSection([ccw(SURVEY.footprint)]);

function roofed(outline, planes, mergeSeams = false) {
  let cross = new CrossSection([ccw(outline)]);
  if (mergeSeams) cross = cross.offset(.035, "Square").intersect(FOOTPRINT);
  const prism = Manifold.extrude(cross, z(171) - BASE).translate([0, 0, BASE]);
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism);
}

function loft(stages) {
  return union(stages.slice(1).map(([z1, last], i) => {
    const [z0, first] = stages[i];
    return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
  }));
}

function rectangle([x0, y0, x1, y1], inset = 0) {
  return rect(x0 + inset, y0 + inset, x1 - inset, y1 - inset);
}

function octagon([x, y], halfSize, chamfer) {
  return [
    [x-halfSize,y-halfSize+chamfer], [x-halfSize+chamfer,y-halfSize],
    [x+halfSize-chamfer,y-halfSize], [x+halfSize,y-halfSize+chamfer],
    [x+halfSize,y+halfSize-chamfer], [x+halfSize-chamfer,y+halfSize],
    [x-halfSize+chamfer,y+halfSize], [x-halfSize,y+halfSize-chamfer],
  ];
}

function archProfile(width, sill, spring, tip) {
  const r = width / 2;
  const outline = [[-r,z(sill)], [r,z(sill)]];
  for (let i=0; i<=14; i++) {
    const t = i*Math.PI/14;
    outline.push([r*Math.cos(t),z(spring+(tip-spring)*Math.sin(t))]);
  }
  return outline;
}

function recess(profile, depth, minHeight, x, y, inward) {
  const overlap = .045;
  const slope = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-slope,0,-overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1], z(minHeight))
    .rotate([0,0,inward]).translate([x,y,0]);
}

function arch(x,y,inward,width,sill,spring,tip,depth) {
  return recess(archProfile(width,sill,spring,tip),depth,sill+.012,x,y,inward);
}

function oculus(x,y,inward,width,height,depth) {
  return recess(circle([0,z(height)],width/2,20),depth,height-width/2+.011,x,y,inward);
}

function insetPanel(x,y,inward,width,sill,tip,depth) {
  return recess(rect(-width/2,z(sill),width/2,z(tip)),depth,sill+.012,x,y,inward);
}

function facadeAtEdge([x0,y0], [x1,y1]) {
  const [dx,dy] = [x1-x0,y1-y0];
  const length = Math.hypot(dx,dy);
  return [(x0+x1)/2+dy*.018/length, (y0+y1)/2-dx*.018/length, Math.atan2(dx,-dy)*180/Math.PI];
}

// Hoofdschip, met een puntgevel tegenover twee schilden rond de ingebouwde westtoren.
const NAVE = [[-11.27,-6.812], [5.74,-6.828], [5.75,6.83], [-11.28,6.812]];
const NAVE_SLOPES = [[.00248,-.88457,157.05342], [.00109,.89431,156.92724], [.789,-.005,159.97]];
const chorusHip = [-.95501,-.04306,162.29757];
const choirPlan = [[5.61,-2.61], [10.26,-2.91], [12.156,-1.62], [12.137,2.426],
  [9.522,3.765], [5.61,3.45]];
const choirPlanes = [[-.01691,-.86070,153.72852], [-.00220,.91431,153.54159], chorusHip];
const parts = [
  Manifold.extrude(FOOTPRINT.offset(-.003, "Square"),z(145.65)-BASE).translate([0,0,BASE]),
  roofed(NAVE,NAVE_SLOPES,true),
  roofed(choirPlan,choirPlanes,true),
];

// De afzonderlijke lagere dakvlakken van de doopkapel en sacristie lopen tegen het koor.
for (const { rings, plane } of SURVEY.roofPatches) parts.push(roofed(rings[0],[plane],true));
parts.push(
  roofed([[3.98,-10.337],[9.617,-10.333],[9.601,-6.35],[5.75,-6.34],[3.977,-6.56]],
    [[-.0329,.44567,152.70742]],true),
  roofed([[5.70,3.45],[9.52,3.75],[9.543,6.82],[5.72,6.82]], [[-.06251,-.54010,153.46251]],true),
);

// Het bakstenen schoorsteentje sluit aan op de lage zuidoostelijke aanbouw.
const chimney = [10.02,-3.98,10.70,-3.30];
parts.push(loft([[146.02,rectangle(chimney)],[150.88,rectangle(chimney)],
  [151.04,rectangle(chimney,-.075)],[151.10,rectangle(chimney,-.075)]]));

// Smalle waterlijst op een schuine onderkant langs beide lange gevels.
for (const side of [-1,1]) {
  const y = side>0 ? 6.811 : -6.809;
  const corners = [];
  for (const x of [-11.10,side>0?5.73:3.98]) {
    const h = Math.min(...NAVE_SLOPES.map(([a,b,c]) => a*x+b*y+c));
    corners.push([x,y-side*.18,z(h-.48)],[x,y-side*.18,z(h+.03)],[x,y+side*.21,z(h+.03)]);
  }
  parts.push(hull(corners));
}

// De mergelband en het cordon volgen de vierkante romp. De bovenkap versmalt
// sterk boven de licht uitgezwenkte, vierkante voet.
const TOWER = [-11.566,-2.596,-6.32,2.641];
const TOWER_EAVE = 161.93;
const SPIRE_TIP = 169.32;
const CENTER = [-8.98,.012];
const shape = inset => rectangle(TOWER,inset);
parts.push(
  prism(shape(.004),BASE,z(150.24)),
  loft([[150.19,shape(.018)],[150.69,shape(-.07)],[150.83,shape(.055)],[156.73,shape(.061)],
    [156.99,shape(-.053)],[157.13,shape(.095)],[161.39,shape(.095)],
    [TOWER_EAVE,shape(-.275)], [162.06,shape(-.269)],
    [162.56,octagon(CENTER,2.34,.57)],
    [162.98,octagon(CENTER,1.99,1.09)],
    [164.54,octagon(CENTER,1.49,.873)],
    [167.32,octagon(CENTER,.64,.374)],
    [SPIRE_TIP,octagon(CENTER,.263,.151)],
  ]),
);

// Het noordelijke missiekruis uit 1875 blijft met brede rug aan zijn gevel.
// Het luifeldakje is een onderdeel van het gevelreliëf.
const crossPosition = -3.09;
const crossPlan = (width, edge) => rect(crossPosition-width,6.651,crossPosition+width,edge);
parts.push(
  loft([[145.60,crossPlan(.15,6.73)],[145.96,crossPlan(.15,7.02)],[149.42,crossPlan(.15,7.02)]]),
  loft([[147.78,crossPlan(.55,6.760)],[148.19,crossPlan(.55,7.03)],[148.36,crossPlan(.55,7.03)]]),
  loft([[148.87,crossPlan(.77,6.74)],[149.57,crossPlan(.84,7.36)],[150.30,crossPlan(.06,7.29)]]),
);
// De wijzerplaat ligt als ondiep reliëf in de noordelijke leien dakvoet.
const dialHeight = 163.62;
const dialRoofEdge = nap => CENTER[1]+1.99-(nap-162.98)*.32;
const dial = [
  [-.71,.19,-.12], [-.43,.41,.035], [-.23,.57,.11], [0,.62,.135],
  [.23,.57,.135], [.43,.41,.115], [.60,.07,.07],
].map(([height,width,lip]) => {
  const nap = dialHeight+height;
  const edge = dialRoofEdge(nap);
  return [nap,rect(CENTER[0]-width,edge-.16,CENTER[0]+width,edge+lip)];
});
parts.push(loft(dial));
const cuts = [];
// Westportaal met dubbele boog, rond venster in beide terugliggende flankvelden,
// de ronde boog boven het portaal en de vier rechthoekige galmgaten.
cuts.push(
  arch(-11.575,.045,0,1.84,144.89,148.20,149.02,.42),
  arch(-11.37,.045,0,1.51,144.92,147.44,148.20,.49),
  arch(-11.569,.045,0,1.89,148.76,149.04,149.60,.31),
  arch(-11.516,.066,0,1.62,152.37,154.26,155.12,.62),
  oculus(-11.311,-4.58,0,1.15,148.08,.56),
  oculus(-11.312,4.62,0,1.15,148.08,.56),
);
for (const [x,y,inward] of [[-11.477,.024,0],[-6.406,.024,180],[-8.932,2.554,-90],[-8.932,-2.519,90]]) {
  cuts.push(insetPanel(x,y,inward,1.72,157.41,160.88,.85));
}

// Vier rondboogvensters aan iedere langszijde, met een omkadering als laag reliëf.
for (const side of [-1,1]) {
  for (const x of [-9.1,-5.22,-1.16,2.70]) {
    const y = side>0 ? 6.845 : -6.856;
    const inward = -90*side;
    cuts.push(arch(x,y,inward,1.77,146.93,149.17,150.02,.20));
    cuts.push(arch(x,y-side*.152,inward,1.50,147.04,149.13,149.87,.68));
  }
}

// Kleine ronde lichten in de oostgevel van het schip. De rechte sluitwand
// van het koor blijft blind. Datzelfde koor heeft in de schuine wanden twee rondbogen.
for (const y of [-1.12,1.15]) cuts.push(oculus(5.78,y,180,.68,154.83,.43));
for (const [a,b] of [[[10.26,-2.91],[12.156,-1.62]], [[12.137,2.426],[9.522,3.765]]]) {
  const [x,y,inward] = facadeAtEdge(a,b);
  cuts.push(arch(x,y,inward,1.43,146.51,149.18,150.13,.53));
}
cuts.push(arch(7.68,6.84,-90,1.43,145.88,148.03,148.90,.57));
for (const x of [5.45,8.05]) cuts.push(arch(x,-10.357,90,.98,145.06,146.46,147.17,.43));
cuts.push(insetPanel(12.169,-4.72,180,1.05,144.59,146.28,.47));

let solid = union(parts).subtract(union(cuts)).simplify(.003);
solid = union(solid.decompose().filter(part => part.volume()>.001)).simplify(.003);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Onbruikbare kerkgeometrie " + solid.status());
}

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Remigiuskerk Slenaken",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[10.509,-10.158],[12.839,-6.308],[-12.20,0],[-11.375,7.76],[4.316,7.615],[-5.7,-7.55],[7.762,-10.834],[13.0,-.1]],
    replacesBuildings: ["NL.IMBAG.Pand.1729100001031336"],
    description: "Driebeukige bakstenen hallenkerk met ingebouwde westtoren, ingesnoerde achtkante leien spits en driezijdig koor met noordelijke doopkapel en zuidelijke sacristie.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 157.02,
      towerCorniceNapM: TOWER_EAVE,
      towerRoofTipNapM: SPIRE_TIP,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/39266",
      "https://www.dbnl.org/tekst/agt_001zuid01_01/agt_001zuid01_01_0017.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/slenaken/remigius",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001031336",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG+".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
