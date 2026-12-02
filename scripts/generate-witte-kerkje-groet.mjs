// Witte Kerkje in Groet. +X loopt vanaf de westelijke tuitgevel naar de oostgevel.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'witte-kerkje-groet';
const origin = [106441,526183];
const angle = -4.75 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.65;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,z(32));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const nave = roofed([
  [-6.91,-4.91],[7.24,-5.22],[7.56,4.55],[-6.58,4.85],
], [[.034,1.278,20.028],[-.032,-1.281,19.029]]);
const westGable = roofed([
  [-6.98,-5.05],[-6.55,-5.02],[-6.20,4.91],[-6.62,4.91],
], [[0,1.34,20.89],[0,-1.35,20.06],[0,0,20.08]]);
const eastGable = roofed([
  [6.91,-5.24],[7.26,-5.25],[7.59,4.61],[7.22,4.61],
], [[0,1.31,20.79],[0,-1.32,19.48],[0,0,20.36]]);
const eastNeck = prism(rect(6.96,-1.01,7.37,-.16),z(17.65),z(20.64));

function buttress([x,y],[nx,ny],width,depth,shoulder,head) {
  const panel = projection => [
    [-width/2,-.20],[width/2,-.20],[width/2,projection],[-width/2,projection],
  ].map(([s,d])=>[x+nx*d-ny*s,y+ny*d+nx*s]);
  function plane(nap,slope) {
    return [-nx*slope,-ny*slope,nap+slope*(x*nx+y*ny)];
  }
  return union([
    roofed(panel(depth),[plane(shoulder,1.74)]),
    roofed(panel(.57*depth),[plane(head,1.62)]),
  ]);
}

const buttresses = [];
for (const [x,y,width] of [[-6.64,-4.96,.61],[-3.84,-4.97,.59],[-1.24,-5.05,.64],
  [1.50,-5.12,.76],[4.20,-5.17,.64],[6.94,-5.23,.67]]) {
  buttresses.push(buttress([x,y],[0,-1],width,.57,10.36,12.75));
}
for (const [x,y,width] of [[-6.27,4.84,.64],[-3.68,4.84,.60],[-.92,4.72,.63],
  [1.90,4.63,.69],[4.46,4.59,.66],[7.22,4.56,.72]]) {
  buttresses.push(buttress([x,y],[0,1],width,.57,10.31,12.54));
}
for (const [x,y] of [[-6.87,-1.86],[-6.74,1.96]]) {
  buttresses.push(buttress([x,y],[-1,0],.73,.58,10.15,12.00));
}
for (const [x,y,width] of [[7.25,-4.92,.60],[7.34,-1.84,.61],[7.43,1.07,.75],[7.55,4.19,.61]]) {
  buttresses.push(buttress([x,y],[1,0],width,.57,10.36,12.03));
}

function taper(lower,upper,lowNap,highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

const tower = prism(rect(-6.66,-1.72,-3.65,1.14),z(16.82),z(23.10));
const crown = taper(rect(-6.65,-1.71,-3.66,1.13),rect(-6.84,-1.89,-3.44,1.30),22.70,23.28);
const spireCentre = [-5.10,-.27];
function spireRing(radius,bevel) {
  const diagonal = radius-bevel;
  const [x,y] = spireCentre;
  return [[-diagonal,-radius],[diagonal,-radius],[radius,-diagonal],[radius,diagonal],
    [diagonal,radius],[-diagonal,radius],[-radius,diagonal],[-radius,-diagonal]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const flare = taper(rect(-6.79,-1.84,-3.49,1.26),spireRing(1.05,.37),23.23,24.06);
const spire = hull([...ring3(spireRing(1.07,.37),z(23.98)),[-5.03,-.20,z(29.27)]]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    outline.push([.76*r,spring+.58*rise],[.38*r,spring+.84*rise],[0,spring+rise],
      [-.38*r,spring+.84*rise],[-.76*r,spring+.58*rise]);
  } else if (rise > 0) {
    for(let i=1;i<6;i++) {
      const t = i*Math.PI/6;
      outline.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  outline.push([-r,spring]);
  const ring = (d,drop) => outline.map(([s,h],i) =>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.12,0),...ring(-depth,2.18*(.12+depth))]);
}

function oculus([x,y],[nx,ny],radius,nap,depth) {
  const ring=(d,drop)=>circle([0,nap-drop],radius,16).map(([v,h])=>
    [x+nx*d-ny*v,y+ny*d+nx*v,z(h)]);
  return hull([...ring(.11,0),...ring(-depth,2.2*(.11+depth))]);
}

const reveals = [];
for (const [x,y] of [[-2.52,-5.01],[.13,-5.07],[2.85,-5.13],[5.50,-5.19]]) {
  reveals.push(niche([x,y],[0,-1],1.22,9.21,11.50,.65,.32,true));
}
for (const [x,y] of [[-2.25,4.76],[.55,4.69],[3.17,4.64],[5.75,4.58]]) {
  reveals.push(niche([x,y],[0,1],1.22,9.22,11.43,.65,.32,true));
}
reveals.push(
  niche([-6.80,-3.31],[-1,0],1.04,9.13,11.22,.54,.31,true),
  niche([-6.64,3.43],[-1,0],1.04,9.14,11.22,.54,.31,true),
  niche([-6.81,-.26],[-1,0],1.14,7.65,9.39,.31,.40),
  oculus([-6.82,-.26],[-1,0],.41,18.15,.22),
);
for (const [x,y,nx,ny] of [
  [-6.66,-.29,-1,0],[-3.65,-.29,1,0],[-5.15,-1.72,0,-1],[-5.15,1.14,0,1],
]) {
  for (const side of [-.61,.61]) {
    reveals.push(niche([x-ny*side,y+nx*side],[nx,ny],.64,20.02,21.58,0,.24));
  }
  reveals.push(oculus([x,y],[nx,ny],.53,22.26,.17));
}

const model = union([nave,westGable,eastGable,eastNeck,...buttresses,tower,crown,flare,
  spire]).subtract(union(reveals));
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
    name: 'Witte Kerkje (Groet)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-9,0],[-9,-2],[-9,2],[-9,-4],[-9,4],[-6,-6],[-3,-6],[0,-6],
      [3,-6],[6,-6],[9,-4],[9,-2],[9,0],[9,2],[9,4],[6,6],[3,6],[0,6],[-3,6],[-6,6]],
    replacesBuildings: ['NL.IMBAG.Pand.0373100000000151'],
    description: 'Witgepleisterde eenbeukige kerk op de Kerkbrink met tuitgevels, steunberen en houten geveltoren met ingesnoerde spits.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:19.53,towerTipNapM:29.27,
      bagFootprintM2:145.25,bagUseAreaM2:145},
    sources: [
      'https://www.bergen-nh.nl/over-de-gemeente/cultureel-erfgoed-monumenten-en-archeologie/lusthof',
      'https://www.monumenten.nl/monument/33834',
      'https://www.monumenten.nl/monument/33835',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Groet',
      'https://www.kerkschoorl.nl/verhuur-gebouwen/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000000151',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
