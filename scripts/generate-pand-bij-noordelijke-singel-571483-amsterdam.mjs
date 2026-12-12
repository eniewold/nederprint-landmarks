// Pand bij Noordelijke Singel (571483) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571483",
  origin: [121897.62,491321.11],
  groundHeight: 43.398,
  groundSamplePoints: [[-2.315,0.642],[-2.114,1.365],[-2.516,-0.081],[-3.327,0.923]],
  groundNapM: 0.408,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121893,491316,121903,491326&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.0,0.01,0.01],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":7,"roofZones":[[2.41,6.3]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [1.41,1.164,2.4127],
      [-0.613,1.726,2.4127],
      [0.607,-1.726,2.4127],
      [0.607,-1.726,-0.55],
      [-0.613,1.726,-0.55],
      [1.41,1.164,-0.55],
      [-1.416,-1.165,2.4127],
      [-1.416,-1.165,-0.55],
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
    line: [[-0.613,1.726],[-1.416,-1.165]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-571483-amsterdam",
  name: "Pand bij Noordelijke Singel (571483)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000309/equirectangular/panorama_4000.jpg"],
});
