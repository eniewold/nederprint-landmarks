// Marinierskade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181493",
  origin: [123333.08,487506.83],
  groundHeight: 44.209,
  groundSamplePoints: [[1.776,6.632],[-0.173,7.172],[3.725,6.092],[2.056,7.644]],
  groundNapM: 1.219,
  parts: [
  {
    vertices: [
      [-5.313,-4.251,-0.55],
      [-2.483,6.42,-0.55],
      [-2.386,6.394,-0.55],
      [-2.413,6.288,-0.55],
      [5.314,4.261,-0.55],
      [2.512,-6.304,-0.55],
      [-2.413,6.288,14.179],
      [-2.386,6.394,14.179],
      [5.314,4.261,14.184],
      [-2.483,6.42,14.179],
      [-5.313,-4.251,14.176],
      [2.512,-6.304,14.181],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,4],
      [8,4,6],
      [10,1,0],
      [1,10,9],
      [1,9,7],
      [7,2,1],
      [10,0,5],
      [5,11,10],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.314,4.251],[-2.483,6.411]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.51,0.65],[6.52,8.17,0.65],[9.18,10.84,0.65],[11.85,13.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.14,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "marinierskade-2-amsterdam",
  name: "Marinierskade 2",
  description: "De gevel aan de waterzijde is circa 8,09 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01759/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
