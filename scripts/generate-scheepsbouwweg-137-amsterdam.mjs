// Scheepsbouwweg 137 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249148",
  origin: [121798.64,491072.0],
  groundHeight: 44.236,
  groundSamplePoints: [[7.529,-2.088],[7.829,-1.006],[7.23,-3.171],[6.517,-1.808]],
  groundNapM: 1.246,
  parts: [
  {
    vertices: [
      [-5.81,-0.712,-0.55],
      [-4.61,3.62,-0.55],
      [5.417,0.843,-0.55],
      [5.265,0.326,-0.55],
      [5.668,0.201,-0.55],
      [4.618,-3.598,-0.55],
      [-1.925,2.877,-0.55],
      [-3.177,-1.441,-0.55],
      [-1.925,2.877,6.941],
      [-1.925,2.877,3.587],
      [-2.858,1.212,3.594],
      [-2.858,1.212,6.928],
      [-4.61,3.62,3.654],
      [-3.177,-1.441,6.924],
      [-3.177,-1.441,3.579],
      [4.618,-3.598,7.035],
      [-5.81,-0.712,3.645],
      [-2.614,0.418,3.582],
      [-2.614,0.418,6.931],
      [5.668,0.201,7.049],
      [5.265,0.326,7.043],
      [5.417,0.843,7.045],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [3,7,6],
      [11,9,10],
      [9,11,8],
      [1,12,9],
      [9,6,1],
      [14,7,5],
      [14,15,13],
      [15,14,5],
      [14,0,7],
      [0,14,16],
      [16,1,0],
      [1,16,12],
      [18,10,17],
      [10,18,11],
      [13,17,14],
      [17,13,18],
      [4,19,15],
      [15,5,4],
      [3,20,4],
      [19,4,20],
      [2,21,20],
      [20,3,2],
      [9,8,21],
      [2,6,9],
      [9,21,2],
      [12,16,10],
      [10,9,12],
      [14,17,16],
      [10,16,17],
      [15,19,20],
      [18,13,15],
      [8,11,18],
      [20,21,8],
      [18,15,20],
      [20,8,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.617,-3.614],[5.815,0.717]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.99,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-137-amsterdam",
  name: "Scheepsbouwweg 137",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01401/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
