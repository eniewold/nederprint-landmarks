// Nassaukade 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128348",
  origin: [120363.13,488169.4],
  groundHeight: 43.434,
  groundSamplePoints: [[6.211,-2.341],[4.653,-6.458],[7.769,1.777],[7.193,-2.713]],
  groundNapM: 0.444,
  parts: [
  {
    vertices: [
      [8.064,6.373,-0.55],
      [1.832,-10.098,-0.55],
      [-8.059,-6.368,-0.55],
      [-1.825,10.103,-0.55],
      [1.832,-10.098,15.141],
      [8.064,6.373,15.139],
      [-1.825,10.103,15.144],
      [-8.059,-6.368,15.146],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.832,-10.098],[8.065,6.372]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.86,0.72],[4.05,5.89,0.65],[6.9,8.75,0.65],[9.76,11.6,0.65],[12.61,14.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.1,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-62-amsterdam",
  name: "Nassaukade 62",
  description: "De gevel aan de waterzijde is circa 17,61 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_01613/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
