// Hoog Catharijne aan het Vredenburg, Utrecht. Alle ontwerppeilen in m NAP.
// node scripts/generate-pand-0344100000011708.mjs [--out reproduce]
import { box, downFaces, hull, prism, rect, ring3, scale, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "pand-0344100000011708";
if (scale !== 1000) throw new Error("Dit ontwerp is afgestemd op schaal 1:1000.");
const origin = [136190.106, 455988.25];
const length = Math.hypot(27.364, 15.549);
const xAxis = [27.364 / length, 15.549 / length];
function local([east, north]) {
  const x = east - origin[0], y = north - origin[1];
  return [x * xAxis[0] + y * xAxis[1], y * xAxis[0] - x * xAxis[1]];
}

// PDOK / BAG, 0344100000011708. Tussenpunten op vrijwel rechte stukken
// uitgedund (6,5 cm). Ook de delen onder het plein en buiten het DSM.
const outline = [
  [136089.581,456109.503], [136106.118,456080.449], [136123.647,456066.823],
  [136127.412,456062.519], [136149.828,456023.041], [136153.109,456012.156],
  [136167.432,455986.949], [136173.119,455978.964], [136196.301,455937.982],
  [136234.301,455871.248], [136239.563,455848.7], [136240.334,455845.818],
  [136244.227,455847.284], [136245.257,455844.614], [136247.67,455839.735],
  [136273.693,455794.521], [136274.859,455792.104], [136277.9,455779.155],
  [136280.098,455775.285], [136279.369,455779.029], [136277.629,455786.394],
  [136281.672,455787.265], [136279.903,455794.776], [136249.211,455848.848],
  [136244.544,455875.38], [136221.415,455916.051], [136223.442,455917.185],
  [136223.51,455917.066], [136256.206,455935.685], [136258.282,455932.032],
  [136259.246,455932.61], [136257.704,455935.322], [136309.66,455964.847],
  [136304.219,455974.419], [136304.444,455975.237], [136299.173,455984.511],
  [136298.355,455984.736], [136294.126,455992.174], [136337.074,456016.251],
  [136310.922,456062.255], [136271.594,456039.907], [136273.407,456036.717],
  [136216.983,456004.654], [136217.47,456003.799], [136190.106,455988.25],
  [136170.878,456022.151], [136145.863,456049.2], [136133.321,456071.243],
  [136115.698,456084.92], [136111.859,456089.293], [136078.625,456147.782],
  [136071.501,456143.603], [136071.445,456143.7], [136070.184,456142.97],
  [136070.202,456142.853], [136085.102,456117.393],
].map(local);
// Maak het naaldvormige einde stomp tot een volle lijnbreedte.
const [tipX, tipY] = outline[18];
outline.splice(18, 1, [tipX - .49, tipY], [tipX + .49, tipY]);

const bottom = .72, street = 3.76, deck = 19.47;
const mass = [prism(outline, bottom, 3.08)], recesses = [];
const build = (...solids) => mass.push(...solids);
const slab = (x0, y0, x1, y1, low, high) => build(box(x0, y0, low, x1, y1, high));
const row = (lo, hi, count, fn) => {
  const step = (hi - lo) / count;
  for (let i = 0; i < count; ++i) fn(lo + (i + .5) * step, step, i);
};

// s langs de gevel, d naar binnen. Bij d=0 ligt het metselwerk.
// Dagkanten, bovendorpels en voeten van de erkers lopen schuin op.
// De buitenste punten van de snijmallen liggen vrij vóór de gevel.
function wall(x, y, sx, sy, dx, dy) {
  const at = (s,d,z) => [x + s*sx + d*dx, y + s*sy + d*dy, z];
  function glass(s, w, low, top, depth=.38, bevel=0) {
    const corners = (d, inset) => {
      const l = s-w/2+inset, r = s+w/2-inset;
      const head = top-1.3*d;
      return [[l,low],[r,low],[r,head-bevel],[r-bevel,head],
        [l+bevel,head],[l,head-bevel]].map(([u,z])=>at(u,d,z));
    };
    recesses.push(hull([...corners(-.85,-.085), ...corners(depth,depth*.10)]));
  }
  function frame(l, r, low, top, lip=.34) {
    build(hull([l,r].flatMap(s => [
      at(s,.26,low-.34), at(s,-lip,low+lip*1.3),
      at(s,-lip,top), at(s,.26,top),
    ])));
  }
  return { glass, frame };
}
const east = x => wall(x,0,0,1,-1,0);
const west = x => wall(x,0,0,1,1,0);
const north = y => wall(0,y,1,0,0,-1);
const south = y => wall(0,y,1,0,0,1);

// Lange hoogbouw. De beide koppen volgen de bochten van de aangrenzende
// BAG-gevel (0344100000142418), begrensd door de eigen voet en LoD 2.2.
const nose = [
  [-8.52,-2.36],[-8.56,.60],[-8.92,2.26],[-9.62,3.55],[-10.74,4.41],
  [-12.03,4.68],[-13.36,4.37],[-14.64,3.47],[-16.44,1.28],
  [-17.96,-1.47],[-18.94,-4.31],[-19.27,-7.12],
];
const tail = [
  [-19.27,-124.64],[-19.01,-126.44],[-18.18,-127.88],[-16.85,-128.88],
  [-15.41,-129.15],[-13.98,-128.80],[-12.68,-127.84],[-11.36,-126.16],
  [-10.03,-123.81],[-9.05,-121.36],[-8.52,-118.85],
];
const tower = [...nose,...tail];
build(prism(tower,2.6,42.34));
// Dakzoom, twee banen op het dak, technische kasten uit DSM en LoD.
const rim = prism(tower,41.9,42.87).subtract(prism(
  tower.map(([x,y])=>[-13.9+(x+13.9)*.81, -62+(y+62)*.979]),41.7,44));
build(rim);
for (const x of [-17.27,-13.12]) slab(x,-117.8,x+2.56,-8.4,42,42.55);
slab(-14.55,-30.1,-11.87,-18.68,42,43.53);
slab(-13.83,-29.4,-12.61,-24.12,43.26,44.16);
slab(-11.94,-17.71,-10.65,-14.53,42,43.49);
slab(-13.89,-96.84,-12.14,-95.12,42,43.55);
slab(-17.27,-58.14,-14.71,-47.21,42,42.92);

// Drie hoge puien onder zes vensterstroken. Een selectie van de kozijnen
// krijgt een vooruitgeschoven kader. Geen vrij hangende vensterbanken.
function towerSide(face, from, to, start) {
  row(from,to,Math.round((to-from)/3.48),(s,w,i)=>{
    for (let k=0;k<6;k++) {
      const sill = 23.88 + 3.02*k;
      const projected = (i*3+k*2+Math.floor(i/4))%7 < 2;
      if (projected) face.frame(s-1.44,s+1.44,sill-.73,sill+2.21,.43);
      face.glass(s,projected ? 1.76 : 2.10,sill,sill+2.04,projected ? .19 : .37);
    }
    if (s < start) {
      for (const [low,high] of [[4.22,9.82],[10.88,16.22],[17.31,22.58]])
        face.glass(s,w-1.12,low,high,.40);
    }
  });
  face.frame(from,to,22.73,23.76,.29);
  face.frame(from,to,41.08,42.24,.31);
}
towerSide(west(-19.27),-123.94,-7.74,0);
towerSide(east(-8.52),-118.12,-2.63,-79.4);

// Smalle staande lichten volgen de gebogen koppen als afzonderlijke facetten.
for (const end of [nose,tail]) {
  for (let i=0;i<end.length-1;i+=2) {
    const [x,y]=end[i], [u,v]=end[Math.min(i+2,end.length-1)];
    const L = Math.hypot(u-x,v-y);
    const f=wall(x,y,(u-x)/L,(v-y)/L,(y-v)/L,(u-x)/L);
    row(0,L,Math.max(1,Math.round(L/3.3)),(s,w)=>{
      for (const [low,hi] of [[4.31,10.05],[11.13,16.34],[17.4,22.56],
        [23.91,28.96],[30.01,35.04],[36.06,41.09]])
        f.glass(s,w-1.08,low,hi,.33);
    });
  }
}


// Glasstraat tussen hoogbouw en hof. Langsprofiel door de AHN-metingen
// op de hartlijn. De lange kap bestaat uit herhaalde flauwe bogen.
const galleryStations = [
  [-78.16,23.12],[-75.55,23.38],[-72.95,23.54],[-70.35,23.39],
  [-67.75,23.11],[-65.15,23.37],[-62.55,23.54],[-59.95,23.38],
  [-57.35,23.12],[-54.75,23.38],[-52.15,23.54],[-49.55,23.38],
  [-46.95,23.11],[-44.35,23.38],[-41.75,23.54],[-39.15,23.38],
  [-36.55,23.11],[-33.95,23.38],[-31.35,23.54],[-28.75,23.38],
  [-26.15,23.11],[-23.1,23.37],[-19.48,23.66],[-15.1,23.32],
  [-10.2,22.68],[-5.48,21.98],
];
// Vlakke oplegging onder de dwarsroeden en een afgeronde kruin,
// met ook op de top van elk veld een volle printlijn.
const gallery = galleryStations.flatMap(([y,z],i) => {
  if (i===0 || i>22 || i%2) return [[y,z]];
  const half = i%4===0 ? 1.48 : .49;
  return [[y-half,z],[y+half,z]];
});
function longitudinal(left,right,profile,base,extra=0) {
  const section = [[profile[0][0],base],[profile.at(-1)[0],base],
    ...profile.slice().reverse().map(([y,z])=>[y,z+extra])];
  // (profiel-y, profiel-z, lengte) naar (lengte, y, z).
  build(prism(section,left,right).rotate([90,0,90]));
}
slab(-9.45,-78.16,13.2,-5.48,2.5,21.78);
longitudinal(-8.98,12.85,gallery,21.33);
for (const x of [-6.91,-2.36,2.19,6.74,11.29])
  longitudinal(x,x+.95,gallery,21.51,.39);
for (let i=4;i<=20;i+=4) {
  const [y,z]=galleryStations[i];
  slab(-8.75,y-.54,12.64,y+.54,22.59,z+.64);
}
slab(-8.94,-19.94,12.8,-18.96,23.27,24.17);

// Het dak van de onderbouw draagt de binnentuin. De knik in de onderbouw
// en de korte uitbouw aan de achterzijde komen uit de BAG-ring.
// De gevellijn van de bovenbouw loopt door over de knik. Op beide stukken
// van het plein ligt de overgang dak/straat in het DSM bij x ≈ 96.
// Overlappende BAG 0344100000142375 heeft hier x = 95,81 en y = -7,27.
// Het glas ligt juist voor deze lijn, de buitenzijde van de stijlen
// nog 39 cm verder. Het nulpunt en de hele BAG-voet blijven ongewijzigd.
const squareX = 96.25, streetY = -6.8125;
const front = [[squareX,-79.30],[squareX,streetY],[12.34,streetY]];
const back = [[12.34,-78.22],[31.58,-78.22],[31.58,-82.41],[32.54,-82.41],
  [32.54,-79.30]];
// De BAG-grens springt hier onder de pui terug. Laat de print vanaf
// de verzonken voet in één schuin vlak naar de etalagedorpel uitlopen.
const undercut = hull([-80,-47.81].flatMap(y=>[
  [91.43,y,0],[97,y,0],[97,y,6.12],
]));
build(prism([...back,...front],.88,deck).subtract(undercut));
build(prism([[83.94,-79.30],...front,[12.34,-22.67],
  [32.31,-22.67],[32.31,-20.04],[39.59,-20.04],[39.59,-22.12],
  [83.94,-22.12]],18.95,28.73));
// Galerijen met terugliggende bovenste bouwlaag.
slab(13.13,-23.67,82.68,-19.75,19,25.51);
slab(82.31,-79.30,84.43,-21.8,19.1,25.51);
slab(22.12,-78.22,26.54,-36.11,18.9,25.54);
build(prism([[25.54,-78.22],...back.slice(1),[79.24,-79.30],
  [79.24,-75.66],[31.92,-75.66],[31.92,-36.11],[25.54,-36.11]],19,28.64));
slab(11.91,-78.14,13.73,-8.71,18.86,29.42);
slab(13.16,-78.18,16.47,-73.25,19,29.39);

// Vlakke lichtstraat aan de tuin, stijgend naar de hoge rand.
// Verdeling van het glas en de opstanden afgelezen op de orthofoto.
const gardenLight = [[-36.18,20.88],[-26.54,19.99]];
longitudinal(16.26,79.43,gardenLight,19);
row(16.26,79.43,12,s=>longitudinal(s-.47,s+.47,gardenLight,19,.33));
slab(16.26,-36.27,79.43,-35.28,19,21.28);
slab(16.26,-27.42,79.43,-26.44,19,20.39);

// U-vormig dak op de hof, terugliggende technische kern en beide kappen.
build(prism([[39.2,-63.54],[68.66,-63.54],[68.66,-39.62],
  [59.43,-39.62],[59.43,-45.14],[60.48,-45.14],[60.48,-54.89],
  [47.32,-54.89],[47.32,-39.72],[39.2,-39.72]],19.12,22.18));
slab(39.2,-39.93,47.23,-37.49,19.1,21.24);
slab(59.56,-39.98,68.66,-37.49,19.1,21.24);
slab(52.62,-52.09,55.77,-40.04,19,22.64);
for (const y of [-51.88,-48.42,-44.96])
  slab(52.88,y,55.54,y+2.34,22,23.15);
slab(56.82,-45.29,59.39,-37.91,19,21.91);
slab(53.16,-39.95,57.22,-37.91,19,21.32);

// Dakranden, opbouwen en groepen panelen. Iedere tafel heeft een eigen
// hellend bovenvlak. Kleine cellen zijn samengenomen tot hele rijen.
function panels(x0,y0,x1,y1,nx,ny,z) {
  row(x0,x1,nx,(x,w)=>row(y0,y1,ny,(y,d)=>{
    const a=x-w/2+.47, b=x+w/2-.47, l=y-d/2+.47, r=y+d/2-.47;
    build(hull([...ring3(rect(a,l,b,r),z-.31),
      [a,l,z+.26],[b,l,z+.26],[a,r-.94,z+.65],[b,r-.94,z+.65],
      [a,r,z+.65],[b,r,z+.65]]));
  }));
}
slab(12.54,streetY-1.02,squareX,streetY,28.21,29.13);
slab(squareX-1.04,-79.30,squareX,streetY-.64,28.32,29.13);
slab(13.27,-22.67,32.31,-21.71,28.3,29.12);
slab(39.59,-22.12,84.86,-21.14,28.3,29.12);
slab(83.94,-78.82,84.94,-22.04,28.13,29.12);
slab(37.22,-17.71,40.31,-15.08,28.31,29.83);
slab(72.08,-15.28,77.43,-12.76,28.25,30.36);
slab(86.21,-61.34,88.62,-58.63,28.24,29.82);
slab(88.14,-61.43,92.44,-58.59,28.32,30.34);
slab(85.64,-66.08,87.11,-63.47,28.26,30.19);
panels(23.23,-16.10,35.87,-9.41,2,2,28.73);
panels(23.23,-20.99,29.51,-16.10,1,1,28.73);
panels(40.51,-16.10,71.64,-9.41,5,2,28.73);
panels(44.01,-20.83,60.68,-16.10,3,1,28.73);
panels(65.12,-20.83,80.58,-16.10,3,1,28.73);
panels(78.09,-16.10,93.62,-9.41,3,2,28.73);
panels(80.58,-20.83,93.62,-16.10,2,1,28.73);
panels(85.31,-45.76,93.62,-20.83,2,6,28.73);
panels(85.31,-55.65,94.65,-46.11,2,2,28.73);
panels(85.31,-78.79,94.65,-67.11,2,3,28.73);
panels(26.04,-73.89,31.49,-39.22,2,7,28.64);
panels(26.04,-78.04,31.49,-74.26,2,1,28.64);
panels(33.54,-79.18,78.91,-75.77,9,1,28.64);


// Vredenburg. De lange etalages hebben een eigen kalf met bovenlicht,
// daarboven een tweede hoge glaspartij. Op de woonlagen staan een breed
// en een smal raam samen tussen de penanten. De tussenstijl verspringt
// ten opzichte van het hart. De verdeling is een ontwerpschatting.
function windowPairs(face, left, right, count, sill) {
  row(left,right,count,(s,w,i)=>{
    const l=s-w/2, r=s+w/2;
    const pane = (a,b,low,top,bevel=0) =>
      face.glass((a+b)/2,b-a,low,top,.39,bevel);
    for (const [a,b] of [[l+.65,s-.51],[s+.51,r-.65]]) {
      pane(a,b,sill,8.94);
      pane(a,b,10.15,11.86);
      pane(a,b,12.88,16.79,.28);
    }
    const split = s + (i%2 ? -.32 : .32);
    for (const z of [18.23,21.60,24.97]) {
      pane(l+.65,split-.5,z,z+2.18);
      pane(split+.5,r-.65,z,z+2.18);
    }
    // Laat ook de voet van de stijlen in het schuine steunvlak grijpen.
    // De vensterparen krijgen om en om een vooruitstekende borstwering.
    if (i) face.frame(l-.54,l+.54,sill+.12,27.74,.26);
    face.frame(s-.46,s+.46,sill+.12,16.97,.13);
    if (i%2===0) {
      face.frame(l+.08,r-.08,20.55,21.57,.18);
      face.frame(l+.08,r-.08,23.92,24.94,.18);
    }
  });
  face.frame(left,right,9.09,10.12,.19);
  face.frame(left,right,16.94,18.19,.36);
}

// Het raster loopt om de hoek door aan de straatkant. Beide zijden van
// de pleinwand staan in hetzelfde vlak, tot aan de zuidelijke pandgrens.
const square=east(squareX), streetFace=north(streetY);
const leftJamb=-36.25, rightJamb=-26.48;
windowPairs(square,-78.67,leftJamb,7,5.34);
windowPairs(square,rightJamb,-7.49,3,4.78);
windowPairs(streetFace,13.61,95.57,12,4.67);
square.frame(-79.30,-78.12,5.46,27.78,.24);
square.frame(-8.04,streetY,4.43,27.78,.24);
streetFace.frame(13.06,14.16,4.43,27.78,.24);
streetFace.frame(95.02,squareX,4.43,27.78,.24);
square.frame(-79.30,streetY,27.36,28.64,.35);
streetFace.frame(13.06,squareX,27.36,28.64,.35);

// Het portaal ligt op de as van de dwarskap, bij de uitsparing in BAG
// 0344100000142375 (y = -35,58 tot -27,14). Drie deurvakken onder een
// uitkragende luifel en een afzonderlijk verdiept venster erboven.
// De binnenste mal begint op het glasvlak, achter de brede dagkanten.
const centre=(leftJamb+rightJamb)/2, portalWidth=8.48;
const portalDepth=1.35;
const inner=east(squareX-portalDepth);
for (const s of [leftJamb,rightJamb])
  square.frame(s-.59,s+.59,4.16,27.92,.55);
square.glass(centre,portalWidth,4.39,9.95,portalDepth,.62);
square.glass(centre,portalWidth,11.68,18.47,portalDepth,.86);
square.frame(leftJamb-.59,rightJamb+.59,9.86,11.68,.62);
square.frame(leftJamb-.59,rightJamb+.59,18.43,19.74,.32);
row(centre-4.03,centre+4.03,3,(s,w)=>{
  inner.glass(s,w-1.03,4.39,8.19,.64);
  inner.glass(s,w-1.03,11.68,13.57,.44);
  inner.glass(s,w-1.03,14.55,16.67,.44);
});
row(leftJamb,rightJamb,3,(s,w)=>{
  square.glass(s,w-1.34,19.82,23.05,.39);
  square.glass(s,w-1.34,24.09,27.31,.39);
});
square.frame(leftJamb,rightJamb,23.03,24.06,.27);

// Volhoge glaskozijnen in de twee kopgevels van de passage.
function glazedEnd(face,left,right) {
  row(left,right,6,(s,w,i)=>{
    const main=i===2 || i===3;
    face.glass(s,w-1.03,main?4.08:4.71,10.34,main ? .74 : .39);
    face.glass(s,w-1.03,11.41,16.04,.43);
    face.glass(s,w-1.03,17.11,21.04,.39);
    if (i===2 || i===4) face.frame(s-w/2-.46,s-w/2+.46,4.04,21.62,.49);
  });
  face.frame(left,right,10.41,11.36,.41);
  face.frame(left,right,21.08,21.94,.37);
}
glazedEnd(north(-5.48),-7.81,11.78);
glazedEnd(south(-78.16),-7.81,11.78);

// Achterzijde op de grens van het pand. Een reeks brede vakken op het
// ondergebouw, met afzonderlijke kozijnen op de terugspringende vleugels.
function rear(face,l,r,count) {
  row(l,r,count,(s,w)=>{
    face.glass(s,w-1.23,4.37,9.72,.38);
    face.glass(s,w-1.23,10.93,15.92,.36);
  });
  face.frame(l,r,16.14,17.35);
}
function apartments(face,l,r,n,first=20.24,floors=2) {
  row(l,r,n,(s,w)=>{
    for(let i=0;i<floors;i++)
      face.glass(s,w-1.14,first+3.38*i,first+2.41+3.38*i,.36);
  });
}
rear(south(-78.22),13.91,31.29,4);
rear(south(-79.30),32.87,95.57,12);
apartments(south(-79.30),33.07,78.72,14,17.96,3);
apartments(south(-79.30),84.39,95.57,3,17.96,3);
apartments(south(-78.22),22.54,31.19,3,17.96,2);
apartments(east(31.92),-75.18,-36.92,12,19.97);
apartments(north(-75.66),32.47,78.74,14,19.97);
apartments(west(22.12),-77.48,-36.86,10,20.44,1);
apartments(west(82.31),-78.93,-24.12,16,20.32,1);
apartments(south(-23.67),14.12,81.97,19,20.37,1);
apartments(west(83.94),-78.65,-22.82,17,25.89,1);
apartments(south(-22.12),40.01,83.17,13,25.89,1);
apartments(south(-22.67),14.07,31.95,5,25.89,1);
// Smalle opstand aan de glasstraat. Ook ter plaatse van tegenover
// elkaar liggende ramen blijft 1,82 - 2 × 0,36 = 1,10 m materiaal.
apartments(west(11.91),-77.83,-9.07,21,24.59,1);
apartments(east(13.73),-72.97,-24.12,15,20.98);
apartments(north(-36.11),25.98,31.54,2,21.99,1);

// Exporteer één verbonden materiaalvolume met een vlakke onderzijde.
const solid=union(mass).subtract(union(recesses)).translate([0,0,-bottom]).simplify(.001);
const nodes=[["building:Vredenburg",solid]];
if (solid.status() !== "NoError") throw new Error(solid.status());
if (solid.decompose().length!==1 || solid.genus()!==0 || downFaces(solid,0).length)
  throw new Error("Los onderdeel, gat of overhang boven 45 graden");

// Ook na afronding naar de 32-bits posities van de export moeten alle
// hoekpunten van de gesloten manifold van elkaar te onderscheiden zijn.
const mesh = solid.getMesh();
const vertices = new Set();
for (let i=0; i<mesh.vertProperties.length; i+=mesh.numProp) {
  const key = mesh.vertProperties.subarray(i,i+3).join(",");
  if (vertices.has(key)) throw new Error("Samenvallende punten in export bij " + key);
  vertices.add(key);
}
console.log("Manifold", solid.status(), "– één solid, geen overhang boven 45°");

await writeLandmark({
  slug, nodes, base:0,
  catalog: {
    name: "Hoog Catharijne aan het Vredenburg",
    origin, xAxis, groundOffsetMetres: bottom-street,
    groundSamplePoints: [[36,1],[58,2],[92,1],[90,-4],[60,-3],[99,-26],[100,-51],[101,-75]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000011708"],
    description: "Hoog Catharijne aan het Vredenburg in Utrecht. De oorsprong ligt op de BAG-hoek aan de noordwestelijke straatkant. De lokale X-as loopt langs de gevel naar het noordoosten en de Y-as naar het noordwesten. Aan het plein flankeren hoge winkelpuien met bovenlichten een verdiept portaal met drie deurvakken. De vensterparen op de bovenlagen lopen de hoek om. Achter de gevel liggen de hof met dwarskap, de golvende glasstraat en de hoge vleugel met gebogen koppen. De voet volgt de verzonken uitlopers van het pand. Overlappende registraties blijven staan. De raamverdeling is geschat. Interieur en fijne glasroeden ontbreken.",
    realWorld: {
      bouwjaarBAG: 1975, maaiveldReferentieNAP: street, modelbodemNAP: bottom,
      hofdekNAP: deck, glasstraatNAP: [21.98,23.66], dwarskapNAP: [19.99,20.88],
      hofopbouwNAP: 22.18, galerijenNAP: [25.51,25.54], vleugeldakenNAP: [28.64,28.73],
      hoogbouwDakNAP: 42.34, hoogsteInstallatieNAP: 44.16,
      pleinwandLengteM: +(streetY+79.30).toFixed(2),
      pleinportaalAsLokaalY: +centre.toFixed(3), pleinportaalBreedteM: portalWidth,
      geschatteRaamverdeling: { traveeenLinks: 7, traveeenRechts: 3, traveeenStraat: 12 },
    },
    showcase: {place: "Utrecht",category: "architectuur",added: "2026-12-13"},
    sources: sourceURLs(),
  },
});

function sourceURLs() {
  return [
    "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136182.57,455905.6,136382.57,456105.6,EPSG:28992",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000011708",
  ];
}
