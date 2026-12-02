// Sint-Bavokerk en aangebouwde pastorie in Heemstede, E.J. Margry, 1878-1879.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-bavokerk-heemstede';
const origin = [102265,485174];
const angle = Math.atan2(-0.124,1);
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.84;
const base = 0;
const nap = z => z-groundNap;

function cutRoof(body,planes) {
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    body=body.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return body;
}

function roofed(outline,planes,bottom=base) {
  return cutRoof(prism(outline,bottom,59),planes);
}

function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

const hallRoof = [[-0.005,1.054,8.644],[0.005,-1.048,34.719]];
const nave = roofed(rect(-26.40,6.98,8.22,17.64),hallRoof);
const choir = roofed([[7.97,6.91],[19.65,7.00],[24.05,7.78],[26.40,8.90],[27.58,11.07],
  [27.77,14.31],[27.52,14.99],[26.15,17.05],[23.58,18.48],[19.77,18.06],[7.97,17.63]],
  [...hallRoof,[-0.918,0.631,35.231],[-0.827,-0.713,49.818]]);
const transept = roofed([[2.84,-1.63],[12.52,-1.72],[13.97,0.82],[14.68,1.29],[14.69,5.92],
  [13.66,10.36],[13.66,23.08],[14.97,27.64],[11.62,27.89],[3.04,27.82],[2.93,24.34],[2.83,6.99]],
  [[1.052,0.006,13.212],[-1.054,0.007,30.132]]);

// Lage zijbeuken onder twee lessenaarsdaken.
const southAisle = roofed([[-26.91,2.59],[-21.92,2.58],[-21.90,2.841],[2.87,2.96],
  [2.87,8.49],[-27.07,8.52],[-27.07,7.11],[-26.42,7.11],[-26.42,3.41],[-26.91,3.41]],[[-0.001,0.688,7.923]]);
const northAisle = roofed([[-26.90,17.06],[2.94,17.39],[2.94,22.43],[-6.36,22.37],
  [-6.36,22.66],[-24.73,22.60],[-26.85,22.45]],[[0.002,-0.692,25.084]]);
const southChoirAisle = roofed([[13.32,1.53],[22.46,2.16],[22.87,3.04],[25.82,5.69],
  [23.84,7.89],[19.76,9.43],[12.24,8.91]],[[-0.003,0.686,7.922]]);
const northChoirAisle = roofed([[13.23,17.35],[23.61,17.65],[25.94,19.46],[25.51,20.05],
  [24.07,22.26],[23.67,22.52],[13.29,22.53]],[[-0.003,-0.711,25.577],[-0.631,-0.599,37.932]]);
const westernVestibule = roofed([[-29.30,9.34],[-25.85,9.35],[-25.85,21.22],
  [-26.75,21.22],[-26.66,18.01],[-27.07,18.01],[-27.07,16.98],[-28.94,16.98],[-28.91,15.77],[-29.31,15.71]], [[0,0,13.15]]);

const details = [nave,choir,transept,southAisle,northAisle,southChoirAisle,northChoirAisle,westernVestibule];

// Veelhoekige westelijke doopkapel.
const baptistery = [[-25.15,20.76],[-27.92,21.14],[-29.50,22.33],[-29.55,23.96],
  [-27.90,25.66],[-26.20,25.71],[-24.78,24.63],[-24.71,21.71]];
details.push(roofed(baptistery,[[0.913,1.135,8.341],[-1.351,-0.363,-17.900],
  [-0.052,-1.335,39.199],[1.117,-0.836,59.322]]));

// De lage sacristie en opbouw van de oostelijke aanbouw aan de noordkant.
details.push(roofed([[-6.81,22.37],[3.05,22.36],[3.05,27.84],[2.54,28.22],
  [2.54,27.08],[1.40,27.08],[1.40,26.56],[-6.81,26.56]],
  [[0,-1.121,34.538],[-0.020,1.055,-18.534],[1.069,0.026,11.355]]));
details.push(roofed([[13.22,21.50],[23.80,22.12],[24.97,22.21],[26.36,24.33],[26.34,26.12],
  [27.17,26.48],[25.39,28.40],[24.77,27.70],[23.15,27.71],[23.15,28.61],[22.48,28.61],
  [22.48,27.71],[17.93,27.71],[17.93,28.49],[17.36,28.49],[17.37,27.65],[14.90,27.65]],
  [[-0.005,-0.04,9.743]]));
details.push(roofed([[3.02,-2.81],[3.77,-2.81],[3.77,-2.40],[10.72,-2.43],[10.72,-3.66],
  [12.94,-3.67],[12.91,-10.55],[13.46,-10.69],[14.60,-1.38],[12.50,-1.43],[3.02,-1.43]],
  [[-0.005,1.373,8.912],[0,0,6.88],[0.763,0,-3.02]]));
details.push(roofed(rect(3.04,-2.80,12.34,-1.48),[[-0.005,1.373,8.912]]));

// Het verbindingslid en het L-vormige pastoriegebouw hebben eigen kapvlakken.
const link = roofed([[12.89,-10.62],[14.32,-12.31],[20.82,-12.31],[22.81,-8.32],
  [22.46,2.26],[20.48,2.69],[18.54,3.12],[17.88,3.13],[13.58,1.71],[12.90,-3.64]],
  [[0.764,-0.001,-3.033],[-0.766,-0.002,24.327]]);
const parsonageBody = roofed([[2.13,-20.95],[17.28,-24.79],[18.60,-19.42],[19.95,-14.21],
  [20.46,-13.02],[17.45,-11.65],[5.19,-8.53],[4.08,-12.85],[2.24,-12.36],[1.32,-15.94],[3.29,-16.45]],
  [[0.237,0.947,30.153],[-0.225,-0.923,3.492],[1.045,-0.259,2.843],[-1.022,0.249,34.603],
  [0.006,-0.004,13.312]]);
const parsonageSouthWing = roofed([[15.45,-23.07],[17.27,-24.78],[21.73,-26.06],[23.30,-20.32],
  [18.68,-19.18],[16.32,-20.60]],[[0.237,0.947,30.153],[-0.24,-0.882,-2.159],[-0.994,0.279,39.299]]);
const parsonageGardenWing = roofed([[18.54,-11.25],[19.95,-14.20],[24.61,-15.40],[24.88,-14.36],
  [26.83,-14.85],[27.79,-11.09],[25.83,-10.59],[26.19,-9.19],[22.78,-8.33]],
  [[0.241,0.964,16.082],[-0.232,-0.937,4.032]]);
details.push(link,parsonageBody,parsonageSouthWing,parsonageGardenWing,
  roofed(rect(12.32,-1.85,14.03,0.66),[[0.764,0,-1.57]]),
  prism(rect(18.65,-12.63,19.28,-12.10),base,nap(9.43)));
details.push(roofed([[1.32,-15.94],[3.35,-16.47],[4.45,-11.92],[2.24,-12.36]],
  [[-0.024,-0.168,9.349],[0.119,0.263,15.501]]));

// De ingebouwde westtoren met een vierkante onderbouw en een achtzijdige klokgeleding.
const [tx,ty] = [-25.54,12.39];
const square = r => rect(tx-r,ty-r,tx+r,ty+r);
const shaft = square(3.32);
const octagon = (r,x=tx,y=ty) => circle([x,y],r,8,Math.PI/8);
details.push(prism(shaft,base,nap(28.83)));
const towerBand = (inner,outer,z) => hull([
  ...ring3(square(inner),nap(z-0.47)),...ring3(square(outer),nap(z)),
  ...ring3(square(outer),nap(z+0.19)),
]);
details.push(towerBand(3.28,3.58,21.97),towerBand(3.28,3.58,28.84));
const cup = square(3.48);
const parapet = prism(cup,nap(28.83),nap(29.76))
  .subtract(prism(square(3.04),nap(29.21),nap(29.90)));
details.push(parapet,prism(octagon(3.43),nap(28.59),nap(37.32)));

const spireNap = 57.84;
details.push(taper(octagon(3.38),octagon(2.73),36.96,39.35),
  taper(octagon(2.72),octagon(0.90,-25.58,12.35),39.29,51.58),
  taper(octagon(0.895,-25.58,12.35),octagon(0.12,-25.51,12.71),51.53,spireNap));

function radialRing(center,normal,profile,depth) {
  const [x,y]=center;
  const [nx,ny]=normal;
  return profile.map(([u,z])=>[x+nx*depth-ny*u,y+ny*depth+nx*u,nap(z)]);
}

function recess(center,normal,profile,depth=0.45) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const shifted=drop=>profile.map(([u,z])=>[u,z-(z>foot+0.03?drop:0)]);
  return hull([...radialRing(center,normal,shifted(-0.89),0.67),
    ...radialRing(center,normal,shifted(1.40*depth),-depth)]);
}

function pointed(width,foot,head,rise) {
  const r=width/2;
  const spring=head-rise;
  return [[-r,foot],[r,foot],[r,spring],[0.75*r,spring+0.47*rise],
    [0.38*r,spring+0.79*rise],[0,head],[-0.38*r,spring+0.79*rise],
    [-0.75*r,spring+0.47*rise],[-r,spring]];
}

const windows = [];
// Vier frontalen met galmnissen en wijzerplaten, afwisselend met smalle blinde velden.
for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const frontCenter=[tx+dx*3.13,ty+dy*3.13];
  const inward=radialRing(frontCenter,[dx,dy],pointed(3.18,29.52,40.18,2.68),-0.55);
  const crown=radialRing(frontCenter,[dx,dy],pointed(3.04,30.69,40.03,2.62),0.27);
  details.push(hull([...inward,...crown, ...radialRing(frontCenter,[dx,dy],
    [[-1.54,29.08],[1.54,29.08]],-0.18)]));
  windows.push(recess([frontCenter[0]+dx*0.28,frontCenter[1]+dy*0.28],[dx,dy],circle([0,36.57],0.88,16),0.39));
  for (const side of [-0.64,0.64]) {
    const center=[frontCenter[0]+dx*0.26-dy*side,frontCenter[1]+dy*0.26+dx*side];
    windows.push(recess(center,[dx,dy],pointed(0.90,30.79,34.94,1.16),0.50));
  }
}

for (const [x,y,r,shoulder,top] of [
  [-25.78,16.68,1.25,18.88,21.85],[-25.68,8.03,1.10,18.78,21.90],
  [13.67,28.37,1.20,23.79,27.23],
]) {
  const outline=circle([x,y],r,8,Math.PI/8);
  details.push(prism(outline,base,nap(shoulder)));
  details.push(taper(outline,circle([x,y],0.12,8,Math.PI/8),shoulder-0.08,top));
}

// Hoofdportaal met trap, twee zijportalen en roosvenster.
details.push(roofed(rect(-29.58,10.13,-28.43,14.71),
  [[0,1.72,10.62-1.72*12.39],[0,-1.72,10.62+1.72*12.39]]));
details.push(taper(rect(-30.20,10.39,-28.63,14.43),rect(-29.56,10.49,-28.63,14.33),groundNap,2.21));
windows.push(recess([-29.56,12.39],[-1,0],pointed(2.94,2.13,8.33,1.66),0.62),
  recess([-28.86,12.40],[-1,0],circle([0,16.68],2.08,20),0.52),
  recess([-29.42,8.72],[-1,0],pointed(1.39,2.05,6.83,0.86),0.42),
  recess([-29.42,16.21],[-1,0],pointed(1.42,2.05,6.96,0.89),0.42));

// De steunberen en raamritmes van de vijf schiptraveeën.
for (const side of [-1,1]) {
  const y=side<0 ? 2.81 : 22.62;
  for (const x of [-22.16,-17.02,-11.83,-6.97,-1.94]) {
    const py=y+0.36*side;
    details.push(taper(rect(x-0.29,py-0.51,x+0.29,py+0.51),
      rect(x-0.21,py-0.41-0.16*side,x+0.21,py+0.41-0.16*side),groundNap,9.77));
  }
  for (const x of [-19.58,-14.40,-9.30,-4.41,0.42]) {
    windows.push(recess([x,y],[0,side],pointed(1.71,4.02,8.98,1.13),0.46));
    const c=side<0 ? 6.99:17.63;
    windows.push(recess([x,c],[0,side],circle([0,15.15],1.28,16),0.49));
  }
}

// Driehoekige dakkapellen aan de dakvoet, met een ingesloten hellende onderkant.
for (const [x,y,top,level] of [
  [-15.5,9.06,20.03,16.36],[-0.19,9.07,20.10,16.37],[14.31,9.18,20.11,16.77],
  [-15.5,16.40,20.03,16.32],[-0.19,16.35,20.06,16.31],[14.31,16.46,20.10,16.50],
  [-20.20,3.72,11.84,9.74],[-4.87,3.81,12.12,10.30],[20.03,3.85,11.90,10.18],
]) {
  const slope=1.73;
  const plan=rect(x-0.47,y-0.50,x+0.47,y+0.65);
  const dormer=roofed(plan,[[slope,0,top-slope*x],[-slope,0,top+slope*x]],nap(level-1.25));
  details.push(dormer);
}

for (const [edge,side] of [[-1.66,-1],[27.90,1]]) {
  const x = 8.11;
  windows.push(recess([x,edge],[0,side],circle([0,16.67],2.11,20),0.60),
    recess([x,edge],[0,side],pointed(3.10,5.96,13.76,1.79),0.53));
  for (const u of [3.42,12.53]) {
    const y=edge-0.17*side;
    details.push(taper(rect(u-0.36,y-0.45,u+0.36,y+0.45),
      rect(u-0.27,y-0.37,u+0.27,y+0.37),groundNap,15.37));
  }
}
for (const [[x,y],normal] of [
  [[25.44,8.44],[0.53,-0.85]],[[27.12,9.95],[0.88,-0.48]],
  [[27.68,12.95],[1,0]],[[26.85,16.02],[0.77,0.64]],[[24.97,17.71],[0.54,0.84]],
]) {
  windows.push(recess([x,y],normal,pointed(1.24,6.01,15.76,1.42),0.52));
}
for (const [x,y,top] of [[26.35,8.71,12.82],[27.73,11.26,14.58],[27.83,14.46,14.66],
  [26.16,17.44,12.86],[25.98,19.72,9.36],[26.30,24.16,8.99],[-28.68,16.43,16.03],
  [-29.42,9.77,22.11],[-29.56,15.34,21.73]]) {
  details.push(taper(rect(x-0.28,y-0.33,x+0.28,y+0.33),
    rect(x-0.20,y-0.21,x+0.20,y+0.21),groundNap,top));
}

for (const [[x,y],normal] of [[[-29.52,23.11],[-1,0]],[[-28.73,24.79],[-0.70,0.70]],
  [[-27.06,25.65],[0,1]],[[-25.53,25.14],[0.70,0.70]]]) {
  windows.push(recess([x,y],normal,pointed(0.78,3.82,6.20,0.68),0.37));
}

// Platte bovenzone met rookkanalen en daklichten op de pastorie.
for (const [x,y,width,depth,top] of [
  [15.82,-17.29,1.08,0.94,14.54],[11.28,-17.77,1.22,0.90,13.71],[9.90,-18.48,1.03,0.83,13.67],
]) {
  details.push(prism(rect(x-width/2,y-depth/2,x+width/2,y+depth/2),nap(13.16),nap(top)));
}

// Gevelritme van het pastoriehuis aan de zuidkant.
for (const [x,y] of [[5.10,-21.70],[8.29,-22.55],[11.43,-23.39],[14.61,-24.21],
  [20.06,-25.60],[24.72,-15.46],[26.12,-14.77]]) {
  windows.push(recess([x,y],[0.26,-0.966],pointed(1.12,3.04,5.84,0.32),0.39),
    recess([x,y],[0.26,-0.966],pointed(1.12,6.51,9.45,0.32),0.39));
}
const parsonageFront=[-0.970,0.243];
for (const [x,y] of [[2.72,-18.53],[1.84,-14.16],[4.62,-10.65]]) {
  windows.push(recess([x,y],parsonageFront,pointed(1.46,6.42,9.42,0.35),0.38));
}
windows.push(recess([1.86,-14.09],parsonageFront,pointed(1.45,2.18,5.75,0.32),0.40),
  recess([1.81,-14.17],parsonageFront,circle([0,10.48],0.46,14),0.31));
for (const y of [-7.45,-3.07,0.52]) {
  windows.push(recess([22.52,y],[1,0],pointed(1.05,3.52,6.04,0.39),0.39));
}

const church = union(details).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus() + ': ' +
    JSON.stringify(church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const overhangs = downFaces(church,base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug,base,nodes:[['building:sint-bavokerk',church]],
  catalog:{
    name:'Sint-Bavokerk (Heemstede)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-32,3],[-33,8],[-33,12],[-33,16],[-31,20],[-32,24],[-29,29],
      [-22,30],[-17,27],[-10,26],[-2,30],[17,31],[26,31],[32,21],[32,15],[32,8],
      [27,1],[29,-6],[28,-17],[24,-26],[7,-25],[0,-22],[-4,-13],[-10,-2],[-17,0],[-22,0]],
    replacesBuildings:['NL.IMBAG.Pand.0397100000000586'],
    description:'Neogotische kruisbasiliek met achtzijdige klokgeleding, hoge naaldspits, vijfzijdig koor en aangebouwde pastorie.',
    realWorld:{
      referenceGroundMetresAboveNap:groundNap,naveRidgeMetresAboveNap:21.78,
      estimatedSpireMetresAboveNap:spireNap,
    },
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0397100000000586',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0075.php',
      'https://hvhb.nl/cpt_erfgoed/orgel-van-de-bavokerk/',
      'https://www.heiligefamilie.nl/heilige-bavo',
      'https://fotosvanheemstede.blogspot.com/2014/04/24-april-2014-fotos-vanaf-de-toren-van.html',
      'https://commons.wikimedia.org/wiki/Category:Bavokerk,_Heemstede',
    ],
  },
});
