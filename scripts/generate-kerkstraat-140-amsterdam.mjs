// Kerkstraat 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177103",
  origin: [121020.29,486291.71],
  groundHeight: 44.448,
  groundSamplePoints: [[5.289,5.211],[4.515,5.997],[6.063,4.425],[6.037,5.948]],
  groundNapM: 1.458,
  parts: [
  {
    vertices: [
      [2.779,5.829,-0.55],
      [5.875,2.687,-0.55],
      [-2.776,-5.839,-0.55],
      [-5.872,-2.696,-0.55],
      [-4.469,-4.12,-0.55],
      [4.287,4.298,-0.55],
      [4.287,4.298,12.981],
      [2.779,5.829,11.097],
      [5.875,2.687,10.937],
      [-5.872,-2.696,11.159],
      [-4.469,-4.12,12.912],
      [-2.776,-5.839,10.732],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [3,9,7],
      [7,0,3],
      [9,3,4],
      [4,10,9],
      [11,2,1],
      [1,8,11],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.876,2.692],[2.779,5.835]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.19,0.72],[5.27,7.62,0.58],[8.52,10.87,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.51,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-140-amsterdam",
  name: "Kerkstraat 140 (Amsterdam)",
  description: "Kerkstraat 140 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00233/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
