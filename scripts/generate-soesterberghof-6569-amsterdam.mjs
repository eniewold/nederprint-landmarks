// Soesterberghof 65–69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081694",
  origin: [127275.47,478626.1],
  groundHeight: 41.776,
  groundSamplePoints: [[-0.215,-7.125],[-2.124,-7.023],[1.694,-7.226],[-0.271,-8.173]],
  groundNapM: -1.214,
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.962,-5.574,-0.55],
      [-3.29,6.962,-0.55],
      [0.231,6.774,-0.55],
      [0.122,4.779,-0.55],
      [4.231,4.557,-0.55],
      [3.676,-5.978,-0.55],
      [-3.404,4.834,-0.55],
      [0.209,6.375,-0.55],
      [-3.29,6.962,2.369],
      [-3.404,4.834,3.728],
      [-1.013,4.57,11.259],
      [-1.013,4.57,3.788],
      [-3.404,4.834,11.265],
      [0.231,6.774,2.327],
      [-3.962,-5.574,11.278],
      [3.676,-5.978,11.261],
      [4.231,4.557,11.247],
      [0.209,6.375,11.254],
      [0.209,6.375,2.582],
      [0.122,4.779,11.256],
    ],
    faces: [
      [7,1,2],
      [3,4,5],
      [3,0,6],
      [1,7,6],
      [0,3,5],
      [6,7,3],
      [8,1,6],
      [6,9,8],
      [9,12,11],
      [10,11,12],
      [1,8,13],
      [13,2,1],
      [15,0,5],
      [0,15,14],
      [4,16,5],
      [15,5,16],
      [9,6,0],
      [9,14,12],
      [14,9,0],
      [17,18,11],
      [11,10,17],
      [3,19,16],
      [16,4,3],
      [18,17,19],
      [3,7,18],
      [18,19,3],
      [2,13,7],
      [18,7,13],
      [15,16,19],
      [12,14,10],
      [19,17,10],
      [15,10,14],
      [15,19,10],
      [9,11,8],
      [13,8,18],
      [18,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.962,-5.574],[3.675,-5.979]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.4,0.65],[6.41,7.99,0.65],[9.0,10.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.22,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-6569-amsterdam",
  name: "Soesterberghof 65–69",
  description: "De gevel aan de waterzijde is circa 7,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00790/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
