// Sint-Josephkerk op de Jansstraat. De kapvlakken volgen de BAG-as.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-josephkerk-haarlem';
const origin = [104048, 488646];
const angle = -9.75 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.99;
const base = -.72;
const z = nap => nap-groundNap;
const outline = [
  [-28.22,-11.02],[-9.98,-10.98],[-9.96,-12.32],[-4.09,-12.32],[-4.05,-10.94],
  [.48,-10.88],[.64,-17.60],[13.25,-17.50],[13.18,-11.80],[26.98,-11.42],[26.57,.49],
  [37.13,-.23],[36.30,2.13],[34.23,1.58],[29.03,10.69],[19.78,8.91],[14.14,8.96],
  [14.03,11.81],[11.51,11.99],[11.42,19.33],[.39,19.32],[.28,11.40],
  [-28.22,11.41],[-28.09,6.60],[-29.88,6.56],[-29.85,-6.15],[-28.09,-6.15],
];
const footprint = prism(outline,base,z(44));
function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(44))));
}

const nave = roof([-28.47,-11.11,21.82,11.66],[
  [-.004,.861,21.83],[-.002,-.855,21.499],
]);
const transept = roof([-.62,-11.38,11.67,10.95],[
  [.961,-.011,15.752],[-.970,-.006,27.14],
]);
const northEntry = roof([.27,10.36,11.48,19.52],[
  [.627,-.011,9.028],[-.631,-.024,16.57],[.003,-.661,21.579],[.001,.602,2.558],
]);
const southEntry = roof([.47,-17.78,11.59,-10.78],[
  [.011,-.731,.638],[0,.724,21.937],
]);
const annexes = [
  roof([11.28,-17.70,13.43,-13.93],[[0,.003,5.50]]),
  roof([11.30,-14.56,20.33,-6.35],[[-.011,.001,7.157]]),
  roof([11.26,6.17,19.55,11.99],[[-.014,-.031,7.561]]),
  roof([19.41,5.82,22.03,9.43],[[-.005,-.196,7.521]]),
  roof([21.38,-.88,27.15,6.09],[[-.007,.011,7.347]]),
  roof([20.24,-11.65,27.03,.22],[[-.276,.017,12.091]]),
  roof([20.24,-11.85,25.41,-7.72],[[.002,.483,10.042]]),
  roof([19.79,-.26,37.25,10.75],[[-.006,.004,5.576]]),
  roof([-10.03,-12.40,-4.04,-10.91],[[-.01,.105,7.458]]),
];

const facadeShoulders = roof([-28.28,-11.15,-26.91,11.52],[[0,0,17.38]]);
const pediment = roof([-29.90,-6.20,-27.42,6.62],[
  [.012,-.427,20.485],[.012,.424,20.66],
]);
const entablature = hull([
  ...ring3(rect(-29.58,-5.98,-27.92,6.43),z(15.86)),
  ...ring3(rect(-30.11,-6.48,-27.77,6.86),z(16.57)),
  ...ring3(rect(-30.01,-6.45,-27.80,6.84),z(16.95)),
]);
const cornices = [-1,1].map(side=>{
  const y0 = side < 0 ? -11.08 : 6.10;
  const y1 = side < 0 ? -6.02 : 11.46;
  return hull([
    ...ring3(rect(-28.01,y0+.17,-26.93,y1-.19),z(16.06)),
    ...ring3(rect(-28.42,y0-.11,-26.92,y1+.1),z(16.67)),
    ...ring3(rect(-28.33,y0-.08,-26.95,y1+.07),z(17.25)),
  ]);
});
const sill = hull([
  ...ring3(rect(-29.69,-5.98,-28.25,6.43),z(7.27)),
  ...ring3(rect(-30.18,-6.31,-28.13,6.68),z(7.92)),
  ...ring3(rect(-30.07,-6.23,-28.25,6.59),z(8.24)),
]);
const squareBase = hull([
  ...ring3(rect(-28.68,-3.73,-22.53,2.50),z(18.15)),
  ...ring3(rect(-28.68,-3.73,-22.53,2.50),z(23.29)),
  ...ring3(rect(-28.24,-3.28,-22.98,2.04),z(25.28)),
]);

function circle(cx,cy,r,n=28) {
  return Array.from({length:n},(_,i)=>{
    const a=2*Math.PI*i/n; return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
  });
}
const center = [-25.61,-.62];
const round = (radius,lev) => ring3(circle(...center,radius),z(lev));
const pedestal = hull([...round(2.40,24.88),...round(2.57,25.30),...round(2.57,25.62)]);
const lantern = prism(circle(...center,2.22),z(25.28),z(29.79));
const rim = hull([...round(2.18,29.24),...round(2.63,29.75),...round(2.62,30.05)]);
const dome = hull([...round(2.58,29.94),...round(2.49,30.49),...round(2.18,31.02),
  ...round(1.70,31.49),...round(1.02,31.91),...round(.44,32.20)]);
const finial = hull([...round(.47,31.98),...round(.52,32.49),...round(.41,33.08),
  ...round(.30,33.49),[center[0]+.03,center[1]+.02,z(33.75)]]);

const columns = [-5.64,-1.80,1.96,5.72].map(y=>{
  const profile=(r,x,h)=>ring3(circle(x,y,r,16),z(h));
  return union([
    hull([...profile(.33,-29.72,7.77),...profile(.57,-29.85,8.20),...profile(.51,-29.85,8.52)]),
    hull([...profile(.48,-29.81,8.37),...profile(.43,-29.79,15.38)]),
    hull([...profile(.43,-29.79,15.34),...profile(.64,-29.74,15.72),...profile(.61,-29.72,16.25)]),
  ]);
});

function niche(width,sillNap,head,rise,depth,project) {
  const w = width/2;
  const profile = [[-w,sillNap],[w,sillNap],...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const ring = (d,drop)=>profile.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(.62,-.77),...ring(-depth,depth+.20)]);
}
const front = (x,y) => (u,d) => [x-d,y+u];
const side = (y,x,sign) => (u,d) => [x+u,y+sign*d];
const portalCuts = [-3.88,.18,4.06].map(y=>niche(2.87,2.49,6.82,1.31,.66,front(-29.86,y)));
const frontWindows = [-3.81,.12,3.98].map(y=>niche(2.72,8.67,15.13,1.20,.69,front(-29.83,y)));
const blindNiches = [-8.52,8.56].flatMap(y=>[
  niche(2.60,2.50,6.70,1.16,.33,front(-28.2,y)),
  niche(2.47,8.73,15.01,1.09,.34,front(-28.2,y)),
]);
const naveWindows = [-23.74,-18.68,-13.64,-8.60,-3.58,14.61,18.86].flatMap(x=>[
  niche(2.50,5.55,14.07,1.25,.44,side(11.42,x,1)),
  niche(2.54,5.51,13.82,1.23,.43,side(-11.04,x,-1)),
]);
const lanternOpenings = Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  return niche(.95,26.06,29.22,.45,.56,(u,d)=>
    [center[0]+(2.19+d)*nx-u*ny,center[1]+(2.19+d)*ny+u*nx]);
});
const church = union([
  prism(outline,base,z(4.41)),nave,transept,northEntry,southEntry,...annexes,
  facadeShoulders,pediment,entablature,sill,...cornices,...columns,squareBase,pedestal,lantern,rim,dome,finial,
]).subtract(union([...portalCuts,...frontWindows,...blindNiches,...naveWindows,...lanternOpenings]));
const parts = church.decompose();
if (church.status() !== 'NoError' || church.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep = downFaces(church,base);
if (steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',church]],
  catalog: {
    name: 'St. Josephkerk (Haarlem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-32,-10],[-33,-5],[-33,0],[-32,5],[-31,10],[-24,-12.3],[-13,-12.2],
      [-7,-13.2],[-2,-13],[4,-19],[10,-19],[18,-13],[21,-13],[29,-10],[32,-4],[38,-1],
      [33,7],[28,12],[18,10.3],[13,16],[7,20.4],[-1,16],[-8,12.2],[-21,12.4]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000063276'],
    description: 'Neoclassicistische Sint-Josephkerk van H.H. Dansdorp met drie portalen, vrij geprofileerde zuilen, een timpaan en een ronde koepellantaarn.',
    realWorld: {construction:'1841–1843',groundNapM:groundNap,naveRidgeNapM:21.8,lanternTopNapM:33.75,bagFootprintM2:1474.13},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/19302',
      'https://rkhaarlem.nl/kerken/joseph-haarlem/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Josephkerk,_Haarlem',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000063276',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
