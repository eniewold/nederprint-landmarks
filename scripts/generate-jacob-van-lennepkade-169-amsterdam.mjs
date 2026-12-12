// Jacob van Lennepkade 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157375",
  origin: [119392.44,486244.12],
  groundHeight: 44.06,
  groundSamplePoints: [[-2.804,7.284],[-3.889,6.867],[-1.718,7.702],[-3.181,8.264]],
  groundNapM: 1.07,
  parts: [
  {
    vertices: [
      [-4.49,5.178,-0.55],
      [-0.149,6.848,-0.55],
      [4.489,-5.211,-0.55],
      [0.148,-6.881,-0.55],
      [-0.149,6.848,15.333],
      [-4.49,5.178,15.295],
      [4.489,-5.211,14.888],
      [0.148,-6.881,14.849],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.148,6.86],[-4.489,5.189]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.95,0.65],[6.96,8.84,0.65],[9.85,11.73,0.65],[12.74,14.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.25,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-169-amsterdam",
  name: "Jacob van Lennepkade 169",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
