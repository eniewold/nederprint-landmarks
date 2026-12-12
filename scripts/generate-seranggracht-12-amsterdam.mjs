// Seranggracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125980",
  origin: [124046.97,487876.58],
  groundHeight: 43.362,
  groundSamplePoints: [[6.677,-1.952],[6.357,-3.046],[6.996,-0.858],[7.685,-2.246]],
  groundNapM: 0.372,
  parts: [
  {
    vertices: [
      [-4.737,3.757,-0.55],
      [6.021,0.616,-0.55],
      [4.742,-3.761,-0.55],
      [-6.016,-0.621,-0.55],
      [6.021,0.616,13.036],
      [-4.737,3.757,12.991],
      [4.742,-3.761,13.041],
      [-6.016,-0.621,12.996],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.742,-3.762],[6.02,0.615]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.28,0.65],[7.29,9.32,0.65],[10.33,12.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.0,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-12-amsterdam",
  name: "Seranggracht 12",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02813/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
