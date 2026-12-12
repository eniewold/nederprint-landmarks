// Schiemanstraat 8–10 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570919",
  origin: [120729.44,488813.93],
  groundHeight: 44.355,
  groundSamplePoints: [[-7.923,3.56],[-8.277,2.686],[-7.568,4.433],[-8.896,3.954]],
  groundNapM: 1.365,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120719,488805,120740,488822&WIDTH=42&HEIGHT=34&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.08,0.35,0.69],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":169,"roofZones":[[13.54,62.3]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.963,4.8,13.5434],
      [-7.38,1.305,13.5434],
      [-3.691,-0.562,13.5434],
      [-3.691,-0.562,-0.55],
      [-7.38,1.305,-0.55],
      [-5.963,4.8,-0.55],
      [-3.804,-0.744,13.5434],
      [-3.804,-0.744,-0.55],
      [3.145,-4.109,13.5434],
      [7.095,-0.451,13.5434],
      [7.095,-0.451,-0.55],
      [3.145,-4.109,-0.55],
      [5.23,-4.981,13.5434],
      [5.23,-4.981,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,11,2],
      [2,11,8],
      [11,13,8],
      [8,13,12],
      [13,10,12],
      [12,10,9],
      [10,5,9],
      [9,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
      [10,3,5],
      [3,10,11],
      [11,10,13],
      [0,2,9],
      [8,9,2],
      [12,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.963,4.8],[-7.38,1.305]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.54,0.65],[7.55,9.7,0.65],[10.71,12.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.5,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "schiemanstraat-810-amsterdam",
  name: "Schiemanstraat 8–10",
  description: "De gevel aan de waterzijde is circa 3,77 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003836/equirectangular/panorama_4000.jpg"],
});
