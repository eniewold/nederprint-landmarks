// Kamerlingh Onnes Gebouw, Leiden. Alle hoogten tot de export in m NAP.
// node scripts/generate-pand-0546100000042227.mjs [--out reproduce]
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0546100000042227";
const origin = [93595.31, 463495.10];
const angle = .0286; // lange gevel en nok aan het Steenschuur
const xAxis = [Math.cos(angle), Math.sin(angle)];
const ground = .80;
const toLocal = ([x,y]) => {
  const [a,b] = xAxis, dx = x-origin[0], dy = y-origin[1];
  return [a*dx+b*dy, a*dy-b*dx];
};
const bag = outlineRD().map(toLocal);
const envelope = prism(bag, ground, 24);
const mass = [], relief = [], cuts = [];
const series = (count, start, step, fn) => {
  for (let k=0; k<count; k++) fn(start+step*k, k);
};

// U langs de gevel, D naar binnen. Aan de noordkant tellen we U vanaf
// het westen om de maten van de lange dakstroken te kunnen aflezen.
function frame([x,y], [u,v], side=1) {
  const len = Math.hypot(u-x,v-y), a = (u-x)/len, b = (v-y)/len;
  return (s,d) => [x+a*s-side*b*d, y+b*s+side*a*d];
}
const N = frame(bag[44], bag[34], -1);
const E = frame(bag[154], bag[0]);
const W = frame(bag[48], bag[54]);
const xy = (x,y) => [x,y];
const quad = (at, a,b,d,e) => rect(a,d,b,e).map(p=>at(...p));
const block = (at,a,b,d,e,z,h) => prism(quad(at,a,b,d,e),z,h);
function panel(at,a,b,d,e,z,h0,h1) {
  return hull([...ring3(quad(at,a,b,d,e),z),
    ...[a,b].flatMap(u=>[[...at(u,d),h0],[...at(u,e),h1]])]);
}

// De lage glazen gangen rond de overdekte hof vormen de doorlopende basis.
mass.push(box(-60,-30,0,55,80,5.86));

// Steenschuur. De bolle westkop heeft een eigen, iets hogere nok.
// Ieder schild sluit aan op twee doorlopende dakvlakken.
function hip(poly, eaves, p, q) {
  return hull([...ring3(poly,2), ...ring3(poly,eaves), p, q]);
}
mass.push(
  hip(rect(-40,-8.32,32.62,6.66),14.56,[-32.4,-.83,18.22],[25.08,-.83,18.22]),
  hip(rect(-47.15,-9.21,-32.19,6.29),14.96,[-41.12,-1.55,18.74],[-32.19,-1.55,18.76]),
  box(-45,5.43,2,-20.56,9.68,13.55),
  box(-20.62,4.84,2,20.52,6.87,16.14),
  box(-4.2,5.55,2,4.18,9.76,8.48),
  // dwarskap, portiek en bordes
  hip(rect(-5.4,-8.54,5.2,-2.62),14.76,[-.10,-8.54,17.21],[-.10,-3.47,17.21]),
  box(-4.7,-12.24,2,4.45,-7.75,7.77)
);

// Westelijke dwarsvleugel en de lagere overgang naar de noordvleugel.
mass.push(
  hip(quad(W,14.7,38.52,-.12,10.05),13.46,
    [...W(20.20,4.94),15.96],[...W(33.05,5.19),16.13]),
  block(W,-3.9,15.92,-1,10.27,2,13.06),
  block(W,.45,10.02,.52,3.37,11,15.77)
);

// Oostvleugel met de ronde beëindiging, terugliggende dakrand, twee
// opbouwen en de kleine ronde bekroning in de noordoosthoek.
mass.push(
  prism([[33.38,-26],[51,-26],[51,8],E(83,-2),E(83,8),
    E(63,8),E(63,13.03),E(21,13.03),[31.67,7.19],[31.67,-7.47],[33.38,-7.47]],2,13.03),
  block(E,12.95,19.05,1.25,5.85,10,16.27),
  box(37.56,.36,11,39.28,1.94,13.62),
  box(37.56,3.54,11,39.28,5.78,13.73),
  box(34.15,-5.64,11,45.72,-4.66,13.32),
  block(E,49.05,72.23,1.67,3.72,10,13.93),
  prism(circle([26.07,70.16],1.61,32),10,16.21)
);
const curve = bag.slice(107,155);
mass.push(prism([...curve,...curve.map(([x,y])=>[32+(x-32)*.926,-9.8+(y+9.8)*.926]).reverse()],11,13.59),
  box(33.47,-24.3,11,34.71,-8.22,13.59));

// Noordvleugel. Afzonderlijke straatwand, hoge schuine lichtkap en
// installatiedak. Het hoogteverschil tussen voor- en achterrand is 1,27 m.
mass.push(
  block(N,-.4,79.8,-.4,6.97,2,13.04),
  block(N,2.38,77.04,5.14,19.94,2,19.55),
  block(N,2.4,77.07,-.27,4.29,2,16.62),
  panel(N,3.13,76.92,2.76,8.78,11,19.39,20.66),
  block(N,10.96,14.82,12.62,16.82,18.9,20.9)
);

// Groen binnendak. Rechte helling uit het DSM tussen de drie glazen
// gangen. Behoud de twee verschillende ronde doorsneden uit de luchtfoto.
const court = [[-36.34,9.66],[24.41,9.66],E(24.28,18.18),E(65.4,18.18),
  N(8.13,19.63),[-39.47,29.52]];
function sloped(poly, bottom, height) {
  return hull([...ring3(poly,bottom), ...poly.map(([x,y])=>[x,y,height(x,y)])]);
}
const green = (x,y) => 9.79-.054*y;
mass.push(sloped(court,3,green));
const patio = [-22.42,21.48], lantern = [.08,21.34];
const disc = (centre,r,z,fn) => sloped(circle(centre,r,64),z,fn);
const tilted = (x,y) => 10.81+.158*(y-lantern[1]);
mass.push(disc(patio,4.36,6,(x,y)=>green(x,y)+.41),
  disc(lantern,6.94,6,tilted),
  disc(lantern,4.42,8,(x,y)=>tilted(x,y)+.33),
  prism(circle(lantern,.93,24),9.1,12.02));
cuts.push(prism(circle(patio,3.39,64),1.82,12));
series(16,0,Math.PI/8,t=>{
  const at = (u,d) => [lantern[0]+u*Math.cos(t)-d*Math.sin(t),
    lantern[1]+u*Math.sin(t)+d*Math.cos(t)];
  mass.push(sloped(quad(at,4.16,6.81,-.46,.46),8.7,(x,y)=>tilted(x,y)+.19));
});

// Strooklichten met brede glasroeden in de verdiepte gangen en in
// het noorddak. De roeden staan op het doorlopende vlak eronder.
function glazing(at,a,b,d,e,low,high,count) {
  mass.push(panel(at,a,b,d,e,4.87,low,high));
  const pitch = (b-a-.94)/count;
  series(count+1,a,pitch,u=>{
    mass.push(panel(at,u,u+.94,d,e,5.24,low+.26,high+.26));
  });
}
glazing(E,19.5,65.8,12.88,18.42,6.52,5.98,18);
glazing(W,16.3,36.31,9.79,12.94,6.28,6.04,8);
glazing(xy,-20.47,23.96,5.62,9.85,6.06,6.28,17);
glazing(N,4.94,75.02,17.41,19.81,19.69,19.87,25);

// Zonnevelden en daklichten in groepen. De dunne glasplaten worden als
// aaneengesloten opstanden met een schuin bovenvlak geprint.
series(3,15.85,16.51,u=>{
  series(2,11.52,3.01,d=>mass.push(panel(N,u,u+15.52,d,d+2.03,18.65,20.13,19.79)));
});
series(2,0,1,k=>{
  series(9,6.94,2.935,x=>{
    const u = (k===0 ? -x : x)-.11;
    mass.push(panel(xy,u-.55,u+.55,-7.26,-5.93,13.89,15.57,16.22));
  });
  const sign = k===0 ? -1 : 1;
  mass.push(panel((u,d)=>[-.10+d*sign,u],-7.94,-6.49,.94,2.1,14.8,17.13,16.59));
});
series(3,-25.68,1.97,u=>mass.push(panel(xy,u,u+1.05,.51,4.43,14.92,17.94,16.07)));
mass.push(box(3.55,2.61,14.8,5.82,4.07,17.68));

// Gevelgereedschap. Een nis heeft een vlakke onderdorpel en een
// afgeschuinde bovendorpel, ook langs de facetten van de rondboog.
// Dieper glas binnen de dagkant laat het kozijn in reliëf staan.
function recess(at,u,width,z,top,depth,rise=0) {
  const edges = [];
  for (const d of [-.87,depth]) {
    const pt = (x,h) => [...at(u+x,d),h];
    edges.push(pt(-width/2,z),pt(width/2,z));
    const segments = rise ? 8 : 1;
    series(segments+1,0,Math.PI/segments,t=>{
      edges.push(pt(width/2*Math.cos(t),top-rise*(1-Math.sin(t))-1.32*d));
    });
  }
  cuts.push(hull(edges));
}
function sash(at,u,width,z,top,arch=0,transom=false) {
  recess(at,u,width,z,top,.18,arch);
  const inner = width-.36;
  if (transom) {
    recess(at,u,inner,z+.19,top-2.06,.41);
    recess(at,u,inner,top-1.54,top-.21,.41,arch*.76);
  } else {
    recess(at,u,inner,z+.18,top-.22,.39,arch*.76);
  }
}
// De onderzijde loopt van 0,24 m in de muur naar de voorkant van de lijst.
function ledge(at,a,b,z,top,reach=.31) {
  const line = (d,h)=>[a,b].map(u=>[...at(u,d),h]);
  relief.push(hull([...line(.24,z),...line(-reach,z+1.22*(reach+.24)),
    ...ring3(quad(at,a,b,-reach,.24),top)]));
}
function classic(at,u) {
  recess(at,u,1.33,1.61,3.26,.33);
  sash(at,u,1.94,4.23,8.35,.76,true);
  sash(at,u,1.82,9.55,13.16,.19,true);
}
const southL = frame(bag[88],bag[89]), southR = frame(bag[100],bag[101]);
for (const wall of [southL,southR]) {
  series(9,1.48,2.89,u=>classic(wall,u));
  ledge(wall,.04,26.01,3.24,4.15,.22);
  ledge(wall,.04,26.01,8.49,9.42,.24);
  ledge(wall,.04,26.01,13.32,14.53,.39);
}
const end = frame(bag[81],bag[85]);
series(4,2.03,3.29,u=>classic(end,u));
for (const z of [3.24,8.49,13.55]) ledge(end,.22,13.63,z,z+1.02);

// Normaal op de boog ter plaatse van ieder venster. De hoek blijft
// rond, ook tussen de vensters. Gebruik de BAG-koorden voor de raaklijn.
function alongArc(points,count,fn) {
  const lengths = [0];
  for (let i=1;i<points.length;i++) {
    lengths.push(lengths[i-1]+Math.hypot(...points[i].map((x,k)=>x-points[i-1][k])));
  }
  const pitch = lengths.at(-1)/count;
  series(count,pitch/2,pitch,s=>{
    const i = lengths.findIndex(d=>d>s);
    fn(frame(points[i-1],points[i]),s-lengths[i-1]);
  });
}
alongArc(bag.slice(62,80),4,classic);

// De drievoudige ingang volgt de uitgebouwde voet van de BAG. Het
// balkon erboven is massief, met een schuine kraag onder de deklijst.
const portico = frame(bag[94],bag[95]);
const front = frame([-.11,-8.465],[1,-8.465]);
for (const u of [1.32,7.71]) sash(portico,u,1.57,1.67,5.93,.74,true);
recess(portico,4.515,2.76,1.02,6.59,.23,1.27);
recess(portico,4.515,2.28,1.09,4.34,.66);
recess(portico,4.515,2.28,4.57,6.44,.52,1.04);
for (const u of [2.615,6.415]) ledge(portico,u-.46,u+.46,1.12,6.69,.29);
ledge(portico,.04,8.99,6.48,7.77,.4);
for (const [a,b] of [[bag[92],bag[94]],[bag[95],bag[98]]]) {
  const side = frame(a,b);
  recess(side,1.65,1.46,2.04,6.33,.37,.69);
  ledge(side,.01,3.29,6.46,7.77,.27);
}
series(3,-2.98,2.98,u=>sash(front,u,1.95,8.73,13.42,.71,true));
series(4,-4.47,2.98,u=>ledge(front,u-.46,u+.46,7.68,13.9,.26));
ledge(front,-5.05,5.05,13.75,14.84,.43);
// Verdiept timpaan met schuine dagkant onder beide daklijsten.
cuts.push(hull([-.86,.32].flatMap(d=>[
  [...front(-3.57,d),15.04-1.28*d],[...front(3.57,d),15.04-1.28*d],
  [...front(0,d),16.69-1.28*d],
])));

// Westvleugel en de lage kopstukken.
series(6,17.24,3.32,u=>{
  sash(W,u,1.91,2.01,6.65,.46,true);
  sash(W,u,1.83,7.91,12.14,.23,true);
});
ledge(W,15.86,36.84,12.31,13.46,.29);
series(4,1.83,3.14,u=>{
  for (const z of [2.03,5.49,8.95]) recess(W,u,2.02,z,z+2.54,.35);
});

// Moderne vensterstroken. Een ondiepe dagkant omvat twee glasvlakken
// met een brede middenstijl. De afgeronde zuidoostpunt zet dit ritme voort.
function pair(at,u,z,top,width) {
  recess(at,u,width,z,top,.16);
  const pane = (width-1.22)/2;
  for (const sign of [-1,1]) {
    recess(at,u+sign*(pane+.91)/2,pane,z+.15,top-.17,.39);
  }
}
function eastBay(at,u) {
  for (const z of [1.94,5.59,9.24]) pair(at,u,z,z+2.73,3.89);
}
alongArc(curve,6,(at,u)=>{
  for (const z of [1.94,5.59,9.24]) pair(at,u,z,z+2.73,3.44);
});
series(3,2.64,5.09,u=>eastBay(E,u));
series(9,21.35,4.83,u=>eastBay(E,u));
series(2,2.81,5.23,u=>eastBay(frame(bag[3],bag[4]),u));
series(3,2.9,5.47,u=>eastBay(frame(bag[105],bag[107]),u));
series(15,4.91,4.98,(u,k)=>{
  if (k===7) sash(N,u,3.68,1.33,5.12,0,true);
  else pair(N,u,2.06,5.13,3.92);
  for (const z of [6.11,9.76,13.41]) pair(N,u,z,z+2.74,3.92);
});
ledge(N,3.59,76.35,5.13,6.06,.23);
ledge(N,3.59,76.35,12.39,13.36,.32);

// Ook de gevels aan de overdekte hof blijven boven het groendak zichtbaar.
const innerN = (u,d) => N(u,19.94-d);
const innerE = (u,d) => E(u,13.03-d);
const innerW = (u,d) => W(u,10.05-d);
series(13,10.22,4.73,u=>{
  pair(innerN,u,9.58,13.44,3.78);
  pair(innerN,u,14.47,18.41,3.78);
});
series(8,24.58,4.77,u=>pair(innerE,u,9.55,12.41,3.86));
series(6,17.85,3.29,u=>sash(innerW,u,1.82,9.89,12.91));
series(13,-18.96,3.15,u=>sash((x,d)=>[x,6.87-d],u,1.88,10.39,14.91,.16,true));
series(5,-36.29,3.44,u=>sash((x,d)=>[x,9.68-d],u,1.85,10.08,12.78));

const body = union(mass).intersect(envelope);
const solid = union([body,...relief]).subtract(union(cuts)).translate([0,0,-ground]).simplify(.001);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  console.log(solid.status(),solid.genus(),solid.decompose().map(a=>[a.volume(),a.boundingBox()]));
  throw new Error("Onverwachte topologie");
}
const overhang = downFaces(solid,0);
if (overhang.length) throw new Error("Overhang boven 45°: "+JSON.stringify(overhang));

// Ook na omzetting naar Float32 moet de STL één gesloten oppervlak blijven.
const mesh = solid.getMesh();
const positions = new Set();
for (let i=0; i<mesh.vertProperties.length; i+=mesh.numProp) {
  const key = mesh.vertProperties.slice(i,i+3).join();
  if (positions.has(key)) throw new Error("Samenvallende punten na export: "+key);
  positions.add(key);
}

await writeLandmark({
  slug, base: 0, nodes: [["building:Kamerlingh Onnes Gebouw",solid]],
  catalog: {
    name: "Kamerlingh Onnes Gebouw (Leiden)",
    origin, xAxis, groundOffsetMetres: -.12,
    groundSamplePoints: [[-27,-11],[-16,-11],[16,-11],[27,-11],[-51.72,19.71],
      [-39.97,55.63],[2.33,70.97],[37.44,39.22],[41.76,22.78],[49,-10]],
    replacesBuildings: ["NL.IMBAG.Pand.0546100000042227"],
    showcase: { place: "Leiden", category: "architectuur", added: "2026-12-13" },
    description: "Universiteitsgebouw aan het Steenschuur in Leiden. De oorsprong ligt op maaiveld in de zuidvleugel achter het portiek. +X loopt langs de voorgevel naar het oosten, +Y naar de noordvleugel. De schildkappen, het fronton, het hellende groendak met twee ronde accenten, de gebogen oosthoek en de hoge noordkap volgen de BAG en de hoogtebeelden. De kozijnindeling is geschat. Glas en doorgangen zijn dicht gemodelleerd. Fijn lijstwerk, buitentrappen en fietsenrekken zijn weggelaten.",
    realWorld: {
      bouwjaarBAG: 1859, maaiveldNAP: ground, lengteNoordgevelM: 79.54,
      gootSteenschuurNAP: 14.71, nokSteenschuurNAP: 18.22, nokWestkopNAP: 18.76,
      nokWestvleugelNAP: 16.13, dakOostvleugelNAP: 13.03,
      hogeDakrandNoordNAP: 20.66, opbouwNoordNAP: 20.9,
      diameterPatioM: 8.72, diameterRondDaklichtM: 13.88,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=93484.31,463438.58,93684.31,463638.58,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=400&HEIGHT=400",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000042227",
    ],
  },
});

// Kadaster, BAG Pand 0546100000042227 via PDOK (open data, CC0).
// Originele buitenring in RD New, zonder dubbel sluitpunt.
function outlineRD() {
  return [
    [93624.718,463551.765],[93624.11,463551.554],[93622.839,463554.776],[93623.738,463555.163],
    [93620.818,463566.566],[93620.74,463566.739],[93620.641,463566.9],[93620.524,463567.049],
    [93620.389,463567.182],[93620.24,463567.298],[93620.077,463567.395],[93619.903,463567.471],
    [93619.722,463567.526],[93619.535,463567.558],[93619.346,463567.567],[93619.157,463567.553],
    [93618.972,463567.516],[93618.792,463567.457],[93618.62,463567.377],[93618.46,463567.276],
    [93618.313,463567.157],[93618.182,463567.02],[93618.068,463566.869],[93617.973,463566.705],
    [93617.9,463566.53],[93617.848,463566.348],[93617.818,463566.161],[93617.811,463566.008],
    [93617.818,463565.855],[93617.841,463565.704],[93617.879,463565.555],[93617.931,463565.411],
    [93617.048,463565.058],[93616.773,463565.751],[93614.519,463571.432],[93600.799,463565.997],
    [93597.52,463564.698],[93596.207,463564.178],[93595.679,463563.969],[93594.428,463563.474],
    [93592.31,463562.634],[93590.913,463562.082],[93587.814,463560.858],[93542.616,463543.004],
    [93540.548,463542.187],[93541.761,463539.217],[93540.827,463538.922],[93540.729,463539.335],
    [93540.235,463539.247],[93542.768,463525.745],[93543.85,463525.948],[93544.13,463524.454],
    [93543.034,463524.225],[93543.747,463520.424],[93547.09,463502.589],[93548.076,463502.592],
    [93548.084,463502.689],[93548.984,463502.71],[93550.342,463502.741],[93550.404,463499.951],
    [93549.384,463499.917],[93549.391,463499.843],[93549.41,463498.71],[93548.939,463497.176],
    [93548.694,463496.084],[93548.466,463494.494],[93548.416,463493.872],[93548.389,463493.248],
    [93548.383,463492.624],[93548.4,463492.001],[93548.439,463491.378],[93548.5,463490.757],
    [93548.583,463490.138],[93548.688,463489.523],[93548.815,463488.912],[93548.963,463488.306],
    [93549.133,463487.705],[93549.324,463487.111],[93549.536,463486.524],[93549.726,463486.044],
    [93549.765,463485.081],[93549.785,463484.746],[93559.701,463485.112],[93560.352,463485.136],
    [93561.816,463485.182],[93563.734,463485.243],[93563.712,463486.054],[93564.15,463486.073],
    [93564.156,463486.163],[93590.228,463486.912],[93590.228,463486.501],[93590.929,463486.487],
    [93590.912,463486.22],[93590.987,463483.627],[93591.029,463482.876],[93600.06,463483.141],
    [93600.037,463483.897],[93599.962,463486.471],[93599.954,463486.741],[93600.634,463486.76],
    [93600.62,463487.2],[93626.709,463487.942],[93626.723,463487.795],[93627.964,463487.826],
    [93627.938,463488.856],[93629.108,463488.885],[93629.577,463472.408],[93629.607,463471.406],
    [93630.53,463471.688],[93631.228,463471.88],[93633.146,463472.505],[93634.115,463472.865],
    [93634.757,463473.137],[93635.067,463473.285],[93636.008,463473.805],[93636.829,463474.329],
    [93637.849,463475.078],[93638.447,463475.603],[93638.782,463475.936],[93639.109,463476.276],
    [93639.429,463476.622],[93639.742,463476.975],[93640.048,463477.335],[93640.269,463477.609],
    [93640.483,463477.889],[93640.689,463478.176],[93640.886,463478.468],[93641.075,463478.765],
    [93641.287,463479.121],[93641.49,463479.483],[93641.682,463479.85],[93641.864,463480.223],
    [93642.035,463480.6],[93642.194,463480.979],[93642.342,463481.363],[93642.479,463481.751],
    [93642.606,463482.142],[93642.721,463482.537],[93642.822,463482.927],[93642.913,463483.319],
    [93642.992,463483.714],[93643.061,463484.11],[93643.118,463484.509],[93643.166,463484.926],
    [93643.202,463485.344],[93643.227,463485.764],[93643.241,463486.183],[93643.243,463486.603],
    [93643.226,463487.192],[93643.187,463487.78],[93643.125,463488.366],[93643.04,463488.949],
    [93642.932,463489.529],[93642.802,463490.104],[93642.649,463490.673],[93637.957,463506.611],
    [93636.529,463506.57],[93636.482,463508.439],[93637.439,463508.483],
  ];
}
