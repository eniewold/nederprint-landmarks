// Nieuwe Prinsengracht 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170433",
  origin: [122452.39,486313.65],
  groundHeight: 43.873,
  groundSamplePoints: [[-2.389,8.158],[-3.59,7.81],[-1.188,8.507],[-2.682,9.167]],
  groundNapM: 0.883,
  parts: [
  {
    vertices: [
      [4.412,-6.159,-0.55],
      [-0.388,-7.568,-0.55],
      [-4.418,6.167,-0.55],
      [0.386,7.561,-0.55],
      [-0.388,-7.568,15.915],
      [4.412,-6.159,15.907],
      [0.386,7.561,16.6],
      [-4.418,6.167,16.609],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.389,7.559],[-4.415,6.165]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.71,6.83,0.58],[7.73,9.86,0.58],[10.76,12.88,0.58],[13.78,15.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.55,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-90-amsterdam",
  name: "Nieuwe Prinsengracht 90",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02519/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
