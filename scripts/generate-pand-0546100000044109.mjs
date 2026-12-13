// Wereldmuseum Leiden. Horizontale maten in lokale meters, hoogten in m NAP.
// Alle metingen zijn vastgelegd, ook bij --out is geen bronbestand nodig.
// Dakprofielen gemeten in AHN DSM en vergeleken met 3D BAG (3DGI en
// TU Delft, CC BY 4.0). De vaste bron-URL's staan in de catalogus.
import {
  Manifold, box, downFaces, hull, place, prism, rect, ring3, scale, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0546100000044109";
const origin = [93099.03, 464284.79];
const length = Math.hypot(28.71, 6.41); // goot tussen BAG-punten 6 en 5
const c = 28.71 / length, s = 6.41 / length;
const ground = 1.13, eaves = 14.84;
const local = ([x, y]) => [
  (x - origin[0]) * c + (y - origin[1]) * s,
  (y - origin[1]) * c - (x - origin[0]) * s,
];

// Kadaster, BAG via PDOK, RD New. Nummering vanaf de sprong in de oostgevel.
const edge = [
  [93147.261,464294.121], [93147.167,464294.539], [93148.091,464294.745], [93143.719,464314.19],
  [93129.35,464310.968], [93130.228,464307.056], [93101.518,464300.646], [93100.427,464305.862],
  [93100.319,464306.38], [93094.607,464305.047], [93094.129,464307.249], [93093.99,464307.889],
  [93093.494,464309.894], [93089.795,464309.057], [93090.212,464307.041], [93090.362,464306.384],
  [93090.858,464304.213], [93085.188,464302.965], [93085.294,464302.442], [93086.477,464297.275],
  [93057.817,464290.808], [93057.033,464294.259], [93057.262,464294.273], [93055.387,464302.573],
  [93050.263,464301.441], [93050.22,464301.636], [93038.391,464299.049], [93041.216,464286.554],
  [93043.511,464287.069], [93045.403,464278.763], [93046.851,464272.407], [93047.88,464272.64],
  [93049.66,464264.628], [93048.676,464264.405], [93051.908,464250], [93051.935,464249.881],
  [93051.01,464249.691], [93050.104,464249.455], [93049.984,464250], [93049.366,464252.825],
  [93044.77,464251.819], [93045.177,464250], [93047.165,464241.126], [93051.745,464242.141],
  [93051.017,464245.512], [93051.905,464245.709], [93052.872,464245.924], [93056.651,464228.979],
  [93055.845,464228.788], [93055.722,464228.596], [93055.047,464227.54], [93055.377,464226.088],
  [93056.633,464225.301], [93058.067,464225.627], [93058.464,464225.959], [93058.648,464226.511],
  [93058.407,464227.577], [93061.081,464228.182], [93072.672,464230.844], [93070.721,464239.506],
  [93068.577,464249.025], [93064.696,464248.151], [93064.281,464250], [93063.605,464253.011],
  [93067.504,464253.877], [93065.597,464262.546], [93062.969,464261.948], [93061.836,464266.959],
  [93061.749,464267.343], [93059.707,464266.881], [93059.263,464269.003], [93061.207,464269.433],
  [93060.441,464272.937], [93058.458,464272.503], [93057.971,464274.73], [93065.743,464276.449],
  [93089.972,464281.871], [93090.704,464278.627], [93094.735,464260.781], [93090.909,464259.935],
  [93092.151,464254.315], [93092.229,464254.328], [93095.92,464255.167], [93096.649,464252.073],
  [93098.048,464251.196], [93101.633,464251.993], [93107.321,464253.282], [93110.896,464254.085],
  [93111.784,464255.474], [93111.543,464256.589], [93111.098,464258.564], [93113.572,464259.119],
  [93114.882,464259.412], [93114.9,464259.469], [93113.634,464265.047], [93109.786,464264.206],
  [93104.995,464285.287], [93133.751,464291.502], [93137.441,464274.89], [93151.833,464278.073],
  [93149.774,464287.208], [93148.848,464286.999],
].map(local);

// De hele ring blijft intact op straatniveau. Boven de lage uitbouwen
// loopt de hoofdgevel door. Achter het traptorentje ligt een haakse hoek.
const high = [
  ...edge.slice(0, 10), ...edge.slice(16, 36), edge[46], edge[47],
  [-53.52, -46.99], ...edge.slice(56),
];
const tower = [...edge.slice(47, 57), [-52.11, -45.24]];
const body = [
  prism(edge, ground, 6.76),
  prism(high, 6.55, eaves),
  prism(edge.slice(35, 47), 6.48, 6.93),
  prism(tower, 6.37, 12.36),
  hull([...ring3(tower.map(([x,y]) => [x-0.01*(x+53.78),y-0.01*(y+47.09)]),12.29),
    ...ring3(rect(-54.32,-47.64,-53.22,-46.54),13.26)]),
];
const roofs = [], cuts = [], trim = [];
const level = ([x0,y0,x1,y1], z) => ring3(rect(x0,y0,x1,y1), z);

// Gebroken schilden. De twee ringen beschrijven de voet en de knik.
// De nok kan dwars of in de lengte liggen en per uiteinde verspringen.
function mansard(foot, bend, ridge, zBend = 17.91) {
  roofs.push(hull([
    ...level(foot, 14.48), ...level(foot, eaves),
    ...level(bend, zBend),
    // Een smalle vlakke nok houdt ook de laatste printbaan stevig.
    ...ridge.flatMap(([x,y,z]) => level([x-0.47,y-0.47,x+0.47,y+0.47],z)),
  ]));
}

// Lange verbindingsvleugel met smal plat langs beide goten. De korte
// steile vlakken onder en boven het plat hebben verschillende hellingen.
roofs.push(hull([
  ...level([-46.3,-0.87,42.66,14.91],14.55),
  ...level([-46.3,-0.87,42.66,14.91],eaves),
  ...level([-46.3,-0.27,42.66,14.24],17.07),
]));
roofs.push(hull([
  ...level([-46.1,0.82,42.66,13.07],16.87),
  ...level([-46.1,0.82,42.66,13.07],17.23),
  ...level([-46.1,1.37,42.66,12.53],17.98),
  [-46.1,6.46,20.06], [-46.1,7.42,20.06],
  [42.66,6.46,19.92], [42.66,7.42,19.92],
]));

// Middenpaviljoen met afgeschuinde hoeken aan de korte zuidzijde.
mansard([-9.49,-32.54,5.98,20.73], [-7.29,-30.41,3.8,18.55],
  [[-1.74,-25.15,19.95],[-1.74,13.18,20.04]]);
for (const [left,right,x0,x1] of [
  [-13.35,-6.42,-10.51,-6.42], [3.04,9.96,3.04,7.12],
]) {
  mansard([left,-28.22,right,-22.46], [x0,-25.95,x1,-24.76],
    [[x0,-25.35,18.28],[x1,-25.35,18.28]],17.59);
}
// De zuidkop heeft een vlakke strook op 17,1 m NAP voor het dakschild.
roofs.push(hull([
  ...level([-8.17,-32.53,4.76,-29.97],14.46),
  ...level([-8.17,-32.53,4.76,-29.97],eaves),
  ...level([-7.85,-32.31,4.44,-30.91],17.12),
]));
// Klein dwarsschild boven de binnenhoek.
roofs.push(hull([...level([1.45,-1.34,6.34,3.19],14.63),
  ...level([3.47,0.61,4.43,1.57],19.67)]));

// Westvleugel. De verschuiving in de langsas veroorzaakt twee kilgoten.
// Het brede noordelijke kopgebouw heeft een eigen korte dwarsnok.
mansard([-56.05,14.33,-38.75,27.05],[-53.9,16.54,-40.94,24.76],
  [[-49.82,20.62,19.98],[-45.63,20.62,20.11]]);
mansard([-53.65,-0.71,-38.92,20.55],[-51.46,1.44,-41.13,20.55],
  [[-45.64,6.94,20.06],[-45.64,20.55,20.1]]);
mansard([-52.57,-16.3,-42.25,4.14],[-50.44,-14.88,-44.38,2.14],
  [[-47.46,-14.88,19.07],[-47.46,1.52,19.12]]);
mansard([-53.55,-33.16,-41.5,-8.92],[-51.42,-31.06,-43.63,-11.08],
  [[-47.53,-30.41,19.34],[-47.53,-13.21,19.33]]);
mansard([-53.53,-46.96,-37.49,-28.28],[-51.31,-44.81,-39.67,-30.52],
  [[-45.57,-39.07,20.18],[-45.57,-36.09,20.2]]);
mansard([-46.95,-23.28,-37.49,-14.45],[-46.95,-21.13,-39.66,-16.55],
  [[-46.95,-18.83,18.88],[-41.78,-18.83,18.78]]);
mansard([-45.71,-14.95,-40.19,-8.91],[-45.71,-13.1,-42.26,-10.71],
  [[-45.71,-11.93,18.67],[-43.29,-11.93,18.49]],17.52);
roofs.push(box(-44.63,-6.73,14.42,-40.27,-3.15,19.14));

// Oostvleugel met ingesneden buitengevel, hoog plat en dwarse eindkap.
mansard([35.31,-0.98,50.04,18.95],[37.51,1.19,47.87,16.79],
  [[42.62,6.94,19.92],[42.62,11.86,19.97]],17.83);
roofs.push(hull([
  ...level([35.34,-9.61,49.09,0.07],14.47),
  ...level([35.34,-9.61,49.09,0.07],eaves),
  ...level([35.52,-9.38,46.94,0.07],17.86),
  ...level([35.66,-9.24,45.46,-0.17],18.91),
]));
mansard([35.34,-18.04,50.05,-8.71],[37.43,-15.99,48.02,-10.64],
  [[40.02,-13.42,19.51],[45.78,-13.42,19.51]],17.67);

// Vierkante lichtkap op de kruising. De twee diagonale roeden lopen
// vanaf het dakvlak op tot een gemeenschappelijke vlakke sluitsteen.
const lantern = [-1.74,6.94];
const roofLight = (half, z) => level([-half,-half,half,half], z);
const glass = hull([...roofLight(3.01,15.2), ...roofLight(3.01,19.81), ...roofLight(0.55,20.32)]);
roofs.push(glass.translate([...lantern,0]));
for (const angle of [45,135]) {
  const rib = hull([
    ...level([-3.76,-0.46,3.76,0.46],16.1),
    ...level([-3.76,-0.46,3.76,0.46],20.07),
    ...level([-0.58,-0.46,0.58,0.46],20.68),
  ]);
  roofs.push(place(rib,{at:[...lantern,0],deg:angle}));
}

// Opstanden voor luchtbehandeling en schoorstenen. De kleinste pijpjes
// zijn gegroepeerd tot één voet. Hoogten volgen de lokale dakhelling.
for (const [x,y,w,d,z] of [
  [-38.23,3.72,1.04,1.51,20.19],[35.18,3.76,1.04,1.5,20.04],
  [-38.17,10.06,1.02,1.16,19.8],[35.29,10.04,1.02,1.16,19.75],
  [-12.17,8.85,1.04,1.84,20.09],[-10.11,8.85,1.04,1.84,20.09],
  [0.66,-2.62,1.12,1.83,20.06],[0.69,-11.72,1.1,2.17,20.02],
  [-49.15,16.51,1.06,1.19,19.77],[-43.82,15.08,1.05,1.15,20.02],
  [-46.89,-15.55,1.04,1.49,20.02], [42.15,-5.3,1.14,1.14,19.89],
]) roofs.push(box(x-w/2,y-d/2,15.71,x+w/2,y+d/2,z));

// Een gevel werkt met lokale x langs de muur, y naar binnen. Bij een
// blinde nis daalt de bovendorpel naar achteren met 1,27 m per meter.
// Ook boven een segmentboog blijft zo de volledige onderkant printbaar.
function reveal(x, width, sill, top, depth, rise = 0) {
  const b = width/2;
  const outline = [[-b,0],[b,0],[b,top-rise],[0.68*b,top-0.31*rise],
    [0,top],[-0.68*b,top-0.31*rise],[-b,top-rise]];
  return hull([-0.53,depth].flatMap(y =>
    outline.map(([u,z]) => [x+u,y,z === 0 ? sill : z-1.27*y])));
}

// Dakkapellen met een terugliggend kozijn en flauw oplopend lessenaarsdak.
function dormers(deg, line, centres, width = 2.19, top = 17.73) {
  for (const q of centres) {
    const at = deg % 180 ? [line,q,0] : [q,line,0];
    const onRoof = m => place(m, {at,deg});
    const b = width/2, back = width > 5 ? 3.65 : 2.68;
    roofs.push(onRoof(hull([
      ...level([-b,0,b,back],14.66),
      [-b,0,top],[b,0,top],[-b,back,top+0.38],[b,back,top+0.38],
    ])));
    for (const x of width > 5 ? [-1.98,0,1.98] : [0]) {
      cuts.push(onRoof(reveal(x,width > 5 ? 1.01 : 1.21,15.51,top-0.45,0.34,0.16)));
    }
  }
}
dormers(180,26.8,[-49.98]);
dormers(-90,-55.83,[20.56]);
dormers(90,-38.99,[20.56]);
dormers(-90,-53.41,[5.08,9.12,13.07,-18.82,-25.83,-32.77,-39.76]);
dormers(0,-46.71,[-49.02,-45.53,-42.03],2.08);
dormers(90,-37.72,[-41.77,-32.94,-18.82]);
dormers(180,20.54,[-5.92,-1.77,2.4]);
dormers(-90,-9.24,[-20.14,-15.86]);
dormers(-90,-9.24,[-4.98],6.26,18.16);
dormers(90,5.75,[-20.23,-15.92,-11.76]);
dormers(180,18.73,[38.56,42.66,46.74]);
dormers(90,49.81,[4.96,9.01,12.77]);
dormers(0,-17.79,[42.71]);
dormers(-90,35.55,[-13.43]);

// Geprofileerde waterlijst, pilaster of raamvoet met een schuine onderkant.
function band(x0,x1,z0,z1,depth) {
  return hull([
    ...level([x0,0.05,x1,0.42],z0),
    ...level([x0,-depth,x1,0.42],z0 + 1.29*(depth+0.05)),
    ...level([x0,-depth,x1,0.42],z1),
  ]);
}

// Traveeën worden rechtstreeks op de BAG-gevels uitgezet. De booghoogte,
// dagmaat en verdeling zijn geïnterpreteerd, geen fotogrammetrische meting.
function facade(i,j,count,kind = "hall", options = {}) {
  const [x,y] = edge[i], dx = edge[j][0]-x, dy = edge[j][1]-y;
  const L = Math.hypot(dx,dy);
  const position = m => place(m, {deg: Math.atan2(dy,dx)*180/Math.PI, at:[x,y,0]});
  const recess = (...args) => cuts.push(position(reveal(...args)));
  // In een binnenhoek lopen de lijsten tot in de aansluitende wand.
  const inside = new Set([1,5,6,9,16,19,20,28,31,32,35,46,61,63,66,69,73,74,76,78,82,90,95,96,97,101]);
  const mould = (a,b,...rest) => trim.push(position(band(
    i === 22 ? Math.max(a,0.54) : a < 0.12 && inside.has(i) ? -0.15 : a,
    j === 21 ? Math.min(b,L-0.54) : b > L-0.12 && inside.has(j) ? L+0.15 : b,...rest)));
  const pavilion = kind === "head", low = kind === "low", front = kind === "front";
  const height = low ? 6.75 : eaves;
  const margin = pavilion || front ? 0.78 : 0.26;
  const spacing = (L-margin*2)/Math.max(count,1);
  const width = Math.min(spacing-0.96, pavilion || front ? 2.19 : 1.93);
  const centered = k => margin+spacing*(k+0.5);

  // Hoekdammen, geledingen en gootlijst. De plint laat de onderkant vrij.
  mould(0.03,L-0.03,1.21,1.99,0.21);
  mould(0.02,L-0.02,height-0.97,height+0.04,0.36);
  if (!low) {
    mould(0.04,L-0.04,3.54,4.23,0.23);
    mould(0.04,L-0.04,8.48,9.19,0.26);
  }
  if ((pavilion || front || L > 18) && !low) {
    for (const p of [0.09,L-1.07]) {
      mould(p,p+0.98,1.28,14.05,0.28);
      mould(p-0.07,p+1.05,12.98,14.21,0.39);
    }
  }

  for (let k=0; k<count; k++) {
    const mid = centered(k);
    const door = options.door === k;
    const accent = (pavilion || front) && k === (count-1)/2;
    if (low) {
      // De doorgang blijft blind. Een diepe dagkant omkadert de deuren.
      if (door) {
        recess(mid,Math.min(3.21,spacing-0.14),1.33,5.86,0.26,0.46);
        recess(mid,Math.min(2.42,spacing-0.87),1.39,5.61,0.66,0.38);
      } else recess(mid,width,2.46,5.62,0.38,0.12);
      continue;
    }
    if (!door && !options.screen) {
      recess(mid,width-0.22,2.13,3.5,0.31,0.13);
      // Onderlicht met aparte bovenruit in een doorgaande ondiepe sponning.
      const rise = pavilion || front ? 0.56 : 0.33;
      recess(mid,width,4.33,8.42,0.17,rise);
      recess(mid,width-0.36,4.53,6.83,0.4);
      recess(mid,width-0.36,7.23,8.28,0.4,rise*0.68);
    } else if (door) {
      recess(mid,width+0.52,1.38,8.23,0.24,0.94);
      recess(mid,width,1.43,7.88,0.59,0.78);
    }
    // Verdieping met getrapte negge en individuele onderdorpel.
    recess(mid,width,9.57,13.51,0.18,accent ? 0.83 : 0.26);
    recess(mid,width-0.37,9.79,13.25,0.4,accent ? 0.72 : 0.21);
    mould(mid-width/2-0.17,mid+width/2+0.17,9.04,9.64,0.32);
  }
}

// Noordzijde met uitbouw in het midden, lange galerijen en hoekrisalieten.
facade(3,4,3,"head");
facade(4,5,1);
facade(5,6,9);
facade(6,8,1);
facade(8,17,3,"front",{screen:true});
facade(17,19,1);
facade(19,20,9);
facade(20,21,1);
facade(22,23,2);
facade(23,24,1);
facade(25,26,3,"head");
facade(9,12,0,"low");
facade(12,13,1,"low",{door:0});
facade(13,16,0,"low");

// De reflecterende luifel is breder dan de gesloten portiek in de BAG.
// Een afschuining draagt de ingekorte glasstroken boven de bestaande voet.
for (const [left,right] of [[-9.46,-3.39],[-0.22,5.86]]) {
  body.push(hull([
    ...level([left,20.23,right,20.67],1.46),
    ...level([left,20.23,right,23.79],5.02),
    ...level([left,20.23,right,23.79],6.83),
  ]));
  for (const x of [left+1.62,right-1.62]) {
    cuts.push(place(reveal(0,1.96,4.7,6.42,0.31),{at:[x,23.79,0],deg:180}));
  }
}

// Westelijke buitenwand, lage zij-ingang en de kop naast de traptoren.
facade(26,27,3,"head");
facade(28,30,4);
facade(31,32,2);
facade(33,35,4);
facade(35,46,1,"hall",{screen:true});
facade(39,40,1,"low");
facade(40,42,3,"low",{door:1});
facade(42,43,1,"low");
facade(46,47,5);
facade(56,58,3,"head");
for (const [i,j] of [[49,50],[50,51],[51,52],[52,53]]) {
  const [x,y] = edge[i], dx = edge[j][0]-x, dy = edge[j][1]-y;
  for (const z of [4.42,8.65]) {
    cuts.push(place(reveal(Math.hypot(dx,dy)/2,0.92,z,z+2.67,0.34,0.35),
      {at:[x,y,0],deg:Math.atan2(dy,dx)*180/Math.PI}));
  }
}

// Beide hoven, met de sprongen in de westelijke binnengevel.
facade(58,60,5);
facade(60,61,1);
facade(61,63,1);
facade(63,64,1);
facade(64,65,2);
facade(66,68,1);
facade(71,72,1);
facade(74,76,10);
facade(76,78,5);
facade(78,79,1);
facade(79,80,1,"hall",{door:0});
facade(80,82,1);
facade(82,83,1);
facade(84,87,3,"front",{door:1});
facade(88,90,1);
for (const x of [-5.68,-1.69,2.3]) {
  cuts.push(place(reveal(0,1.72,15.32,16.91,0.38,0.22),{at:[x,-32.51,0]}));
}
facade(90,92,1);
facade(93,94,1,"hall",{door:0});
facade(94,95,1);
facade(95,96,5);
facade(96,97,9);
facade(97,98,4);
facade(98,99,3,"head");
facade(99,100,2);
facade(101,1,2);
facade(2,3,5);

// Alle daken worden op dezelfde bouwgrens afgesneden. Alleen het
// gevelreliëf mag enkele decimeters buiten de BAG-lijn steken.
const roof = union(roofs).intersect(prism(high,14.21,23));
// Laat Manifold ook na afronding naar de float32-exportprecisie
// samenvallende punten en driehoeken zonder oppervlakte samenvoegen.
const shape = union([...body,roof,...trim]).subtract(union(cuts))
  .translate([0,0,-ground]).asOriginal().simplify(0.0001);
const mesh = shape.getMesh();
// Op de hoek van twee lijsten kan eenzelfde hoogte na de rotaties
// één float32-stap verschillen. Breng die hoogten binnen 0,01 mm bijeen.
for (let i=2; i<mesh.vertProperties.length; i+=mesh.numProp) {
  mesh.vertProperties[i] = Math.round(mesh.vertProperties[i]*1e5)/1e5;
}
const solid = new Manifold(mesh);
// Controleer de feitelijke driehoeken die de kit als STL schrijft.
const {vertProperties: v, triVerts: indices, numProp} = solid.getMesh();
for (let i=0; i<indices.length; i+=3) {
  const edgeVector = k => [0,1,2].map(a =>
    v[indices[i+k]*numProp+a] - v[indices[i]*numProp+a]);
  const [x,y,z] = edgeVector(1), [u,w,h] = edgeVector(2);
  if (!(Math.hypot(y*h-z*w,z*u-x*h,x*w-y*u) > 0)) {
    throw new Error("Ongeldige exportdriehoek " + i/3);
  }
}
const overhang = downFaces(solid,0);
if (overhang.length) console.log(overhang);
if (scale !== 1000 || solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0 || overhang.length) {
  throw new Error(JSON.stringify({scale,status:solid.status(),parts:solid.decompose().length,genus:solid.genus()}));
}

await writeLandmark({
  slug, base: 0, nodes: [["building:Wereldmuseum Leiden",solid]],
  catalog: {
    name: "Wereldmuseum Leiden",
    origin, xAxis: [c,s], groundOffsetMetres: -0.3,
    groundSamplePoints: [[-30,18],[-18,18],[-12,19],[-2,27],[12,19],[52,10]],
    replacesBuildings: ["NL.IMBAG.Pand.0546100000044109"],
    showcase: {place: "Leiden", category: "museum", added: "2026-12-13"},
    description: "De oorsprong ligt op maaiveld in de middenvleugel, ten zuiden van de vierkante lichtkap. De lokale X-as volgt de lange goot naar het oostnoordoosten. Drie ongelijke vleugels omsluiten twee open hoven. De gebroken schilden, dakkapellen, traptoren en lage toegangen zijn uitgewerkt. Kozijnen en deuren zijn geschat en als blind reliëf uitgevoerd. Fijn roedenwerk, losse installaties op het terrein en interieur zijn weggelaten.",
    realWorld: {
      bouwjaarBAG: 1870, gootNAP: eaves, nokLangsvleugelNAP: [19.92,20.06],
      nokWestvleugelNAP: 20.2, platOostNAP: 18.91, portaalNAP: 6.76,
      aanbouwWestNAP: 6.93, modelbasisNAP: ground, lichtkapModelNAP: 20.68,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=92999.03,464184.79,93199.03,464384.79,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000044109",
    ],
  },
});

