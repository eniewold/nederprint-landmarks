// Protestantse kerk aan de Trompstraat. +X loopt van de westgevel naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-egmond-aan-zee';
const origin = [103542,514851];
const angle = 9.50 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.10;
const base = -.48;
const z = nap => nap - groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,z(40));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const navePlanes = [[.003,1.706,26.489],[.004,-1.655,20.480]];
const church = roofed([
  [-10.91,-6.05],[8.18,-6.05],[10.55,-3.52],[10.55,.02],[7.89,2.85],[-10.91,2.85],
], [...navePlanes,[-1.139,-1.211,28.224],[-1.635,.059,33.460],[-1.172,1.184,32.659]]);
const facade = roofed(rect(-11.12,-6.10,-10.65,2.89),[
  [.003,1.706,27.34],[.004,-1.655,21.21],[0,0,22.64],
]);

const westLeanTo = roofed(rect(-9.95,2.60,-3.83,5.39),[[-.002,-.649,14.667]]);
const flatLink = roofed([
  [-3.02,5.57],[-1.40,4.04],[-1.40,2.68],[7.74,2.68],
  [7.75,8.20],[-.26,8.19],
], [[.002,.003,10.777]]);
const pitchedLink = roofed([
  [-.29,5.02],[7.74,4.65],[7.75,8.36],[.49,8.31],[-.29,8.19],
], [[-.001,1.113,5.602],[-.824,.002,18.155],[.815,.004,11.293]]);
const northWing = roofed(rect(.49,7.94,7.75,20.13),[
  [-.824,.002,18.155],[.815,.004,11.293],[.004,-1.071,33.267],
]);

function taper(lower,upper,lowNap,highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

const tower = prism(rect(-10.87,-3.19,-8.17,-.30),z(20.37),z(27.93));
const crown = taper(rect(-10.86,-3.18,-8.18,-.31),rect(-11.04,-3.36,-7.98,-.10),27.52,28.05);
const spireCentre = [-9.57,-1.73];
function spireRing(radius,bevel) {
  const diagonal = radius-bevel;
  const [x,y] = spireCentre;
  return [[-diagonal,-radius],[diagonal,-radius],[radius,-diagonal],[radius,diagonal],
    [diagonal,radius],[-diagonal,radius],[-radius,diagonal],[-radius,-diagonal]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const flare = taper(rect(-11.00,-3.32,-8.02,-.14),spireRing(1.02,.37),28.01,28.94);
const spire = hull([...ring3(spireRing(1.04,.37),z(28.84)),[-9.66,-1.71,z(36.60)]]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    outline.push([.72*r,spring+.58*rise],[.38*r,spring+.83*rise],[0,spring+rise],
      [-.38*r,spring+.83*rise],[-.72*r,spring+.58*rise]);
  } else if (rise > 0) {
    for (let i=1;i<6;i++) {
      const t = i*Math.PI/6;
      outline.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  outline.push([-r,spring]);
  const ring = (d,drop) => outline.map(([s,h],i) =>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.12,0),...ring(-depth,2.17*(.12+depth))]);
}

function oculus(y,radius,nap) {
  const ring = (x,drop) => circle([y,nap-drop],radius,16).map(([v,h])=>[x,v,z(h)]);
  return hull([...ring(-11.23,0),...ring(-10.82,.91)]);
}

const reveals = [];
for (const x of [-7.95,-3.35,1.25,5.62]) {
  reveals.push(niche([x,-6.05],[0,-1],2.08,10.64,13.50,1.03,.39,true));
}
for (const x of [-7.87,-3.41,1.28,5.46]) {
  reveals.push(niche([x,2.85],[0,1],2.02,10.68,13.53,.98,.37,true));
}
reveals.push(
  niche([9.34,-4.81],[.73,-.69],1.66,10.69,13.51,.89,.34,true),
  niche([10.55,-1.76],[1,0],1.70,10.72,13.58,.88,.34,true),
  niche([9.26,1.42],[.73,.69],1.67,10.74,13.51,.89,.33,true),
  niche([-11.12,-1.77],[-1,0],1.42,8.30,10.05,.65,.42),
  oculus(-1.77,.41,16.56),oculus(-1.77,.39,20.02),
  niche([-6.90,5.39],[0,1],1.23,9.20,10.78,0,.24),
  niche([.49,11.23],[-1,0],1.48,9.05,10.66,0,.23),
  niche([7.75,10.72],[1,0],1.28,9.01,10.67,0,.25),
  niche([7.75,14.33],[1,0],1.28,9.01,10.67,0,.25),
  niche([7.75,17.92],[1,0],1.28,9.01,10.67,0,.25),
  niche([4.32,20.13],[0,1],1.55,9.07,10.64,0,.24),
);

for (const [x,y,nx,ny] of [
  [-10.87,-1.74,-1,0],[-8.17,-1.74,1,0],[-9.52,-3.19,0,-1],[-9.52,-.30,0,1],
]) {
  for (const side of [-.49,.49]) {
    reveals.push(niche([x-ny*side,y+nx*side],[nx,ny],.73,25.17,27.03,.34,.19));
  }
  if (nx !== 1) reveals.push(niche([x,y],[nx,ny],1.51,22.95,25.05,0,.24));
}

const piers = [];
for (const [x,w] of [[-10.12,.52],[-5.78,.53],[-.89,.53],[3.38,.65],[8.03,.56]]) {
  piers.push(
    roofed(rect(x-w/2,-6.55,x+w/2,-5.89),[[0,2.38,29.52]]),
    roofed(rect(x-w/2,-6.36,x+w/2,-5.91),[[0,1.64,26.08]]),
  );
}
for (const y of [-5.64,1.88]) {
  piers.push(
    roofed(rect(-11.48,y-.33,-10.97,y+.33),[[2.15,0,36.57]]),
    roofed(rect(-11.29,y-.31,-10.97,y+.31),[[2.40,0,42.01]]),
  );
}
for (const [x,y] of [[10.53,-3.49],[10.53,.05],[8.02,2.57]]) {
  piers.push(roofed(rect(x-.28,y-.29,x+.29,y+.29),[[0,0,14.89]]));
}
const step = prism(rect(-11.50,-2.61,-11.06,-.93),base,z(8.33));

const model = union([church,facade,westLeanTo,flatLink,pitchedLink,northWing,tower,crown,flare,
  spire,step,...piers]).subtract(union(reveals));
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
    name: 'Protestantse kerk (Egmond aan Zee)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-13,0],[-13,-3],[-13,-6],[-10,-8],[-7,-8],[-4,-8],[-1,-8],
      [2,-8],[5,-8],[8,-8],[11,-8],[14,-5],[14,-2],[14,1],[12,4],[10,7],[8,10],
      [-5,24],[-6,18],[-6,12],[-7,8],[-11,6],[-13,4]],
    replacesBuildings: ['NL.IMBAG.Pand.0373100000017729'],
    description: 'Bakstenen zaalkerk uit 1746 met houten geveltoren, spitsboogvensters, driezijdige koorsluiting en noordelijke aanbouw.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:23.45,annexRidgeNapM:14.76,
      towerTipNapM:36.60,bagFootprintM2:337.53,bagUseAreaM2:344},
    sources: [
      'https://www.pkn-egmond.nl/gebouwen',
      'https://www.bergen-nh.nl/fileadmin/Bergen/documenten-per-onderwerp/monumenten/Monumentenlijst-Bergen-NH-2024.pdf#page=4',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Egmond_aan_Zee',
      'https://kerkfotografie.nl/nederlands-hervormde-kerk-egmond-aan-zee/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000017729',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
