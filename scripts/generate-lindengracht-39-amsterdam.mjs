// Lindengracht 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177634",
  origin: [120918.22,488170.85],
  groundHeight: 43.326,
  groundSamplePoints: [[-1.416,5.783],[-0.145,6.088],[-2.687,5.477],[-1.661,6.804]],
  groundNapM: 0.336,
  parts: [
  {
    vertices: [
      [3.643,-3.834,-0.55],
      [-1.434,-5.086,-0.55],
      [-3.644,3.871,-0.55],
      [1.441,5.093,-0.55],
      [-1.434,-5.086,15.305],
      [3.643,-3.834,15.324],
      [1.441,5.093,15.482],
      [-3.644,3.871,15.464],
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
    line: [[1.442,5.081],[-3.643,3.859]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.2,0.568],[4.04,5.96,0.568],[7.04,8.96,0.568],[9.93,11.85,0.568],[12.76,14.68,0.568]],
    depth: 0.41,
    arch: 0,
    crown: 15.42,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[-1.434,-5.098],[3.644,-3.846]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.89,0.568],[4.08,5.96,0.568],[6.97,8.85,0.568],[9.86,11.75,0.568],[12.76,14.64,0.568]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-39-amsterdam",
  name: "Lindengracht 39 (Amsterdam)",
  description: "Lindengracht 39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01567/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
