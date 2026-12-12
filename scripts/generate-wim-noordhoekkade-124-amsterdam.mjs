// Wim Noordhoekkade 124 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241939",
  origin: [129424.52,484689.6],
  groundHeight: 45.287,
  groundSamplePoints: [[4.21,4.021],[3.604,5.054],[4.816,2.989],[5.115,4.553]],
  groundNapM: 2.297,
  parts: [
  {
    vertices: [
      [-1.165,-4.91,-0.55],
      [-4.809,-1.715,-0.55],
      [-3.856,-0.629,-0.55],
      [-3.631,-0.826,-0.55],
      [1.835,5.405,-0.55],
      [4.258,1.274,-0.55],
      [-2.803,0.117,-0.55],
      [-1.419,-4.688,-0.55],
      [-0.819,-3.573,12.901],
      [-0.819,-3.573,9.704],
      [-1.419,-4.688,9.655],
      [-1.419,-4.688,12.92],
      [-4.809,-1.715,9.624],
      [1.835,5.405,12.755],
      [-2.803,0.117,9.737],
      [-2.803,0.117,12.857],
      [4.258,1.274,12.802],
      [-1.165,-4.91,12.922],
      [-3.631,-0.826,9.686],
      [-3.856,-0.629,9.683],
    ],
    faces: [
      [6,4,5],
      [5,0,7],
      [3,1,2],
      [7,6,5],
      [1,3,7],
      [6,7,3],
      [11,9,10],
      [9,11,8],
      [12,1,7],
      [7,10,12],
      [14,4,6],
      [14,15,13],
      [4,14,13],
      [4,13,5],
      [16,5,13],
      [5,16,0],
      [17,0,16],
      [2,19,3],
      [18,3,19],
      [12,2,1],
      [2,12,19],
      [10,7,0],
      [10,17,11],
      [17,10,0],
      [15,14,9],
      [9,8,15],
      [18,6,3],
      [6,18,14],
      [16,13,15],
      [11,17,8],
      [16,15,8],
      [16,8,17],
      [10,9,12],
      [19,12,18],
      [14,18,9],
      [18,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.257,1.273],[1.834,5.403]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.15,0.65],[7.16,9.12,0.65],[10.13,12.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.73,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-124-amsterdam",
  name: "Wim Noordhoekkade 124",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01832/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
