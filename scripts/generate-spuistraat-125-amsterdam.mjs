// Spuistraat 125 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175745",
  origin: [121177.23,487509.17],
  groundHeight: 43.911,
  groundSamplePoints: [[-4.362,1.461],[-3.822,2.316],[-4.902,0.605],[-5.25,2.021]],
  groundNapM: 0.921,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [4.2622,0.97,12.4111],
      [-2.1847,2.4617,12.4618],
      [-4.347,-0.9617,12.5721],
      [-4.347,-0.9617,-0.55],
      [-2.1847,2.4617,-0.55],
      [4.2622,0.97,-0.55],
      [2.0901,-2.4484,12.5214],
      [2.0901,-2.4484,-0.55],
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
    line: [[-2.14,2.45],[-4.301,-0.971]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.45,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-125-amsterdam",
  name: "Spuistraat 125 (Amsterdam)",
  description: "Spuistraat 125 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00289/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2"],
});
