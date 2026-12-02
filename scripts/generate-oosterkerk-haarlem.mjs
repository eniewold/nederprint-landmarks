// Oosterkerk aan de Zomerkade. +X loopt vanaf de voorgevel langs de scheepsnok.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oosterkerk-haarlem';
const origin = [104922,487906];
const angle = 105.46 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .09;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,z(26));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Kerklichaam, lagere zijbeuken en twee dwarsarmen met zelfstandige zadeldaken.
const nave = roofed([
  [-11.78,-8.37],[14.07,-8.33],[14.10,7.77],[-11.74,7.52],
], [[.003,1.171,17.744],[-.002,-1.169,16.768]]);
const westTransept = range(2.83,6.70,13.07,10.17,[
  [1.190,.009,3.913],[-1.186,-.002,22.893],
]);
const eastTransept = range(3.00,-10.77,12.59,-7.12,[
  [1.195,.001,3.982],[-1.185,-.006,22.806],
]);
const rearWest = range(12.80,7.44,14.11,9.66,[[-.030,-.985,13.234]]);
const rearEast = range(12.46,-10.36,14.07,-8.02,[[-.065,1.004,14.730]]);
const westAisle = range(-9.85,7.34,3.87,9.91,[[.002,-.989,12.900]]);
const eastAisle = range(-9.79,-10.29,3.77,-8.17,[[.001,1.004,13.839]]);

const projectingGable = roofed([
  [-14.45,-6.83],[-11.50,-6.86],[-11.52,6.77],[-14.45,6.77],
], [[.048,-1.185,11.465],[.035,1.177,12.206]]);
const westPortal = range(-13.25,6.24,-9.19,10.18,[[-.007,.026,6.495]]);
const eastPortal = range(-13.32,-10.65,-9.30,-6.71,[[.008,.005,6.943]]);
const westVestibule = range(-14.46,5.15,-11.69,6.79,[[.031,.152,4.286]]);
const eastVestibule = range(-14.47,-7.54,-11.82,-5.80,[[-.015,-.012,4.430]]);

function taper(lower,upper,lowNap,highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

// Koperen dakruiter boven de samenkomst van de twee kappen.
const tower = prism(rect(6.88,-1.46,9.18,.73),z(15.65),z(19.52));
const crown = taper(rect(6.89,-1.45,9.17,.72),rect(6.58,-1.76,9.49,1.02),19.15,19.65);
const spire = hull([
  ...ring3(rect(6.64,-1.70,9.43,.97),z(19.62)),[7.94,-.39,z(22.69)],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  if (rise > 0) {
    for(let i=1;i<6;i++) {
      const t = i*Math.PI/6;
      outline.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  outline.push([-r,spring]);
  const ring=(d,drop)=>outline.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.12,0),...ring(-depth,2.23*(.12+depth))]);
}

function oculus([x,y],[nx,ny],radius,nap,depth) {
  const ring=(d,drop)=>circle([0,nap-drop],radius,16).map(([v,h])=>
    [x+nx*d-ny*v,y+ny*d+nx*v,z(h)]);
  return hull([...ring(.13,0),...ring(-depth,2.17*(.13+depth))]);
}

const relief = [
  oculus([-11.58,10.18],[0,1],.73,4.61,.39),
  oculus([-11.57,-10.65],[0,-1],.69,4.60,.36),
  niche([-13.25,8.29],[-1,0],1.53,.14,2.20,.69,.50),
  niche([-13.32,-8.74],[-1,0],1.48,.14,2.19,.67,.47),
  niche([-14.45,-.40],[-1,0],1.25,5.51,7.04,.33,.32),
  niche([7.98,10.17],[0,1],1.95,6.62,8.69,.83,.33),
  niche([7.98,-10.77],[0,-1],1.95,5.98,8.66,.84,.34),
  niche([14.09,-.34],[1,0],1.54,8.90,11.21,.66,.29),
];
for (const y of [-3.02,-1.69,-.34,1.02,2.37,3.71]) {
  relief.push(niche([-14.45,y],[-1,0],.65,1.18,2.73,0,.26));
}

for (const x of [-7.93,-5.21,-2.56,.14,2.76]) {
  const wallY = 7.52+(x+11.74)*.0097;
  relief.push(niche([x,wallY],[0,1],1.62,5.60,6.73,.70,.34));
  relief.push(niche([x,-8.35],[0,-1],1.58,5.58,6.73,.70,.34));
  relief.push(niche([x,9.91],[0,1],1.22,1.01,2.16,0,.27));
  relief.push(niche([x,-10.29],[0,-1],1.21,1.03,2.13,0,.27));
}

for (const [x,y,nx,ny] of [
  [6.88,-.37,-1,0],[9.18,-.37,1,0],[8.03,-1.46,0,-1],[8.03,.73,0,1],
]) {
  relief.push(niche([x,y],[nx,ny],.97,18.08,19.02,0,.29));
}

const piers = [];
for (const x of [-6.65,-3.99,-1.31,1.47]) {
  piers.push(range(x-.36,9.70,x+.36,10.30,[[0,-2.1,24.68]]));
  piers.push(range(x-.36,-10.67,x+.36,-10.15,[[0,2.1,25.17]]));
}
const frontPortalMoulding = taper(
  rect(-13.24,6.49,-9.26,10.15),rect(-13.38,6.32,-9.18,10.29),6.43,6.70,
);

const model = union([nave,westTransept,eastTransept,rearWest,rearEast,westAisle,eastAisle,
  projectingGable,westPortal,eastPortal,westVestibule,eastVestibule,frontPortalMoulding,
  tower,crown,spire,...piers]).subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Oosterkerk (Haarlem)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-10],[-20,-6],[-20,0],[-20,6],[-20,11],[-16,13],[-12,13],
      [-8,13],[-4,13],[0,13],[18,0],[18,-6],[18,-12],[-10,-12]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000006220'],
    description: 'Interbellumbasiliek met dwarsschip, lage zijbeuken, ronde portaalvensters en een koperen dakruiter.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:17.26,spireTipNapM:22.69,
      bagFootprintM2:577.87,bagUseAreaM2:1000},
    sources: [
      'https://data.haarlem.nl/geoserver/ogc/features/v1/collections/gemeentehaarlem%3AKER/items/KER.13987',
      'https://www.cca.qc.ca/en/search/details/collection/object/338819',
      'https://www.pghaarlem.nl/wijkgemeenten/oosterspaarne/',
      'https://kerkdienstgemist.nl/stations/2393-Oosterkerk-Haarlem',
      'https://www.rodi.nl/haarlem/nieuws/485947/oosterkerk-wil-huis-in-de-wijk-worden-in-haarlem',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000006220',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
