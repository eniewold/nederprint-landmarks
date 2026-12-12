// Jacob van Lennepkade 368–370 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078361",
  origin: [119117.54,486203.82],
  groundHeight: 43.996,
  groundSamplePoints: [[2.265,-7.001],[-0.069,-7.896],[4.599,-6.106],[2.641,-7.981]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [6.451,-3.96,-0.55],
      [-2.886,-7.541,-0.55],
      [-5.437,-0.84,-0.55],
      [-3.57,-0.122,-0.55],
      [-5.527,5.019,-0.55],
      [1.941,7.889,-0.55],
      [6.451,-3.96,15.277],
      [1.941,7.889,14.97],
      [-5.527,5.019,14.961],
      [-3.57,-0.122,15.094],
      [-5.437,-0.84,15.092],
      [-2.886,-7.541,15.265],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [5,7,0],
      [6,0,7],
      [4,8,5],
      [7,5,8],
      [8,4,3],
      [3,9,8],
      [2,10,3],
      [9,3,10],
      [10,2,1],
      [1,11,10],
      [11,1,0],
      [0,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.887,-7.531],[6.45,-3.95]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.94,0.65],[6.95,8.82,0.65],[9.83,11.7,0.65],[12.71,14.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.22,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-368370-amsterdam",
  name: "Jacob van Lennepkade 368–370",
  description: "De gevel aan de waterzijde is circa 10,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00423/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
