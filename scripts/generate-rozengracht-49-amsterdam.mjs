// Rozengracht 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174001",
  origin: [120561.74,487401.84],
  groundHeight: 43.35,
  groundSamplePoints: [[3.862,1.199],[5.033,-1.72],[2.692,4.119],[4.837,1.59]],
  groundNapM: 0.36,
  parts: [
  {
    vertices: [
      [2.31,-6.21,-0.55],
      [1.751,-4.818,-0.55],
      [-0.751,-5.818,-0.55],
      [-4.76,4.175,-0.55],
      [0.506,5.943,-0.55],
      [4.955,-5.152,-0.55],
      [1.751,-4.818,14.012],
      [2.31,-6.21,14.019],
      [4.955,-5.152,14.005],
      [-0.751,-5.818,14.025],
      [0.506,5.943,13.943],
      [-4.76,4.175,13.969],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [0,8,7],
      [6,2,1],
      [2,6,9],
      [4,10,5],
      [8,5,10],
      [11,3,2],
      [2,9,11],
      [3,11,10],
      [10,4,3],
      [7,8,6],
      [11,9,6],
      [10,6,8],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.268,6.536],[-4.832,4.355]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.3,0.597],[4.49,6.74,0.597],[7.75,10.01,0.597],[11.02,13.28,0.597]],
    depth: 0.41,
    arch: 0,
    crown: 13.92,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-49-amsterdam",
  name: "Rozengracht 49 (Amsterdam)",
  description: "Rozengracht 49 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01436/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
