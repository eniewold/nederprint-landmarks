// Nassaukade 337 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069666",
  origin: [120208.18,486803.21],
  groundHeight: 43.627,
  groundSamplePoints: [[8.263,3.539],[8.844,2.317],[7.682,4.761],[9.212,3.989]],
  groundNapM: 0.637,
  parts: [
  {
    vertices: [
      [5.883,5.398,-0.55],
      [8.208,0.51,-0.55],
      [-5.674,-5.6,-0.55],
      [-7.953,-0.087,-0.55],
      [-6.772,-2.945,-0.55],
      [5.692,5.323,-0.55],
      [8.047,0.848,-0.55],
      [8.047,0.848,14.31],
      [5.883,5.398,14.371],
      [8.208,0.51,14.047],
      [8.047,0.848,14.458],
      [5.692,5.323,14.72],
      [-7.953,-0.087,14.042],
      [-5.674,-5.6,14.26],
      [-6.772,-2.945,17.417],
      [7.968,0.811,14.457],
      [5.293,2.495,17.362],
    ],
    faces: [
      [5,4,3],
      [6,5,0],
      [6,1,2],
      [6,4,5],
      [4,6,2],
      [0,8,7],
      [7,6,0],
      [7,10,9],
      [1,6,9],
      [7,9,6],
      [3,12,5],
      [11,5,12],
      [9,2,1],
      [2,9,13],
      [5,11,8],
      [8,0,5],
      [12,3,4],
      [4,14,12],
      [13,4,2],
      [4,13,14],
      [7,15,10],
      [11,16,15],
      [7,8,11],
      [11,15,7],
      [16,14,13],
      [15,9,10],
      [15,16,13],
      [9,15,13],
      [11,12,16],
      [14,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.206,0.515],[5.882,5.403]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.46,0.72],[5.04,7.52,0.58],[8.37,10.86,0.58],[11.76,14.25,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.17,
    sill: true,
    ledge: 4.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-337-amsterdam",
  name: "Nassaukade 337",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00801/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
