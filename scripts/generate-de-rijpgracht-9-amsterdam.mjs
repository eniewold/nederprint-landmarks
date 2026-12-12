// De Rijpgracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065393",
  origin: [119252.3,487833.72],
  groundHeight: 44.084,
  groundSamplePoints: [[-1.42,6.474],[0.092,6.806],[-2.933,6.141],[-1.646,7.499]],
  groundNapM: 1.094,
  parts: [
  {
    vertices: [
      [4.162,-4.502,-0.55],
      [-1.888,-5.832,-0.55],
      [-4.156,4.483,-0.55],
      [1.893,5.813,-0.55],
      [3.185,-0.061,-0.55],
      [-2.83,-1.545,-0.55],
      [-3.553,1.742,-0.55],
      [2.486,3.119,-0.55],
      [-3.553,1.742,16.872],
      [-2.83,-1.545,12.377],
      [-2.83,-1.545,14.568],
      [3.185,-0.061,12.403],
      [3.185,-0.061,14.623],
      [-4.156,4.483,13.254],
      [1.893,5.813,13.296],
      [2.486,3.119,16.852],
      [-1.888,-5.832,12.263],
      [4.162,-4.502,12.285],
    ],
    faces: [
      [7,2,3],
      [0,5,4],
      [5,0,1],
      [2,7,6],
      [6,4,5],
      [4,6,7],
      [9,6,5],
      [9,10,8],
      [6,9,8],
      [10,9,11],
      [11,12,10],
      [13,2,6],
      [6,8,13],
      [2,13,3],
      [14,3,13],
      [3,14,7],
      [15,7,14],
      [16,1,0],
      [0,17,16],
      [16,5,1],
      [5,16,9],
      [7,15,11],
      [11,4,7],
      [12,11,15],
      [4,11,17],
      [17,0,4],
      [14,13,8],
      [8,15,14],
      [8,10,12],
      [12,15,8],
      [9,16,17],
      [17,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.894,5.82],[-4.155,4.49]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.73,0.65],[7.74,9.99,0.65],[11.0,13.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.9,
    sill: false,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-9-amsterdam",
  name: "De Rijpgracht 9",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00760/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
