// Zeedijk 123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177941",
  origin: [121844.68,487397.62],
  groundHeight: 44.931,
  groundSamplePoints: [[-5.276,1.899],[-5.293,3.08],[-5.258,0.719],[-6.326,1.884]],
  groundNapM: 1.941,
  parts: [
  {
    vertices: [
      [-3.891,-0.437,-0.55],
      [-3.961,4.285,-0.55],
      [4.615,-0.132,-0.55],
      [3.253,-4.005,-0.55],
      [2.029,1.2,-0.55],
      [0.856,-2.807,-0.55],
      [0.856,-2.807,3.749],
      [3.253,-4.005,3.632],
      [0.856,-2.807,9.732],
      [1.635,-2.331,3.716],
      [1.635,-2.331,9.724],
      [0.975,-2.034,3.748],
      [0.975,-2.034,9.731],
      [-3.961,4.285,9.785],
      [-3.891,-0.437,9.782],
      [2.029,1.2,9.721],
      [2.029,1.2,3.717],
      [4.615,-0.132,3.59],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [7,5,3],
      [5,7,6],
      [10,6,9],
      [6,10,8],
      [11,12,10],
      [10,9,11],
      [14,1,0],
      [1,14,13],
      [1,13,16],
      [16,4,1],
      [15,16,13],
      [16,15,11],
      [12,11,15],
      [2,17,3],
      [7,3,17],
      [6,0,5],
      [6,8,14],
      [0,6,14],
      [4,16,17],
      [17,2,4],
      [15,13,14],
      [8,10,12],
      [12,15,14],
      [14,8,12],
      [9,6,7],
      [16,11,9],
      [7,17,9],
      [16,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.961,4.28],[-3.891,-0.441]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.75,3.25,0.511],[4.2,6.14,0.511],[7.03,8.97,0.511]],
    depth: 0.41,
    arch: 0,
    crown: 9.74,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-123-amsterdam",
  name: "Zeedijk 123 (Amsterdam)",
  description: "Zeedijk 123 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02870/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
