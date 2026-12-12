// Eva Besnyöstraat 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079429",
  origin: [128772.69,485056.71],
  groundHeight: 44.759,
  groundSamplePoints: [[4.265,4.854],[5.222,4.013],[3.307,5.696],[4.958,5.643]],
  groundNapM: 1.769,
  parts: [
  {
    vertices: [
      [1.458,5.52,-0.55],
      [5.289,2.153,-0.55],
      [-1.458,-5.527,-0.55],
      [-5.291,-2.161,-0.55],
      [0.828,-2.924,-0.55],
      [-2.812,0.66,-0.55],
      [5.289,2.153,9.08],
      [1.458,5.52,9.05],
      [-2.812,0.66,6.236],
      [-2.812,0.66,8.946],
      [0.828,-2.924,6.085],
      [0.828,-2.924,8.971],
      [-5.291,-2.161,6.332],
      [-1.458,-5.527,6.173],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.289,2.157],[1.458,5.523]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.01,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-8-amsterdam",
  name: "Eva Besnyöstraat 8",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
