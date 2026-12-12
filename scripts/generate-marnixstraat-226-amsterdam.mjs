// Marnixstraat 226 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170725",
  origin: [120196.27,487141.04],
  groundHeight: 44.273,
  groundSamplePoints: [[8.156,3.536],[8.646,2.405],[7.666,4.667],[9.119,3.953]],
  groundNapM: 1.283,
  parts: [
  {
    vertices: [
      [-5.931,-5.264,-0.55],
      [-7.889,-0.738,-0.55],
      [5.939,5.247,-0.55],
      [7.898,0.725,-0.55],
      [-7.889,-0.738,13.383],
      [-5.931,-5.264,13.369],
      [7.898,0.725,13.639],
      [5.939,5.247,13.653],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.897,0.737],[5.937,5.261]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.58,0.65],[7.59,9.77,0.65],[10.78,12.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.6,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-226-amsterdam",
  name: "Marnixstraat 226",
  description: "De gevel aan de waterzijde is circa 4,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00133/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
