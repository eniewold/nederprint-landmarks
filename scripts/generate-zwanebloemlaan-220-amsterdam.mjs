// Zwanebloemlaan 220 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108460",
  origin: [128308.36,485152.25],
  groundHeight: 43.862,
  groundSamplePoints: [[4.848,5.534],[3.837,6.425],[5.857,4.642],[5.542,6.321]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [5.759,2.488,-0.55],
      [-1.923,-6.299,-0.55],
      [-5.981,-2.738,-0.55],
      [1.935,6.301,-0.55],
      [3.745,4.717,-0.55],
      [5.777,2.911,-0.55],
      [5.559,2.657,-0.55],
      [1.935,6.301,9.003],
      [-5.981,-2.738,8.883],
      [3.745,4.717,9.055],
      [-1.923,-6.299,9.0],
      [5.559,2.657,9.11],
      [5.777,2.911,9.114],
      [5.759,2.488,9.116],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [1,6,0],
      [1,4,6],
      [8,3,2],
      [3,8,7],
      [3,7,4],
      [9,4,7],
      [8,2,1],
      [1,10,8],
      [5,12,11],
      [11,6,5],
      [6,11,0],
      [13,0,11],
      [4,9,5],
      [12,5,9],
      [0,13,10],
      [10,1,0],
      [7,8,9],
      [12,9,11],
      [10,13,11],
      [11,9,10],
      [8,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.974,2.738],[1.934,6.305]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.65,0.65],[6.66,8.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-220-amsterdam",
  name: "Zwanebloemlaan 220",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00927/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
