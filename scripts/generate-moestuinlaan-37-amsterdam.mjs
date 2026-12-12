// Moestuinlaan 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110745",
  origin: [121963.78,491481.88],
  groundHeight: 44.397,
  groundSamplePoints: [[-8.619,2.399],[-8.958,1.173],[-8.279,3.625],[-7.607,2.119]],
  groundNapM: 1.407,
  parts: [
  {
    vertices: [
      [-6.984,-0.679,-0.55],
      [-5.626,4.225,-0.55],
      [6.977,0.713,-0.55],
      [5.619,-4.191,-0.55],
      [-5.626,4.225,9.24],
      [-6.984,-0.679,9.067],
      [6.977,0.713,9.298],
      [5.619,-4.191,9.125],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.627,4.21],[-6.985,-0.693]],
    margin: 0.24,
    bays: 2,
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
  slug: "moestuinlaan-37-amsterdam",
  name: "Moestuinlaan 37",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02078/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
