// Haringvlietstraat 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119514",
  origin: [120902.36,484294.4],
  groundHeight: 43.657,
  groundSamplePoints: [[-9.152,-0.633],[-9.077,0.203],[-9.227,-1.47],[-8.106,-0.728]],
  groundNapM: 0.667,
  parts: [
  {
    vertices: [
      [-6.615,0.83,-0.55],
      [-5.73,1.554,-0.55],
      [-5.533,3.746,-0.55],
      [6.594,2.652,-0.55],
      [6.021,-3.683,-0.55],
      [-6.915,-2.517,-0.55],
      [-3.838,3.593,-0.55],
      [-4.348,-2.748,-0.55],
      [-6.915,-2.517,6.561],
      [-4.348,-2.748,9.337],
      [-4.348,-2.748,10.752],
      [-6.615,0.83,6.628],
      [-5.533,3.746,8.016],
      [-5.73,1.554,7.97],
      [-3.838,3.593,10.781],
      [-3.838,3.593,9.393],
      [6.021,-3.683,9.178],
      [6.594,2.652,9.233],
    ],
    faces: [
      [1,2,6],
      [7,3,4],
      [7,5,0],
      [3,7,6],
      [1,7,0],
      [6,7,1],
      [8,5,7],
      [9,10,8],
      [8,7,9],
      [8,0,5],
      [0,8,11],
      [13,2,1],
      [2,13,12],
      [2,12,6],
      [15,6,12],
      [14,15,12],
      [3,17,16],
      [16,4,3],
      [0,11,1],
      [13,1,11],
      [16,7,4],
      [7,16,9],
      [6,15,17],
      [17,3,6],
      [15,14,10],
      [10,9,15],
      [16,17,9],
      [15,9,17],
      [13,14,12],
      [13,11,8],
      [14,13,10],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.803,0.712],[-6.098,-2.555]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.7,0.72],[3.89,5.48,0.65],[6.49,8.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.73,
    sill: false,
    ledge: 3.22,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringvlietstraat-43-amsterdam",
  name: "Haringvlietstraat 43",
  description: "De gevel aan de waterzijde is circa 3,28 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_09-44-59_00155/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
