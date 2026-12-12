// Moestuinlaan 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082303",
  origin: [121983.52,491563.57],
  groundHeight: 44.45,
  groundSamplePoints: [[-5.469,1.512],[-6.005,-0.414],[-4.933,3.439],[-4.457,1.231]],
  groundNapM: 1.46,
  parts: [
  {
    vertices: [
      [-2.085,4.738,-0.55],
      [4.217,2.998,-0.55],
      [2.094,-4.714,-0.55],
      [-4.228,-2.969,-0.55],
      [-0.582,4.323,-0.55],
      [-2.254,-3.514,-0.55],
      [4.217,2.998,9.004],
      [-0.582,4.323,6.162],
      [-0.582,4.323,9.161],
      [-2.254,-3.514,6.499],
      [-2.254,-3.514,9.228],
      [-4.228,-2.969,5.731],
      [2.094,-4.714,9.085],
      [-2.085,4.738,5.577],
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
      [11,3,5],
      [5,9,11],
      [1,6,2],
      [12,2,6],
      [13,0,3],
      [3,11,13],
      [9,5,2],
      [9,12,10],
      [12,9,2],
      [0,13,4],
      [7,4,13],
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
    line: [[-2.085,4.723],[-4.228,-2.984]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.61,0.72],[3.8,5.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.77,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-55-amsterdam",
  name: "Moestuinlaan 55",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02061/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
