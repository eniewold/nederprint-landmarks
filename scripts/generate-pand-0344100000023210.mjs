import { CrossSection, ccw, prism, box, hull, union, downFaces, writeLandmark } from "./efteling-kit.mjs";

const slug = "pand-0344100000023210";
const origin = [136407.993, 455385.617];
const angle = 0.5078;
const c = Math.cos(angle), s = Math.sin(angle);
const datum = 2.49;
const z = nap => nap - datum;

// PDOK BAG, RD in meters. Buitenring en drie hoven zonder dubbel sluitpunt.
const rings = [
  [[136453.331,455461.254],[136450.741,455459.811],[136430.836,455448.727],[136430.607,455447.511],[136429.793,455445.374],[136429.125,455444.265],[136427.634,455442.53],[136426.636,455441.721],[136424.64,455440.603],[136423.417,455440.187],[136421.152,455439.82],[136419.863,455439.841],[136417.62,455440.278],[136416.451,455440.711],[136408.644,455436.364],[136407.381,455435.657],[136403.598,455433.553],[136401.182,455432.198],[136398.701,455430.824],[136398,455430.443],[136386.581,455424.086],[136386.737,455423.806],[136399.987,455400],[136407.837,455385.897],[136407.993,455385.617],[136419.989,455392.302],[136422.5,455393.715],[136422.747,455393.834],[136423.132,455394.052],[136425.012,455395.096],[136428.802,455397.215],[136433.809,455400],[136472.158,455421.33],[136474.747,455422.775],[136475.305,455423.084],[136474.785,455424.019],[136473.66,455426.027],[136473.03,455427.16],[136470.161,455432.315],[136469.531,455433.447],[136466.031,455439.742],[136463.162,455444.906],[136462.526,455446.028],[136459.653,455451.194],[136459.023,455452.327],[136456.154,455457.481],[136455.523,455458.611],[136454.407,455460.633],[136453.886,455461.565]],
  [[136436.352,455432.48],[136433.949,455431.143],[136432.305,455434.097],[136447.143,455442.353],[136450.221,455436.822],[136439.839,455431.045],[136438.915,455432.705],[136436.862,455431.563]],
  [[136455.438,455427.445],[136440.6,455419.189],[136438.956,455422.144],[136441.359,455423.481],[136439.91,455426.084],[136443.93,455428.321],[136443.759,455428.627],[136448.828,455431.447],[136448.658,455431.753],[136452.005,455433.615]],
  [[136429.755,455428.809],[136427.351,455427.472],[136429.709,455423.234],[136429.229,455422.967],[136431.125,455419.559],[136431.605,455419.826],[136432.358,455418.472],[136434.762,455419.81],[136436.406,455416.855],[136413.162,455403.922],[136415.344,455400],[136415.919,455398.967],[136414.433,455398.14],[136413.398,455400],[136400.623,455422.959],[136402.11,455423.786],[136404.867,455418.831],[136428.111,455431.764]],
];
const [outer, north, south, west] = rings.map(ring => ring.map(([x, y]) => {
  const dx = x - origin[0], dy = y - origin[1];
  return [dx*c + dy*s, dy*c - dx*s];
}));
const section = ring => new CrossSection([ccw(ring)]);
const footprint = section(outer).subtract(new CrossSection([north, south, west].map(ccw)));
const deck = z(22.39);
const courtyard = [west[8], ...west.slice(9), north[2], north[3], north[4], south[9], south[0], south[1]];

// Eén ringgebouw met terugliggende bovenverdieping. De rechthoekige
// sneden beperken alleen de hoogte van de lage delen binnen de hof.
const setback = section(outer).subtract(section(outer).offset(-1.02, "Miter"));
const mass = footprint.extrude(deck)
  .subtract(setback.extrude(5).translate([0, 0, z(19.49)]))
  .subtract(box(-1, -1, z(19.49), 1.65, 46, 22))
  .subtract(prism(courtyard, z(11.79), 24))
  .subtract(box(39, 13.1, z(10.59), 46, 16.97, 12).intersect(prism(courtyard, 0, 15)))
  .subtract(box(39, 27.01, z(10.59), 46, 30.9, 12).intersect(prism(courtyard, 0, 15)))
  .subtract(box(47.4, 18, z(8.29), 61.9, 26.5, 12).intersect(prism(courtyard, 0, 15)))
  .subtract(box(52.22, 18, z(7.59), 61.9, 26.5, 12).intersect(prism(courtyard, 0, 15)))
  .subtract(box(58.12, 18, z(6.91), 61.9, 26.5, 12).intersect(prism(courtyard, 0, 15)));

// Brug in het westelijke hof. Twee hellingen sluiten het gat onder
// de loopgang op circa 51 graden. De dagkanten blijven binnen de hof.
const bridge = box(19.05, 13.1, 2.95, 22.05, 30.9, z(18.91))
  .subtract(hull([18, 23].flatMap(x => [
    [x, 13, 1], [x, 31, 1], [x, 31, 2.72],
    [x, 22.01, 13.89], [x, 13, 2.72],
  ])));

// Blinde glasvelden. Lokale y wijst naar binnen, de bovendorpel
// loopt over de nisdiepte schuin terug naar het gevelvlak.
const cuts = [];
function bay(x, y, deg, width, bottom, height, depth = 0.34) {
  const top = bottom + height;
  cuts.push(hull([-width/2, width/2].flatMap(u => [
    [u, -0.15, bottom], [u, depth, bottom],
    [u, depth, top - 1.2*depth], [u, -0.15, top + 0.18],
  ])).rotate([0, 0, deg]).translate([x, y, 0]));
}
const levels = [1.32, 4.95, 8.19, 11.43, 14.67];
function facade(x, y, deg, span, count, entry = -1, floors = levels) {
  const pitch = span/count;
  const a = deg*Math.PI/180;
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5)*pitch;
    const px = x + u*Math.cos(a), py = y + u*Math.sin(a);
    for (const h of floors) {
      const door = i === entry && h === levels[0];
      bay(px, py, deg, pitch - 1.06, door ? 0.14 : h, door ? 3.64 : h === 14.1 ? 1.35 : 2.12, door ? 0.4 : 0.34);
    }
  }
}
facade(0.55, 0.01, 0, 13, 4, 2);
facade(14.55, 0.01, 0, 61.9, 17);
facade(77.03, 0.43, 90, 43.2, 12, 5);
facade(0, 43.52, -90, 43, 13, 6);
facade(76.5, 44.05, 180, 25.6, 7);
facade(34.15, 44.03, 180, 19.6, 5);
facade(13.55, 44.03, 180, 13, 4);
for (let i = 3; i <= 11; i += 2) {
  const [x,y] = outer[i], [u,v] = outer[i+1];
  const deg = Math.atan2(v-y, u-x)*180/Math.PI;
  const central = i === 7;
  for (const h of levels) {
    const door = central && h === levels[0];
    bay((x+u)/2, (y+v)/2, deg, 2.05, door ? 0.12 : h, door ? 3.8 : 2.12);
  }
}
// Hofgevels en koppen aan het lage tussenlid.
for (const [a,b,n] of [[13.6,18.75,2],[22.3,39.85,5],[45.05,61.55,5]]) {
  facade(b, 13.48, 180, b-a, n);
  facade(a, 30.54, 0, b-a, n);
}
facade(11.72, 30.4, -90, 16.8, 5);
facade(61.8, 13.7, 90, 16.6, 5, -1, levels.slice(2));
for (const h of levels.slice(0,2)) {
  bay(37.27, 24.7, -90, 2.8, h, 2.12);
  bay(36.72, 20.35, -90, 2.6, h, 2.12);
}
facade(22.05, 13.85, 90, 16.3, 5, -1, [14.1]);
facade(19.05, 30.15, -90, 16.3, 5, -1, [14.1]);

// Dakinstallaties volgens AHN en 3D BAG. De ventilatoren delen een sokkel.
const roof = [
  box(15.87, 8.1, deck-0.2, 19.1, 10.63, z(23.84)),
  box(59.53, 8.62, deck-0.2, 69.43, 10.83, z(23.64)),
  box(44.1, 7.35, deck-0.2, 46.48, 13.2, z(22.91)),
  box(44.21, 30.85, deck-0.2, 46.48, 36.57, z(22.87)),
];
for (let i=0; i<5; i++) {
  const x = 60.56 + i*1.96;
  roof.push(box(x-0.51, 9.12, z(23.4), x+0.51, 10.32, z(23.98)));
}
// Rijen op de luchtfoto samengevoegd tot licht hellende, volle tafels.
function table(x,y,length,width,deg=0) {
  roof.push(hull([-length/2,length/2].flatMap(u => [
    [u,-width/2,deck-0.1], [u,width/2,deck-0.1],
    [u,-width/2,deck+0.14], [u,width/2,deck+0.43],
  ])).rotate([0,0,deg]).translate([x,y,0]));
}
for (const y of [7.6, 11.6, 17.1, 21.3, 26.2, 34.3, 37.35, 40.25])
  table(6.75,y,8.35,1.15,-29);
table(8,29.8,3.55,1.05,-29);
table(39.8,4.7,39,3.5);
table(35.9,10.4,14.4,3.6);
table(24,10.4,6,3.6);
table(65.8,22.3,16.9,4.4,90);
table(35.9,36.4,14.4,3.5);
table(24,36.4,6,3.5);
table(27,40.9,13.3,3.3);
table(52,36.4,9,3.5);
table(64.3,36.4,13.4,3.5);
table(61.6,40.9,17.9,3.3);

const solid = union([mass, bridge, ...roof]).subtract(union(cuts));
if (solid.decompose().length !== 1 || downFaces(solid, 0).length)
  throw new Error(JSON.stringify(downFaces(solid, 0)));
await writeLandmark({
  slug, base: 0, nodes: [["building:Hofcomplex", solid]],
  catalog: {
    name: "Woon- en kantoorcomplex met binnenhoven (Utrecht)",
    origin, xAxis: [c,s], groundOffsetMetres: -0.25,
    groundSamplePoints: [[5,46],[23,46],[5,-2],[23,-2]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000023210"],
    showcase: {place: "Utrecht", category: "architectuur", added: "2026-12-14"},
    description: "De oorsprong ligt op de zuidhoek van het BAG-pand. De X-as volgt de lange gevel naar het noordoosten. Een terugliggende dakverdieping omgeeft drie hoven met een lage kern en een hoge loopgang. De gebogen geveluitsparing, dakinstallaties en paneelvelden bepalen het silhouet. De vensternissen zijn schematisch en fijn kozijnwerk is weggelaten.",
    realWorld: {bouwjaar: 1996, lengteM: 77.04, breedteM: 44.05, maaiveldNAP: datum,
      hoofddakNAP: 22.39, dakrandNAP: 19.49, hofkernNAP: 11.79, loopgangNAP: 18.91, installatieNAP: 23.98},
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136343.73,455314.95,136543.73,455514.95,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000023210",
    ],
  },
});

