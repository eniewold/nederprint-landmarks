// Prinsengracht 382 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173802",
  origin: [120594.7,486706.32],
  groundHeight: 43.859,
  groundSamplePoints: [[6.526,2.392],[6.537,4.093],[6.514,0.691],[7.575,2.385]],
  groundNapM: 0.869,
  parts: [
  {
    vertices: [
      [-7.006,-0.402,-0.55],
      [5.2,5.799,-0.55],
      [5.153,-1.003,-0.55],
      [-3.123,-5.284,-0.55],
      [-4.761,-2.171,-0.55],
      [-5.789,-2.712,-0.55],
      [5.175,2.295,-0.55],
      [-4.429,-2.802,-0.55],
      [5.2,5.799,12.528],
      [-7.006,-0.402,12.244],
      [-5.789,-2.712,15.121],
      [-4.761,-2.171,15.127],
      [-4.429,-2.802,15.913],
      [-3.123,-5.284,12.98],
      [5.153,-1.003,12.886],
      [5.175,2.295,15.925],
    ],
    faces: [
      [7,2,3],
      [2,7,4],
      [4,5,0],
      [4,1,6],
      [2,4,6],
      [1,4,0],
      [0,9,1],
      [8,1,9],
      [9,0,5],
      [5,10,9],
      [10,5,4],
      [4,11,10],
      [13,7,3],
      [7,13,12],
      [14,3,2],
      [3,14,13],
      [1,8,6],
      [15,6,8],
      [11,4,7],
      [7,12,11],
      [6,15,14],
      [14,2,6],
      [9,10,11],
      [15,8,11],
      [11,12,15],
      [9,11,8],
      [12,13,14],
      [14,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.152,-1.0],[5.199,5.803]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.83,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 13.47,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-382-amsterdam",
  name: "Prinsengracht 382",
  description: "De gevel aan de waterzijde is circa 6,8 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02377/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
