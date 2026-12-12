// Amstel 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180165",
  origin: [121503.21,486668.26],
  groundHeight: 43.809,
  groundSamplePoints: [[-0.176,5.858],[-1.358,5.848],[1.007,5.869],[-0.185,6.908]],
  groundNapM: 0.819,
  parts: [
  {
    vertices: [
      [2.566,-4.446,-0.55],
      [-2.245,-4.492,-0.55],
      [-2.528,4.493,-0.55],
      [2.201,4.533,-0.55],
      [-0.013,4.514,-0.55],
      [2.366,0.486,-0.55],
      [0.322,-4.467,-0.55],
      [2.201,4.533,9.789],
      [-0.013,4.514,12.659],
      [-0.013,4.514,13.148],
      [0.113,1.133,12.684],
      [0.113,1.133,13.19],
      [-2.528,4.493,8.929],
      [-2.245,-4.492,8.92],
      [2.366,0.486,11.13],
      [2.366,0.486,9.819],
      [0.74,0.953,12.252],
      [0.322,-4.467,12.727],
      [2.566,-4.446,11.157],
    ],
    faces: [
      [5,2,4],
      [4,3,5],
      [5,0,6],
      [2,5,1],
      [1,5,6],
      [8,9,7],
      [3,4,7],
      [8,7,4],
      [9,8,10],
      [10,11,9],
      [13,2,1],
      [2,13,12],
      [15,16,14],
      [11,10,16],
      [3,7,5],
      [15,5,7],
      [2,12,4],
      [8,4,12],
      [13,1,6],
      [6,17,13],
      [18,6,0],
      [6,18,17],
      [15,14,18],
      [0,5,15],
      [15,18,0],
      [9,11,16],
      [15,7,16],
      [9,16,7],
      [10,8,12],
      [10,13,17],
      [13,10,12],
      [10,17,16],
      [14,16,17],
      [18,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.201,4.529],[-2.529,4.488]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.34,3.54,0.72],[4.53,6.52,0.58],[7.42,9.41,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.33,
    sill: true,
    ledge: 4.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-36-amsterdam",
  name: "Amstel 36",
  description: "De gevel aan de waterzijde is circa 4,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01190/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
