// Singel 116, het vrijstaande nutsgebouw aan de waterkant.
// De kaart gebruikt de GLB in meters. Losse miniatuur op 1:100.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { box, hull, rect, ring3, union, writeLandmark } = await import("./efteling-kit.mjs");

const slug = "singel-116-12180433-amsterdam";
const name = "Singel 116 · nutsgebouw";
const base = -1.15;
const x = 1.955, y = 1.922;
const angle = Math.atan2(-2.194, 3.236) * 180 / Math.PI;
// De lokale X-as volgt de BAG-gevel langs de deuren, richting water.
// De voet blijft onder het PDOK-waterpeil, ook bij een lagere kademuur.
const blocks = [
  box(-x, -y, base, x, y, 0.41),
  box(-x + 0.09, -y + 0.09, 0.26, x - 0.09, y - 0.09, 3.24),
];
for (const sx of [-1, 1]) {
  for (const sy of [-1, 1]) {
    const dx = sx * (x - 0.16), dy = sy * (y - 0.16);
    blocks.push(box(dx - 0.16, dy - 0.16, 0.27, dx + 0.16, dy + 0.16, 3.22));
  }
}

// Licht afgeschuinde onderkant van de doorlopende betonlijst en dakrand.
function cap(a, b, low, high, ledge) {
  return hull([
    ...ring3(rect(-a, -b, a, b), low),
    ...[high - 0.12, high].flatMap((z) =>
      ring3(rect(-a - ledge, -b - ledge, a + ledge, b + ledge), z)),
  ]);
}
blocks.push(cap(x - 0.10, y - 0.115, 2.92, 3.48, 0.29));
blocks.push(box(-0.74, -0.75, 3.39, 0.74, 0.75, 3.85));
blocks.push(cap(0.73, 0.72, 3.74, 4.01, 0.11));

// Drie aanplakvakken op straat- en noordzijde. De verbinding bovenaan
// loopt schuin terug in de muur, zodat de nis geen horizontaal plafond krijgt.
const cuts = [];
function niche(rot, face, center, width, lo, hi, depth) {
  cuts.push(hull([-0.22, depth].flatMap((d) =>
    [center - width / 2, center + width / 2].flatMap((s) => [
      [s, -face + d, lo], [s, -face + d, hi - 1.31 * d],
    ]))).rotate([0, 0, rot]));
}
for (const center of [-1.01, 0, 1.01]) {
  niche(180, y - 0.09, center, 0.88, 1.42, 2.77, 0.13);
  niche(-90, x - 0.09, center, 0.88, 1.48, 2.78, 0.13);
}
for (const center of [-1.05, -0.02]) {
  niche(0, y - 0.09, center, 0.91, 0.44, 2.54, 0.14);
}
niche(0, y - 0.09, -0.53, 1.97, 2.67, 2.94, 0.10);
niche(0, y - 0.09, 1.07, 0.90, 1.28, 2.81, 0.13);
// De waterzijde heeft een terugliggend metselwerkvlak tussen de penanten.
const body = union(blocks).subtract(union(cuts)).rotate([0, 0, angle]).simplify(0.0001);
if (body.status() !== "NoError" || body.decompose().length !== 1 || body.genus() !== 0) {
  throw new Error("Onverwachte openingen of losse onderdelen in het nutsgebouw");
}

await writeLandmark({
  slug, title: name, base, nodes: [["building:Nutsgebouw", body]],
  catalog: {
    name, origin: [121199.1965, 487700.52], xAxis: [1, 0],
    groundHeight: 43.732,
    groundSamplePoints: [[-1.031, -3.257], [2.642, 2.16]],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012180433"],
    description: "Vrijstaand nutsgebouw op de kade tegenover Singel 116. De oorsprong ligt in het midden van de BAG-contour, met de X-as naar het oosten. Penanten omsluiten de deurpartij en de aanplakvakken onder een uitkragende dakrand. De dakopbouw heeft een eigen dekplaat. Opschriften en fijn beslag zijn weggelaten.",
    realWorld: { groundNapM: 0.742, highestPointM: 4.01, lengthM: 3.91, widthM: 3.844 },
    sources: [
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=121196,487697,121202,487704&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01355/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01356/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01358/equirectangular/panorama_4000.jpg",
    ],
  },
});
