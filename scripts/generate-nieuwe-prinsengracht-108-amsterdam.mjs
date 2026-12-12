// Nieuwe Prinsengracht 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181188",
  origin: [122495.63,486326.36],
  groundHeight: 44.058,
  groundSamplePoints: [[-2.4,8.171],[-1.203,8.523],[-3.597,7.818],[-2.697,9.178]],
  groundNapM: 1.068,
  parts: [
  {
    vertices: [
      [-4.417,6.172,-0.55],
      [0.372,7.584,-0.55],
      [4.411,-6.179,-0.55],
      [-0.378,-7.586,-0.55],
      [0.372,7.584,18.71],
      [-4.417,6.172,18.819],
      [4.411,-6.179,17.742],
      [-0.378,-7.586,17.851],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.376,7.581],[-4.413,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.47,0.58],[7.37,9.36,0.58],[10.26,12.25,0.58],[13.15,15.14,0.58],[16.04,18.03,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.67,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-108-amsterdam",
  name: "Nieuwe Prinsengracht 108",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02528/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
