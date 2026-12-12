// Leidsebosje 7 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571269",
  origin: [120556.36,486153.31],
  groundHeight: 43.501,
  groundSamplePoints: [[1.601,1.672],[2.156,1.135],[1.045,2.209],[2.331,2.427]],
  groundNapM: 0.511,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120551,486148,120562,486159&WIDTH=22&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.01,0.01,0.21],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":5,"roofZones":[[2.74,5.9]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [0.415,-1.758,2.742],
      [1.773,-0.372,2.742],
      [-1.76,0.374,2.742],
      [-1.76,0.374,-0.55],
      [1.773,-0.372,-0.55],
      [0.415,-1.758,-0.55],
      [-0.448,1.775,2.742],
      [-0.448,1.775,-0.55],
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
    line: [[1.773,-0.372],[-0.448,1.775]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsebosje-7-amsterdam",
  name: "Leidsebosje 7",
  description: "De gevel aan de waterzijde is circa 3,09 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000136/equirectangular/panorama_4000.jpg"],
});
