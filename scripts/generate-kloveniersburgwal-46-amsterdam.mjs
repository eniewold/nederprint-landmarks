// Kloveniersburgwal 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178305",
  origin: [121715.78,487140.55],
  groundHeight: 44.207,
  groundSamplePoints: [[3.245,-1.595],[2.58,-2.815],[3.909,-0.374],[4.167,-2.097]],
  groundNapM: 1.217,
  parts: [
  {
    vertices: [
      [-0.78,3.439,-0.55],
      [3.39,1.492,-0.55],
      [0.886,-3.103,-0.55],
      [0.729,-3.037,-0.55],
      [0.701,-3.378,-0.55],
      [-3.341,-1.609,-0.55],
      [-2.349,0.346,-0.55],
      [1.767,-1.486,-0.55],
      [-3.123,-1.704,-0.55],
      [-0.78,3.439,12.415],
      [-2.349,0.346,10.263],
      [-2.349,0.346,14.089],
      [-2.186,0.274,10.341],
      [-2.186,0.274,14.079],
      [-3.341,-1.609,10.265],
      [3.39,1.492,12.202],
      [1.767,-1.486,13.841],
      [0.729,-3.037,12.838],
      [0.886,-3.103,12.831],
      [0.701,-3.378,12.653],
      [-3.123,-1.704,10.369],
      [-3.123,-1.704,12.868],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,8],
      [8,5,6],
      [0,7,6],
      [6,3,8],
      [3,6,7],
      [10,0,6],
      [10,11,9],
      [0,10,9],
      [11,10,12],
      [12,13,11],
      [10,6,5],
      [5,14,10],
      [0,9,15],
      [15,1,0],
      [1,15,7],
      [16,7,15],
      [18,3,2],
      [3,18,17],
      [3,17,19],
      [19,4,3],
      [14,5,8],
      [8,20,14],
      [20,8,4],
      [20,19,21],
      [19,20,4],
      [21,12,20],
      [12,21,13],
      [7,16,18],
      [18,2,7],
      [9,11,13],
      [16,15,9],
      [9,13,16],
      [10,14,20],
      [20,12,10],
      [21,19,17],
      [16,13,17],
      [17,18,16],
      [21,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.729,-3.39],[3.389,1.492]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,4.31,0.72],[5.39,8.13,0.58],[9.03,11.77,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.69,
    sill: true,
    ledge: 5.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-46-amsterdam",
  name: "Kloveniersburgwal 46",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02963/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
