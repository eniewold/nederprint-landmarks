// Lamonggracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106076",
  origin: [123672.62,487970.05],
  groundHeight: 43.45,
  groundSamplePoints: [[6.108,-1.763],[6.412,-0.683],[5.804,-2.842],[7.119,-2.047]],
  groundNapM: 0.46,
  parts: [
  {
    vertices: [
      [4.202,-3.57,-0.55],
      [-5.428,-0.779,-0.55],
      [-4.178,3.53,-0.55],
      [5.418,0.748,-0.55],
      [2.934,1.468,-0.55],
      [0.89,-2.61,-0.55],
      [0.89,-2.61,16.487],
      [0.89,-2.61,13.684],
      [2.934,1.468,13.653],
      [2.934,1.468,16.51],
      [4.202,-3.57,13.848],
      [-4.178,3.53,16.43],
      [-5.428,-0.779,16.416],
      [5.418,0.748,13.775],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [8,9,7],
      [6,7,9],
      [7,5,0],
      [0,10,7],
      [12,2,1],
      [2,12,11],
      [7,1,5],
      [7,6,12],
      [1,7,12],
      [3,13,0],
      [10,0,13],
      [4,8,3],
      [13,3,8],
      [2,11,8],
      [8,4,2],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.201,-3.556],[5.416,0.762]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.65,0.65],[7.66,9.88,0.65],[10.89,13.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.74,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-18-amsterdam",
  name: "Lamonggracht 18",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02524/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
