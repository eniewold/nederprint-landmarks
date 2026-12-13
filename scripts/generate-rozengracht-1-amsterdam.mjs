// Rozengracht 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173982",
  origin: [120634.74,487433.32],
  groundHeight: 44.387,
  groundSamplePoints: [[-1.961,4.91],[-1.099,5.253],[-2.823,4.568],[-2.349,5.886]],
  groundNapM: 1.397,
  parts: [
  {
    vertices: [
      [3.194,-2.957,-0.55],
      [-0.25,-4.339,-0.55],
      [-3.185,2.98,-0.55],
      [0.263,4.349,-0.55],
      [-0.25,-4.339,11.862],
      [3.194,-2.957,11.926],
      [0.263,4.349,12.027],
      [-3.185,2.98,11.963],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.261,4.341],[-3.186,2.971]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.9,0.58],[8.8,11.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.93,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-1-amsterdam",
  name: "Rozengracht 1 (Amsterdam)",
  description: "Rozengracht 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01453/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
