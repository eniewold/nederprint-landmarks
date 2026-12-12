// Pand bij Herengracht (176665) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176665",
  origin: [120945.44,486959.99],
  groundHeight: 43.655,
  groundSamplePoints: [[-4.137,0.376],[-4.05,1.58],[-4.224,-0.828],[-5.184,0.452]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [-2.964,-2.113,-0.55],
      [-2.636,2.613,-0.55],
      [-2.615,2.702,-0.55],
      [3.039,2.128,-0.55],
      [2.552,-2.685,-0.55],
      [-2.636,2.613,16.906],
      [-2.964,-2.113,16.816],
      [-2.615,2.702,16.908],
      [3.039,2.128,16.864],
      [2.552,-2.685,16.772],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [5,2,1],
      [2,5,7],
      [2,7,8],
      [8,3,2],
      [9,0,4],
      [0,9,6],
      [3,8,9],
      [9,4,3],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.616,2.686],[-2.965,-2.129]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.69,0.72],[4.77,6.94,0.58],[7.84,10.01,0.58],[10.91,13.08,0.58],[13.98,16.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.79,
    sill: true,
    ledge: 4.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-herengracht-176665-amsterdam",
  name: "Pand bij Herengracht (176665)",
  description: "De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01947/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
