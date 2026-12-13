import {
  box, circle, downFaces, hull, place, prism, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0363100012236081";
const origin = [119717.900, 488902.650];
const groundNap = 1.07;

// BAG WFS, in meters ten opzichte van het hart. Ook de gemetselde penanten
// en de afgeronde buitenzijden van het dubbele entreevolume staan in de ring.
const footprint = [
  [24.893,20.349], [22.667,22.766], [22.31,23.145], [22.72,23.563],
  [22.155,24.103], [21.77,23.627], [21.358,23.96], [20.666,23.105],
  [18.135,25.195], [18.819,25.996], [17.405,26.954], [16.93,26.128],
  [14.038,27.762], [14.551,28.599], [12.93,29.358], [12.575,28.365],
  [9.501,29.493], [9.899,30.487], [8.241,30.94], [8.058,30.005],
  [4.747,30.708], [4.948,31.615], [3.305,31.808], [3.257,30.783],
  [-0.123,30.932], [-0.092,31.953], [-1.727,31.949], [-1.655,30.999],
  [-4.95,30.604], [-5.035,31.529], [-6.701,31.213], [-6.412,30.204],
  [-9.673,29.319], [-9.921,30.324], [-11.508,29.779], [-11.13,28.894],
  [-14.144,27.509], [-14.551,28.37], [-15.997,27.55], [-15.429,26.687],
  [-18.227,24.842], [-18.816,25.717], [-20.086,24.675], [-19.474,23.971],
  [-21.932,21.743], [-22.583,22.439], [-23.728,21.198], [-22.93,20.526],
  [-24.971,17.961], [-25.789,18.626], [-26.75,17.183], [-25.852,16.676],
  [-26.633,15.209], [-27.465,13.741], [-28.377,14.3], [-29.109,12.765],
  [-28.214,12.454], [-29.38,9.312], [-30.286,9.657], [-30.708,8.037],
  [-29.706,7.838], [-30.38,4.536], [-31.395,4.772], [-31.575,3.118],
  [-30.64,3.072], [-30.821,-0.196], [-31.75,-0.23], [-31.688,-1.907],
  [-30.643,-1.768], [-30.335,-4.245], [-30.233,-5.072], [-31.277,-5.201],
  [-30.968,-6.815], [-30.047,-6.546], [-30.003,-6.754], [-34.179,-7.896],
  [-34.315,-7.293], [-34.443,-6.688], [-34.562,-6.082], [-34.625,-5.739],
  [-34.686,-5.396], [-34.744,-5.053], [-34.765,-4.92], [-34.786,-4.787],
  [-34.807,-4.654], [-34.827,-4.521], [-34.847,-4.387], [-34.867,-4.254],
  [-34.936,-4.262], [-34.939,-4.138], [-42.548,-5.041], [-42.532,-5.15],
  [-42.591,-5.151], [-42.359,-6.845], [-41.883,-9.351], [-41.26,-11.824],
  [-40.492,-14.256], [-39.882,-15.9], [-39.205,-17.518], [-38.464,-19.108],
  [-37.668,-20.631], [-37.606,-20.598], [-37.56,-20.687], [-37.464,-20.634],
  [-30.863,-16.989], [-30.887,-16.945], [-30.79,-16.892], [-31.292,-15.924],
  [-31.765,-14.942], [-32.209,-13.946], [-32.623,-12.938], [-33.007,-11.917],
  [-33.361,-10.886], [-29.185,-9.744], [-29.148,-9.881], [-30.076,-10.126],
  [-29.528,-11.617], [-28.651,-11.22], [-27.226,-14.265], [-28.159,-14.701],
  [-28.464,-15.386], [-28.08,-16.077], [-27.572,-15.765], [-27.334,-16.163],
  [-26.365,-15.554], [-26.246,-15.446], [-24.394,-18.256], [-25.491,-18.96],
  [-25.226,-19.358], [-25.699,-19.698], [-25.236,-20.3], [-24.487,-20.269],
  [-23.686,-19.606], [-21.42,-22.06], [-22.19,-22.778], [-21.037,-23.884],
  [-20.423,-23.142], [-20.303,-23.237], [-22.991,-26.575], [-23.806,-25.843],
  [-24.598,-25.085], [-25.366,-24.304], [-26.109,-23.499], [-26.827,-22.672],
  [-27.519,-21.822], [-27.625,-21.904], [-27.649,-21.873], [-33.584,-26.51],
  [-33.679,-26.584], [-33.614,-26.66], [-33.668,-26.705], [-32.562,-28.011],
  [-30.732,-30.027], [-28.774,-31.92], [-26.698,-33.682], [-24.5,-35.314],
  [-22.201,-36.798], [-19.809,-38.13], [-18.244,-38.932], [-18.215,-38.862],
  [-18.136,-38.9], [-14.89,-31.983], [-14.941,-31.956], [-14.889,-31.868],
  [-15.022,-31.805], [-15.154,-31.741], [-15.286,-31.677], [-15.418,-31.612],
  [-15.549,-31.547], [-15.68,-31.482], [-16.139,-31.247], [-16.595,-31.005],
  [-17.047,-30.757], [-18.251,-30.056], [-19.429,-29.31], [-20.577,-28.52],
  [-17.859,-25.138], [-17.739,-25.232], [-18.338,-25.985], [-16.975,-26.916],
  [-16.449,-25.967], [-13.826,-27.46], [-13.555,-27.614], [-14.089,-28.557],
  [-12.581,-29.237], [-12.236,-28.352], [-9.114,-29.512], [-9.464,-30.419],
  [-7.856,-30.91], [-7.636,-29.848], [-4.352,-30.506], [-4.586,-31.566],
  [-2.886,-31.779], [-2.836,-30.818], [0.426,-30.965], [0.388,-31.917],
  [1.043,-31.895], [2.111,-31.859], [1.975,-30.783], [5.292,-30.492],
  [5.44,-31.566], [7.106,-31.176], [6.822,-30.267], [10.028,-29.404],
  [10.272,-30.322], [11.342,-29.929], [11.892,-29.727], [11.438,-28.725],
  [14.458,-27.336], [14.912,-28.343], [16.403,-27.5], [15.863,-26.667],
  [18.606,-24.961], [19.149,-25.721], [19.653,-25.358], [20.208,-26.067],
  [20.145,-26.14], [20.514,-26.647], [20.602,-26.591], [22.099,-28.582],
  [22.036,-28.659], [22.478,-29.13], [22.554,-29.069], [22.787,-29.247],
  [23.034,-29.403], [23.295,-29.537], [23.566,-29.647], [23.834,-29.729],
  [24.107,-29.789], [24.385,-29.825], [24.665,-29.837], [24.945,-29.825],
  [24.953,-29.929], [25.633,-29.78], [25.608,-29.693], [26.028,-29.511],
  [25.953,-29.268], [27.078,-28.298], [27.291,-28.412], [27.512,-28.004],
  [27.622,-28.029], [27.82,-27.413], [27.725,-27.382], [27.761,-27.195],
  [27.782,-27.007], [27.789,-26.817], [27.778,-26.595], [27.748,-26.374],
  [27.697,-26.157], [28.084,-26.039], [28.16,-25.674], [28.338,-25.695],
  [28.517,-25.704], [28.696,-25.701], [28.913,-25.681], [29.129,-25.644],
  [29.34,-25.589], [29.374,-25.675], [30.008,-25.445], [29.976,-25.348],
  [30.368,-25.091], [30.247,-24.907], [31.196,-23.746], [31.408,-23.812],
  [31.534,-23.366], [31.622,-23.379], [31.732,-22.702], [31.641,-22.695],
  [31.652,-22.427], [31.638,-22.159], [31.599,-21.893], [31.535,-21.632],
  [31.446,-21.379], [31.34,-21.146], [31.213,-20.924], [31.066,-20.714],
  [30.902,-20.517], [30.72,-20.337], [30.77,-20.256], [30.245,-19.839],
  [30.176,-19.918], [28.115,-18.553], [28.146,-18.461], [27.624,-18.105],
  [27.564,-18.184], [26.821,-17.694], [27.155,-17.171], [26.349,-16.651],
  [27.946,-13.862], [28.78,-14.322], [29.506,-12.738], [28.528,-12.346],
  [29.679,-9.28], [30.657,-9.674], [31.153,-8.0], [30.25,-7.802],
  [30.889,-4.59], [31.824,-4.774], [32.036,-3.036], [30.963,-2.992],
  [31.152,0.254], [32.206,0.202], [32.124,1.988], [31.201,1.883],
  [30.819,5.086], [31.765,5.197], [31.427,6.947], [30.391,6.654],
  [29.521,9.809], [30.579,10.068], [29.964,11.732], [29.086,11.347],
  [27.777,14.287], [28.61,14.684], [27.768,16.239], [26.867,15.649],
  [26.54,16.119], [26.218,16.593], [25.901,17.07], [25.616,17.509],
  [25.335,17.951], [25.059,18.395], [25.952,18.948], [25.669,19.404],
  [26.145,19.729], [25.664,20.349], [25.164,19.991],
];

const sources = [
  "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=119603.22,488802.28,119803.22,489002.28,EPSG:28992",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=119603.22,488802.28,119803.22,489002.28&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=119603.22,488802.28,119803.22,489002.28&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=119603.22,488802.28,119803.22,489002.28&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
  "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012236081",
];

// Bij de aansluitingen loopt de BAG-ring om de aanbouwen heen. Verbind de
// aanhechtingspunten voor de hoofdwand en laat de aanbouwen daarin grijpen.
const joins = [[74, 113], [137, 176], [214, 285]];
const drum = footprint.filter((_, i) => !joins.some(([a, b]) => a < i && i < b));
const annex = ([a, b]) => [
  ...footprint.slice(a, b + 1),
  ...[b, a].map((i) => footprint[i].map((v) => v * 0.9)),
];

function belowPlane(poly, a, b, roofNap) {
  const norm = Math.hypot(a, b, 1);
  return prism(poly, 0, 20).trimByPlane([a / norm, b / norm, -1 / norm], (groundNap - roofNap) / norm);
}

const west = annex(joins[0]);
const southwest = annex(joins[1]);
const entrance = annex(joins[2]);

// Het dakterras en de rand zijn gemeten in AHN en LoD2.2. De smalle
// bovenrand ligt binnen de buitenwand en volgt de ronde dakschijf.
const roofNap = 16.72;
const roofZ = roofNap - groundNap;
const roofRim = prism(circle([0.04, -0.02], 30.52, 144), roofZ - 0.12, roofZ + 0.57)
  .subtract(prism(circle([0.04, -0.02], 29.56, 144), roofZ - 0.14, roofZ + 0.65))
  .intersect(prism(drum, 0, 20));

const barrelAxis = [0.744, -0.668];
const tangent = [-barrelAxis[1], barrelAxis[0]];
const projection = ([x, y]) => x * tangent[0] + y * tangent[1];
function barrelRoof(center) {
  // Tonkap als acht raaklijnvlakken boven het geclipte BAG-volume.
  let cap = prism(entrance, 0, 20);
  for (const degrees of [-63, -45, -27, -9, 9, 27, 45, 63]) {
    const angle = degrees * Math.PI / 180;
    const gradient = -3.58 / 3.14 * Math.tan(angle);
    const intercept = 4.21 + 3.58 / Math.cos(angle) - gradient * center;
    const norm = Math.hypot(gradient, 1);
    cap = cap.trimByPlane(
      [gradient * tangent[0] / norm, gradient * tangent[1] / norm, -1 / norm],
      (groundNap - intercept) / norm,
    );
  }
  return cap;
}

const masses = [
  prism(footprint, 0, 3.52),
  belowPlane(drum, 0.0007, 0.0003, roofNap),
  belowPlane(west, -0.002, 0.001, 6.62),
  belowPlane(southwest, 0.001, 0.001, 6.77),
  barrelRoof(projection([24.8, -26.6])),
  barrelRoof(projection([28.7, -22.4])),
];

// Ondiepe kozijnnissen. De schuine bovennegge sluit per meter hoogte
// maximaal 0,75 m in. De gemeten penanten blijven doorlopend tot de dakrand.
function niche(width, height, depth, crown) {
  const back = -depth;
  const front = 0.76;
  const head = height - (front - back) / 0.75;
  // Twee doorsneden in het gevelvlak. De punt van de achterste doorsnede
  // staat lager dan de voorste om ook achterin steunvrij te blijven.
  return hull([back, front].flatMap((y) => {
    const z = y === back ? head : height;
    return [
      [-width / 2, y, 0], [width / 2, y, 0],
      [width / 2, y, z - crown], [0, y, z], [-width / 2, y, z - crown],
    ];
  }));
}

const recesses = [];
const bayNiche = niche(1.63, 3.41, 0.38, 0.67);
for (let i = 0; i < drum.length; i++) {
  const a = drum[i];
  const b = drum[(i + 1) % drum.length];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (length < 2.95 || length > 3.55 || Math.hypot(...a) > 31.32 || Math.hypot(...b) > 31.32) continue;
  const heading = Math.atan2(a[1] - b[1], a[0] - b[0]) * 180 / Math.PI;
  recesses.push(place(bayNiche, { at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 8.95], deg: heading }));
}

// Lage geveluitsparingen bij de buitenranden van de beide dienstvleugels
// en de dubbele entree. De blinde doorgangen houden de voet gesloten.
for (const [a, b, width, height, crown] of [
  [94, 95, 1.36, 2.91, 0.36], [97, 98, 1.40, 2.91, 0.36],
  [152, 153, 1.46, 2.96, 0.4], [155, 156, 1.42, 2.96, 0.4],
  [229, 232, 2.05, 4.17, 0.72], [262, 270, 2.05, 4.17, 0.72],
]) {
  const [ax, ay] = footprint[a];
  const [bx, by] = footprint[b];
  recesses.push(place(niche(width, height, 0.40, crown), {
    at: [(ax + bx) / 2, (ay + by) / 2, 0.26],
    deg: Math.atan2(ay - by, ax - bx) * 180 / Math.PI,
  }));
}

// Open daknissen voor de installaties langs de rand. De inbouwmaten zijn
// ontleend aan de LoD2.2-vlakken rond 14,9 m NAP en aan de luchtfoto.
const rimEquipment = [
  [-28.8, 1.6], [-27.1, 10.2], [-11.9, 26.4], [1.35, 29.0],
  [14.55, 25.3], [26.55, 12.35], [28.2, -6.1], [20.08, -21.15],
  [-5.8, -28.35], [-17.95, -22.55],
];
const roofRecess = box(-1.65, -0.86, 14.91 - groundNap, 1.65, 0.86, 18);
const equipment = rimEquipment.map(([x, y]) => {
  const deg = Math.atan2(y, x) * 180 / Math.PI - 90;
  recesses.push(place(roofRecess, { at: [x, y, 0], deg }));
  return place(box(-1.12, -0.49, 14.88 - groundNap, 1.12, 0.49, 16.29 - groundNap), {
    at: [x, y, 0], deg,
  });
});

// Grotere dakdoorvoeren aangewezen op de aangeleverde orthofoto.
// De pixelposities hieronder zijn in de oorspronkelijke foto van 1250 px.
for (const [col, row, width, depth, height] of [
  [603, 502, 1.08, 1.06, 0.91], [649, 497, 1.36, 1.04, 0.94],
  [734, 501, 1.14, 1.02, 0.91], [757, 473, 1.19, 1.03, 0.92],
  [836, 506, 1.14, 1.04, 0.91], [785, 537, 1.18, 1.04, 0.90],
  [610, 559, 1.09, 1.03, 0.90], [615, 577, 1.53, 1.04, 0.90],
  [579, 603, 1.08, 0.97, 0.91], [695, 551, 1.7, 1.26, 0.95],
  [762, 561, 1.15, 0.98, 0.91], [849, 581, 1.2, 1.04, 0.90],
  [721, 619, 2.55, 2.24, 1.12], [693, 623, 2.65, 1.04, 0.95],
  [615, 657, 1.14, 1.05, 0.90], [742, 643, 1.12, 1.03, 0.90],
  [819, 654, 1.09, 1.03, 0.90], [868, 639, 1.16, 1.00, 0.91],
  [862, 694, 1.19, 1.02, 0.90], [840, 697, 1.14, 1.04, 0.90],
  [588, 726, 1.19, 1.03, 0.92], [654, 720, 1.18, 1.05, 0.90],
  [765, 719, 1.14, 1.03, 0.92], [792, 705, 2.14, 1.48, 0.94],
  [772, 740, 2.0, 1.35, 0.95], [812, 750, 1.12, 1.0, 0.90],
]) {
  const x = (col - 719) * 0.16;
  const y = (622 - row) * 0.16;
  equipment.push(box(x - width / 2, y - depth / 2, roofZ - 0.13,
    x + width / 2, y + depth / 2, roofZ + height));
}

const solid = union([union([...masses, roofRim]).subtract(union(recesses)), ...equipment]).simplify(0.0001);
const overhang = downFaces(solid, 0).filter(({ area }) => area > 0);
if (solid.decompose().length !== 1 || overhang.length) {
  throw new Error(JSON.stringify({ parts: solid.decompose().length, overhang }));
}

await writeLandmark({
  slug,
  title: "Gashouder Westergas",
  base: 0,
  nodes: [["building:Gashouder", solid]],
  catalog: {
    name: "Gashouder Westergas (Amsterdam)",
    origin,
    xAxis: [1, 0],
    groundSamplePoints: [[34, 3], [16, -35], [-34, 2], [6, 34]],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012236081"],
    description: "De oorsprong ligt in het hart van de ronde Gashouder, met X naar RD-oost en Y naar RD-noord. De BAG-contour bevat de penanten, twee lage dienstvleugels en de dubbele afgeronde zuidoostaanbouw. Het dak bevat een ronde opstand, installatienissen en dakdoorvoeren. Het gevelreliëf is schematisch op basis van de gemeten traveeën.",
    realWorld: {
      groundNapM: groundNap,
      diameterIncludingPiersM: 64,
      mainRoofNapM: roofNap,
      westAnnexRoofNapM: 6.68,
      southeastVaultCrownNapM: 7.79,
      highestPointM: Number(solid.boundingBox().max[2].toFixed(2)),
    },
    attribution: "Dakinterpretatie mede gebaseerd op 3DBAG by tudelft3d and 3DGI (CC BY 4.0).",
    sources,
    showcase: { place: "Amsterdam", category: "podium", added: "2026-12-13" },
  },
});

