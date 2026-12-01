// Sint-Amelbergabasiliek, Susteren. +X loopt van het westwerk naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-amelbergabasiliek-susteren";
const ORIGIN = [187511, 341376];
const AXIS = -22.68 * Math.PI / 180;
const GROUND = 31.585;
const BASE = -.64;
const CENTRE = 3.30;
const z = nap => nap - GROUND;

// Hoekpunten uit Kadaster BAG, CC BY 4.0. Dakvlakken naar 3D BAG en AHN5
// in dit lokale stelsel. Bovenkant van ieder bouwdeel volgt eigen dakvlakken.
function roofed(outline, planes, from = GROUND + BASE) {
  const high = prism(outline,z(from),z(68));
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },high);
}

const roofX = (v,nap,pitch) => [[0,pitch,nap-pitch*v],[0,-pitch,nap+pitch*v]];
const roofY = (u,nap,pitch) => [[pitch,0,nap-pitch*u],[-pitch,0,nap+pitch*u]];
const block = (x0,y0,x1,y1,h) => prism(rect(x0,y0,x1,y1),BASE,z(h));
function loft(lower, napLow, upper, napHigh) {
  return hull([...ring3(lower,z(napLow)), ...ring3(upper,z(napHigh))]);
}

function planOffset([left,south,right,north], delta) {
  return rect(left-delta,south-delta,right+delta,north+delta);
}

// Onder iedere lijst en uitstekende dakvoet loopt het metselwerk schuin uit.
function band(plan, level, width, tall=.36) {
  return loft(planOffset(plan,-.038),level-tall,planOffset(plan,width),level);
}

const WEST_WORK = [-24.485,-5.284,-18.854,11.925];
const TOWERS = [
  {plan:[-24.478,-5.285,-18.642,.305], centre:[-21.62,-2.490], tip:59.205},
  {plan:[-24.487,6.239,-18.754,11.920], centre:[-21.67,9.073], tip:59.112},
];
const parts = [];
// Het westwerk bestaat uit twee vierkante torenschachten en het lager
// gelegen tussenlid met een eigen dwars zadeldak.
parts.push(
  roofed(rect(-24.482,.218,-15.86,6.322),roofY(-20.410,49.59,.841)),
  band(WEST_WORK,41.83,.094,.36),
);
for (const { plan, centre: [x,y], tip } of TOWERS) {
  const [left,south,right,north] = plan;
  const eave = 54.145;
  parts.push(
    block(left,south,right,north,eave+.025),
    band(plan,46.006,.095,.34),
    band(plan,50.087,.11,.38),
    band(plan,eave,.184,.54),
    loft(planOffset(plan,.184),eave,rect(x-.48,y-.48,x+.48,y+.48),tip),
  );
}

// Rechte, hoge lichtbeuk en twee lage lessenaarskappen op hun BAG-lijnen.
const NAVE_S = -1.146;
const NAVE_N = 7.770;
const NAVE_LIGHT_ROOF = [[-.005875,.984442,42.224297],[.004632,-.968398,48.73289]];
parts.push(
  roofed(rect(-16.02,NAVE_S,4.087,NAVE_N),NAVE_LIGHT_ROOF),
  roofed(rect(-18.78,-4.542,.1,.36),[[-.000612,.501374,38.736417]]),
  roofed([[-18.82,6.11],[.044,6.11],[.044,11.494],[-18.82,11.305]],[[-.000731,-.541805,42.547367]]),
);

// Noord- en zuidtransept volgen één dwarse nok; de zuidlobby heeft een
// lagere aansluiting en de sacristie een eigen, versprongen zadeldak.
const TRANSEPT_U0 = -.244;
const TRANSEPT_U1 = 8.19;
const TRANSEPT_S = -8.67;
const TRANSEPT_N = 14.888;
const TRANSEPT_ROOF = roofY(3.916,45.515,.993);
parts.push(
  roofed(rect(TRANSEPT_U0,TRANSEPT_S,TRANSEPT_U1,TRANSEPT_N),TRANSEPT_ROOF),
  roofed([[-.318,-9.938],[-.018,-9.938],[-.018,-12.279],[7.802,-12.279],[7.812,-8.60],[-.318,-8.54]],[[.005271,.403942,39.679773]]),
  roofed([[7.707,-15.814],[14.354,-15.768],[14.361,-4.874],[7.67,-4.882]],[[.752708,.013605,29.970304],[-.745458,.001501,46.010532]]),
  roofed(rect(8.129,6.84,12.803,12.253),[[.014898,-.488049,41.724322]]),
  roofed([[7.98,-1.05],[7.99,-4.991],[13.012,-4.909],[13.012,-2.902],[13.81,-2.848],[13.78,.41],[8.12,.40]],[[-.020399,.436119,38.7618]]),
);

// Twee trappen in de beren aan de zuidelijke kruisarm blijven zichtbaar
// boven de lager aangebouwde entree, met schuine dekstenen.
for (const x of [.30,7.63]) {
  const foot = rect(x-.50,-9.285,x+.50,-8.34);
  const step = rect(x-.42,-9.03,x+.42,-8.34);
  const shoulder = rect(x-.34,-8.81,x+.34,-8.34);
  parts.push(
    prism(foot,BASE,z(36.79)),
    loft(foot,36.78,step,37.28),
    prism(step,z(37.27),z(38.26)),
    loft(step,38.25,shoulder,38.80),
    loft(shoulder,38.79,rect(x-.25,-8.640,x+.25,-8.34),39.65),
  );
}
const CHOIR_S = -1.06;
const CHOIR_N = 7.50;
const APSE_X = 12.94;
const APSE_Y = 3.44;
const APSE_R = 3.766;
const APSE_EAVE = 39.62;
const APSE_TOP = 43.20;
const apsePlan = (radius) => Array.from({length:25},(_,i) => {
  const angle = -Math.PI/2 + Math.PI*i/24;
  return [APSE_X + radius*Math.cos(angle),APSE_Y + radius*Math.sin(angle)];
});
const apseBase = [[APSE_X-.20,APSE_Y-APSE_R],...apsePlan(APSE_R),[APSE_X-.20,APSE_Y+APSE_R]];
const apseSkirt = [[APSE_X-.18,APSE_Y-APSE_R-.11],...apsePlan(APSE_R+.11),[APSE_X-.18,APSE_Y+APSE_R+.11]];
const apseShoulder = apseBase.map(([x,y]) => [APSE_X+.994*(x-APSE_X),APSE_Y+.994*(y-APSE_Y)]);
parts.push(
  roofed(rect(4.44,CHOIR_S,APSE_X+.005,CHOIR_N),[[-.013274,.977057,41.79789],[.025075,-.970924,48.024516]]),
  prism(apseBase,BASE,z(APSE_EAVE+.004)),
  loft(apseShoulder,APSE_EAVE-.47,apseSkirt,APSE_EAVE),
  loft(apseSkirt,APSE_EAVE,[[APSE_X-.015,APSE_Y]],APSE_TOP),
);

// De uitwendige krocht is een lager dwarsvolume met twee gevelkoppen en
// een eigen middenvoorsprong aan de oostgevel. Aansluitende lage daken
// lopen tegen de halfcirkel van de apsis aan.
const CRYPT_S = -2.825;
const CRYPT_N = 10.064;
const CRYPT_U = 18.59;
parts.push(
  roofed([[15.78,CRYPT_S],[21.495,-2.65],[21.562,CRYPT_N],[15.71,9.86]],roofY(CRYPT_U,36.825,.918)),
  roofed([[12.735,-2.90],[15.96,-2.825],[16.4,1.81],[13.08,1.92]],[[.006735,.008651,34.23056]]),
  roofed([[12.79,4.6],[15.91,4.59],[15.77,9.87],[12.79,9.79]],[[.010655,-.006189,34.1707]]),
  roofed([[19.77,1.745],[23.091,1.845],[23.008,5.808],[19.762,5.808]],roofX(3.623,36.421,.898)),
);

// Blokken zijn hier de gemeten gemetselde schoorsteen en kleine deksteen.
const VENT = [8.22,-7.56,9.27,-6.45];
parts.push(block(VENT[0],VENT[1],VENT[2],VENT[3],40.536));
const ventFoot = rect(8.22,-7.56,9.27,-6.45);
const ventCap = rect(8.31,-7.47,9.18,-6.54);
parts.push(loft(ventFoot,40.46,ventCap,40.888));
parts.push(block(7.74,-11.28,8.50,-10.54,38.65));

// Ronde blindnissen lopen naar binnen af, met een hellende bovenkant.
function arch(width,floor,spring,head,steps=12) {
  const shape = [[-width/2,z(floor)],[width/2,z(floor)]];
  for (let i=0;i<=steps;i++) {
    const angle = i*Math.PI/steps;
    shape.push([width/2*Math.cos(angle),z(spring+(head-spring)*Math.sin(angle))]);
  }
  return shape;
}

function niche(outline,[x,y],angle,depth,shear,floor) {
  const overlap = .070;
  const cut = Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-overlap,0,shear*overlap,1]);
  return cut.trimByPlane([0,0,1],z(floor-.013)).rotate([0,0,angle+180]).translate([x,y,0]);
}

const cuts = [];
function window(anchor,angle,width,floor,spring,top,depth=.32,shear=1.58) {
  cuts.push(niche(arch(width,floor,spring,top),anchor,angle,depth,shear,floor));
}

function slot(anchor,angle,width,floor,top,depth=.23) {
  cuts.push(niche(rect(-width/2,z(floor),width/2,z(top)),anchor,angle,depth,1.78,floor));
}

function blindPanel(anchor,angle,width,bays,floor,spring,top,depth=.174) {
  const outline = [[-width/2,z(floor)],[width/2,z(floor)]];
  const span = width/bays;
  for (let bay=0;bay<bays;bay++) {
    const middle = width/2 - span*(bay+.5);
    for (let i=bay===0 ? 0 : 1;i<=8;i++) {
      const a=i*Math.PI/8;
      outline.push([middle+span/2*Math.cos(a),z(spring+(top-spring)*Math.sin(a))]);
    }
  }
  cuts.push(niche(outline,anchor,angle,depth,1.90,floor));
}

function circle(anchor,angle,diameter,nap,depth=.22) {
  const ring = Array.from({length:28},(_,i) => {
    const a=2*Math.PI*i/28;
    return [diameter/2*Math.cos(a),z(nap+diameter/2*Math.sin(a))];
  });
  cuts.push(niche(ring,anchor,angle,depth,1.74,nap-diameter/2));
}

function pair([x,y],angle,sep,width,floor,spring,tip,depth=.37) {
  const a = angle*Math.PI/180;
  for (const n of [-sep/2,sep/2]) window([x-Math.sin(a)*n,y+Math.cos(a)*n],angle,width,floor,spring,tip,depth);
}

// Westfront: centraal portaal, rondboogvenster, biforium en wijzerplaat.
window([-24.483,CENTRE],180,2.34,31.70,34.79,35.87,.60,1.44);
window([-24.483,CENTRE],180,.975,38.16,39.64,40.18,.34);
pair([-24.483,CENTRE],180,.56,.47,42.025,43.32,43.64,.34);
circle([-24.483,CENTRE],180,.97,44.68,.22);
for (const y of [-2.49,9.07]) {
  window([-24.485,y],180,.565,33.47,34.49,34.83,.31);
  window([-24.485,y],180,.554,35.91,36.88,37.22,.31);
  slot([-24.485,y],180,.285,39.56,40.51,.24);
  slot([-24.485,y],180,.263,43.39,44.44,.24);
  blindPanel([-24.484,y],180,4.08,5,35.06,37.07,37.57,.14);
}
blindPanel([-24.484,CENTRE],180,5.12,6,36.95,37.21,37.66,.14);

// Vier zijden per toren. Beide galmgeledingen hebben een gekoppeld paar
// rondbogen en een verdiept, door lisenen omkaderd boogveld.
for (const {plan,centre:[x,y]} of TOWERS) {
  const [lo,bot,hi,top] = plan;
  for (const [anchor,angle] of [[[lo,y],180],[[hi,y],0],[[x,bot],270],[[x,top],90]]) {
    const innerFace = angle === (y < CENTRE ? 90 : 270);
    if (!innerFace) blindPanel(anchor,angle,4.54,5,46.22,49.20,49.63,.178);
    blindPanel(anchor,angle,4.54,5,50.31,53.08,53.53,.177);
    if (!innerFace) pair(anchor,angle,.51,.435,47.02,48.12,48.48,.37);
    pair(anchor,angle,.51,.435,51.15,52.26,52.59,.37);
    if (angle === 0 || angle === (y < CENTRE ? 270 : 90)) {
      slot(anchor,angle,.26,39.49,40.44,.23);
      slot(anchor,angle,.26,43.35,44.40,.23);
    }
  }
  const outer = y < CENTRE ? [x,bot] : [x,top];
  window(outer,y < CENTRE ? 270 : 90,.58,33.79,34.99,35.30,.26);
  window(outer,y < CENTRE ? 270 : 90,.58,36.04,37.21,37.57,.26);
  blindPanel(outer,y < CENTRE ? 270 : 90,3.98,3,35.64,37.40,37.72,.13);
}

// Langsgevels, zijingang en kruisarmen.
for (const x of [-14.45,-10.07,-5.72,-1.95]) {
  window([x,-4.542],270,.85,33.64,35.01,35.47,.36);
  window([x,11.305+(x+18.82)*.0106],90,.83,33.66,35.03,35.48,.36);
  if (x < -2.01) {
    window([x,NAVE_S],270,1.00,38.62,40.08,40.62,.39);
    window([x,NAVE_N],90,.94,38.71,40.16,40.67,.38);
  }
}
window([-1.96,NAVE_S],270,.90,38.68,40.07,40.58,.36);
window([-1.96,NAVE_N],90,.90,38.68,40.07,40.58,.36);
window([-17.86,-4.542],270,1.07,31.77,33.32,33.85,.35);
pair([-16.50,-4.542],270,.48,.37,32.20,33.26,33.55,.29);
for (const [y,heading] of [[TRANSEPT_S,270],[TRANSEPT_N,90]]) {
  pair([3.97,y],heading,2.11,1.13,36.17,39.23,39.92,.43);
  window([3.97,y],heading,.74,42.22,43.21,43.67,.27);
}
window([8.19,-5.47],0,.91,36.53,39.18,39.64,.35);
window([8.19,10.43],0,.94,37.67,39.28,39.91,.37);
window([-.244,-6.48],180,.86,37.58,39.54,40.02,.37);
window([-.244,10.58],180,.84,37.46,39.48,39.98,.37);

// Aan het koor liggen twee rondboogvensters per wand. De halfronde apsis
// heeft drie grote rondbogen met verdieping langs de lokale wandnormaal.
for (const x of [10.33,11.80]) {
  window([x,CHOIR_S],270,.90,38.33,40.02,40.60,.32);
  window([x,CHOIR_N],90,.90,38.36,40.02,40.62,.32);
}
for (const degrees of [-53,0,53]) {
  const a = degrees*Math.PI/180;
  window([APSE_X+APSE_R*Math.cos(a),APSE_Y+APSE_R*Math.sin(a)],degrees,1.40,36.23,38.11,38.82,.44);
}

// Kleine oostvensters in de lessenaaraansluitingen naast de apsis.
window([12.803,8.48],0,.73,34.49,35.42,35.84,.24,1.55);
window([13.801,-1.35],0,.76,34.63,35.69,36.10,.25,1.55);
// Sacristie en buitenkrocht. De lage vensters in de krocht blijven rond.
for (const y of [-13.48,-12.45,-11.42]) slot([14.357,y],0,.68,33.28,34.87,.23);
slot([14.357,-7.47],0,.43,33.33,34.74,.22);
window([3.32,-12.278],270,.64,33.21,34.11,34.43,.25);
for (const [y,angle] of [[CRYPT_S,270],[CRYPT_N,90]]) {
  window([CRYPT_U,y],angle,.59,34.95,35.53,35.84,.23);
  for (const x of [16.68,18.55,20.23]) window([x,y],angle,.75,32.33,33.04,33.40,.31);
  blindPanel([18.70,y],angle,5.21,8,33.65,33.76,34.14,.11);
}
for (const y of [-1.34,.23,7.23,8.73]) window([21.54,y],0,.94,32.27,33.19,33.62,.29);
for (const y of [-1.36,8.16]) blindPanel([21.54,y],0,2.60,5,33.76,33.83,34.13,.098);
window([23.049,3.68],0,1.03,31.89,33.13,33.68,.41);
window([23.049,3.68],0,.60,35.19,35.67,35.96,.28);
blindPanel([23.049,3.67],0,3.25,5,33.73,33.98,34.24,.104);

const shell = union(parts);
const solid = shell.subtract(union(cuts)).simplify(.0015);
const components = solid.decompose();
if (components.length !== 1 || solid.genus() !== 0 || solid.status() !== "NoError") {
  throw new Error(`De basiliek moet één gesloten volume vormen (${components.length}; genus ${solid.genus()}; ${solid.status()}).`);
}
components.forEach(component => component.delete());

const printScales = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Amelbergabasiliek Susteren",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-25,3],[-25,-5.5],[-19,12.4],[-14,-5.4],[-8,12.1],[4,15.3],[6,-13],[12,-16.2],[15,-11],[20,-3.4],[24,4],[10,13.2]],
    replacesBuildings: ["NL.IMBAG.Pand.1711100000017106"],
    description: "Romaanse kruisbasiliek met dubbel westwerk, rondboogfriezen en rondboogvensters, halfronde apsis, buitenkrocht en zuidelijke sacristie.",
    realWorld: {
      groundNapM: GROUND,
      naveRidgeNapM: 45.515,
      apseRoofTopNapM: APSE_TOP,
      towerTipsNapM: TOWERS.map(tower => tower.tip),
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34947",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/susteren/amelberga-basiliek",
      "https://commons.wikimedia.org/wiki/Category:Sint-Amelbergabasiliek,_Susteren",
      "https://www.museumstiftsusteren.nl/de-basiliek.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000017106",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = printScales.find(target => target !== scale);
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,`NederPrint ${SLUG} 1:${otherScale} mm Z-up`);
  await writeFile(path.join(dir,`${SLUG}-1-${otherScale}.stl`),buffer);
  const manifestPath = path.join(dir,`${SLUG}.json`);
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = printScales.map(target => `${SLUG}-1-${target}.stl`);
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
