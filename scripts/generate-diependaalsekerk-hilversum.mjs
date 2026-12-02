// Diependaalsekerk in Hilversum, D.A. van Zanten, 1925.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'diependaalsekerk-hilversum';
const origin = [140334,469313];
const angle = Math.atan2(-0.1624,1);
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 15.62;
const base = 0;
const nap = z => z-groundNap;

function roofed(outline,planes) {
  let solid=prism(outline,base,39);
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return solid;
}

function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

// Beide steile kappen lopen tot op de gemetselde hoeken van de kruisvorm.
const longRoof=[[1.406,0.001,31.322],[-1.408,-0.002,33.650]];
const longHall=roofed([[-8.44,-16.05],[-6.03,-16.05],[-6.03,-15.84],[7.51,-15.84],
  [7.51,-16.05],[9.93,-16.05],[9.93,-6.79],[9.84,5.80],[9.842,17.493],
  [7.192,17.497],[7.191,17.277],[-5.918,17.30],[-5.917,17.52],[-8.548,17.524],
  [-8.52,5.80]],longRoof);

const crossRoof=[[0.001,1.404,37.135],[0.001,-1.401,27.722]];
const crossHall=roofed([[-10.86,-12.52],[12.36,-12.53],[12.35,-9.88],[12.14,-9.88],
  [12.06,3.23],[12.27,3.23],[12.25,5.885],[-10.94,5.883],[-10.93,3.25],
  [-10.72,3.25],[-10.66,-9.88],[-10.87,-9.88]],crossRoof);

const details=[longHall,crossHall];

// Een klein daklicht op het oostelijke vlak van de achterste kap.
const roofLightX=4.78;
const roofLightY=6.76;
const roofLightPlan=rect(roofLightX-0.42,roofLightY-0.56,roofLightX+0.42,roofLightY+0.56);
details.push(roofed(roofLightPlan,[[-1.408,-0.002,33.85]]).trimByPlane([0,0,1],nap(25.2)));

// Uit het driehoekige straatfront rijst de brede gemetselde torenschacht.
const shaft=rect(-1.83,-16.18,3.33,-10.65);
const shaftCrown=rect(-1.78,-16.07,3.32,-10.64);
details.push(taper(shaft,shaftCrown,groundNap,40.44));
const [tx,ty]=[0.87,-13.73];
const lantern=rect(-0.95,-15.60,2.73,-11.88);
details.push(prism(lantern,nap(39.89),nap(46.43)));

const roofFoot=rect(-1.07,-15.68,2.85,-11.79);
const crown=rect(0.90,-13.84,1.04,-13.68);
const topNap=51.27;
details.push(hull([...ring3(lantern,nap(46.14)),...ring3(roofFoot,nap(46.39)),
  ...ring3(roofFoot,nap(46.62))]),taper(roofFoot,crown,46.56,topNap));

// Oplopende verticale ribben bekronen de schacht rondom de smalle klokgeleding.
for (const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]) {
  const edge=[dx<0?-1.77:dx>0?3.29:0.76,dy<0?-16.06:dy>0?-10.66:-13.34];
  for (const pos of [-2.30,-1.72,-1.16,-0.58,0,0.58,1.16,1.72,2.30]) {
    const [x,y]=[edge[0]-dy*pos,edge[1]+dx*pos];
    const plan=(a,h)=>rect(x+a*dx-h,y+a*dy-h,x+a*dx+h,y+a*dy+h);
    const high=41.47+Math.abs(pos)*0.27;
    details.push(hull([...ring3(plan(-0.17,0.13),nap(37.32+Math.abs(pos)*0.10)),
      ...ring3(plan(0.034,0.19),nap(37.85+Math.abs(pos)*0.10)),
      ...ring3(plan(0.034,0.19),nap(high-0.19)),
      ...ring3(plan(-0.05,0.11),nap(high))]));
  }
}
for (const [x,y] of [[-1.82,-16.11],[3.32,-16.13],[-1.77,-10.71],[3.31,-10.68]]) {
  details.push(taper(rect(x-0.21,y-0.23,x+0.21,y+0.23),rect(x-0.15,y-0.16,x+0.15,y+0.16),groundNap,41.98));
}

// De hoofdtoegang heeft een betonnen dekplaat, stompe penanten en een lage stoep.
details.push(prism(rect(-1.34,-17.59,2.83,-15.94),base,nap(19.34)));
details.push(hull([...ring3(rect(-1.32,-17.56,2.81,-15.81),nap(18.87)),
  ...ring3(rect(-1.58,-17.80,3.07,-15.75),nap(19.31)),
  ...ring3(rect(-1.58,-17.80,3.07,-15.75),nap(19.55))]));
details.push(taper(rect(-1.45,-18.04,3.01,-16.24),rect(-1.33,-17.91,2.89,-16.24),groundNap,15.92));

// De hoeken en lage plint springen volgens het bestaande metselwerk in en uit.
const sides=[
  {x:-10.69,sign:-1,from:-9.91,to:3.26},
  {x:12.10,sign:1,from:-9.90,to:3.22},
];
for (const {x,sign,from,to} of sides) {
  const [a,b]=[x-0.36*sign,x+0.13*sign].sort((a,b)=>a-b);
  const [c,d]=[x-0.32*sign,x-0.15*sign].sort((a,b)=>a-b);
  details.push(hull([...ring3(rect(c,from+0.06,d,to-0.06),nap(18.38)),
    ...ring3(rect(a,from+0.06,b,to-0.06),nap(18.84)),...ring3(rect(a,from+0.06,b,to-0.06),nap(19.11))]));
}

function opening(width,foot,head,corner=0.11) {
  const a=width/2;
  return [[-a,foot],[a,foot],[a,head-corner],[a-corner,head],
    [-a+corner,head],[-a,head-corner]];
}

function recess([x,y],[nx,ny],poly,depth=0.36) {
  const foot=Math.min(...poly.map(p=>p[1]));
  const rim=(v,drop)=>poly.map(([u,z])=>[
    x+nx*v-ny*u,y+ny*v+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(0.56,-0.70),...rim(-depth,1.42*depth)]);
}

const windows=[
  recess([0.75,-17.60],[0,-1],opening(2.56,15.89,19.03),1.01),
  recess([0.68,-16.13],[0,-1],opening(0.31,33.39,34.49),0.28),
  recess([0.64,-16.13],[0,-1],opening(0.33,30.01,31.35),0.25),
];
for (const x of [-4.94,-3.84,-2.77,4.16,5.26,6.36]) {
  windows.push(recess([x,-15.85],[0,-1],opening(0.84,16.98,19.67),0.41));
  windows.push(recess([x,-15.85],[0,-1],opening(0.83,20.18,21.68),0.32));
}
for (const x of [-0.18,0.73,1.64]) {
  windows.push(recess([x,-16.13],[0,-1],opening(0.68,22.69,28.37),0.45));
  windows.push(recess([x,-16.13],[0,-1],opening(0.62,19.63,20.92),0.28));
}
for (const x of [-3.34,4.75]) {
  windows.push(recess([x,-15.84],[0,-1],opening(0.52,24.49,26.67),0.33));
}
for (const [x,side,v] of [[-10.69,-1,-10.91],[12.11,1,-10.96]]) {
  windows.push(recess([x+0.22*side,v],[side,0],opening(1.37,16.01,19.11),0.50));
  for (const y of [-7.4,-5.7,-4.0,-2.3,-0.6,1.1]) {
    const top=30.49-0.65*Math.abs(y+3.36);
    windows.push(recess([x,y],[side,0],opening(0.99,22.44,top),0.49));
  }
  for (const y of [-7.75,-5.93,-4.15,-2.38,-0.61,1.16]) {
    windows.push(recess([x,y],[side,0],opening(0.92,16.79,18.36),0.40));
  }
}
for (const x of [-5.23,-3.52,-1.81,-0.10,1.61,3.32,5.03,6.74]) {
  windows.push(recess([x,17.30],[0,1],opening(0.89,16.77,19.10),0.49));
}
for (const x of [-2.8,-1.60,-0.40,0.80,2.00,3.20,4.40]) {
  const top=28.74-0.43*Math.abs(x-0.80);
  windows.push(recess([x,17.30],[0,1],opening(0.69,22.28,top),0.46));
}
for (const [x,side] of [[-8.54,-1],[9.84,1]]) {
  for (const y of [8.14,10.43,12.72,15.01]) {
    windows.push(recess([x,y],[side,0],opening(0.91,16.81,19.17),0.43));
  }
}

// Luidklokopeningen met afgeschuinde onderkant en een blinde ronde wijzerplaat.
for (const [center,normal] of [
  [[tx,-15.60],[0,-1]],[[2.73,ty],[1,0]],[[tx,-11.88],[0,1]],[[-0.95,ty],[-1,0]],
]) {
  windows.push(recess(center,normal,circle([0,44.82],0.64,16),0.29));
  for (const z of [41.38,41.94,42.50,43.06]) {
    windows.push(recess(center,normal,opening(1.29,z,z+0.31,0.04),0.36));
  }
}
for (const [x,side] of [[-1.81,-1],[3.32,1]]) {
  for (const z of [34.14,29.06]) {
    windows.push(recess([x,-13.58],[side,0],opening(0.43,z,z+1.12),0.36));
  }
}

const church=union(details).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus() + ': ' +
    JSON.stringify(church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const overhangs=downFaces(church,base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug,base,nodes:[['building:diependaalsekerk',church]],
  catalog:{
    name:'Diependaalsekerk (Hilversum)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14,-18],[-10,-19],[-6,-19],[-2,-19],[2,-19],[6,-19],[11,-18],
      [13,-13],[13,-9],[13,-4],[14,0],[14,5],[13,9],[15,14],[15,17],[12,19],[-4,20],
      [-8,18],[-11,13],[-13,8],[-13,4],[-14,0],[-14,-5],[-15,-10],[-13,-14]],
    replacesBuildings:['NL.IMBAG.Pand.0402100001490741'],
    description:'Protestantse kruiskerk uit 1925 met een driehoekig straatfront, rechte gemetselde toren en een kleine tentkap.',
    realWorld:{
      referenceGroundMetresAboveNap:groundNap,naveRidgeMetresAboveNap:32.53,
      estimatedTowerRoofMetresAboveNap:topNap,
    },
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001490741',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://dudokarchitectuurcentrum.nl/andere-werken/diependaalsekerk-1925-d-a-van-zanten/',
      'https://mystery.church/',
      'https://www.tgooi.info/kerken/diependaalsekerk.php',
      'https://commons.wikimedia.org/wiki/File:Diependaalse_kerk.jpg',
      'https://www.hilversumsnieuws.nl/religie/religie/353532/diependaalse-kerk-viert-100-jarig-jubileum-met-feestelijke-di',
    ],
  },
});
