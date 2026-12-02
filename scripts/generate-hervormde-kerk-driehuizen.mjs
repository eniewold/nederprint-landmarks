// Dorpskerk Driehuizen. +X loopt vanaf de voorgevel naar het koor en de aanbouw.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-driehuizen';
const origin = [115686.5, 510182];
const angle = -86.46 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.70;
const base = -.62;
const z = nap => nap - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan, base, z(26));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const navePlanes = [[-.011,-1.004,11.423],[-.003,1.000,11.480]];
function roofPlane([ax,ay,az],[bx,by,bz],[cx,cy,cz]) {
  const determinant = (bx-ax)*(cy-ay) - (by-ay)*(cx-ax);
  const a = ((bz-az)*(cy-ay) - (by-ay)*(cz-az)) / determinant;
  const b = ((bx-ax)*(cz-az) - (bz-az)*(cx-ax)) / determinant;
  return [a,b,az-a*ax-b*ay];
}

// Op de luchtfoto lopen vijf korte dakvlakken samen aan het uiteinde van de nok.
const choirEaves = [
  [3.20,-5.04,6.43],[6.26,-4.30,6.43],[8.22,-1.44,6.25],
  [8.28,1.45,6.22],[6.34,4.29,6.10],[3.26,5.28,6.085],
];
const choirCrown = [5.20,-.049,11.415];
const choirPlanes = choirEaves.slice(1).map((edge,i) => roofPlane(choirEaves[i],edge,choirCrown));
const church = roofed([
  [-11.56,-5.02],[3.20,-5.04],[6.26,-4.30],[8.22,-1.44],[8.28,1.45],
  [6.34,4.29],[3.26,5.28],[-11.56,5.28],
], [...navePlanes,...choirPlanes]);
const facade = roofed(rect(-11.68,-5.04,-11.27,5.29),[
  [-.011,-1.004,11.68],[-.003,1.000,11.74],
]);

const connector = roofed([
  [6.27,1.05],[8.14,-1.44],[11.68,-1.44],[11.65,4.24],[6.30,4.24],
], [[-.005,-.047,1.195]]);
const raisedConnector = roofed(rect(7.84,-1.44,11.61,1.35),[[.002,.033,1.635]]);
const pavilion = roofed([
  [11.51,-4.06],[16.95,-4.07],[16.95,-3.64],[17.31,-3.65],[17.35,3.83],
  [17.00,3.83],[17.01,4.25],[11.59,4.24],
], [[-.015,-1.197,7.246],[-1.226,.010,22.883],[.015,1.219,7.215],[1.248,-.008,-12.022]]);

function taper(lower, upper, lowNap, highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

const foot = prism(rect(-11.12,-1.24,-8.25,1.31),z(8.65),z(13.84));
const footCornice = taper(rect(-11.11,-1.23,-8.26,1.30),rect(-11.36,-1.48,-8.03,1.54),13.35,13.94);
const belfry = prism(rect(-10.99,-1.12,-8.45,1.20),z(13.84),z(16.65));
const crown = taper(rect(-10.98,-1.11,-8.46,1.19),rect(-11.29,-1.41,-8.15,1.49),16.25,16.98);
const spireFoot = taper(rect(-11.21,-1.32,-8.24,1.40),rect(-10.61,-.87,-8.89,.89),16.90,17.74);
const tip = [-9.76,-.07,z(22.36)];
const spire = hull([...ring3(rect(-10.65,-.91,-8.85,.93),z(17.65)),tip]);

function archedNiche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  for (let i=1;i<6;i++) {
    const t = i * Math.PI / 6;
    outline.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
  }
  outline.push([-r,spring]);
  const ring = (d,drop) => outline.map(([s,h],i) =>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.12,0),...ring(-depth,2.1*(.12+depth))]);
}

function oculus([x,y],radius,nap) {
  const ring = (d,drop) => circle([y,nap-drop],radius,16).map(([v,h]) => [x+d,v,z(h)]);
  return hull([...ring(-.12,0),...ring(.31,.91)]);
}

const relief = [];
for (const x of [-5.98,-2.36,1.30]) {
  relief.push(archedNiche([x,-5.02],[0,-1],1.53,1.14,4.34,.73,.34));
  relief.push(archedNiche([x,5.28],[0,1],1.50,1.10,4.28,.73,.34));
}
relief.push(
  archedNiche([-9.49,-5.02],[0,-1],1.53,2.77,4.34,.73,.34),
  archedNiche([-9.49,-5.02],[0,-1],1.52,1.14,2.52,0,.32),
  archedNiche([-9.49,5.28],[0,1],1.50,1.10,4.28,.73,.34),
  archedNiche([4.99,-4.60],[.235,-.972],1.13,1.27,4.28,.55,.31),
  archedNiche([4.91,4.75],[.305,.952],1.13,1.30,4.25,.55,.31),
  archedNiche([7.24,-2.86],[.825,-.565],1.03,1.35,4.19,.47,.29),
  archedNiche([7.25,2.96],[.82,.57],1.03,1.35,4.19,.47,.29),
  archedNiche([8.25,.00],[1,0],.98,2.02,4.30,.48,.28),
  archedNiche([-11.68,-2.90],[-1,0],1.26,.75,4.00,.64,.34),
  archedNiche([-11.68,2.88],[-1,0],1.26,.75,4.00,.64,.34),
  archedNiche([-12.03,.12],[-1,0],1.42,-.80,1.77,.57,.45),
  oculus([-11.68,.12],.59,6.43),
  archedNiche([13.15,-4.065],[0,-1],.76,.81,1.87,0,.22),
  archedNiche([15.20,-4.067],[0,-1],.76,.81,1.87,0,.22),
);
for (const [x,y,nx,ny] of [
  [-10.99,.04,-1,0],[-8.45,.04,1,0],[-9.73,-1.12,0,-1],[-9.73,1.20,0,1],
]) {
  relief.push(
    archedNiche([x,y],[nx,ny],.99,13.98,14.77,.48,.22),
    archedNiche([x,y],[nx,ny],.90,15.46,16.24,0,.16),
  );
}

// Het bakstenen wimbergportaal en lisenen zijn met de gevel verbonden.
const canopy = roofed(rect(-12.03,-1.20,-11.42,1.41),[[0,1.48,4.64],[0,-1.48,4.96]]);
const pilasters = [];
for (const x of [-11.45,-7.77,-4.17,-.55,3.11]) {
  pilasters.push(
    roofed(rect(x-.12,-5.17,x+.12,-4.88),[[0,-.55,3.39]]),
    roofed(rect(x-.12,5.12,x+.12,5.42),[[0,-.60,9.12]]),
  );
}

const model = union([church,facade,connector,raisedConnector,pavilion,foot,footCornice,belfry,
  crown,spireFoot,spire,canopy,...pilasters]).subtract(union(relief));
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
    name: 'Hervormde Kerk (Driehuizen)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-13,-2],[-13,2],[-13,5],[-10,6.6],[-6,6.7],[-2,6.7],[2,6.7],
      [6,6.7],[10,6.7],[14,6.7],[19,4],[19,0],[14,-6.7],[10,-6.7],[6,-6.7],
      [2,-6.7],[-2,-6.7],[-6,-6.7],[-10,-6.7]],
    replacesBuildings: ['NL.IMBAG.Pand.0458100000002055'],
    description: 'Neoromaanse dorpskerk uit 1912 met vijfzijdige koorsluiting, houten geveltoren en lager paviljoen. Tegenwoordig dorpshuis.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:11.49,pavilionRidgeNapM:5.59,
      towerTipNapM:22.36,bagFootprintM2:261.89,bagUseAreaM2:208},
    sources: [
      'https://www.erfgoedalkmaar.nl/monumentenkaart/dorpskerk-driehuizen/',
      'https://www.erfgoedalkmaar.nl/kerkenvisies/hervormde-kerk-driehuizen-kerkenpaspoort/',
      'https://www.erfgoedalkmaar.nl/monumenten/fotogalerij-dorpskerk-driehuizen/',
      'https://streekstadcentraal.nl/60217202-monumentenstatus-voor-kerkje-driehuizen-historisch-besluit',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000002055',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
