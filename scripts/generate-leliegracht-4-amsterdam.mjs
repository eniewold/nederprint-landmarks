// Leliegracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177016",
  origin: [120980.83,487579.16],
  groundHeight: 44.732,
  groundSamplePoints: [[-3.406,-5.978],[-4.334,-5.458],[-2.479,-6.498],[-3.92,-6.894]],
  groundNapM: 1.742,
  parts: [
  {
    vertices: [
      [0.901,5.869,-0.55],
      [4.595,3.757,-0.55],
      [-0.89,-5.833,-0.55],
      [-4.601,-3.752,-0.55],
      [3.127,1.192,-0.55],
      [-0.301,3.766,-0.55],
      [4.595,3.757,8.524],
      [0.901,5.869,8.662],
      [-0.301,3.766,8.5],
      [3.127,1.192,13.997],
      [3.127,1.192,8.326],
      [-0.301,3.766,13.997],
      [-4.601,-3.752,13.962],
      [-0.89,-5.833,13.964],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [8,11,9],
      [9,10,8],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [1,6,10],
      [10,4,1],
      [12,3,2],
      [2,13,12],
      [10,9,13],
      [2,4,10],
      [10,13,2],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.601,-3.76],[-0.891,-5.841]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.34,2.78,0.72],[4.29,5.93,0.58],[6.85,8.49,0.58],[9.4,11.03,0.58],[11.79,13.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.92,
    sill: true,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "leliegracht-4-amsterdam",
  name: "Leliegracht 4",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01640/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
