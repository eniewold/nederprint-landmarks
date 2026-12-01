// Sint-Catharinakerk, Ulestraten. De lokale X-as volgt het schip
// van de vierkante westtoren naar het driezijdig gesloten koor.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-catharinakerk-ulestraten";
const ORIGIN = [182936, 324118];
const AXIS = 31.8 * Math.PI / 180;
const GROUND = 109.27;
const BASE = -.35;
const SPIRE_TIP = 149.45;
const EAVE_TOWER = 132.83;
const TOWER = [-17.32, .09];
const z = nap => nap - GROUND;

function aboveGround(plan, low, high) {
  return prism(plan, z(low), z(high));
}

function loft(first, floor, last, ceiling) {
  return hull([...ring3(first, z(floor)), ...ring3(last, z(ceiling))]);
}

function roof(plan, ...planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  }, prism(plan, BASE, z(160)));
}

function ridgeX(y, peak, pitchSouth, pitchNorth = pitchSouth) {
  return [[0,pitchSouth,peak-pitchSouth*y],[0,-pitchNorth,peak+pitchNorth*y]];
}

function facade(profile, depth, x, y, angle, rise) {
  const section = new CrossSection([ccw(profile.map(([v,nap]) => [v,z(nap)]))]);
  return Manifold.extrude(section,depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-rise,0,0,0,0,1])
    .rotate([0,0,angle]).translate([x,y,0]);
}

function arch(width, floor, spring, tip, pointed) {
  const half = width/2;
  const outline = [[-half,floor],[half,floor]];
  for (let i=0; i<=14; i++) {
    const angle = i*Math.PI/14;
    const rise = pointed ? (1-Math.abs(Math.cos(angle)))**.68 : Math.sin(angle);
    outline.push([half*Math.cos(angle),spring+(tip-spring)*rise]);
  }
  return outline;
}

function lancet(at, width, floor, spring, top, depth, pointed = true) {
  return facade(arch(width,floor-.13,spring,top,pointed),depth,...at,1.10)
    .trimByPlane([0,0,1],z(floor));
}

function clock(at, radius, height, depth) {
  return facade(circle([0,height],radius,24),depth,...at,1.15);
}

function shiftOnFacade([x,y,angle], distance) {
  const radians = angle*Math.PI/180;
  return [x-distance*Math.sin(radians),y+distance*Math.cos(radians),angle];
}

function edgeLancet(first, last) {
  const dx = last[0]-first[0], dy = last[1]-first[1];
  const length = Math.hypot(dx,dy);
  return [(first[0]+last[0])/2+.075*dy/length,(first[1]+last[1])/2-.075*dx/length,
    Math.atan2(dx,-dy)*180/Math.PI];
}

const measured = measuredGeometry();
const parts = [prism(measured.footprint, BASE, z(112.06))];
const cuts = [];
const faces = new Map(measured.roofPatches.map(patch => [patch.id,patch]));
function addRoofs(ids, correction = 0) {
  for (const id of ids) {
    const {rings,plane:[a,b,c]} = faces.get(id);
    for (const ring of rings) parts.push(roof(ring,[a,b,c+correction]));
  }
}

// Basilicale opstand. Het hoge schip heeft een doorlopende nok en
// twee rechte lichtbeuken boven de lessenaarsdaken van de zijbeuken.
parts.push(
  roof(rect(-15.53,-4.43,13.61,4.22), ...ridgeX(.10,127.51,1.375,1.385)),
  roof(rect(-12.15,-7.77,9.58,-4.18),[0,.535,121.13]),
  roof(rect(-12.19,3.98,9.54,8.03),[0,-.535,121.14]),
);
addRoofs([159,173]); // schuine koppen van de zijbeuken bij de westtoren
addRoofs([165,166,167]); // schilddak van de noordelijke sacristie
addRoofs([160],.06); // lage zuidelijke aanbouw
addRoofs([164,169]); // schildvlakken van de veelhoekige doopkapel

// Twee traveeën vóór de driezijdige sluiting. De drie eindvlakken
// komen op dezelfde doorgaande nok uit.
const choirWalls = [[8.9,-4.42],[15.25,-4.30],[17.71,-1.30],[17.72,1.49],
  [15.25,4.28],[8.9,4.20]];
parts.push(roof(choirWalls,
  ...ridgeX(.10,127.50,1.375,1.385),
  [-1.25,.555,144.50],[-1.064,-.82,141.85],[-1.39,0,146.40],
));

function sidePier(x, wall, side, top, width, reach) {
  const plan = (half, extension) => {
    const a=wall-side*.16,b=wall+side*extension;
    return rect(x-half,Math.min(a,b),x+half,Math.max(a,b));
  };
  const firstShoulder = top - 1.91;
  const secondShoulder = top - .57;
  const foot = plan(width/2,reach);
  const pier = plan(width/2,reach*.64);
  return union([
    aboveGround(foot,GROUND+BASE,firstShoulder+.03),
    loft(foot,firstShoulder,pier,firstShoulder+.53),
    aboveGround(pier,firstShoulder+.51,secondShoulder+.02),
    loft(pier,secondShoulder,plan(width/2,.12),top),
  ]);
}

const aisleWindows = [-7.17,-2.61,1.93,6.53];
const upperWindows = [-11.35,-6.83,-2.32,2.18,6.76];
for (const side of [-1,1]) {
  const aisle = side < 0 ? -7.76 : 7.99;
  const wall = side < 0 ? -4.46 : 4.25;
  for (const x of aisleWindows) {
    cuts.push(lancet([x,aisle+side*.12,-90*side],1.75,112.34,115.10,116.19,.51));
  }
  const corner = side < 0
    ? edgeLancet([-14.82,-4.03],[-12.11,-7.71])
    : edgeLancet([-12.08,7.95],[-14.85,4.27]);
  cuts.push(lancet(corner,1.46,112.42,115.00,116.10,.42));
  for (const x of upperWindows) {
    cuts.push(lancet([x,wall,-90*side],1.80,118.81,120.24,121.57,.42));
  }
  for (const x of [-9.39,-4.88,-.37,4.12,9.00]) {
    const centreBlock = x > -5 && x < 0;
    parts.push(sidePier(x,aisle+side*.005,side,116.15,.74,centreBlock?1.05:.94));
  }
  for (const x of [-9.11,-4.59,-.07,4.49]) {
    parts.push(sidePier(x,wall-side*.01,side,121.57,.64,.44)
      .trimByPlane([0,0,1],z(118.41)));
  }
  const plinth = rect(-4.81,Math.min(aisle-side*.05,aisle+side*.97),
    -.41,Math.max(aisle-side*.05,aisle+side*.97));
  parts.push(aboveGround(plinth,GROUND+BASE,112.45));
}

// Drie hoge koorvensters rond de sluiting en twee vensters per lange gevel.
for (const [first,last] of [
  [[15.23,-4.27],[17.70,-1.30]],[[17.71,-1.30],[17.72,1.49]],
  [[17.72,1.49],[15.26,4.27]],[[15.24,4.26],[12.50,4.22]],
  [[12.10,4.22],[9.46,4.20]],[[9.46,-4.45],[12.10,-4.39]],
  [[12.52,-4.39],[15.24,-4.31]],
]) {
  cuts.push(lancet(edgeLancet(first,last),1.69,113.78,119.30,121.33,.47));
}
for (const [x,y,angle] of [
  [15.39,-4.08,22],[17.61,-1.86,21],[17.63,2.08,-25],[15.38,4.24,-21],
  [12.42,-4.38,0],[12.41,4.19,0],
]) {
  const side=Math.sign(y);
  const pier=sidePier(0,0,side,121.63,.69,.97).rotate([0,0,angle]);
  parts.push(pier.translate([x,y,0]));
}
cuts.push(
  lancet([16.705,6.98,180],1.34,110.30,112.31,113.13,.37,false),
  lancet([16.704,5.51,180],.68,111.22,112.36,112.74,.34,false),
  lancet([16.691,8.49,180],.68,111.22,112.36,112.74,.34,false),
  lancet([10.06,-7.72,90],.78,110.80,112.06,112.45,.38,false),
  lancet([13.92,-7.696,90],1.22,110.39,111.95,112.40,.38,false),
);
for (const x of [10.26,12.24,14.22]) {
  cuts.push(lancet([x,9.28,-90],.76,111.06,112.26,112.69,.40,false));
}

// De vier geledingen van de westtoren zijn een metselwerkromp met
// gemeten kroonlijsthoogte, aflopende lijsten en een zelfstandige kap.
const towerWall = rect(-20.125,-2.656,-14.53,2.89);
parts.push(aboveGround(towerWall, GROUND+BASE, EAVE_TOWER));
for (const [level,breadth] of [[117.30,.16],[122.72,.15],[127.94,.17],[132.63,.27]]) {
  parts.push(loft(rect(-20.105,-2.638,-14.552,2.869),level-.33,
    rect(-20.125-breadth,-2.656-breadth,-14.53+breadth,2.89+breadth),level));
}
const squareCap = rect(-20.433,-2.957,-14.208,3.127);
const octCap = apothem => circle(TOWER,apothem/Math.cos(Math.PI/8),8,Math.PI/8);
parts.push(
  loft(towerWall,EAVE_TOWER-.52,squareCap,EAVE_TOWER-.15),
  loft(squareCap,EAVE_TOWER-.15,squareCap,EAVE_TOWER),
  loft(squareCap,EAVE_TOWER-.075,octCap(1.71),134.67),
  loft(octCap(1.71),134.60,octCap(.315),SPIRE_TIP),
);

cuts.push(
  lancet([-20.18,.106,0],1.94,110.65,113.13,115.43,.57),
  lancet([-20.18,.106,0],1.66,117.36,119.97,121.49,.47),
  lancet([-17.32,2.94,-90],1.59,117.38,119.96,121.48,.46),
);
for (const at of [[-20.15,.105,0],[-14.48,.105,180],[-17.32,2.932,-90],[-17.32,-2.700,90]]) {
  for (const distance of [-.94,.94]) {
    cuts.push(lancet(shiftOnFacade(at,distance),1.22,122.78,126.01,127.07,.42));
    cuts.push(lancet(shiftOnFacade(at,distance),1.21,128.08,130.23,131.21,.53));
  }
  cuts.push(clock(at,.53,131.35,.30));
  for (const delta of [-2.32,-1.70,-1.08,1.08,1.70,2.32]) {
    cuts.push(lancet(shiftOnFacade(at,delta),.43,130.97,131.49,131.72,.23,false));
  }
}

// Doopkapel aan de noordkant en de polygonale zuidelijke traptoren.
const stairTurret = [[-18.42,-2.58],[-18.405,-3.39],[-17.80,-4.03],
  [-16.95,-4.045],[-16.35,-3.405],[-16.33,-2.59]];
const turretEdge = [[-18.53,-2.52],[-18.51,-3.45],[-17.84,-4.15],
  [-16.91,-4.17],[-16.23,-3.46],[-16.21,-2.54]];
parts.push(
  aboveGround(stairTurret,GROUND+BASE,124.15),
  loft(stairTurret,123.82,turretEdge,124.10),
  loft(turretEdge,124.10,[[-17.60,-3.14],[-17.17,-3.14],[-17.17,-2.71],[-17.60,-2.71]],127.16),
);
cuts.push(
  lancet([-17.36,-4.081,90],.42,118.23,119.81,120.11,.34),
  lancet([-17.36,-4.081,90],.42,121.41,122.60,122.91,.34),
);
for (const [first,last] of [
  [[-19.49,3.08],[-19.47,3.95]],
  [[-19.24,4.47],[-18.43,5.24]],
  [[-17.90,5.474],[-16.83,5.478]],
  [[-16.28,5.21],[-15.26,4.24]],
]) {
  cuts.push(lancet(edgeLancet(first,last),.83,111.78,113.94,114.56,.36));
}

// De toegangsstoep loopt vanaf straat naar een drempel op het plateau.
for (const [start,stop,height] of [
  [-22.38,-21.59,110.15],[-21.63,-20.88,110.37],[-20.91,-20.10,110.62],
]) parts.push(aboveGround(rect(start,-2.01,stop,2.19),GROUND+BASE,height));

// Drie hoge dakkapellen aan elke zijde en twee op iedere langsbeuk.
// De kleine kapellen op koorschild en sacristie volgen de foto's en DSM.
function dormer(x,y,side,top,width,length) {
  const inner=y-side*length, outer=y+side*.21;
  const box=rect(x-width/2,Math.min(inner,outer),x+width/2,Math.max(inner,outer));
  const pitch=1.28;
  return roof(box,[pitch,0,top-pitch*x],[-pitch,0,top+pitch*x])
    .trimByPlane([0,0,1],z(top-2.72));
}
for (const [x,y,side,top,w,d] of [
  [-11.56,-3.00,-1,124.53,1.07,1.22],[-2.46,-2.97,-1,124.63,1.12,1.23],
  [6.36,-2.94,-1,124.64,1.09,1.20],[-11.58,3.09,1,124.45,1.07,1.27],
  [-2.73,3.18,1,124.47,1.11,1.26],[6.58,3.13,1,124.46,1.08,1.25],
  [-7.19,-6.61,-1,118.77,1.30,1.44],[1.94,-6.59,-1,118.75,1.30,1.41],
  [-7.13,6.75,1,118.78,1.32,1.46],[1.77,6.82,1,118.57,1.29,1.43],
  [12.69,8.63,1,116.20,1.08,1.21],[16.36,.96,1,125.06,1.07,1.41],
]) parts.push(dormer(x,y,side,top,w,d));
parts.push(aboveGround(rect(9.46,-.70,10.22,-.13),125.64,128.05)); // gemetselde schoorsteen

const frame = union(parts);
const joined = frame.subtract(union(cuts)).simplify(.004);
const components = joined.decompose();
const printBody = components.reduce((best,candidate) => candidate.volume()>best.volume() ? candidate : best);
if (printBody.status() !== "NoError" || components.some(c => c !== printBody && c.volume()>.015)) {
  throw new Error("Onbruikbare of losse kerkgeometrie");
}
components.filter(c => c !== printBody).forEach(c => c.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,base: BASE,nodes: [["building:kerk",printBody]],
  catalog: {
    name: "Sint-Catharinakerk",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-20.8,.12],[-19.8,5.1],[-13.,8.15],[-7.,8.95],[0.,9.2],
      [7.,8.45],[15.,10.],[18.7,3.],[18.9,-1.],[16.,-8.],[-5.,-9.],[-17.5,-4.7]],
    replacesBuildings: ["NL.IMBAG.Pand.0938100000003557"],
    description: "Driebeukige Sint-Catharinakerk met ingesnoerde westtorenspits, doopkapel, traptoren en driezijdig koor.",
    realWorld: {
      groundNapM: GROUND,naveRidgeNapM: 127.51,towerCorniceNapM: EAVE_TOWER,towerRoofTipNapM: SPIRE_TIP,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/507230",
      "https://federatie-edithstein.nl/ulestraten/het-kerkgebouw-st-catharina/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ulestraten/catharina",
      "https://commons.wikimedia.org/wiki/File:INT._NOORD_EN_WESTGEVELS_1909%2C_C._FRANSSEN_-_Ulestraten_-_20308021_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/Category:Sint-Catharinakerk_(Ulestraten)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0938100000003557",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0938100000003557",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = printBody.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}

// BAG-voetafdruk en buitenste dakvlakken uit 3D BAG (CC BY 4.0).
function measuredGeometry() {
  return {
  footprint: [
    [-20.1242,-2.6538],
    [-18.3841,-2.6502],
    [-18.4024,-3.3989],
    [-17.7977,-3.9986],
    [-16.9463,-4.0241],
    [-16.368,-3.3931],
    [-16.3602,-2.6461],
    [-14.8619,-2.6549],
    [-14.8398,-4.05],
    [-12.1126,-7.713],
    [-9.7524,-7.7056],
    [-9.7619,-8.6963],
    [-9.0107,-8.7031],
    [-9.0005,-7.7282],
    [-5.2514,-7.7219],
    [-5.252,-8.8216],
    [-4.5102,-8.8227],
    [-4.5136,-8.6841],
    [-0.7375,-8.7062],
    [-0.7382,-8.8364],
    [0.008,-8.8379],
    [-0.0014,-7.7354],
    [3.759,-7.7184],
    [3.7564,-8.7075],
    [4.4949,-8.7101],
    [4.5,-7.7472],
    [8.6376,-7.7558],
    [8.6337,-8.7147],
    [9.3717,-8.7181],
    [9.3798,-7.6936],
    [15.1648,-7.6753],
    [15.2129,-4.7683],
    [15.3085,-4.9993],
    [15.9927,-4.7176],
    [15.577,-3.7104],
    [17.4223,-1.8823],
    [18.4363,-2.2851],
    [18.7068,-1.6021],
    [17.6931,-1.2007],
    [17.702,1.3811],
    [18.72,1.7971],
    [18.4425,2.4787],
    [17.4126,2.0606],
    [15.5713,3.8883],
    [16.0042,4.873],
    [16.7033,4.8772],
    [16.6798,9.2476],
    [8.8623,9.2741],
    [8.8724,8.9336],
    [8.6227,8.9331],
    [8.6232,7.9433],
    [4.4933,7.9377],
    [4.4925,8.9289],
    [3.7563,8.9277],
    [3.7546,7.9628],
    [-0.0155,7.9377],
    [-0.0225,9.0574],
    [-0.7644,9.0527],
    [-0.7657,8.9253],
    [-4.5151,8.9261],
    [-4.5171,9.0556],
    [-5.2506,9.0492],
    [-5.2568,7.9423],
    [-9.0176,7.9362],
    [-9.0181,8.9354],
    [-9.7574,8.9349],
    [-9.7573,7.9747],
    [-12.0917,7.9502],
    [-14.8644,4.2581],
    [-15.2473,4.246],
    [-16.2847,5.2163],
    [-16.0699,5.7867],
    [-16.5861,6.0092],
    [-16.815,5.4769],
    [-17.9102,5.4735],
    [-18.1477,6.0032],
    [-18.6572,5.7754],
    [-18.4367,5.241],
    [-19.2428,4.4666],
    [-19.7737,4.671],
    [-19.9745,4.1519],
    [-19.4657,3.9553],
    [-19.4632,2.8947],
    [-20.1369,2.8936]
  ],
  roofPatches: [
    {
      id: 159,
      rings: [
        [
          [-14.3549,4.5031],
          [-14.4374,4.3997],
          [-14.4578,4.3932],
          [-14.4769,4.4029],
          [-14.4816,4.4313],
          [-14.3653,4.7287],
          [-14.3744,4.9106],
          [-12.0917,7.9502],
          [-11.8228,7.953],
          [-12.2844,4.0534],
          [-12.3075,4.0413],
          [-14.3116,4.0467],
          [-14.3339,4.0728]
        ]
      ],
      plane: [
        0.837805,
        -0.644848,
        131.8664
      ]
    },
    {
      id: 160,
      rings: [
        [
          [9.5679,-5.7583],
          [9.5899,-5.7306],
          [14.8647,-4.5789],
          [14.8825,-4.6011],
          [15.1814,-6.6697],
          [15.1648,-7.6753],
          [9.5978,-7.6929]
        ]
      ],
      plane: [
        0.001351,
        -0.001909,
        113.101166
      ]
    },
    {
      id: 164,
      rings: [
        [
          [-17.2,3.323],
          [-17.223,3.3286],
          [-17.2335,3.3497],
          [-17.2888,5.4685],
          [-16.815,5.4769],
          [-16.5861,6.0092],
          [-16.0699,5.7867],
          [-16.2847,5.2163],
          [-15.2473,4.246],
          [-14.8644,4.2581],
          [-14.3339,4.9645],
          [-14.3238,4.9546],
          [-14.3094,4.7196],
          [-14.4306,4.4083],
          [-14.934,3.7778]
        ]
      ],
      plane: [
        -0.832826,
        -0.937815,
        105.463107
      ]
    },
    {
      id: 165,
      rings: [
        [
          [9.0625,8.9702],
          [8.8713,8.9707],
          [8.8623,9.2741],
          [16.6798,9.2476],
          [16.6814,8.9588],
          [16.5743,8.9581],
          [14.9558,6.9159],
          [14.9337,6.9053],
          [9.3293,6.9419],
          [9.3096,6.9652]
        ]
      ],
      plane: [
        -0.021691,
        -1.233846,
        126.008644
      ]
    },
    {
      id: 166,
      rings: [
        [
          [14.9126,6.915],
          [14.9119,6.9507],
          [16.5388,9.0035],
          [16.558,9.0139],
          [16.6811,9.0132],
          [16.7033,4.8772],
          [16.0042,4.873],
          [15.6133,3.9838],
          [14.911,4.6784],
          [14.9163,4.7015],
          [15.6717,5.6707],
          [15.3781,6.3738]
        ]
      ],
      plane: [
        -1.545962,
        -0.025655,
        140.395101
      ]
    },
    {
      id: 167,
      rings: [
        [
          [15.7318,5.6667],
          [14.4546,4.0182],
          [14.4285,4.0077],
          [12.5823,5.0798],
          [11.4888,4.0116],
          [9.6863,4.0136],
          [9.6691,4.0361],
          [9.3114,6.979],
          [9.3376,6.9966],
          [14.9444,6.9592],
          [15.4267,6.4022]
        ]
      ],
      plane: [
        -0.005713,
        1.297736,
        108.217588
      ]
    },
    {
      id: 169,
      rings: [
        [
          [-17.2374,5.4746],
          [-17.1836,3.333],
          [-19.4636,2.8698],
          [-19.4868,2.8756],
          [-19.497,2.8947],
          [-19.4632,2.8947],
          [-19.4657,3.9553],
          [-19.9745,4.1519],
          [-19.7737,4.671],
          [-19.2428,4.4666],
          [-18.4367,5.241],
          [-18.6572,5.7754],
          [-18.1477,6.0032],
          [-17.9102,5.4735]
        ]
      ],
      plane: [
        0.830451,
        -0.892864,
        133.929457
      ]
    },
    {
      id: 173,
      rings: [
        [
          [-12.9343,-4.0993],
          [-12.9071,-4.1052],
          [-12.2445,-4.7041],
          [-11.8574,-7.7122],
          [-12.1126,-7.713],
          [-14.4468,-4.5779]
        ]
      ],
      plane: [
        0.884902,
        0.652416,
        132.480065
      ]
    }
  ]
};
}
