// Pand bij Binnenamstel (091429) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091429",
  origin: [121545.52,486691.16],
  groundHeight: 43.544,
  groundSamplePoints: [[3.053,0.054],[3.066,-0.526],[3.039,0.634],[4.102,0.078]],
  groundNapM: 0.554,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121540,486686,121551,486696&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.01,0.01,0.01],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":8,"roofZones":[[2.8,7.9]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [1.73,-1.137,2.7995],
      [1.676,1.182,2.7995],
      [-1.67,-1.185,2.7995],
      [-1.67,-1.185,-0.55],
      [1.676,1.182,-0.55],
      [1.73,-1.137,-0.55],
      [-1.724,1.135,2.7995],
      [-1.724,1.135,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.676,1.182],[-1.724,1.135]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-binnenamstel-091429-amsterdam",
  name: "Pand bij Binnenamstel (091429)",
  description: "De gevel aan de waterzijde is circa 3,4 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01179/equirectangular/panorama_4000.jpg"],
});
