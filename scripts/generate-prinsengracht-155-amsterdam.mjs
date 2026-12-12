// Prinsengracht 155 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176562",
  origin: [120930.46,487936.58],
  groundHeight: 43.886,
  groundSamplePoints: [[-8.14,4.723],[-7.47,5.867],[-8.81,3.58],[-9.046,5.254]],
  groundNapM: 0.896,
  parts: [
  {
    vertices: [
      [-7.705,2.808,-0.55],
      [-5.383,6.193,-0.55],
      [8.305,-1.734,-0.55],
      [5.649,-6.322,-0.55],
      [-8.316,1.766,-0.55],
      [-7.033,3.787,-0.55],
      [6.923,-4.121,-0.55],
      [6.923,-4.121,16.397],
      [8.305,-1.734,12.121],
      [5.649,-6.322,12.356],
      [-8.316,1.766,12.587],
      [-7.705,2.808,14.508],
      [-5.383,6.193,11.885],
      [-7.033,3.787,16.389],
    ],
    faces: [
      [6,1,2],
      [0,3,4],
      [3,0,5],
      [1,6,5],
      [3,5,6],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [9,4,3],
      [4,9,10],
      [10,0,4],
      [0,10,11],
      [1,12,2],
      [8,2,12],
      [11,5,0],
      [5,11,13],
      [12,1,5],
      [5,13,12],
      [9,11,10],
      [13,9,7],
      [9,13,11],
      [7,8,12],
      [12,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.635,6.327],[-8.316,1.754]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.78,0.58],[7.68,9.74,0.58],[10.64,12.7,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 13.34,
    sill: false,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-155-amsterdam",
  name: "Prinsengracht 155",
  description: "De gevel aan de waterzijde is circa 5,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
