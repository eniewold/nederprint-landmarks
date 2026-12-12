// Moestuinlaan 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108663",
  origin: [121988.43,491569.01],
  groundHeight: 44.444,
  groundSamplePoints: [[-8.624,2.385],[-8.282,3.614],[-8.966,1.155],[-7.612,2.103]],
  groundNapM: 1.454,
  parts: [
  {
    vertices: [
      [5.637,-4.189,-0.55],
      [-6.995,-0.702,-0.55],
      [-5.627,4.216,-0.55],
      [7.003,0.725,-0.55],
      [5.637,-4.189,9.072],
      [7.003,0.725,9.139],
      [-5.627,4.216,9.157],
      [-6.995,-0.702,9.09],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.628,4.201],[-6.995,-0.717]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.71,0.65],[6.72,8.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.06,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-57-amsterdam",
  name: "Moestuinlaan 57",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02060/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
