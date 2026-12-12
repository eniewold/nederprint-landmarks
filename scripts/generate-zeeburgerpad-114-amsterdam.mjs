// Zeeburgerpad 114 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065438",
  origin: [125130.21,486674.06],
  groundHeight: 43.011,
  groundSamplePoints: [[-48.463,6.279],[48.386,7.216]],
  groundNapM: 0.021,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=125080,486657,125181,486692&WIDTH=202&HEIGHT=70&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De bedrijfsloods beslaat de eerste 22,07 m van het perceel, met een helling van enkele centimeters over de diepte. De rest van de oude BAG-contour is een open bedrijfsterrein op de luchtfoto. Hoogtepieken van materieel en de achterliggende loods blijven buiten het volume.",
  heightCheck: {"delta":[0.02,0.03,0.12],"coverage":0.23,"kind":"AHN6 DSM 0.5 m","count":2197,"roofZones":[]},
  parts: [
  {
    vertices: [
      [24.9301,13.7416,8.925],
      [25.1948,-13.2563,8.9709],
      [47.1487,-13.0408,8.9709],
      [47.1487,-13.0408,-0.55],
      [25.1948,-13.2563,-0.55],
      [24.9301,13.7416,-0.55],
      [46.999,13.958,8.925],
      [46.999,13.958,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[46.999,13.958],[24.95,13.742]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-114-amsterdam",
  name: "Zeeburgerpad 114",
  description: "De gevel aan de waterzijde is circa 22,05 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000299/equirectangular/panorama_4000.jpg"],
});
