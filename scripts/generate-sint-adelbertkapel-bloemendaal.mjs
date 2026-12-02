// Sint-Adelbertkapel. +X loopt van het uitgebouwde portaal naar de sacristie.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-adelbertkapel-bloemendaal';
const origin = [102998,491772.5];
const angle = -17.70 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.335;
const base = -.42;
const z = nap => nap - groundNap;
const center = [-.21,-.43];

function octagon(radius) {
  const corner = radius*Math.tan(Math.PI/8);
  const [x,y] = center;
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
function roofed(plan, top) {
  let solid = prism(plan,base,z(30));
  for (const [a,b,c] of top) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
function walls(plan) {
  return plan.map(([x,y],i)=>{
    const [ex,ey] = plan[(i+1)%plan.length];
    const d=Math.hypot(ex-x,ey-y);
    return {start:[x,y],end:[ex,ey],mid:[(x+ex)/2,(y+ey)/2],normal:[(ey-y)/d,(x-ex)/d]};
  });
}

const passagePlan = [[-5.98,-2.61],[-2.56,-6.00],[2.05,-6.00],[5.50,-2.79],
  [5.29,1.94],[2.26,5.13],[-2.53,5.13],[-6.12,1.77]];
const ambulatoryEdges = walls(passagePlan);
const ambulatory = roofed(passagePlan,ambulatoryEdges.map(({mid:[x,y],normal:[nx,ny]})=>{
  const pitch=1.42;
  return [-pitch*nx,-pitch*ny,10.96+pitch*(nx*x+ny*y)];
}));
const drumPlan = octagon(4.29);
const drumEdges = walls(drumPlan);
const drum = prism(drumPlan,base,z(16.55));
const mainRoof = hull([
  ...ring3(octagon(4.26),z(16.15)),
  ...ring3(octagon(4.48),z(16.48)),[-.10,-.31,z(22.53)],
]);
const cornice = hull([
  ...ring3(octagon(4.26),z(15.91)),
  ...ring3(octagon(4.47),z(16.23)),
  ...ring3(octagon(4.47),z(16.47)),
]);

const entry = roofed(rect(-7.89,-2.70,-4.87,1.77),[
  [0,1.01,13.63],[0,-1.01,12.76],[-.75,0,9.24],
]);
const entryGable = roofed(rect(-7.93,-1.48,-7.12,.53),[
  [0,1.45,15.37],[0,-1.45,14.01],
]);
const vestry = roofed(rect(4.25,-2.79,9.25,1.95),[
  [0,.996,13.22],[0,-.988,13.39],
]);
const chimney = prism(rect(8.27,-1.34,9.245,-.32),z(11.45),z(17.46));

// De aflopende metselwerkbekroningen van de acht hoeklisenen blijven massief.
function pilaster([x,y],width,bottom,cap,tip) {
  const w = width/2;
  const outline=rect(x-w,y-w,x+w,y+w);
  return union([
    prism(outline,bottom,z(cap)),
    hull([...ring3(outline,z(cap-.07)),[x,y,z(tip)]]),
  ]);
}
const pilasters = drumPlan.map(p=>pilaster(p,.91,z(11.65),17.20,17.64));
pilasters.push(
  pilaster([-7.64,-2.18],.92,base,14.18,14.79),
  pilaster([-7.64,1.24],.92,base,14.18,14.79),
);
for (const [x,y] of passagePlan) {
  if (x > -5.95 && x < 5.45) {
    pilasters.push(pilaster([x,y],.66,base,10.97,11.31));
  }
}

function relief([x,y],[nx,ny],shape,depth) {
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.94*(depth+.23))]);
}
function window(at,normal,width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const shape=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    shape.push([r*.64,spring+.58*rise],[0,spring+rise],[-r*.64,spring+.58*rise]);
  } else if (rise>0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  return relief(at,normal,shape,depth);
}
function roundWindow([x,y],[nx,ny],r,nap,depth) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,14).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,.95*r,1.94*(depth+.22))]);
}

const facade = [];
for (const {mid:[x,y],normal:[nx,ny]} of drumEdges) {
  facade.push(
    window([x,y],[nx,ny],2.42,13.05,14.65,1.05,.27),
    roundWindow([x-nx*.23,y-ny*.23],[nx,ny],.56,14.43,.34),
  );
}
for (const {mid:[x,y],normal:[nx,ny]} of ambulatoryEdges) {
  if (Math.abs(nx) > .95) continue;
  for (const station of [-.98,0,.98]) {
    const p=[x-ny*station,y+nx*station];
    facade.push(window(p,[nx,ny],.55,7.83,9.75,.39,.33,true));
  }
}
facade.push(
  window([-7.93,-.47],[-1,0],1.90,6.37,8.85,.13,.43),
  window([-7.93,-.99],[-1,0],.48,10.05,10.82,.50,.31,true),
  window([-7.93,-.47],[-1,0],.48,10.05,11.17,.50,.31,true),
  window([-7.93,.05],[-1,0],.48,10.05,10.82,.50,.31,true),
  relief([-7.93,-.47],[-1,0],[[0,11.77],[.36,12.08],[0,12.53],[-.36,12.08]],.29),
  window([9.25,-.43],[1,0],1.36,7.62,9.55,.63,.36,true),
  window([7.39,-2.79],[0,-1],1.31,7.68,9.60,.62,.34,true),
  window([7.36,1.95],[0,1],1.31,7.68,9.60,.62,.34,true),
);

const stair = union([
  prism(rect(-8.57,-1.57,-7.87,.63),base,z(6.43)),
  prism(rect(-8.27,-1.51,-7.87,.57),base,z(6.56)),
]);

const main = union([ambulatory,drum,mainRoof,cornice,entry,entryGable,vestry,chimney,stair,...pilasters]);
const model = main.subtract(union(facade));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kapel',model]],
  catalog: {
    name: 'Sint-Adelbertkapel (Bloemendaal)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-10,0],[-10,2],[-9.5,-2.5],[-8,4],[-6,5.5],[-4,6.6],[-1,7],[2,7],
      [5,6.75],[6.5,4.5],[9,4],[11,2],[11,0],[11,-2],[9,-4],[7,-6],[5,-7],[-1,-7],[-4,-6.5],[-7,-5],[-9,-4]],
    replacesBuildings: ['NL.IMBAG.Pand.0377100000019238'],
    description: 'Achthoekige kerkhofkapel van Dom Paul Bellot met lage omgang, rijk gemetseld voorportaal en uitgebouwde sacristie.',
    realWorld: {groundNapM:groundNap,roofTopNapM:22.53,chimneyTopNapM:17.46,bagFootprintM2:131.57},
    sources: [
      'https://begraafplaatsadelbert.nl/de-kapel/',
      'https://www.vanhoogevest.nl/projecten/bloemendaal-adelbertkapel/',
      'https://www.bisdomhaarlem-amsterdam.nl/index.php?id=6317&p=news',
      'https://commons.wikimedia.org/wiki/Category:Adelbertkapel_(Bloemendaal)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000019238',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
