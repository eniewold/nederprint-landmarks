// Bilderdijkkade 654–672 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108706",
  origin: [119836.53,486569.75],
  groundHeight: 43.756,
  groundSamplePoints: [[6.801,2.811],[8.362,-0.956],[5.239,6.579],[7.771,3.214]],
  groundNapM: 0.766,
  parts: [
  {
    vertices: [
      [8.677,-5.229,-0.55],
      [-2.438,-9.816,-0.55],
      [-8.664,5.269,-0.55],
      [2.43,9.842,-0.55],
      [-3.833,-6.438,-0.55],
      [-0.591,-9.054,-0.55],
      [2.43,9.842,15.87],
      [-8.664,5.269,15.887],
      [-1.009,-5.625,15.887],
      [-1.009,-5.625,13.167],
      [-0.591,-9.054,13.187],
      [-0.591,-9.054,15.889],
      [8.677,-5.229,15.875],
      [-2.438,-9.816,13.191],
      [-1.57,-5.362,15.887],
      [-1.57,-5.362,13.165],
      [-3.833,-6.438,13.17],
      [-3.833,-6.438,15.891],
    ],
    faces: [
      [3,4,2],
      [4,3,0],
      [4,5,1],
      [5,4,0],
      [2,7,6],
      [6,3,2],
      [8,9,10],
      [10,11,8],
      [3,6,0],
      [12,0,6],
      [10,1,5],
      [1,10,13],
      [10,5,0],
      [10,12,11],
      [12,10,0],
      [14,15,9],
      [9,8,14],
      [16,2,4],
      [16,17,7],
      [2,16,7],
      [16,4,1],
      [1,13,16],
      [14,16,15],
      [16,14,17],
      [6,7,14],
      [11,12,8],
      [17,14,7],
      [6,8,12],
      [6,14,8],
      [10,9,16],
      [16,13,10],
      [15,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.677,-5.241],[2.43,9.83]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.0,0.72],[4.19,6.18,0.65],[7.19,9.19,0.65],[10.2,12.19,0.65],[13.2,15.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.83,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-654672-amsterdam",
  name: "Bilderdijkkade 654–672",
  description: "De gevel aan de waterzijde is circa 16,31 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00024/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
