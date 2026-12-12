// Seranggracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062352",
  origin: [124048.25,487880.95],
  groundHeight: 43.427,
  groundSamplePoints: [[6.675,-1.945],[6.355,-3.039],[6.994,-0.851],[7.683,-2.239]],
  groundNapM: 0.437,
  parts: [
  {
    vertices: [
      [-4.74,3.764,-0.55],
      [6.018,0.623,-0.55],
      [4.741,-3.754,-0.55],
      [-6.017,-0.613,-0.55],
      [-2.257,3.039,-0.55],
      [-2.992,-1.497,-0.55],
      [6.018,0.623,17.272],
      [-2.257,3.039,14.363],
      [-2.257,3.039,17.307],
      [-2.992,-1.497,14.362],
      [-2.992,-1.497,17.323],
      [-6.017,-0.613,14.491],
      [4.741,-3.754,17.291],
      [-4.74,3.764,14.469],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [8,7,9],
      [9,10,8],
      [9,3,5],
      [3,9,11],
      [1,6,2],
      [12,2,6],
      [13,0,3],
      [3,11,13],
      [9,5,2],
      [9,12,10],
      [12,9,2],
      [0,13,7],
      [7,4,0],
      [6,8,10],
      [10,12,6],
      [11,9,7],
      [7,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.74,-3.755],[6.018,0.622]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.64,0.65],[6.65,8.38,0.65],[9.39,11.12,0.65],[12.13,13.86,0.65],[14.87,16.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.24,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-10-amsterdam",
  name: "Seranggracht 10",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02812/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
