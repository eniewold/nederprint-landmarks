// Voormalig hoofdpostkantoor aan de Neude, Utrecht. Alleen het oostelijke BAG-pand.
// Alle hoogten in de constructie zijn NAP. Pas na de booleans naar maaiveld.
import { box, downFaces, hull, place, prism, rect, ring3, strip, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "pand-0344100000040699";
const sources = [
  "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136459.98,456039.35,136659.98,456239.35,EPSG:28992",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
  "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000040699",
];

// BAG via PDOK, EPSG:28992. Punten 0 en 1 liggen op de gemeenschappelijke
// muur. Bewaar ook de kleine sprongen en tussenpunten bij de toegang.
const rd = [
  [136532.911, 456158.759], [136537.892, 456098.207],
  [136552.735, 456099.527], [136552.82, 456099.138],
  [136557.588, 456099.577], [136557.563, 456099.991],
  [136564.69, 456100.604], [136564.645, 456102.572],
  [136564.64, 456102.778], [136564.56, 456102.812],
  [136564.559, 456103.002], [136565.113, 456103.043],
  [136565.127, 456109.256], [136565.077, 456109.255],
  [136564.565, 456109.247], [136564.558, 456109.542],
  [136564.676, 456109.543], [136564.671, 456110.903],
  [136564.576, 456110.893], [136564.556, 456111.163],
  [136566.158, 456111.232], [136566.89, 456111.264],
  [136568.205, 456111.321], [136568.966, 456111.354],
  [136570.188, 456111.407], [136569.916, 456116.278],
  [136569.894, 456116.67], [136569.722, 456116.661],
  [136567.629, 456116.55], [136567.6, 456116.794],
  [136567.695, 456116.784], [136567.222, 456126.066],
  [136567.161, 456127.273], [136567.096, 456128.55],
  [136566.827, 456133.817], [136566.763, 456135.081],
  [136566.699, 456136.327], [136566.216, 456145.813],
  [136568.192, 456145.979], [136568.353, 456145.993],
  [136568.342, 456146.328], [136568.18, 456151.183],
  [136567.037, 456151.13], [136566.248, 456151.094],
  [136564.953, 456151.034], [136564.153, 456150.997],
  [136562.506, 456150.921], [136562.333, 456152.736],
  [136562.913, 456152.765], [136562.227, 456158.897],
  [136562.119, 456158.89], [136561.617, 456158.855],
  [136561.582, 456159.137], [136561.733, 456159.149],
  [136561.514, 456161.274], [136552.613, 456160.502],
  [136552.577, 456160.886], [136547.263, 456160.456],
  [136547.265, 456160.04],
];
const origin = rd[0].map((v, i) => Number(((v + rd[1][i]) / 2).toFixed(4)));
const dx = rd[1][0] - rd[0][0], dy = rd[1][1] - rd[0][1];
const length = Math.hypot(dx, dy);
const xAxis = [-dy / length, dx / length];
const plan = rd.map(([x, y]) => {
  const u = x - origin[0], v = y - origin[1];
  return [u * xAxis[0] + v * xAxis[1], v * xAxis[0] - u * xAxis[1]];
});
const ground = 3.30;
const footprint = prism(plan, ground, 36);
const details = [], voids = [];

// Elk dak is de doorsnede van halfvlakken z <= ax + by + c. De dakdelen
// overlappen tot in de kil. Richtingen en peilen uit 3D BAG LoD2.2 (TU Delft
// en 3DGI, CC BY 4.0), vergeleken met AHN DSM en de PDOK-orthofoto.
function roof(poly, planes) {
  let solid = prism(poly, 19.8, 36);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return solid;
}
// Een dakvlak met de lijn x = x0 + k*y op nokhoogte.
const alongY = (x0, k, z, slope) => [slope, -k * slope, z - x0 * slope];
const alongX = (y0, k, z, slope) => [-k * slope, slope, z - y0 * slope];

const mass = [
  prism(plan, ground, 20.86),
  box(-1, -24, 19.9, 22.9, 24.2, 23.56), // plat rond de lichtkap
];
// Retourkappen draaien bij de hoeken mee met de twee verschillende gevels.
for (const north of [true, false]) {
  const sign = north ? 1 : -1;
  const z = north ? 31.17 : 31.20;
  const outer = alongX(north ? 24.60 : -24.56, 0.0068, z, -sign * 1.73);
  const inner = alongX(north ? 24.60 : -24.56, 0.0068, z, sign * 1.76);
  const x = north ? 23.43 : 23.73, k = north ? 0 : 0.088;
  const east = alongY(x, k, z, -1.743);
  const west = alongY(x, k, z, 2.035);
  mass.push(
    roof(rect(-1, north ? 18 : -32, 30, north ? 32 : -18), [outer, inner, east]),
    roof(rect(16, north ? 7 : -32, 30, north ? 32 : -7), [west, east, outer]),
  );
}
// Hoog voorhuis, twee schuine eindschilden tussen de torens.
mass.push(roof(rect(16, -16, 33, 16), [
  alongY(24.65, 0.028, 34.25, 2.035), alongY(24.65, 0.028, 34.25, -1.745),
  alongX(7.81, 0, 34.25, -1.76), alongX(-7.26, 0, 34.25, 1.762),
]));
// Smalle opbouw aan de binnenkant van het voorhuis en de twee groepen
// luchtbehandelingskasten. De aansluitende kanalen verspringen in het plat.
mass.push(prism([[19.04, -12.1], [21.5, -12.1], [22, 12.65], [19.79, 12.65]], 21, 26.65));
for (const s of [-1, 1]) {
  const unit = (a, b, d, e, top) =>
    mass.push(box(a, s > 0 ? b : -e, 22, d, s > 0 ? e : -b, top));
  unit(7.72, 15.52, 16.25, 18.06, 28.36);
  unit(3.43, 16.19, 8.29, 18.68, 27.96);
  unit(1.05, 16.68, 3.86, 18.36, 26.51);
  if (s > 0) unit(17.43, 15.55, 19.9, 18.08, 27.56);
}

// Glazen schildkap. Het westelijke deel loopt door in het buurpand en
// wordt straks net als de straatkappen op de BAG-grens afgesneden.
const ridgeX = 7.42, ridgeY = 5.02, glassTop = 28.48;
const glassPlan = rect(-2, -15.36, 16.3, 15.36);
const glass = z => roof(glassPlan, [
  alongY(ridgeX, 0, z, 0.508), alongY(ridgeX, 0, z, -0.508),
  alongX(-ridgeY, 0, z, 0.461), alongX(ridgeY, 0, z, -0.461),
]);
const bars = [];
function glazingBar(a, b, width) {
  bars.push(prism(strip(a, b, width, -0.1, Math.hypot(b[0]-a[0], b[1]-a[1])), 21, 30));
}
for (const s of [-1, 1]) {
  for (const x of [-2, 16.8]) glazingBar([ridgeX, s * ridgeY], [x, s * 15.42], 0.96);
}
glazingBar([ridgeX, -5.3], [ridgeX, 5.3], 1.05);
for (let i = -4; i <= 4; i++) {
  const y = i * 3.13;
  glazingBar([-1, y], [16.4, y], 0.94);
}
mass.push(glass(glassTop - 0.16), glass(glassTop + 0.17).intersect(union(bars)));

// Vierkante torens. Lage, geknikte silhouetlijn t.o.v. de steile pannen.
// Het schild loopt vanaf de dakrand naar een kleine afgeplatte kruin.
for (const [i, j, top] of [[24, 26, 23.21], [39, 41, 23.19]]) {
  const [x0, y0] = plan[i], [x1, y1] = plan[j];
  // Laat de onderbouw iets doorlopen. De BAG knipt de buitenhoeken af.
  const extent = rect(27.12, y0 - 0.40, x1 + 0.31, y1 + 0.35);
  const cx = x0 - 2.54, cy = (y0 + y1) / 2;
  const crown = rect(cx - 0.51, cy - 0.51, cx + 0.51, cy + 0.51);
  mass.push(hull([...ring3(extent, 19.9), ...ring3(extent, 22.58), ...ring3(crown, top)]));
}

// Gevelstelsel: x langs de straat, y naar binnen. Alle lijsten krijgen
// een schuine onderkant, alle neggen sluiten bovenaan schuin naar buiten.
function facade(i, j, offset = 0) {
  const [a, b] = plan[i], [u, v] = plan[j];
  const L = Math.hypot(u-a, v-b);
  const position = {
    at: [(a+u)/2 + offset * (u-a)/L, (b+v)/2 + offset * (v-b)/L, 0],
    deg: Math.atan2(v-b, u-a)*180/Math.PI,
  };
  function relief(x, w, lo, hi, d = 0.34, inset = 0.16) {
    // Blijf vrij van de volgende gevel, ook bij scheve hoeken.
    w = Math.min(w, L - 2 * Math.abs(x) - 0.42);
    if (w < 0.9) throw new Error("Te smal geveldeel");
    const back = rect(x-w / 2, 0.07, x+w / 2, inset);
    const front = rect(x-w / 2, -d, x+w / 2, inset);
    details.push(place(hull([...ring3(back, lo), ...ring3(front, lo + 1.28 * (d + 0.07)),
      ...ring3(front, hi)]), position));
  }
  // Het vlak aan de binnenkant is kleiner dan de dagmaat. De schuine
  // bovenhoeken blijven ook bij de diepere portalen zelfdragend.
  function light(x, w, lo, hi, bevel=0.18, depth=0.38, face=0) {
    const profile = (y, shrink, bottom, top) => {
      const r = w / 2 - shrink;
      return [[x-r, y, bottom], [x+r, y, bottom], [x+r, y, top-bevel],
        [x+r-bevel, y, top], [x-r+bevel, y, top], [x-r, y, top-bevel]];
    };
    voids.push(place(hull([
      ...profile(-face - 0.1, -0.025, lo - 0.035, hi + 0.13),
      ...profile(depth-face, 0.105, lo + 0.14, hi - 1.30 * depth),
    ]), position));
  }
  return { L, relief, light, position };
}
function row(n, pitch, callback) {
  for (let i=0; i<n; i++) callback((i-(n - 1)/2)*pitch, i);
}

// Lange dakkapel op het voorste dakvlak met zeven verdiepte glasvelden.
const front = facade(30, 37, -0.10);
const dormer = { ...front.position, at: front.position.at.map((x, i) =>
  x + (i === 0 ? -1.08 : i === 1 ? 0.034 : 0)) };
details.push(place(box(-7.49, 0, 21, 7.49, 2.4, 25.64), dormer));
row(7, 2.1, x => {
  const slot = hull([...ring3(rect(x - 0.57, -0.13, x + 0.57, 0.36), 24.06),
    ...ring3(rect(x - 0.57, -0.13, x + 0.57, 0.36), 24.95),
    [x - 0.57, -0.13, 25.54], [x + 0.57, -0.13, 25.54]]);
  voids.push(place(slot, dormer));
});
// Daklichten in de beide steile buitenschilden. Een terugliggend veld
// in een schuin kader, in plaats van een horizontale dakkapel.
for (const s of [-1, 1]) {
  const z = s > 0 ? 31.17 : 31.20;
  const plane = alongX(s > 0 ? 24.6 : -24.56, 0.0068, z, -s * 1.73);
  for (const x of (s > 0 ? [0.52, 6.97, 17.26] : [7.54, 17.30])) {
    const patch = (w, h, d) => {
      const y = s * 27.42 + x * 0.0068;
      return roof(rect(x-w / 2, y-h / 2, x+w / 2, y+h / 2), [[plane[0], plane[1], plane[2]+d]]);
    };
    mass.push(patch(2.42, 1.66, 0.47));
    const opening = patch(1.48, 1.04, 1).subtract(patch(1.94, 1.45, 0.07));
    voids.push(opening);
  }
}

// Neude. De posities van de dagkanten rond de deur volgen de knikpunten
// in de BAG. Roedeverdeling en verdiepingen zijn interpretaties op schaal.
{
  const {relief, light} = front;
  relief(0, 29.03, 20.87, 22.17, 0.48);
  relief(0, 28.96, 7.94, 9.05, 0.29);
  for (const s of [-1, 1]) {
    relief(s * 9.81, 8.12, 3.54, 4.75, 0.28);
    // Buitenste venstergroepen met hoge stijlen en aparte bovenlichten.
    for (let i=0; i<3; i++) {
      const x = s * (6.85+i * 2.88);
      light(x, 1.85, 4.97, 7.89, 0.34);
      light(x, 1.83, 9.34, 13.63, 0.12);
      light(x, 1.83, 14.61, 18.02, 0.12);
      light(x, 1.55, 18.99, 20.65, 0.14);
      if (i<2) relief(x+s * 1.44, 0.96, 8.8, 20.89, 0.31);
    }
    relief(s * 13.76, 0.99, 4.35, 21.32, 0.37);
    // Risaliet, taps ondersteunde postamenten en hoger doorgezette penanten.
    relief(s * 4.64, 1.58, 3.34, 8.49, 1.78);
    relief(s * 4.64, 1.12, 6.83, 14.31, 1.20);
    relief(s * 4.64, 1.06, 12.95, 21.18, 0.46);
    // Facet op het postament als vereenvoudiging van het entreereliëf.
    const x = s * 4.64;
    const foot = rect(x - 0.56, -1.12, x + 0.56, -0.14);
    const head = rect(x - 0.71, -1.60, x + 0.71, -0.44);
    details.push(place(hull([...ring3(foot, 9.42), ...ring3(head, 11.02),
      ...ring3(head, 12.95), ...ring3(foot, 14.48)]), front.position));
  }
  // Twee portaalnissen, afgeschuinde hoeken, middenstijl en doorlopende luifel.
  relief(0, 8.19, 3.35, 8.37, 1.2);
  for (const s of [-1, 1]) light(s * 1.98, 2.82, 3.64, 7.52, 0.62, 0.75, 1.2);
  relief(0, 1.04, 4.42, 8.18, 1.58);
  relief(0, 9.48, 5.63, 8.57, 1.94);
  relief(0, 7.35, 8.39, 10.03, 0.54);
  // Driedelig middenlicht met dieper liggende bovendorpels.
  row(3, 2.57, x => {
    light(x, 1.61, 10.36, 15.46, 0.11, 0.44);
    light(x, 1.61, 16.49, 20.57, 0.51, 0.44);
  });
  for (const s of [-1, 1]) relief(s * 1.285, 0.93, 9.71, 21.34, 0.37);
}

// De twee uitgebouwde torens hebben een gesloten onderbouw, verticale
// sleuven, een bredere kop en een lijst onder het metalen schild.
for (const [i, j, k, l, m, n] of [[24, 26, 19, 24, 26, 28], [39, 41, 41, 46, 37, 39]]) {
  for (const {L, relief, light} of [facade(i, j), facade(k, l)]) {
    relief(0, L, 3.52, 5.25, 0.33);
    relief(0, L, 20.96, 22.61, 0.39);
    for (const s of [-1, 1]) relief(s * (L / 2 - 0.78), 1.08, 4.65, 21.52, 0.29);
    light(0, 1.37, 5.82, 9.29, 0.4);
    light(0, 1.37, 10.28, 15.87, 0.11);
    light(0, 2.12, 16.93, 20.56, 0.55);
  }
  const cheek = facade(m, n);
  for (const z of [6.24, 11.36, 16.48]) cheek.light(0, 1.02, z, z + 3.68);
}
// Terugliggende hoekpartijen aan weerszijden van het plein.
for (const {L, light, relief} of [facade(11, 12), facade(48, 49)]) {
  relief(0, L, 3.47, 4.73, 0.26);
  relief(0, L, 19.41, 20.62, 0.39);
  relief(0, L, 8.34, 9.38, 0.29);
  row(2, 2.81, x=>{
    light(x, 1.76, 5.04, 8.07, 0.42);
    light(x, 1.66, 9.68, 13.86);
    light(x, 1.66, 14.87, 19.05);
  });
  relief(0, 1.03, 9.01, 19.76, 0.33);
}

// Zijstraten. Twee reeksen traveeën per straat met daartussen een
// vooruitgeschoven trappenhuis. De westelijke reeks eindigt op de bouwnaad.
for (const [i, j, n] of [[1, 2, 6], [5, 6, 3], [54, 55, 3], [58, 0, 6]]) {
  const {L, light, relief} = facade(i, j);
  const pitch = L/n;
  relief(0, L, 3.58, 4.74, 0.26);
  relief(0, L, 19.96, 21.08, 0.38);
  relief(0, L, 8.27, 9.29, 0.27);
  row(n, pitch, (x, k)=>{
    const w = pitch - 1.08;
    light(x, w, 4.96, 8.06, 0.32);
    light(x, w, 9.52, 13.63, 0.11);
    light(x, w, 14.65, 18.96, 0.21);
    if (k%2 === 1 && k<n - 1) relief(x+pitch / 2, 0.98, 9.05, 20.34, 0.31);
  });
}
for (const {L, light, relief} of [facade(3, 4), facade(56, 57)]) {
  relief(0, L, 19.12, 20.41, 0.4);
  relief(0, 3.96, 3.41, 8.42, 0.51);
  light(0, 2.17, 3.77, 7.76, 0.53, 0.52, 0.51);
  for (const s of [-1, 1]) {
    light(s * 1.04, 1.08, 8.99, 14.65, 0.2);
    light(s * 1.04, 1.08, 15.68, 18.79, 0.24);
  }
}

const shell = union(mass).intersect(footprint);
const solid = union([shell, ...details]).subtract(union(voids))
  .translate([0, 0, -ground]).simplify(0.0001);
// Controleer ook de float32-coördinaten die de twee schrijvers gebruiken.
// Samenvallende punten kunnen bij de export een driehoek laten verdwijnen.
const mesh = solid.getMesh();
const positions = new Set();
for (let i = 0; i < mesh.vertProperties.length; i += mesh.numProp) {
  const key = mesh.vertProperties.subarray(i, i + 3).join(",");
  if (positions.has(key)) throw new Error("Dubbel exportpunt " + key);
  positions.add(key);
}
const overhang = downFaces(solid, 0);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 ||
    solid.genus() !== 0 || overhang.length) {
  throw new Error(JSON.stringify({status:solid.status(), parts:solid.decompose().length,
    genus:solid.genus(), overhang}));
}

await writeLandmark({
  slug, nodes: [["building:Hoofdpostkantoor Neude",solid]], base: 0,
  catalog: {
    name: "Hoofdpostkantoor Neude (Utrecht)",
    origin, xAxis, groundOffsetMetres: -0.2,
    groundSamplePoints: [[4, 32], [13, 32], [21, 32], [26, 32], [31, 25], [36, 17], [36, 7],
      [36, 0], [36, -7], [36, -17], [31, -24], [24, -32], [18, -32]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000040699"],
    showcase: { place: "Utrecht", category: "architectuur", added: "2026-12-16" },
    description: "Het oostelijke pand van het voormalige hoofdpostkantoor aan de Neude. De oorsprong ligt halverwege de westelijke bouwmuur, met +X naar het plein en +Y langs die muur naar het noorden. Twee vierkante torens flankeren het dubbele portaal onder een verhoogd schilddak. De zijvleugels omsluiten een geribde glaskap. De vensterverdeling is geschat. Het aangrenzende westelijke pand, de kelderkoekoeken en fijn beeldhouwwerk zijn weggelaten.",
    realWorld: {
      bouwjaarBAG: 1924, westmuurM: +length.toFixed(3),
      breedteTussenTorensM: +front.L.toFixed(3), hoogteModelM: 30.95,
      maaiveldModelNAP: ground, nokVoorhuisNAP: 34.25, nokNoordNAP: 31.17,
      nokZuidNAP: 31.20, nokGlasNAP: glassTop, torendakenNAP: [23.21, 23.19],
    },
    sources,
  },
});

