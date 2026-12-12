// Louvrelaan 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144767",
  origin: [117100.08,486855.87],
  groundHeight: 42.321,
  groundSamplePoints: [[-0.08,6.277],[-1.516,6.26],[1.356,6.293],[-0.093,7.327]],
  groundNapM: -0.669,
  parts: [
  {
    vertices: [
      [2.807,4.945,-0.55],
      [2.919,-4.921,-0.55],
      [-2.803,-4.988,-0.55],
      [-2.936,4.879,-0.55],
      [-2.825,-3.361,-0.55],
      [-2.917,3.411,-0.55],
      [2.822,3.634,-0.55],
      [2.904,-3.533,-0.55],
      [2.904,-3.533,11.036],
      [2.904,-3.533,8.433],
      [2.822,3.634,8.493],
      [2.822,3.634,11.06],
      [2.919,-4.921,8.429],
      [-2.936,4.879,8.531],
      [-2.917,3.411,8.385],
      [-2.917,3.411,11.08],
      [-2.803,-4.988,8.388],
      [2.807,4.945,8.624],
      [-2.825,-3.361,11.058],
      [-2.825,-3.361,8.392],
    ],
    faces: [
      [6,5,3],
      [3,0,6],
      [2,7,1],
      [7,2,4],
      [5,6,4],
      [7,4,6],
      [10,11,8],
      [7,6,9],
      [10,8,9],
      [10,9,6],
      [7,9,12],
      [12,1,7],
      [14,3,5],
      [3,14,13],
      [14,15,10],
      [11,10,15],
      [16,2,1],
      [1,12,16],
      [3,13,0],
      [17,0,13],
      [18,19,9],
      [9,8,18],
      [16,4,2],
      [4,16,19],
      [14,5,4],
      [14,18,15],
      [19,14,4],
      [18,14,19],
      [0,17,10],
      [10,6,0],
      [12,9,16],
      [19,16,9],
      [8,11,18],
      [15,18,11],
      [13,14,10],
      [10,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.807,4.96],[-2.937,4.894]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.32,0.65],[6.33,7.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.49,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-66-amsterdam",
  name: "Louvrelaan 66",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00801/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
