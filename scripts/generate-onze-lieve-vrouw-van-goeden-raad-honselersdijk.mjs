import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-van-goeden-raad-honselersdijk';
const origin = [75274, 447222];
const angle = 130.0 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .49;
const base = -.55;
const z = nap => nap - groundNap;

// Hoogten in NAP. Omtrek uit de BAG en de PDOK-luchtfoto. Daken uit
// 3D BAG (TU Delft/3DGI, CC BY 4.0), gekruist met AHN-nokken en -goten.
function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a / n,b / n,-1 / n], -z(c) / n);
  }, prism(outline,base,z(44)));
}

function gable(outline, centre, ridge, pitch, alongX) {
  const below = ridge - pitch * centre;
  const above = ridge + pitch * centre;
  return roofed(outline,alongX
    ? [[0,pitch,below],[0,-pitch,above]]
    : [[pitch,0,below],[-pitch,0,above]]);
}

function loft(below, above, low, high) {
  return hull([...ring3(below,z(low)),...ring3(above,z(high))]);
}

const axis = -.58;
const naveRidge = 22.56;
const nave = gable(rect(-11.11,-7.42,19.96,6.11),axis,naveRidge,1.744,true);
const naveGable = gable(rect(19.52,-6.11,20.06,5.08),axis,22.69,1.752,true);
const southAisle = roofed(rect(-9.45,5.55,18.05,10.43),[[.001,.041,7.53]]);
const northAisle = roofed([[-9.32,-11.97],[11.78,-11.62],[12.25,-8.92],
  [18.27,-8.43],[18.30,-6.92],[-9.05,-6.92]],[[.003,-.002,7.84]]);

// Het driezijdige koor heeft een lager zadeldak en een geknikte uitloop naar de apsis.
const choir = gable(rect(18.86,-4.48,23.41,4.53),-.25,16.98,1.68,true);
const apsePlan = [[22.94,-4.43],[23.58,-4.24],[26.73,-2.16],
  [26.71,2.14],[23.61,4.14],[22.94,4.45]];
const apse = union([
  prism(apsePlan,base,z(9.68)),
  hull([...ring3(apsePlan,z(9.61)),[22.98,-.25,z(16.98)],[23.27,-.23,z(16.83)]]),
]);

// Lagere bouwdelen rond het koor, met aparte dwarskappen aan weerszijden.
const southSacristy = roofed(rect(17.88,2.52,23.02,12.58),
  [[1.643,.023,-21.54],[-1.703,-.023,47.97]]);
const northSacristy = roofed(rect(18.26,-12.86,23.22,-3.56),
  [[1.654,.037,-21.73],[-1.665,-.038,47.09]]);
const southRearBay = roofed(rect(18.54,12.35,21.82,14.31),
  [[1.539,-.283,-16.98],[-1.47,-.24,46.24]]);
const northRearBay = roofed(rect(18.32,-14.47,23.14,-12.61),
  [[1.675,.594,-16.06],[-1.231,.604,44.91]]);
const southRearAnnex = prism(rect(17.88,12.50,22.96,15.87),base,z(3.43));
const northRearAnnex = roofed(rect(11.53,-14.70,18.42,-8.16),[[.001,.945,17.19]]);
const southRearShoulder = gable(rect(17.44,4.85,19.28,7.26),6.12,12.94,1.34,true);

// Flankerende voorgebouwen met afzonderlijke schildvlakken.
const southPorchPlan = [[-16.52,2.82],[-16.45,3.54],[-13.55,3.54],[-13.59,5.66],
  [-11.56,7.77],[-9.45,7.77],[-9.25,4.30],[-11.43,2.82]];
const northPorchPlan = [[-16.43,-4.63],[-13.46,-4.62],[-13.43,-6.97],
  [-11.48,-8.99],[-8.85,-8.23],[-8.77,-4.18],[-13.70,-2.84],[-16.39,-2.77]];
const southPorch = union([
  prism(southPorchPlan,base,z(5.58)),
  hull([...ring3(southPorchPlan,z(5.54)),[-13.22,3.38,z(8.43)],[-9.58,4.35,z(9.26)]]).intersect(prism(southPorchPlan,z(5.49),z(10))),
]);
const northPorch = union([
  prism(northPorchPlan,base,z(5.56)),
  hull([...ring3(northPorchPlan,z(5.51)),[-13.25,-3.74,z(8.37)],[-9.66,-4.66,z(9.50)]]).intersect(prism(northPorchPlan,z(5.48),z(10))),
]);

// De lage noordoostelijke strook sluit in de BAG bij de kerk aan. De
// pastorie zelf heeft een afzonderlijk BAG-pand en blijft buiten het model.
const northLowWing = roofed([[-18.72,-13.47],[11.59,-13.16],[12.10,-11.44],
  [-9.24,-10.29],[-11.45,-10.29],[-18.72,-10.72]],[[.001,.62,12.53]]);
const northEntrance = gable(rect(-21.96,-14.92,-18.68,-10.95),-13.12,6.84,1.01,true);
const rectoryConnector = prism(rect(-27.37,-13.35,-21.89,-11.21),base,z(4.39));
const southAisleAnnex = roofed(rect(-9.31,9.98,-6.99,11.31),[[.038,-1.09,16.46]]);
const sacristyCowl = prism(rect(18.11,5.77,19.16,6.75),base,z(14.55));

const towerCentre = [-12.66,-.67];
function octagon(halfX,halfY,clip,[x,y] = towerCentre) {
  return [[-halfX + clip,-halfY],[halfX - clip,-halfY],
    [halfX,-halfY + clip],[halfX,halfY - clip],[halfX - clip,halfY],
    [-halfX + clip,halfY],[-halfX,halfY - clip],[-halfX,-halfY + clip]]
    .map(([u,v]) => [x + u,y + v]);
}
const towerFoot = rect(-16.46,-4.33,-8.72,3.26);
const upperTower = octagon(3.78,3.72,1.58);
const cornice = octagon(3.94,3.89,1.68);
const spireFoot = octagon(3.86,3.80,1.64);
const roofBreak = octagon(2.18,2.08,.97,[-12.68,-.70]);
const nearTip = octagon(.51,.49,.20,[-12.72,-.72]);
const tower = union([
  prism(towerFoot,base,z(23.62)),
  loft(towerFoot,upperTower,23.48,24.26),
  prism(upperTower,z(24.26),z(29.28)),
  loft(upperTower,cornice,29.03,29.56),
  loft(cornice,spireFoot,29.56,29.77),
  loft(spireFoot,roofBreak,29.74,32.36),
  loft(roofBreak,nearTip,32.34,38.69),
  hull([...ring3(nearTip,z(38.67)),[-12.72,-.72,z(39.80)]]),
]);
const frontPortal = gable(rect(-21.09,-2.82,-16.02,1.73),-.55,8.52,1.74,true);
const frontPortalGable = gable(rect(-21.14,-2.82,-20.47,1.72),-.55,8.72,1.76,true);

function dormer(x, side) {
  const p = axis + side * 4.13;
  const top = 16.24;
  const outline = rect(x-.64,p-.63,x+.64,p+.63);
  return roofed(outline,[[1.27,0,top - 1.27*x],[-1.27,0,top + 1.27*x],
    [0,side * -.93,top + side * .93 * p + .17]]);
}
const dormers = [-5.62,3.99,12.28].flatMap(x => [dormer(x,-1),dormer(x,1)]);

// Oplopende gevelreliëfs geven de pilasters zonder horizontale ondervlakken.
function pier([x,y],[nx,ny],width,reach,sill,shoulder) {
  const edge = (d,h) => [-width/2,width/2].map(s =>
    [x + nx*d - ny*s,y + ny*d + nx*s,z(h)]);
  return hull([...edge(-.21,groundNap + base),...edge(reach,groundNap + base),
    ...edge(reach,sill),...edge(-.21,shoulder)]);
}
const relief = [
  pier([-16.37,-3.85],[-1,0],.70,.31,23.16,23.76),
  pier([-16.37,2.81],[-1,0],.70,.31,23.16,23.76),
  pier([26.69,-1.99],[.86,-.51],.95,.49,9.02,9.88),
  pier([26.68,1.97],[.86,.51],.95,.49,9.02,9.88),
];
for (const x of [-6.65,-1.71,3.20,8.14,13.07,17.66]) {
  relief.push(pier([x,10.43],[0,1],.79,.31,7.12,7.67));
}
for (const x of [-7.7,-2.65,2.38,7.27,11.19]) {
  relief.push(pier([x,-11.85],[0,-1],.83,.58,7.00,7.67));
}

function recess([x,y],[nx,ny],contour,depth) {
  const ring = (dist,lift) => contour.map(([s,h]) =>
    [x + nx*dist - ny*s,y + ny*dist + nx*s,z(h + lift)]);
  return hull([...ring(-depth,0),...ring(.43,depth + .50)]);
}
function lancet(at,normal,width,sill,shoulder,tip,depth = .39) {
  const w = width/2;
  return recess(at,normal,[[-w,sill],[w,sill],[w,shoulder],[0,tip],[-w,shoulder]],depth);
}
const openings = [
  lancet([-21.14,-.55],[-1,0],2.65,1.09,3.56,3.92,.55),
  lancet([-21.14,-.55],[-1,0],2.06,4.21,5.62,6.76,.29),
  lancet([-13.58,4.42],[-1,0],1.09,2.80,4.39,5.07,.35),
  lancet([-13.48,-5.88],[-1,0],1.06,2.80,4.36,5.11,.36),
  lancet([26.71,-.02],[1,0],1.55,4.36,7.55,8.78,.41),
  lancet([25.20,-3.17],[.546,-.838],1.28,4.29,7.18,8.44),
  lancet([25.21,3.12],[.530,.848],1.28,4.29,7.18,8.42),
  lancet([22.98,9.75],[1,0],1.62,3.01,6.29,7.41,.35),
  lancet([23.18,-10.25],[1,0],1.61,3.01,6.29,7.41,.35),
  lancet([-20.16,-14.92],[0,-1],1.06,1.04,3.76,4.41,.35),
];
for (const y of [-1.56,.42]) {
  openings.push(lancet([-16.46,y],[-1,0],1.26,12.27,16.04,17.06,.53));
}
openings.push(lancet([-16.46,-.57],[-1,0],.88,19.02,20.81,21.45,.31));
for (const [at,normal] of [
  [[-16.44,-.67],[-1,0]],[[-8.88,-.67],[1,0]],
  [[-12.66,-4.39],[0,-1]],[[-12.66,3.05],[0,1]],
]) openings.push(lancet(at,normal,1.56,24.92,27.64,28.96,.54));

for (const [at,normal] of [
  [[-15.65,-3.60],[-.7071,-.7071]],[[-15.65,2.26],[-.7071,.7071]],
  [[-9.67,-3.60],[.7071,-.7071]],[[-9.67,2.26],[.7071,.7071]],
]) openings.push(recess(at,normal,circle([0,27.69],.78,14),.29));

for (const x of [-4.25,.78,5.65,10.48,15.42]) {
  for (const [y,side] of [[6.11,1],[-7.42,-1]]) {
    openings.push(lancet([x-.60,y],[0,side],.93,8.29,9.53,10.20,.31));
    openings.push(lancet([x+.60,y],[0,side],.93,8.29,9.53,10.20,.31));
  }
  openings.push(lancet([x,10.43],[0,1],1.72,2.90,5.92,7.11,.41));
}
for (const x of [-5.16,-.16,4.67,9.20]) {
  openings.push(lancet([x,-11.88],[0,-1],1.72,3.93,5.89,7.07,.39));
}

const church = union([nave,naveGable,southAisle,northAisle,choir,apse,southSacristy,northSacristy,
  southRearBay,northRearBay,southRearAnnex,northRearAnnex,southRearShoulder,southPorch,northPorch,
  northLowWing,northEntrance,rectoryConnector,southAisleAnnex,sacristyCowl,tower,frontPortal,
  frontPortalGable,...dormers,...relief]).subtract(union(openings)).simplify(.00015);
const unsupported = downFaces(church,base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({
    status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => part.boundingBox()), unsupported,
  }));
}
await writeLandmark({
  slug, base, nodes: [['building:kerk-en-fronttoren',church]],
  catalog: {
    name: 'Onze-Lieve-Vrouw van Goeden Raad (Honselersdijk)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23,1],[-23,-5],[-15,8],[-7,12],[0,12],[7,-17],[15,-17],[24,17],[28,0]],
    replacesBuildings: ['NL.IMBAG.Pand.1783100000040536'],
    description: 'Driebeukige basilicale kerk met achtkantige luidkamer op de fronttoren, spitsboogportaal, zijbeuken, sacristieën en driezijdig koor.',
    realWorld: {
      address: 'Dijkstraat 23, Honselersdijk', municipalMonumentNumber: '1783/HD04GM062',
      groundNapM:groundNap,naveRidgeNapM:naveRidge,towerEaveNapM:29.77,towerPeakNapM:39.80,
    },
    sources: [
      'https://www.gemeentewestland.nl/in-de-gemeente/cultuur-recreatie-en-sport/cultuur/monumenten-in-westland/lijst-met-monumenten-per-dorp',
      'https://www.monumentaalwestland.nl/monumenten/onze-lieve-vrouw-van-goeden-raad/',
      'https://www.monumentaalwestland.nl/achtergrond-de-r-k-kerk-in-honselersdijk/',
      'https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=116',
      'https://rkwestland.nl/honselersdijk',
      'https://www.openstreetmap.org/way/58457315',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000040536',
    ],
  },
});
