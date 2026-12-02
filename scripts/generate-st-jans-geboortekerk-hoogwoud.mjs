// St.-Jans Geboortekerk in Hoogwoud, Th. en W.B.G. Molkenboer, 1863–1865.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='st-jans-geboortekerk-hoogwoud';
const origin=[124929,525117];
const angle=Math.atan2(0.3939,1);
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=0.36;
const base=0;
const nap=z=>z-groundNap;

function roofed(plan,planes) {
  let solid=prism(plan,base,43);
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return solid;
}

function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

const hallRoof=[[0.021,1.351,16.33],[-0.025,-1.323,17.404]];
const nave=roofed(rect(-18.86,-4.58,17.68,5.27),hallRoof);
const choirPlan=[[-18.51,-3.56],[-20.20,-2.98],[-22.20,-0.75],[-22.22,2.13],
  [-20.72,4.76],[-18.25,5.51],[-16.35,5.50],[-16.34,-3.57]];
const choir=roofed(choirPlan,[...hallRoof,[1.357,0.023,40.69],[1.098,-0.79,36.838],[1.19,0.69,38.49]]);
const northAisle=roofed([[-11.91,4.90],[16.87,4.90],[16.88,8.47],[17.78,8.44],
  [17.80,9.02],[16.39,9.09],[12.15,9.12],[12.15,9.08],[8.46,9.06],[-11.91,9.04]],
  [[-0.013,-0.636,13.109]]);
const southAisle=roofed([[-12.02,-8.07],[12.53,-8.38],[16.70,-8.50],[16.73,-7.95],
  [16.82,-4.33],[-12.02,-4.33]],[[0.011,0.639,12.559]]);
const northArm=roofed([[-11.91,-0.01],[-3.61,-0.01],[-3.68,12.90],
  [-4.33,13.24],[-11.43,13.11],[-11.91,12.52]],
  [[1.544,-0.017,29.007],[-1.532,0.032,4.796]]);
const southArm=roofed([[-11.88,-11.19],[-3.53,-11.40],[-3.64,-0.70],[-11.88,-0.70]],
  [[1.579,-0.055,29.371],[-1.553,-0.053,3.950]]);
const details=[nave,choir,northAisle,southAisle,northArm,southArm];

// Lage ruimten aan het kerkhof en de nevenruimten uit de tweede BAG-contour.
details.push(roofed([[-11.91,8.90],[8.05,9.00],[8.04,12.30],[-4.09,12.31],
  [-3.02,13.38],[-3.56,13.96],[-4.34,13.26],[-6.70,13.25],[-6.70,14.57],[-10.83,14.57],
  [-10.83,13.11],[-11.96,13.12]],[[0.015,-0.006,3.969]]));
details.push(roofed([[-4.83,9.08],[8.07,9.08],[8.07,12.30],[-4.83,12.30]], [[-0.001,-0.011,3.284]]));
details.push(roofed([[-20.224,-8.725],[-19.60,-7.66],[-17.63,-7.66],[-17.65,-4.83],
  [-11.86,-4.83],[-11.85,-17.91],[-19.21,-17.94],[-20.20,-16.87]], [[-0.002,0.005,4.702]]));
details.push(roofed(rect(-15.35,-7.58,-11.87,-3.34), [[0.006,0.006,4.404]]));
details.push(roofed([[-11.93,-11.0],[-4.03,-11.0],[-4.03,-8.04],
  [12.49,-8.37],[12.48,-9.16],[12.06,-9.17],[12.06,-13.51],[9.33,-13.52],
  [9.34,-17.27],[-1.97,-17.87],[-11.93,-17.90]],[[0,0.007,3.491]]));
details.push(roofed([[-11.91,-12.20],[-0.65,-11.93],[-0.69,-17.90],[-11.91,-17.90]],
  [[-0.003,0.019,4.33]]));
details.push(roofed([[-0.82,-17.88],[9.34,-17.28],[9.34,-16.53],[-0.82,-16.94]],[[0.032,-0.71,-5.075]]));

// Rechte west- en oostfronten van de dwarskap, met hoge gevelvelden.
for (const [outline,planes] of [
  [rect(-11.89,12.86,-4.27,13.27),[[1.544,-0.017,29.28],[-1.532,0.032,5.04]]],
  [rect(-11.87,-11.38,-3.53,-10.97),[[1.579,-0.055,29.62],[-1.553,-0.053,4.20]]],
]) {
  details.push(roofed(outline,planes));
}

// Voorstaande toren met drie vierkante geledingen en een achtzijdige kloklantaarn.
const towerFoot=rect(16.73,-3.04,22.26,3.28);
const towerTopPlan=rect(16.88,-2.91,22.18,3.18);
const [tx,ty]=[19.42,0.17];
const oct = (r,x=tx,y=ty)=>circle([x,y],r,8,Math.PI/8);
details.push(taper(towerFoot,towerTopPlan,groundNap,23.05));
function belt(lo,upper,z,height) {
  return hull([...ring3(lo,nap(z-0.78)),...ring3(upper,nap(z)),
    ...ring3(upper,nap(z+height))]);
}
for(const [z,margin,height] of [[1.23,0.12,0.20],[7.09,0.15,0.15],[15.25,0.16,0.19],[20.41,0.22,0.18]]) {
  const lower=rect(16.94,-2.77,22.04,3.04);
  const lip=rect(16.77-margin,-2.99-margin,22.23+margin,3.24+margin);
  details.push(belt(lower,lip,z,height));
}
details.push(taper(towerTopPlan,oct(2.49),22.97,24.54),
  prism(oct(2.49),nap(24.45),nap(29.27)),belt(oct(2.48),oct(2.64),29.25,0.21));
const spireNap=41.19;
details.push(taper(oct(2.63),oct(1.95),29.37,32.13),
  taper(oct(1.94),oct(0.10,19.59,0.15),32.09,spireNap));

// Achtzijdig vieringtorentje aan het kruispunt van de twee kappen.
const [cx,cy]=[-7.96,0.53];
const lantern=r=>circle([cx,cy],r,8,Math.PI/8);
const crossingTop=24.29;
details.push(taper(lantern(1.29),lantern(1.00),14.73,18.42),
  prism(lantern(1.00),nap(18.34),nap(20.37)),belt(lantern(0.98),lantern(1.14),20.31,0.13),
  taper(lantern(1.13),circle([-7.78,0.56],0.085,8,Math.PI/8),20.41,crossingTop));

// Steunberen lopen over een afgeschuind bovenvlak terug naar de kerkmuur.
function buttress([x,y],[nx,ny],width,depth,top) {
  function plan(d0,d1,half) {
    return [[d0,-half],[d1,-half],[d1,half],[d0,half]].map(([u,v])=>[
      x+nx*u-ny*v,y+ny*u+nx*v,
    ]);
  }
  return hull([...ring3(plan(-0.49,depth,width/2),base),
    ...ring3(plan(-0.44,depth-0.04,width/2),nap(top-1.11)),
    ...ring3(plan(-0.43,0.06,width/2-0.04),nap(top))]);
}
for (const [x,y,side,top] of [
  [8.40,9.10,1,7.88],[12.53,9.10,1,7.89],[16.74,9.06,1,7.76],
  [16.34,-8.37,-1,7.70],[-17.86,5.50,1,9.61],[-14.91,5.28,1,9.34],
  [-17.84,-3.57,-1,9.35],[-14.82,-3.52,-1,9.47],
]) {
  details.push(buttress([x,y],[0,side],0.77,0.86,top));
}
for (const [[x,y],normal,top] of [
  [[-20.46,4.97],[-0.72,0.69],9.57],[[-22.13,2.35],[-0.91,0.41],9.07],
  [[-22.11,-0.43],[-0.97,-0.24],9.00],[[-20.52,-2.68],[-0.73,-0.68],8.96],
  [[-11.82,12.83],[-0.71,0.71],11.66],[[-4.16,13.06],[0.68,0.73],11.29],
  [[-11.72,-10.87],[-0.72,-0.69],10.89],[[-4.20,-11.05],[0.67,-0.74],10.87],
  [[16.83,8.75],[0.72,0.69],8.76],[[16.52,-8.16],[0.70,-0.72],8.71],
  [[-11.88,8.80],[-1,0],8.84],[[-11.88,-6.88],[-1,0],8.99],
]) {
  details.push(buttress([x,y],normal,0.72,0.76,top));
}

function roundArch(width,foot,head,rise) {
  const r=width/2;
  const outline=[[-r,foot],[r,foot]];
  for(let i=0;i<=12;i++) {
    const a=Math.PI*i/12;
    outline.push([r*Math.cos(a),head-rise*(1-Math.sin(a))]);
  }
  return outline;
}

function recess([x,y],[nx,ny],profile,depth=0.42) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(0.68,-0.82),...rim(-depth,1.47*depth)]);
}
const windows=[];
windows.push(recess([22.24,0.10],[1,0],roundArch(3.21,0.62,6.70,1.59),0.77),
  recess([22.23,0.10],[1,0],roundArch(2.43,0.64,4.55,0.89),1.18),
  recess([22.20,0.11],[1,0],circle([0,22.09],1.22,24),0.55));
for (const [y,w,top] of [[-1.16,0.91,13.48],[0.13,0.94,14.04],[1.39,0.91,13.48]]) {
  windows.push(recess([22.22,y],[1,0],roundArch(w,8.01,top,w*0.49),0.52));
}
windows.push(recess([22.20,0.13],[1,0],roundArch(2.73,15.77,20.05,1.18),0.24));
for(const y of [-0.55,0.81]) {
  windows.push(recess([22.17,y],[1,0],roundArch(1.04,15.91,19.40,0.52),0.50));
}
for (const [side,edge] of [[-1,-3.00],[1,3.22]]) {
  windows.push(recess([19.58,edge],[0,side],roundArch(2.04,15.98,20.07,0.87),0.43));
  windows.push(recess([16.80,5.94*side+0.14],[1,0],roundArch(2.11,3.85,8.45,0.94),0.51));
}
for(const [edge,side] of [[9.08,1],[-8.23,-1]]) {
  for (const x of [6.36,10.48,14.58]) {
    const foot=side>0?2.16:3.64;
    windows.push(recess([x,edge],[0,side],roundArch(1.94,foot,8.15,0.98),0.47));
  }
}
for(const [[x,y],normal] of [
  [[-22.19,0.76],[-1,0]],[[-21.45,3.53],[-0.83,0.48]],[[-19.32,5.05],[-0.34,0.94]],
  [[-21.38,-1.69],[-0.82,-0.57]],[[-19.29,-3.31],[-0.32,-0.94]],
]) {
  windows.push(recess([x,y],normal,roundArch(1.57,3.76,11.02,0.83),0.48));
}
for(const [edge,side] of [[13.25,1],[-11.37,-1]]) {
  windows.push(recess([-7.96,edge],[0,side],roundArch(2.97,4.57,13.77,1.47),0.49));
  windows.push(recess([-7.96,edge],[0,side],circle([0,15.12],0.63,16),0.36));
}
for(const [x,y] of [[-17.42,-17.91],[-14.45,-17.91],[-10.70,-17.89],[-7.26,-17.89],[-4.08,-17.88]]) {
  windows.push(recess([x,y],[0,-1],roundArch(1.46,1.84,3.62,0.19),0.27));
}
for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const off=2.49*Math.cos(Math.PI/8);
  windows.push(recess([tx+dx*off,ty+dy*off],[dx,dy],roundArch(1.33,25.39,28.32,0.48),0.43));
  const crossOff=1.00*Math.cos(Math.PI/8);
  windows.push(recess([cx+dx*crossOff,cy+dy*crossOff],[dx,dy],roundArch(0.54,18.78,19.94,0.22),0.22));
}

const church=union(details).subtract(union(windows));
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus() + ': ' +
    JSON.stringify(church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const overhangs=downFaces(church,base);
if(overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug,base,nodes:[['building:jans-geboortekerk',church]],
  catalog:{
    name:'St.-Jans Geboortekerk (Hoogwoud)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-26,0],[-24,-4],[-22,8],[-17,11],[-5,14],[3,15],[8,15],[13,15],
      [18,13],[22,9],[26,4],[27,0],[24,-4],[19,-7],[12,-14],[-10,-19],[-17,-21],[-23,-10]],
    replacesBuildings:['NL.IMBAG.Pand.0432100000004317','NL.IMBAG.Pand.0432100000004275'],
    description:'Driebeukige Sint-Jans Geboortekerk met vijfzijdig koor, een achtzijdige lantaarn op de voorstaande toren en een kleine vieringtoren.',
    realWorld:{
      referenceGroundMetresAboveNap:groundNap,naveRidgeMetresAboveNap:16.90,
      estimatedSpireMetresAboveNap:spireNap,crossingSpireMetresAboveNap:crossingTop,
    },
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0432100000004317',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0432100000004275',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://cuatro.sim-cdn.nl/opmeer/uploads/kerkenvisie_2025.pdf?cb=B7rJJgyO#page=58',
      'https://www.openmonumentendag.nl/monument/sint-jans-geboorte-kerk/',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0085.php',
    ],
  },
});
