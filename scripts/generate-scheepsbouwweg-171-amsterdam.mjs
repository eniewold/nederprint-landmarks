// Scheepsbouwweg 171 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249191",
  origin: [121829.34,491183.14],
  groundHeight: 44.249,
  groundSamplePoints: [[7.641,-2.123],[7.263,-3.485],[8.02,-0.761],[6.63,-1.842]],
  groundNapM: 1.259,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121820,491175,121839,491191&WIDTH=38&HEIGHT=32&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De voorrand op 6,97 m ligt voor een terugliggende bovenste bouwlaag, met het hoofddak op 9.49 m volgens de AHN6-dwarsdoorsneden.",
  heightCheck: {"delta":[0.06,0.16,0.57],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":174,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [5.4888,1.4107,9.49],
      [-6.0805,-1.2452,9.49],
      [3.9746,-4.039,9.49],
      [3.9746,-4.039,-0.55],
      [-6.0805,-1.2452,-0.55],
      [5.4888,1.4107,-0.55],
      [6.0859,1.2436,6.97],
      [5.4888,1.4107,6.97],
      [3.9746,-4.039,6.97],
      [6.0859,1.2436,-0.55],
      [-4.5501,4.2216,9.49],
      [-4.5501,4.2216,-0.55],
      [4.572,-4.205,6.97],
      [4.572,-4.205,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [3,5,9],
      [10,1,0],
      [5,4,11],
      [12,6,8],
      [3,9,13],
      [8,7,2],
      [2,7,0],
      [4,3,1],
      [1,3,8],
      [1,8,2],
      [9,5,6],
      [6,5,7],
      [5,11,7],
      [7,11,0],
      [0,11,10],
      [11,4,10],
      [10,4,1],
      [3,13,8],
      [8,13,12],
      [13,9,12],
      [12,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.572,-4.205],[6.086,1.244]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.47,0.72],[4.66,6.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.93,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-171-amsterdam",
  name: "Scheepsbouwweg 171",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01424/equirectangular/panorama_4000.jpg"],
});
