// Pand bij Albardagracht (093026) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093026",
  origin: [115572.81,488165.92],
  groundHeight: 41.971,
  groundSamplePoints: [[-0.048,2.725],[0.51,2.735],[-0.605,2.715],[-0.067,3.775]],
  groundNapM: -1.019,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=115568,488161,115577,488171&WIDTH=18&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.19,0.22,0.24],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":6,"roofZones":[[2.9,6.2]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.089,-1.404,2.8969],
      [1.141,-1.364,2.8969],
      [1.091,1.395,2.8969],
      [1.091,1.395,-0.55],
      [1.141,-1.364,-0.55],
      [-1.089,-1.404,-0.55],
      [-1.138,1.355,2.8969],
      [-1.138,1.355,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.091,1.395],[-1.138,1.355]],
    margin: 0.18,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-albardagracht-093026-amsterdam",
  name: "Pand bij Albardagracht (093026)",
  description: "De gevel aan de waterzijde is circa 2,23 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-02_10-16-10_00024/equirectangular/panorama_4000.jpg"],
});
