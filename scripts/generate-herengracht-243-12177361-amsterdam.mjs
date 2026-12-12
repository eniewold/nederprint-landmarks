// Herengracht 243 · pand 177361 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177361",
  origin: [120964.01,487281.41],
  groundHeight: 44.329,
  groundSamplePoints: [[-3.704,0.551],[-3.856,-0.827],[-3.551,1.929],[-4.747,0.666]],
  groundNapM: 1.339,
  parts: [
  {
    vertices: [
      [2.03,-3.142,-0.55],
      [-2.667,-2.339,-0.55],
      [-2.057,3.173,-0.55],
      [2.697,2.359,-0.55],
      [2.39,-0.176,-0.55],
      [-2.347,0.543,-0.55],
      [-2.347,0.543,13.599],
      [-2.667,-2.339,10.62],
      [-2.057,3.173,10.502],
      [2.697,2.359,10.667],
      [2.39,-0.176,13.658],
      [2.03,-3.142,10.587],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,10],
      [10,9,8],
      [11,10,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.057,3.158],[-2.667,-2.354]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72],[5.15,7.37,0.58],[8.27,10.49,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.13,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-243-12177361-amsterdam",
  name: "Herengracht 243 · pand 177361",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01123/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
