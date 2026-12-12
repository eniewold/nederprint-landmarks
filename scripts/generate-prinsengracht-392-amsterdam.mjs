// Prinsengracht 392 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173797",
  origin: [120593.32,486686.9],
  groundHeight: 43.651,
  groundSamplePoints: [[6.771,2.258],[6.659,0.688],[6.883,3.827],[7.818,2.183]],
  groundNapM: 0.661,
  parts: [
  {
    vertices: [
      [-6.624,-0.158,-0.55],
      [5.649,5.476,-0.55],
      [5.201,-0.801,-0.55],
      [-4.137,-5.09,-0.55],
      [5.649,5.476,16.422],
      [-6.624,-0.158,15.656],
      [5.201,-0.801,16.349],
      [-4.137,-5.09,15.766],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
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
    line: [[5.201,-0.785],[5.648,5.492]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.57,0.72],[4.65,6.73,0.58],[7.63,9.71,0.58],[10.61,12.69,0.58],[13.59,15.67,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.31,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-392-amsterdam",
  name: "Prinsengracht 392",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02381/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
