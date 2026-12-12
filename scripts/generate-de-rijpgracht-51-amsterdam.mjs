// De Rijpgracht 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109667",
  origin: [119100.29,487800.31],
  groundHeight: 43.491,
  groundSamplePoints: [[-1.421,6.453],[-2.94,6.118],[0.098,6.786],[-1.646,7.478]],
  groundNapM: 0.501,
  parts: [
  {
    vertices: [
      [-4.17,4.458,-0.55],
      [1.906,5.794,-0.55],
      [4.172,-4.459,-0.55],
      [-1.933,-5.801,-0.55],
      [2.445,3.357,-0.55],
      [2.746,1.995,-0.55],
      [3.309,-0.557,-0.55],
      [-2.856,-1.564,-0.55],
      [-3.333,0.622,-0.55],
      [-3.631,1.987,-0.55],
      [2.445,3.357,16.983],
      [1.906,5.794,12.738],
      [2.746,1.995,14.667],
      [-3.631,1.987,16.992],
      [-3.333,0.622,14.674],
      [-4.17,4.458,12.689],
      [-1.933,-5.801,12.149],
      [4.172,-4.459,12.141],
      [-2.856,-1.564,14.586],
      [-2.856,-1.564,12.223],
      [3.309,-0.557,12.209],
      [3.309,-0.557,14.565],
    ],
    faces: [
      [0,1,4],
      [7,5,6],
      [6,2,3],
      [4,9,0],
      [9,4,5],
      [6,3,7],
      [5,8,9],
      [5,7,8],
      [1,11,4],
      [10,4,11],
      [4,10,12],
      [12,5,4],
      [14,9,8],
      [9,14,13],
      [15,0,9],
      [9,13,15],
      [0,15,1],
      [11,1,15],
      [17,3,2],
      [3,17,16],
      [21,19,20],
      [19,21,18],
      [5,12,20],
      [20,6,5],
      [21,20,12],
      [19,8,7],
      [19,18,14],
      [8,19,14],
      [16,7,3],
      [7,16,19],
      [6,20,17],
      [17,2,6],
      [10,13,14],
      [14,12,10],
      [13,10,11],
      [11,15,13],
      [21,12,18],
      [14,18,12],
      [19,16,20],
      [17,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.907,5.802],[-4.169,4.466]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.92,0.72],[4.11,6.28,0.65],[7.29,9.45,0.65],[10.46,12.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-51-amsterdam",
  name: "De Rijpgracht 51",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
