// Pand bij Noordelijke Singel (252758) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252758",
  origin: [121973.74,491599.73],
  groundHeight: 43.4792,
  groundSamplePoints: [[-1.9696,-3.3156],[-1.1044,-3.5554],[-0.2391,-3.7951]],
  groundNapM: 0.4892,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121968,491595,121979,491605&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Groendak van de berging aan de woonbootkade op circa NAP 2,85 m. Het peil volgt drie PDOK-terreinmetingen aan de lagere zijde van de kade bij NAP 0,49 m. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.03,0.06,0.08],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":12,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [2.023,1.007,2.36],
      [-0.1282,1.603,2.36],
      [1.2668,-1.7217,2.36],
      [1.2668,-1.7217,-0.55],
      [-0.1282,1.603,-0.55],
      [2.023,1.007,-0.55],
      [-1.7595,0.803,2.36],
      [-1.7595,0.803,-0.55],
      [-2.1938,-0.7626,2.36],
      [-2.1938,-0.7626,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,9,6],
      [6,9,8],
      [9,3,8],
      [8,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.023,1.007],[-0.128,1.603]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-252758-amsterdam",
  name: "Pand bij Noordelijke Singel (252758)",
  description: "De gevel aan de waterzijde is circa 2,23 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02052/equirectangular/panorama_4000.jpg"],
});
