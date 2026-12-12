// Zwanebloemlaan 208 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080933",
  origin: [128287.68,485170.42],
  groundHeight: 43.819,
  groundSamplePoints: [[4.851,5.532],[3.996,6.282],[5.706,4.782],[5.543,6.321]],
  groundNapM: 0.829,
  parts: [
  {
    vertices: [
      [-2.252,-6.03,-0.55],
      [-5.674,-3.027,-0.55],
      [2.251,6.014,-0.55],
      [5.671,3.014,-0.55],
      [1.813,5.513,-0.55],
      [2.732,-0.341,-0.55],
      [-0.497,2.878,-0.55],
      [2.732,-0.341,11.783],
      [2.732,-0.341,6.23],
      [-0.321,2.702,6.353],
      [-0.321,2.702,11.822],
      [-0.497,2.878,11.824],
      [-5.674,-3.027,11.772],
      [2.251,6.014,6.377],
      [1.813,5.513,6.375],
      [5.671,3.014,6.248],
      [-2.252,-6.03,11.733],
      [-0.497,2.878,11.963],
      [-0.321,2.702,12.12],
      [1.956,5.389,6.369],
      [1.956,5.389,12.005],
      [1.813,5.513,11.886],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,6],
      [5,4,3],
      [4,5,6],
      [9,10,7],
      [7,8,9],
      [12,6,1],
      [6,12,11],
      [14,2,4],
      [2,14,13],
      [2,13,15],
      [15,3,2],
      [16,1,0],
      [1,16,12],
      [8,7,16],
      [0,5,8],
      [8,16,0],
      [17,11,10],
      [10,18,17],
      [19,20,10],
      [10,9,19],
      [18,10,20],
      [14,21,19],
      [20,19,21],
      [14,4,6],
      [11,17,21],
      [11,14,6],
      [14,11,21],
      [3,15,8],
      [8,5,3],
      [16,7,12],
      [11,12,10],
      [10,12,7],
      [18,20,17],
      [21,17,20],
      [19,9,8],
      [13,14,19],
      [8,15,19],
      [13,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.67,3.017],[2.251,6.017]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.23,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-208-amsterdam",
  name: "Zwanebloemlaan 208",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00922/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
